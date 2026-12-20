import { ValidMemory } from '../types'
import { validateResources } from './validate-resources'

describe('validateResources', () => {
  it('should throw an error if CPU is less than minimum required for memory', () => {
    const resources = {
      cpu: 0.5,
      memory: '1024MB' as const
    }

    expect(() => validateResources(resources)).toThrow()
  })

  it('should not throw an error for valid resources', () => {
    const resources = {
      cpu: 1,
      memory: '1024MB' as ValidMemory
    }

    expect(() => validateResources(resources)).not.toThrow()
  })

  it('should not throw an error for a valid 16 GiB configuration', () => {
    const resources = {
      cpu: 4,
      memory: '16384MB' as const
    }

    expect(() => validateResources(resources)).not.toThrow()
  })

  it('should not throw an error for minimum CPU and memory', () => {
    const resources = {
      cpu: 0.083,
      memory: '128MB' as const
    }

    expect(() => validateResources(resources)).not.toThrow()
  })

  it('should not throw an error if CPU is higher than minimum required for memory', () => {
    const resources = {
      cpu: 1,
      memory: '256MB' as const
    }

    expect(() => validateResources(resources)).not.toThrow()
  })
})
