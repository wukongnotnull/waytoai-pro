import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getNiukxMessages } from '../../i18n/get-niukx-messages.js'
import { buildNiukxLanding } from './build-landing.js'

const INSTALL = `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 2g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`

const INSTALL_CN = `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 2g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  crpi-6hpz6udbnjhvzeit.cn-shanghai.personal.cr.aliyuncs.com/wukongnotnull/sns:latest`

describe('getNiukxMessages', () => {
  it('returns complete localized NiukX catalogs', () => {
    const zh = getNiukxMessages('zh-CN').niukxLanding
    const tw = getNiukxMessages('zh-TW').niukxLanding
    const en = getNiukxMessages('en').niukxLanding

    expect(zh.hero.title).toBe('连接1000+位牛人')
    expect(tw.hero.title).toBe('連接1000+位牛人')
    expect(en.hero.title).toBe('Connect 1,000+ capable people')
    expect(zh.hero.lead).toBe('让每个人拥有自己的社交网络')
    expect(zh.hero.eyebrow).toBe('NiukX')
    expect(tw.hero.eyebrow).toBe('NiukX')
    expect(en.hero.eyebrow).toBe('NiukX')
    expect(zh.actions.enter).toBe('官方社区平台')
    expect(tw.actions.enter).toBe('官方社群平台')
    expect(en.actions.enter).toBe('Official community')
    expect(zh.actions.selfHost).toBe('一键自托管')
    expect(zh.paths).toBeUndefined()
    expect(tw.paths).toBeUndefined()
    expect(en.paths).toBeUndefined()
    expect(zh.actions.goInstall).toBeUndefined()
    expect(zh.capabilities.title).toBe('社区该有的事，都在这一套里')
    expect(zh.official.kicker).toBe('官方社区')
    expect(zh.official.title).toBe('官方社区平台')
    expect(zh.official.lede).toBe(
      '不用自己备机器。加入niukx.waytoai.cn上的官方实例，先认识人，再决定要不要自己开一份。'
    )
    expect(zh.official.items).toEqual([
      { title: '打开就能进', body: '浏览器访问官方实例即可。不用备服务器，也不用跑Docker。' },
      { title: '官方聚场', body: '连接1000+位牛人是愿景。这里是官方社区，不是你自己挂卷跑的那份。' },
      { title: '与自托管分开', body: '官网社区和自托管实例互不冒充。人在官方，数据在官方；自己开的，写进你的卷。' },
    ])
    expect(tw.official.title).toBe('官方社群平台')
    expect(en.official.title).toBe('Official community platform')
    expect(zh.trust.title).toBe('两条路，互不冒充')
    expect(zh.close.lead).toBe('要人，进社区。要自己的实例，在机器上跑一份。')
    expect(zh.faq.items.find((item) => item.q === '和微信群有什么不同？')?.a).toBe(
      '自托管时，实例和数据在你这边。进入社区则是加入官方实例，不是把微信关系搬过来。'
    )
    expect(zh.pain.title).toBe('社交关系不该锁在别人的平台里')
    expect(zh.pain.lede).toBe(
      '粉丝、学员、同行散落在别人的产品里。规则一变，关系就断。你可以加入官方社区，也可以自己开一份。'
    )
    expect(zh.pain.items).toEqual([
      { title: '人在别人家里', body: '关系存在别人的账号体系里，一改规则就带走。' },
      { title: '规则说变就变', body: '平台改推荐、改分成、改封禁，社区跟着晃。' },
      { title: '想自己办，又太重', body: '从零搭一套太重。官方社区不用备机器，自托管一条命令就能跑。' },
    ])
    expect(tw.pain.lede).toBe(
      '粉絲、學員、同行散落在別人的產品裡。規則一變，關係就斷。你可以加入官方社群，也可以自己開一份。'
    )
    expect(tw.pain.items).toEqual([
      { title: '人在別人家裡', body: '關係存在別人的帳號體系裡，一改規則就帶走。' },
      { title: '規則說變就變', body: '平台改推薦、改分成、改封禁，社群跟著晃。' },
      { title: '想自己辦，又太重', body: '從零搭一套太重。官方社群不用備機器，自託管一條命令就能跑。' },
    ])
    expect(en.pain.lede).toBe(
      'Fans, students, and peers live in other people’s products. When the rules change, the ties snap. You can join the official community, or start your own.'
    )
    expect(en.pain.items).toEqual([
      {
        title: 'People live in someone else’s house',
        body: 'The relationships sit in another account system. One rule change and they are gone.',
      },
      {
        title: 'Rules flip overnight',
        body: 'Feeds, cuts, and bans move, and the community sways with them.',
      },
      {
        title: 'Running your own is too heavy',
        body: 'Building from zero is too heavy. The official community needs no server; self-host runs in one command.',
      },
    ])
    expect(zh.pain.items).toHaveLength(3)
    expect(zh.capabilities.items).toEqual([
      { title: '私域社区', body: '专属会员空间，沉淀高价值用户，建立品牌私域流量池。' },
      { title: '知识付费', body: '课程、专栏、直播打赏，多种形式实现知识变现。' },
      { title: '粉丝圈', body: 'KOL、创作者与粉丝深度互动，打造专属粉丝阵地。' },
      { title: '垂直社区', body: '行业、兴趣、地域等多维度聚合，精准连接同路人。' },
      { title: '轻电商', body: '社区内嵌商品、订单、支付，内容与交易无缝打通。' },
      { title: '即时社交', body: '实时消息、群聊、@提醒，提升社区活跃与粘性。' },
    ])
    expect(tw.capabilities.items).toEqual([
      { title: '私域社群', body: '專屬會員空間，沉澱高價值用戶，建立品牌私域流量池。' },
      { title: '知識付費', body: '課程、專欄、直播打賞，多種形式實現知識變現。' },
      { title: '粉絲圈', body: 'KOL、創作者與粉絲深度互動，打造專屬粉絲陣地。' },
      { title: '垂直社群', body: '行業、興趣、地域等多維度聚合，精準連接同路人。' },
      { title: '輕電商', body: '社群內嵌商品、訂單、支付，內容與交易無縫打通。' },
      { title: '即時社交', body: '即時訊息、群聊、@提醒，提升社群活躍與黏性。' },
    ])
    expect(en.capabilities.items).toEqual([
      {
        title: 'Private community',
        body: 'A dedicated member space to keep high-value users and build a branded private pool.',
      },
      {
        title: 'Paid knowledge',
        body: 'Courses, columns, and live tips — multiple ways to turn knowledge into income.',
      },
      {
        title: 'Fan circle',
        body: 'KOLs and creators talk with fans in depth, on ground that is theirs.',
      },
      {
        title: 'Vertical communities',
        body: 'Gather by industry, interest, or place, and connect people on the same road.',
      },
      {
        title: 'Light commerce',
        body: 'Goods, orders, and payments sit inside the community so content and trade stay together.',
      },
      {
        title: 'Instant messaging',
        body: 'Real-time messages, group chat, and @mentions keep the community active.',
      },
    ])
    expect(zh.howto).toBeUndefined()
    expect(zh.faq.items).toHaveLength(7)
    expect(zh.faq.items.find((item) => item.q === '必须自己有服务器吗？')?.a).toBe(
      '进入社区不用。自托管需要一台能跑Docker的机器：Docker 20+，2核 / 2GB / 20GB（镜像约800MB），放行80。'
    )
    expect(zh.faq.items.find((item) => item.q === '初始账号怎么拿？')?.a).toBe(
      '看docker logs sns里的「自托管初始账号」，或执行docker exec sns cat /data/initial-admin.txt。第一次会创建两个管理员：跨租户超级管理员superadmin，以及默认社区的admin。登录后请尽快改密码。'
    )
    expect(zh.faq.items.find((item) => item.q === '怎么升级？')?.a).toBe(
      '数据在sns-data卷里，删容器不会丢。安装时带上docker.sock，可用超级管理员在「系统版本」一键升级，系统会自动选Docker Hub或阿里云更快的一边。也可以按Docker Hub的国内/海外命令手动升级。检查更新走公开latest.json。'
    )
    expect(zh.installCommand).toBe(INSTALL)
    expect(tw.installCommand).toBe(INSTALL)
    expect(en.installCommand).toBe(INSTALL)
    expect(zh.installCommandCn).toBe(INSTALL_CN)
    expect(tw.installCommandCn).toBe(INSTALL_CN)
    expect(en.installCommandCn).toBe(INSTALL_CN)
    expect(zh.install.hubCaption).toBe('海外或网络能顺畅访问Docker Hub时：')
    expect(zh.install.cnCaption).toBe('国内服务器建议用阿里云镜像，通常更快：')
    expect(zh.install.hint).toBeUndefined()
    expect(tw.install.hint).toBeUndefined()
    expect(en.install.hint).toBeUndefined()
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
    expect(niukxLanding.hero.title).toBe('连接1000+位牛人')
  })
})

describe('buildNiukxLanding', () => {
  it('renders semantic zh-CN content and dual CTAs', () => {
    const html = buildNiukxLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('class="ds-product nx-landing theme-light"')
    expect(html.match(/<h1>/g)).toHaveLength(1)
    expect(html).toContain('<h1>连接1000+位牛人</h1>')
    expect(html).toContain('让每个人拥有自己的社交网络')
    expect(html).toMatch(/<p class="nx-hero-brand" id="nx-brand">NiukX<\/p>/)
    expect(html).not.toContain('class="nx-hero-eyebrow"')
    expect(html).not.toContain('SELF-HOSTED SOCIAL')
    expect(html).not.toContain('id="paths"')
    expect(html).not.toContain('加入官方社区，或自己开一份')
    expect(html).toContain('id="install"')
    expect(html).toContain('href="https://niukx.waytoai.cn"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('href="#install"')
    expect(html).toContain('github.com/wukongnotnull/NiukX')
    expect(html).toContain('hub.docker.com/r/wukongnotnull/sns')
    expect(html).not.toContain('class="nx-install-hint"')
    expect(html).not.toContain('限制容器内存用-m 2g')
    expect(html).toContain('data-copy="')
    expect(html).toContain('wukongnotnull/sns:latest')
    expect(html).toContain('crpi-6hpz6udbnjhvzeit.cn-shanghai.personal.cr.aliyuncs.com/wukongnotnull/sns:latest')
    expect(html).toContain('-m 2g')
    const codeBlocks = [...html.matchAll(/<pre class="nx-code"><code>([\s\S]*?)<\/code><\/pre>/g)].map(
      (match) => match[1]
    )
    expect(codeBlocks).toHaveLength(2)
    expect(codeBlocks.every((block) => block.includes('-m 2g') && !block.includes('-m 4g'))).toBe(true)
    expect(html).toContain('海外或网络能顺畅访问Docker Hub时：')
    expect(html).toContain('国内服务器建议用阿里云镜像，通常更快：')
    expect(html).toContain('课程、专栏、直播打赏，多种形式实现知识变现。')
    expect(html).toContain('实时消息、群聊、@提醒，提升社区活跃与粘性。')
    expect(html).toContain('Docker 20+，2核 / 2GB / 20GB（镜像约800MB）')
    expect(html).toContain('跨租户超级管理员superadmin')
    expect(html).toContain('可用超级管理员在「系统版本」一键升级')
    expect(html).not.toContain('2核 / 4GB')
    expect(html).toContain('src="/images/niukx/constellation.png"')
    expect(html).toContain('width="2000"')
    expect(html).toContain('height="780"')
    expect(html).toContain('alt=""')
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('class="ds-faq"')
    expect(html).toContain('<details>')
    expect(html).toContain('SocialNetworkingApplication')
    expect(html).toContain('FAQPage')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/niukx.png"')
    expect(html).toContain('data-umami-event="cta-community-niukx"')
    expect(html).toContain('data-umami-event="cta-install-niukx"')
    expect(html).toContain('data-umami-event="cta-github-niukx"')
    expect(html).toContain('data-umami-event="cta-docker-niukx"')
    expect(html).toContain('navigator.clipboard')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('btn-secondary')
    expect(html).toContain('btn-outline-light')
    expect(html).not.toContain('现已在线')
    expect(html).not.toContain('已有 1000')
    expect((html.match(/<h1>/g) || []).length).toBe(1)
    const pain = html.match(/id="pain"[\s\S]*?id="install"/)?.[0] ?? ''
    expect(pain).toContain('你可以加入官方社区，也可以自己开一份。')
    expect(pain).toContain('一改规则就带走')
    expect(pain).toContain('官方社区不用备机器，自托管一条命令就能跑')
    expect(pain).not.toContain('你该有一份自己能带走的网络')
    expect(pain).not.toContain('成本和运维都不值')
  })

  it('labels the hero primary community CTA as the official community platform', () => {
    const html = buildNiukxLanding('zh-CN')
    const hero = html.match(/<section class="nx-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    const heroPrimary = hero.match(/<a class="btn btn-lg btn-primary"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? ''
    expect(heroPrimary).toContain('官方社区平台')
    expect(heroPrimary).not.toContain('进入社区')
    expect(heroPrimary).toContain('href="https://niukx.waytoai.cn"')
    expect(heroPrimary).toContain('target="_blank"')
    expect(heroPrimary).toContain('rel="noopener noreferrer"')
    expect(heroPrimary).toContain('data-umami-event="cta-community-niukx"')
    expect(hero).toContain('一键自托管')
    expect(hero).toContain('href="#install"')

    const communityButtons =
      html.match(
        /<a class="btn btn-lg btn-primary"[^>]*data-umami-event="cta-community-niukx"[^>]*>[\s\S]*?<\/a>/g
      ) ?? []
    expect(communityButtons).toHaveLength(3)
    expect(communityButtons.every((btn) => btn.includes('官方社区平台'))).toBe(true)
  })

  it('renders a centered wordmark-only hero brand', () => {
    const html = buildNiukxLanding('zh-CN')
    const hero = html.match(/<section class="nx-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('aria-labelledby="nx-brand"')
    expect(hero).not.toContain('class="nx-hero-logo"')
    expect(hero).not.toContain('class="nx-hero-brand-row"')
    expect(hero).not.toMatch(/<img[^>]*class="[^"]*nx-hero-logo/)
    expect(hero).toMatch(/<p class="nx-hero-brand" id="nx-brand">NiukX<\/p>/)
    expect(hero.indexOf('id="nx-brand"')).toBeLessThan(hero.indexOf('<h1>'))
    expect(hero).not.toContain('class="nx-hero-eyebrow"')
    expect((hero.match(/src="\/images\/niukx\/constellation\.png"/g) || []).length).toBe(1)
    expect(hero).toMatch(
      /<div class="nx-actions">[\s\S]*<\/div>\s*<\/div>\s*<img class="nx-constellation" src="\/images\/niukx\/constellation\.png"/
    )
  })

  it('omits the hero trust line', () => {
    const html = buildNiukxLanding('zh-CN')
    expect(html).not.toContain('class="nx-hero-trust"')
    expect(html).not.toContain('2核4G')
    expect(html).toContain('class="nx-constellation"')
  })

  it('renders overseas and China install commands with their own copy buttons', () => {
    const html = buildNiukxLanding('zh-CN')
    const install = html.match(/id="install"[\s\S]*?id="trust"/)?.[0] ?? ''
    expect(install.match(/<pre class="nx-code"><code>/g)).toHaveLength(2)
    expect((install.match(/data-copy="/g) || []).length).toBe(2)
    expect(install).toContain(`data-copy="${INSTALL.replaceAll('"', '&quot;')}"`)
    expect(install).toContain(
      `data-copy="${INSTALL_CN.replaceAll('"', '&quot;')}"`
    )
    expect(install.indexOf('海外或网络能顺畅访问Docker Hub时：')).toBeLessThan(
      install.indexOf('wukongnotnull/sns:latest')
    )
    expect(install.indexOf('国内服务器建议用阿里云镜像，通常更快：')).toBeLessThan(
      install.indexOf('crpi-6hpz6udbnjhvzeit.cn-shanghai.personal.cr.aliyuncs.com')
    )
    expect(install).toContain('data-umami-event="cta-install-niukx"')
    expect(install).not.toContain('class="nx-install-hint"')
    expect(install).not.toContain('限制容器内存用-m 2g')
    expect(install).not.toContain('机器宽裕可改成-m 4g')
    expect(install.match(/class="nx-code-copy"/g)).toHaveLength(2)
    expect(install).not.toMatch(
      /nx-install-block[\s\S]*btn btn-lg btn-primary[\s\S]*data-copy/
    )
    expect(install).toMatch(
      /class="nx-code-frame"[\s\S]*?class="nx-code-copy"[\s\S]*?<pre class="nx-code">/
    )
    expect(install.indexOf('class="nx-code-copy"')).toBeLessThan(install.indexOf('<pre class="nx-code">'))
  })

  it('introduces the official community platform after capabilities', () => {
    const html = buildNiukxLanding('zh-CN')
    expect(html).toContain('id="official"')
    expect(html).toMatch(/id="capabilities"[\s\S]*id="official"[\s\S]*id="pain"/)
    const official = html.match(/id="official"[\s\S]*?id="pain"/)?.[0] ?? ''
    expect(official).toContain('官方社区平台')
    expect(official).toContain('不用自己备机器')
    expect(official).toContain('打开就能进')
    expect(official).toContain('官方聚场')
    expect(official).toContain('与自托管分开')
    expect(official).toContain('href="https://niukx.waytoai.cn"')
    expect(official).toContain('data-umami-event="cta-community-niukx"')
    expect(official).not.toContain('现已在线')
    expect(official).not.toContain('已有 1000')
    expect(official.match(/class="[^"]*\bcard-base\b[^"]*\bnx-card\b/g)).toHaveLength(3)
  })

  it('omits the howto section', () => {
    const html = buildNiukxLanding('zh-CN')
    expect(html).not.toContain('id="howto"')
    expect(html).not.toContain('三步，把社区跑在自己的机器上')
    expect(html).not.toContain('class="nx-howto-note"')
  })

  it('renders locale-prefixed product links', () => {
    const en = buildNiukxLanding('en')
    const tw = buildNiukxLanding('zh-TW')
    expect(en).toContain('href="/en/niukx"')
    expect(en).toContain('Connect 1,000+ capable people')
    expect(en).toContain('Back to WayToAI')
    expect(tw).toContain('href="/zh-TW/niukx"')
    expect(tw).toContain('連接1000+位牛人')
  })

  it('ships a standalone constellation raster', () => {
    expect(existsSync(resolve(process.cwd(), 'public/images/niukx/constellation.png'))).toBe(true)
  })

  it('omits the paths section', () => {
    const html = buildNiukxLanding('zh-CN')
    expect(html).not.toContain('id="paths"')
    expect(html).not.toContain('class="nx-paths"')
    expect(html).toContain('id="install"')
    expect(html).toContain('官方社区平台')
    expect(html).toContain('href="#install"')
  })

  it('renders paper cards for pain, capabilities, and trust', () => {
    const html = buildNiukxLanding('zh-CN')
    const cards = html.match(/class="[^"]*\bcard-base\b[^"]*\bnx-card\b/g) ?? []
    expect(cards).toHaveLength(15)
    expect(html).toContain('class="row g-4 list-unstyled nx-card-grid"')
    expect(html).toMatch(/id="capabilities"[\s\S]*nx-card-grid[\s\S]*id="official"/)
    expect(html).toMatch(/id="official"[\s\S]*nx-card-grid[\s\S]*id="pain"/)
    expect(html).toMatch(/id="pain"[\s\S]*nx-card-grid[\s\S]*id="install"/)
    expect(html).toMatch(/id="trust"[\s\S]*nx-card-grid[\s\S]*id="faq"/)
    expect(html).not.toMatch(/id="top"[\s\S]*nx-card[\s\S]*id="capabilities"/)
    expect(html).not.toMatch(/id="faq"[\s\S]*nx-card[\s\S]*id="cta"/)
  })
})
