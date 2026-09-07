export const niukxLanding = {
  meta: {
    title: 'NiukX — Let everyone have their own social network',
    description:
      'Connecting 1,000 capable people is the aim. Enter the community, or run your own social network with Docker.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'NiukX',
  actions: {
    enter: 'Enter the community',
    selfHost: 'Self-host in one command',
    goInstall: 'Go to install',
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
    eyebrow: 'SELF-HOSTED SOCIAL',
    title: 'Connect 1,000 capable people',
    lead: 'Let everyone have their own social network',
    trust: 'Docker · 2 cores / 4 GB · data on your machine',
    constellationAlt: '',
  },
  pain: {
    kicker: 'Pain',
    title: 'Relationships should not be locked on someone else’s platform',
    lede: 'Fans, students, and peers live in other people’s products. When the rules change, the ties snap. You should have a network you can take with you.',
    items: [
      { title: 'People live in someone else’s house', body: 'The relationships sit in another account system. You cannot take them.' },
      { title: 'Rules flip overnight', body: 'Feeds, cuts, and bans move, and the community sways with them.' },
      { title: 'Running your own is too heavy', body: 'Building a community from zero costs more than it is worth.' },
    ],
  },
  capabilities: {
    kicker: 'Capabilities',
    title: 'What a community needs, on a network you own',
    items: [
      { title: 'Private community', body: 'Give members a space that is yours. People stay, and so do the ties.' },
      { title: 'Paid knowledge', body: 'Courses, columns, and tips. Content can become income.' },
      { title: 'Fan circle', body: 'Creators and fans talk on the same ground, without another app.' },
      { title: 'Vertical communities', body: 'Gather by trade, interest, or place, and find people on the same road.' },
      { title: 'Light commerce', body: 'Goods, orders, and payments stay in the community. No detour.' },
      { title: 'Instant messaging', body: 'Messages, groups, and mentions keep the community alive.' },
    ],
  },
  paths: {
    kicker: 'Two paths',
    title: 'Look around first, or run your own',
    joinTitle: 'Enter the community',
    joinBody: 'Visit the hosted community first.',
    hostTitle: 'Own your network',
    hostBody: 'One command starts your instance.',
  },
  howto: {
    kicker: 'How',
    title: 'Three steps to run the community on your machine',
    note: 'Docker 20+, 2 cores / 4 GB / 20 GB, port 80 open.',
    steps: [
      { strong: 'Run it', text: 'Use the docker run command in the install block.' },
      { strong: 'Get accounts', text: 'Find the self-host bootstrap accounts in docker logs sns, or read /data/initial-admin.txt. You get admin and super_admin.' },
      { strong: 'Open it', text: 'Front door http://<public-ip>/ , admin http://<public-ip>/admin/ . First boot takes about 1–2 minutes.' },
    ],
  },
  install: {
    kicker: 'Install',
    title: 'One command, your network',
    hint: 'Env vars, upgrades, and backups live on Docker Hub. Update checks use the public latest.json.',
  },
  trust: {
    kicker: 'Trust',
    title: 'The data stays on your machine',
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
      { q: 'How is this different from a WeChat group?', a: 'You own the instance and the data. The rules sit with you.' },
      { q: 'Does it cost money?', a: 'Use the public install path as the repo describes. This page does not promise a commercial SLA or invent a price.' },
    ],
  },
  close: {
    kicker: 'Next',
    title: 'A social network can be yours.',
    lead: 'Walk the community first, or run a copy on your machine.',
  },
  footer: {
    backHome: 'Back to WayToAI',
    tagline: 'NiukX · WuKongNotNull',
  },
}
