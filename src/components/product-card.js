import { renderProductSpotlight } from './product-spotlight.js'

export function renderProductCard(product) {
  return renderProductSpotlight({ ...product, visual: 'features' })
}
