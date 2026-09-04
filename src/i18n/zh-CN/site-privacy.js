export const sitePrivacy = {
  meta: {
    title: '网站隐私说明',
    description: 'AI之道官网如何使用自建Umami做访问概览：收集什么、用于什么、数据放在哪',
  },
  brandHomeLabel: 'AI之道',
  eyebrow: 'Privacy',
  h1: '网站隐私说明',
  effectiveLabel: '生效',
  updatedLabel: '更新',
  effectiveDate: '2026-09-04',
  updatedDate: '2026-09-04',
  leadHtml:
    '本说明覆盖<strong>waytoai.cn</strong>网站（含各语言与产品页）的访问统计。Chrono Bee等<strong>应用内</strong>数据仍以各产品隐私政策为准。',
  operatorHtml:
    '<strong>运营方：</strong>悟空非空也 · <strong>联系邮箱：</strong><a href="mailto:1390128154@qq.com">1390128154@qq.com</a>',
  footer: { navAria: '相关页面', backHome: '返回首页' },
  footerTag: 'WAYTOAI · PRIVACY',
  articleHtml: `
<h2>1. 我们收集什么</h2>
<p>为了解官网被如何访问，我们在生产站waytoai.cn加载自建的<strong>Umami</strong>。浏览器会向<code>analytics.waytoai.cn</code>上报页面路径、来源（referrer）、大致设备与浏览器信息等聚合指标。我们用它们查看浏览量、独立访客估算、热门路径与来源分布。</p>
<p>我们<strong>不</strong>用这些数据做广告画像，也<strong>不</strong>做跨站营销追踪。</p>

<h2>2. 仪表盘与子域</h2>
<p>统计服务跑在我们自己的服务器上，对外主机名为<code>analytics.waytoai.cn</code>。查看报表需要登录；我们关闭公开分享链接。采集脚本可被访客浏览器访问，这不等于报表对公众开放。</p>

<h2>3. IP与Cookie</h2>
<p>Umami报表<strong>不保存原始IP</strong>。采集子域的Web访问日志已关闭。服务端可能瞬时使用请求地址生成访客哈希或粗略地区，不把原始地址写入可查询的运营报表。</p>
<p>Umami默认可在无Cookie的情况下工作。因此本站不弹同意条：脚本仅在正式域名waytoai.cn加载，本地与预览环境不上报。</p>

<h2>4. 用途与期限</h2>
<p>仅用于运营概览与改进网站。保留期限以Umami后台设置为准，一般为滚动聚合，不作广告用途。</p>

<h2>5. 联系</h2>
<p>如有疑问或权利请求，请写信至<a href="mailto:1390128154@qq.com">1390128154@qq.com</a>。</p>
`,
}
