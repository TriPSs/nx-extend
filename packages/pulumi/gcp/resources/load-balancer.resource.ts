import { compute } from '@pulumi/gcp'
import { ComponentResource } from '@pulumi/pulumi'

import type { ComponentResourceOptions, CustomResourceOptions, Resource } from '@pulumi/pulumi'

import { GCP_PROJECT_ID } from '../config'
import { DNSResource } from './dns.resource'

export interface LoadBalancerResourceOptions extends ComponentResourceOptions {
  loadBalancingScheme?: 'EXTERNAL' | 'EXTERNAL_MANAGED'
}

interface HostRule {
  backendName: string
  domain: string
  pathMatcherName?: string
}

type BackendArgs =
  | [type: 'bucket', args: compute.BackendBucketArgs, opts?: CustomResourceOptions]
  | [type: 'service', args: compute.BackendServiceArgs, opts?: CustomResourceOptions]

type IpVersion = 'IPV4' | 'IPV6'

interface ForwardingRule {
  name: string
  ipVersion: IpVersion
}

interface HttpsProxy extends Pick<compute.TargetHttpsProxyArgs, 'quicOverride' | 'tlsEarlyData'> {
  name: string
  forwardingRules: readonly ForwardingRule[]
}

interface HttpsFrontendOptions {
  urlMapName?: string
  defaultBackendName?: string
  proxies?: readonly HttpsProxy[]
  importExisting?: boolean
}

export class LoadBalancerResource extends ComponentResource {

  private readonly componentName: string
  private readonly loadBalancingScheme: 'EXTERNAL' | 'EXTERNAL_MANAGED'
  private readonly addresses = new Map<IpVersion, compute.GlobalAddress>()

  private readonly sslCertificates: {
    name: string,
    domains: readonly string[]
  }[] = []
  private readonly backends = new Map<string, compute.BackendBucket | compute.BackendService>()
  private rules: readonly HostRule[] = []

  constructor(name: string, {
    loadBalancingScheme = 'EXTERNAL_MANAGED',
    ...opts
  }: LoadBalancerResourceOptions = {}) {
    super('load-balancer-resource', name, {}, opts)
    this.componentName = name
    this.loadBalancingScheme = loadBalancingScheme
  }

  public get ipv4Address(): compute.GlobalAddress {
    return this.getIp('IPV4')
  }

  public get ipv6Address(): compute.GlobalAddress {
    return this.getIp('IPV6')
  }

  public addIp(ipVersion: IpVersion, name = this.buildName(ipVersion.toLowerCase()), opts?: CustomResourceOptions): this {
    if (this.addresses.has(ipVersion)) {
      throw new Error(`The load balancer already has an ${ipVersion} address.`)
    }

    this.addresses.set(ipVersion, new compute.GlobalAddress(name, {
      project: GCP_PROJECT_ID,
      name,
      ipVersion,
      addressType: 'EXTERNAL'
    }, {
      ...opts,
      parent: this
    }))

    return this
  }

  public addSsl(...args: [domain: string] | [domains: readonly string[], name: string]): this {
    const certificate = args.length === 1
      ? {
        name: `${DNSResource.makeDomainFriendly(args[0])}-ssl`,
        domains: args
      }
      : {
        name: args[1],
        domains: args[0]
      }

    this.sslCertificates.push(certificate)

    return this
  }

  public addBackend(...[type, args, opts]: BackendArgs): this {
    const name = args.name
    if (typeof name !== 'string' || !name) {
      throw new Error('A backend name must be a non-empty string.')
    }

    const resourceOpts = {
      ...opts,
      parent: this
    }

    const backend = type === 'bucket'
      ? new compute.BackendBucket(name, args, resourceOpts)
      : new compute.BackendService(name, args, resourceOpts)

    this.backends.set(name, backend)

    return this
  }

  public addRules(rules: readonly HostRule[]): this {
    this.rules = rules

    return this
  }

  public create({
    urlMapName = this.buildName(),
    defaultBackendName,
    proxies = [{
      name: this.buildName('target-proxy'),
      forwardingRules: this.forwardingRules('forwarding-rule')
    }],
    importExisting = false
  }: HttpsFrontendOptions = {}): this {
    this.requireAddresses()

    if (!this.rules.length) {
      throw new Error('At least one host rule is required.')
    }

    if (proxies.length && !this.sslCertificates.length) {
      throw new Error('Add at least one SSL certificate with addSsl() before creating HTTPS proxies.')
    }

    const matcherBackends = new Map<string, string>()
    const hostRules = this.rules.map(({ backendName, domain, pathMatcherName }) => {
      const pathMatcher = pathMatcherName ?? DNSResource.makeDomainFriendly(domain)
      const existingBackend = matcherBackends.get(pathMatcher)
      if (existingBackend !== undefined && existingBackend !== backendName) {
        throw new Error(`Path matcher "${pathMatcher}" references conflicting backends "${existingBackend}" and "${backendName}".`)
      }

      matcherBackends.set(pathMatcher, backendName)
      return { hosts: [domain], pathMatcher }
    })

    const pathMatchers = Array.from(matcherBackends, ([name, backendName]) => ({
      name,
      defaultService: this.getBackend(backendName).selfLink
    }))

    const urlMap = new compute.URLMap(urlMapName, {
      project: GCP_PROJECT_ID,
      name: urlMapName,
      hostRules,
      pathMatchers,
      defaultService: defaultBackendName ? this.getBackend(defaultBackendName).selfLink : pathMatchers[0].defaultService
    }, this.frontendOptions(this, `urlMaps/${urlMapName}`, importExisting))

    const sslCertificates = this.sslCertificates.map(({ name, domains }) => new compute.ManagedSslCertificate(name, {
      project: GCP_PROJECT_ID,
      name,
      managed: { domains: [...domains] }
    }, this.frontendOptions(urlMap, `sslCertificates/${name}`, importExisting)).selfLink)

    for (const { name, forwardingRules, quicOverride, tlsEarlyData } of proxies) {
      const proxy = new compute.TargetHttpsProxy(name, {
        project: GCP_PROJECT_ID,
        name,
        sslCertificates,
        quicOverride,
        tlsEarlyData,
        urlMap: urlMap.selfLink
      }, this.frontendOptions(urlMap, `targetHttpsProxies/${name}`, importExisting))

      this.addForwardingRules(proxy, '443', forwardingRules, importExisting)
    }

    return this
  }

  public withHttpHttpsRedirect(): this {
    this.requireAddresses()

    const urlMapName = this.buildName('http-https')
    const urlMap = new compute.URLMap(urlMapName, {
      project: GCP_PROJECT_ID,
      name: urlMapName,
      defaultUrlRedirect: {
        httpsRedirect: true,
        redirectResponseCode: 'MOVED_PERMANENTLY_DEFAULT',
        stripQuery: false
      }
    }, { parent: this })

    const targetProxyName = this.buildName('http-https-target-proxy')
    const proxy = new compute.TargetHttpProxy(targetProxyName, {
      project: GCP_PROJECT_ID,
      name: targetProxyName,
      urlMap: urlMap.selfLink
    }, { parent: this })

    this.addForwardingRules(proxy, '80', this.forwardingRules('http-https-forwarding-rule'))

    return this
  }

  private requireAddresses(): void {
    if (!this.addresses.size) {
      throw new Error('Add at least one IP address before creating the frontend.')
    }
  }

  private getBackend(name: string): compute.BackendBucket | compute.BackendService {
    const backend = this.backends.get(name)
    if (!backend) {
      throw new Error(`Unknown backend ${name}.`)
    }

    return backend
  }

  private getIp(ipVersion: IpVersion): compute.GlobalAddress {
    const address = this.addresses.get(ipVersion)
    if (!address) {
      throw new Error(`Add an ${ipVersion} address first.`)
    }

    return address
  }

  private addForwardingRules(proxy: compute.TargetHttpProxy | compute.TargetHttpsProxy, port: '80' | '443', rules: readonly ForwardingRule[], importExisting = false): void {
    for (const { name, ipVersion } of rules) {
      new compute.GlobalForwardingRule(name, {
        project: GCP_PROJECT_ID,
        name,
        loadBalancingScheme: this.loadBalancingScheme,
        portRange: `${port}-${port}`,
        target: proxy.selfLink,
        ipAddress: this.getIp(ipVersion).address,
        ipProtocol: 'TCP'
      }, this.frontendOptions(proxy, `forwardingRules/${name}`, importExisting))
    }
  }

  private forwardingRules(suffix: string): ForwardingRule[] {
    return [...this.addresses.keys()].map(ipVersion => ({
      name: this.buildName(`${suffix}-${ipVersion.toLowerCase()}`),
      ipVersion
    }))
  }

  private frontendOptions(parent: Resource, path: string, importExisting: boolean): CustomResourceOptions {
    return importExisting
      ? {
        parent,
        import: `projects/${GCP_PROJECT_ID}/global/${path}`,
        protect: true
      }
      : { parent }
  }

  private buildName(suffix?: string): string {
    return `${this.componentName}-load-balancer${suffix ? `-${suffix}` : ''}`
  }

}
