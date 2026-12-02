const mirrorScreens = [
  {
    tabZh: '01 全市场趋势与流动性筛选',
    tabEn: '01 Market Trend & Liquidity Screener',
    url: 'mirror/trend.png',
    titleZh: '明镜台 · 全市场 5,218 只标的 MA10 趋势与流动性容量筛选',
    titleEn: 'MirrorDesk · 5,218-Stock Trend Persistence & Liquidity Screener',
    capZh: '实机界面：基于本机全市场日线数据，按 MA10 持续天数、均线斜率、20 日动量、乖离率与 5 日均额（流动性容量门槛）分层筛选趋势标的，同步输出全市场收盘 ≥ MA10 广度（2,801 / 5,218），右上角集成受控本地 AI Agent 入口。',
    capEn: 'Live workbench UI: screens 5,218 A-share equities on local daily bars across MA10 persistence, slope, 20-day momentum, deviation, and 5-day average turnover thresholds, alongside market-wide ≥MA10 breadth (2,801 / 5,218) and the local AI Agent trigger.'
  },
  {
    tabZh: '02 机构席位与龙虎榜资金流',
    tabEn: '02 Institutional Seat Flows (LHB)',
    url: 'mirror/lhb.png',
    titleZh: '明镜台 · 沪深京近 50 日龙虎榜与机构席位净买跟踪',
    titleEn: 'MirrorDesk · 50-Day SH/SZ/BJ Institutional Seat Net-Buy Monitor',
    capZh: '实机界面：汇总近 50 个交易日沪深京龙虎榜与机构席位明细，自动统计当日上榜家数（74 只）、机构介入个股（39 只）与机构合计净买额（+3.76 亿），支持剔除 ST、按机构净买排序及回查换手占比与上榜动因。',
    capEn: 'Live workbench UI: aggregates 50 trading days of SH/SZ/BJ exchange disclosures, tracking listed names (74), institution-participated equities (39), and net institutional buy flow (+376M RMB) with ST exclusion and turnover attribution.'
  },
  {
    tabZh: '03 横截面状态与完整性闸门',
    tabEn: '03 Cross-Section & Completeness Gate',
    url: 'mirror/highboard.png',
    titleZh: '明镜台 · 跨周期横截面监控与盘后数据采集完整性闸门',
    titleEn: 'MirrorDesk · Cross-Sectional Monitoring & Post-Close Completeness Gate',
    capZh: '实机界面：顶部显式展示盘后各基础表采集进度（36.4%）；在全量表齐备前整站锁定上一完整交易日，既防止缺失数据污染看板状态，也禁止将半成品数字喂给下游 AI 代理。',
    capEn: 'Live workbench UI: surfaces real-time post-close table ingestion progress (36.4%), locking the entire workbench on the last complete trading day until all feeds arrive so neither dashboards nor AI agents consume partial data.'
  }
];

function mirrorGalleryHtml(isZh) {
  const first = mirrorScreens[0];
  return `<div class="mirror-gallery">
    <div class="mg-bar">
      <div class="mg-tabs" role="tablist" aria-label="${isZh ? '明镜台界面切换' : 'MirrorDesk screenshots'}">
        ${mirrorScreens.map((s, idx) => `<button type="button" class="mg-tab" role="tab" data-screen-idx="${idx}" aria-selected="${idx === 0 ? 'true' : 'false'}">${isZh ? s.tabZh : s.tabEn}</button>`).join('')}
      </div>
      <a class="mg-raw" id="mirror-screen-raw" href="${first.url}" target="_blank" rel="noopener">${isZh ? '查看高清原图 ↗' : 'Full resolution ↗'}</a>
    </div>
    <figure class="mirror-shot" style="margin-top:0">
      <div class="mirror-shot-bar">
        <span class="ms-dots"><i></i><i></i><i></i></span>
        <span class="ms-title" id="mirror-screen-title">${isZh ? first.titleZh : first.titleEn}</span>
        <span class="ms-badge">${isZh ? 'LIVE WORKBENCH' : 'FINTECH × AI'}</span>
      </div>
      <img id="mirror-screen-img" src="${first.url}" alt="${isZh ? first.titleZh : first.titleEn}" loading="lazy">
      <figcaption id="mirror-screen-cap">${isZh ? first.capZh : first.capEn}</figcaption>
    </figure>
  </div>`;
}

function mirrorCase() {
  const isZh = lang === 'zh';
  return `<a class="back" href="#projects">← ${isZh ? '返回精选研究与系统' : 'Selected work'}</a>
  <article class="finance-story mirror-story">
    <div class="story-hero">
      <div class="eyebrow">FINTECH × AI WORKBENCH / 05 · BUY-SIDE RESEARCH INFRASTRUCTURE</div>
      <h1>${isZh ? '明镜台 · MirrorDesk：<br>A 股多维机构投研监测与受控 AI 分析工作台' : 'MirrorDesk:<br>Multi-Asset A-Share Research Monitor &amp; Governed AI Workbench'}</h1>
      <p class="story-lead">${isZh
        ? '在二级市场日常投研中，跨市场数据割裂与通用大模型的不可控性是两大核心瓶颈：宽基 ETF 申赎、大宗商品期货、全市场趋势广度与龙虎榜机构席位散落在不同终端；而直接把原始行情丢给 LLM 极易引发数值幻觉、口径错配与持仓隐私外泄。MirrorDesk 以“确定性量化计算先行 + 受控脱敏 AI 代理”为核心架构，将跨资产资金监测、数据完整性闸门、事前预期复盘与带数值校验（number_gate）的多空推演整合为一套可日常运行的本地投研工作台。'
        : 'Secondary-market research faces two structural gaps: cross-asset signals (broad-based ETF flows, commodities, market-wide breadth, and institutional seat flows) sit in siloed terminals, while feeding raw data into generic LLMs risks numerical hallucination and position-privacy leakage. MirrorDesk enforces a Deterministic-First + Governed AI architecture—unifying cross-asset monitoring, data completeness gates, pre-committed review cards, and number-verified AI bull/bear synthesis inside a single local workbench.'}</p>
      <div class="story-meta">
        <span>${isZh ? '架构范式：Deterministic-First 数据层 + 统一脱敏本地 AI 代理（127.0.0.1:8791）' : 'Architecture: Deterministic-First Data Layer + Unified Sanitized Local AI Proxy'}</span>
        <span>${isZh ? '技术栈：Python · FastAPI · TypeScript · React · Multi-Model LLM Routing' : 'Stack: Python · FastAPI · TypeScript · React · Multi-Model LLM Routing'}</span>
        <span>${isZh ? '风控边界：number_gate 数值校验 · 官方监管白名单 · PERSONAL_TRADES_TO_AI = false' : 'Guardrails: number_gate fidelity · Regulatory whitelist · PERSONAL_TRADES_TO_AI = false'}</span>
      </div>
    </div>

    <div class="story-toc">
      <a href="#m-arch" data-mirror-section="m-arch">01 / ${isZh ? '双层系统架构与设计取舍' : 'System Architecture'}</a>
      <a href="#m-modules" data-mirror-section="m-modules">02 / ${isZh ? '四大投研监测模块与实机界面' : 'Research Modules & UI'}</a>
      <a href="#m-ai" data-mirror-section="m-ai">03 / ${isZh ? 'AI 投研工作流与防幻觉护栏' : 'AI Workflow & Guardrails'}</a>
      <a href="#m-scope" data-mirror-section="m-scope">04 / ${isZh ? '工程取舍与适用边界' : 'Trade-offs & Scope'}</a>
    </div>

    <section class="story-section" id="m-arch">
      <div class="chapter">01 / SYSTEM ARCHITECTURE · WHY DETERMINISTIC-FIRST</div>
      <h2>${isZh ? '把“算得准”交给确定性代码，把“归纳与推演”交给受控 AI' : 'Deterministic code for numbers; governed AI strictly for synthesis & reasoning'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '金融 AI 产品最常见的反模式是让大模型直接承担数据计算或状态判断。MirrorDesk 在架构上做硬隔离：所有指标计算、资金归因与广度统计全部在确定性数据层完成，并经完整性闸门校验后才形成只读上下文快照；AI 代理仅被授权在已核验的快照之上执行结构化复盘、多空论点推演与官方政策原文解读。'
          : 'A common failure mode in financial AI products is letting LLMs compute metrics or infer market regimes from incomplete feeds. MirrorDesk enforces strict layer separation: all attribution, breadth, and flow metrics are calculated deterministically behind a completeness gate before reaching the AI proxy as read-only context.'}</p>
      </div>

      <div class="arch-stack">
        <div class="arch-layer">
          <div class="arch-tag">LAYER 01 · DATA INTEGRITY &amp; INGESTION</div>
          <div class="arch-main">
            <strong>${isZh ? '多源行情、资金与监管信源层' : 'Multi-Source Market, Flow & Regulatory Feeds'}</strong>
            <p>${isZh
              ? '沪深宽基 ETF 份额与定期报告持仓 · 国内外六大类期货主力连续合约 · 全市场 5,218 只标的本机日线 · 沪深京 50 日龙虎榜席位 · 国内外央行/部委/交易所官方政策源。通过 12 项核心口径标准化与盘后完整性闸门阻断估算反推与静默补零，未齐备前整站锁定上一完整交易日。'
              : 'SH/SZ broad-based ETF shares & institutional filings · 6 global/domestic commodity futures classes · 5,218-stock local daily bars · 50-day LHB seat disclosures · Official central-bank & regulatory feeds. Standardized across 12 core definitions behind a completeness gate that prevents silent zero-fill.'}</p>
          </div>
        </div>
        <div class="arch-arrow" aria-hidden="true">↓ ${isZh ? '只读确定性快照（齐备校验通过后释放）' : 'Read-only verified snapshot (released post-completeness check)'}</div>
        <div class="arch-layer">
          <div class="arch-tag">LAYER 02 · DETERMINISTIC ANALYTICS</div>
          <div class="arch-main">
            <strong>${isZh ? '跨资产量化监测与预期复盘引擎' : 'Cross-Asset Quantitative Monitoring & Review Engine'}</strong>
            <p>${isZh
              ? 'ETF AUM 份额贡献 vs 价格贡献归因 &amp; 机构底仓击穿预警 · 尾盘 30 分钟 5 因子异动评分 · 期货多周期分位 → A 股板块映射 · MA10 趋势持久性/流动性筛选 · 事前预期卡片（主/备选周期、仓位上限与三档情景应对路径）。'
              : 'ETF share-vs-price AUM attribution & institutional floor alerts · 5-factor closing-30m anomaly score · Commodity quantile-to-A-share sector mapping · MA10 trend/liquidity screener · Pre-committed review cards with three-tier scenario responses.'}</p>
          </div>
        </div>
        <div class="arch-arrow" aria-hidden="true">↓ ${isZh ? '统一脱敏代理 127.0.0.1:8791（PERSONAL_TRADES_TO_AI = false）' : 'Unified sanitized proxy 127.0.0.1:8791 (PERSONAL_TRADES_TO_AI = false)'}</div>
        <div class="arch-layer arch-layer-ai">
          <div class="arch-tag">LAYER 03 · GOVERNED AI AGENT</div>
          <div class="arch-main">
            <strong>${isZh ? '受控本地 AI 投研助手与护栏层' : 'Governed Local AI Research Agent & Guardrails'}</strong>
            <p>${isZh
              ? '按需触发三类高价值任务：① 盘后多维结构化复盘摘要；② 个股 K 线/财务/估值多空辩论（强制经过 number_fidelity / number_gate 数值校验拦截幻觉）；③ 权威监管白名单政策原文拆解（中国部委/交易所 + Fed / ECB / SEC）。'
              : 'On-demand execution for three high-leverage tasks: (1) structured post-close synthesis; (2) single-stock bull/bear debate with mandatory number_fidelity / number_gate verification; (3) whitelisted official policy interpretation (Chinese ministries/exchanges + Fed / ECB / SEC).'}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="story-section" id="m-modules">
      <div class="chapter">02 / CORE RESEARCH MODULES &amp; LIVE WORKBENCH</div>
      <h2>${isZh ? '覆盖跨资产资金、全市场宽度与机构席位的四大核心模块' : 'Four research modules spanning cross-asset flows, breadth &amp; institutional seats'}</h2>

      <div class="story-metrics-4">
        <div><small>${isZh ? '全市场日线覆盖' : 'Equity Universe'}</small><strong>5,218</strong><span>${isZh ? 'MA10 趋势广度与流动性分层' : 'Trend breadth & liquidity'}</span></div>
        <div><small>${isZh ? '跨市场期货映射' : 'Commodity Classes'}</small><strong>6 ${isZh ? '大类' : 'Groups'}</strong><span>${isZh ? '内外盘主力分位 → A 股板块' : 'Futures quantiles → A-shares'}</span></div>
        <div><small>${isZh ? '席位资金回溯' : 'Seat-Flow Window'}</small><strong>50 ${isZh ? '交易日' : 'Days'}</strong><span>${isZh ? '沪深京龙虎榜与机构净买' : 'SH/SZ/BJ institutional net buy'}</span></div>
        <div><small>${isZh ? '口径标准化治理' : 'Metric Governance'}</small><strong>12 ${isZh ? '项' : 'Metrics'}</strong><span>${isZh ? '缺失留空 · 齐备再切日' : 'No zero-fill · Atomic rollover'}</span></div>
      </div>

      ${mirrorGalleryHtml(isZh)}

      <div class="mirror-feature-grid">
        <div class="mirror-feature-card">
          <div class="mf-head"><span>01 · ${isZh ? '宽基 ETF 与机构底仓监测' : 'Broad-Based ETF & Institutional Floor'}</span><b>NationalTeamMonitor</b></div>
          <p>${isZh
            ? '追踪沪深宽基 ETF 每日份额净申赎（分大盘核心 / 成长小盘 / 对照组）、放量比、核心 vs 对照组剪刀差及尾盘 30 分钟异动（5 因子评分识别托举或降温）；结合基金定期报告机构持仓建立机构底仓击穿预警（belowInstFloor / minReducedYi），并将 AUM 变动拆解为份额贡献与价格贡献。'
            : 'Tracks daily net creations/redemptions across large-cap core, growth/small-cap, and control ETFs, computing volume spikes, core-vs-control spreads, and a 5-factor closing-30m score. Pairs institutional filing baselines for floor-breach alerts with share-vs-price AUM attribution.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>02 · ${isZh ? '跨市场商品映射与趋势筛选' : 'Commodities & Trend Screener'}</span><b>Commodities · TrendStocks</b></div>
          <p>${isZh
            ? '跟踪外盘与国内六大类期货主力连续合约（贵金属、能源、有色、黑色、化工、农产品）的多周期历史分位并建立 A 股对应板块映射（aShareLink）；股票端基于全市场 5,218 只标的日线，结合 MA10 持续天数、斜率、乖离率与 5 日均额（流动性容量）分层筛出趋势中军并量化全市场趋势宽度。'
            : 'Monitors six global and domestic futures categories across multi-horizon quantiles with explicit A-share sector mappings (aShareLink). On equities, screens all 5,218 stocks on local bars by MA10 persistence, slope, deviation, and 5-day average turnover capacity.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>03 · ${isZh ? '周期复盘与事前应对卡片' : 'Cycle Review & Pre-Committed Plans'}</span><b>CycleReview · LHB</b></div>
          <p>${isZh
            ? '在同一视图聚合指数均线 60 日分位、成交量能、全市场站上 MA10 宽度、宽基 ETF 申赎动向与近 50 日龙虎榜机构席位净买；支持通过每日复盘卡片事前锚定主/备选周期判断、仓位上限以及“超预期 / 符合预期 / 不及预期”三档应对路径，抑制盘中情绪化追涨杀跌。'
            : 'Synthesizes index 60-day quantiles, volume regime, ≥MA10 breadth, ETF flows, and 50-day institutional seat net buys. Daily review cards pre-commit primary/fallback regime views, exposure caps, and three-tier response paths to curb intraday behavioral drift.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>04 · ${isZh ? '数据可信度治理与原子切日' : 'Data Governance & Atomic Rollover'}</span><b>Completeness Gate</b></div>
          <p>${isZh
            ? '在底层清洗阶段统一全市场广度、两市成交额变化率等 12 项关键口径，彻底移除估算反推与缺失值默认补零逻辑；盘后按 A 股交易日历留存快照并监控各表采集进度，在核心表齐备前实行整站原子锁定，杜绝局部缺数触发误判。'
            : 'Standardizes 12 core breadth and turnover metrics by eliminating proxy estimation and silent zero-fill defaults. Post-close snapshots track table-level completeness and hold an atomic rollover lock until all feeds settle.'}</p>
        </div>
      </div>
    </section>

    <section class="story-section" id="m-ai">
      <div class="chapter">03 / AI AGENT WORKFLOW &amp; FINTECH GUARDRAILS</div>
      <h2>${isZh ? '面向买方投研场景的三项 AI 产品护栏设计' : 'Three production guardrails tailored for buy-side research AI'}</h2>
      <div class="story-evolution">
        <div>
          <b>01 · ${isZh ? '多空辩论 + number_gate 强制数值保真' : 'Bull/Bear Debate + Mandatory number_gate Verification'}</b>
          <span>${isZh
            ? '在个股深度研究模块（Debate.tsx）中，AI 读取本机已核验的 K 线、财务指标与估值分位，强制生成结构化多空双方论点而非单边唱多；输出返回前端前必须经过 number_fidelity / number_gate 数值核验层，交叉校验文本中引用的营收、估值与涨跌幅是否忠实于底表，从工程层面拦截金融幻觉。'
            : 'In Debate.tsx, the agent ingests verified price, financial, and valuation snapshots to produce structured bull and bear theses rather than one-sided pitches. Every response passes through number_fidelity / number_gate to cross-check cited metrics against ground-truth tables before rendering.'}</span>
        </div>
        <div>
          <b>02 · ${isZh ? '全球权威监管白名单检索（official_ai）' : 'Whitelisted Regulatory & Central-Bank Retrieval (official_ai)'}</b>
          <span>${isZh
            ? '针对宏观政策与行业监管催化，政策解读代理（official_ai.py / Research.tsx）仅允许检索国内外权威机构白名单（中国部委与三大交易所 + 美联储、欧央行、SEC 等官方信源），直接围绕政策原文做结构化影响拆解，隔离自媒体二手转述与情绪放大。'
            : 'For macro and policy catalysts, official_ai.py restricts retrieval to a strict whitelist of primary institutions (Chinese ministries/exchanges, Federal Reserve, ECB, SEC), generating structured impact breakdowns grounded in primary releases rather than noisy commentary.'}</span>
        </div>
        <div>
          <b>03 · ${isZh ? '隐私硬隔离与凭据零暴露（127.0.0.1:8791）' : 'Hard Privacy Isolation & Zero Frontend Secrets'}</b>
          <span>${isZh
            ? '所有大模型请求统一收敛至本地脱敏代理（unified-ai），默认开启 PERSONAL_TRADES_TO_AI = false，系统级拦截个人成交与持仓明细外发至第三方模型接口；API 密钥仅驻留本机安全目录，浏览器端零明文存储，代理断联时显式报错不静默降级。'
            : 'All model traffic routes through a local sanitization proxy (127.0.0.1:8791) with PERSONAL_TRADES_TO_AI = false enforced by default—blocking trade and position data from leaving the machine while keeping credentials strictly out of the browser.'}</span>
        </div>
      </div>
    </section>

    <section class="story-section" id="m-scope">
      <div class="chapter">04 / DESIGN PHILOSOPHY &amp; SCOPE</div>
      <div class="story-conclusion">
        <h3>${isZh ? '定位与研究边界' : 'Scope &amp; Research Boundary'}</h3>
        <p>${isZh
          ? 'MirrorDesk 是我面向二级市场盘后研究独立整合与开发的本地 FinTech × AI 工作台，核心价值在于将跨资产资金监测、数据口径治理与防幻觉 AI 代理工程收束为一个高可信度闭环。系统严格限定于盘后研究、横截面筛选与政策/财报辅助整理，不含任何自动下单或实盘交易功能，亦不宣称策略预测能力或超额收益表现。'
          : 'MirrorDesk is an independently built local FinTech × AI workbench designed to unify cross-asset flow monitoring, metric governance, and guardrail-protected AI synthesis into a dependable post-close workflow. It is strictly scoped to equity research and decision preparation—excluding automated trading and making no claims of live alpha or realized return.'}</p>
      </div>

      <p style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">
        <a class="secondary" href="#case-7">${isZh ? '继续阅读：利率驱动债券底仓与“固收+” BL 配置实证' : 'Next: Yield-Curve Bond Core & Fixed-Income-Plus BL Study'} →</a>
        <a class="secondary" href="#case-1">${isZh ? '查看 A 股指增超额归因与风险监测' : 'View A-Share Index Enhancement Attribution'} →</a>
      </p>
    </section>
  </article>`;
}

function bindMirror() {
  document.querySelectorAll('[data-mirror-section]').forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      document.getElementById(a.dataset.mirrorSection)?.scrollIntoView();
    };
  });
  const tabs = document.querySelectorAll('[data-screen-idx]');
  const imgEl = document.getElementById('mirror-screen-img');
  const titleEl = document.getElementById('mirror-screen-title');
  const capEl = document.getElementById('mirror-screen-cap');
  const rawEl = document.getElementById('mirror-screen-raw');
  if (!tabs.length || !imgEl) return;
  tabs.forEach(tab => {
    tab.onclick = () => {
      const s = mirrorScreens[+tab.dataset.screenIdx];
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
