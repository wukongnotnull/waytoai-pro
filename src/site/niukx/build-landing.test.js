import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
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
    expect(en.actions.enter).toBe('Official community platform')
    expect(zh.actions.selfHost).toBe('一键自托管')
    expect(zh.paths).toBeUndefined()
    expect(tw.paths).toBeUndefined()
    expect(en.paths).toBeUndefined()
    expect(zh.actions.goInstall).toBeUndefined()
    expect(zh.capabilities.title).toBe('社区该有的事，都在这一套里')
    expect(zh.official.kicker).toBe('官方社区')
    expect(zh.official.title).toBe('官方社区平台')
    expect(zh.official.lede).toBe(
      '不用自己备机器。在官方平台上，你可以新建社区，也可以加入别人的社区。'
    )
    expect(zh.official.items).toEqual([
      { title: '打开就能用', body: '用浏览器打开即可。不用租云服务器，也不用自己安装。' },
      { title: '新建或加入', body: '想自己办，就开一个社区。想进别人的，加入就行。' },
      { title: '和自己搭的分开', body: '官方平台上的社区，和你在自己服务器上搭的，互不相通。' },
    ])
    expect(tw.official.title).toBe('官方社群平台')
    expect(en.official.title).toBe('Official community platform')
    expect(en.official.items).toEqual([
      { title: 'Open and use it', body: 'Open it in a browser. No cloud server to rent, and nothing to install yourself.' },
      {
        title: 'Start or join',
        body: 'Start a community on this platform. Want to walk in? Join one that is already there.',
      },
      { title: 'Kept apart from yours', body: 'Communities on the official platform and the platform you run on your server do not mix.' },
    ])
    expect(zh.trust.title).toBe('两条路，互不相通')
    expect(zh.close.lead).toBe('要开社区或加入别人的，用官方平台。要自己的平台，把软件装到你的云服务器上。')
    expect(zh.faq.items.find((item) => item.q === '和微信群有什么不同？')?.a).toBe(
      '官方平台上，社区开在这个平台里。自己搭的，平台和数据都在你的云服务器上。都不是把微信里的人搬过来。'
    )
    expect(zh.pain.title).toBe('社交关系不该锁在别人的平台里')
    expect(zh.pain.lede).toBe(
      '粉丝、学员、同行散落在别人的产品里。规则一变，关系就断。你可以在官方平台上开社区或加入别人的，也可以自己搭一份平台。'
    )
    expect(zh.pain.items).toEqual([
      { title: '人在别人家里', body: '关系存在别人的账号体系里，一改规则就带走。' },
      { title: '规则说变就变', body: '平台改推荐、改分成、改封禁，社区跟着晃。' },
      { title: '想自己办，又太重', body: '从零搭一套太重。官方平台不用备机器。要自己的平台，把软件装到你的云服务器上就行。' },
    ])
    expect(tw.pain.lede).toBe(
      '粉絲、學員、同行散落在別人的產品裡。規則一變，關係就斷。你可以在官方平台上開社群或加入別人的，也可以自己搭一份平台。'
    )
    expect(tw.pain.items).toEqual([
      { title: '人在別人家裡', body: '關係存在別人的帳號體系裡，一改規則就帶走。' },
      { title: '規則說變就變', body: '平台改推薦、改分成、改封禁，社群跟著晃。' },
      { title: '想自己辦，又太重', body: '從零搭一套太重。官方平台不用備機器。要自己的平台，把軟體裝到你的雲伺服器上就行。' },
    ])
    expect(en.pain.lede).toBe(
      'Fans, students, and peers live in other people’s products. When the rules change, the ties snap. On the official platform you can start a community or join someone else’s. You can also run your own platform.'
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
        body: 'Building from zero is too heavy. The official platform needs no server. Want your own platform? Put the software on your cloud server.',
      },
    ])
    expect(zh.pain.items).toHaveLength(3)
    expect(zh.capabilities.items).toEqual([
      { title: '私域社区', body: '专属会员空间。谁能进、谁能看，由你定。人留下，关系也留下。' },
      { title: '知识付费', body: '课程、专栏、直播打赏都在社区里，内容可以直接卖给会员。' },
      { title: '粉丝圈', body: '创作者开自己的圈子，粉丝关注、互动、打赏都在同一块阵地上。' },
      { title: '垂直社区', body: '按行业、兴趣、地域建社区，同路人聚在一起。' },
      { title: '轻电商', body: '商品上架、下单、收款都在社区里，不用把人赶到外面。' },
      { title: '即时社交', body: '私信、群聊、@提醒，消息是实时的。' },
    ])
    expect(tw.capabilities.items).toEqual([
      { title: '私域社群', body: '專屬會員空間。誰能進、誰能看，由你定。人留下，關係也留下。' },
      { title: '知識付費', body: '課程、專欄、直播打賞都在社群裡，內容可以直接賣給會員。' },
      { title: '粉絲圈', body: '創作者開自己的圈子，粉絲關注、互動、打賞都在同一塊陣地上。' },
      { title: '垂直社群', body: '按行業、興趣、地域建社群，同路人聚在一起。' },
      { title: '輕電商', body: '商品上架、下單、收款都在社群裡，不用把人趕到外面。' },
      { title: '即時社交', body: '私訊、群聊、@提醒，訊息是即時的。' },
    ])
    expect(en.capabilities.items).toEqual([
      {
        title: 'Private community',
        body: 'A members-only space. You decide who can enter and who can see. People stay, and so do the ties.',
      },
      {
        title: 'Paid knowledge',
        body: 'Courses, columns, and live tips live in the community. Content can be sold to members.',
      },
      {
        title: 'Fan circle',
        body: 'Creators open their own circle. Follows, talk, and tips stay on the same ground.',
      },
      {
        title: 'Vertical communities',
        body: 'Start communities by trade, interest, or place, and gather people on the same road.',
      },
      {
        title: 'Light commerce',
        body: 'List goods, take orders, and get paid inside the community. No detour.',
      },
      {
        title: 'Instant messaging',
        body: 'Direct messages, group chat, and @mentions. Messages are real-time.',
      },
    ])
    expect(zh.howto).toBeUndefined()
    expect(zh.faq.items).toHaveLength(6)
    expect(zh.faq.items.some((item) => item.q.includes('1000'))).toBe(false)
    expect(zh.faq.items.find((item) => item.q === '必须自己有服务器吗？')?.a).toBe(
      '在官方平台上开社区或加入别人的，不用。自己搭平台，需要一台云服务器，能跑Docker：2核 / 2GB / 20GB（软件包大约800MB），放行80端口。'
    )
    expect(zh.faq.items.find((item) => item.q === '初始账号怎么拿？')?.a).toBe(
      '自己搭好后，第一次会有两个管理员账号：管整个平台的superadmin，以及默认社区的admin。登录后请马上改密码。看运行记录里的「自托管初始账号」，或执行docker exec sns cat /data/initial-admin.txt。'
    )
    expect(zh.faq.items.find((item) => item.q === '怎么升级？')?.a).toBe(
      '自己搭的，人和数据还在。安装时如果带上了docker.sock，可在后台「系统版本」一键升级，系统会选更快的下载源。也可以按上面两条命令换新版本。'
    )
    expect(zh.installCommand).toBe(INSTALL)
    expect(tw.installCommand).toBe(INSTALL)
    expect(en.installCommand).toBe(INSTALL)
    expect(zh.installCommandCn).toBe(INSTALL_CN)
    expect(tw.installCommandCn).toBe(INSTALL_CN)
    expect(en.installCommandCn).toBe(INSTALL_CN)
    expect(zh.install.hubCaption).toBe('云服务器能顺畅访问Docker Hub时，用这条：')
    expect(zh.install.cnCaption).toBe('国内云服务器建议用阿里云这条，通常更快：')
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
    expect(zh.meta.description).toBe(
      '想开社区，或加入别人的社区。也可以把NiukX装到自己的云服务器上，搭一份自己的社区平台。'
    )
    expect(zh.meta.description).not.toContain('愿景')
    expect(zh.meta.description).not.toMatch(/已有\s*1000|现已在线/)
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { niukxLanding } = getNiukxMessages('fr')
    expect(niukxLanding.hero.title).toBe('连接1000+位牛人')
  })

  it('keeps i18n-dist NiukX needles on the current hero titles', () => {
    const src = readFileSync(
      resolve(dirname(fileURLToPath(import.meta.url)), '../../../scripts/assert-i18n-dist.mjs'),
      'utf8'
    )
    expect(src).toContain("'连接1000+位牛人'")
    expect(src).toContain("'連接1000+位牛人'")
    expect(src).toContain("'Connect 1,000+ capable people'")
    expect(src).toContain("'id=\"official\"'")
    expect(src).toContain("'-m 2g'")
    expect(src).not.toContain("'连接1000位牛人'")
    expect(src).not.toContain("'連接1000位牛人'")
    expect(src).not.toContain("'Connect 1,000 capable people'")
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
    expect(html).toContain('云服务器能顺畅访问Docker Hub时，用这条：')
    expect(html).toContain('国内云服务器建议用阿里云这条，通常更快：')
    expect(html).toContain('课程、专栏、直播打赏都在社区里，内容可以直接卖给会员。')
    expect(html).toContain('私信、群聊、@提醒，消息是实时的。')
    expect(html).toContain('专属会员空间。谁能进、谁能看，由你定。')
    expect(html).toContain('商品上架、下单、收款都在社区里')
    expect(html).toContain('2核 / 2GB / 20GB（软件包大约800MB）')
    expect(html).toContain('管整个平台的superadmin')
    expect(html).toContain('可在后台「系统版本」一键升级')
    expect(html).not.toContain('2核 / 4GB')
    expect(html).toContain('src="/images/niukx/constellation.webp"')
    expect(html).toContain('fetchpriority="high"')
    expect(html).toContain('decoding="async"')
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
    expect(html).not.toContain('愿景')
    expect(html).not.toContain('不是统计')
    expect((html.match(/<h1>/g) || []).length).toBe(1)
    const pain = html.match(/id="pain"[\s\S]*?id="install"/)?.[0] ?? ''
    expect(pain).toContain('你可以在官方平台上开社区或加入别人的，也可以自己搭一份平台。')
    expect(pain).toContain('一改规则就带走')
    expect(pain).toContain('要自己的平台，把软件装到你的云服务器上就行')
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
    expect(communityButtons).toHaveLength(2)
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
    expect((hero.match(/src="\/images\/niukx\/constellation\.webp"/g) || []).length).toBe(1)
    expect(hero).toMatch(
      /<div class="nx-actions">[\s\S]*<\/div>\s*<\/div>\s*<img class="nx-constellation" src="\/images\/niukx\/constellation\.webp"/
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
    expect(install.indexOf('云服务器能顺畅访问Docker Hub时，用这条：')).toBeLessThan(
      install.indexOf('wukongnotnull/sns:latest')
    )
    expect(install.indexOf('国内云服务器建议用阿里云这条，通常更快：')).toBeLessThan(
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
    expect(official).toContain('打开就能用')
    expect(official).toContain('新建或加入')
    expect(official).toContain('和自己搭的分开')
    expect(official).not.toContain('愿景')
    expect(official).not.toContain('class="nx-actions"')
    expect(official).not.toContain('href="https://niukx.waytoai.cn"')
    expect(official).not.toContain('data-umami-event="cta-community-niukx"')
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
    const webp = resolve(process.cwd(), 'public/images/niukx/constellation.webp')
    const png = resolve(process.cwd(), 'public/images/niukx/constellation.png')
    expect(existsSync(webp)).toBe(true)
    expect(existsSync(png)).toBe(false)
    expect(statSync(webp).size).toBeLessThan(200_000)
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
