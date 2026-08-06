export const icpHtml = `<a href="https://beian.mps.gov.cn/#/query/webSearch?code=32011302321693" target="_blank" class="text-muted text-decoration-none me-3">苏公网安备32011302321693</a>
                        <a href="https://beian.miit.gov.cn/#/Integrated/index" target="_blank" class="text-muted text-decoration-none">苏ICP备2021034291号-5</a>`

/** Social link definitions; titles come from locale catalogs via titleKey. */
export const socialLinkDefs = [
  { href: '#', icon: 'fab fa-weixin', titleKey: 'wechat', modalTarget: '#wechatModal' },
  {
    href: 'https://www.douyin.com/user/MS4wLjABAAAATbCILLWrC9Z4A58HfH9ErC8VnnAovp8zRnf_BdltpaE',
    icon: 'fab fa-tiktok',
    titleKey: 'douyin',
  },
  {
    href: 'https://www.xiaohongshu.com/user/profile/5ca89c2f000000001100952b',
    icon: 'fas fa-book',
    titleKey: 'xiaohongshu',
  },
  {
    href: 'https://space.bilibili.com/456634391',
    icon: 'fab fa-bilibili',
    titleKey: 'bilibili',
  },
  {
    href: 'https://github.com/WuKongNotNull',
    icon: 'fab fa-github',
    titleKey: 'github',
  },
  {
    href: 'https://www.youtube.com/channel/UCpk8HowTL4QKVq6K9vWUpnA',
    icon: 'fab fa-youtube',
    titleKey: 'youtube',
  },
  {
    href: 'https://www.zhihu.com/people/wukongnotnull',
    icon: 'fab fa-zhihu',
    titleKey: 'zhihu',
  },
  {
    href: 'https://x.com/wukongnotnull',
    icon: 'fab fa-twitter',
    titleKey: 'twitter',
  },
]

/** @deprecated Prefer socialLinkDefs + locale titles; kept for design-system. */
export const socialLinks = socialLinkDefs.map((def) => ({
  href: def.href,
  icon: def.icon,
  title:
    {
      wechat: '微信公众号',
      douyin: '抖音',
      xiaohongshu: '小红书',
      bilibili: 'B站',
      github: 'GitHub',
      youtube: 'YouTube',
      zhihu: '知乎',
      twitter: 'Twitter',
    }[def.titleKey],
  ...(def.modalTarget ? { modalTarget: def.modalTarget } : {}),
}))
