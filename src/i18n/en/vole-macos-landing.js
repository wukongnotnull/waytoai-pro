export const voleMacosLanding = {
  meta: {
    title: 'Vole macOS App｜Preview first, free space with confidence',
    description:
      'Vole finds caches, logs, leftovers, installers, and build junk. Preview before you clean, select what to remove, Trash by default. Safe, transparent, open source.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'Vole macOS App',
  mascotAlt: 'Vole brand mascot',
  screenshots: {
    hero: {
      src: '/images/vole-macos/candidates.png',
      alt: 'Vole cleanup candidates: select, then clean',
      caption: 'Preview, select, then clean',
    },
  },
  heroH1: ['Lighten your Mac,', 'make every delete feel safe'],
  heroLead:
    'Preview, select, then clean. No blind deletes—just help you find what is safe to remove.',
  trustBar: 'Apple Silicon & Intel · Developer ID signed · Apple notarized',
  actions: {
    download: 'Download free',
    github: 'View source',
    downloadFull: 'Download Vole free',
    browseSource: 'View on GitHub',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole-macos',
    releases: 'https://github.com/wukongnotnull/vole-macos/releases',
  },
  pain: {
    kicker: 'The problem',
    title: 'Disk full—but what is safe to delete?',
    lede: 'The hard stuff is rarely the big files on your Desktop.',
    body: 'It may be quietly growing caches, leftovers from apps you already removed, installers scattered across disk, or project build folders eating tens of GB. Manual hunting takes time. Blind deletes are scary. Opaque cleaners do not feel trustworthy either.',
    close: 'Vole offers a third way: see clearly, then clean.',
  },
  value: {
    kicker: 'Why Vole',
    title: ['Cleanup tools', 'should not make you nervous'],
    items: [
      {
        title: 'Preview, never blind delete',
        body: 'After a scan, every candidate is listed first. You decide what stays and what goes.',
      },
      {
        title: 'Recoverable by default',
        body: 'Personal files go to Trash by default. If you slip, you can still undo.',
      },
      {
        title: 'Permissions with boundaries',
        body: 'When system access is needed, Vole explains it. Unauthorized paths are skipped—never fake success.',
      },
      {
        title: 'Actions you can audit',
        body: 'Every cleanup is recorded. Look back anytime at what ran and what was handled.',
      },
    ],
  },
  features: {
    kicker: 'Features',
    title: 'One Vole, every corner of your Mac',
    items: [
      {
        title: 'Clean',
        body: 'Find caches, logs, and common leftovers so daily cleanup stays simple and clear.',
      },
      {
        title: 'Uninstall',
        body: 'Remove apps and as much related debris in your user folders as possible.',
      },
      {
        title: 'Optimize',
        body: 'Run a bounded set of system maintenance tasks to keep your Mac tidy.',
      },
      {
        title: 'Purge',
        body: 'Locate stale project build artifacts so developers reclaim space lost to caches.',
      },
      {
        title: 'Installers',
        body: 'Quickly find forgotten .dmg, .pkg, and other installer files.',
      },
      {
        title: 'Analyze',
        body: 'See which folders and large files use the most space—no more guessing.',
      },
      {
        title: 'Status',
        body: 'Glance at CPU, memory, disk, and overall machine health.',
      },
      {
        title: 'History',
        body: 'Review past cleanups and deletions so every action stays traceable.',
      },
    ],
  },
  safety: {
    kicker: 'Safety',
    title: 'Safety is default behavior, not a slogan',
    items: [
      { strong: 'Show first', text: 'Nothing is deleted right after a scan' },
      { strong: 'Select then act', text: 'You confirm before anything is cleaned' },
      { strong: 'Trash by default', text: 'Not permanent delete by default' },
      { strong: 'Protected paths', text: 'Deletion scope is not silently expanded' },
      {
        strong: 'Honest permissions',
        text: 'Skip clearly when access is missing—no fake success',
      },
      { strong: 'Auditable history', text: 'Cleanup results stay reviewable' },
    ],
    close:
      'Vole is not about deleting the most—it is about knowing what happened while you free space.',
  },
  privacy: {
    kicker: 'Privacy & open source',
    title: 'Your files do not need to leave your Mac',
    body: 'Everyday scans and cleanups stay local. Vole does not upload your files to decide what to remove. The code is public, so cleanup logic and safety boundaries are not a black box.',
    badges: ['Runs locally', 'Open & transparent', 'No silent uploads'],
    badgesAria: 'Privacy traits',
  },
  audience: {
    kicker: 'Who it is for',
    title: 'If this is how you use a Mac, Vole fits',
    items: [
      'Your disk keeps filling up and you cannot tell where space went',
      'You have uninstalled many apps and worry leftovers keep piling up',
      'You often use Xcode, Rust, Node.js, and other developer tools',
      'You want to clean your Mac without handing control to “one-click accelerate”',
      'You care about privacy and want cleanup to stay on-device',
      'You like open source and still want a simple graphical interface',
    ],
  },
  compare: {
    kicker: 'Principles',
    title: 'Less black box, more control',
    items: [
      { before: 'Not delete as soon as the scan ends,', after: 'but hand candidates to you first' },
      { before: 'Not permanent wipe by default,', after: 'but keep a recovery path when possible' },
      { before: 'Not silent after you grant access,', after: 'but explain skips and results clearly' },
    ],
    close: 'Real cleanliness is free space—and peace of mind.',
  },
  faq: {
    kicker: 'FAQ',
    title: 'Common questions',
    items: [
      {
        q: 'Does Vole delete files automatically?',
        a: 'No. Vole shows scan results first. You select and confirm before anything is cleaned.',
      },
      {
        q: 'Can I recover if I delete the wrong thing?',
        a: 'Personal files go to Trash by default and can be restored. Only if you choose permanent delete will they skip Trash.',
      },
      {
        q: 'Why does it need Full Disk Access?',
        a: 'macOS protects some user folders. With Full Disk Access, Vole can scan those places more completely. You can still use it without it, but results may be thinner.',
      },
      {
        q: 'Do I have to enable the Root privileged helper?',
        a: 'No. It is only for some system paths. Without it, Vole skips those paths and tells you clearly.',
      },
      {
        q: 'Does Vole upload my files?',
        a: 'Everyday scanning and cleanup stay local. Nothing is uploaded in the background.',
      },
      {
        q: 'Is Vole free?',
        a: 'Vole is open source under GPL-3.0. You can download and use it for free.',
      },
    ],
  },
  close: {
    kicker: 'next',
    title: 'Travel light again',
    lead: 'Stop guessing where space went, and stop bouncing between “disk full” and “afraid to delete.” Open Vole. See clearly, choose wisely, clean with confidence.',
    note: 'For macOS · Universal build for Apple Silicon and Intel',
  },
  footer: {
    backHome: 'Back to home',
    tagline: 'VOLE FOR MACOS · GPL-3.0 · © WuKongNotNull · Universal',
  },
}
