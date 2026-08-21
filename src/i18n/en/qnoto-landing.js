export const qnotoLanding = {
  meta: {
    title: 'Qnoto — Jot it down. Fast.',
    description:
      'Hover the MacBook notch and the note panel drops in. Local Markdown notes. No account. Works offline.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'Qnoto',
  heroEyebrow: 'Qnoto, as in Quick Note',
  heroH1: 'Jot it down. Fast. Record faster than you forget.',
  heroLead: 'Inspiration strikes — hover the notch, jot it down.',
  heroTrust: 'macOS 14 or later. Apple Silicon and Intel.',
  heroShots: {
    switcher: 'Switch preview',
    placeholder: 'Screenshot placeholder',
    panel: { label: 'Quick note panel' },
    notes: { label: 'Multiple notes' },
  },
  heroDemo: {
    aria: 'Interactive demo: hover the notch to open the note panel',
    notchLabel: 'Notch, hover to expand',
    switcher: 'Switch notes',
    addNote: 'New note',
    startTyping: 'Start typing…',
    hover: 'Hover',
    click: 'Click',
    osMenu: ['Finder', 'File', 'Edit', 'View', 'Go', 'Window', 'Help'],
    osTime: '23:27',
    tourType: [
      '# Files stay here',
      'No account. No network.',
      '',
      '## Plain files',
      '- One `.md` each',
      '- **You pick the folder**',
      '- *Open in any editor*',
    ].join('\n'),
    notes: [
      { label: 'Notch', body: '# Hover to open\n⌥⌘N from anywhere.' },
      { label: 'To-do', body: '## Tick as you go\n- [ ] A passing task\n- [x] Click the box' },
      { label: 'Save', body: '**Saves when you pause.**\nHide or quit. Still there.' },
    ],
  },
  actions: {
    download: 'Download free',
    pro: 'Learn more',
    downloadNow: 'Download Qnoto free',
  },
  placeholder: {
    time: 'Soon',
    title: 'Placeholder',
    body: 'Coming soon.',
  },
  pain: {
    kicker: 'The problem',
    title: 'Inspiration should not die on the way to an app',
    lede: 'A thought flashes. You switch windows, find the app, pick a notebook, then start typing. By then the sentence is gone.',
    close:
      'Qnoto puts capture where your eyes already are — the notch at the top of the screen. Opening it is just moving the pointer.',
  },
  howto: {
    kicker: 'How',
    title: 'Four steps',
    steps: [
      { strong: 'Hover', text: 'Hover the notch, or press ⌥⌘N. The panel slides down.' },
      { strong: 'Write', text: 'Type. Markdown, to-dos, links, screenshots — they all land at once.' },
      { strong: 'Autosave', text: 'It writes when you pause. No save command. Hide or quit, and it writes again.' },
      { strong: 'Tuck away', text: 'Move the pointer off. The panel hides. The note is already saved.' },
    ],
  },
  features: {
    kicker: 'Features',
    title: 'Fast enough that you never wait',
    lede: 'Hover to open. A global shortcut from anywhere. One Q in the menu bar. No Dock icon. No stolen focus.',
    items: [
      {
        time: 'Notch',
        title: 'Opening is just moving the pointer',
        body: 'Hover the notch, or press ⌥⌘N. The panel slides down. No notch? It still opens at the top center of the screen.',
      },
      {
        time: 'Writing',
        title: 'Write Markdown like plain text',
        body: 'Headings, bold, lists, to-dos, quotes — one toolbar tap. Leave a line and it renders. Return to it and the source is back. Click a checkbox to tick it off.',
      },
      {
        time: 'Notes',
        title: 'Keep several notes open',
        body: 'Dots along the top switch notes. Cursor and scroll stay put. Paste a screenshot straight into the body.',
      },
      {
        time: 'Autosave',
        title: 'Never remember to save',
        body: 'It writes when you pause, and again before hide or quit. Force-quit or overwrite the install — the notes are still there.',
      },
      {
        time: 'Local',
        title: 'Notes are just your files',
        body: 'Each note is a .md file any editor can open. No account. Works offline. You pick the folder. Archive first, delete only after you confirm.',
      },
      {
        time: 'Menu bar',
        title: 'No Dock icon. No stolen focus.',
        body: 'One Q in the menu bar. A global shortcut from anywhere. Move the pointer off and the panel hides — the note is already saved.',
      },
    ],
  },
  data: {
    kicker: 'Your files',
    title: 'Notes live on your Mac, not someone else’s server',
    lede: 'No account. Works offline.',
    bullets: [
      'Each note is a .md file any editor can open',
      'You choose the folder. Documents is the starting place',
      'Archive first. Delete only after you confirm',
      'No account. Nothing uploads. Notes stay on this Mac.',
    ],
  },
  privacy: {
    kicker: 'Privacy',
    title: 'Notes live on your Mac, not someone else’s server',
    lede: 'No account. Works offline.',
    bullets: [
      'Each note is a .md file any editor can open',
      'You choose the folder. Documents is the starting place',
      'Archive first. Delete only after you confirm',
      'No account. Nothing uploads. Notes stay on this Mac.',
    ],
  },
  personalize: {
    kicker: 'Preferences',
    title: 'Comfort comes first',
    body: 'Dark, light, or follow the system. Chinese and English interface. Editor font and size are yours to set.',
  },
  requirements: {
    kicker: 'Requirements',
    title: 'Ready after you drop it in',
    headers: { item: 'Item', detail: 'Detail' },
    rows: [
      { item: 'System', detail: 'macOS 14 or later' },
      { item: 'Chip', detail: 'Apple Silicon and Intel' },
      { item: 'Install', detail: 'Download the DMG, drag it into Applications' },
      { item: 'Network', detail: 'Not required' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Common questions',
    items: [
      {
        q: 'My Mac has no notch. Can I still use it?',
        a: 'Yes. The panel opens along the top center of the screen.',
      },
      {
        q: 'Do notes upload to the cloud?',
        a: 'No. Qnoto has no account and does not go online. Everything stays on this Mac.',
      },
      {
        q: 'Can I keep many notes open?',
        a: 'Up to seven at once, to stay uncluttered. Archive finished notes and restore them anytime.',
      },
      {
        q: 'Can another editor still open my notes?',
        a: 'Yes. They are ordinary Markdown files.',
      },
    ],
  },
  close: {
    title: 'Record faster than you forget',
    lead: 'Quick Note. Quick Mind.',
  },
  footer: {
    navAria: 'Related pages',
    support: 'Support',
    privacy: 'Privacy',
    backHome: 'Back to WayToAI',
    tagline: 'Qnoto · Jot it down. Fast.',
  },
}
