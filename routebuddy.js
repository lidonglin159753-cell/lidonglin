const rbScreens = [
  {
    tabZh: '01 偏好引导与决策入口',
    tabEn: '01 Preference & Entry UI',
    url: 'routebuddy/home.png',
    titleZh: 'RouteBuddy · 消费决策入口与结构化约束输入',
    titleEn: 'RouteBuddy · Consumer Decision Entry & Structured Constraint Capture',
    capZh: '实机界面：将非结构化出行决策收敛为片区（香港中环/苏豪、上环、尖沙咀及深圳核心片区）、1–3 项兴趣标签、1–3 小时时间预算与自由文本补充偏好，降低用户 Prompt 门槛并直接产出可执行约束。',
    capEn: 'Live UI: converts open-ended trip discovery into structured constraints—neighborhood, 1–3 interest tags, 1–3h time budgets, and optional free-text notes—eliminating prompt friction.'
  },
  {
    tabZh: '02 多方案对比与来源透出',
    tabEn: '02 Multi-Option Comparison',
    url: 'routebuddy/results.png',
    titleZh: 'RouteBuddy · 三方案并排决策卡与 AI / 规则显式来源标注',
    titleEn: 'RouteBuddy · 3-Option Comparison & Explicit AI/Rule Attribution',
    capZh: '实机界面：输出最多 3 条可比较候选路线，并列展示路线示意、总耗时、站间步距与亮点摘要；顶部显式披露“AI 生成 / 规则组合”状态，在模型不可用时确定性回退并支持用户点击“更想走这条”写入偏好反馈。',
    capEn: 'Live UI: presents up to 3 comparable walks with duration, inter-stop walking time, and explicit AI-vs-rule attribution banners, supporting deterministic fallback and D1 implicit preference feedback.'
  },
  {
    tabZh: '03 逐站核算与口径披露',
    tabEn: '03 Stop Verification & Caveats',
    url: 'routebuddy/detail.png',
    titleZh: 'RouteBuddy · 逐站时间分配、步行核算与地图联动',
    titleEn: 'RouteBuddy · Stop-by-Stop Timeline, Road Verification & Map Links',
    capZh: '实机界面：展示各站点停留分配、站间步行耗时、地址与地图跳转入口；后端支持高德 Web 服务真实步行路网重算与内嵌地图（服务端一级代理保护密钥），降级时明确标注坐标估算口径。',
    capEn: 'Live UI: stop-level stay allocation, walking-time estimates, addresses, and map integration—backed by AMap road verification with server-side secret proxying and explicit degradation notices.'
  }
];

const rbDataRows = [
  {
    source: 'OpenStreetMap (OSM)',
    count: '5,238',
    roleZh: '香港与深圳基础步行地理坐标、街区 POI 与开放时间骨架',
    roleEn: 'Core walking coordinates, neighborhood POIs, and base opening-hours coverage across HK & SZ'
  },
  {
    source: '高德开放平台 (AMap)',
    count: '507',
    roleZh: '补齐深圳核心漫游片区（华侨城、南头古城、蛇口、深圳湾、福田等）及评分/均价字段',
    roleEn: 'Supplements Shenzhen walk zones (OCT, Nantou, Shekou, Shenzhen Bay, Futian) with ratings & cost'
  },
  {
    source: '香港康文署官方开放数据 (HK_LCSD)',
    count: '110',
    roleZh: '官方公园、海滨长廊与公共休憩场地记录，避免把普通街道误判为公园',
    roleEn: 'Official public parks and waterfront promenades preventing street-as-park misclassification'
  },
  {
    source: '多源交叉融合 (OSM + AMap + Wikipedia)',
    count: '128',
    roleZh: '基于 ID 与 Haversine 地理距离去重合并，补充景点描述、维基条目与一句话亮点',
    roleEn: 'ID- and Haversine-deduplicated records enriched with Wikipedia descriptions and one-line hooks'
  }
];

function rbGalleryHtml(isZh) {
  const first = rbScreens[0];
  return `<div class="mirror-gallery">
    <div class="mg-bar">
      <div class="mg-tabs" role="tablist" aria-label="${isZh ? 'RouteBuddy 界面切换' : 'RouteBuddy UI screenshots'}">
        ${rbScreens.map((s, idx) => `<button type="button" class="mg-tab" role="tab" data-rb-screen-idx="${idx}" aria-selected="${idx === 0 ? 'true' : 'false'}">${isZh ? s.tabZh : s.tabEn}</button>`).join('')}
      </div>
      <a class="mg-raw" id="rb-screen-raw" href="${first.url}" target="_blank" rel="noopener">${isZh ? '查看高清原图 ↗' : 'Full resolution ↗'}</a>
    </div>
    <figure class="mirror-shot" style="margin-top:0">
      <div class="mirror-shot-bar">
        <span class="ms-dots"><i></i><i></i><i></i></span>
        <span class="ms-title" id="rb-screen-title">${isZh ? first.titleZh : first.titleEn}</span>
        <span class="ms-badge">${isZh ? 'LIVE EDGE APP' : 'AI PRODUCT'}</span>
      </div>
      <img id="rb-screen-img" src="${first.url}" alt="${isZh ? first.titleZh : first.titleEn}" loading="lazy">
      <figcaption id="rb-screen-cap">${isZh ? first.capZh : first.capEn}</figcaption>
    </figure>
  </div>`;
}

function routebuddyCard() {
  return `<a class="project rb-card" href="#case-6"><div class="project-visual rb-card-visual"><div class="visual-top"><span>AI CONSUMER PRODUCT · EDGE FULL-STACK</span><span>06</span></div><div class="rb-card-preview"><img src="routebuddy/home.png" alt="${t('RouteBuddy 实机界面预览','RouteBuddy live interface')}" loading="lazy"><div class="rb-card-badges"><span>5,983 POIs</span><span>114 Tests</span><span>Live · CN</span></div></div><div class="visual-note">DATA PIPELINE → CONSTRAINT PLANNER → LLM RERANK</div></div><div class="project-body"><div class="project-meta">06 / ${t('本地生活 AI 产品 · 多源空间数据与边缘全栈','LOCAL-LIFE AI PRODUCT · SPATIAL DATA & EDGE STACK')}</div><h3>${t('RouteBuddy：<br>港深本地生活消费决策 AI 引擎','RouteBuddy:<br>HK–SZ City Walk AI Decision Engine')}</h3><p>${t('针对纯 LLM 行程推荐易产生地点幻觉与路线绕路的问题，构建 5,983 条港深多源 POI 数据库（OSM/高德/康文署/维基），以约束规划器 + DeepSeek 意图重排 + D1 个人反馈学习打造端到端 AI 产品，支持高德步距核算、显式降级与国内直连访问。','Solves LLM venue hallucination and zig-zagging itineraries via a 5,983-POI HK/SZ catalog, constraint-first planner, DeepSeek intent reranking, D1 preference learning, AMap road proxy, and a live domestic-accessible edge deployment.')}</p><div class="tags"><span>${t('5,983 多源 POI','5,983 Multi-Source POIs')}</span><span>${t('防幻觉约束 + AI 重排','Grounded AI Rerank')}</span><span>Workers · D1 · ESA</span></div><div class="project-link">${t('阅读产品架构与在线体验','Read product architecture & live demo')}<span>↗</span></div></div></a>`;
}

function routebuddyCase() {
  const isZh = lang === 'zh';
  return `<a class="back" href="#internet-projects">← ${isZh ? '返回互联网与 AI 产品' : 'Back to Internet & AI work'}</a>
  <article class="finance-story mirror-story rb-story">
    <div class="story-hero">
      <div class="eyebrow">INTERNET AI PRODUCT &amp; DATA ENGINEERING / 06 · LIVE EDGE APPLICATION</div>
      <h1>${isZh ? 'RouteBuddy：<br>港深本地生活消费决策 AI 引擎与多源空间数据工程' : 'RouteBuddy:<br>HK–SZ Local-Life AI Decision Engine &amp; Spatial Data Pipeline'}</h1>
      <p class="story-lead">${isZh
        ? '在本地生活与城市漫游决策场景中，通用大模型直接生成行程普遍存在“虚构门店、空间折返、品类口径混杂与外部接口不可控”四大生产级痛点。RouteBuddy 采用“多源空间数据底表 + 确定性约束规划器 + 受控 LLM 语义重排 + 在线反馈闭环”四层架构，融合 5,983 条港深坐标化 POI 写入 Cloudflare D1，并打通高德步行路网代理与三云免备案边缘链路，实现国内直连 HTTPS 访问。'
        : 'In local-life discovery, pure-LLM itinerary generators frequently hallucinate venues, create zig-zagging routes, and break under external API limits. RouteBuddy combines a 5,983-record HK & Shenzhen spatial catalog in Cloudflare D1, a constraint-first planner, DeepSeek intent reranking, D1 online preference learning, and an AMap-proxied domestic edge deployment.'}</p>
      <div class="rb-actions">
        <a class="primary" href="https://routebuddy.lidonglin.com.cn/" target="_blank" rel="noopener">${isZh ? '打开在线站点（routebuddy.lidonglin.com.cn）' : 'Open Live App (routebuddy.lidonglin.com.cn)'} ↗</a>
        <a class="secondary" href="#rb-data" data-rb-section="rb-data">${isZh ? '查看 v4 多源 POI 数据治理' : 'Inspect v4 Spatial Data Pipeline'} ↓</a>
      </div>
      <div class="story-meta">
        <span>${isZh ? '角色：核心研发（主导 v4 多源空间数据管道、Cloudflare D1/Workers 同步与国内边缘反代链路）' : 'Role: Core Builder (Led v4 spatial POI pipeline, Cloudflare Workers/D1 sync & domestic edge routing)'}</span>
        <span>${isZh ? '技术栈：Next.js 16 · React 19 · TypeScript · vinext · Cloudflare Workers & D1 · AMap' : 'Stack: Next.js 16 · React 19 · TypeScript · vinext · Cloudflare Workers & D1 · AMap'}</span>
        <span>${isZh ? '质量保障：12 套件 114 项 Vitest 自动化测试（含 Miniflare D1 模拟）+ tsc 通过' : 'Quality: 12 suites / 114 Vitest tests (Miniflare D1) + TypeScript typecheck passing'}</span>
      </div>
    </div>

    <div class="story-toc">
      <a href="#rb-ui" data-rb-section="rb-ui">01 / ${isZh ? '产品交互与决策闭环' : 'Product Flow & UI'}</a>
      <a href="#rb-data" data-rb-section="rb-data">02 / ${isZh ? 'v4 多源空间数据工程' : 'v4 Spatial Pipeline'}</a>
      <a href="#rb-arch" data-rb-section="rb-arch">03 / ${isZh ? '防幻觉架构与边缘部署' : 'AI & Edge Architecture'}</a>
      <a href="#rb-limits" data-rb-section="rb-limits">04 / ${isZh ? '工程核验与边界说明' : 'Verification & Scope'}</a>
    </div>

    <section class="story-section" id="rb-ui">
      <div class="chapter">01 / PRODUCT DESIGN &amp; DECISION LOOP</div>
      <h2>${isZh ? '用结构化约束替代开放式聊天框，实现可控的多方案推荐' : 'Replacing open chat boxes with structured constraints &amp; comparable choices'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '与常见的“对话框套壳”不同，RouteBuddy 将消费决策拆解为「约束输入 → 3 方案并排对比 → 逐站核验与反馈」三步漏斗：用户以零 Prompt 门槛输入片区、兴趣、时间预算与自由文本补充条件（含否定意图如“不要连锁”），在 3 条时间可控方案之间横向对比并触发隐式偏好更新。'
          : 'Instead of a generic chatbot wrapper, RouteBuddy structures discovery into a 3-step funnel—structured constraints (including free-text negations like “no chains”), 3-way comparable cards, and stop-level verification with D1 preference feedback.'}</p>
      </div>

      ${rbGalleryHtml(isZh)}

      <div class="mirror-feature-grid">
        <div class="mirror-feature-card">
          <div class="mf-head"><span>01 · ${isZh ? '约束优先召回层' : 'Constraint-First Retrieval'}</span><b>${isZh ? '零幻觉与步距硬边界' : 'Zero Hallucination Bounds'}</b></div>
          <p>${isZh
            ? '候选站点全部来自带 WGS-84 坐标的 D1 地点库，规划器先强制执行站间步行上限、总预算时长、正餐/公园分离与连锁排除约束，再交由大模型重排，从源头杜绝虚构门店与超长绕路。'
            : 'Every stop originates from coordinate-backed D1 records. Hard walking limits, time budgets, meal/park separation, and non-chain rules run before LLM reranking—eliminating fabricated venues.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>02 · ${isZh ? '自由文本意图 + MBTI 档案' : 'Note Intent & MBTI'}</span><b>${isZh ? '规则抽取 + DeepSeek 语义重排' : 'Intent Signals + LLM Rerank'}</b></div>
          <p>${isZh
            ? '对用户备注做意图与否定词解析并提权匹配门店，连同候选元数据与可选 MBTI 偏好档案输入 DeepSeek 生成排序与中文推荐理由，兼顾精准召回与自然语言解释力。'
            : 'Extracts explicit venue keywords and negations from free-text notes, combining structured POI metadata and optional MBTI profiles for DeepSeek ranking and concise rationales.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>03 · ${isZh ? 'D1 在线反馈学习闭环' : 'Online D1 Feedback Loop'}</span><b>${isZh ? '匿名隔离持久化与一键重置' : 'Isolated Weights & Reset'}</b></div>
          <p>${isZh
            ? '基于同浏览器身份在 Cloudflare D1 记录推荐快照与用户“更想走这条”选择，在线更新轻量个性化权重并影响后续排序，同时支持随时一键重置偏好状态。'
            : 'Persists recommendation snapshots and user selections in Cloudflare D1 per browser identity, updating lightweight preference weights across sessions with one-click reset.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>04 · ${isZh ? '高德路网核算与安全代理' : 'AMap Road Verification'}</span><b>${isZh ? '真实步距校验 + 显式降级' : 'Road Check + Explicit Fallback'}</b></div>
          <p>${isZh
            ? '接入高德 Web 服务步行路径核算、预算重校验与内嵌交互地图；前端 JS 安全密钥通过 Worker 一级代理路径 /_AMapService 隔离，高德不可用时显式降级为直线坐标估算并提示。'
            : 'Verifies walking legs via AMap Web Services and embeds interactive maps with server-side secret proxying (/_AMapService), explicitly degrading to coordinate estimates if upstream fails.'}</p>
        </div>
      </div>
    </section>

    <section class="story-section" id="rb-data">
      <div class="chapter">02 / MULTI-SOURCE SPATIAL DATA PIPELINE (V4)</div>
      <h2>${isZh ? '四源异构地理数据清洗：构建 5,983 条港深高密度 POI 底表' : 'Reconciling four spatial feeds into 5,983 clean HK &amp; SZ POIs'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '公开地图数据存在严重的品类混杂与属性缺失（如茶餐厅归入咖啡馆、普通道路混入公园、户外点位误标雨天友好）。v4 空间数据管道（build_routebuddy_v4.py + import-v4-pois.py）统一融合四类数据源，按 ID 与地理距离去重、落地规则拆类并保留溯源字段（sourceCategory / classificationNote），分 4 个 SQL 分片写入远程 Cloudflare D1：'
          : 'Open geospatial feeds suffer from noisy taxonomy and missing attributes. The v4 pipeline reconciles four sources via ID/geo deduplication, deterministic reclassification with preserved audit columns (sourceCategory / classificationNote), and chunked D1 ingestion:'}</p>
      </div>

      <div class="story-metrics-4">
        <div><small>${isZh ? 'v4 统一坐标 POI' : 'v4 Unified POIs'}</small><strong>5,983</strong><span>${isZh ? '香港 4,797 · 深圳 1,186' : 'HK 4,797 · SZ 1,186'}</span></div>
        <div><small>${isZh ? '营业时间与评分补齐' : 'Enriched Attributes'}</small><strong>1,619</strong><span>${isZh ? '营业时间 · 506 评分 · 536 图片' : 'Hours · 506 ratings · 536 imgs'}</span></div>
        <div><small>${isZh ? '亮点与误标修正' : 'Hooks & Fixes'}</small><strong>500 / 71</strong><span>${isZh ? '一句话亮点 · 修正户外雨天误标' : 'Hooks · Outdoor rain-flag fixes'}</span></div>
        <div><small>${isZh ? 'D1 迁移与分片' : 'D1 Schema & Chunks'}</small><strong>6 + 4</strong><span>${isZh ? '6 份迁移脚本 · 4 个 v4 导入分片' : '6 migrations · 4 v4 SQL chunks'}</span></div>
      </div>

      <div class="story-table">
        <table>
          <thead>
            <tr>
              <th style="width:28%">${isZh ? '数据来源' : 'Data Source'}</th>
              <th style="width:14%">${isZh ? '记录数' : 'Records'}</th>
              <th style="width:58%">${isZh ? '在 v4 管线中的作用与治理说明' : 'Role & Governance in v4 Pipeline'}</th>
            </tr>
          </thead>
          <tbody>
            ${rbDataRows.map(r => `<tr><td><strong>${r.source}</strong></td><td style="font-family:var(--font-mono)">${r.count}</td><td>${isZh ? r.roleZh : r.roleEn}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="story-section" id="rb-arch">
      <div class="chapter">03 / PRODUCTION RELIABILITY &amp; EDGE ARCHITECTURE</div>
      <h2>${isZh ? '面向公网高可用的三项工程设计：降级透明、额度防刷与三云直连' : 'Three production design decisions: transparent fallback, quota protection &amp; edge routing'}</h2>
      <div class="story-evolution">
        <div>
          <b>01 · ${isZh ? '模型异常显式回退，拒绝黑盒伪装' : 'Transparent Deterministic Fallback'}</b>
          <span>${isZh
            ? '当 DeepSeek 超时、额度受限或输出 schema 校验失败时，后端毫秒级回退至确定性规则组合，并在响应体与页面顶部如实标注“AI 生成 X 条，规则组合 Y 条”，保障线上 SLA 与口径诚实。'
            : 'On DeepSeek timeout or schema failure, the worker falls back seamlessly to the rule planner while displaying the exact AI-vs-rule split in the UI—protecting both uptime and transparency.'}</span>
        </div>
        <div>
          <b>02 · ${isZh ? 'Secrets 隔离 + 分级限流与口令门禁' : 'Secret Isolation + Tiered Rate Limiting'}</b>
          <span>${isZh
            ? 'DeepSeek 与高德密钥全部托管于 Cloudflare Secrets；公网接口配置分级 IP 限流（推荐接口 10 次/60s、地图接口 60 次/60s）与访问口令校验（X-Demo-Access-Code），防刷保护 API 额度。'
            : 'All model and map secrets stay in Cloudflare Secrets, protected by tiered Worker rate limits (10 req/60s recommend, 60 req/60s maps) and demo access-code gating.'}</span>
        </div>
        <div>
          <b>03 · ${isZh ? '三云协同实现国内直连 HTTPS' : 'Three-Cloud Domestic HTTPS Architecture'}</b>
          <span>${isZh
            ? '保持 Cloudflare Workers + D1 动态后端零改写，前端经腾讯云 DNSPod 解析至阿里云 ESA（海外边缘节点免 ICP 备案 + Let’s Encrypt 证书），并在边缘规则层改写回源 Host 与 POST 请求的 Origin/Referer 头解决跨站校验。'
            : 'Keeps Cloudflare Workers + D1 untouched while serving routebuddy.lidonglin.com.cn via Tencent DNSPod and Alibaba Cloud ESA (non-Mainland edge nodes + Let’s Encrypt TLS) with edge header rewriting.'}</span>
        </div>
      </div>
    </section>

    <section class="story-section" id="rb-limits">
      <div class="chapter">04 / VERIFICATION &amp; SCOPE</div>
      <div class="story-conclusion">
        <h3>${isZh ? '工程核验与项目边界' : 'Verification &amp; Scope Notes'}</h3>
        <p>${isZh
          ? 'RouteBuddy 为港中深商业分析硕士期间团队合作落地的全栈 AI 产品项目，12 个测试套件共 114 项 Vitest 测试（含 Miniflare 本地 D1 模拟、高德回退、偏好学习与自由文本意图）及 TypeScript 类型检查全部通过；不宣称商业化留存或转化指标，在线演示站点（https://routebuddy.lidonglin.com.cn/）实时推荐接口出于 API 额度保护启用了访问口令。'
          : 'Built as a collaborative full-stack AI product at CUHK-Shenzhen with 12 test suites / 114 Vitest tests (Miniflare D1, AMap fallback, preference learning, note intent) and tsc passing. No commercial retention metrics are claimed; live recommendation calls at routebuddy.lidonglin.com.cn are gated by an access code to protect API quota.'}</p>
      </div>

      <p style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">
        <a class="primary" href="https://routebuddy.lidonglin.com.cn/" target="_blank" rel="noopener">${isZh ? '访问 RouteBuddy 在线站点' : 'Visit Live RouteBuddy'} ↗</a>
        <a class="secondary" href="ecommerce/case.html">${isZh ? '查看跨境电商货品诊断与基准分析' : 'View E-Commerce Benchmarking Case'} →</a>
      </p>
    </section>
  </article>`;
}

function bindRouteBuddy() {
  document.querySelectorAll('[data-rb-section]').forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      document.getElementById(a.dataset.rbSection)?.scrollIntoView();
    };
  });
  const tabs = document.querySelectorAll('[data-rb-screen-idx]');
  const imgEl = document.getElementById('rb-screen-img');
  const titleEl = document.getElementById('rb-screen-title');
  const capEl = document.getElementById('rb-screen-cap');
  const rawEl = document.getElementById('rb-screen-raw');
  if (!tabs.length || !imgEl) return;
  tabs.forEach(tab => {
    tab.onclick = () => {
      const s = rbScreens[+tab.dataset.rbScreenIdx];
      if (!s) return;
      const isZh = lang === 'zh';
      tabs.forEach(t => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
      imgEl.src = s.url;
      imgEl.alt = isZh ? s.titleZh : s.titleEn;
      if (titleEl) titleEl.textContent = isZh ? s.titleZh : s.titleEn;
      if (capEl) capEl.textContent = isZh ? s.capZh : s.capEn;
      if (rawEl) rawEl.href = s.url;
    };
  });
}
