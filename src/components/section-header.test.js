import { describe, expect, it } from 'vitest'
import { renderSectionHeader } from './section-header.js'

describe('renderSectionHeader', () => {
  it('renders title and subtitle without divider by default', () => {
    const html = renderSectionHeader({
      title: '关于AI之道',
      subtitle: '专注人工智能技术学习与应用',
    })
    expect(html).toContain('section-title')
    expect(html).toContain('关于AI之道')
    expect(html).toContain('section-subtitle')
    expect(html).toContain('专注人工智能技术学习与应用')
    expect(html).not.toContain('section-divider')
  })

  it('includes a plain decorative rule when showDivider is true', () => {
    const html = renderSectionHeader({
      title: '我们的服务',
      subtitle: '全方位AI解决方案',
      showDivider: true,
    })
    expect(html).toContain('section-divider')
    expect(html).toContain('aria-hidden="true"')
    // 分割装饰已从「渐变线 + 钻石图标」改为单条细线
    expect(html).not.toContain('fa-diamond')
  })
})
