 
## [1.0.0](https://github.com/TriPSs/nx-extend/compare/gcp-cache@0.1.0...gcp-cache@1.0.0) (2026-12-18)

### ⚠ BREAKING CHANGES

* **actions-gcp-cache,gcp-cache:** The cache defaults to a Git ref instead of nx-cache/v1.
Set an explicit prefix to continue using the previous object namespace.

### Features

* **actions-gcp-cache,gcp-cache:** Default cache prefixes to Git refs ([db2029d](https://github.com/TriPSs/nx-extend/commit/db2029de6085694edd5c44336c0a49fc29fc887b))

## 0.1.0 (2026-12-17)

### Features

* **gcp-cache:** Add Cloud Storage-backed remote caching ([2a05bcf](https://github.com/TriPSs/nx-extend/commit/2a05bcf5cc5c065fa2cdb7d2fb2a6e0f40edb0b5))

### Bug Fixes

* **gcp-cache:** Stream uploads and preserve storage errors ([93d87d4](https://github.com/TriPSs/nx-extend/commit/93d87d4b80ad1731c52407407154d9e559d19b23))
