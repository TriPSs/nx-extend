# Changelog

## 21.0.1 (2026-12-21)

### Dependency updates

- @nx-extend/webpack 0.2.0 → 0.2.1

## 21.0.0 (2026-12-21)

### ⚠ BREAKING CHANGES

* **gcp-functions:** The deploy executor rejects gen: 1. Upgrade existing generation 1 functions before deploying with this executor.

### Features

* **gcp-functions:** Require generation 2 for deployments 5adf61b

### Dependency updates

- @nx-extend/core 11.1.1 → 11.2.0

## [20.0.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@20.0.0...gcp-functions@20.0.1) (2026-12-17)

### Dependency Updates

* `core` updated to version `11.1.1`

## [20.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@19.1.0...gcp-functions@20.0.0) (2026-12-17)

### ⚠ BREAKING CHANGES

* **gcp-functions:** nodejs16, nodejs18, and nodejs20 are no longer accepted.

### Features

* **gcp-functions:** Support Node.js 26 runtime ([0f10c2e](https://github.com/tripss/nx-extend/commit/0f10c2ece06b13cd7dd30b6ef49c84344e6f734d))

## [19.1.0](https://github.com/tripss/nx-extend/compare/gcp-functions@19.0.1...gcp-functions@19.1.0) (2026-11-04)

### Dependency Updates

* `core` updated to version `11.1.0`

### Features

* **gcp-functions:** Bump minor version to 19.1.0 ([2aeea05](https://github.com/tripss/nx-extend/commit/2aeea05513adffa9a835ac130dba9384a6c55d31))

## [19.0.1](https://github.com/tripss/nx-extend/compare/gcp-functions@19.0.0...gcp-functions@19.0.1) (2026-10-16)

### Dependency Updates

* `core` updated to version `11.0.1`

### Bug Fixes

* Resolve workspace lint and build errors ([ad98141](https://github.com/tripss/nx-extend/commit/ad98141f35d3f433ebfa3c696f2a79f4a6b4af3d))

## [19.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@18.1.3...gcp-functions@19.0.0) (2026-09-17)

### Dependency Updates

* `core` updated to version `11.0.0`

### ⚠ BREAKING CHANGES

* Drop support for Nx v22
* Upgraded Nx to v23

### Features

* Upgrade `[@nx](https://github.com/nx)` and related packages to 23.1.1 ([1b2f25e](https://github.com/tripss/nx-extend/commit/1b2f25e004d37daca932c55ddcaccec890a8f9bd))
* Upgrade `@nx/devkit` peerDependency to version ^23.0.0 ([e7279b3](https://github.com/tripss/nx-extend/commit/e7279b38e9974f37b27efdf4fe86d171f921443f))

### Bug Fixes

* **config:** Align Nx 23 compatibility settings ([b8fd632](https://github.com/tripss/nx-extend/commit/b8fd63225bfb6becfc3417fd74f37da7e597ba1e))
* **gcp-functions:** Update NestJS peer dependencies to support v12 ([bc61ef7](https://github.com/tripss/nx-extend/commit/bc61ef73ed74f6123c1f6c10bccd5ef80e0c42d8))

## [18.1.3](https://github.com/tripss/nx-extend/compare/gcp-functions@18.1.2...gcp-functions@18.1.3) (2026-08-03)

### Dependency Updates

* `core` updated to version `10.2.0`

## [18.1.2](https://github.com/tripss/nx-extend/compare/gcp-functions@18.1.1...gcp-functions@18.1.2) (2026-03-28)


### Bug Fixes

* **gcp-functions:** Adjusted dependencies in `package.json` to align with package requirements ([172d51f](https://github.com/tripss/nx-extend/commit/172d51f0f2e64d8e4d0b274959c4587f653e5d88))



## [18.1.1](https://github.com/tripss/nx-extend/compare/gcp-functions@18.1.0...gcp-functions@18.1.1) (2026-03-27)



# [18.1.0](https://github.com/tripss/nx-extend/compare/gcp-functions@18.0.3...gcp-functions@18.1.0) (2026-02-24)

### Dependency Updates

* `core` updated to version `10.1.0`

### Features

* Enhance README.md for all plugins with detailed usage and examples ([606ca93](https://github.com/tripss/nx-extend/commit/606ca933e0ac34db39048be562b0c4f10a3c606b))
* Upgrade Nx to version 22.5.2 ([c9feaa5](https://github.com/tripss/nx-extend/commit/c9feaa52ac6d5613056ca92a9a3119a7ff814667))



## [18.0.3](https://github.com/tripss/nx-extend/compare/gcp-functions@18.0.2...gcp-functions@18.0.3) (2026-02-05)



## [18.0.2](https://github.com/tripss/nx-extend/compare/gcp-functions@18.0.1...gcp-functions@18.0.2) (2026-01-30)


### Bug Fixes

* **gcp-functions:** Improve endpoint matching for request routing ([cc5b5e3](https://github.com/tripss/nx-extend/commit/cc5b5e365b71bf41b38b66b9218c854d5fbd1f83))
* **gcp-functions:** Set default runtime to Node.js v24 when using "recommended" fallback ([8a7320d](https://github.com/tripss/nx-extend/commit/8a7320da6e394ef7d7d804a7405abd62e6d62f0b))



## [18.0.1](https://github.com/tripss/nx-extend/compare/gcp-functions@18.0.0...gcp-functions@18.0.1) (2026-01-21)


### Bug Fixes

* **gcp-functions:** Improve type safety and formatting in `__runner.controller.ts` ([5635ac7](https://github.com/tripss/nx-extend/commit/5635ac783ce6bf87f17b2ac6edc1c445cd1cabae))



# [18.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@17.0.1...gcp-functions@18.0.0) (2026-01-21)


### Bug Fixes

* **gcp-functions:** Fix endpoint matching logic in `__runner.controller.ts` ([7f281ac](https://github.com/tripss/nx-extend/commit/7f281ac20f349442ac78574dd88ce6986ac19fb6))


### Features

* **gcp-functions:** Add support for Node.js v22 and v24 in deploy executor ([745b8c0](https://github.com/tripss/nx-extend/commit/745b8c0dbf4881e806144d89a0b4832bc0e3b5f7))


### BREAKING CHANGES

* **gcp-functions:** Change recommended node version to v24



## [17.0.1](https://github.com/tripss/nx-extend/compare/gcp-functions@17.0.0...gcp-functions@17.0.1) (2025-12-22)



# [17.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@16.0.1...gcp-functions@17.0.0) (2025-11-23)

### Dependency Updates

* `core` updated to version `10.0.0`

### Features

* Upgrade `@nx/*` version 22.0.0 ([edbcb5d](https://github.com/tripss/nx-extend/commit/edbcb5d44267e67bf9942c92f08d75840d337978))


### BREAKING CHANGES

* Updated to Nx v22



## [16.0.1](https://github.com/tripss/nx-extend/compare/gcp-functions@16.0.0...gcp-functions@16.0.1) (2025-10-24)



# [16.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.7...gcp-functions@16.0.0) (2025-10-24)

### Dependency Updates

* `core` updated to version `9.0.2`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [16.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.7...gcp-functions@16.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [16.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.7...gcp-functions@16.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [16.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.7...gcp-functions@16.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [16.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.7...gcp-functions@16.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.0`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



# [16.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.7...gcp-functions@16.0.0) (2025-07-17)

### Dependency Updates

* `core` updated to version `9.0.0`

### chore

* Update Nx to 21.2.4 and bump related dependencies ([59c8efb](https://github.com/tripss/nx-extend/commit/59c8efbae84de2dfc7f1d01c6603a070afba344c))


### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.
* Nx has been updated to 21



## [15.2.7](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.6...gcp-functions@15.2.7) (2025-06-12)



## [15.2.6](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.5...gcp-functions@15.2.6) (2025-04-12)


### Bug Fixes

* **gcp-functions:** allow nodejs22 ([b921026](https://github.com/tripss/nx-extend/commit/b921026e22b7e35b60237dcb805415ecbc727f4c))



## [15.2.5](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.4...gcp-functions@15.2.5) (2025-03-20)


### Bug Fixes

* **gcp-functions:** Update lint executor to use '@nx/eslint:lint' ([384433c](https://github.com/tripss/nx-extend/commit/384433c1c4128d06639dd1f1795eb6b2628e40c6))



## [15.2.4](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.3...gcp-functions@15.2.4) (2025-01-10)


### Bug Fixes

* **gcp-functions:** Correct schema type for 'secrets' in deploy executor ([42b0aa4](https://github.com/tripss/nx-extend/commit/42b0aa4a13bccc778c94fd27478e74757e7caa4c))



## [15.2.3](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.2...gcp-functions@15.2.3) (2025-01-10)


### Bug Fixes

* **gcp-functions:** Correct schema type for 'secrets' in deploy executor ([7d79d2d](https://github.com/tripss/nx-extend/commit/7d79d2d1313c859a24097e3f573ddb40ecce7d13))



## [15.2.2](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.1...gcp-functions@15.2.2) (2024-12-14)


### Bug Fixes

* **gcp-functions-deploy:** Added missing envVars and secrets in schema ([35b4758](https://github.com/tripss/nx-extend/commit/35b47584d640a42740dda326e368bf55624b117c))



## [15.2.1](https://github.com/tripss/nx-extend/compare/gcp-functions@15.2.0...gcp-functions@15.2.1) (2024-12-13)

### Dependency Updates

* `core` updated to version `8.1.1`


# [15.2.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.1.1...gcp-functions@15.2.0) (2024-11-14)


### Bug Fixes

* **gcp-functions:** Remove export from index.ts barrel file ([4cf177a](https://github.com/tripss/nx-extend/commit/4cf177a6bb14ebe3e9df3e9f6a525360a41f107d))
* **gcp-functions:** schema.json formatting ([b812545](https://github.com/tripss/nx-extend/commit/b812545239cb9f220bfa8c2695e2b154475059ad))


### Features

* **gcp-functions:** Extend allowed memory 8GB for gen 1 and 16GB / 32 GB for gen 2 ([d6d3559](https://github.com/tripss/nx-extend/commit/d6d355983ad510934e3f24e03620435f8e21af83))



## [15.1.1](https://github.com/tripss/nx-extend/compare/gcp-functions@15.1.0...gcp-functions@15.1.1) (2024-10-24)



# [15.1.0](https://github.com/tripss/nx-extend/compare/gcp-functions@15.0.0...gcp-functions@15.1.0) (2024-10-24)

### Dependency Updates

* `core` updated to version `8.1.0`

### Features

* Update NX peerDependencies to v20.0.0 ([67e1f69](https://github.com/tripss/nx-extend/commit/67e1f69f0d5cdde653858224af6ddd89c91f7309))



# [15.0.0](https://github.com/tripss/nx-extend/compare/gcp-functions@14.1.3...gcp-functions@15.0.0) (2024-10-11)


### Features

* Update to NX v20.0.0 ([78dad2e](https://github.com/tripss/nx-extend/commit/78dad2e7a71d42ebf6bb9416389e4fdcb277313c))


### BREAKING CHANGES

* NX is updated to v20.0.0



## [14.1.3](https://github.com/tripss/nx-extend/compare/gcp-functions@14.1.2...gcp-functions@14.1.3) (2024-10-10)



## [14.1.2](https://github.com/tripss/nx-extend/compare/gcp-functions@14.1.1...gcp-functions@14.1.2) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.2`


## [14.1.1](https://github.com/tripss/nx-extend/compare/gcp-functions@14.1.0...gcp-functions@14.1.1) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.1`


# [14.1.0](https://github.com/tripss/nx-extend/compare/gcp-functions@14.0.1...gcp-functions@14.1.0) (2024-08-23)


### Bug Fixes

* **gcp-functions:** Add skipPackageManager option when generating package.json ([f42462b](https://github.com/tripss/nx-extend/commit/f42462bf792073d2dc59ababcf37476d3af7b28b))


### Features

* **gcp-functions-runner:** Return INestApplication from bootstrapRunner and cleanup ([92cfce9](https://github.com/tripss/nx-extend/commit/92cfce9ccb37871189fb8fdc5950dff5c0dea348))



## [14.0.1](https://github.com/tripss/nx-extend/compare/gcp-functions@14.0.0...gcp-functions@14.0.1) (2024-08-21)



# [14.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.10...gcp-functions@14.0.0) (2024-08-16)

### Dependency Updates

* `core` updated to version `8.0.0`

### Features

* Added `@nx/devkit` to `peerDependencies` ([2e2dd2b](https://github.com/TriPSs/nx-extend/commit/2e2dd2b997699f9d949b84cd8e96674b43725e56))
* Updated Nx to 19.6.0 ([32b5175](https://github.com/TriPSs/nx-extend/commit/32b517596ba4698046a104d232aba936a5cc1d7b))


### BREAKING CHANGES

* `@nx/devkit` no longer included as dependency



## [13.1.10](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.9...gcp-functions@13.1.10) (2024-07-21)


### Bug Fixes

* **gcp-functions:** Never add `packageManager` to generated package.json ([0a5bcaa](https://github.com/TriPSs/nx-extend/commit/0a5bcaaa8457148ca0645333959868618de77101))



## [13.1.9](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.8...gcp-functions@13.1.9) (2024-07-18)



## [13.1.8](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.7...gcp-functions@13.1.8) (2024-06-17)

### Dependency Updates

* `core` updated to version `7.0.3`


## [13.1.7](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.6...gcp-functions@13.1.7) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.2`

### Bug Fixes

* Re-add dep options that where supposed to be deprecated ([3854a73](https://github.com/TriPSs/nx-extend/commit/3854a73f3ba70453cf1cf7c8c82122eb17364bb8))



## [13.1.6](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.5...gcp-functions@13.1.6) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.1`


## [13.1.5](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.4...gcp-functions@13.1.5) (2024-06-05)



## [13.1.4](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.3...gcp-functions@13.1.4) (2024-05-30)


### Bug Fixes

* **gcp-functions:** Make sure `cpu` option is valid ([eac9b4c](https://github.com/TriPSs/nx-extend/commit/eac9b4ca41c7c3e46746d0ff5781ae1c443aea62))



## [13.1.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.2...gcp-functions@13.1.3) (2024-05-17)


### Bug Fixes

* Fixed secrets not using keys ([d46f0d0](https://github.com/TriPSs/nx-extend/commit/d46f0d01b144b8b7d51bed8acc0248ad6a218a53))



## [13.1.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.1...gcp-functions@13.1.2) (2024-05-17)


### Bug Fixes

* **gcp-functions:** Remove secrets from schema as it can be two options now ([d634049](https://github.com/TriPSs/nx-extend/commit/d6340491f1fa1c7200e59303a6bf1d6b3937dd46))



## [13.1.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.1.0...gcp-functions@13.1.1) (2024-05-17)


### Bug Fixes

* **gcp-functions:** Fixed `--set-env-vars` always being set ([176f106](https://github.com/TriPSs/nx-extend/commit/176f106ffca4b7ee6af36e0312fc995d38891711))



# [13.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@13.0.0...gcp-functions@13.1.0) (2024-05-15)


### Features

* **gcp-functions:** Support `envVars` and allow for objects/arrays for secrets ([edecb90](https://github.com/TriPSs/nx-extend/commit/edecb90a84a94491c1b0c5d59132fc31ca913340))



# [13.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@12.1.1...gcp-functions@13.0.0) (2024-05-15)

### Dependency Updates

* `core` updated to version `7.0.0`

### Features

* Updated Nx ([79325aa](https://github.com/TriPSs/nx-extend/commit/79325aa06e0251f45dbf295f6c19fc417a301fc7))


### BREAKING CHANGES

* Updated to Nx 19



## [12.1.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@12.1.0...gcp-functions@12.1.1) (2024-04-26)



# [12.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@12.0.2...gcp-functions@12.1.0) (2024-04-11)


### Features

* **gcp-functions:** allow keeping optional peerDeps and devDeps ([4faab1b](https://github.com/TriPSs/nx-extend/commit/4faab1b3066b36c9ffe061a0c17a20b1a502c315))



## [12.0.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@12.0.1...gcp-functions@12.0.2) (2024-03-06)



## [12.0.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@12.0.0...gcp-functions@12.0.1) (2024-02-08)



# [12.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@11.1.3...gcp-functions@12.0.0) (2024-02-08)


### Features

* Updated Nx ([db61114](https://github.com/TriPSs/nx-extend/commit/db61114abc4991ae0e66ade0660b2baee76263f0))


### BREAKING CHANGES

* Updated Nx to version 18



## [11.1.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@11.1.2...gcp-functions@11.1.3) (2023-12-24)



## [11.1.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@11.1.1...gcp-functions@11.1.2) (2023-12-10)


### Bug Fixes

* **gcp-functions:** No longer use `gcloud beta` when deploying with secrets ([5ffdeaf](https://github.com/TriPSs/nx-extend/commit/5ffdeaf48a44485fc19fd3f23a3154ceac258b3f))



## [11.1.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@11.1.0...gcp-functions@11.1.1) (2023-12-09)


### Bug Fixes

* **gcp-functions:** Fixed schema still having `gen` default set to `1` ([2f753b8](https://github.com/TriPSs/nx-extend/commit/2f753b84f22451eb23e507607d26a29484a10f41))



# [11.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@11.0.0...gcp-functions@11.1.0) (2023-12-09)


### Features

* **gcp-functions:** Implemented default webpack config ([01045e0](https://github.com/TriPSs/nx-extend/commit/01045e01e88895e76b781061060b0bffadfd8921))



# [11.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@10.0.2...gcp-functions@11.0.0) (2023-12-01)


### Features

* **gcp-functions:** Default deploy using gen 2 ([b419776](https://github.com/TriPSs/nx-extend/commit/b419776b0b45caebd84a95a7e36041ceb33eb07d))


### BREAKING CHANGES

* **gcp-functions:** `gen` is now default set to `2` instead of `1`(migration available with `nx migrate @nx-extend/gcp-functions`



## [10.0.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@10.0.1...gcp-functions@10.0.2) (2023-11-29)


### Bug Fixes

* **gcp-functions:** Small fixes when generating project/runner ([ae76129](https://github.com/TriPSs/nx-extend/commit/ae761293edd48e8de1c80f2a9be5cd168ba0ec3a))



## [10.0.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@10.0.0...gcp-functions@10.0.1) (2023-11-21)



# [10.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.7...gcp-functions@10.0.0) (2023-10-31)


### Bug Fixes

* **gcp-functions:** Correctly init typescript if workspace does not have it ([0bdc4e7](https://github.com/TriPSs/nx-extend/commit/0bdc4e78f4b9ed87cfa0d88ed476c7dc4d475019))


* Force release with breaking change (#173) ([4517a65](https://github.com/TriPSs/nx-extend/commit/4517a65729e2aee542bedf3c728675e1c3141a6b)), closes [#173](https://github.com/TriPSs/nx-extend/issues/173)


### Features

* Update to NX 17 ([c21accb](https://github.com/TriPSs/nx-extend/commit/c21accbed588d43cb5a53b4ce5d061722e7740f2))
* Use package manager instead of npx when running commands ([f649413](https://github.com/TriPSs/nx-extend/commit/f649413c682f493a00c59c9ee09ed1ff45df1d77))


### BREAKING CHANGES

* Updated to NX 17
* Updated to NX 17



## [9.3.7](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.6...gcp-functions@9.3.7) (2023-10-05)



## [9.3.6](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.5...gcp-functions@9.3.6) (2023-09-14)



## [9.3.5](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.4...gcp-functions@9.3.5) (2023-09-07)



## [9.3.4](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.3...gcp-functions@9.3.4) (2023-08-31)



## [9.3.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.2...gcp-functions@9.3.3) (2023-08-25)



## [9.3.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.1...gcp-functions@9.3.2) (2023-08-06)



## [9.3.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.3.0...gcp-functions@9.3.1) (2023-07-22)


### Bug Fixes

* **gcp-functions:** Fixed packages from orgs not always added correctly if used like `@org/package/deeper` ([264da22](https://github.com/TriPSs/nx-extend/commit/264da22831883eb82b743458fe8d76f56b3061a5))



# [9.3.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.2.0...gcp-functions@9.3.0) (2023-07-21)


### Bug Fixes

* **gcp-functions:** Improve logging when package is not added to functions package.json ([1ebb13e](https://github.com/TriPSs/nx-extend/commit/1ebb13ebdaa91d8290128812840bc5c84fcb2bf6))


### Features

* **gcp-functions:** Added support for bucket events to runner ([bdd8328](https://github.com/TriPSs/nx-extend/commit/bdd8328c670f9370da3779dae9c2d77e9489b117))



# [9.2.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.1.3...gcp-functions@9.2.0) (2023-06-28)


### Features

* **gcp-functions:** Improved function runner ([125ba6b](https://github.com/TriPSs/nx-extend/commit/125ba6b0fea207c5d92c3f09058c65b0ff73fe20))



## [9.1.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.1.2...gcp-functions@9.1.3) (2023-06-22)


### Bug Fixes

* **gcp-functions:** Improved regex that determines external deps ([35147a0](https://github.com/TriPSs/nx-extend/commit/35147a0acdd9084058c0b02b2131bea4aa19d4e6))



## [9.1.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.1.1...gcp-functions@9.1.2) (2023-06-22)


### Bug Fixes

* **gcp-functions:** Force release ([c14b2b0](https://github.com/TriPSs/nx-extend/commit/c14b2b0a82060367999024aa66ba5a182ef56ac5))



## [9.1.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.1.0...gcp-functions@9.1.1) (2023-06-22)


### Bug Fixes

* **gcp-functions:** Force release ([3b1ab4b](https://github.com/TriPSs/nx-extend/commit/3b1ab4b43da81093813745408ac1356e93598b47))



# [9.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@9.0.0...gcp-functions@9.1.0) (2023-06-22)


### Bug Fixes

* **gcp-functions:** Don't default set CPU ([1db4248](https://github.com/TriPSs/nx-extend/commit/1db424860bbc1851f8a3234ec0904a708ece1994))


### Features

* Added `publish` target ([6f1844f](https://github.com/TriPSs/nx-extend/commit/6f1844f792b704d63fca2663363ca0f65fe6451c))



# [9.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@8.0.0...gcp-functions@9.0.0) (2023-06-22)



# [8.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@7.0.0...gcp-functions@8.0.0) (2023-06-22)



# [7.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.6.0...gcp-functions@7.0.0) (2023-06-22)


### Bug Fixes

* **gcp-functions:** Never use the generated package.json from webpack ([6cbced5](https://github.com/TriPSs/nx-extend/commit/6cbced571d2f2ab98870eb121c85d5f137ff268f))
* **gcp-functions:** Stop using alpha gcloud ([9084172](https://github.com/TriPSs/nx-extend/commit/90841729c58891282a448ec7f3538e77c07fa3dc)), closes [#52](https://github.com/TriPSs/nx-extend/issues/52)


### Features

* **gcp-functions:** Added `nodejs20` ([272fe02](https://github.com/TriPSs/nx-extend/commit/272fe02c421430f15746fa7f7d2631721eeedf76))
* Updated to NX 16 ([4896bf6](https://github.com/TriPSs/nx-extend/commit/4896bf66940e1b69e0f2e3971a7864a1da20b2ef))


### BREAKING CHANGES

* Updated to NX 16
* **gcp-functions:** `nodejs12` and `nodejs14` support is dropped and default runtime will now be recommended (nodejs20)



# [6.6.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.5.2...gcp-functions@6.6.0) (2023-05-26)


### Features

* **gcp-functions:** Added `vpcConnector` option ([48e86cd](https://github.com/TriPSs/nx-extend/commit/48e86cd80f9d9eeeba6d879b2bf67577970ae964))



## [6.5.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.5.1...gcp-functions@6.5.2) (2023-03-30)



## [6.5.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.5.0...gcp-functions@6.5.1) (2023-03-23)



# [6.5.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.4.0...gcp-functions@6.5.0) (2023-01-26)


### Bug Fixes

* **gcp-functions:** Fixed incorrect location of jest config file ([0b08c20](https://github.com/TriPSs/nx-extend/commit/0b08c206d8c56442ec7ace046d06f45c975d059d))


### Features

* Implemented NX lockfile generation ([7638951](https://github.com/TriPSs/nx-extend/commit/76389510501ee3e850fca9cf9f675d70448dbf91))



# [6.4.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.3.5...gcp-functions@6.4.0) (2023-01-25)


### Features

* **gcp-functions:** Added support for `nodejs18` ([67f50a7](https://github.com/TriPSs/nx-extend/commit/67f50a70804b97058dd6d1a2b0f6ec1f8bd6c4b2))



## [6.3.5](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.3.4...gcp-functions@6.3.5) (2022-12-19)



## [6.3.4](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.3.3...gcp-functions@6.3.4) (2022-11-17)



## [6.3.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.3.2...gcp-functions@6.3.3) (2022-09-29)


### Bug Fixes

* **gcp-functions:** Update jest file of init to typescript ([091f950](https://github.com/TriPSs/nx-extend/commit/091f950e5afab79db833ab5d1ea8413eb604361b))



## [6.3.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.3.1...gcp-functions@6.3.2) (2022-09-28)


### Bug Fixes

* **gcp-functions:** Set the `main` correctly inside the generated package.json ([8f4efe5](https://github.com/TriPSs/nx-extend/commit/8f4efe57048ebfe36ac22e713ec8d6cf41b9689d))



## [6.3.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.3.0...gcp-functions@6.3.1) (2022-09-23)


### Bug Fixes

* **gcp-functions:** Set the `main` correctly inside the generated package.json ([3b0c574](https://github.com/TriPSs/nx-extend/commit/3b0c574f14670b4f2332d6bc1038ade5824b85e5))



# [6.3.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.5...gcp-functions@6.3.0) (2022-09-23)


### Features

* **gcp-functions:** Update to newest NX ([fb6e65e](https://github.com/TriPSs/nx-extend/commit/fb6e65e29879bbb05c4fd1fde58c594dc59e2f40))



## [6.2.5](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.4...gcp-functions@6.2.5) (2022-09-14)


### Bug Fixes

* **gpc-functions:** Fixed dependencies not being installed when calling `init` ([eff6c11](https://github.com/TriPSs/nx-extend/commit/eff6c11e90c96f8535d171971208eba960670c5b))



## [6.2.4](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.3...gcp-functions@6.2.4) (2022-09-13)



## [6.2.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.2...gcp-functions@6.2.3) (2022-06-15)


### Bug Fixes

* Re-release ([e59d9d0](https://github.com/TriPSs/nx-extend/commit/e59d9d04295ae1f540cfbcc8cbd8fdbe4c335ff0))



## [6.2.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.1...gcp-functions@6.2.2) (2022-06-15)


### Bug Fixes

* Re-release all ([2696931](https://github.com/TriPSs/nx-extend/commit/26969318cadada2173710dac9ad1b52257c31760))
* **gcp-functions:** Re-use `nrwl/node:webpack` when building ([7d62262](https://github.com/TriPSs/nx-extend/commit/7d62262352a87023465b961407e8b7d9a607c829))



## [6.2.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.1...gcp-functions@6.2.2) (2022-06-15)


### Bug Fixes

* **gcp-functions:** Re-use `nrwl/node:webpack` when building ([7d62262](https://github.com/TriPSs/nx-extend/commit/7d62262352a87023465b961407e8b7d9a607c829))



## [6.2.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.1...gcp-functions@6.2.2) (2022-06-03)



## [6.2.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.2.0...gcp-functions@6.2.1) (2022-05-24)


### Bug Fixes

* **gcp-functions:** Added `nodejs16` to the schema ([7b50c33](https://github.com/TriPSs/nx-extend/commit/7b50c336d980c72cebdffb7d7dbd2806a4aaa2b4)), closes [#51](https://github.com/TriPSs/nx-extend/issues/51)
* Fix some typings after nx upgrade ([6f97c02](https://github.com/TriPSs/nx-extend/commit/6f97c029988ba9047c108a9e014c1703586a379b))



# [6.2.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.1.3...gcp-functions@6.2.0) (2022-02-06)


### Features

* **gcp-functions:** Added support for `cpu` option ([721e074](https://github.com/TriPSs/nx-extend/commit/721e0747886d7f472b62f51683d14c52a7435b34))



## [6.1.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.1.2...gcp-functions@6.1.3) (2022-01-30)


### Bug Fixes

* **gcp-functions:** Fixed regex that extracts deps to also works in minified code ([d88dccb](https://github.com/TriPSs/nx-extend/commit/d88dccb50c59a332d6b8e195290b1bbd01563c9b))



## [6.1.2](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.1.1...gcp-functions@6.1.2) (2022-01-29)


### Bug Fixes

* **gcp-functions:** Always run with `--quiet` ([e4cb336](https://github.com/TriPSs/nx-extend/commit/e4cb336adec7c8d1914da565e396d3b97c20b5da))



## [6.1.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.1.0...gcp-functions@6.1.1) (2022-01-28)


### Bug Fixes

* **gcp-functions:** Fixed issue that sql instance or secrets where not being added ([b4bc302](https://github.com/TriPSs/nx-extend/commit/b4bc302f7c8f18df0c8de9e8949d0462f39e9a63))



# [6.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.0.1...gcp-functions@6.1.0) (2022-01-25)


### Features

* **gcp-functions:** Added support for the `timeout` option ([ed1e6c3](https://github.com/TriPSs/nx-extend/commit/ed1e6c377e6b5c82d0242a95556ea379621df6dd))
* **gcp-functions:** use @nrwl/devkit to interact with file  ([4092973](https://github.com/TriPSs/nx-extend/commit/4092973a871c227c3d892a9852336dc6cb9ef860))



## [6.0.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@6.0.0...gcp-functions@6.0.1) (2021-12-21)


### Reverts

* **gcp-functions:** Disable yarn lock file again ([d9e7106](https://github.com/TriPSs/nx-extend/commit/d9e71064799ec5e7b0dd78470d98b37706b2d367))



# [6.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@5.3.0...gcp-functions@6.0.0) (2021-12-15)


* feat(translations)!: Change to latest node lts ([f11b4ed](https://github.com/TriPSs/nx-extend/commit/f11b4eddff860a689de5b8ec7e39817ed70e8401))


### Features

* **translations:** Add support for generating `yarn.lock` based on lock file in project root ([48caabd](https://github.com/TriPSs/nx-extend/commit/48caabd1d66e70c90ce099ab6368bf0550f168ee))


### BREAKING CHANGES

* Using latest node lts (16)



# [5.3.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@5.2.0...gcp-functions@5.3.0) (2021-12-01)


### Bug Fixes

* **gcp-functions:** No longer install the needed gcloud components as on usage it will be installed ([b0c3ab0](https://github.com/TriPSs/nx-extend/commit/b0c3ab073b15668a7c8f2e003f9a75cd023c9606))


### Features

* **gcp-functions:** When generating function default set `generateLockFile` to `true` ([c336094](https://github.com/TriPSs/nx-extend/commit/c336094a2eea5702247fa5437f0a79b89af5fb64))



# [5.2.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@5.1.0...gcp-functions@5.2.0) (2021-11-30)


### Features

* **gcp-functions:** Build now uses `options.outputFileName` ([63fe018](https://github.com/TriPSs/nx-extend/commit/63fe0186393f61c229580d33c2abdb83eb3dbf67))



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@5.0.0...gcp-functions@5.1.0) (2021-11-30)


### Bug Fixes

* **gcp-functions:** Fixed alpha/beta components not being installed quietly ([09b2f84](https://github.com/TriPSs/nx-extend/commit/09b2f84eef2df8c6a7e28ad98b5b951fb9997a8a))


### Features

* **gcp-functions:** Added option to generate package json lock file ([075c88f](https://github.com/TriPSs/nx-extend/commit/075c88f6aa67c71937ef416bf11bbc309865cce8))



# [5.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@4.1.1...gcp-functions@5.0.0) (2021-11-16)


### Bug Fixes

* **gcp-functions:** Allow unauthenticated default false for not http triggers ([95f9ee4](https://github.com/TriPSs/nx-extend/commit/95f9ee47a3e2bc13d5106ceefdee672f04e0d178))


* fix(gcp-functions)!: Only allow unauthenticated calls when trigger is http ([9c4f1a8](https://github.com/TriPSs/nx-extend/commit/9c4f1a8c97e3e8482da927fe49086c60247a11ef))
* fix(gcp-functions)!: Change default behavior of ingress settings for pub/sub events ([26c2c64](https://github.com/TriPSs/nx-extend/commit/26c2c64d8be641f5d419237275345b071fd4aa6e))


### Features

* **gcp-functions:** Added `cloudSqlInstance` option for gen 2 ([51b249c](https://github.com/TriPSs/nx-extend/commit/51b249c5c8a92c811ceddc931c0e933a56f9dc67))


### BREAKING CHANGES

* **gcp-functions:** Default behavior of `allowUnauthenticated` changed
* `allowUnauthenticated` is now ignored if trigger is not http
* When deploying an `trigger !== http` the default setting for ingress will now bwe `internal-only`



## [4.1.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@4.1.0...gcp-functions@4.1.1) (2021-11-09)


### Bug Fixes

* **gcp-functions:** Always use the `gcloudCommand` variable ([a94020c](https://github.com/TriPSs/nx-extend/commit/a94020c1ce395f1e30f426f57e7cdd09a0822890))



# [4.1.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@4.0.1...gcp-functions@4.1.0) (2021-11-09)


### Bug Fixes

* **gcp-functions:** Fixes for paths an init generator ([1a2e785](https://github.com/TriPSs/nx-extend/commit/1a2e785c71a936930cfa87b559aad4ca1e74fbcc))


### Features

* **gcp-functions:** Added `--secrets` option and gen2 support ([02beb56](https://github.com/TriPSs/nx-extend/commit/02beb56720304dfde8b20a60ddeed2d7d553d0d4))



## [4.0.1](https://github.com/TriPSs/nx-extend/compare/gcp-functions@4.0.0...gcp-functions@4.0.1) (2021-11-04)


### Bug Fixes

* Always return promise ([43f4293](https://github.com/TriPSs/nx-extend/commit/43f42935887efd612da2661e6d4f640d900814eb))
* **gcp-functions:** Fixes in templated files ([0f51d80](https://github.com/TriPSs/nx-extend/commit/0f51d80dcf6624e504caa3aaf39cf9a4197c4d98))



# [4.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@3.0.0...gcp-functions@4.0.0) (2021-10-28)


### Bug Fixes

* Fixes in build ([eb1b9f1](https://github.com/TriPSs/nx-extend/commit/eb1b9f11fce7565db4c62ab760ba096878df0383))
* **gcp-functions:** Fixed build for NX 13 ([119c3a3](https://github.com/TriPSs/nx-extend/commit/119c3a35057c8a137e16a9d8c1a6365d5b230bab))


* feat!: Upgrade to NX 13 and remove angular `@angular-devkit` dependency ([0a6b125](https://github.com/TriPSs/nx-extend/commit/0a6b125d87431c5eecafebbdda7b12ed5fc6ab2b))


### Features

* **gcp-functions:** Added documentation and improve implementation ([961ab97](https://github.com/TriPSs/nx-extend/commit/961ab970ac996875d2e50ca6e82f9eadd46948d6))


### BREAKING CHANGES

* Removed `@angular-devkit` dependency and executors / generators implementations are updated.



# [3.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-functions@2.1.3...gcp-functions@3.0.0) (2021-10-08)

### Bug Fixes

* Redeploy all apps ([42cc94f](https://github.com/TriPSs/nx-extend/commit/42cc94f1d8867ba33ee5be325f6c24343f299d74))
* **gcp-functions:** Fixed that source path was incorrect for generated
  functions ([4c37217](https://github.com/TriPSs/nx-extend/commit/4c372178a154f769ff748eedbd4330bbf3117eed))
* Removed $id and $schema from
  schema.json ([c971396](https://github.com/TriPSs/nx-extend/commit/c9713967fae9d15f5351c4432a7f761361de5d55))
* **gcp-functions:** Fixed that some deps where incorrect in
  package.json ([6a32def](https://github.com/TriPSs/nx-extend/commit/6a32def6e270048f8f734d96ce298b1f6c124e9c))
* **gcp-functions:** Log when dep could not be added to created
  package.json ([1ac0c33](https://github.com/TriPSs/nx-extend/commit/1ac0c33fbd24a4a072451c5d652220939ac70e9c))
* **gcp-functions:** Small
  fixes ([ee7091c](https://github.com/TriPSs/nx-extend/commit/ee7091cac14e73b575d84d0ddb2009420798468e))

### Features

* **firebase-hosting:** Added firebase hosting to easily deploy sites to
  firebase ([e5fc4c6](https://github.com/TriPSs/nx-extend/commit/e5fc4c662c6d48d8ceffedeaf341f9e65054762a))
* **gcp-functions:** Added deploy / build
  executors ([d4137eb](https://github.com/TriPSs/nx-extend/commit/d4137eb3a10af3c3670078d43dff8cb110fc0bea))
* **gcp-functions:** Added entryPoint and serviceAccount
  options ([bdebec0](https://github.com/TriPSs/nx-extend/commit/bdebec09015ee4f7214173aef9553b547a7469af))
* **gcp-functions:** Added improved build
  command ([7e87df7](https://github.com/TriPSs/nx-extend/commit/7e87df7aef602ba5262999d2576925e609133950))
* **gcp-functions:** Added init
  generator ([f446297](https://github.com/TriPSs/nx-extend/commit/f44629778802f3bf04b71f74c80c85050f3cc249))
* **gcp-functions:** Added init
  runner ([dde6ddb](https://github.com/TriPSs/nx-extend/commit/dde6ddb62dcc99ea3cf6bcdac3fe6fc96935875a))
* **gcp-functions:** Added more
  options ([5a97afb](https://github.com/TriPSs/nx-extend/commit/5a97afb52613ae9c412ff55e3d0da52b9254e6a9))
* **gcp-functions:** Added triggerEvent and securityLevel
  options ([ae6c292](https://github.com/TriPSs/nx-extend/commit/ae6c2922affcde11d00a5ab5b6fd007aad016b80))
* **gcp-secrets:** Finished
  encrypt/decrypt/deploy ([3e4c938](https://github.com/TriPSs/nx-extend/commit/3e4c9384bab47119824c849e932590d6b437c69f))
* Added conventional
  changelog ([d34bfc2](https://github.com/TriPSs/nx-extend/commit/d34bfc2bbe9c5c7da7d2246e26209dd27b126a49))
* Added
  gcp-deployment-manager ([378130d](https://github.com/TriPSs/nx-extend/commit/378130db249a5d3f7148e375591a2534585bc144))
* Added gcp-functions and
  gcp-storage ([1df24c9](https://github.com/TriPSs/nx-extend/commit/1df24c9b67eed68aa561c226d8f30846fabb6c38))

### BREAKING CHANGES

* **gcp-functions:** Changed default runtime from nodejs12 to nodejs14

## [2.1.3](https://github.com/TriPSs/nx-extend/compare/gcp-functions@2.1.2...gcp-functions@2.1.3) (2021-10-08)

### Bug Fixes

* Redeploy all apps ([c09ae4f](https://github.com/TriPSs/nx-extend/commit/c09ae4f2993b5e383ca7b02d3df66c93a0a64df5))
