# Changelog

## 11.2.2 (2026-12-21)

### Dependency updates

- @nx-extend/core 11.1.1 → 11.2.0

## [11.2.1](https://github.com/TriPSs/nx-extend/compare/terraform@11.2.0...terraform@11.2.1) (2026-12-17)

### Dependency Updates

* `core` updated to version `11.1.1`

## [11.2.0](https://github.com/tripss/nx-extend/compare/terraform@11.1.0...terraform@11.2.0) (2026-11-04)

### Dependency Updates

* `core` updated to version `11.1.0`

### Features

* **terraform:** Bump minor version to 11.2.0 ([5659ef3](https://github.com/tripss/nx-extend/commit/5659ef30c6ecf9a21e31e6b6410e7a24645af2d6))

## [11.1.0](https://github.com/tripss/nx-extend/compare/terraform@11.0.0...terraform@11.1.0) (2026-10-16)

### Dependency Updates

* `core` updated to version `11.0.1`

### Features

* **terraform:** add token expansion for path configuration ([b0b70e3](https://github.com/tripss/nx-extend/commit/b0b70e3a7bde92df96e8d3ddc23d5e44ef7e2620))

## [11.0.0](https://github.com/tripss/nx-extend/compare/terraform@10.4.1...terraform@11.0.0) (2026-09-17)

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
* **terraform:** fix argument passing for execFileSync compatibility ([9f3a852](https://github.com/tripss/nx-extend/commit/9f3a8525b3836023090128cbaa0af99b800b2ed7))

## [10.4.1](https://github.com/tripss/nx-extend/compare/terraform@10.4.0...terraform@10.4.1) (2026-08-05)


### Bug Fixes

* **terraform:** remove quotes from backend-config arguments in init ([29ad687](https://github.com/tripss/nx-extend/commit/29ad68730c4557678fd0881834cfefd4915277f5))

## [10.4.0](https://github.com/tripss/nx-extend/compare/terraform@10.3.0...terraform@10.4.0) (2026-08-03)

### Dependency Updates

* `core` updated to version `10.2.0`

### Features

* **terraform,core:** support nx 23 ([b2cdf64](https://github.com/tripss/nx-extend/commit/b2cdf64cc0bb06c6c60e71c2c7b5bf92ed3b0415))
* **terraform:** add --lock=false flag for read-only state access ([a869518](https://github.com/tripss/nx-extend/commit/a869518901227d37b894a74aee21d5e9d647a00c))
* **terraform:** add provider management support with caching and mirroring ([5d4d5cd](https://github.com/tripss/nx-extend/commit/5d4d5cdceaaf1b6c524f8f700c37866babb35d45))

## [10.3.0](https://github.com/tripss/nx-extend/compare/terraform@10.2.1...terraform@10.3.0) (2026-07-08)


### Features

* **terraform:** add option to specify working directory ([870ace3](https://github.com/tripss/nx-extend/commit/870ace31a883a23586ae1f83f1709a0a6fe9aee5))


### Bug Fixes

* **terraform:** add narrowing check for terraformRoot ([3df67f6](https://github.com/tripss/nx-extend/commit/3df67f62ce3f6a8b7a7e25c1c7337dcf277d9b09))

## [10.2.1](https://github.com/tripss/nx-extend/compare/terraform@10.2.0...terraform@10.2.1) (2026-03-27)



# [10.2.0](https://github.com/tripss/nx-extend/compare/terraform@10.1.0...terraform@10.2.0) (2026-02-24)

### Dependency Updates

* `core` updated to version `10.1.0`

### Features

* Enhance README.md for all plugins with detailed usage and examples ([606ca93](https://github.com/tripss/nx-extend/commit/606ca933e0ac34db39048be562b0c4f10a3c606b))



# [10.1.0](https://github.com/tripss/nx-extend/compare/terraform@10.0.0...terraform@10.1.0) (2026-01-26)


### Bug Fixes

* **terraform:** Update error message and refine workspace command handling in createExecutor ([6e1b6d0](https://github.com/tripss/nx-extend/commit/6e1b6d0d8e307b83bb62a79be8d2a935bebbcf3c))


### Features

* **terraform:** Add workspace executor functionality ([3c75ffc](https://github.com/tripss/nx-extend/commit/3c75ffcb8fd776c2656ebe516175fe11c1dae127))
* **terraform:** Enhance README and implement workspace command options ([f9e063a](https://github.com/tripss/nx-extend/commit/f9e063ad4f863b3dff0c85c0ac034de0e58c90cc))
* **terraform:** Update README and schema to include ciMode option ([b3f0ea3](https://github.com/tripss/nx-extend/commit/b3f0ea38775b69d9470bb4a3cb372890d5fdf4e7))
* **terraform:** Update workspace schema to include action options ([e0ecd31](https://github.com/tripss/nx-extend/commit/e0ecd3101e9f9c761396755b28447dad7c98f741))



# [10.0.0](https://github.com/tripss/nx-extend/compare/terraform@9.0.1...terraform@10.0.0) (2025-11-23)

### Dependency Updates

* `core` updated to version `10.0.0`

### Features

* Upgrade `@nx/*` version 22.0.0 ([edbcb5d](https://github.com/tripss/nx-extend/commit/edbcb5d44267e67bf9942c92f08d75840d337978))


### BREAKING CHANGES

* Updated to Nx v22



## [9.0.1](https://github.com/tripss/nx-extend/compare/terraform@9.0.0...terraform@9.0.1) (2025-10-24)



# [9.0.0](https://github.com/tripss/nx-extend/compare/terraform@8.1.1...terraform@9.0.0) (2025-10-24)

### Dependency Updates

* `core` updated to version `9.0.2`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [9.0.0](https://github.com/tripss/nx-extend/compare/terraform@8.1.1...terraform@9.0.0) (2025-08-27)

### Dependency Updates

* `core` updated to version `9.0.2`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [9.0.0](https://github.com/tripss/nx-extend/compare/terraform@8.1.1...terraform@9.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [9.0.0](https://github.com/tripss/nx-extend/compare/terraform@8.1.1...terraform@9.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.1`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [9.0.0](https://github.com/tripss/nx-extend/compare/terraform@8.1.1...terraform@9.0.0) (2025-08-26)

### Dependency Updates

* `core` updated to version `9.0.0`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



# [9.0.0](https://github.com/tripss/nx-extend/compare/terraform@8.1.1...terraform@9.0.0) (2025-07-17)

### Dependency Updates

* `core` updated to version `9.0.0`

### Features

* Bump peer dependency `@nx/devkit` to ^21.0.0 across packages ([93011f6](https://github.com/tripss/nx-extend/commit/93011f6f86adaa0796a2f514849d4805206dae89))


### BREAKING CHANGES

* Updated `@nx/devkit` in all packages for compatibility with Nx 21.



## [8.1.1](https://github.com/tripss/nx-extend/compare/terraform@8.1.0...terraform@8.1.1) (2024-12-13)

### Dependency Updates

* `core` updated to version `8.1.1`


# [8.1.0](https://github.com/tripss/nx-extend/compare/terraform@8.0.0...terraform@8.1.0) (2024-10-24)

### Dependency Updates

* `core` updated to version `8.1.0`

### Features

* Update NX peerDependencies to v20.0.0 ([67e1f69](https://github.com/tripss/nx-extend/commit/67e1f69f0d5cdde653858224af6ddd89c91f7309))



# [8.0.0](https://github.com/tripss/nx-extend/compare/terraform@7.0.5...terraform@8.0.0) (2024-10-11)


### Features

* Update to NX v20.0.0 ([78dad2e](https://github.com/tripss/nx-extend/commit/78dad2e7a71d42ebf6bb9416389e4fdcb277313c))


### BREAKING CHANGES

* NX is updated to v20.0.0



## [7.0.5](https://github.com/tripss/nx-extend/compare/terraform@7.0.4...terraform@7.0.5) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.2`


## [7.0.4](https://github.com/tripss/nx-extend/compare/terraform@7.0.3...terraform@7.0.4) (2024-09-06)

### Dependency Updates

* `core` updated to version `8.0.1`


## [7.0.3](https://github.com/tripss/nx-extend/compare/terraform@7.0.2...terraform@7.0.3) (2024-09-04)



## [7.0.2](https://github.com/tripss/nx-extend/compare/terraform@7.0.1...terraform@7.0.2) (2024-08-23)



## [7.0.1](https://github.com/TriPSs/nx-extend/compare/terraform@7.0.0...terraform@7.0.1) (2024-08-19)



# [7.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@6.0.5...terraform@7.0.0) (2024-08-16)

### Dependency Updates

* `core` updated to version `8.0.0`

### Features

* Added `@nx/devkit` to `peerDependencies` ([2e2dd2b](https://github.com/TriPSs/nx-extend/commit/2e2dd2b997699f9d949b84cd8e96674b43725e56))


### BREAKING CHANGES

* `@nx/devkit` no longer included as dependency



## [6.0.5](https://github.com/TriPSs/nx-extend/compare/terraform@6.0.4...terraform@6.0.5) (2024-06-20)



## [6.0.4](https://github.com/TriPSs/nx-extend/compare/terraform@6.0.3...terraform@6.0.4) (2024-06-17)

### Dependency Updates

* `core` updated to version `7.0.3`


## [6.0.3](https://github.com/TriPSs/nx-extend/compare/terraform@6.0.2...terraform@6.0.3) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.2`

### Bug Fixes

* Re-add dep options that where supposed to be deprecated ([3854a73](https://github.com/TriPSs/nx-extend/commit/3854a73f3ba70453cf1cf7c8c82122eb17364bb8))



## [6.0.2](https://github.com/TriPSs/nx-extend/compare/terraform@6.0.1...terraform@6.0.2) (2024-06-14)

### Dependency Updates

* `core` updated to version `7.0.1`


## [6.0.1](https://github.com/TriPSs/nx-extend/compare/terraform@6.0.0...terraform@6.0.1) (2024-06-14)



# [6.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@5.2.1...terraform@6.0.0) (2024-05-15)

### Dependency Updates

* `core` updated to version `7.0.0`

### Features

* Updated Nx ([79325aa](https://github.com/TriPSs/nx-extend/commit/79325aa06e0251f45dbf295f6c19fc417a301fc7))


### BREAKING CHANGES

* Updated to Nx 19



## [5.2.1](https://github.com/TriPSs/nx-extend/compare/terraform@5.2.0...terraform@5.2.1) (2024-03-12)


### Bug Fixes

* **terraform:** fix terraform validate executor schema and command ([39953d1](https://github.com/TriPSs/nx-extend/commit/39953d162031426590923472329fb8cf5ce5bf44))



# [5.2.0](https://github.com/TriPSs/nx-extend/compare/terraform@5.1.0...terraform@5.2.0) (2024-03-11)


### Features

* **terraform:** add support for validate and test terraform commands ([87d15c5](https://github.com/TriPSs/nx-extend/commit/87d15c5b840588e9e87cc65ed4272e62a1ad86dc))



# [5.1.0](https://github.com/TriPSs/nx-extend/compare/terraform@5.0.0...terraform@5.1.0) (2024-03-06)


### Features

* **terraform:** add varfile option in terraform plan executor ([78b9859](https://github.com/TriPSs/nx-extend/commit/78b9859ed928c5163ace32c86070fa15f23aa304))



# [5.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@4.2.0...terraform@5.0.0) (2024-02-08)


### Features

* Updated Nx ([db61114](https://github.com/TriPSs/nx-extend/commit/db61114abc4991ae0e66ade0660b2baee76263f0))


### BREAKING CHANGES

* Updated Nx to version 18



# [4.2.0](https://github.com/TriPSs/nx-extend/compare/terraform@4.1.0...terraform@4.2.0) (2023-12-15)


### Features

* Added lock option to providers target. ([5c839fd](https://github.com/TriPSs/nx-extend/commit/5c839fdeef0fed92b46654a14755ea6f12842be7))



# [4.1.0](https://github.com/TriPSs/nx-extend/compare/terraform@4.0.4...terraform@4.1.0) (2023-12-15)


### Features

* Added init options -upgrade and -migrate-state to init target. ([dabe05a](https://github.com/TriPSs/nx-extend/commit/dabe05a7d9ff0095e447d51896347e2c8f46e917))



## [4.0.4](https://github.com/TriPSs/nx-extend/compare/terraform@4.0.3...terraform@4.0.4) (2023-12-09)



## [4.0.3](https://github.com/TriPSs/nx-extend/compare/terraform@4.0.2...terraform@4.0.3) (2023-12-01)



## [4.0.2](https://github.com/TriPSs/nx-extend/compare/terraform@4.0.1...terraform@4.0.2) (2023-12-01)



## [4.0.1](https://github.com/TriPSs/nx-extend/compare/terraform@4.0.0...terraform@4.0.1) (2023-11-23)



# [4.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@3.2.0...terraform@4.0.0) (2023-10-31)


### Features

* Update to NX 17 ([c21accb](https://github.com/TriPSs/nx-extend/commit/c21accbed588d43cb5a53b4ce5d061722e7740f2))


### BREAKING CHANGES

* Updated to NX 17



# [3.2.0](https://github.com/TriPSs/nx-extend/compare/terraform@3.1.2...terraform@3.2.0) (2023-09-11)


### Bug Fixes

* **terraform:** strict equality check for fmt command string ([132a329](https://github.com/TriPSs/nx-extend/commit/132a32956f40d60746bf6573b58bcd4d0ace1fc2))


### Features

* **terraform:** add fmt executor ([0b0d35d](https://github.com/TriPSs/nx-extend/commit/0b0d35dd1f8e709c357af27d88dcbfb3752ef2bc))



## [3.1.2](https://github.com/TriPSs/nx-extend/compare/terraform@3.1.1...terraform@3.1.2) (2023-08-31)



## [3.1.1](https://github.com/TriPSs/nx-extend/compare/terraform@3.1.0...terraform@3.1.1) (2023-08-25)



# [3.1.0](https://github.com/TriPSs/nx-extend/compare/terraform@3.0.0...terraform@3.1.0) (2023-06-22)


### Features

* Added `publish` target ([6f1844f](https://github.com/TriPSs/nx-extend/commit/6f1844f792b704d63fca2663363ca0f65fe6451c))



# [3.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@2.0.0...terraform@3.0.0) (2023-06-22)



# [2.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@1.0.0...terraform@2.0.0) (2023-06-22)



# [1.0.0](https://github.com/TriPSs/nx-extend/compare/terraform@0.0.5...terraform@1.0.0) (2023-06-22)


### Features

* Updated to NX 16 ([4896bf6](https://github.com/TriPSs/nx-extend/commit/4896bf66940e1b69e0f2e3971a7864a1da20b2ef))


### BREAKING CHANGES

* Updated to NX 16



## [0.0.5](https://github.com/TriPSs/nx-extend/compare/terraform@0.0.4...terraform@0.0.5) (2023-06-17)


### Bug Fixes

* **terraform:** Fixed apply autoApprove ([65d071c](https://github.com/TriPSs/nx-extend/commit/65d071c7e4b0eeb49632477204ac70369ae0f32c))



## [0.0.4](https://github.com/TriPSs/nx-extend/compare/terraform@0.0.3...terraform@0.0.4) (2023-03-30)



## [0.0.3](https://github.com/TriPSs/nx-extend/compare/terraform@0.0.2...terraform@0.0.3) (2023-03-15)


### Bug Fixes

* **terraform:** Add `backendConfig` option ([f6971d5](https://github.com/TriPSs/nx-extend/commit/f6971d54c26e1ac30f726b6917ed9dde51cb5f42))



## [0.0.2](https://github.com/TriPSs/nx-extend/compare/terraform@0.0.1...terraform@0.0.2) (2022-12-31)


### Bug Fixes

* **terraform:** Fixed incorrect targets ([69d2b1b](https://github.com/TriPSs/nx-extend/commit/69d2b1b949d019319c641b143b671243dffc821b))
* **terraform:** Make sure inputs are correctly passed to Terraform ([91a352b](https://github.com/TriPSs/nx-extend/commit/91a352b212755f080bb6bae4ca1d0a05e4e548dd))
