<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-deployment-manager

**Deprecated.** The Nx Extend Deployment Manager plugin has been removed. Google [discontinued standard support on April 1, 2026](https://docs.cloud.google.com/deployment-manager/docs/deprecations).

## Migrate an existing deployment

1. Inventory the Google Cloud project, deployment name and resources managed by the old `create`, `update` and `delete` targets. Keep the source configuration, usually `src/deployment.yml`, and its templates.
2. Follow [Google's migration guidance](https://docs.cloud.google.com/deployment-manager/docs/deprecations). For Terraform-based workflows, see the [Nx Extend Terraform guide](../terraform/README.md).
3. Verify that the replacement manages the existing resources before removing the old Nx targets, CI references and `@nx-extend/gcp-deployment-manager` dependency.

Removing the package from a workspace does not delete cloud resources. Do not run the legacy `delete` target as an uninstall step.
