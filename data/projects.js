/*
 * Public software catalog for NomberSoftware.
 *
 * To add a project, append an object to `projects`. The interface, section
 * anchors and localization are rendered automatically from this data.
 *
 * Fields:
 *   id           unique slug (string)
 *   name         public product name
 *   section      "released" | "development" | "extensions"
 *   status       "released" | "in-development" | "coming-soon" |
 *                "experimental" | "beta" | "archived"
 *   category     { ru, en } short public category
 *   description  { ru, en } short public description
 *   icon         path to a local icon file
 *   iconType     "official" for owner-provided product art, "placeholder" for thematic stand-ins
 *   platforms    optional array of { ru, en } confirmed platforms
 *   tags         optional array of public tags
 *   featured     optional boolean for a priority card (e.g. Browser Extensions lead)
 *   links        optional array of { labelKey | label, href, variant?, icon? }
 *                Only public links belong here. Do not add links for unreleased products.
 */
window.NOMBER_CATALOG = {
  sections: [
    { id: 'released', titleKey: 'group.released.title', noteKey: 'group.released.note' },
    { id: 'development', titleKey: 'group.development.title', noteKey: 'group.development.note' },
    { id: 'extensions', titleKey: 'group.extensions.title', noteKey: 'group.extensions.note' }
  ],
  projects: [
    {
      id: 'kotoclicker',
      name: 'KotoClicker',
      section: 'released',
      status: 'released',
      category: { ru: 'Автокликер', en: 'Autoclicker' },
      description: {
        ru: 'Котик кликает за тебя: автоклик, прокрутка, перетаскивание и запись макросов в одном приложении для Windows.',
        en: 'Let the cat do the clicking: autoclicking, scrolling, drag and drop, and macro recording in one Windows app.'
      },
      icon: 'assets/kotoclicker-original.webp',
      iconType: 'official',
      platforms: [{ ru: 'Windows', en: 'Windows' }],
      links: [
        { labelKey: 'product.download', href: 'https://github.com/NOMBER/KotoClicker/releases/latest', variant: 'cyan' },
        { labelKey: 'product.website', href: 'https://kotoclick.github.io/', variant: 'glass' },
        { label: 'GitHub', href: 'https://github.com/NOMBER/KotoClicker', variant: 'glass', icon: 'github' }
      ]
    },
    {
      id: 'nf-hexstats',
      name: 'NF-HexStats',
      section: 'development',
      status: 'coming-soon',
      category: { ru: 'Дополнение для HEX', en: 'HEX companion' },
      description: {
        ru: 'Продвинутое дополнение для HEX с аналитикой голосового ввода, историей диктовок и интеграцией с Obsidian.',
        en: 'An advanced companion for HEX, featuring voice dictation analytics, history tracking, and Obsidian integration.'
      },
      icon: 'assets/icons/hexstats.svg',
      iconType: 'placeholder',
      platforms: [
        { ru: 'Windows', en: 'Windows' },
        { ru: 'Интеграция с Obsidian', en: 'Obsidian integration' }
      ]
    },
    {
      id: 'nf-terminal-studio',
      name: 'NF-Terminal Studio',
      section: 'development',
      status: 'in-development',
      category: { ru: 'Терминальная среда', en: 'Terminal workspace' },
      description: {
        ru: 'Современная терминальная среда для Windows, объединяющая PowerShell, CMD и SSH с интеллектуальными блоками команд и удобным визуальным интерфейсом.',
        en: 'A modern terminal workspace for Windows, combining PowerShell, CMD, and SSH with smart command blocks and an intuitive visual interface.'
      },
      icon: 'assets/icons/terminal-studio.svg',
      iconType: 'placeholder',
      platforms: [{ ru: 'Windows', en: 'Windows' }]
    },
    {
      id: 'nf-tune',
      name: 'NF-Tune',
      section: 'development',
      status: 'in-development',
      category: { ru: 'Настройка Windows', en: 'Windows toolkit' },
      description: {
        ru: 'Многофункциональный инструмент для оптимизации, настройки и обслуживания Windows с удобным централизованным интерфейсом.',
        en: 'An all-in-one Windows optimization, customization, and maintenance toolkit with a unified, user-friendly interface.'
      },
      icon: 'assets/icons/tune.svg',
      iconType: 'placeholder',
      platforms: [{ ru: 'Windows', en: 'Windows' }]
    },
    {
      id: 'vlc-pult-nokia5300',
      name: 'VLC-Pult-Nokia5300',
      section: 'development',
      status: 'experimental',
      category: { ru: 'Ретро-эксперимент', en: 'Retro-tech experiment' },
      description: {
        ru: 'Нишевый ретротехнологический эксперимент, превращающий классический Nokia 5300 в пульт дистанционного управления VLC.',
        en: 'A niche retro-tech experiment that turns a classic Nokia 5300 into a remote control for VLC Media Player.'
      },
      icon: 'assets/icons/vlc-pult.svg',
      iconType: 'placeholder',
      tags: ['Retro Tech', 'Experimental', 'VLC', 'Nokia 5300']
    },
    {
      id: 'nf-screenshotlab',
      name: 'NF-ScreenshotLab',
      section: 'extensions',
      status: 'in-development',
      category: { ru: 'Скриншоты', en: 'Screenshots' },
      description: {
        ru: 'Продвинутый инструмент для создания скриншотов веб-страниц, включая длинные страницы и полноразмерные снимки, с гибкими настройками захвата.',
        en: 'An advanced browser screenshot toolkit for capturing long web pages and full-page screenshots with flexible capture controls.'
      },
      icon: 'assets/icons/screenshotlab.svg',
      iconType: 'placeholder',
      featured: true
    },
    {
      id: 'nf-notes',
      name: 'NF-Notes',
      section: 'extensions',
      status: 'coming-soon',
      category: { ru: 'Заметки', en: 'Notes' },
      description: {
        ru: 'Многофункциональный блокнот прямо в браузере для быстрого сохранения идей, заметок и организации информации.',
        en: 'A feature-rich browser notebook for capturing ideas, taking notes, and organizing information without leaving your browser.'
      },
      icon: 'assets/icons/notes.svg',
      iconType: 'placeholder'
    },
    {
      id: 'nf-svg-downloader',
      name: 'NF-SVG-Downloader',
      section: 'extensions',
      status: 'in-development',
      category: { ru: 'Векторная графика', en: 'Vector graphics' },
      description: {
        ru: 'Удобный инструмент для обнаружения, извлечения и скачивания векторной графики с веб-страниц.',
        en: 'A convenient tool for discovering, extracting, and downloading SVG graphics from web pages.'
      },
      icon: 'assets/icons/svg-downloader.svg',
      iconType: 'placeholder'
    },
    {
      id: 'nf-web-archive',
      name: 'NF-Web-Archive',
      section: 'extensions',
      status: 'in-development',
      category: { ru: 'Веб-архивы', en: 'Web archives' },
      description: {
        ru: 'Инструмент для сохранения веб-страниц в локальные архивы для последующего просмотра и долговременного хранения.',
        en: 'A web archiving tool for preserving pages as local archives for offline access and long-term storage.'
      },
      icon: 'assets/icons/web-archive.svg',
      iconType: 'placeholder'
    }
  ]
};
