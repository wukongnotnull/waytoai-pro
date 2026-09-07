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
  -m 4g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`,
  hero: {
    eyebrow: 'NiukX',
    title: 'Connect 1,000 capable people',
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
  capabilities: {
    kicker: 'Capabilities',
    title: 'What a community needs, all in this stack',
    items: [
      { title: 'Private community', body: 'Give members a space that is yours. People stay, and so do the ties.' },
      { title: 'Paid knowledge', body: 'Courses, columns, and tips. Content can become income.' },
      { title: 'Fan circle', body: 'Creators and fans talk on the same ground, without another app.' },
      { title: 'Vertical communities', body: 'Gather by trade, interest, or place, and find people on the same road.' },
      { title: 'Light commerce', body: 'Goods, orders, and payments stay in the community. No detour.' },
      { title: 'Instant messaging', body: 'Messages, groups, and mentions keep the community alive.' },
    ],
  },
  install: {
    kicker: 'Install',
    title: 'One command, your network',
    hint: 'Env vars, upgrades, and backups live on Docker Hub. Update checks use the public latest.json.',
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
      { q: 'Do I need my own server?', a: 'Not to enter the community. Self-hosting needs a Docker host: 20+, 2 cores / 4 GB / 20 GB, port 80 open.' },
      { q: 'Are there 1,000 people already?', a: 'No. That line is the aim, not a headcount.' },
      { q: 'Where is the data?', a: 'Self-host data lives on your volume. Entering the community uses the official instance at niukx.waytoai.cn.' },
      { q: 'How do I get the first accounts?', a: 'Read docker logs sns or /data/initial-admin.txt inside the container.' },
      { q: 'How do I upgrade?', a: 'Replace the image using Docker Hub and the public latest.json. This page does not promise unattended upgrades.' },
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
