/*
 * Bootstrap's JavaScript for pages whose own entry module does not import it.
 *
 * src/pages/design-system.js renders the real navbar and footer components,
 * which carry data-bs-toggle="dropdown" / "collapse" / "modal". Those need
 * Bootstrap's delegated listeners to be live, and the page used to get them
 * from a <script src="https://cdn.bootcdn.net/...bootstrap.bundle.min.js">.
 *
 * Importing the package instead keeps this page on the same Bootstrap version
 * as src/script.js and the bundled CSS, which a pinned CDN URL could not do.
 * Bootstrap binds its data-API to document on import, so this module only
 * needs to be loaded, not called.
 */
import 'bootstrap'
