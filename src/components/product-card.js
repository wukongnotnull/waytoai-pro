import { renderProductSpotlight } from './product-spotlight.js'

export function renderProductCard(product) {
  const visual = product.icon === 'database' ? 'knowledge' : product.icon === 'users' ? 'community' : 'features'
  return renderProductSpotlight({ ...product, visual })
}
