let lang = localStorage.getItem('portfolio-language') || 'zh';
let activeTrack = localStorage.getItem('portfolio-track') || 'all';
const t = (zh, en) => (lang === 'zh' ? zh : en);

const titles = [
  ['金融产品表现，\n如何解释与监测？', 'Financial performance &\nrisk monitoring'],
  ['技术优势如何转化\n为商业竞争力？', 'Semiconductors &\nAI chip research'],
  ['规划产值与投入\n是否有依据？', 'Industrial feasibility\n& risk assessment']
];

const desc = [
  [
    '整合 15 组数据、逐笔核验 1,118 笔超额收益，量化分红偏差 2.3–4.8 bp，控制规模证伪沪深300微盘假象，并完成 126 项风险监测复核。',
    'Reconciled 1,118 return intervals (2.3–4.8 bp dividend gap), falsified spurious CSI 300 microcap exposure, and passed 126 risk-monitoring checks.'
  ],
  [
    '基于 10+ 硬科技成长项目研究，按“技术路线→客户验证→产线验收→确收与回款”拆解 AI 芯片与半导体设备的真实商业化质量。',
    'Across 10+ hard-tech projects, connected technical specs with customer validation, line acceptance, revenue quality, and sustainable margins.'
  ],
  [
    '以同行成熟企业体量为锚，拆解新能源/智造落地方案的规划产值、投资强度、用地与实施主体履约能力，形成可核查风险意见。',
    'Benchmarked ambitious industrial proposals against comparable scale, investment intensity, and entity capabilities to surface verifiable risks.'
  ]
];

const getTags = () => [
  [t('1,118 笔口径审计', '1,118 Interval Audit'), t('风格漂移证伪', 'Style Control'), t('126 项复核校验', '126 Checks')],
  [t('AI 芯片 · 半导体', 'AI Chips · Semi'), t('收入与毛利穿透', 'Revenue & Margin DD'), t('10+ 成长项目', '10+ Projects')],
  [t('产业可行性核查', 'Feasibility DD'), t('同行体量对标', 'Peer Benchmarking'), t('投前风险意见', 'Pre-Inv Risk')]
];

function visual(i) {
  return `<div class="project-visual v${i + 1}" aria-hidden="true">
    <div class="visual-top"><span>${['QUANT ATTRIBUTION', 'HARD-TECH RESEARCH', 'PRE-INVESTMENT DD'][i]}</span><span>0${i + 2}</span></div>
    ${i === 0
      ? `<div class="flow"><span>${t('口径校准', 'Audit')}</span><i>→</i><span>${t('归因证伪', 'Falsify')}</span><i>→</i><span>${t('校准评估', 'Evaluate')}</span></div>`
      : i === 1
        ? '<div class="chip">AI</div>'
        : '<div class="matrix">' + Array(12).fill('<span></span>').join('') + '</div>'}
    <div class="visual-note">${['1,118 AUDIT → 1,087 LOO → 126 CHECKS', 'TECH → CUSTOMER → ACCEPTANCE → CASH', 'PROPOSAL → PEER SCALE → RISK OPINION'][i]}</div>
  </div>`;
}

function mirrorFeaturedCard() {
  return `<a class="project featured-project v23-mirror-card" data-track="finance ai" href="#case-5">
    <div class="featured-body">
      <div class="project-meta">01 / ${t('自研投研与 AI 复盘工作台 · 把投资想法落地成工具', 'PERSONAL RESEARCH & AI WORKBENCH · IDEAS TO PRODUCT')}</div>
      <h3>${t('明镜台 · MirrorDesk：<br>A 股投研框架与 AI 复盘工作台', 'MirrorDesk:<br>A-Share Investing Framework &amp; AI Review Workbench')}</h3>
      <div class="pm-four-grid">
        <div>
          <small>01 · ${t('投资视角与盘面资金', 'MARKET & FLOW LENS')}</small>
          <p>${t('按“先看环境与资金，再看产业与个股”自建视角，每日盯宽基 ETF 申赎、MA10 广度、机构席位与六大类期货对 A 股板块映射，一眼看清盘面流向。', 'Tracks broad-based ETF flows, MA10 breadth, institutional seats, and 6 commodity futures mapped to A-share sectors to read market direction fast.')}</p>
        </div>
        <div>
          <small>02 · ${t('产业逻辑与个股深挖', 'INDUSTRY & STOCK LOGIC')}</small>
          <p>${t('覆盖 AI 算力、半导体、机器人等 20 个板块，拆解产业链上下游并跟踪 GPU 租金等景气信号与公告，对重点个股做财报估值梳理与正反多空推演。', 'Covers 20 sectors (AI compute, semiconductors, robotics), tracking upstream/downstream logic, GPU rental signals, financials, and bull/bear debates.')}</p>
        </div>
        <div>
          <small>03 · ${t('用 AI 实现投研想法', 'AI FOR RESEARCH IDEAS')}</small>
          <p>${t('用 FastAPI/TypeScript/React 结合 AI 亲手把个人投研思路做成每天真在用的桌面工具，让 AI 帮我批量读研报、拆解央行/监管政策并汇总我想看的信息。', 'Built with FastAPI/TS/React + AI to turn my investing workflow into a daily tool that synthesizes broker reports, policy filings, and custom views.')}</p>
        </div>
        <div>
          <small>04 · ${t('复盘提效与持续学习', 'REVIEW & LEARNING LOOP')}</small>
          <p>${t('把分散在多个终端的复盘流程收拢到一处、缩短盘后耗时，并借助 AI 持续拆解陌生行业情况与新的技术指标理论，不断迭代个人认知。', 'Consolidates fragmented post-close review workflows while using AI to continuously study new industries and technical/quantitative theories.')}</p>
        </div>
      </div>
      <div class="tags">
        <span>Orchestrator-Worker · Multi-Agent</span>
        <span>${t('自建金融 MCP Server', 'Finance MCP Server')}</span>
        <span>${t('实时联网精读 · 异构双模型对抗', 'Live Web + Dual-Model Debate')}</span>
        <span>FastAPI · React · SQLite</span>
      </div>
      <div class="project-link">${t('查看 AI 投委会实机界面与投研模块拆解', 'View live AI Research Squad UI & modules')}<span>↗</span></div>
    </div>
    <div class="featured-visual" aria-hidden="true">
      <div class="fv-top"><span>MIRRORDESK · AI RESEARCH SQUAD</span><b>${t('异构双模型 · 2分钟出Memo', 'Dual-Model · 2m Memo')}</b></div>
      <div class="fv-preview"><img src="mirror/research-squad.png" alt="${t('明镜台 AI 投委会异构双模型深度行研实机界面', 'MirrorDesk AI Research Squad live workbench UI')}" loading="lazy"></div>
      <div class="fv-metrics">
        <div><small>${t('产业链覆盖', 'Sectors')}</small><strong>20</strong><span>${t('AI算力/半导体/机器人等', 'AI, Semi, Robotics...')}</span></div>
        <div><small>${t('跨市场联动', 'Commodities')}</small><strong>6 ${t('大类', 'Groups')}</strong><span>${t('期货分位 → A股板块', 'Futures → A-shares')}</span></div>
        <div><small>${t('全市场跟踪', 'Universe')}</small><strong>5,218</strong><span>${t('MA10 广度与资金流向', 'Breadth & Flows')}</span></div>
      </div>
      <div class="fv-foot"><span>Python · FastAPI · TypeScript · React</span><span>${t('AI 辅助研报 / 政策 / 行业学习', 'AI Research & Learning')}</span></div>
    </div>
  </a>`;
}

function ecomCard() {
  return `<a class="project ecommerce-card" data-track="ai" href="ecommerce/case.html">
    <div class="project-visual v4">
      <div class="visual-top"><span>COMMERCIAL ANALYTICS · AI AUTOMATION</span><span>06</span></div>
      <div class="ecom-proof">
        <div class="proof-row"><span>${t('货品分层', 'SKU Tier')}</span><span>${t('商品数', 'SKUs')}</span><span>GMV ${t('占比', 'Share')}</span></div>
        <div class="proof-row"><span>${t('偶发爆款型', 'Hit-driven')}</span><span>671</span><span>47.6%</span></div>
        <div class="proof-row"><span>${t('稳定出单型', 'Stable core')}</span><span>79</span><span>14.3%</span></div>
        <small>${t('Python/DuckDB 清洗 7,364 商品 × 19,265 视频 · AI 脚本自动化复盘', '7,364 SKUs × 19,265 videos via Python/DuckDB · Automated weekly diagnostics')}</small>
      </div>
      <div class="visual-note">CLEAN → QUANTILE BENCHMARK → AUTOMATE</div>
    </div>
    <div class="project-body">
      <div class="project-meta">06 / ${t('商业分析 × AI 自动化 · TikTok 跨境电商', 'COMMERCIAL ANALYTICS × AI AUTOMATION')}</div>
      <h3>${t('跨境电商货品质量诊断与<br>DuckDB / AI 自动化复盘体系', 'E-Commerce SKU Diagnostics &amp;<br>DuckDB / AI Automated Review')}</h3>
      <p>${t('穿透单一 GMV，识别 671 个偶发爆款（47.6% GMV）与 79 个稳定出单品（14.3%），按千播 GMV 与集中度定差异化类目打法，并用 Python/DuckDB + AI 辅助开发封装清洗与周度复盘脚本。', 'Separated 671 hit-driven SKUs (47.6% GMV) from 79 stable SKUs (14.3%), built 16 category benchmarks, and automated weekly diagnostics via Python/DuckDB scripts.')}</p>
      <div class="tags"><span>Python / DuckDB</span><span>${t('326 条复查样本', '326 Review Samples')}</span><span>${t('AI 自动化脚本', 'AI Automation')}</span></div>
      <div class="project-link">${t('查看脱敏数据与策略复盘', 'Explore anonymized analysis')}<span>↗</span></div>
    </div>
  </a>`;
}

function trackProjects(filter) {
  const cards = [
    { track: ['finance', 'ai'], html: mirrorFeaturedCard() },
    { track: ['finance'], html: fixedIncomeCard().replace('<a class="project ', '<a class="project " data-track="finance" ') },
    {
      track: ['finance', 'ai'],
      html: `<a class="project" data-track="finance ai" href="#case-1">${visual(0)}<div class="project-body"><div class="project-meta">03 / ${t('量化研究 · 口径审计与风险监测', 'QUANT RESEARCH · AUDIT & RISK')}</div><h3>${titles[0][lang === 'zh' ? 0 : 1].replace('\n', '<br>')}</h3><p>${desc[0][lang === 'zh' ? 0 : 1]}</p><div class="tags">${getTags()[0].map((v) => `<span>${v}</span>`).join('')}</div><div class="project-link">${t('阅读完整量化实证与七图复盘', 'Read 7-chart empirical audit')}<span>↗</span></div></div></a>`
    },
    {
      track: ['finance'],
      html: `<a class="project" data-track="finance" href="#case-2">${visual(1)}<div class="project-body"><div class="project-meta">04 / ${t('一级市场行研 · AI 芯片与半导体', 'PRIMARY MARKET · AI CHIPS & SEMI')}</div><h3>${titles[1][lang === 'zh' ? 0 : 1].replace('\n', '<br>')}</h3><p>${desc[1][lang === 'zh' ? 0 : 1]}</p><div class="tags">${getTags()[1].map((v) => `<span>${v}</span>`).join('')}</div><div class="project-link">${t('查看硬科技行研框架', 'View hard-tech framework')}<span>↗</span></div></div></a>`
    },
    {
      track: ['finance'],
      html: `<a class="project" data-track="finance" href="#case-3">${visual(2)}<div class="project-body"><div class="project-meta">05 / ${t('投前尽调 · 可行性与风控核查', 'PRE-INVESTMENT DD · FEASIBILITY')}</div><h3>${titles[2][lang === 'zh' ? 0 : 1].replace('\n', '<br>')}</h3><p>${desc[2][lang === 'zh' ? 0 : 1]}</p><div class="tags">${getTags()[2].map((v) => `<span>${v}</span>`).join('')}</div><div class="project-link">${t('查看可行性核查案例', 'View feasibility case')}<span>↗</span></div></div></a>`
    },
    { track: ['ai'], html: routebuddyCard() },
    { track: ['ai'], html: giftrightCard() },
    { track: ['ai'], html: ecomCard() }
  ];
  const filtered = filter === 'all' ? cards : cards.filter((c) => c.track.includes(filter));
  return filtered.map((c) => c.html).join('');
}

function profileSection() {
  return `<section class="profile-section" id="background">
    <div class="section-heading">
      <h2>${t('教育与项目化实习经历', 'Education &amp; Experience')}<small>BACKGROUND</small></h2>
      <span>${t('深圳 · 12.20 可到岗（5天/周 · 5个月）· IELTS 7.0', 'Shenzhen · Available Dec 20 (5d/wk · 5m) · IELTS 7.0')}</span>
    </div>
    <div class="profile-columns">
      <div>
        <h3>${t('教育背景', 'Education')}</h3>
        <div class="profile-entry">
          <small>2026.09 — 2028.06（${t('预计', 'Expected')}）</small>
          <h4>${t('香港中文大学（深圳）', 'The Chinese University of Hong Kong, Shenzhen')}</h4>
          <p>${t('商业分析 · 全日制硕士', 'Business Analytics · Full-time M.S.')}</p>
          <p class="profile-note">${t('核心课程：商业分析、机器学习与数据挖掘、运营分析与建模、生成式 AI 商业应用', 'Coursework: Business Analytics, Machine Learning & Data Mining, Operations Modeling, Generative AI for Business')}</p>
        </div>
        <div class="profile-entry">
          <small>2022.09 — 2026.06</small>
          <h4>${t('华南师范大学', 'South China Normal University')}</h4>
          <p>${t('金融学 · 全日制本科', 'Finance · Full-time B.A.')}</p>
          <p class="profile-note">${t('核心课程：金融学、计量经济学、公司金融、证券投资学；雅思 7.0（可作工作语言）', 'Coursework: Finance, Econometrics, Corporate Finance, Securities Investment; IELTS 7.0')}</p>
        </div>
        <div class="v23-tool-box">
          <small>CORE STACK &amp; AI WORKFLOW</small>
          <div class="v23-tool-chips">
            <span>Python (pandas/NumPy)</span>
            <span>SQL (DuckDB)</span>
            <span>Wind / Choice</span>
            <span>FastAPI · React · TS</span>
            <span>DeepSeek / Claude</span>
            <span>Cursor / Codex</span>
          </div>
        </div>
      </div>
      <div>
        <h3>${t('三段核心实习（可核查交付物）', 'Core Internships (Verifiable Deliverables)')}</h3>
        <div class="profile-entry">
          <small>2025.11 — 2026.03 · ${t('一级市场硬科技', 'Primary Hard-Tech')}</small>
          <h4>${t('番禺产业投资有限公司 · 投资研究实习生', 'Panyu Industrial Investment · Investment Research Intern')}</h4>
          <p class="profile-note">${t('跟踪 AI 芯片、半导体设备、商业航天与新能源等 10+ 成长项目，主要撰写 10+ 份行研、竞品对比、初研及尽调辅助报告与实控人访谈纪要；按“客户验证→产线验收→确收→回款”穿透核查收入与毛利质量，输出投前风险意见。', 'Tracked 10+ hard-tech projects across AI chips, semiconductor equipment, and aerospace; authored 10+ research, peer comparison, and DD memos with founder interview notes and revenue-quality checks.')}</p>
          <a href="#case-2">${t('查看硬科技行研与投前尽调案例', 'View hard-tech & feasibility cases')} ↗</a>
        </div>
        <div class="profile-entry">
          <small>2025.07 — 2025.10 · ${t('券商量化与 FOF', 'Sell-Side Quant & FOF')}</small>
          <h4>${t('广发证券广州分公司 · 量化投研实习生', 'GF Securities · Quantitative Research Intern')}</h4>
          <p class="profile-note">${t('参与 A 股多因子模型（小盘、股息等风格）搭建、回测与归因；独立撰写机构 FOF 及 5 只单一资管计划周度运行报告（累计 30+ 份）与宏观月报；搭建流动性/波动率日周频数据底表。', 'Built A-share multi-factor models with attribution; independently authored 30+ weekly reports covering institutional FOF & 5 managed accounts alongside macro monthlies.')}</p>
          <a href="#case-1">${t('查看指增归因与风险监测研究', 'View attribution & risk monitoring study')} ↗</a>
        </div>
        <div class="profile-entry">
          <small>2026.07 — 2026.08 · ${t('商业分析与 AI 提效', 'Analytics & AI Automation')}</small>
          <h4>${t('广州泡芙传媒有限公司 · TikTok 运营实习生', 'Guangzhou Paofu Media · TikTok Operations Intern')}</h4>
          <p class="profile-note">${t('Python/DuckDB 清洗 7,364 商品与 19,265 视频，识别 671 偶发爆款（47.6% GMV）与 79 稳定出单品（14.3%）；用 AI 工具辅助视频批量生产，并封装自动化清洗与周度复盘脚本。', 'Processed 7,364 SKUs & 19,265 videos via Python/DuckDB, separating 671 hit-driven SKUs (47.6% GMV) from 79 stable SKUs (14.3%), and automated weekly review scripts.')}</p>
          <a href="ecommerce/case.html#business">${t('查看脱敏数据与基准分析案例', 'View anonymized benchmarking case')} ↗</a>
        </div>
      </div>
    </div>
    <div class="contact-strip v23-cta-strip">
      <div>
        <small>READY FOR WINTER &amp; DAILY INTERNSHIPS</small>
        <h3>${t('12月20日可到岗深圳（5天/周 · 5个月），欢迎直接约面', 'Available in Shenzhen from Dec 20 (5 days/wk, 5 months)')}</h3>
      </div>
      <div class="v23-cta-actions">
        <a class="v23-btn-light" href="downloads/Donglin_Li_Finance_Research_Resume.pdf" target="_blank" rel="noopener">${t('金融投研版 PDF ↗', 'Finance PDF ↗')}</a>
        <a class="v23-btn-light" href="downloads/Donglin_Li_AI_FinTech_Product_Resume.pdf" target="_blank" rel="noopener">${t('AI 产品版 PDF ↗', 'AI Product PDF ↗')}</a>
        <a class="v23-btn-solid" href="mailto:19924250672@163.com">19924250672@163.com ↗</a>
      </div>
    </div>
  </section>`;
}

function reportsSection() {
  return `<section class="reports-section" id="reports">
    <div class="section-heading">
      <div>
        <h2>${t('独立深度研报代表作（PDF）', 'Flagship Research Reports (PDF)')}<small>WRITING SAMPLES</small></h2>
        <span>${t('对标中金/中信首次覆盖与华泰金工量化专题框架，均基于公开/实证数据独立撰稿，点击直接在线阅读或下载', 'Institutional-grade equity & quant research samples built on verifiable public/empirical data — click to read or download PDF')}</span>
      </div>
    </div>
    <div class="report-cards">
      <a class="report-card report-cicc" href="downloads/AMEC_688012_Initiation_Research_Report.pdf" target="_blank" rel="noopener">
        <div class="report-top">
          <span class="report-badge badge-cicc">${t('首次覆盖深度报告 · 10页', 'EQUITY INITIATION · 10P')}</span>
          <span class="report-meta">688012.SH · 2026.12</span>
        </div>
        <h3>${t('中微公司（688012.SH）：穿透财务噪声与研发前置周期，刻蚀龙头迈向多品类平台化', 'AMEC (688012.SH): Penetrating Earnings Noise &amp; Front-Loaded R&amp;D as Etch Leader Scales Into Platform')}</h3>
        <p>${t('沿“签单→发出商品→产线验收→确收→回款”穿透 90.84 亿存货与 22.64 亿合同负债；剥离非经常投资收益拆解 16.23 亿扣非主业，附 8 张矢量图、2026E–2028E 分业务预测、敏感性矩阵与 PS/研发还原 PE 双轨估值。', 'Penetrates RMB 9.08B inventory vs. contract liabilities, strips out non-recurring equity gains to isolate core profitability, with 8 vector charts, 2026E–2028E segment forecast, sensitivity matrix, and dual-track valuation.')}</p>
        <div class="tags">
          <span>${t('半导体设备 · 刻蚀/LPCVD', 'Semi Equipment · Etch/CVD')}</span>
          <span>${t('财务穿透与敏感性矩阵', 'Financial DD & Sensitivity')}</span>
          <span>${t('PS + 研发还原 PE', 'PS + R&D-Adjusted PE')}</span>
        </div>
        <div class="report-cta">${t('在线阅读 / 下载完整 PDF 研报（10页）', 'Read / Download Full PDF Report (10p)')} <span>↗</span></div>
      </a>
      <a class="report-card report-htsc" href="downloads/AShare_Index_Enhancement_Quant_Research_Report.pdf" target="_blank" rel="noopener">
        <div class="report-top">
          <span class="report-badge badge-htsc">${t('金融工程专题报告 · 7页', 'QUANT MONOGRAPH · 7P')}</span>
          <span class="report-meta">CSI 300 / 500 / 1000 · 2026.12</span>
        </div>
        <h3>${t('A 股指数增强超额收益口径审计、风格归因稳健性与风险监测评估', 'A-Share Index Enhancement: Return Reconciliation, Style Attribution &amp; Risk Monitoring')}</h3>
        <p>${t('逐笔核验 1,118 笔超额收益定义并量化分红偏差（2.33–4.78 bp）；1,087 区间控制规模与逐年留一检验将沪深 300 微盘系数由 0.0459 证伪至 −0.0126；附 7 张真实实证图、CORP 概率分解与 126 项复核审计。', 'Audits 1,118 excess-return intervals (2.33–4.78 bp dividend spread), falsifies spurious CSI 300 microcap exposure (0.0459 → −0.0126) across 1,087 LOO intervals, with 7 empirical charts, CORP decomposition, and 126 checks.')}</p>
        <div class="tags">
          <span>${t('1,118 笔口径校准', '1,118 Interval Audit')}</span>
          <span>${t('规模控制与留一检验', 'Size Control & LOO')}</span>
          <span>${t('CORP 校准与复核成本', 'CORP & Review Cost')}</span>
        </div>
        <div class="report-cta">${t('在线阅读 / 下载完整 PDF 研报（7页）', 'Read / Download Full PDF Report (7p)')} <span>↗</span></div>
      </a>
    </div>
  </section>`;
}

function home() {
  return `<section class="hero v23-hero">
    <div class="v23-hero-left">
      <div class="v23-avail-pill">
        <i class="pulse-dot"></i>
        <span>${t('深圳 · 12月20日可到岗 · 每周5天 · 可持续5个月', 'Shenzhen · Available Dec 20 · 5 days/wk · 5 months')}</span>
      </div>
      <h1>${t('李东霖<br><em>金融投研</em> × <em>AI 产品落地</em>', 'Donglin Li<br><em>Finance Research</em> × <em>AI Products</em>')}</h1>
      <p class="intro">${t('港中深商业分析硕士（2028届）· 华师金融本科。经历横跨硬科技产投、券商 FOF/量化与 AI 全栈工具开发——既有自己的投资视角与产业逻辑，也能亲手用 AI 把投研想法落地成每天真在用的生产力工具。', 'M.S. in Business Analytics at CUHK-Shenzhen (2028) & Finance B.A. Bridging hard-tech investing, sell-side FOF/quant research, and building personal AI tools that turn investing ideas into daily workflows.')}</p>
      <div class="actions v23-hero-actions">
        <a class="primary" href="downloads/Donglin_Li_Finance_Research_Resume.pdf" target="_blank" rel="noopener">${t('下载金融投研版 PDF', 'Finance Research PDF')} <span>↓</span></a>
        <a class="secondary v23-btn-ai" href="downloads/Donglin_Li_AI_FinTech_Product_Resume.pdf" target="_blank" rel="noopener">${t('下载 AI/金融产品版 PDF', 'AI & FinTech PM PDF')} <span>↓</span></a>
        <button type="button" class="secondary copy-email-btn" id="copy-email-hero" data-email="19924250672@163.com">${t('复制邮箱', 'Copy Email')}</button>
      </div>
    </div>
    <div class="v23-proof-grid" aria-label="Key verifiable highlights">
      <a class="v23-proof-card" href="#case-2">
        <small>${t('番禺产投 · 硬科技行研', 'HARD-TECH VC')}</small>
        <strong>10+</strong>
        <span>${t('成长项目初研与竞品/尽调辅助报告', 'Hard-tech projects & DD memos')}</span>
      </a>
      <a class="v23-proof-card" href="#background">
        <small>${t('广发证券 · FOF 与量化', 'GF SECURITIES')}</small>
        <strong>30+</strong>
        <span>${t('机构 FOF 与 5 只资管周报 + 多因子', 'FOF & 5-fund weekly reports')}</span>
      </a>
      <a class="v23-proof-card" href="#case-5">
        <small>${t('明镜台 · AI 投研工作台', 'MIRRORDESK AI')}</small>
        <strong>20</strong>
        <span>${t('产业板块 + 资金流向与 AI 复盘工具', 'Sectors · Flows · AI Review Tool')}</span>
      </a>
      <a class="v23-proof-card" href="#case-1">
        <small>${t('A 股指增 · 归因实证', 'QUANT AUDIT')}</small>
        <strong>1,118</strong>
        <span>${t('笔超额逐笔核验与 126 项风险复核', 'Intervals audited · 126 checks')}</span>
      </a>
    </div>
  </section>

  ${reportsSection()}

  <section id="projects">
    <div class="section-heading v23-proj-head">
      <div>
        <h2>${t('精选项目与系统复盘', 'Selected Work &amp; Systems')}<small>PORTFOLIO</small></h2>
        <span>${t('按你的招聘岗位切换视角，每项均附真实图表、实机界面或脱敏方法框架', 'Switch by hiring track — every case includes live UI, charts, or auditable methodology')}</span>
      </div>
      <div class="v23-filter-tabs" role="tablist" aria-label="Track filter">
        <button type="button" class="v23-tab ${activeTrack === 'all' ? 'active' : ''}" data-filter="all">${t('全部精选 (8)', 'All (8)')}</button>
        <button type="button" class="v23-tab ${activeTrack === 'finance' ? 'active' : ''}" data-filter="finance">${t('金融投研 · 战投 · 量化', 'Finance · VC · Quant')}</button>
        <button type="button" class="v23-tab ${activeTrack === 'ai' ? 'active' : ''}" data-filter="ai">${t('AI 产品 · 金融科技', 'AI & FinTech Product')}</button>
      </div>
    </div>
    <div class="project-grid" id="v23-project-grid">${trackProjects(activeTrack)}</div>
  </section>

  ${profileSection()}

  <section class="about" id="about">
    <div>
      <div class="eyebrow">HOW I WORK</div>
      <h2>${t('看懂产业与资金逻辑，<br>用 AI 把想法做成工具。', 'Understand market logic.<br>Turn ideas into AI tools.')}</h2>
    </div>
    <div class="about-content">
      <div class="principles">
        <div>
          <b>01 / ${t('产业与资金双视角', 'Industry & Flow Lens')}</b>
          <p>${t('看公司不只看参数，沿着“客户验证→产线验收→确收与回款”拆商业化；看市场先看环境资金与期货板块联动，再落到产业景气与个股。', 'Connect technical specs to customer validation and cash flow, and read macro/capital flows before drilling into sectors and stocks.')}</p>
        </div>
        <div>
          <b>02 / ${t('用数据与实证说话', 'Empirical Verification')}</b>
          <p>${t('无论是 1,118 笔指增超额核验、30+ 份 FOF 周报，还是 7,364 个跨境商品清洗，都习惯用数据和回归把直觉变成可复现的判断。', 'From 1,118 excess-return intervals and 30+ FOF reports to 7,364 SKU records, ground every intuition in reproducible data.')}</p>
        </div>
        <div>
          <b>03 / ${t('用 AI 放大投研与学习', 'AI as Research Leverage')}</b>
          <p>${t('不只停留在对话提示词，而是用 Python/FastAPI/React 配合 AI 亲手搭出日常复盘工作台，加速读研报、学新行业与迭代技术指标理论。', 'Go beyond prompts—build real Python/FastAPI/React AI tools to speed up report reading, industry learning, and daily market review.')}</p>
        </div>
      </div>
    </div>
  </section>`;
}

const english = [
  [['Business question', 'How should financial product performance be explained, and when is a risk alert worth reviewing? The case covers return reconciliation, style attribution and monitoring decisions.'], ['Contribution and timeline', 'I independently completed the original study, integrating 15 source-file groups and 18 candidate market variables. The November 2026 follow-up used AI-assisted coding and literature review; it is separate from my 2025 internship deliverables.'], ['Data and explanation', '1,118 valid intervals supported the relative-wealth return definition. The main attribution sample contains 1,087 intervals after separate filters. After size controls, the CSI 300 microcap coefficient changed from 0.0459 to −0.0126, with a confidence interval crossing zero.'], ['Prediction and decisions', 'On 271 observations per target, Brier loss improved by about 3.60% and 3.53% against a volatility baseline, without confirmed stable predictive gains. Descriptive decomposition showed stronger discrimination but higher miscalibration. Alert results depended on costs and review capacity.'], ['Outputs and limits', 'Deliverables include data audits, forecasts, comparison tables, reports and reproducible code. The study remains historical exploration, with observations through August 29, 2025. No live deployment or realized business impact is claimed.']],
  [['Research question', 'How do technical and product differences translate into commercial competitiveness in AI chips and semiconductor equipment?'], ['My contribution', 'I primarily authored preliminary project analyses and research materials covering AI chips, semiconductor inspection and laser processing equipment. Topics included team background, products, competition, customer validation, financial performance and risk.'], ['Methods', 'I organized research around technology and products → customer needs and validation → commercialization and financial performance → risk. Company statements, external sources and research judgments are treated separately.'], ['Outputs & limits', 'Outputs included preliminary analyses, competitive comparisons and research sections. This case summarizes the research framework; it does not claim responsibility for investment decisions or disclose internal customer or financial details.']],
  [['Research question', 'Are proposed investment, revenue and land-use plans consistent with the operating entity’s capabilities, financial condition and industry scale?'], ['My contribution', 'I primarily authored industrial project research using materials on photovoltaic and charging-network projects, examining operating performance, competition, investment plans and implementation assumptions.'], ['Key analysis', 'I compared planned revenue with comparable businesses, assessed investment and land-use assumptions, and checked whether the implementation entity possessed the required business and technical capabilities.'], ['Outputs & limits', 'The work produced feasibility analysis and risk opinions. Available materials do not establish whether recommendations were adopted or whether projects were implemented or terminated.']]
];

function industrialEvidence(i) {
  if (lang !== 'zh') return '';
  const content = [
    '<div class="analysis-table-scroll"><table class="analysis-table"><thead><tr><th>从哪里看起</th><th>我想弄清楚什么</th><th>怎么往下看</th><th>这说明什么</th></tr></thead><tbody><tr><td>芯片架构、性能与路线图</td><td>技术优势在哪种场景才有价值？</td><td>应用任务 → 软硬件适配 → 客户验证 → 交付</td><td>把技术差异翻译成客户价值</td></tr><tr><td>订单、出货与收入</td><td>增长是否具备兑现条件？</td><td>意向/合同 → 产线验证 → 验收 → 确收</td><td>理解商业化节奏与收入质量</td></tr><tr><td>产品结构与毛利变化</td><td>改善是否具有持续性？</td><td>产品线拆分 → 样机/量产成本 → 售后与回款</td><td>把经营变化接到财务表现</td></tr></tbody></table></div>',
    '<div class="analysis-table-scroll"><table class="analysis-table"><thead><tr><th>方案里写了什么</th><th>我往下多想了一步</th><th>还想了解什么</th></tr></thead><tbody><tr><td>规划较高制造收入</td><td>与成熟企业相关业务规模对照，追问客户、产能与份额</td><td>目标客户、销量×单价、产能爬坡与订单依据</td></tr><tr><td>制造、研发、运营与配套一体化</td><td>分清各用途如何产生收入与现金，核对资金与用地匹配</td><td>投资分项、建设进度、用地功能和业务收益口径</td></tr><tr><td>合作方提供技术与产业资源</td><td>核对实际主体、主营业务、技术环节与履约责任</td><td>核心团队、可用技术、历史交付及合作协议</td></tr><tr><td>行业前景支持项目扩张</td><td>区分需求空间、行业价格竞争与企业自身承受力</td><td>历史经营、资金来源、建设与回款节奏</td></tr></tbody></table></div>'
  ];
  if (i !== 1 && i !== 2) return '';
  return `<details class="industrial-evidence"><summary>展开看：分析思路整理表</summary><div class="eyebrow">ANALYSIS IN PRACTICE</div><h2>${i === 1 ? '我怎样理解一家科技企业的生意' : '从一份看起来完整的方案里，找到值得继续问的问题'}</h2><p class="evidence-caption">${i === 1 ? '基于原始研究材料整理的分析链路' : '根据一个匿名产业落地方案整理的核查框架'} · 不含内部经营数字</p>${content[i - 1]}</details>`;
}

function caseBrief(i) {
  const briefs = [
    ['交付了什么', '数据审计、风格归因、风险模型与成本比较、复现材料。', '关键判断', '风格解释会随控制变量改变；小幅预测改善尚不足以支持部署。'],
    ['交付了什么', '10+ 硬科技成长项目初步分析、竞争比较与尽调辅助材料。', '研究关注什么', '技术参数是否能经客户验证转化为收入与商业竞争力。'],
    ['交付了什么', '产业项目可行性分析与书面风险意见。', '判断依据是什么', '用可比企业、实际经营和主体能力检查规划假设；采纳情况待反馈。']
  ];
  const b = briefs[i];
  return `<div class="case-brief"><div><small>${t(b[0], 'DELIVERABLES')}</small><p>${t(b[1], ['Research panels, notebooks, reports and charts.', '10+ preliminary project analyses, peer comparisons and DD memos.', 'Feasibility analysis and risk opinions.'][i])}</p></div><div><small>${t(b[2], 'INTERPRETATION & STATUS')}</small><p>${t(b[3], ['Style explanations depend on controls; small predictive improvements do not establish deployment readiness.', 'How technical claims translate into customer validation and revenue.', 'Check assumptions against comparable companies and operating capabilities. Adoption is unconfirmed.'][i])}</p></div></div>`;
}

function detail(i) {
  if (i === 0 && lang === 'zh') return financeCase();
  const parts = lang === 'zh' ? caseContent[i] : english[i];
  return `<a class="back" href="#projects">← ${t('返回精选项目', 'Selected work')}</a><div class="case-hero"><div class="eyebrow">CASE STUDY / 0${i + 1}</div><h1>${titles[i][lang === 'zh' ? 0 : 1].replace('\n', lang === 'zh' ? '' : ' ')}</h1><p class="intro">${desc[i][lang === 'zh' ? 0 : 1]}</p></div><div class="case-facts"><div><small>${t('本人角色', 'ROLE')}</small><strong>${i === 0 ? t('原研究独立完成 · 后续AI辅助完善', 'Independent original study · AI-assisted follow-up') : t('主要撰写研究材料', 'Primary research author')}</strong></div><div><small>${t('研究方法', 'METHODS')}</small><strong>${i === 0 ? 'Python / pandas' : t('行业比较 / 财务穿透分析', 'Industry / financial analysis')}</strong></div><div><small>${t('核心产出', 'OUTPUTS')}</small><strong>${t(i === 0 ? '研究代码 · 数据面板 · 报告' : '10+ 项目分析 · 竞品对比 · 风险意见', i === 0 ? 'Notebooks · Data panels · Reports' : '10+ Analyses · Peer DD · Risk opinions')}</strong></div></div><div class="case-layout"><aside class="case-sidebar">${parts.map((p, j) => `<a href="#part-${j}" data-section="part-${j}">${String(j + 1).padStart(2, '0')} / ${p[0]}</a>`).join('')}<a href="#resume">${t('在线简历', 'Résumé')} ↗</a></aside><article class="case-body"><div class="method-strip">${(i === 0 ? [t('整合数据', 'Integrate'), t('构建变量', 'Construct'), t('检验关系', 'Examine'), t('复核边界', 'Validate')] : [t('提出问题', 'Question'), t('比较资料', 'Compare'), t('检查假设', 'Examine'), t('形成判断', 'Assess')]).map((v, j) => `<div><small>0${j + 1}</small>${v}</div>`).join('')}</div>${caseBrief(i)}${industrialEvidence(i)}${parts.map((p, j) => `<section id="part-${j}" class="${/边界|limitations|limits/.test(p[0]) ? 'boundary' : ''}"><h2>${p[0]}</h2>${p[1].split('\n\n').map((v) => `<p>${v}</p>`).join('')}</section>`).join('')}<a class="secondary" href="#case-${((i + 1) % 3) + 1}">${t('下一个研究案例', 'Next case study')} →</a></article></div>`;
}

function resume() {
  return `<a class="back" href="#home">← ${t('返回首页', 'Home')}</a>
  <div class="printbar">
    <span class="resume-note">${t('提供两版针对性单页 PDF，按招聘岗位直接下载', 'Two tailored single-page PDFs ready for direct download')}</span>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <a class="primary" href="downloads/Donglin_Li_Finance_Research_Resume.pdf" target="_blank" rel="noopener">${t('下载金融投研版 PDF ↓', 'Finance Research PDF ↓')}</a>
      <a class="secondary" href="downloads/Donglin_Li_AI_FinTech_Product_Resume.pdf" target="_blank" rel="noopener">${t('下载 AI/金融产品版 PDF ↓', 'AI & FinTech PM PDF ↓')}</a>
    </div>
  </div>
  <article class="resume">
    <div class="eyebrow">RÉSUMÉ · AVAILABLE DEC 20 (5 DAYS/WK, 5 MONTHS)</div>
    <h1>${t('李东霖｜金融投研与 AI 产品简历', 'Donglin Li | Finance Research &amp; AI Product Résumé')}</h1>
    <p class="resume-contact">19924250672@163.com · ${t('现居深圳 · 12月20日可到岗（5天/周，5个月）', 'Shenzhen · Available Dec 20 (5d/wk, 5m)')} · IELTS 7.0</p>
    <h2>${t('教育背景', 'Education')}</h2>
    <p>${t('香港中文大学（深圳）｜商业分析硕士｜2026.09—2028.06（预计）', 'CUHK-Shenzhen | M.S. in Business Analytics | Sep 2026–Jun 2028 (Expected)')}</p>
    <p>${t('华南师范大学｜金融学本科｜2022.09—2026.06', 'South China Normal University | B.A. in Finance | Sep 2022–Jun 2026')}</p>
    <h2>${t('核心实习经历', 'Core Internships')}</h2>
    <h3>${t('番禺产业投资有限公司｜投资研究实习生', 'Panyu Industrial Investment | Investment Research Intern')}</h3>
    <small>2025.11 — 2026.03</small>
    <ul>
      <li>${t('硬科技行研与立项支持：跟踪 AI 芯片、半导体设备、商业航天与新能源等 10+ 成长项目，主要撰写 10+ 份行研、竞品对比、初研及尽调辅助报告与实控人访谈纪要。', 'Tracked 10+ hard-tech projects (AI chips, semiconductor equipment, aerospace); authored 10+ research, peer comparison, and DD memos with founder interview notes.')}</li>
      <li>${t('收入与毛利穿透核查：按“客户验证→产线验收→确认收入→回款”顺序核验企业收入质量，对比样机与量产阶段毛利变化，交叉验证财务与商业叙事。', 'Verified revenue quality from customer validation and line acceptance through cash collection, comparing prototype vs. mass-production margins.')}</li>
      <li>${t('投前可行性核查：对标同行成熟企业规模，核验产业落地方案的规划产值、投资强度、用地配置及实施主体履约能力，并形成书面风险意见。', 'Benchmarked project revenue, capex intensity, and entity capabilities against mature peers to produce written risk opinions.')}</li>
    </ul>
    <h3>${t('广发证券广州分公司｜量化投研实习生', 'GF Securities, Guangzhou Branch | Quantitative Research Intern')}</h3>
    <small>2025.07 — 2025.10</small>
    <ul>
      <li>${t('多因子回测与归因：参与 A 股多因子模型（小盘、股息等风格）搭建、回测与归因，分析不同市场风格切换下的超额来源。', 'Built and backtested A-share multi-factor models (size, dividend) to attribute alpha across market regimes.')}</li>
      <li>${t('FOF 与宏观策略报告：独立撰写机构 FOF 及 5 只单一资管计划周度运行报告（累计 30+ 份）与宏观月报，结合投资时钟研判周期与配置观点。', 'Independently authored 30+ weekly reports covering institutional FOF & 5 managed accounts alongside macro monthlies.')}</li>
    </ul>
    <h3>${t('广州泡芙传媒有限公司｜TikTok 运营实习生', 'Guangzhou Paofu Media | TikTok Operations Intern')}</h3>
    <small>2026.07 — 2026.08</small>
    <ul>
      <li>${t('AI 工作流与货品诊断：Python/DuckDB 清洗 7,364 商品与 19,265 视频，识别 671 偶发爆款（47.6% GMV）与 79 稳定出单品（14.3%）；用 AI 辅助视频生产并封装自动化清洗与周度复盘脚本。', 'Processed 7,364 SKUs & 19,265 videos via Python/DuckDB, separating 671 hit-driven SKUs (47.6% GMV) from 79 stable SKUs (14.3%), and automated weekly diagnostics.')}</li>
    </ul>
    <h2>${t('核心项目', 'Selected Projects')}</h2>
    <h3>${t('明镜台 · MirrorDesk（A 股投研与 AI 复盘工作台）｜独立产品与开发｜2026.11', 'MirrorDesk (A-Share Research & AI Workbench) | Independent Build | Nov 2026')}</h3>
    <ul>
      <li>${t('按“先看环境与资金，再看产业与个股”的投资方法，用 FastAPI/TypeScript/React 结合 AI 独立搭出日常复盘工作台：整合宽基 ETF 申赎、机构席位、六大类期货板块联动与 20 个硬科技产业看板；接入 AI 辅助批量读研报、拆解政策原文、做重点个股多空推演并持续学习新行业与技术指标理论。', 'Built a personal FastAPI/TS/React + AI workbench around my investing framework—combining ETF flows, institutional seats, 6 commodity futures links, and 20 industry boards with AI-assisted report synthesis, policy reading, bull/bear debates, and continuous sector learning.')}</li>
    </ul>
    <h3>${t('A 股指数增强超额收益归因与风险监测研究｜独立研究｜2025.08—2026.11', 'A-Share Index Enhancement Attribution & Risk Study | Independent | 2025–2026')}</h3>
    <ul>
      <li>${t('整合 15 组数据、18 项环境变量，逐笔核验 1,118 笔超额（分红致虚高 2.3–4.8 bp）；1,087 区间控制规模留一复验将沪深300微盘系数由 0.0459 证伪至 −0.0126；通过 Brier/校准曲线与 126 项复核校验评估预警可用性。', 'Reconciled 1,118 excess returns (2.3–4.8 bp dividend gap), falsified spurious CSI 300 microcap exposure (0.0459 → −0.0126), and passed 126 monitoring audit checks.')}</li>
    </ul>
    <h2>${t('专业技能与工具', 'Skills &amp; Tools')}</h2>
    <p style="font-size:13px;line-height:1.9">${t('AI 与数据工具：DeepSeek / Claude / Cursor / Codex 及本地 LLM 工作流 · Python (pandas/NumPy) · SQL (DuckDB) · FastAPI / TypeScript / React<br>金融与投研：Wind / Choice · 多因子回测归因 · FOF/资管周报 · 财报穿透与硬科技项目初研 · IELTS 7.0', 'AI & Data: DeepSeek / Claude / Cursor / Codex / Local LLM · Python (pandas/NumPy) · SQL (DuckDB) · FastAPI / TS / React<br>Finance: Wind / Choice · Factor Attribution · FOF Reporting · Hard-Tech & Financial DD · IELTS 7.0')}</p>
  </article>`;
}

function bindCopyButtons() {
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.onclick = async () => {
      const email = btn.dataset.email || '19924250672@163.com';
      try {
        await navigator.clipboard.writeText(email);
        const orig = btn.textContent;
        btn.textContent = lang === 'zh' ? '✓ 已复制邮箱' : '✓ Copied';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        location.href = 'mailto:' + email;
      }
    };
  });
}

function bindTrackFilter() {
  document.querySelectorAll('.v23-tab').forEach((btn) => {
    btn.onclick = () => {
      activeTrack = btn.dataset.filter || 'all';
      localStorage.setItem('portfolio-track', activeTrack);
      document.querySelectorAll('.v23-tab').forEach((b) => b.classList.toggle('active', b === btn));
      const grid = document.getElementById('v23-project-grid');
      if (grid) grid.innerHTML = trackProjects(activeTrack);
    };
  });
}

function render() {
  const hash = location.hash;
  const m = hash.match(/^#case-([123])$/);
  const isMirror = hash === '#case-5' || hash === '#case-5-internet';
  const isRouteBuddy = hash === '#case-6';
  const isFixedIncome = hash === '#case-7';
  const isGiftRight = hash === '#case-8';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-zh]').forEach((el) => { el.textContent = el.dataset[lang]; });
  document.getElementById('lang').innerHTML = lang === 'zh' ? 'EN <span>↗</span>' : '中文 <span>↗</span>';
  document.getElementById('app').innerHTML = isGiftRight ? giftrightCase() : isFixedIncome ? fixedIncomeCase() : isRouteBuddy ? routebuddyCase() : isMirror ? mirrorCase() : m ? detail(+m[1] - 1) : hash === '#resume' ? resume() : home();
  document.title = (isGiftRight ? t('GiftRight · 智能送礼决策系统', 'GiftRight · AI Gift Decision System') : isFixedIncome ? t('固收+ 利率曲线与 BL 资产配置实证', 'Fixed-Income-Plus Yield Curve & BL Study') : isRouteBuddy ? t('RouteBuddy · 本地生活 AI 决策引擎', 'RouteBuddy · Local-Life AI Decision Engine') : isMirror ? t('明镜台 · MirrorDesk 机构投研与 AI 工作台', 'MirrorDesk · FinTech & AI Workbench') : m ? titles[+m[1] - 1][lang === 'zh' ? 0 : 1].replace('\n', lang === 'zh' ? '' : ' ') : t('李东霖 · 金融投研与 AI 产品作品集', 'Donglin Li · Finance & AI Portfolio')) + ' · Portfolio';
  document.querySelectorAll('[data-section]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); document.getElementById(a.dataset.section)?.scrollIntoView(); }; });
  document.querySelectorAll('[data-fin-section]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); document.getElementById(a.dataset.finSection)?.scrollIntoView(); }; });
  bindFinance();
  bindFixedIncome();
  bindMirror();
  bindRouteBuddy();
  bindGiftRight();
  bindCopyButtons();
  bindTrackFilter();
  if (window.__dlTrack) window.__dlTrack('pageview');
  if (!/^#part-/.test(hash)) {
    requestAnimationFrame(() => {
      if (hash === '#reports' || hash === '#projects' || hash === '#background' || hash === '#about') document.querySelector(hash)?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }
}

document.getElementById('lang').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('portfolio-language', lang);
  render();
};
window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#part-')) render();
});
render();
