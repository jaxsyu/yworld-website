import type { Dictionary } from './types';

export const en = {
  meta: {
    title:
      'Yworld – Local-first Markdown, DOCX and PDF editor for macOS and Windows',
    description:
      'Yworld is a lightweight, local-first desktop app for macOS and Windows. Write Markdown WYSIWYG, edit Word DOCX files and read and annotate PDFs in one tabbed window, with atomic saves and crash recovery. Free beta, AGPL-3.0.',
    themeColorLight: '#f6f4ef',
    themeColorDark: '#12110f',
  },
  header: {
    logoLabel: 'Yworld',
    nav: {
      formats: 'Formats',
      safety: 'Safety',
      features: 'Features',
      changelog: 'Changelog',
      faq: 'FAQ',
    },
    switchToZh: '中文',
    switchToEn: 'EN',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    githubReleases: 'GitHub releases',
  },
  hero: {
    pill: 'Public beta · macOS and Windows',
    title: 'Write, read and mark up. One calm window.',
    subtitle:
      'Yworld is a lightweight, local-first desktop app. Edit Markdown and Word, read and annotate PDFs, all in one tabbed window.',
    downloadBeta: 'Download the beta',
    seeFormats: 'See what it opens',
    note: 'Free · No account · Open source (AGPL-3.0)',
    windowAria: 'Product preview',
  },
  appWindow: {
    tabs: [
      {
        id: 'md',
        label: 'notes.md',
        outlineTitle: 'Outline',
        outlineLines: ['Trip notes', '  Day 1', '  Day 2', 'Budget'],
        pageTitle: 'Trip notes',
        pageParagraphs: [
          [
            'Type ',
            '**bold**',
            ' and it renders as you go. Flip to source mode any time.',
          ],
        ],
      },
      {
        id: 'docx',
        label: 'proposal.docx',
        outlineTitle: 'Outline',
        outlineLines: ['1. Summary', '2. Scope', '3. Timeline'],
        pageTitle: 'Project proposal',
        pageParagraphs: [
          [
            'Word layout stays intact. Text, lists, tables and images edit safely; risky changes are refused, never silently lost.',
          ],
        ],
      },
      {
        id: 'pdf',
        label: 'paper.pdf',
        outlineTitle: 'Outline',
        outlineLines: [],
        pageTitle: 'Attention in practice',
        pageParagraphs: [
          [
            'Standard PDF annotations: ',
            '__highlight__',
            ', ',
            '__underline__',
            ' and sticky notes that show up in any reader.',
          ],
        ],
        pdfMode: true,
        pdfNote: 'Note: check section 3 data',
      },
    ],
    pdfToolbar: ['⌕', '⤓', '⤒', '⎙', '↖', '✎', 'U', '▢', 'T', '∿', '−', '+'],
    pdfSegOutline: 'Outline',
    pdfSegThumbnails: 'Thumbnails',
  },
  formats: {
    title: 'Three formats, each done properly.',
    subtitle:
      'Yworld gives each format its own engine instead of forcing everything into one internal format, so your files stay what they are.',
    cards: [
      {
        tag: 'Markdown',
        title: 'WYSIWYG Markdown',
        bullets: [
          'Live rendering with a source mode one click away',
          'Tables, task lists, code highlighting, math, images',
          'Front Matter preserved; encoding and line endings untouched',
          'Unsupported syntax stays as source, never deleted',
        ],
      },
      {
        tag: 'DOCX',
        title: 'Word, fidelity first',
        bullets: [
          'High-fidelity preview, outline and search',
          'Editable: text, paragraph styles, lists, regular tables, images',
          'Tracked changes, comments and text boxes stay read-only',
          'Original backed up before the first write',
        ],
      },
      {
        tag: 'PDF',
        title: 'Read and annotate PDF',
        bullets: [
          'Smooth zoom, text selection, search, bookmarks, thumbnails',
          'Highlight, underline, sticky notes, ink',
          'Standard annotations with incremental save, visible in other readers',
          'Password-protected files open; PDF scripts never run',
        ],
      },
    ],
  },
  safety: {
    title: 'Your files matter more than features.',
    subtitle:
      'We rank file safety above everything else. We would rather refuse an edit than risk damaging your document.',
    steps: [
      {
        title: 'Check fingerprint',
        description: 'Confirm nothing changed outside Yworld',
      },
      {
        title: 'Write a temp file',
        description: 'Full write and flush beside the original',
      },
      {
        title: 'Swap atomically',
        description: 'Never delete-then-rename',
      },
      {
        title: 'Verify',
        description: 'Recompute SHA-256 to confirm',
      },
      {
        title: 'Recover',
        description: 'Snapshots found after a crash',
      },
    ],
    cards: [
      {
        title: 'No silent overwrites',
        body: 'If a file changes elsewhere, choose to reload, save as, or keep your edited copy. Unmodified files are never rewritten.',
      },
      {
        title: 'Private by default',
        body: 'Documents never leave your device: no account, no cloud sync, telemetry off. External images and embedded scripts are never loaded or run automatically.',
      },
    ],
  },
  features: {
    title: 'Details made for every day.',
    items: [
      {
        title: 'Tabs',
        description:
          'Many documents in one window; switching never loses unsaved work.',
      },
      {
        title: 'Drag, drop, associate',
        description: 'Drop to open, or double-click files to launch Yworld.',
      },
      {
        title: 'Recent files',
        description: 'Jump back to where you left off.',
      },
      {
        title: 'Crash recovery',
        description: 'Unsaved work returns after an unexpected quit.',
      },
      {
        title: 'Outline and find',
        description: 'Jump by heading and search instantly.',
      },
      {
        title: 'Command palette',
        description: 'Do most things without leaving the keyboard.',
      },
      {
        title: 'Focus mode',
        description: 'Hide the chrome. Keep the words.',
      },
      {
        title: 'English and 中文',
        description: 'Full bilingual UI, with Chinese input tested.',
      },
      {
        title: 'Export',
        description: 'Markdown export and PDF print/export.',
      },
      {
        title: 'Light and dark',
        description: 'Light by default, dark when you want it.',
      },
      {
        title: 'Signed updates',
        description: 'Updates are cryptographically signed.',
      },
      {
        title: 'Light footprint',
        description: 'Built on Tauri 2, no bundled browser engine.',
      },
    ],
    comingSoon:
      'Coming next: a bring-your-own-key AI assistant that only sees text you select, shows exactly what it sends, and proposes changes as diffs you accept one by one.',
  },
  compare: {
    title: 'Why Yworld?',
    subtitle: 'One app instead of three, without trading away file safety.',
    colEmpty: '',
    colYworld: 'Yworld',
    colMarkdown: 'Markdown-only editors',
    colOffice: 'Heavy office suites',
    rows: [
      {
        label: 'Markdown WYSIWYG',
        yworld: '✓',
        markdownOnly: '✓',
        office: '–',
      },
      {
        label: 'DOCX editing with fidelity',
        yworld: '✓ safe whitelist',
        markdownOnly: '–',
        office: '✓',
      },
      {
        label: 'PDF reading and standard annotations',
        yworld: '✓',
        markdownOnly: '–',
        office: 'Often extra',
      },
      {
        label: 'Atomic save and crash recovery',
        yworld: '✓',
        markdownOnly: 'Varies',
        office: 'Varies',
      },
      {
        label: 'Local-first, no account',
        yworld: '✓',
        markdownOnly: 'Varies',
        office: 'Usually account',
      },
    ],
  },
  changelog: {
    title: 'Changelog',
    currentTag: 'Current',
    entries: [
      {
        title: 'Yworld 0.2.3-beta',
        date: 'December 16, 2026',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.3-beta',
        note:
          'macOS 15+ on Apple Silicon. Finder opens Markdown and PDF in read-only preview by default; Markdown preview with outline, Mermaid and math; PDF preview and annotation save fixes; default-app and Dock shortcuts; prompts for unsaved changes before quit.',
        isCurrent: true,
      },
      {
        title: 'Yworld 0.2.2-beta',
        date: 'December 13, 2026',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.2-beta',
        note:
          'Markdown: Milkdown Crepe 7.25 with preserveSource, asset images, and paste-to-assets; allowlisted HTML preview, Mermaid blocks, and footnote tooltips. Editor themes follow the app; unsaved-close prompts and crash-only recovery snapshots.',
      },
      {
        title: 'Yworld 0.2.1-beta',
        date: 'December 11, 2026',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.1-beta',
        note:
          'Workspace shell refresh: 40px top bar, collapsible file sidebar, and multi-file header. Settings split into General, Shortcuts and About; centered Markdown format bar and PDF toolbar.',
      },
      {
        title: 'Yworld 0.2.0-beta.1',
        date: 'December 10, 2026',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.0-beta.1',
        note:
          'First public beta for macOS Apple Silicon (unsigned). No automatic updates yet; use right-click → Open if Gatekeeper blocks the app.',
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'What is Yworld?',
        answer:
          'Yworld is a lightweight desktop app for macOS and Windows that reads and edits Markdown, DOCX and PDF files locally, in one tabbed window.',
      },
      {
        question: 'Does Yworld upload my documents?',
        answer:
          'No. Files stay on your device. There is no account or cloud sync, and telemetry is off by default.',
      },
      {
        question: 'Can Yworld edit Word files?',
        answer:
          'Yes, for plain text, paragraph styles, lists, regular tables and images. Anything riskier stays read-only or the edit is refused, so nothing is silently lost.',
      },
      {
        question: 'Can Yworld edit PDF body text?',
        answer:
          'No. Yworld reads, searches and annotates PDFs with highlights, underlines, notes and ink. It does not reflow or rewrite body text.',
      },
      {
        question: 'Which systems are supported?',
        answer: 'macOS 12 or later on Apple Silicon, and Windows 11 x64.',
      },
      {
        question: 'Is it free?',
        answer:
          'The public beta is free and the source is released under AGPL-3.0.',
      },
    ],
  },
  finalCta: {
    title: 'Open your next document.',
    subtitle:
      'Download the Yworld beta and bring Markdown, Word and PDF into one calm window.',
    downloadMac: 'Download for macOS (Apple Silicon)',
    allReleases: 'All releases',
  },
  footer: {
    tagline: 'Local-first · Open source · AGPL-3.0',
    githubReleases: 'GitHub Releases',
  },
} satisfies Dictionary;