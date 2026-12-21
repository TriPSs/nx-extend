# Changelog

## 18.0.1 (2026-12-21)

### Dependency updates

- @nx-extend/core 11.1.1 → 11.2.0

## [18.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@17.1.0...vercel@18.0.0) (2026-12-17)

### Dependency Updates

* `core` updated to version `11.1.1`

### ⚠ BREAKING CHANGES

* **vercel:** Set nodeVersion to 22.x, 24.x or 26.x. The executor no longer accepts 20.x and still defaults to 24.x.

### Features

* **vercel:** Update supported Node.js build versions ([2fea70a](https://github.com/TriPSs/nx-extend/commit/2fea70a805496f5494574f12cd366779700dc330))

## [17.1.0](https://github.com/tripss/nx-extend/compare/vercel@17.0.1...vercel@17.1.0) (2026-11-04)

### Dependency Updates

* `core` updated to version `11.1.0`

### Features

* **vercel:** Bump minor version to 17.1.0 ([60006d7](https://github.com/tripss/nx-extend/commit/60006d734168e3a66801773da589f4736fccf220))

## [17.0.1](https://github.com/tripss/nx-extend/compare/vercel@17.0.0...vercel@17.0.1) (2026-10-16)

### Dependency Updates

* `core` updated to version `11.0.1`

### Bug Fixes

* Resolve workspace lint and build errors ([ad98141](https://github.com/tripss/nx-extend/commit/ad98141f35d3f433ebfa3c696f2a79f4a6b4af3d))

## [17.0.0](https://github.com/tripss/nx-extend/compare/vercel@16.2.3...vercel@17.0.0) (2026-09-17)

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

## [16.2.3](https://github.com/tripss/nx-extend/compare/vercel@16.2.2...vercel@16.2.3) (2026-08-03)

### Dependency Updates

* `core` updated to version `10.2.0`

## [16.2.2](https://github.com/tripss/nx-extend/compare/vercel@16.2.1...vercel@16.2.2) (2026-04-23)


### Bug Fixes

* **vercel:** Remove redundant file existence check in deploy executor ([768a91b](https://github.com/tripss/nx-extend/commit/768a91b9e8ab8f3941360dfe26cd46d8609d6ab3))



## [16.2.1](https://github.com/tripss/nx-extend/compare/vercel@16.2.0...vercel@16.2.1) (2026-03-27)


### Bug Fixes

* **vercel:** Ensure environment variables are appended with a leading newline ([c598ff4](https://github.com/tripss/nx-extend/commit/c598ff4f0bd2c64c6823ab3065e0a2a2b0c2e6c7))



# [16.2.0](https://github.com/tripss/nx-extend/compare/vercel@16.1.0...vercel@16.2.0) (2026-02-24)

### Dependency Updates

* `core` updated to version `10.1.0`

### Features

* Enhance README.md for all plugins with detailed usage and examples ([606ca93](https://github.com/tripss/nx-extend/commit/606ca933e0ac34db39048be562b0c4f10a3c606b))
* Upgrade @actions/* dependencies ([e732a3d](https://github.com/tripss/nx-extend/commit/e732a3d78201b86cfc2ba1475500a638f9f8c5ee))



# [16.2.0](https://github.com/tripss/nx-extend/compare/vercel@16.1.0...vercel@16.2.0) (2026-02-11)


### Features

* Upgrade @actions/* dependencies ([e732a3d](https://github.com/tripss/nx-extend/commit/e732a3d78201b86cfc2ba1475500a638f9f8c5ee))



# [16.2.0](https://github.com/tripss/nx-extend/compare/vercel@16.1.0...vercel@16.2.0) (2026-02-09)


### Features

* Upgrade @actions/* dependencies ([e732a3d](https://github.com/tripss/nx-extend/commit/e732a3d78201b86cfc2ba1475500a638f9f8c5ee))



## [16.1.1](https://github.com/tripss/nx-extend/compare/vercel@16.1.0...vercel@16.1.1) (2026-02-09)



# [16.1.0](https://github.com/tripss/nx-extend/compare/vercel@16.0.0...vercel@16.1.0) (2026-02-08)


### Features

* **vercel:** Refactor repo.json creation logic into utility function ([3902ccf](https://github.com/tripss/nx-extend/commit/3902ccf45fb26f94f74c846d2a35e40cf321eb0e))
* **vercel:** Refactor Vercel directory handling and repo.json creation logic ([c8d0081](https://github.com/tripss/nx-extend/commit/c8d0081d1487bf555f1be65578ddc2eff18c4387))



# [16.0.0](https://github.com/tripss/nx-extend/compare/vercel@15.0.0...vercel@16.0.0) (2026-02-07)


### Features

* **vercel:** Simplify execution logic and enhance token handling ([41a837e](https://github.com/tripss/nx-extend/commit/41a837ec19703a786fbc0b3089981169ab44805a))


### BREAKING CHANGES

* **vercel:** Updated the Vercel CLI to 50.x, this now requires the root directory to be set inside the vercel project.



# [15.0.0](https://github.com/tripss/nx-extend/compare/vercel@14.0.0...vercel@15.0.0) (2025-12-22)


### Bug Fixes

* **vercel:** Add support for Node.js v20 in the Vercel build executor schema ([c80fa22](https://github.com/tripss/nx-extend/commit/c80fa2244d7d429e6250c7e60d6b6b0eb2218fa4))


### Features

* **vercel:** Add support for Node.js v24 in Vercel build executor ([e25f93b](https://github.com/tripss/nx-extend/commit/e25f93b0830026e129d4c01627ce0e28e715ac82))


### BREAKING CHANGES

* **vercel:** Default node version is set to `24.x`, `20.x` is removed.



# [14.0.0](https://github.com/tripss/nx-extend/compare/vercel@13.0.1...vercel@14.0.0) (2025-11-23)

### Dependency Updates

* `core` updated to version `10.0.0`

### Features

* Upgrade `@nx/*` version 22.0.0 ([edbcb5d](https://github.com/tripss/nx-extend/commit/edbcb5d44267e67bf9942c92f08d75840d337978))


### BREAKING CHANGES

* Updated to Nx v22



## [13.0.1](https://github.com/tripss/nx-extend/compare/vercel@13.0.0...vercel@13.0.1) (2025-10-24)



## [13.0.1](https://github.com/tripss/nx-extend/compare/vercel@13.0.0...vercel@13.0.1) (2025-10-24)



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-10-24)

### Dependency Updates

* `core` updated to version `9.0.2`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.0`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [13.0.0](https://github.com/tripss/nx-extend/compare/vercel@12.1.0...vercel@13.0.0) (2025-07-17)

### Dependency Updates

* `core` updated to version `9.0.0`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [12.1.0](https://github.com/tripss/nx-extend/compare/vercel@12.0.0...vercel@12.1.0) (2025-06-12)


### Bug Fixes

* **vercel:** Handle 'production' deployment option correctly ([c75085d](https://github.com/tripss/nx-extend/commit/c75085d1f3f8236b8b1c568896e03512eec8dcee))


### Features

* **vercel:** Add optional deployment type for build and deploy executors ([c9f5857](https://github.com/tripss/nx-extend/commit/c9f58576a5a2db1d3a14ff974cfb75fc7f9ba40c))



# [12.0.0](https://github.com/tripss/nx-extend/compare/vercel@11.1.0...vercel@12.0.0) (2024-12-13)

### Dependency Updates

* `core` updated to version `8.1.1`

### Features

* **vercel:** Update Node.js version options in Vercel build executor ([0ddc9c9](https://github.com/tripss/nx-extend/commit/0ddc9c94c19dbd010a0efadaeb21ede5df8e2410))


### BREAKING CHANGES

* **vercel:** The default node version is now set to `22.x` (LTS)



# [11.1.0](https://github.com/tripss/nx-extend/compare/vercel@11.0.0...vercel@11.1.0) (2024-10-24)

### Dependency Updates

* `core` updated to version `8.1.0`

### Features

* Update NX peerDependencies to v20.0.0 ([67e1f69](https://github.com/tripss/nx-extend/commit/67e1f69f0d5cdde653858224af6ddd89c91f7309))



# [11.0.0](https://github.com/tripss/nx-extend/compare/vercel@10.0.2...vercel@11.0.0) (2024-10-11)


### Features

* Update to NX v20.0.0 ([78dad2e](https://github.com/tripss/nx-extend/commit/78dad2e7a71d42ebf6bb9416389e4fdcb277313c))


### BREAKING CHANGES

* NX is updated to v20.0.0



## [10.0.2](https://github.com/tripss/nx-extend/compare/vercel@10.0.1...vercel@10.0.2) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.2`


## [10.0.1](https://github.com/tripss/nx-extend/compare/vercel@10.0.0...vercel@10.0.1) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.1`


# [10.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@9.0.0...vercel@10.0.0) (2024-08-16)

### Dependency Updates

* `core` updated to version `8.0.0`

### Features

* Added `@nx/devkit` to `peerDependencies` ([2e2dd2b](https://github.com/TriPSs/nx-extend/commit/2e2dd2b997699f9d949b84cd8e96674b43725e56))


### BREAKING CHANGES

* `@nx/devkit` no longer included as dependency



# [9.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@8.1.1...vercel@9.0.0) (2024-07-04)


### Bug Fixes

* **vercel:** Lock vercel version when building ([e5ffbf5](https://github.com/TriPSs/nx-extend/commit/e5ffbf5abd3a607ed8b235390151c2249bc448de)), closes [vercel/vercel#11097](https://github.com/vercel/vercel/issues/11097)


### Features

* **vercel:** Update to node version 20.x ([dc79b44](https://github.com/TriPSs/nx-extend/commit/dc79b44d92495c2f7ee8e665b0b8b730280bf376))


### BREAKING CHANGES

* **vercel:** Default node version is now 20.x



## [8.1.1](https://github.com/TriPSs/nx-extend/compare/vercel@8.1.0...vercel@8.1.1) (2024-06-25)


### Bug Fixes

* **vercel:** remove  archive option for deploy executor ([8d7929a](https://github.com/TriPSs/nx-extend/commit/8d7929ac5dc6cbd5559f546bb1085869b2c674ad))



# [8.1.0](https://github.com/TriPSs/nx-extend/compare/vercel@8.0.3...vercel@8.1.0) (2024-06-24)


### Features

* **vercel:** add archive option for deploy executor ([b2e6388](https://github.com/TriPSs/nx-extend/commit/b2e6388d141142f1a06e1d32181b0ed22a1ad128))



## [8.0.3](https://github.com/TriPSs/nx-extend/compare/vercel@8.0.2...vercel@8.0.3) (2024-06-17)

### Dependency Updates

* `core` updated to version `7.0.3`


## [8.0.2](https://github.com/TriPSs/nx-extend/compare/vercel@8.0.1...vercel@8.0.2) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.2`

### Bug Fixes

* Re-add dep options that where supposed to be deprecated ([3854a73](https://github.com/TriPSs/nx-extend/commit/3854a73f3ba70453cf1cf7c8c82122eb17364bb8))



## [8.0.1](https://github.com/TriPSs/nx-extend/compare/vercel@8.0.0...vercel@8.0.1) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.1`


# [8.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@7.0.0...vercel@8.0.0) (2024-05-15)

### Dependency Updates

* `core` updated to version `7.0.0`

### Features

* Updated Nx ([79325aa](https://github.com/TriPSs/nx-extend/commit/79325aa06e0251f45dbf295f6c19fc417a301fc7))


### BREAKING CHANGES

* Updated to Nx 19



# [7.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@6.0.4...vercel@7.0.0) (2024-02-08)


### Features

* Updated Nx ([db61114](https://github.com/TriPSs/nx-extend/commit/db61114abc4991ae0e66ade0660b2baee76263f0))


### BREAKING CHANGES

* Updated Nx to version 18



## [6.0.4](https://github.com/TriPSs/nx-extend/compare/vercel@6.0.3...vercel@6.0.4) (2024-01-18)


### Bug Fixes

* **vercel:** Added `remix` as framework option ([2aebc32](https://github.com/TriPSs/nx-extend/commit/2aebc32c2b44988f0a64cb51d7a7fc9d9dcc8ef6))



## [6.0.3](https://github.com/TriPSs/nx-extend/compare/vercel@6.0.2...vercel@6.0.3) (2023-12-09)



## [6.0.2](https://github.com/TriPSs/nx-extend/compare/vercel@6.0.1...vercel@6.0.2) (2023-11-21)


### Reverts

* **vercel:** Always use `npx` as this caused more issues than expected for yarn projects ([ec8f3bb](https://github.com/TriPSs/nx-extend/commit/ec8f3bb1b9f821dd96fe6a2698de00e35419b0f8))



## [6.0.1](https://github.com/TriPSs/nx-extend/compare/vercel@6.0.0...vercel@6.0.1) (2023-11-09)


### Bug Fixes

* **vercel:** Add missing vercel dep (needed when package manger is used to execute) ([e761326](https://github.com/TriPSs/nx-extend/commit/e761326b266c2ebcad5de72719f50d1bc3e362db))



# [6.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@5.1.0...vercel@6.0.0) (2023-10-31)


### Features

* Update to NX 17 ([c21accb](https://github.com/TriPSs/nx-extend/commit/c21accbed588d43cb5a53b4ce5d061722e7740f2))
* Use package manager instead of npx when running commands ([f649413](https://github.com/TriPSs/nx-extend/commit/f649413c682f493a00c59c9ee09ed1ff45df1d77))


### BREAKING CHANGES

* Updated to NX 17



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/vercel@5.0.2...vercel@5.1.0) (2023-10-04)


### Features

* **vercel:** Added `config` option to build executor ([e2721da](https://github.com/TriPSs/nx-extend/commit/e2721daa2061474b6692033d944f82da04d25881))



## [5.0.2](https://github.com/TriPSs/nx-extend/compare/vercel@5.0.1...vercel@5.0.2) (2023-08-31)



## [5.0.1](https://github.com/TriPSs/nx-extend/compare/vercel@5.0.0...vercel@5.0.1) (2023-08-25)



# [5.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@4.2.1...vercel@5.0.0) (2023-07-28)


### Features

* **vercel:** Improve `buildTarget` logic ([36b903f](https://github.com/TriPSs/nx-extend/commit/36b903f0fc41559ad516ab1a7d091b332cb714de))


### BREAKING CHANGES

* **vercel:** The logic update could break your build / deploy, add `buildTarget` option now with the project name and optional config



## [4.2.1](https://github.com/TriPSs/nx-extend/compare/vercel@4.2.0...vercel@4.2.1) (2023-07-27)



# [4.2.0](https://github.com/TriPSs/nx-extend/compare/vercel@4.1.0...vercel@4.2.0) (2023-07-22)


### Bug Fixes

* **vercel:** Fixed deployment url not being written to summary ([c7814c6](https://github.com/TriPSs/nx-extend/commit/c7814c687b856264c77b4fdd64be0ebe61ec038a))


### Features

* **vercel:** When running in Github set url as output ([138fa4e](https://github.com/TriPSs/nx-extend/commit/138fa4e7fd442ca12e7801310e1d6cb07a082685))



# [4.1.0](https://github.com/TriPSs/nx-extend/compare/vercel@4.0.0...vercel@4.1.0) (2023-06-22)


### Features

* Added `publish` target ([6f1844f](https://github.com/TriPSs/nx-extend/commit/6f1844f792b704d63fca2663363ca0f65fe6451c))



# [4.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@3.0.0...vercel@4.0.0) (2023-06-22)



# [3.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@2.0.0...vercel@3.0.0) (2023-06-22)



# [2.0.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.8.3...vercel@2.0.0) (2023-06-22)


### Features

* Updated to NX 16 ([4896bf6](https://github.com/TriPSs/nx-extend/commit/4896bf66940e1b69e0f2e3971a7864a1da20b2ef))


### BREAKING CHANGES

* Updated to NX 16



## [1.8.3](https://github.com/TriPSs/nx-extend/compare/vercel@1.8.2...vercel@1.8.3) (2023-03-30)



## [1.8.2](https://github.com/TriPSs/nx-extend/compare/vercel@1.8.1...vercel@1.8.2) (2022-12-29)


### Bug Fixes

* **vercel:** Go back and use `rmSync` again ([9d30509](https://github.com/TriPSs/nx-extend/commit/9d30509f1d6bac8058fe9cc7ae1ac9a855f950c3))



## [1.8.1](https://github.com/TriPSs/nx-extend/compare/vercel@1.8.0...vercel@1.8.1) (2022-12-29)


### Bug Fixes

* **vercel:** Go back and use `rmdirSync` again ([408e549](https://github.com/TriPSs/nx-extend/commit/408e5492ead4402d00464e5a3882beee95637828))



# [1.8.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.7.0...vercel@1.8.0) (2022-12-28)


### Bug Fixes

* **vercel:** Fixed correct output dir not being set for framework ([3a1a5fc](https://github.com/TriPSs/nx-extend/commit/3a1a5fc0ca5bd47fbab0a03af2da1f97a29dc633))
* **vercel:** Remove existing `.vercel` directory before build ([cee166c](https://github.com/TriPSs/nx-extend/commit/cee166cfcb5f9f626256ce35e9c5af2d6d27463c))


### Features

* **vercel:** Throw error if pull failed ([bac8c04](https://github.com/TriPSs/nx-extend/commit/bac8c0486f7de1367deea6e0b69a59b808a7cdce))



# [1.7.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.6.0...vercel@1.7.0) (2022-12-19)


### Bug Fixes

* **vercel:** Added support for `regions` option ([edcdbcc](https://github.com/TriPSs/nx-extend/commit/edcdbccd5add690ce7df3b7fba15ea3626dc2922))


### Features

* **vercel:** Added support for `regions` option ([e3f92da](https://github.com/TriPSs/nx-extend/commit/e3f92dad3d5af4b8d564ac06000d7f74e256468c))



# [1.6.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.5.0...vercel@1.6.0) (2022-12-08)


### Features

* **vercel:** Added support for `VERCEL_TOKEN` env variable ([8317753](https://github.com/TriPSs/nx-extend/commit/831775366d571f269a1ae2db2b2bf4aff3084ff2))



# [1.5.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.4.0...vercel@1.5.0) (2022-12-08)


### Features

* **vercel:** Added support to define different build config for target ([8d4e5b6](https://github.com/TriPSs/nx-extend/commit/8d4e5b68457d60411b45bc58eb10fe97ff92a6ff))



# [1.4.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.3.4...vercel@1.4.0) (2022-12-08)


### Features

* **vercel:** Add URL to GitHub summary ([eeb93a3](https://github.com/TriPSs/nx-extend/commit/eeb93a3de30a07ea7e3e4340b1ecd0efd63db0a8))
* **vercel:** Added support for different frameworks then NextJS ([da2550b](https://github.com/TriPSs/nx-extend/commit/da2550b186321baedf5d5a137d84d594f1313c36))



## [1.3.4](https://github.com/TriPSs/nx-extend/compare/vercel@1.3.3...vercel@1.3.4) (2022-11-17)


### Bug Fixes

* **vercel:** Also copy over `.vercelignore` ([1b391f4](https://github.com/TriPSs/nx-extend/commit/1b391f4471c2f5be8311cb344739950385832770))



## [1.3.3](https://github.com/TriPSs/nx-extend/compare/vercel@1.3.2...vercel@1.3.3) (2022-09-15)


### Bug Fixes

* **vercel:** Set `--prod` when building with prod config ([6e0133e](https://github.com/TriPSs/nx-extend/commit/6e0133e979200cf8ada9c3888efa907b29762142))



## [1.3.2](https://github.com/TriPSs/nx-extend/compare/vercel@1.3.1...vercel@1.3.2) (2022-09-15)


### Bug Fixes

* **vercel:** Fixed typo in deploy command ([ca3c552](https://github.com/TriPSs/nx-extend/commit/ca3c5529d07df6a86c808509b2b839218cf64e1f))



## [1.3.1](https://github.com/TriPSs/nx-extend/compare/vercel@1.3.0...vercel@1.3.1) (2022-09-14)



# [1.3.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.2.0...vercel@1.3.0) (2022-09-13)


### Features

* **vercel:** Added support for `envVars` option ([55e8e14](https://github.com/TriPSs/nx-extend/commit/55e8e14d2f7304a6833bc49881cfd3554a051192))



# [1.2.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.1.1...vercel@1.2.0) (2022-09-06)


### Features

* **vercel:** When deploying with `production` configuration also use that environment on Vercel ([e601cc3](https://github.com/TriPSs/nx-extend/commit/e601cc3fe136cfd9d1e82804569f43aa203cf8d1))



## [1.1.1](https://github.com/TriPSs/nx-extend/compare/vercel@1.1.0...vercel@1.1.1) (2022-09-05)


### Bug Fixes

* **vercel:** Fixed pull command overwriting the project settings ([4bdfa01](https://github.com/TriPSs/nx-extend/commit/4bdfa0147a8c95afdb2f1c89bc89445ef616c73b))



# [1.1.0](https://github.com/TriPSs/nx-extend/compare/vercel@1.0.0...vercel@1.1.0) (2022-09-05)


### Features

* **vercel:** Added pulling of environment before building ([bad51f4](https://github.com/TriPSs/nx-extend/commit/bad51f4f0f25e413827c5f623ef21ad8a0061353))
