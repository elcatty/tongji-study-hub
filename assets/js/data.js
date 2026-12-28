// 同济学习中心 · 项目入口数据
export const SITE = {
  id: 'tongji-study-hub',
  name: '同济学习中心',
  shortName: '学习中心',
  en: 'TONGJI STUDY HUB',
  eyebrow: 'TONGJI STUDY HUB',
  heroTitle: '把散落的学习站，',
  heroAccent: '收进一个入口',
  description: '同济课程复习站、竞赛备赛站与学习工具的统一入口。每个站点独立运行、进度保存在本机；从任一站点都能回到这里。',
  repoUrl: 'https://github.com/elcatty/tongji-study-hub',
  hubUrl: 'https://elcatty.github.io/tongji-study-hub/',
  updatedAt: '2026-12-22',
  sideLabel: '站内项目',
  sideValue: '7 个 · 持续更新',
};

export const PROJECTS = [
  {
    id: 'p-linear', name: '同济线性代数复习', short: '线代复习', category: '复习站', status: '已上线',
    url: 'https://elcatty.github.io/tongji-linear-algebra-review/',
    repo: 'https://github.com/elcatty/tongji-linear-algebra-review',
    desc: '按同济《工程数学 线性代数》六章整理的全书知识点、原书习题、自编题与三套总复习题。',
    tags: ['9 章', '251 题', '总复习题一/二/三', '错题本'],
    for: '期末复习、课后刷题、考前冲刺',
    accent: 'linear',
  },
  {
    id: 'p-calculus', name: '同济高等数学复习', short: '高数复习', category: '复习站', status: '已上线',
    url: 'https://elcatty.github.io/tongji-calculus-review/',
    repo: 'https://github.com/elcatty/tongji-calculus-review',
    desc: '按同济《高等数学》上下册 12 章整理的知识点、典型题、公式速查与三套期末模拟卷；附 106 份智学盟高数 B 课件与习题。',
    tags: ['12 章', '60 题', '3 套模拟卷', '106 份智学盟资料'],
    for: '高数上/下期末复习、极限到级数串联',
    accent: 'calculus',
  },
  {
    id: 'p-physics', name: '同济大学物理 B 复习', short: '大物 B 复习', category: '复习站', status: '已上线',
    url: 'https://elcatty.github.io/tongji-physics-review/',
    repo: 'https://github.com/elcatty/tongji-physics-review',
    desc: '以同济大学物理 B 课程作业、课堂测试与历年期末考点为基准，覆盖力学、刚体、振动波动、热学、电磁学、光学、相对论与量子基础。',
    tags: ['10 章', '186 题', '作业解析', '3 套模拟卷'],
    for: '大物 B 期末复习、作业题复盘',
    accent: 'physics',
  },
  {
    id: 'p-mcm', name: 'MCM 备赛工作台', short: 'MCM 工作台', category: '竞赛', status: '已上线',
    url: 'https://elcatty.github.io/mcm-learning-system/',
    repo: 'https://github.com/elcatty/mcm-learning-system',
    desc: '2027 MCM/ICM 辅助学习系统：A/B/C 选题诊断、学习路径、AI 合规工作流与真题精读。',
    tags: ['MCM', 'A/B/C 选题', 'AI 合规', '真题'],
    for: '美赛备赛、建模入门',
    accent: 'mcm',
  },
  {
    id: 'p-chem', name: '无机化学期末复习', short: '化学复习', category: '复习站', status: '已上线',
    url: 'https://elcatty.github.io/inorganic-chem-review/',
    repo: 'https://github.com/elcatty/inorganic-chem-review',
    desc: '化学期末复习单页应用：18 章笔记、144 道题、错题本与学习统计。',
    tags: ['18 章', '144 题', '错题本'],
    for: '化学期末复习',
    accent: 'chem',
  },
  {
    id: 'p-icc', name: '同济跨文化交际复习', short: '跨文化复习', category: '复习站', status: '已上线',
    url: 'https://elcatty.github.io/tongji-icc-review/',
    repo: 'https://github.com/elcatty/tongji-icc-review',
    desc: '跨文化交际期末复习：章节学习、刷题、口试、论文与冲刺模块，进度保存于本地浏览器。',
    tags: ['章节', '刷题', '口试', '论文'],
    for: '跨文化交际期末复习',
    accent: 'icc',
  },
  {
    id: 'p-icc-oral', name: '跨文化交际 · 口试练习', short: '口试练习', category: '复习站', status: '已上线',
    url: 'https://elcatty.github.io/tongji-icc-oral-review/',
    repo: 'https://github.com/elcatty/tongji-icc-oral-review',
    desc: '跨文化交际口试专项：教材课后 Discussion 与 Case Study 34 个话题，每道题附 2 篇双人对话示例（约 5–6 分钟），支持随机抽题、计时、要点、示范回答与自评。',
    tags: ['34 话题', 'Discussion', 'Case Study', '计时'],
    for: '跨文化交际口试',
    accent: 'icc',
  },
  {
    id: 'p-translate', name: 'elctranslate 双语翻译扩展', short: '翻译扩展', category: '工具', status: '仓库',
    url: 'https://github.com/elcatty/elctranslate',
    repo: 'https://github.com/elcatty/elctranslate',
    desc: 'Edge 双语翻译扩展：离线英译中模型、词典、PDF 阅读、OCR 与可选在线 API。',
    tags: ['Edge 扩展', '离线翻译', 'PDF', 'OCR'],
    for: '阅读英文资料、PDF 翻译',
    accent: 'translate',
  },
];

export const ROUTES = [
  { title: '线性代数 · 期末冲刺', steps: ['全书知识点按章过一遍', '每章做原书习题', '限时做总复习题一/二/三', '错题回到概念笔记'], href: '#/projects' },
  { title: '高等数学 · 上下册串联', steps: ['极限—导数—积分—级数主线', '每章典型题', '公式速查', '三套模拟卷限时训练'], href: '#/projects' },
  { title: '大学物理 B · 模型与守恒量', steps: ['力学与刚体模型', '振动波动与相对论', '热学/电磁/光学/量子', '作业题与模拟卷'], href: '#/projects' },
  { title: '美赛 MCM · 从零到提交', steps: ['规则与题型', 'A/B/C 诊断', '14 天启动路径', 'AI 合规与真题精读'], href: '#/projects' },
];

export const NAV = [
  { label: '开始', items: [
    { id: 'home', path: '', label: '总览', icon: 'grid', desc: '全部学习站入口' },
    { id: 'projects', path: 'projects', label: '全部项目', icon: 'layers', desc: '按分类浏览与搜索' },
  ] },
  { label: '支持', items: [
    { id: 'routes', path: 'routes', label: '学习路线', icon: 'route', desc: '先学什么、后做什么' },
    { id: 'favorites', path: 'favorites', label: '我的收藏', icon: 'bookmark', desc: '收藏的站点' },
    { id: 'about', path: 'about', label: '关于', icon: 'info', desc: '站点说明与更新' },
  ] },
];
