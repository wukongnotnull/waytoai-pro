export const imageInspirerLanding = {
  meta: {
    title: 'Image Inspirer | 1538 image prompt cases',
    description:
      '1,538 image prompt cases across 13 categories. See it. Learn it. Adapt it.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'Image Inspirer',
  actions: {
    install: 'Install',
    github: 'View GitHub',
    installFull: 'Install Image Inspirer',
    copyInstall: 'Copy command',
    copied: 'Copied',
  },
  links: {
    github: 'https://github.com/wukongnotnull/image-inspirer',
    install: 'https://github.com/wukongnotnull/image-inspirer#installation',
  },
  installCommand: 'npx skills add wukongnotnull/image-inspirer',
  hero: {
    eyebrow: 'Image Inspirer.skill',
    title: 'See it. Learn it. Adapt it.',
    lead: '1,538 cases across 13 categories.',
    detail: 'Every case ships with a finished image. See it, then make it yours.',
    trust: '13 categories · 1538 cases · GPT-Image2 · Apache-2.0',
  },
  demo: {
    aria: 'Example of searching cases and reusing a prompt',
    chrome: 'image-inspirer',
    userLabel: 'user',
    user: 'Any examples of infographic visualization?',
    skillLabel: 'skill',
    skill: 'Reading Infographics & Data Viz, found 149 cases',
    caseKicker: 'Case 01 · 9:16',
    caseTitle: 'Urban Metabolism Atlas',
    caseBody: 'Isometric cutaway infographic in an engineering white-paper style.',
  },
  pain: {
    kicker: 'The problem',
    title: 'The prompt is written. The image still misses.',
    items: [
      'The prompt is flying before the need is clear.',
      'You can find pictures. Not cases with finished images.',
      'Vague type, subject, or style, and the render fails.',
    ],
    close: '1,538 cases and a pitfall method, ready inside your agent.',
  },
  capabilities: {
    kicker: 'Capabilities',
    title: 'Search, guide, and rewrite',
    items: [
      {
        title: 'Search cases and reuse them',
        body: 'Route by type. Pick prompts that already have a finished image.',
      },
      {
        title: 'Ask first, then draw',
        body: 'Confirm type, subject, use, style, and ratio.',
      },
      {
        title: 'Rewrite from a case',
        body: 'Change subject, headline, and constraints. Do not guess from a blank page.',
      },
      {
        title: 'Pitfalls become constraints',
        body: 'Readable text, locked style, complete parameters.',
      },
    ],
  },
  categories: {
    kicker: 'Categories',
    title: '13 categories, 1,538 cases',
    lede: 'Each type has prompts and finished images. Search by use.',
    totalLabel: 'Total',
    items: [
      { name: 'Posters & Layout', count: '344', hint: 'Campaigns, movie posters, covers' },
      { name: 'Photography & Realism', count: '258', hint: 'Portraits, product, fashion' },
      { name: 'Illustration & Art', count: '206', hint: 'Anime, ink, watercolor, sci-fi' },
      { name: 'UI & Interface', count: '161', hint: 'Apps, pages, components, shots' },
      { name: 'Infographics & Data Viz', count: '149', hint: 'Infographics, flows, exploded views' },
      { name: 'E-commerce & Products', count: '103', hint: 'Hero shots, detail pages, ads' },
      { name: 'Other Applications', count: '94', hint: 'Composites and mashups' },
      { name: 'Characters & Roles', count: '65', hint: 'Character sheets, cards, action' },
      { name: 'Branding & Logos', count: '51', hint: 'Logos, brand systems, icons' },
      { name: 'Scenes & Narrative', count: '37', hint: 'Cinematic frames and storyboards' },
      { name: 'Architecture & Space', count: '36', hint: 'Interiors, renders, cities' },
      { name: 'Documents & Publications', count: '20', hint: 'Magazines, menus, notes' },
      { name: 'Historical & Ancient Styles', count: '14', hint: 'Dynasties, figures, Chinese chic' },
    ],
  },
  howto: {
    kicker: 'How to use',
    title: 'Three paths',
    steps: [
      {
        strong: 'You already know the job',
        text: 'Search by type, reuse the closest case, then rewrite.',
      },
      {
        strong: 'You only want “something nice”',
        text: 'Confirm type, use, and style, then pick a direction.',
      },
      {
        strong: 'You need a custom image',
        text: 'Lock subject, headline, ratio, and constraints.',
      },
    ],
  },
  install: {
    kicker: 'Install',
    title: 'Add it to the agent you already use',
    pathLabel: 'terminal',
    afterLabel: 'After install, you can say',
    alt: 'Or send the repository URL to your agent and ask it to install.',
    prompts: [
      'Find infographic visualization examples',
      'Generate a Chinese-style poster prompt',
      'Give me a nice image',
    ],
  },
  principles: {
    kicker: 'Pitfalls',
    title: 'Lock these five things first',
    items: [
      { strong: 'Clear type', text: 'Poster, UI, photography, or illustration—name the category.' },
      { strong: 'Specific subject', text: 'Name the person, object, or scene. “Nice” is not enough.' },
      { strong: 'Locked-in style', text: 'Photoreal, cinematic, minimal, or Chinese aesthetic—say it.' },
      { strong: 'Complete parameters', text: 'Ratio, resolution, and composition belong in the prompt.' },
      { strong: 'Readable text', text: 'If the image contains words, require them to be readable.' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Install and use',
    items: [
      {
        q: 'What is Image Inspirer?',
        a: 'A skill for agents. Search 1,538 cases by type, then rewrite from them.',
      },
      {
        q: 'How do I install it?',
        a: 'Run npx skills add wukongnotnull/image-inspirer. Or paste the GitHub URL to your agent.',
      },
      {
        q: 'How is this different from a prompt template?',
        a: 'Every case ships with a finished image, plus type-specific constraints.',
      },
      {
        q: 'Do I need an account or a network?',
        a: 'The skill and cases live locally. Rendering still depends on your image model.',
      },
    ],
  },
  close: {
    kicker: 'Next',
    title: 'Start with one picture',
    lead: 'See an image that works, then rewrite it into yours.',
    statement: 'See it. Learn it. Adapt it.',
  },
  footer: {
    backHome: 'Back to WayToAI',
    tagline: 'IMAGE INSPIRER · APACHE-2.0 · © Wukong NotNull',
  },
}
