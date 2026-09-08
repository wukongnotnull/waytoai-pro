export const niukxLanding = {
  meta: {
    title: 'NiukX — Let everyone have their own social network',
    description:
      'Start a community, or join someone else’s. You can also put NiukX on your cloud server and run your own community platform.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'NiukX',
  actions: {
    enter: 'Official community platform',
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
    lede: 'Fans, students, and peers live in other people’s products. When the rules change, the ties snap. On the official platform you can start a community or join someone else’s. You can also run your own platform.',
    items: [
      { title: 'People live in someone else’s house', body: 'The relationships sit in another account system. One rule change and they are gone.' },
      { title: 'Rules flip overnight', body: 'Feeds, cuts, and bans move, and the community sways with them.' },
      { title: 'Running your own is too heavy', body: 'Building from zero is too heavy. The official platform needs no server. Want your own platform? Put the software on your cloud server.' },
    ],
  },
  official: {
    kicker: 'Official community',
    title: 'Official community platform',
    lede: 'No server of your own. On the official platform you can start a community, or join one someone else already started.',
    items: [
      { title: 'Open and use it', body: 'Open it in a browser. No cloud server to rent, and nothing to install yourself.' },
      { title: 'Start or join', body: 'Start a community on this platform. Want to walk in? Join one that is already there.' },
      { title: 'Kept apart from yours', body: 'Communities on the official platform and the platform you run on your server do not mix.' },
    ],
  },
  capabilities: {
    kicker: 'Capabilities',
    title: 'What a community needs, all in this stack',
    items: [
      { title: 'Private community', body: 'A members-only space. You decide who can enter and who can see. People stay, and so do the ties.' },
      { title: 'Paid knowledge', body: 'Courses, columns, and live tips live in the community. Content can be sold to members.' },
      { title: 'Fan circle', body: 'Creators open their own circle. Follows, talk, and tips stay on the same ground.' },
      { title: 'Vertical communities', body: 'Start communities by trade, interest, or place, and gather people on the same road.' },
      { title: 'Light commerce', body: 'List goods, take orders, and get paid inside the community. No detour.' },
      { title: 'Instant messaging', body: 'Direct messages, group chat, and @mentions. Messages are real-time.' },
    ],
  },
  install: {
    kicker: 'Install',
    title: 'One command, on your cloud server',
    hubCaption: 'When your cloud server can reach Docker Hub, use this:',
    cnCaption: 'On a server in China, this Alibaba Cloud line is usually faster:',
  },
  trust: {
    kicker: 'Trust',
    title: 'Two paths, they do not mix',
    items: [
      'On the platform you run, people and posts stay on your cloud server.',
      'The official platform and the one you run stay apart. They do not mix.',
      'How to update can be checked in public. This page invents no paid plan.',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Questions',
    items: [
      { q: 'Do I need my own server?', a: 'Not to start or join a community on the official platform. To run your own platform you need a cloud server that can run Docker: 2 cores / 2 GB / 20 GB (software package about 800 MB), port 80 open.' },
      { q: 'Where is the data?', a: 'On the official platform, it stays there. On the platform you run, it stays on your cloud server.' },
      { q: 'How do I get the first accounts?', a: 'After you run your own platform, the first start creates two admin accounts: superadmin for the whole platform, and admin for the default community. Change those passwords right away. Read the run log for the self-host bootstrap accounts, or run docker exec sns cat /data/initial-admin.txt.' },
      { q: 'How do I upgrade?', a: 'People and data stay put. If you mounted docker.sock at install, you can one-click upgrade under System Version; the system picks the faster download. Or replace the version with the two commands above.' },
      { q: 'How is this different from a WeChat group?', a: 'On the official platform, communities live on that platform. On the one you run, the platform and data sit on your cloud server. Neither moves people over from WeChat.' },
      { q: 'Does it cost money?', a: 'Use the public install path as described. This page does not promise a commercial service or invent a price.' },
    ],
  },
  close: {
    kicker: 'Next',
    title: 'A social network can be yours.',
    lead: 'To start or join a community, use the official platform. For your own platform, put the software on your cloud server.',
  },
  footer: {
    backHome: 'Back to WayToAI',
    tagline: 'NiukX · WuKongNotNull',
  },
}
