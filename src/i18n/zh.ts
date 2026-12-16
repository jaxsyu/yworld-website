import type { Dictionary } from './types';

export const zh = {
  meta: {
    title:
      'Yworld – 本地优先的 Markdown、DOCX 与 PDF 桌面编辑器（macOS / Windows）',
    description:
      'Yworld 是面向 macOS 和 Windows 的轻量、本地优先桌面应用：所见即所得编辑 Markdown，安全编辑 Word DOCX，阅读并批注 PDF，原子保存、崩溃恢复。免费 Beta，AGPL-3.0 开源。',
    themeColorLight: '#f6f4ef',
    themeColorDark: '#12110f',
  },
  header: {
    logoLabel: 'Yworld',
    nav: {
      formats: '格式',
      safety: '文件安全',
      features: '功能',
      changelog: '更新日志',
      faq: '常见问题',
    },
    switchToZh: '中文',
    switchToEn: 'EN',
    themeToDark: '切换到深色主题',
    themeToLight: '切换到浅色主题',
    githubReleases: 'GitHub 发布页',
  },
  hero: {
    pill: '公开 Beta · macOS 与 Windows',
    title: '写作、阅读、批注，一个安静的窗口。',
    subtitle:
      'Yworld 是一款轻量、本地优先的桌面应用，让你在同一个多标签窗口里编辑 Markdown 与 Word，阅读并批注 PDF。',
    downloadBeta: '下载 Beta 版',
    seeFormats: '查看支持的格式',
    note: '免费 · 无需账号 · 开源（AGPL-3.0）',
    windowAria: '产品预览',
  },
  appWindow: {
    tabs: [
      {
        id: 'md',
        label: 'notes.md',
        outlineTitle: '大纲',
        outlineLines: ['旅行笔记', '  第一天', '  第二天', '预算'],
        pageTitle: '旅行笔记',
        pageParagraphs: [
          [
            '所见即所得，输入 ',
            '**粗体**',
            ' 即刻成形，随时切换到源码。',
          ],
        ],
      },
      {
        id: 'docx',
        label: 'proposal.docx',
        outlineTitle: '大纲',
        outlineLines: ['1. 摘要', '2. 范围', '3. 时间线'],
        pageTitle: '项目方案',
        pageParagraphs: [
          [
            '保持 Word 原有版式；文本、列表、表格与图片可安全编辑，风险操作会被明确拒绝。',
          ],
        ],
      },
      {
        id: 'pdf',
        label: 'paper.pdf',
        outlineTitle: '大纲',
        outlineLines: [],
        pageTitle: 'Attention in practice',
        pageParagraphs: [
          [
            '使用标准 PDF 批注，在 ',
            '__highlight__',
            '、',
            '__underline__',
            ' 与便签之间切换。',
          ],
        ],
        pdfMode: true,
        pdfNote: '便签：核对第三节数据',
      },
    ],
    pdfToolbar: ['⌕', '⤓', '⤒', '⎙', '↖', '✎', 'U', '▢', 'T', '∿', '−', '+'],
    pdfSegOutline: '大纲',
    pdfSegThumbnails: '缩略图',
  },
  formats: {
    title: '三种格式，各自做到最好。',
    subtitle:
      'Yworld 为每种格式使用独立引擎，而不是把它们硬塞进同一种内部格式，所以文件在你手里始终保持本来的样子。',
    cards: [
      {
        tag: 'Markdown',
        title: '所见即所得的 Markdown',
        bullets: [
          '随写随渲染，一键切换源码模式',
          '表格、任务列表、代码高亮、公式、图片',
          'Front Matter 原样保留；编码与换行风格不被改动',
          '不支持的语法保留为源码，绝不静默删除',
        ],
      },
      {
        tag: 'DOCX',
        title: 'Word 文档，保真优先',
        bullets: [
          '高保真预览、大纲与搜索',
          '可编辑：普通文本、段落样式、列表、常规表格、图片',
          '修订、批注、文本框等复杂内容保持只读',
          '首次写入前自动备份原文件',
        ],
      },
      {
        tag: 'PDF',
        title: '阅读与批注 PDF',
        bullets: [
          '流畅缩放、文本选择、全文搜索、书签与缩略图',
          '高亮、下划线、便签、手写批注',
          '标准 PDF 批注，增量保存，外部阅读器可见',
          '支持密码打开；不执行 PDF 中的脚本',
        ],
      },
    ],
  },
  safety: {
    title: '你的文件，比功能更重要。',
    subtitle:
      '我们把文件安全放在第一位：宁可拒绝一次编辑，也不冒险损坏你的文档。',
    steps: [
      { title: '检查指纹', description: '保存前确认文件没有被外部改动' },
      { title: '写入临时文件', description: '在同一目录完整写入并刷盘' },
      { title: '原子替换', description: '不先删除再改名，不冒险覆盖' },
      { title: '校验结果', description: '重新计算 SHA-256 并确认一致' },
      { title: '随时恢复', description: '崩溃后自动发现恢复快照' },
    ],
    cards: [
      {
        title: '不静默覆盖',
        body: '发现外部修改时，你可以重新加载、另存为，或保留当前编辑副本。未修改的文件不会被写盘。',
      },
      {
        title: '默认私密',
        body: '文档不会离开你的设备：没有账号、没有云同步、默认不开启遥测。外部图片与文档中的脚本不会自动加载或执行。',
      },
    ],
  },
  features: {
    title: '为日常使用打磨的细节。',
    items: [
      {
        title: '多标签',
        description: '多个文档同窗并排，切换不丢失未保存内容。',
      },
      {
        title: '拖拽与文件关联',
        description: '拖入即开，双击文件直接用 Yworld 打开。',
      },
      { title: '最近文件', description: '一键回到刚才的工作。' },
      { title: '崩溃恢复', description: '意外退出后，自动恢复未保存内容。' },
      { title: '大纲与查找', description: '按标题跳转，在文档中即时搜索。' },
      { title: '命令面板与快捷键', description: '键盘即可完成大多数操作。' },
      { title: '专注模式', description: '收起界面，只留下文字。' },
      {
        title: '中文与英文',
        description: '完整双语界面，中文输入法经过专门测试。',
      },
      { title: '导出', description: 'Markdown 导出与 PDF 打印/导出。' },
      { title: '浅色与深色', description: '默认浅色，需要时可切换深色。' },
      { title: '自动更新', description: '更新包经过签名验证。' },
      { title: '轻量原生壳', description: '基于 Tauri 2，无需捆绑整套浏览器。' },
    ],
    comingSoon:
      '即将到来：自带 API Key 的 AI 助手，只处理你主动选中的文本，发送前先展示内容，修改以 Diff 逐条确认。',
  },
  compare: {
    title: '为什么选择 Yworld？',
    subtitle: '一个应用替代三个，同时不牺牲文件安全。',
    colEmpty: '',
    colYworld: 'Yworld',
    colMarkdown: '只做 Markdown 的编辑器',
    colOffice: '通用文档套件',
    rows: [
      {
        label: 'Markdown 所见即所得',
        yworld: '✓',
        markdownOnly: '✓',
        office: '–',
      },
      {
        label: 'DOCX 编辑与保真',
        yworld: '✓ 白名单内安全编辑',
        markdownOnly: '–',
        office: '✓',
      },
      {
        label: 'PDF 阅读与标准批注',
        yworld: '✓',
        markdownOnly: '–',
        office: '常需额外软件',
      },
      {
        label: '原子保存与崩溃恢复',
        yworld: '✓',
        markdownOnly: '视软件而定',
        office: '视软件而定',
      },
      {
        label: '本地优先，无需账号',
        yworld: '✓',
        markdownOnly: '视软件而定',
        office: '通常需要账号',
      },
    ],
  },
  changelog: {
    title: '更新日志',
    currentTag: '当前版本',
    entries: [
      {
        title: 'Yworld 0.2.3-beta',
        date: '2026年12月16日',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.3-beta',
        note:
          'Apple Silicon，最低 macOS 15。访达打开 Markdown / PDF 默认只读预览；Markdown 预览含大纲、Mermaid 与公式；PDF 预览与批注保存修复；默认应用与 Dock 快捷操作；退出前提示未保存修改。',
        isCurrent: true,
      },
      {
        title: 'Yworld 0.2.2-beta',
        date: '2026年12月13日',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.2-beta',
        note:
          'Markdown：Milkdown Crepe 7.25 与 preserveSource，本地/网络图片与粘贴入 assets；白名单 HTML 预览、Mermaid 代码块与脚注悬停。编辑器主题跟随应用；关闭未保存会询问，恢复快照仅保留异常退出场景。',
      },
      {
        title: 'Yworld 0.2.1-beta',
        date: '2026年12月11日',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.1-beta',
        note:
          '工作区界面更新：40px 顶栏、可折叠文件侧栏、多文件页头。设置分为通用、快捷键与关于；Markdown 格式栏与 PDF 工具栏居中。',
      },
      {
        title: 'Yworld 0.2.0-beta.1',
        date: '2026年12月10日',
        htmlUrl:
          'https://github.com/jaxsyu/y-world/releases/tag/v0.2.0-beta.1',
        note:
          '首个 macOS Apple Silicon 公开测试版（未签名），暂无自动更新；若被 Gatekeeper 拦截，请右键「打开」或在隐私与安全性中允许。',
      },
    ],
  },
  faq: {
    title: '常见问题',
    items: [
      {
        question: 'Yworld 是什么？',
        answer:
          'Yworld 是面向 macOS 和 Windows 的轻量桌面应用，可在同一个多标签窗口中本地阅读和编辑 Markdown、DOCX 与 PDF 文件。',
      },
      {
        question: '我的文档会被上传吗？',
        answer:
          '不会。文件始终留在你的设备上，没有账号和云同步，遥测默认关闭。',
      },
      {
        question: '可以编辑 Word 文件吗？',
        answer:
          '可以，范围包括普通文本、段落样式、列表、常规表格和图片。其余内容保持只读或拒绝操作，确保不会静默丢失内容。',
      },
      {
        question: '可以修改 PDF 正文吗？',
        answer:
          '不可以。Yworld 支持阅读、搜索与标准批注（高亮、下划线、便签、手写），不做正文重排或改写。',
      },
      {
        question: '支持哪些系统？',
        answer: 'macOS 12 及以上（Apple Silicon）和 Windows 11 x64。',
      },
      {
        question: '收费吗？',
        answer: '公开 Beta 免费，源码以 AGPL-3.0 开源。',
      },
    ],
  },
  finalCta: {
    title: '打开你的下一份文档。',
    subtitle:
      '下载 Yworld Beta，把 Markdown、Word 和 PDF 放进同一个安静的窗口。',
    downloadMac: '下载 macOS 版（Apple 芯片）',
    allReleases: '全部版本',
  },
  footer: {
    tagline: '本地优先 · 开源 · AGPL-3.0',
    githubReleases: 'GitHub Releases',
  },
} satisfies Dictionary;