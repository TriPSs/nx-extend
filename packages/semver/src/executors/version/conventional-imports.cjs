// Keep native ESM imports when Nx loads the executor from CommonJS-transpiled TypeScript.
exports.loadPreset = () => import('conventional-changelog-conventionalcommits')
exports.loadWriter = () => import('conventional-changelog-writer')
exports.loadParser = () => import('conventional-commits-parser')
exports.loadFilter = () => import('conventional-commits-filter')
