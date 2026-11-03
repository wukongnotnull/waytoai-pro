import { renderProductSpotlight } from './product-spotlight.js'

export function renderProductCard(product, stories = {}) {
  const visual = product.icon === 'database' ? 'knowledge' : product.icon === 'users' ? 'community' : 'features'
  return renderProductSpotlight({ ...product, visual, story: product.story || stories[visual] })
}
