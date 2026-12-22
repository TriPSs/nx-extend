# Changelog

## 15.3.0 (2026-12-22)

### Features

* **pulumi:** Add fluent standalone security policy rules 10226d4

### Bug Fixes

* **pulumi:** Allow standalone security policy rules 57a9b67
* **pulumi:** Parent standalone rules to their security policy b26b00e

## 15.2.2 (2026-12-21)

### Dependency updates

- @nx-extend/core 11.1.1 → 11.2.0

## [15.2.1](https://github.com/TriPSs/nx-extend/compare/pulumi@15.2.0...pulumi@15.2.1) (2026-12-18)

### Bug Fixes

* **pulumi:** Allow multiple GitHub workflow grants per repository ([20c9ec3](https://github.com/TriPSs/nx-extend/commit/20c9ec32586e47b72864b6365c267bde6526baa4))
* **pulumi:** Stop forcing protection on imported load balancer resources ([6cb6727](https://github.com/TriPSs/nx-extend/commit/6cb6727309afaaa784468b889b840bb13dea3ff7))

## [15.2.0](https://github.com/TriPSs/nx-extend/compare/pulumi@15.1.0...pulumi@15.2.0) (2026-12-17)

### Dependency Updates

* `core` updated to version `11.1.1`

### Features

* **pulumi:** Accept native service accounts for GitHub federation ([b0e047e](https://github.com/TriPSs/nx-extend/commit/b0e047e77e0145e1437a64b0af31919df5e52289))

## [15.1.0](https://github.com/tripss/nx-extend/compare/pulumi@15.0.0...pulumi@15.1.0) (2026-12-17)

### Features

* **pulumi:** Support workflow-scoped GitHub identity grants ([235d897](https://github.com/tripss/nx-extend/commit/235d8973fcdf7c5109faa068d93ee79b48fa8de6))

## [15.0.0](https://github.com/tripss/nx-extend/compare/pulumi@14.0.0...pulumi@15.0.0) (2026-12-07)

### ⚠ BREAKING CHANGES

* **pulumi:** Register each desired IP version with addIp() before
accessing its address or creating a frontend.

### Features

* **pulumi:** Add GCP security policy resource ([5ae4164](https://github.com/tripss/nx-extend/commit/5ae4164073b65c2d52434026f60881075496c901))
* **pulumi:** Make GCP load balancer frontends configurable ([20bbadc](https://github.com/tripss/nx-extend/commit/20bbadccfd7b17e95eb226fbbdd248c1cd693d74))
* **pulumi:** Support importing Cloud Tasks queues and grants ([c677e63](https://github.com/tripss/nx-extend/commit/c677e630644935842060c4e8829c3b9863e743df))

### Bug Fixes

* **pulumi:** Validate GCP load balancer and security policy configuration ([7e3293b](https://github.com/tripss/nx-extend/commit/7e3293b59ea54ca87d52b721e8a72268ec0170f2))

## [14.0.0](https://github.com/tripss/nx-extend/compare/pulumi@13.4.1...pulumi@14.0.0) (2026-12-07)

### ⚠ BREAKING CHANGES

* **pulumi:** createGithubIdentityProvider now takes { repo, sa } entries. Callers supply service accounts and their roles, and existing stacks must migrate the protected IAM binding to per-repository IAM members.

### Features

* **pulumi:** Return service account from create ([5b388ed](https://github.com/tripss/nx-extend/commit/5b388edc9629383b1ebe2adf743fdff822c5b761))
* **pulumi:** Support per-repository GitHub service accounts ([2293967](https://github.com/tripss/nx-extend/commit/2293967e98dfd678b1fddd18cff70b7b38717565))

### Bug Fixes

* **pulumi:** Validate GitHub identity provider inputs ([59143e4](https://github.com/tripss/nx-extend/commit/59143e4e044297725868aa8e985493af0bd686a4))

## [13.4.1](https://github.com/tripss/nx-extend/compare/pulumi@13.4.0...pulumi@13.4.1) (2026-11-29)

### Bug Fixes

* **pulumi:** Disable protection for queue IAM members ([b096fe5](https://github.com/tripss/nx-extend/commit/b096fe5e2238d71459646d01bd8600340f17a2fa))

## [13.4.0](https://github.com/tripss/nx-extend/compare/pulumi@13.3.0...pulumi@13.4.0) (2026-11-26)

### Features

* **pulumi:** Return bucket resource from addMember ([d904c9c](https://github.com/tripss/nx-extend/commit/d904c9c8972712de4100059e07934e980eb61d91))

## [13.3.0](https://github.com/tripss/nx-extend/compare/pulumi@13.2.0...pulumi@13.3.0) (2026-11-26)

### Features

* **pulumi:** Expose bucket IAM member conditions ([32dbdb9](https://github.com/tripss/nx-extend/commit/32dbdb980a6ac20e44b0471f81093c63779d182c))

## [13.2.0](https://github.com/tripss/nx-extend/compare/pulumi@13.1.0...pulumi@13.2.0) (2026-11-04)

### Dependency Updates

* `core` updated to version `11.1.0`

### Features

* **pulumi:** Allow setting secret resource values directly ([cd4416e](https://github.com/tripss/nx-extend/commit/cd4416ebb0873aa1eb128f4ceb9090197a5faf04))
* **pulumi:** Bump minor version to 13.2.0 ([bd6ad29](https://github.com/tripss/nx-extend/commit/bd6ad29267c825292a981ab640f96b07ed952387))

## [13.1.0](https://github.com/tripss/nx-extend/compare/pulumi@13.0.0...pulumi@13.1.0) (2026-10-16)

### Dependency Updates

* `core` updated to version `11.0.1`

### Features

* Add task queue access helper for service accounts ([011da89](https://github.com/tripss/nx-extend/commit/011da89a913c9058d89b8f3194388b5bdfe231ec))

### Bug Fixes

* Add missing Google Cloud IAM roles ([c0e3bd8](https://github.com/tripss/nx-extend/commit/c0e3bd8c153a59e14cd3b490de4457096754cc1a))
* **pulumi:** Allow an explicit task worker location ([b53f878](https://github.com/tripss/nx-extend/commit/b53f878a47b051508453e7e595a3225cbecb9253))
* Resolve workspace lint and build errors ([ad98141](https://github.com/tripss/nx-extend/commit/ad98141f35d3f433ebfa3c696f2a79f4a6b4af3d))

## [13.0.0](https://github.com/tripss/nx-extend/compare/pulumi@12.0.5...pulumi@13.0.0) (2026-09-17)

### Dependency Updates

* `core` updated to version `11.0.0`

### ⚠ BREAKING CHANGES

* Drop support for Nx v22
* Upgraded Nx to v23

### Features

* **pulumi:** Add GitHub identity provider for GCP workload identity pools ([ee0233e](https://github.com/tripss/nx-extend/commit/ee0233ec9006bbfc95878d37ad1a9ec86ac34d0a)), closes [#346](https://github.com/tripss/nx-extend/issues/346)
* Upgrade `[@nx](https://github.com/nx)` and related packages to 23.1.1 ([1b2f25e](https://github.com/tripss/nx-extend/commit/1b2f25e004d37daca932c55ddcaccec890a8f9bd))
* Upgrade `@nx/devkit` peerDependency to version ^23.0.0 ([e7279b3](https://github.com/tripss/nx-extend/commit/e7279b38e9974f37b27efdf4fe86d171f921443f))

### Bug Fixes

* **config:** Align Nx 23 compatibility settings ([b8fd632](https://github.com/tripss/nx-extend/commit/b8fd63225bfb6becfc3417fd74f37da7e597ba1e))

## [12.0.5](https://github.com/tripss/nx-extend/compare/pulumi@12.0.4...pulumi@12.0.5) (2026-08-03)

### Dependency Updates

* `core` updated to version `10.2.0`

## [12.0.4](https://github.com/tripss/nx-extend/compare/pulumi@12.0.3...pulumi@12.0.4) (2026-06-21)

## [12.0.3](https://github.com/tripss/nx-extend/compare/pulumi@12.0.2...pulumi@12.0.3) (2026-05-08)



## [12.0.2](https://github.com/tripss/nx-extend/compare/pulumi@12.0.1...pulumi@12.0.2) (2026-04-23)



## [12.0.1](https://github.com/tripss/nx-extend/compare/pulumi@12.0.0...pulumi@12.0.1) (2026-03-27)



# [12.0.0](https://github.com/tripss/nx-extend/compare/pulumi@11.1.0...pulumi@12.0.0) (2026-02-24)


### Code Refactoring

* **pulumi:** Remove unused service account exports ([b42ba5a](https://github.com/tripss/nx-extend/commit/b42ba5a4980eb547db4311c5f099f1b345a3f807))


### Features

* **pulumi:** Refactor IAM member resource for enhanced flexibility ([7895dd2](https://github.com/tripss/nx-extend/commit/7895dd285e6fc41fde6cb02a1604226d500e2d26))


### BREAKING CHANGES

* **pulumi:** Remove all (probably) incorrect default service accounts
* **pulumi:** `IAMMemberResource` now accepts multiple roles thourgh the `addRole`



# [11.1.0](https://github.com/tripss/nx-extend/compare/pulumi@11.0.3...pulumi@11.1.0) (2026-02-24)

### Dependency Updates

* `core` updated to version `10.1.0`

### Bug Fixes

* **pulumi:** Export IAM member resource ([07a18fb](https://github.com/tripss/nx-extend/commit/07a18fbbddc6f0662a0093a1e44de76b75565fe5))


### Features

* Enhance README.md for all plugins with detailed usage and examples ([606ca93](https://github.com/tripss/nx-extend/commit/606ca933e0ac34db39048be562b0c4f10a3c606b))
* **pulumi:** Add flexibility to DNS record creation ([d91abcf](https://github.com/tripss/nx-extend/commit/d91abcf5413df2b3a626d36b3d56aae30bea0f41))
* **pulumi:** Add GCP API services constants ([dfa81db](https://github.com/tripss/nx-extend/commit/dfa81dbddf60c407233d5e486153b7f8065ec605))
* **pulumi:** Add SendGrid SPF include constant to DNS resource ([3bf8fbd](https://github.com/tripss/nx-extend/commit/3bf8fbd28ebcbdc6f7034b73dd52554073bf9bac))
* Upgrade Nx to version 22.5.2 ([c9feaa5](https://github.com/tripss/nx-extend/commit/c9feaa52ac6d5613056ca92a9a3119a7ff814667))



## [11.0.3](https://github.com/tripss/nx-extend/compare/pulumi@11.0.2...pulumi@11.0.3) (2026-02-05)



## [11.0.2](https://github.com/tripss/nx-extend/compare/pulumi@11.0.1...pulumi@11.0.2) (2026-01-21)



## [11.0.1](https://github.com/tripss/nx-extend/compare/pulumi@11.0.0...pulumi@11.0.1) (2025-12-22)


### Bug Fixes

* **pulumi:** Add `protect` option in bucket resource ([5773fe8](https://github.com/tripss/nx-extend/commit/5773fe8e27cc5b5d9f0f32f7d3cbad37c7f7fd68))



# [11.0.0](https://github.com/tripss/nx-extend/compare/pulumi@10.0.1...pulumi@11.0.0) (2025-11-23)

### Dependency Updates

* `core` updated to version `10.0.0`

### Features

* Upgrade `@nx/*` version 22.0.0 ([edbcb5d](https://github.com/tripss/nx-extend/commit/edbcb5d44267e67bf9942c92f08d75840d337978))


### BREAKING CHANGES

* Updated to Nx v22



## [10.0.1](https://github.com/tripss/nx-extend/compare/pulumi@10.0.0...pulumi@10.0.1) (2025-10-24)



## [10.0.1](https://github.com/tripss/nx-extend/compare/pulumi@10.0.0...pulumi@10.0.1) (2025-10-24)



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-10-24)

### Dependency Updates

* `core` updated to version `9.0.2`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.0`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [10.0.0](https://github.com/tripss/nx-extend/compare/pulumi@9.0.3...pulumi@10.0.0) (2025-07-17)

### Dependency Updates

* `core` updated to version `9.0.0`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



## [9.0.3](https://github.com/tripss/nx-extend/compare/pulumi@9.0.2...pulumi@9.0.3) (2025-06-12)



## [9.0.2](https://github.com/tripss/nx-extend/compare/pulumi@9.0.1...pulumi@9.0.2) (2025-01-09)


### Bug Fixes

* **pulumi:** Make `adkim` and `aspf` configurable ([6892b72](https://github.com/tripss/nx-extend/commit/6892b72188a2c1a703cf2a8594c749f71eef4926))



## [9.0.1](https://github.com/tripss/nx-extend/compare/pulumi@9.0.0...pulumi@9.0.1) (2025-01-09)


### Bug Fixes

* **pulumi:** Make `adkim` and `aspf` configurable ([a21d324](https://github.com/tripss/nx-extend/commit/a21d324d48ea37a9e369fdb07bc8d9957c9a0b8e))



# [9.0.0](https://github.com/tripss/nx-extend/compare/pulumi@8.1.1...pulumi@9.0.0) (2024-12-13)

### Dependency Updates

* `core` updated to version `8.1.1`

### Bug Fixes

* **pulumi:** Add parent and aliases options for SecretVersion creation (GCP resource) ([8913ef3](https://github.com/tripss/nx-extend/commit/8913ef36b51a313da9c10cb27f2fceff9f2b7bfb))


### Features

* **pulumi:** Add Load Balancer and Backend Service Resources ([6c587bd](https://github.com/tripss/nx-extend/commit/6c587bdb3052de652d285daa8b0665e9fde5a8a8))
* **pulumi:** Add name getter to BucketResource in pulumi-gcp ([c36c644](https://github.com/tripss/nx-extend/commit/c36c6447ffb8d77216741fa6ff27be62f92114a2))
* **pulumi:** Added all of IAM roles for GCP services ([56a7d21](https://github.com/tripss/nx-extend/commit/56a7d21688cc4b2fa8456e5aef6cca8e601381cd))


### BREAKING CHANGES

* **pulumi:** Some names changed as this was automatically generated



# [9.0.0](https://github.com/tripss/nx-extend/compare/pulumi@8.1.1...pulumi@9.0.0) (2024-12-13)

### Dependency Updates

* `core` updated to version `8.1.1`

### Bug Fixes

* **pulumi:** Add parent and aliases options for SecretVersion creation (GCP resource) ([8913ef3](https://github.com/tripss/nx-extend/commit/8913ef36b51a313da9c10cb27f2fceff9f2b7bfb))


### Features

* **pulumi:** Add Load Balancer and Backend Service Resources ([6c587bd](https://github.com/tripss/nx-extend/commit/6c587bdb3052de652d285daa8b0665e9fde5a8a8))
* **pulumi:** Add name getter to BucketResource in pulumi-gcp ([c36c644](https://github.com/tripss/nx-extend/commit/c36c6447ffb8d77216741fa6ff27be62f92114a2))
* **pulumi:** Added all of IAM roles for GCP services ([56a7d21](https://github.com/tripss/nx-extend/commit/56a7d21688cc4b2fa8456e5aef6cca8e601381cd))


### BREAKING CHANGES

* **pulumi:** Some names changed as this was automatically generated



# [9.0.0](https://github.com/tripss/nx-extend/compare/pulumi@8.1.1...pulumi@9.0.0) (2024-11-23)


### Features

* **pulumi:** Add Load Balancer and Backend Service Resources ([6c587bd](https://github.com/tripss/nx-extend/commit/6c587bdb3052de652d285daa8b0665e9fde5a8a8))
* **pulumi:** Add name getter to BucketResource in pulumi-gcp ([c36c644](https://github.com/tripss/nx-extend/commit/c36c6447ffb8d77216741fa6ff27be62f92114a2))
* **pulumi:** Added all of IAM roles for GCP services ([56a7d21](https://github.com/tripss/nx-extend/commit/56a7d21688cc4b2fa8456e5aef6cca8e601381cd))


### BREAKING CHANGES

* **pulumi:** Some names changed as this was automatically generated



## [8.1.1](https://github.com/tripss/nx-extend/compare/pulumi@8.1.0...pulumi@8.1.1) (2024-10-24)



# [8.1.0](https://github.com/tripss/nx-extend/compare/pulumi@8.0.0...pulumi@8.1.0) (2024-10-24)

### Dependency Updates

* `core` updated to version `8.1.0`

### Features

* Update NX peerDependencies to v20.0.0 ([67e1f69](https://github.com/tripss/nx-extend/commit/67e1f69f0d5cdde653858224af6ddd89c91f7309))



# [8.0.0](https://github.com/tripss/nx-extend/compare/pulumi@7.3.5...pulumi@8.0.0) (2024-10-11)


### Features

* Update to NX v20.0.0 ([78dad2e](https://github.com/tripss/nx-extend/commit/78dad2e7a71d42ebf6bb9416389e4fdcb277313c))


### BREAKING CHANGES

* NX is updated to v20.0.0



## [7.3.5](https://github.com/tripss/nx-extend/compare/pulumi@7.3.4...pulumi@7.3.5) (2024-10-10)



## [7.3.4](https://github.com/tripss/nx-extend/compare/pulumi@7.3.3...pulumi@7.3.4) (2024-10-10)



## [7.3.3](https://github.com/tripss/nx-extend/compare/pulumi@7.3.2...pulumi@7.3.3) (2024-09-23)



## [7.3.2](https://github.com/tripss/nx-extend/compare/pulumi@7.3.1...pulumi@7.3.2) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.2`


## [7.3.1](https://github.com/tripss/nx-extend/compare/pulumi@7.3.0...pulumi@7.3.1) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.1`


# [7.3.0](https://github.com/tripss/nx-extend/compare/pulumi@7.2.0...pulumi@7.3.0) (2024-09-05)


### Features

* **pulumi-gcp:** Add PubSub editor role ([b15bfb9](https://github.com/tripss/nx-extend/commit/b15bfb96af4ba05d8306fe9f959ea3da5c7e2284))



# [7.2.0](https://github.com/tripss/nx-extend/compare/pulumi@7.1.1...pulumi@7.2.0) (2024-08-26)


### Bug Fixes

* **pulumi:** Simplify IAM custom role creation using args spread ([7471839](https://github.com/tripss/nx-extend/commit/7471839c32a387092cf890d76336cad10c00411f))


### Features

* **pulumi:** Refactor import organization and remove unused code ([eda0431](https://github.com/tripss/nx-extend/commit/eda0431327e7752202f1b6074b800b2e9659c338))



## [7.1.1](https://github.com/tripss/nx-extend/compare/pulumi@7.1.0...pulumi@7.1.1) (2024-08-26)



# [7.1.0](https://github.com/tripss/nx-extend/compare/pulumi@7.0.0...pulumi@7.1.0) (2024-08-23)


### Features

* **pulumi:** Add GCP resource classes for service account, IAM custom role, Pub/Sub topic, IAM binding, DNS, and utility functions ([64e69b4](https://github.com/tripss/nx-extend/commit/64e69b488f647e79fae79dca09067c2dd1607942))



# [7.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@6.2.3...pulumi@7.0.0) (2024-08-16)

### Dependency Updates

* `core` updated to version `8.0.0`

### Features

* Added `@nx/devkit` to `peerDependencies` ([2e2dd2b](https://github.com/TriPSs/nx-extend/commit/2e2dd2b997699f9d949b84cd8e96674b43725e56))


### BREAKING CHANGES

* `@nx/devkit` no longer included as dependency



## [6.2.3](https://github.com/TriPSs/nx-extend/compare/pulumi@6.2.2...pulumi@6.2.3) (2024-06-17)

### Dependency Updates

* `core` updated to version `7.0.3`


## [6.2.2](https://github.com/TriPSs/nx-extend/compare/pulumi@6.2.1...pulumi@6.2.2) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.2`

### Bug Fixes

* Re-add dep options that where supposed to be deprecated ([3854a73](https://github.com/TriPSs/nx-extend/commit/3854a73f3ba70453cf1cf7c8c82122eb17364bb8))



## [6.2.1](https://github.com/TriPSs/nx-extend/compare/pulumi@6.2.0...pulumi@6.2.1) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.1`


# [6.2.0](https://github.com/TriPSs/nx-extend/compare/pulumi@6.1.0...pulumi@6.2.0) (2024-05-30)


### Features

* **pulumi:** Added `showSecrets` in `config` executor ([1fa045a](https://github.com/TriPSs/nx-extend/commit/1fa045ab2c917e3e06becb565f4b8fdd1521e3b8))



# [6.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@6.0.0...pulumi@6.1.0) (2024-05-16)


### Features

* **pulumi:** Added `config` executor ([970507f](https://github.com/TriPSs/nx-extend/commit/970507f914cbee1daa961e080e027b622b71ed10))
* **pulumi:** Added `expectNoChanges` option to preview executor ([a42223b](https://github.com/TriPSs/nx-extend/commit/a42223baac2673893189c2b9846eca363ac04f44))
* **pulumi:** Added `path` to `config` generator ([dcca572](https://github.com/TriPSs/nx-extend/commit/dcca5724f06b0f08ed9d5d06ab20d2c8eceb8c7f))



# [6.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@5.1.0...pulumi@6.0.0) (2024-05-15)

### Dependency Updates

* `core` updated to version `7.0.0`

### Features

* **pulumi:** Added `import` executor ([09064e5](https://github.com/TriPSs/nx-extend/commit/09064e5b64a6e10be3552e8d96c326883d99ca4c))
* Updated Nx ([79325aa](https://github.com/TriPSs/nx-extend/commit/79325aa06e0251f45dbf295f6c19fc417a301fc7))


### BREAKING CHANGES

* Updated to Nx 19



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.6...pulumi@5.1.0) (2024-05-07)


### Features

* **pulumi:** Move setup of typescript to package ([ac6b939](https://github.com/TriPSs/nx-extend/commit/ac6b939e44273416aef6cbba49959f9b79d9d308))



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.6...pulumi@5.1.0) (2024-05-07)


### Features

* **pulumi:** Move setup of typescript to package ([ac6b939](https://github.com/TriPSs/nx-extend/commit/ac6b939e44273416aef6cbba49959f9b79d9d308))



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.6...pulumi@5.1.0) (2024-05-07)


### Features

* **pulumi:** Move setup of typescript to package ([ac6b939](https://github.com/TriPSs/nx-extend/commit/ac6b939e44273416aef6cbba49959f9b79d9d308))



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.6...pulumi@5.1.0) (2024-05-07)


### Features

* **pulumi:** Move setup of typescript to package ([ac6b939](https://github.com/TriPSs/nx-extend/commit/ac6b939e44273416aef6cbba49959f9b79d9d308))



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.6...pulumi@5.1.0) (2024-05-05)


### Features

* **pulumi:** Move setup of typescript to package ([ac6b939](https://github.com/TriPSs/nx-extend/commit/ac6b939e44273416aef6cbba49959f9b79d9d308))



## [5.0.6](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.5...pulumi@5.0.6) (2024-05-04)



## [5.0.5](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.4...pulumi@5.0.5) (2024-04-30)


### Bug Fixes

* add missing stack property ([73c5618](https://github.com/TriPSs/nx-extend/commit/73c561815ccf50d326125308eb95aab461b7b4fd))



## [5.0.4](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.3...pulumi@5.0.4) (2024-03-06)



## [5.0.3](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.2...pulumi@5.0.3) (2024-02-09)


### Bug Fixes

* **pulumi:** Release ([7ab95f3](https://github.com/TriPSs/nx-extend/commit/7ab95f33ab3bbcd54e1dfe9d5fc89d5e62937c6d))



## [5.0.2](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.1...pulumi@5.0.2) (2024-02-09)


### Bug Fixes

* **pulumi:** Release ([132f991](https://github.com/TriPSs/nx-extend/commit/132f991d325e394821b3230c43c63345766e2c9a))



## [5.0.1](https://github.com/TriPSs/nx-extend/compare/pulumi@5.0.0...pulumi@5.0.1) (2024-02-09)



# [5.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@4.1.1...pulumi@5.0.0) (2024-02-08)


### Features

* Updated Nx ([db61114](https://github.com/TriPSs/nx-extend/commit/db61114abc4991ae0e66ade0660b2baee76263f0))


### BREAKING CHANGES

* Updated Nx to version 18



## [4.1.1](https://github.com/TriPSs/nx-extend/compare/pulumi@4.1.0...pulumi@4.1.1) (2023-12-09)



# [4.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@4.0.0...pulumi@4.1.0) (2023-12-07)


### Features

* **pulumi:** Added `root` option ([#190](https://github.com/TriPSs/nx-extend/issues/190)) ([75435d3](https://github.com/TriPSs/nx-extend/commit/75435d3714a0c1d92fb2ff182b12a8ee4e03ff2c))



# [4.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.4.2...pulumi@4.0.0) (2023-10-31)


### Features

* Update to NX 17 ([c21accb](https://github.com/TriPSs/nx-extend/commit/c21accbed588d43cb5a53b4ce5d061722e7740f2))


### BREAKING CHANGES

* Updated to NX 17



## [3.4.2](https://github.com/TriPSs/nx-extend/compare/pulumi@3.4.1...pulumi@3.4.2) (2023-10-02)



## [3.4.1](https://github.com/TriPSs/nx-extend/compare/pulumi@3.4.0...pulumi@3.4.1) (2023-10-02)


### Bug Fixes

* **pulumi:** Foce release ([cbd5e01](https://github.com/TriPSs/nx-extend/commit/cbd5e01f355ac736a6f296ba6871bfe41440a469))



# [3.4.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.3.0...pulumi@3.4.0) (2023-10-02)


### Bug Fixes

* add target ([70b59d8](https://github.com/TriPSs/nx-extend/commit/70b59d8fbb33006ecca86eb90e63192f85a88ad0))
* compile issues ([2168ba2](https://github.com/TriPSs/nx-extend/commit/2168ba2bad576669dbec169cfd9fa51f8837c6d5))
* forgot to add to executors ([e69c261](https://github.com/TriPSs/nx-extend/commit/e69c261c4e13b6141ffce2452bf2b0bcfbe90b3c))
* issue making it impossible to use stack references ([#162](https://github.com/TriPSs/nx-extend/issues/162)) ([13f3b71](https://github.com/TriPSs/nx-extend/commit/13f3b71af45d4bc15530ad5bc873525b082fdfcb))


### Features

* refresh executor ([6407609](https://github.com/TriPSs/nx-extend/commit/640760984a777c730c8bfcdd391af2f3eb100766))



# [3.4.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.3.0...pulumi@3.4.0) (2023-10-02)


### Bug Fixes

* add target ([70b59d8](https://github.com/TriPSs/nx-extend/commit/70b59d8fbb33006ecca86eb90e63192f85a88ad0))
* compile issues ([2168ba2](https://github.com/TriPSs/nx-extend/commit/2168ba2bad576669dbec169cfd9fa51f8837c6d5))
* forgot to add to executors ([e69c261](https://github.com/TriPSs/nx-extend/commit/e69c261c4e13b6141ffce2452bf2b0bcfbe90b3c))
* issue making it impossible to use stack references ([#162](https://github.com/TriPSs/nx-extend/issues/162)) ([13f3b71](https://github.com/TriPSs/nx-extend/commit/13f3b71af45d4bc15530ad5bc873525b082fdfcb))


### Features

* refresh executor ([6407609](https://github.com/TriPSs/nx-extend/commit/640760984a777c730c8bfcdd391af2f3eb100766))



# [3.4.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.3.0...pulumi@3.4.0) (2023-10-02)


### Bug Fixes

* add target ([70b59d8](https://github.com/TriPSs/nx-extend/commit/70b59d8fbb33006ecca86eb90e63192f85a88ad0))
* compile issues ([2168ba2](https://github.com/TriPSs/nx-extend/commit/2168ba2bad576669dbec169cfd9fa51f8837c6d5))
* issue making it impossible to use stack references ([#162](https://github.com/TriPSs/nx-extend/issues/162)) ([13f3b71](https://github.com/TriPSs/nx-extend/commit/13f3b71af45d4bc15530ad5bc873525b082fdfcb))


### Features

* refresh executor ([6407609](https://github.com/TriPSs/nx-extend/commit/640760984a777c730c8bfcdd391af2f3eb100766))



# [3.3.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.2.3...pulumi@3.3.0) (2023-09-25)


### Bug Fixes

* eslint breaking import order ([5c507d4](https://github.com/TriPSs/nx-extend/commit/5c507d4f2e68e9c49ac5c21acae05c91faead640)), closes [#157](https://github.com/TriPSs/nx-extend/issues/157)
* eslint breaking import order ([#158](https://github.com/TriPSs/nx-extend/issues/158)) ([1f88e4d](https://github.com/TriPSs/nx-extend/commit/1f88e4d7d471065c3274a36453887189ce39ca0a)), closes [#157](https://github.com/TriPSs/nx-extend/issues/157)
* typo ([34b5437](https://github.com/TriPSs/nx-extend/commit/34b5437c336f17ccd39a8998a31bbb82660a8c37))


### Features

* add helper for strong-typed stack references ([cd427c1](https://github.com/TriPSs/nx-extend/commit/cd427c13503a5847faae141406685497c60c3d23))



## [3.2.4](https://github.com/TriPSs/nx-extend/compare/pulumi@3.2.3...pulumi@3.2.4) (2023-09-18)


### Bug Fixes

* eslint breaking import order ([5c507d4](https://github.com/TriPSs/nx-extend/commit/5c507d4f2e68e9c49ac5c21acae05c91faead640)), closes [#157](https://github.com/TriPSs/nx-extend/issues/157)
* eslint breaking import order ([#158](https://github.com/TriPSs/nx-extend/issues/158)) ([1f88e4d](https://github.com/TriPSs/nx-extend/commit/1f88e4d7d471065c3274a36453887189ce39ca0a)), closes [#157](https://github.com/TriPSs/nx-extend/issues/157)
* typo ([34b5437](https://github.com/TriPSs/nx-extend/commit/34b5437c336f17ccd39a8998a31bbb82660a8c37))



## [3.2.3](https://github.com/TriPSs/nx-extend/compare/pulumi@3.2.2...pulumi@3.2.3) (2023-09-14)


### Bug Fixes

* **pulumi:** Use minimal logging ([c32c883](https://github.com/TriPSs/nx-extend/commit/c32c883bf75cbf72e13439662087eebc954b2495)), closes [#154](https://github.com/TriPSs/nx-extend/issues/154)



## [3.2.2](https://github.com/TriPSs/nx-extend/compare/pulumi@3.2.1...pulumi@3.2.2) (2023-09-14)


### Bug Fixes

* eslint does not support typescript ([24b4fba](https://github.com/TriPSs/nx-extend/commit/24b4fbaa0432edf93d960292d3f1c440dfa351f7))



## [3.2.1](https://github.com/TriPSs/nx-extend/compare/pulumi@3.2.0...pulumi@3.2.1) (2023-08-31)



# [3.2.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.1.3...pulumi@3.2.0) (2023-08-25)


### Features

* **pulumi:** Add support for suppress-outputs, debug, and json command-line arguments ([9b70248](https://github.com/TriPSs/nx-extend/commit/9b702485a55149221cd1334e7453cc9839668df6))



## [3.1.3](https://github.com/TriPSs/nx-extend/compare/pulumi@3.1.2...pulumi@3.1.3) (2023-08-23)



## [3.1.2](https://github.com/TriPSs/nx-extend/compare/pulumi@3.1.1...pulumi@3.1.2) (2023-08-23)



## [3.1.1](https://github.com/TriPSs/nx-extend/compare/pulumi@3.1.0...pulumi@3.1.1) (2023-08-06)


### Bug Fixes

* **pulumi:** Fixed init generator ([ae88bec](https://github.com/TriPSs/nx-extend/commit/ae88beccb9fc3e677bde7a7241db0f90fce88742))



# [3.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@3.0.0...pulumi@3.1.0) (2023-06-22)


### Features

* Added `publish` target ([6f1844f](https://github.com/TriPSs/nx-extend/commit/6f1844f792b704d63fca2663363ca0f65fe6451c))



# [3.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@2.0.0...pulumi@3.0.0) (2023-06-22)



# [2.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@1.0.0...pulumi@2.0.0) (2023-06-22)



# [1.0.0](https://github.com/TriPSs/nx-extend/compare/pulumi@0.1.2...pulumi@1.0.0) (2023-06-22)


### Features

* Updated to NX 16 ([4896bf6](https://github.com/TriPSs/nx-extend/commit/4896bf66940e1b69e0f2e3971a7864a1da20b2ef))


### BREAKING CHANGES

* Updated to NX 16



## [0.1.2](https://github.com/TriPSs/nx-extend/compare/pulumi@0.1.1...pulumi@0.1.2) (2023-03-30)



## [0.1.1](https://github.com/TriPSs/nx-extend/compare/pulumi@0.1.0...pulumi@0.1.1) (2023-03-15)


### Bug Fixes

* **pulumi:** Added eslint template file ([d849d81](https://github.com/TriPSs/nx-extend/commit/d849d819601b0151b41cadc3a3296b7dd5e7aab5))



# [0.1.0](https://github.com/TriPSs/nx-extend/compare/pulumi@0.0.1...pulumi@0.1.0) (2022-12-31)


### Bug Fixes

* **pulumi:** Fixed loading of libs not working ([8bbfc55](https://github.com/TriPSs/nx-extend/commit/8bbfc55e4bdb83c8e8a6ecc1496b75faaddd0e75))


### Features

* **pulumi:** Extend the typescript file ([78ccd78](https://github.com/TriPSs/nx-extend/commit/78ccd78f97cd238fcb03c054a6f8516523b94dbb))
