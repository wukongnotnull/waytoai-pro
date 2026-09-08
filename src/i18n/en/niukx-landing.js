export const niukxLanding = {
  meta: {
    title: 'NiukX — Let everyone have their own social network',
    description:
      'Connecting 1,000 capable people is the aim. Enter the community, or run your own social network with Docker.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'NiukX',
  actions: {
    enter: 'Official community',
    selfHost: 'Self-host in one command',
    copyCommand: 'Copy command',
    copied: 'Copied',
    openGithub: 'Open GitHub',
    openDockerHub: 'Docker Hub',
  },
  links: {
    community: 'https://niukx.waytoai.cn',
    github: 'https://github.com/wukongnotnull/NiukX',
    dockerHub: 'https://hub.docker.com/r/wukongnotnull/sns',
    latestJson: 'https://raw.githubusercontent.com/wukongnotnull/NiukX/main/latest.json',
  },
  installCommand: `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 2g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`,
  installCommandCn: `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 2g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  crpi-6hpz6udbnjhvzeit.cn-shanghai.personal.cr.aliyuncs.com/wukongnotnull/sns:latest`,
  hero: {
    eyebrow: 'NiukX',
    title: 'Connect 1,000+ capable people',
    lead: 'Let everyone have their own social network',
    constellationAlt: '',
  },
  pain: {
    kicker: 'Pain',
    title: 'Relationships should not be locked on someone else’s platform',
    lede: 'Fans, students, and peers live in other people’s products. When the rules change, the ties snap. You can join the official community, or start your own.',
    items: [
      { title: 'People live in someone else’s house', body: 'The relationships sit in another account system. One rule change and they are gone.' },
      { title: 'Rules flip overnight', body: 'Feeds, cuts, and bans move, and the community sways with them.' },
      { title: 'Running your own is too heavy', body: 'Building from zero is too heavy. The official community needs no server; self-host runs in one command.' },
    ],
  },
  official: {
    kicker: 'Official community',
    title: 'Official community platform',
    lede: 'No server of your own. Join the official instance at niukx.waytoai.cn, meet people first, then decide whether to run your own.',
    items: [
      { title: 'Open and walk in', body: 'Visit the official instance in a browser. No host to provision, and no Docker to run.' },
      { title: 'The official gathering', body: 'Connecting 1,000+ capable people is the aim. This is the official community, not the instance you mount on a volume.' },
      { title: 'Kept apart from self-host', body: 'The hosted community and a self-hosted instance do not pretend to be each other. People and data on the official side stay there; your own run writes into your volume.' },
    ],
  },
  capabilities: {
    kicker: 'Capabilities',
    title: 'What a community needs, all in this stack',
    items: [
      { title: 'Private community', body: 'A dedicated member space to keep high-value users and build a branded private pool.' },
      { title: 'Paid knowledge', body: 'Courses, columns, and live tips — multiple ways to turn knowledge into income.' },
      { title: 'Fan circle', body: 'KOLs and creators talk with fans in depth, on ground that is theirs.' },
      { title: 'Vertical communities', body: 'Gather by industry, interest, or place, and connect people on the same road.' },
      { title: 'Light commerce', body: 'Goods, orders, and payments sit inside the community so content and trade stay together.' },
      { title: 'Instant messaging', body: 'Real-time messages, group chat, and @mentions keep the community active.' },
    ],
  },
  install: {
    kicker: 'Install',
    title: 'One command, your network',
    hubCaption: 'When Docker Hub is reachable (overseas or an open network):',
    cnCaption: 'On servers in China, the Alibaba Cloud image is usually faster:',
    hint: 'Use -m 2g to cap memory; raise to -m 4g if the host has room. Keep docker.sock to one-click upgrade later; omit it and upgrade by hand from Docker Hub. Update checks use the public latest.json.',
  },
  trust: {
    kicker: 'Trust',
    title: 'Two paths, neither pretends',
    items: [
      'Self-host writes into the Docker volume you mount.',
      'The hosted community and your instance stay separate. Neither pretends to be the other.',
      'The update list is public. This page invents no license or paid plan.',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Questions',
    items: [
      { q: 'Do I need my own server?', a: 'Not to enter the community. Self-hosting needs a Docker 20+ host: 2 cores / 2 GB / 20 GB (image about 800 MB), port 80 open.' },
      { q: 'Are there 1,000 people already?', a: 'No. That line is the aim, not a headcount.' },
      { q: 'Where is the data?', a: 'Self-host data lives on your volume. Entering the community uses the official instance at niukx.waytoai.cn.' },
      { q: 'How do I get the first accounts?', a: 'Read docker logs sns for the self-host bootstrap accounts, or run docker exec sns cat /data/initial-admin.txt. First install creates two admins: cross-tenant superadmin, and admin for the default community. Change those passwords right away.' },
      { q: 'How do I upgrade?', a: 'Data stays in the sns-data volume; removing the container does not drop it. With docker.sock mounted, a superadmin can one-click upgrade under System Version; the system picks the faster of Docker Hub or Alibaba Cloud. Or follow the China / overseas commands on Docker Hub. Update checks use the public latest.json.' },
      { q: 'How is this different from a WeChat group?', a: 'Self-hosting puts the instance and data on your side. Entering the community joins the official instance; it does not move WeChat relationships over.' },
      { q: 'Does it cost money?', a: 'Use the public install path as the repo describes. This page does not promise a commercial SLA or invent a price.' },
    ],
  },
  close: {
    kicker: 'Next',
    title: 'A social network can be yours.',
    lead: 'Want people? Enter the community. Want your own instance? Run one on your machine.',
  },
  footer: {
    backHome: 'Back to WayToAI',
    tagline: 'NiukX · WuKongNotNull',
  },
}
