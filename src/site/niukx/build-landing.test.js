import { describe, expect, it } from 'vitest'
import { getNiukxMessages } from '../../i18n/get-niukx-messages.js'

const INSTALL = `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 4g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`

describe('getNiukxMessages', () => {
  it('returns complete localized NiukX catalogs', () => {
    const zh = getNiukxMessages('zh-CN').niukxLanding
    const tw = getNiukxMessages('zh-TW').niukxLanding
    const en = getNiukxMessages('en').niukxLanding

    expect(zh.hero.title).toBe('连接 1000 位牛人')
    expect(tw.hero.title).toBe('連接 1000 位牛人')
    expect(en.hero.title).toBe('Connect 1,000 capable people')
    expect(zh.hero.lead).toBe('让每个人拥有自己的社交网络')
    expect(zh.pain.items).toHaveLength(3)
    expect(zh.capabilities.items).toHaveLength(6)
    expect(zh.howto.steps).toHaveLength(3)
    expect(zh.faq.items).toHaveLength(7)
    expect(zh.installCommand).toBe(INSTALL)
    expect(tw.installCommand).toBe(INSTALL)
    expect(en.installCommand).toBe(INSTALL)
    expect(zh.links.community).toBe('https://niukx.waytoai.cn')
    expect(zh.links.github).toBe('https://github.com/wukongnotnull/NiukX')
    expect(zh.links.dockerHub).toBe('https://hub.docker.com/r/wukongnotnull/sns')
    expect(zh.links.latestJson).toBe(
      'https://raw.githubusercontent.com/wukongnotnull/NiukX/main/latest.json'
    )
    expect(zh.meta.title).toBe('NiukX — 让每个人拥有自己的社交网络')
    expect(zh.meta.description).toContain('愿景')
    expect(zh.meta.description).not.toMatch(/已有\s*1000|现已在线/)
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { niukxLanding } = getNiukxMessages('fr')
    expect(niukxLanding.hero.title).toBe('连接 1000 位牛人')
  })
})
