/*
 * Bootstrap's JavaScript for pages whose own entry module does not import it.
 *
 * src/pages/design-system.js renders the real navbar and footer components,
 * which carry data-bs-toggle="dropdown" / "collapse" / "modal". Those need
 * Bootstrap's delegated listeners to be live.
 *
 * Importing only the plugins the markup uses keeps this page on the same
 * Bootstrap version as src/script.js and the slim CSS, without shipping
 * carousel / offcanvas / tooltip / toast.
 */
import Collapse from 'bootstrap/js/dist/collapse'
import Dropdown from 'bootstrap/js/dist/dropdown'
import Modal from 'bootstrap/js/dist/modal'

// Data-API registers on import. Keep the bindings live so Rollup cannot drop them.
void [Collapse, Dropdown, Modal]
