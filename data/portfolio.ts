export type LinkItem = {
  label: string;
  url: string;
};

export type StatItem = {
  label: string;
  value: string;
  note?: string;
};

export type ImageDisplayMode =
  | "account"
  | "phone"
  | "long-phone"
  | "table"
  | "article"
  | "dashboard"
  | "poster-grid"
  | "result-crop";

type ImageDisplayMeta = {
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  previewSrc?: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  metrics: StatItem[];
  background: string;
  goal: string;
  strategy: string[];
  execution: string[];
  result: string[];
  links: LinkItem[];
  process?: string[];
};

export type DesignWork = {
  id: string;
  title: string;
  projectType: string;
  useCase: string;
  description: string;
  status: "已更新" | "待替换" | "旧作品";
  image: string;
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  url: string;
};

export type AICoverWork = {
  id: string;
  title: string;
  image: string;
  category: string;
  tags: string[];
  description: string;
};

export type AIToolFeature = {
  title: string;
  description: string;
  ability: string;
  marker: string;
};

export type AIToolPainPoint = {
  pain: string;
  solution: string;
};

export type AIToolAbility = {
  title: string;
  description: string;
};

export type AIToolResult = {
  title: string;
  description: string;
};

export type AIToolProject = {
  title: string;
  subtitle: string;
  summary: string;
  toolUrl: string;
  tags: string[];
  role: string;
  toolType: string;
  interviewLine: string;
  painPoints: AIToolPainPoint[];
  features: AIToolFeature[];
  abilities: AIToolAbility[];
  results: AIToolResult[];
};

export type ArticleWork = {
  id: string;
  title: string;
  platform: string;
  contentType: string;
  cover: string;
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  summary: string;
  result: string;
  articleUrl: string;
  screenshotUrl: string;
};

export type VideoWork = {
  id: string;
  title: string;
  platform: string;
  cover: string;
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  responsibilities: string[];
  result: string;
  videoUrl: string;
  scriptUrl: string;
};

export type PrCase = {
  id: string;
  title: string;
  creator: string;
  platform: string;
  category: string;
  summary: string;
  screenshot: string;
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  publishUrl: string;
  status: string;
};

export type NewsCase = {
  id: string;
  title: string;
  media: string;
  type: string;
  summary: string;
  image: string;
  displayMode: ImageDisplayMode;
  objectPosition?: string;
  caption?: string;
  url: string;
};

export type ShowcaseItem = ImageDisplayMeta & {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  url: string;
};

export type WorkflowAsset = ImageDisplayMeta & {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  url: string;
};

export type WorkflowStep = {
  title: string;
  description: string;
};

export const profile = {
  name: "王雅辰",
  role: "AI 驱动型新媒体运营 / 一人内容中台搭建者",
  heroTitle: "王雅辰｜AI 驱动型新媒体运营",
  heroSubtitle: "11 年内容与运营经验，擅长从 0 到 1 搭建账号体系、内容矩阵、达人合作与自动化生产流程。",
  location: "求职方向：新媒体运营 / 内容运营 / AI 内容生产 / 品牌增长",
  summary:
    "我把内容运营理解为一套可持续运转的系统：先理解产品与用户，再用选题、视觉、发布节奏和复盘机制把内容变成稳定增长资产。近年持续把 AI 工具接入选题、脚本、海报、竞品情报与自动化推送，让一个人也能搭建出小型内容中台。",
  about: [
    "11 年内容与运营经验，覆盖公众号、抖音、视频号、小红书、今日头条、短视频、PR 达人合作和私域转化。",
    "擅长从 0 到 1 搭建账号体系，包括定位、栏目、选题库、内容标准、发布节奏、数据复盘和转化链路。",
    "具备 AI 提效和自动化意识，能使用 Cursor、Codex、Claude Code、OpenClaw、飞书机器人等工具搭建内容生产流程。"
  ],
  tags: ["新媒体运营", "内容策划", "短视频运营", "公众号运营", "小红书运营", "PR 达人合作", "AI 内容生产", "自动化工作流"],
  resumeUrl: "/resume/wang-yachen-resume.pdf"
};

export const stats: StatItem[] = [
  { label: "爆款文案", value: "100 条+", note: "覆盖图文、短视频、活动推广" },
  { label: "全平台涨粉", value: "10W+", note: "公众号 / 视频号 / 小红书等矩阵" },
  { label: "短视频 / 图文发布", value: "1500 条+", note: "高频内容生产与复盘" },
  { label: "视频生产", value: "900 条+", note: "脚本、拍摄、剪辑、发布协同" },
  { label: "达人对接", value: "600+", note: "Brief、审稿、发布、结案全流程" },
  { label: "单篇最高表现", value: "100W+", note: "小红书最高 100W+，头条最高 78W+" },
  { label: "公众号最高", value: "50W+", note: "活动传播与私域承接" },
  { label: "自动化节省", value: "2 小时/天", note: "行业信息与同行情报自动抓取" }
];

export const platforms = [
  {
    name: "抖音品牌官号",
    role: "账号运营、短视频内容线、团购门票转化",
    result: "从 0 到 1 搭建官方内容生产与引流体系，单月引流 / 成交客户 20000+。"
  },
  {
    name: "微信视频号",
    role: "视频号品牌官号、爆款短视频、账号增长",
    result: "视频号生产 70 条，视频号涨粉 20000+，可沉淀为品牌长期资产。"
  },
  {
    name: "公众号",
    role: "活动推广、深度图文、公众号推文植入小程序售票链接",
    result: "活动推广内容 30 条+，公众号最高 50W+，小程序累计成交 200 万+。"
  },
  {
    name: "小红书 / 今日头条",
    role: "种草选题、标题封面、平台分发、爆款复盘",
    result: "小红书最高 100W+，今日头条最高 78W+，沉淀图文种草和分发方法。"
  }
];

export const platformShowcases: ShowcaseItem[] = [
  {
    id: "platform-01",
    title: "抖音品牌官号账号运营展示",
    category: "账号主页截图",
    description: "来自 PPT 的抖音品牌官号展示页，用于证明账号搭建与短视频阵地运营经验。",
    image: "/portfolio-assets/platform-douyin-account.jpg",
    displayMode: "account",
    caption: "原始截图清晰度有限，建议替换高清截图。",
    url: "#replace-with-real-link"
  },
  {
    id: "platform-02",
    title: "抖音爆款视频矩阵展示",
    category: "爆款内容截图",
    description: "集中展示同主题视频内容矩阵，适合放在平台运营成果模块。",
    image: "/portfolio-assets/platform-douyin-video-grid.jpg",
    displayMode: "poster-grid",
    url: "#replace-with-real-link"
  },
  {
    id: "platform-03",
    title: "视频号爆款结果证明",
    category: "视频号数据截图",
    description: "PPT 中的视频号内容表现截图，作为视频号运营结果补充证据。",
    image: "/portfolio-assets/videohao-result-01.jpg",
    displayMode: "result-crop",
    objectPosition: "center center",
    url: "#replace-with-real-link"
  },
  {
    id: "platform-04",
    title: "公众号爆款推文结果证明",
    category: "公众号数据截图",
    description: "PPT 中公众号推文表现截图，适合佐证图文爆款经验。",
    image: "/portfolio-assets/article-result-01.jpg",
    displayMode: "result-crop",
    objectPosition: "center center",
    url: "#replace-with-real-link"
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: "hengyuan",
    title: "恒远海立方环游城｜从 0 到 1 搭建公众号与视频号",
    subtitle: "商业项目新媒体矩阵搭建与活动成交转化",
    image: "/portfolio-assets/platform-douyin-account.jpg",
    displayMode: "account",
    caption: "原始截图清晰度有限，建议替换高清截图。",
    metrics: [
      { label: "公众号活动推广", value: "30 条+" },
      { label: "涨粉", value: "30000+" },
      { label: "成交订单", value: "8000+" },
      { label: "小程序累计成交", value: "200 万+" },
      { label: "视频号生产", value: "70 条" },
      { label: "视频号涨粉", value: "20000+" }
    ],
    background: "亲子乐园 / 海洋馆赛道需要把官方账号从内容空白搭成稳定获客阵地，同时服务线下活动传播、团购售票和小程序成交。",
    goal: "搭建公众号、抖音和视频号内容体系，提高活动声量、粉丝沉淀和成交承接效率。",
    strategy: ["围绕亲子家庭和遛娃场景设计内容线", "用活动节点制造传播峰值，用日常内容维持触达", "公众号承接完整信息，短视频承担场景感和即时种草"],
    execution: ["完成公众号活动推广内容 30 条+", "搭建短视频选题、脚本和发布节奏", "围绕小程序成交路径设计内容入口", "持续复盘点击、互动、成交数据并优化表达"],
    result: ["公众号涨粉 30000+，视频号涨粉 20000+", "小程序累计成交 200 万+，成交订单 8000+", "形成可复用的活动内容模板和短视频栏目节奏"],
    links: [
      { label: "查看账号截图", url: "/portfolio-assets/platform-douyin-account.jpg" },
      { label: "查看视频矩阵", url: "/portfolio-assets/platform-douyin-video-grid.jpg" }
    ]
  },
  {
    id: "dongwen",
    title: "动稳医合｜内容种草到私域成交的转化链路",
    subtitle: "长期图文生产、私域直播与后端转化体系",
    image: "/portfolio-assets/article-wechat-01.jpg",
    displayMode: "article",
    objectPosition: "top center",
    metrics: [
      { label: "5 年图文生产", value: "2000 条+" },
      { label: "累计获客", value: "3000+" },
      { label: "课程销售", value: "600+" },
      { label: "后端成交", value: "180 万+" },
      { label: "私域直播成交", value: "500+" },
      { label: "累计成交金额", value: "300 万" }
    ],
    background: "专业服务型项目需要把内容种草延伸到私域成交，解决用户信任、教育和转化链路的问题。",
    goal: "通过持续图文种草、直播承接和私域运营，提高课程销售与后端服务成交。",
    strategy: ["用长期图文建立专业信任", "把用户痛点拆成可连续触达的主题", "用直播和私域社群承接咨询、答疑与成交", "用数据复盘优化每场直播节奏"],
    execution: ["5 年持续生产专业图文 2000 条+", "搭建内容种草到私域添加路径", "设计直播主题、脚本、转化话术与复盘表", "根据在线时长和成交人数迭代直播节奏"],
    result: ["累计获客 3000+，课程销售 600+", "后端累计成交 180 万+，累计成交金额 300 万", "单场成交从个位数提升到 10 人，平均在线时长从 1 分钟提升到 10 分钟"],
    links: [
      { label: "查看公众号推文截图", url: "/portfolio-assets/article-wechat-01.jpg" },
      { label: "查看更多推文", url: "/portfolio-assets/article-wechat-02.jpg" }
    ]
  },
  {
    id: "pr-kol",
    title: "PR 达人合作｜从 Brief 到发布结案的全流程管理",
    subtitle: "达人匹配、内容审稿、数据回收与结案闭环",
    image: "/portfolio-assets/pr-kol-01.jpg",
    displayMode: "long-phone",
    objectPosition: "top center",
    metrics: [
      { label: "达人对接", value: "600+" },
      { label: "流程节点", value: "8 步" },
      { label: "内容类型", value: "探店 / 寄拍 / 种草" },
      { label: "交付状态", value: "可结案追踪" }
    ],
    background: "品牌与项目需要借助达人内容扩大真实触达，但合作流程容易出现沟通散、审稿慢、发布后数据难回收的问题。",
    goal: "建立从 Brief 到发布结案的标准流程，提升达人合作效率和内容可控度。",
    strategy: ["用达人画像匹配产品场景", "用 Brief 明确内容重点与交付标准", "把审稿、发布时间、数据回收和结款节点表格化"],
    execution: ["达人匹配", "建联沟通", "合作确认", "寄拍 / 到店拍摄", "审稿", "发布", "数据收集", "结款结案"],
    result: ["达人合作从散点沟通变成可追踪流程", "发布内容可沉淀链接、截图和数据", "结案材料更清晰，方便复盘下一轮合作"],
    links: [
      { label: "达人发布截图 1", url: "/portfolio-assets/pr-kol-01.jpg" },
      { label: "达人发布截图 2", url: "/portfolio-assets/pr-kol-02.jpg" }
    ],
    process: ["达人匹配", "建联沟通", "合作确认", "寄拍 / 到店拍摄", "审稿", "发布", "数据收集", "结款结案"]
  },
  {
    id: "ai-content-hub",
    title: "AI 内容生产工作流｜一人内容中台搭建",
    subtitle: "用 AI 与自动化把内容生产从手工流程升级为系统流程",
    image: "/portfolio-assets/ai-openclaw-01.jpg",
    displayMode: "dashboard",
    metrics: [
      { label: "单张海报制作", value: "30 分钟 → 2 分钟" },
      { label: "每日节省", value: "2 小时" },
      { label: "工具链", value: "Cursor / Codex / Claude Code" },
      { label: "自动化", value: "OpenClaw + 飞书机器人" }
    ],
    background: "一人承担多平台内容时，选题、素材、海报、分发和复盘容易被重复劳动占满，需要把经验沉淀成系统。",
    goal: "搭建能支撑高频内容生产的 AI 工作流，减少重复劳动，提高内容输出稳定性。",
    strategy: ["用 AI 工具辅助开发内部内容工具", "把爆款标题、脚本、海报、竞品情报拆成模块", "把每日行业信息和同行情报接入自动推送"],
    execution: ["Cursor / Codex / Claude Code 辅助开发", "搭建 AI 海报批量生成系统", "开发竞品情报自动抓取脚本", "配置 OpenClaw + 飞书机器人自动化工作流"],
    result: ["单张海报制作时间从 30 分钟压缩到 2 分钟", "原 2 小时/天人工搜集工作自动化", "同行情报自动监测，内容反应速度明显提升"],
    links: [
      { label: "查看 AI 工作流", url: "#ai-workflow" },
      { label: "查看 OpenClaw 截图", url: "/portfolio-assets/ai-openclaw-01.jpg" }
    ]
  }
];

export const designWorks: DesignWork[] = [
  {
    id: "design-01",
    title: "周末遛娃天经地义",
    projectType: "亲子乐园海报",
    useCase: "小红书封面 / 活动海报",
    description: "以强标题、萌宠元素和高识别配色做周末遛娃场景种草。",
    status: "已更新",
    image: "/portfolio-assets/design-poster-01.jpg",
    displayMode: "phone",
    url: "/portfolio-assets/design-poster-01.jpg"
  },
  {
    id: "design-02",
    title: "双十一活动人物海报",
    projectType: "活动推广海报",
    useCase: "抖音 / 小红书活动预热",
    description: "漫画人物搭配明确利益点，强化活动信息的第一眼识别。",
    status: "已更新",
    image: "/portfolio-assets/design-poster-02.jpg",
    displayMode: "phone",
    url: "/portfolio-assets/design-poster-02.jpg"
  },
  {
    id: "design-03",
    title: "亲子嘉年华主题海报",
    projectType: "节日活动视觉",
    useCase: "亲子活动宣传",
    description: "万圣节主题视觉，适合节日节点活动传播和票务转化。",
    status: "已更新",
    image: "/portfolio-assets/design-poster-03.jpg",
    displayMode: "phone",
    url: "/portfolio-assets/design-poster-03.jpg"
  },
  {
    id: "design-04",
    title: "宠粉抽奖活动海报",
    projectType: "互动活动海报",
    useCase: "粉丝互动 / 社群裂变",
    description: "通过抽奖机制提升用户参与度，兼顾信息清晰和传播感。",
    status: "已更新",
    image: "/portfolio-assets/design-poster-04.jpg",
    displayMode: "phone",
    url: "/portfolio-assets/design-poster-04.jpg"
  },
  {
    id: "design-05",
    title: "七夕节日促销横幅",
    projectType: "活动横幅",
    useCase: "公众号头图 / 小程序 Banner",
    description: "粉色节日视觉与促销利益点结合，用于节点促销转化。",
    status: "已更新",
    image: "/portfolio-assets/design-banner-04.jpg",
    displayMode: "account",
    url: "/portfolio-assets/design-banner-04.jpg"
  },
  {
    id: "design-06",
    title: "开放夜场主题横幅",
    projectType: "场馆活动视觉",
    useCase: "海洋馆夜场活动推广",
    description: "蓝色海洋视觉结合夜场主题，适合公众号和视频封面延展。",
    status: "已更新",
    image: "/portfolio-assets/design-banner-03.jpg",
    displayMode: "account",
    url: "/portfolio-assets/design-banner-03.jpg"
  },
  {
    id: "design-07",
    title: "教师节活动横幅",
    projectType: "节日节点 Banner",
    useCase: "活动页面 / 公众号推文",
    description: "围绕教师节优惠与场馆体验设计横版传播素材。",
    status: "已更新",
    image: "/portfolio-assets/design-banner-06.jpg",
    displayMode: "account",
    url: "/portfolio-assets/design-banner-06.jpg"
  },
  {
    id: "design-08",
    title: "专属重阳节优惠海报",
    projectType: "节日长图",
    useCase: "公众号 / 私域转发",
    description: "以长辈优惠和清晰说明为核心，适合私域传播和活动告知。",
    status: "已更新",
    image: "/portfolio-assets/design-poster-06.jpg",
    displayMode: "phone",
    url: "/portfolio-assets/design-poster-06.jpg"
  }
];

export const aiToolProject: AIToolProject = {
  title: "小红书内容生成器｜新媒体运营提效工作台",
  subtitle: "基于真实新媒体运营场景，用 vibe coding 搭建的内容生产提效工具，用于提升选题、文案、封面、排期、质检等环节的执行效率。",
  summary: "这是我基于日常新媒体运营工作流程，自主设计并通过 vibe coding 搭建的内容生产效率工具。工具围绕小红书账号运营场景，整合选题生成、内容撰写、封面提示词、排期管理、质检复盘等功能，帮助运营人员减少重复劳动，提高内容产出效率。",
  toolUrl: "/tools/xhs-content-generator-v3-0519.html",
  tags: ["Vibe Coding", "AI辅助开发", "新媒体运营工具", "小红书内容生产", "工作流提效", "运营自动化"],
  role: "产品设计 / 需求梳理 / 页面结构设计 / Prompt设计 / 功能测试 / 工具迭代",
  toolType: "内部效率工具 / Web 页面工具 / 新媒体运营工作台",
  interviewLine: "我能把新媒体运营中的重复流程产品化，并借助 AI 编程工具快速搭建可用的效率工具，这是我区别于传统内容运营的能力之一。",
  painPoints: [
    {
      pain: "小红书内容生产链路长",
      solution: "从选题、标题、正文、封面、标签到发布排期，每一步都需要重复整理。我把这些环节拆成清晰模块，让内容生产可以按流程推进。"
    },
    {
      pain: "多账号运营时容易混乱",
      solution: "不同账号定位、语气和内容方向不同，人工切换容易出错。工具把账号定位和内容风格前置，减少临时判断成本。"
    },
    {
      pain: "内容质量不稳定",
      solution: "标题吸引力、正文结构、平台调性和风险点都需要反复检查。工具加入质检与优化建议，让发布前检查更稳定。"
    },
    {
      pain: "AI工具分散",
      solution: "选题、文案、封面提示词和复盘分析分散在不同工具里反而会降低效率。我把高频动作整理成一个集成式工作台。"
    }
  ],
  features: [
    {
      marker: "账号",
      title: "多账号内容管理",
      description: "支持根据不同账号定位生成差异化内容，适合多账号矩阵运营场景。",
      ability: "账号定位拆解 / 内容风格适配 / 多账号运营思维"
    },
    {
      marker: "选题",
      title: "小红书选题生成",
      description: "根据账号方向、内容主题和目标人群生成选题，提高选题效率。",
      ability: "选题策划 / 爆款标题逻辑 / 平台内容理解"
    },
    {
      marker: "文案",
      title: "文案生成与优化",
      description: "围绕小红书笔记结构，辅助生成标题、正文、标签、互动引导等内容。",
      ability: "内容结构化 / 文案表达 / Prompt设计"
    },
    {
      marker: "封面",
      title: "封面提示词生成",
      description: "根据选题主题生成适合小红书封面的 AI 绘图提示词，辅助完成视觉创意。",
      ability: "视觉策划 / AI绘图提示词 / 封面转化思维"
    },
    {
      marker: "排期",
      title: "内容排期管理",
      description: "将选题、文案和发布节奏进行整理，帮助运营人员更好规划内容节奏。",
      ability: "内容规划 / 项目管理 / 运营节奏控制"
    },
    {
      marker: "质检",
      title: "内容质检与复盘",
      description: "对生成内容进行基础检查，包括标题吸引力、结构完整度、风险提示和优化建议。",
      ability: "内容审核 / 数据复盘 / 质量控制"
    }
  ],
  abilities: [
    {
      title: "运营流程拆解能力",
      description: "我能把日常运营工作拆解成可标准化、可工具化的流程。"
    },
    {
      title: "AI工具应用能力",
      description: "我能把 AI 从单纯聊天工具变成实际工作流的一部分。"
    },
    {
      title: "Prompt设计能力",
      description: "我能根据不同内容场景设计结构化提示词，提高输出稳定性。"
    },
    {
      title: "产品化思维",
      description: "我会从用户使用路径、输入输出逻辑、功能分区和交互效率来设计工具。"
    },
    {
      title: "Vibe Coding 实践能力",
      description: "我能借助 AI 编程工具，把自己的运营需求快速转化成可使用的网页工具。"
    },
    {
      title: "效率优化意识",
      description: "我关注的不只是内容结果，也关注如何减少重复劳动、提升团队执行效率。"
    }
  ],
  results: [
    {
      title: "内容生产流程更清晰",
      description: "把选题、文案、封面提示词和发布前检查集中在同一条工作流里，减少来回切换。"
    },
    {
      title: "重复性文案工作减少",
      description: "把标题、正文结构、标签和互动引导的初稿生成标准化，让运营把时间更多放在判断和优化上。"
    },
    {
      title: "AI辅助运营能力可视化",
      description: "项目把 AI 使用能力落到一个真实工具界面里，能直接展示运营提效思路和落地过程。"
    }
  ]
};

export const aiCoverWorks: AICoverWork[] = [
  {
    id: "ai-cover-01",
    title: "户型平面图问题拆解封面",
    image: "/images/ai-covers/01-floor-plan-issues.png",
    category: "小红书封面 / 户型分析 / 平面图信息图",
    tags: ["#户型分析", "#信息图排版", "#AI辅助设计"],
    description: "通过平面图、编号标注和右侧说明，突出常见空间尺寸失误，适合知识科普类内容。"
  },
  {
    id: "ai-cover-02",
    title: "悉尼拍卖数据复盘封面",
    image: "/images/ai-covers/02-auction-data-review.png",
    category: "小红书封面 / 数据可视化 / 房产市场分析",
    tags: ["#数据可视化", "#房产市场", "#封面标题"],
    description: "将清空率、上市量、中位价和造价变化压缩进单张封面，强化数据阅读效率。"
  },
  {
    id: "ai-cover-03",
    title: "别墅 vs 公寓拍卖数据对比封面",
    image: "/images/ai-covers/03-villa-apartment-compare.png",
    category: "小红书封面 / 对比型封面 / 数据解读",
    tags: ["#对比封面", "#拍卖数据", "#房产封面"],
    description: "使用左右对比构图放大清空率差异，让核心数字和资产类型一眼可读。"
  },
  {
    id: "ai-cover-04",
    title: "税改后重建话题封面",
    image: "/images/ai-covers/04-tax-rebuild-topic.png",
    category: "小红书封面 / 政策解读 / 房产内容",
    tags: ["#政策解读", "#重建话题", "#AI辅助设计"],
    description: "用老房与在建项目对比承接税改话题，适合政策变化类内容的第一视觉。"
  },
  {
    id: "ai-cover-05",
    title: "拍卖成交区 vs 流拍撤拍区封面",
    image: "/images/ai-covers/05-sold-vs-withdrawn.png",
    category: "小红书封面 / 数据对比 / 房产市场观察",
    tags: ["#数据对比", "#市场观察", "#信息分区"],
    description: "通过双栏榜单强化高价成交与流拍撤拍的冲突，突出“新房在抢，老房在挂”。"
  },
  {
    id: "ai-cover-06",
    title: "重建窗口开了吗封面",
    image: "/images/ai-covers/06-rebuild-window.png",
    category: "小红书封面 / 市场观察 / 观点型封面",
    tags: ["#观点封面", "#强数字标题", "#房产内容"],
    description: "以强数字标题和案例地点信息承接重建话题，提升封面点击前的信息密度。"
  },
  {
    id: "ai-cover-07",
    title: "Rentvesting 税改话题封面",
    image: "/images/ai-covers/07-rentvesting-tax-reform.png",
    category: "小红书封面 / 税务话题 / 投资策略",
    tags: ["#税改解读", "#投资策略", "#对比表达"],
    description: "用左右资产对比和租金回报数字，把税改后的投资选择问题视觉化。"
  },
  {
    id: "ai-cover-08",
    title: "建筑造价上涨缓冲建议封面",
    image: "/images/ai-covers/08-construction-cost-buffer.png",
    category: "小红书封面 / 成本解读 / 建房内容",
    tags: ["#建房成本", "#选题视觉化", "#强标题"],
    description: "围绕造价上涨话题，用施工现场主体图和强标题制造明确的内容入口。"
  },
  {
    id: "ai-cover-09",
    title: "2027 开工期限政策提醒封面",
    image: "/images/ai-covers/09-2027-deadline.png",
    category: "小红书封面 / 政策提醒 / 建房流程",
    tags: ["#政策提醒", "#建房流程", "#封面转化"],
    description: "用期限、流程误区和施工场景组合，降低政策类内容的理解门槛。"
  }
];

export const articles: ArticleWork[] = [
  {
    id: "article-01",
    title: "公众号推文展示｜七夕活动传播",
    platform: "公众号",
    contentType: "活动推广 / 图文排版",
    cover: "/portfolio-assets/article-wechat-01.jpg",
    displayMode: "article",
    objectPosition: "top center",
    summary: "来自 PPT 的公众号推文截图，用于展示活动推文结构、视觉排版和转化入口设计。",
    result: "可用于佐证公众号活动推广内容生产与图文排版能力。",
    articleUrl: "https://mp.weixin.qq.com/s/x5-f0RYe7QZUVUzFJUCBYQ",
    screenshotUrl: "/portfolio-assets/article-wechat-01.jpg"
  },
  {
    id: "article-02",
    title: "公众号推文展示｜游玩攻略与活动优惠",
    platform: "公众号",
    contentType: "攻略型内容 / 转化文",
    cover: "/portfolio-assets/article-wechat-02.jpg",
    displayMode: "article",
    objectPosition: "top center",
    summary: "用攻略、福利和行动入口组织信息，适合亲子场景下的活动转化。",
    result: "适合作为面试展示中的“图文种草到成交入口”证据。",
    articleUrl: "https://mp.weixin.qq.com/s/kZ35VLz8oWiRVYwcV0q5Yg",
    screenshotUrl: "/portfolio-assets/article-wechat-02.jpg"
  },
  {
    id: "article-03",
    title: "公众号推文展示｜国庆中秋主题活动",
    platform: "公众号",
    contentType: "节日活动 / 品牌内容",
    cover: "/portfolio-assets/article-wechat-03.jpg",
    displayMode: "article",
    objectPosition: "top center",
    summary: "围绕节日主题、课程体验和活动亮点做完整图文承接。",
    result: "补充展示节日节点内容策划和公众号长图排版能力。",
    articleUrl: "https://mp.weixin.qq.com/s/fn7oeEX_H7uaoSao8A9drA",
    screenshotUrl: "/portfolio-assets/article-wechat-03.jpg"
  }
];

export const videos: VideoWork[] = [
  {
    id: "video-01",
    title: "抖音爆款短视频｜绝美打卡点",
    platform: "抖音",
    cover: "/portfolio-assets/video-douyin-01-checkin.jpg",
    displayMode: "phone",
    responsibilities: ["选题", "脚本", "封面", "发布", "复盘"],
    result: "PPT 展示视频播放数据，适合佐证短视频爆款选题和封面包装能力。",
    videoUrl: "https://v.douyin.com/vDllhQrkQ5o/",
    scriptUrl: "#replace-with-real-script"
  },
  {
    id: "video-02",
    title: "抖音短视频｜萌宠出逃记",
    platform: "抖音",
    cover: "/portfolio-assets/video-douyin-02-pet.jpg",
    displayMode: "phone",
    responsibilities: ["脚本", "拍摄沟通", "剪辑建议", "发布", "复盘"],
    result: "用场景情绪和视觉亮点吸引用户进入游玩场景。",
    videoUrl: "https://v.douyin.com/8ZqC1POcQm0/",
    scriptUrl: "#replace-with-real-script"
  },
  {
    id: "video-03",
    title: "抖音爆款短视频｜绝美打卡点",
    platform: "抖音",
    cover: "/portfolio-assets/video-douyin-02.jpg",
    displayMode: "phone",
    responsibilities: ["选题", "脚本", "素材筛选", "发布", "复盘"],
    result: "适合展示水族箱鱼群画面与场景种草型短视频的封面包装能力。",
    videoUrl: "https://v.douyin.com/qbjPPCH0rBM/",
    scriptUrl: "#replace-with-real-script"
  },
  {
    id: "video-04",
    title: "抖音短视频｜馆内介绍",
    platform: "抖音",
    cover: "/portfolio-assets/video-douyin-03.jpg",
    displayMode: "phone",
    responsibilities: ["选题", "脚本", "素材筛选", "发布", "复盘"],
    result: "适合展示场馆介绍型短视频的结构化表达。",
    videoUrl: "https://v.douyin.com/qnJUyON1DEA/",
    scriptUrl: "#replace-with-real-script"
  }
];

export const prCases: PrCase[] = [
  {
    id: "pr-01",
    title: "达人发布案例｜海洋馆探店内容",
    creator: "达人案例 1",
    platform: "抖音 / 小红书",
    category: "探店 / 到店拍摄",
    summary: "PPT 中的达人发布截图，展示达人到店拍摄后的视频发布效果。",
    screenshot: "/portfolio-assets/pr-kol-01.jpg",
    displayMode: "long-phone",
    objectPosition: "top center",
    publishUrl: "https://v.douyin.com/4mvycrln0xg/",
    status: "来自 PPT 截图"
  },
  {
    id: "pr-02",
    title: "达人发布案例｜水下表演内容",
    creator: "达人案例 2",
    platform: "抖音 / 小红书",
    category: "活动种草 / 视频发布",
    summary: "用于展示 PR 合作后的内容发布形态，可后续补充真实达人链接。",
    screenshot: "/portfolio-assets/pr-kol-02.jpg",
    displayMode: "long-phone",
    objectPosition: "top center",
    publishUrl: "https://v.douyin.com/HYKvCND4Ze8/",
    status: "来自 PPT 截图"
  },
  {
    id: "pr-03",
    title: "达人发布案例｜场馆体验内容",
    creator: "达人案例 3",
    platform: "抖音 / 小红书",
    category: "探店 / 场景种草",
    summary: "保留达人发布页面截图，方便面试官快速理解合作成果。",
    screenshot: "/portfolio-assets/pr-kol-03.jpg",
    displayMode: "long-phone",
    objectPosition: "top center",
    publishUrl: "https://v.douyin.com/zO1xtfc1RJc/",
    status: "来自 PPT 截图"
  }
];

export const newsCases: NewsCase[] = [
  {
    id: "news-01",
    title: "新闻稿发布展示｜活动传播稿",
    media: "媒体发布截图",
    type: "新闻稿 / PR",
    summary: "来自 PPT 的新闻稿发布截图，用于展示品牌活动对外传播能力。",
    image: "/portfolio-assets/news-release-01.jpg",
    displayMode: "article",
    objectPosition: "top center",
    url: "#replace-with-real-link"
  },
  {
    id: "news-02",
    title: "新闻稿发布展示｜项目节点稿",
    media: "媒体发布截图",
    type: "新闻稿 / 项目传播",
    summary: "展示媒体稿件内容结构和发布页面效果，后续可替换为真实链接。",
    image: "/portfolio-assets/news-release-02.jpg",
    displayMode: "article",
    objectPosition: "top center",
    url: "#replace-with-real-link"
  },
  {
    id: "news-03",
    title: "新闻稿发布展示｜版面刊登",
    media: "报刊 / 媒体版面",
    type: "新闻稿 / 版面截图",
    summary: "PPT 中的版面型发布截图，适合作为 PR 传播成果补充。",
    image: "/portfolio-assets/news-release-03.jpg",
    displayMode: "article",
    objectPosition: "top center",
    url: "#replace-with-real-link"
  }
];

export const workflows: {
  methodology: string[];
  methodologyAssets: WorkflowAsset[];
  ai: WorkflowStep[];
  aiAssets: WorkflowAsset[];
  prProcess: string[];
} = {
  methodology: ["产品理解", "用户画像", "场景痛点", "内容选题", "视觉包装", "发布测试", "数据复盘", "转化优化"],
  methodologyAssets: [
    {
      id: "method-01",
      title: "用户洞察表",
      category: "方法论截图",
      description: "PPT 中的用户洞察工作表，展示内容前置分析能力。",
      image: "/portfolio-assets/method-user-insight.jpg",
      displayMode: "table",
      url: "/portfolio-assets/method-user-insight.jpg"
    },
    {
      id: "method-02",
      title: "变现链路设计",
      category: "转化链路",
      description: "从内容触达到团购 / 小程序成交的路径拆解。",
      image: "/portfolio-assets/method-monetization.jpg",
      displayMode: "table",
      url: "/portfolio-assets/method-monetization.jpg"
    },
    {
      id: "method-03",
      title: "内容线设计",
      category: "栏目规划",
      description: "围绕亲子家庭、场馆特色和活动节点设计内容线。",
      image: "/portfolio-assets/method-content-line.jpg",
      displayMode: "table",
      url: "/portfolio-assets/method-content-line.jpg"
    },
    {
      id: "method-04",
      title: "执行及输出节奏周期表",
      category: "执行 SOP",
      description: "把内容执行节奏表格化，便于长期运营和团队协同。",
      image: "/portfolio-assets/method-output-cycle.jpg",
      displayMode: "table",
      url: "/portfolio-assets/method-output-cycle.jpg"
    }
  ],
  ai: [
    { title: "选题库生成", description: "按平台、用户痛点和产品阶段生成可持续更新的选题池。" },
    { title: "爆款标题拆解", description: "拆标题结构、情绪钩子、信息密度和用户收益点。" },
    { title: "脚本生成", description: "将选题转成口播、探访、知识型和活动型脚本。" },
    { title: "AI 配图 / 视频素材", description: "用生成式工具补齐封面、分镜图和短视频素材。" },
    { title: "海报批量生成", description: "把标题、主体图和版式组合成多版本视觉素材。" },
    { title: "多平台分发", description: "根据公众号、小红书、视频号等平台调整标题和格式。" },
    { title: "数据回收", description: "收集阅读、互动、转化、停留和线索数据。" },
    { title: "复盘优化", description: "把高表现内容沉淀为模板，把低表现内容拆解问题。" }
  ],
  aiAssets: [
    {
      id: "ai-01",
      title: "OpenClaw 自动化工作流架构图",
      category: "AI 工作流截图",
      description: "PPT 中的 OpenClaw / 飞书机器人自动化工作流截图。",
      image: "/portfolio-assets/ai-openclaw-01.jpg",
      displayMode: "dashboard",
      url: "/portfolio-assets/ai-openclaw-01.jpg"
    },
    {
      id: "ai-02",
      title: "飞书机器人工厂配置",
      category: "自动化配置",
      description: "展示信息抓取、任务节点和自动推送的配置页面。",
      image: "/portfolio-assets/ai-openclaw-02.jpg",
      displayMode: "dashboard",
      url: "/portfolio-assets/ai-openclaw-02.jpg"
    },
    {
      id: "ai-03",
      title: "OpenClaw 任务流转配置",
      category: "任务流转",
      description: "展示自动化节点之间的任务流转关系，适合说明从抓取到推送的闭环。",
      image: "/portfolio-assets/ai-openclaw-03.jpg",
      displayMode: "dashboard",
      url: "/portfolio-assets/ai-openclaw-03.jpg"
    },
    {
      id: "ai-04",
      title: "同行情报自动监测",
      category: "竞品情报",
      description: "用于展示每日行业信息和同行情报的自动化监测能力。",
      image: "/portfolio-assets/ai-openclaw-04.jpg",
      displayMode: "dashboard",
      url: "/portfolio-assets/ai-openclaw-04.jpg"
    },
    {
      id: "ai-05",
      title: "飞书推送结果",
      category: "自动推送",
      description: "把抓取结果定时推送到工作流工具，减少人工搜集时间。",
      image: "/portfolio-assets/ai-openclaw-05.jpg",
      displayMode: "dashboard",
      url: "/portfolio-assets/ai-openclaw-05.jpg"
    }
  ],
  prProcess: ["达人匹配", "建联沟通", "合作确认", "寄拍 / 到店拍摄", "审稿", "发布", "数据收集", "结款结案"]
};

export const contacts = {
  email: "w75693691@163.com",
  phone: "17675693691",
  wechatQr: "/qrcode.png",
  resumeUrl: "/resume/wang-yachen-resume.pdf",
  bossUrl: "#replace-with-boss-link",
  miniProgramUrl: "#replace-with-mini-program-link"
};
