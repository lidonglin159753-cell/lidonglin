const mirrorScreens = [
  {
    tabZh: '01 AI 投委会（异构双模型深度行研）',
    tabEn: '01 AI Research Squad (Dual-Model)',
    url: 'mirror/research-squad.png',
    titleZh: '明镜台 · AI 投委会（Orchestrator-Worker 异构双模型 + 30 天复盘库）',
    titleEn: 'MirrorDesk · AI Research Squad (Orchestrator-Worker + 30-Day Journal)',
    capZh: '实机界面：输入任意赛道或公司（如“AI算力液冷产业链”），系统自动拆词并发抓取 26 条实时中英文财经报道并精读正文；DeepSeek 并行拆解产业链与公司商业化，异构模型（gpt-6.2-sol）发起反向预期差质询并合成一页买方 Memo，全量写入 SQLite 30 天复盘库。',
    capEn: 'Live workbench UI: enters any sector or ticker (e.g., AI Liquid Cooling), fetches 26 live CN/EN financial sources with deep article reading, runs parallel DeepSeek supply-chain/company workers + heterogeneous contrarian critique (gpt-6.2-sol), and saves to a 30-day SQLite review journal.'
  },
  {
    tabZh: '02 全市场趋势广度与流动性筛选',
    tabEn: '02 Market Breadth & Liquidity Screener',
    url: 'mirror/trend.png',
    titleZh: '明镜台 · 全市场 5,218 只标的 MA10 趋势与流动性筛选',
    titleEn: 'MirrorDesk · 5,218-Stock Trend Persistence & Liquidity Screener',
    capZh: '实机界面：先看全市场收盘站上 MA10 的宽度（2,801 / 5,218）判断整体赚钱效应，再结合 MA10 持续天数、均线斜率、20 日动量、乖离率与 5 日均额筛选有流动性支撑的趋势标的，右上角可直接唤起 AI 辅助复盘。',
    capEn: 'Live workbench UI: gauges overall market health via ≥MA10 breadth (2,801 / 5,218), then screens liquid trend leaders by MA10 persistence, slope, 20-day momentum, deviation, and 5-day average turnover, with one-click AI review.'
  },
  {
    tabZh: '03 龙虎榜与机构席位资金流向',
    tabEn: '03 Institutional Seat Flows (LHB)',
    url: 'mirror/lhb.png',
    titleZh: '明镜台 · 近 50 日龙虎榜与机构席位净买跟踪',
    titleEn: 'MirrorDesk · 50-Day Institutional Seat Net-Buy Monitor',
    capZh: '实机界面：跟踪近 50 个交易日沪深京龙虎榜与机构席位明细，直观呈现当日上榜家数（74 只）、机构介入个股（39 只）与机构净买额（+3.76 亿），帮我快速识别真正在吸引机构资金的主线方向。',
    capEn: 'Live workbench UI: tracks 50 trading days of SH/SZ/BJ exchange disclosures—surfacing listed names (74), institution-participated equities (39), and net institutional inflows (+376M RMB) to spot where smart money concentrates.'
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
        <span class="ms-badge">${isZh ? 'LIVE WORKBENCH' : 'INVESTING × AI'}</span>
      </div>
      <img id="mirror-screen-img" src="${first.url}" alt="${isZh ? first.titleZh : first.titleEn}" loading="lazy">
      <figcaption id="mirror-screen-cap">${isZh ? first.capZh : first.capEn}</figcaption>
    </figure>
  </div>`;
}

function mirrorCase() {
  const isZh = lang === 'zh';
  return `<a class="back" href="#projects">← ${isZh ? '返回精选项目' : 'Selected work'}</a>
  <article class="finance-story mirror-story">
    <div class="story-hero">
      <div class="eyebrow">PERSONAL RESEARCH &amp; AI WORKBENCH / 01 · TURNING INVESTING IDEAS INTO TOOLS</div>
      <h1>${isZh ? '明镜台 · MirrorDesk：<br>A 股投研框架与 AI 复盘工作台' : 'MirrorDesk:<br>A-Share Investing Framework &amp; AI Review Workbench'}</h1>
      <p class="story-lead">${isZh
        ? '这个项目的出发点很直接：把我自己“先看环境与资金流向，再拆产业上下游逻辑，最后落到个股估值与正反多空推演”的投资方法，用 AI 和代码亲手做成一套每天顺手可用的投研工作台。它让我能够更清楚地看清盘面资金流向、把我想看和需要的信息直接汇总呈现、大幅减少盘后复盘时间；同时借助 AI 持续学习各行业情况和新的技术指标理论，把个人想法真正落地成投研生产力。'
        : 'MirrorDesk started from a direct goal: turning my personal investing workflow—macro & capital flows first, industry supply-chain logic second, individual stock valuation & bull/bear debates third—into a daily AI-powered research workbench. It makes market flows clearer, surfaces exactly what I want to track, cuts daily review time, and acts as an ongoing engine to study new industries and technical theories with AI.'}</p>
      <div class="story-meta">
        <span>${isZh ? '投研框架：环境与资金流向 → 20 个产业上下游逻辑 → 个股估值与多空推演' : 'Framework: Capital Flows → 20 Industry Chains → Stock Valuation & Debate'}</span>
        <span>${isZh ? '实现方式：Python · FastAPI · TypeScript · React · AI 辅助研报与知识学习' : 'Build: Python · FastAPI · TypeScript · React · AI Research & Learning'}</span>
        <span>${isZh ? '核心价值：看清盘面流向 · 减少盘后复盘耗时 · 用 AI 把投研想法做成工具' : 'Value: Clearer market flows · Faster daily review · Turning ideas into AI tools'}</span>
      </div>
    </div>

    <div class="story-toc">
      <a href="#m-arch" data-mirror-section="m-arch">01 / ${isZh ? '我的三层投研框架' : 'Investing Framework'}</a>
      <a href="#m-modules" data-mirror-section="m-modules">02 / ${isZh ? '四大投研看板与实机界面' : 'Research Boards & UI'}</a>
      <a href="#m-ai" data-mirror-section="m-ai">03 / ${isZh ? '用 AI 加速投研与持续学习' : 'AI for Research & Learning'}</a>
      <a href="#m-scope" data-mirror-section="m-scope">04 / ${isZh ? '为什么亲手做这个项目' : 'Why I Built This'}</a>
    </div>

    <section class="story-section" id="m-arch">
      <div class="chapter">01 / INVESTING FRAMEWORK · TOP-DOWN TO BOTTOM-UP</div>
      <h2>${isZh ? '先看环境与资金，再看产业逻辑，最后落到个股推演' : 'Read capital flows first, industry logic second, and individual stocks third'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '做二级市场复盘最容易陷入的误区，是每天被碎片资讯和短期涨跌牵着走，却说不清“今天资金到底在买什么、产业景气度有没有变化、我为什么看多或看空这只股票”。我把自己的投研方法拆成三层，并直接映射成明镜台的三层工作流——每天盘后沿着固定顺序看一遍，既能看清大局，也能把研究沉淀下来。'
          : 'The easiest trap in daily market review is reacting to noisy headlines without knowing where capital is moving, whether industry fundamentals changed, or what could break your thesis. I structured my research into three layers and built MirrorDesk directly around that sequence.'}</p>
      </div>

      <div class="arch-stack">
        <div class="arch-layer">
          <div class="arch-tag">STEP 01 · MACRO &amp; CAPITAL FLOWS</div>
          <div class="arch-main">
            <strong>${isZh ? '看环境与资金流向：先判断市场在什么位置、钱去了哪' : 'Market Regime & Capital Flows: Know where the money is going'}</strong>
            <p>${isZh
              ? '盯紧四类核心信号：沪深宽基 ETF 每日净申赎（看大盘核心与成长小盘谁在吸金、尾盘异动与机构持仓动向）、全市场站上 MA10 的广度（判断赚钱效应）、近 50 日龙虎榜机构席位净买，以及国内外六大类期货主力分位对 A 股对应板块的传导联动。'
              : 'Tracks four core lenses: broad-based ETF net inflows (large-cap core vs. growth/small-cap), market-wide ≥MA10 breadth, 50-day institutional seat net buys, and 6 global/domestic commodity futures mapped to A-share sectors.'}</p>
          </div>
        </div>
        <div class="arch-arrow" aria-hidden="true">↓ ${isZh ? '锁定资金聚焦与宏观传导后，切入产业链深挖' : 'From capital direction into industry fundamentals'}</div>
        <div class="arch-layer">
          <div class="arch-tag">STEP 02 · INDUSTRY LOGIC &amp; PROSPERITY</div>
          <div class="arch-main">
            <strong>${isZh ? '看产业逻辑与景气度：拆解 20 个板块的上下游与高频信号' : 'Industry Supply Chains: Deconstruct 20 sectors & high-frequency signals'}</strong>
            <p>${isZh
              ? '覆盖 AI 算力、半导体、机器人、商业航天、新能源等 20 个重点板块。用分步框架拆解每个赛道的产业链上下游、核心环节壁垒和竞争格局，持续跟踪 GPU 租金等高频景气指标、公司公告与政策催化，把“有景气支撑的主线”和“纯情绪题材”分开看。'
              : 'Covers 20 focus sectors including AI compute, semiconductors, robotics, and energy. Maps upstream/downstream value chains, tracks high-frequency prosperity signals like GPU rental rates and filings, and separates fundamental trends from pure hype.'}</p>
          </div>
        </div>
        <div class="arch-arrow" aria-hidden="true">↓ ${isZh ? '聚焦主线中的核心标的，结合 AI 做深度推演与复盘' : 'Drill into leading names with AI-assisted debate & daily review'}</div>
        <div class="arch-layer arch-layer-ai">
          <div class="arch-tag">STEP 03 · STOCK DEEP DIVE &amp; AI RESEARCH LOOP</div>
          <div class="arch-main">
            <strong>${isZh ? '看个股与多空推演：财报估值梳理 + 正反辩论 + 盘后复盘' : 'Stock Deep Dive: Financials, Bull/Bear Debate & Pre-Committed Review'}</strong>
            <p>${isZh
              ? '针对重点标的，把 K 线趋势、流动性容量、财报与估值放在同一页面，调用 AI 辅助批量读研报、拆解政策原文并做正反多空辩论；盘后写下主/备选情景与应对预案，让每一次判断都有逻辑依据、事后可复盘迭代。'
              : 'Brings trend, liquidity, financials, and valuation together for focus names, using AI to digest reports, interpret policy releases, and run structured bull/bear debates before writing next-day scenario plans.'}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="story-section" id="m-modules">
      <div class="chapter">02 / CORE RESEARCH BOARDS &amp; LIVE WORKBENCH</div>
      <h2>${isZh ? '把我的关注视角做成四大顺手看板（附实机界面）' : 'Four daily boards built directly around my investing checklist'}</h2>

      <div class="story-metrics-4">
        <div><small>${isZh ? '产业链板块覆盖' : 'Industry Boards'}</small><strong>20</strong><span>${isZh ? 'AI算力/半导体/机器人等上下游' : 'AI compute, semi, robotics & more'}</span></div>
        <div><small>${isZh ? '跨市场期货联动' : 'Commodity Classes'}</small><strong>6 ${isZh ? '大类' : 'Groups'}</strong><span>${isZh ? '内外盘主力分位 → A 股板块' : 'Futures quantiles → A-shares'}</span></div>
        <div><small>${isZh ? '全市场标的跟踪' : 'Equity Universe'}</small><strong>5,218</strong><span>${isZh ? 'MA10 趋势广度与流动性分层' : 'MA10 breadth & liquidity'}</span></div>
        <div><small>${isZh ? '机构资金回溯' : 'Seat-Flow Window'}</small><strong>50 ${isZh ? '交易日' : 'Days'}</strong><span>${isZh ? '沪深京龙虎榜与机构净买' : 'SH/SZ/BJ institutional net buy'}</span></div>
      </div>

      ${mirrorGalleryHtml(isZh)}

      <div class="mirror-feature-grid">
        <div class="mirror-feature-card">
          <div class="mf-head"><span>01 · ${isZh ? '宽基 ETF 与机构资金流向' : 'Broad-Based ETF & Institutional Flows'}</span><b>Capital Lens</b></div>
          <p>${isZh
            ? '把沪深宽基 ETF 按大盘核心、成长小盘和对照组拆开，每天跟踪份额净申赎、放量比、尾盘 30 分钟异动和机构定期报告持仓变化，再结合 AUM 的份额贡献 vs 价格贡献拆分，一眼看清增量资金是在托底大盘还是在切向成长。'
            : 'Splits SH/SZ broad-based ETFs into large-cap core, growth/small-cap, and controls—tracking net share flows, closing-30m moves, institutional holdings, and share-vs-price AUM attribution to read style rotation.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>02 · ${isZh ? '大宗商品跨市场映射与趋势筛选' : 'Commodities Link & Trend Screener'}</span><b>Cross-Asset Lens</b></div>
          <p>${isZh
            ? '把外盘和国内六大类期货（贵金属、能源、有色、黑色、化工、农产品）的多周期分位直接映射到对应的 A 股板块，提前捕捉周期品涨价与成本传导线索；股票端按 MA10 持续天数、斜率、乖离率和 5 日均额筛出有资金承接的趋势中军。'
            : 'Maps multi-horizon quantiles across 6 global/domestic commodity futures classes straight to A-share sectors to spot price transmission early, paired with a 5,218-stock MA10 trend and liquidity screener.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>03 · ${isZh ? '20 个硬科技产业逻辑与景气跟踪' : '20 Hard-Tech Industry & Signal Boards'}</span><b>Industry Lens</b></div>
          <p>${isZh
            ? '延续我在番禺产投做硬科技研究的思路，把 AI 算力、半导体、机器人等 20 个板块按产业链上下游拆开，重点跟踪 GPU 租金等景气信号、公司公告与财报估值变化，帮我持续建立跨行业的产业直觉。'
            : 'Extends my hard-tech VC workflow to 20 sectors—breaking down supply chains, tracking GPU rental rates and corporate filings, and building cross-sector industry intuition every day.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>04 · ${isZh ? '每日复盘卡片与事前情景推演' : 'Daily Review Cards & Scenario Plans'}</span><b>Discipline Loop</b></div>
          <p>${isZh
            ? '把指数位置、成交量能、全市场 MA10 广度、ETF 流向与龙虎榜机构净买汇总到同一张复盘卡片里；每天收盘后定好次日主/备选情景与“超预期 / 符合预期 / 不及预期”应对思路，减少盘中情绪化决策。'
            : 'Pulls index levels, volume, ≥MA10 breadth, ETF flows, and institutional net buys into one daily card—helping me write clear primary/fallback scenarios before the next session opens.'}</p>
        </div>
      </div>
    </section>

    <section class="story-section" id="m-ai">
      <div class="chapter">03 / AI AS PERSONAL RESEARCH LEVERAGE</div>
      <h2>${isZh ? '我如何把 AI 用进真实投研，并让它帮我持续学习' : 'How I use AI to accelerate research and keep learning every day'}</h2>
      <div class="story-evolution">
        <div>
          <b>01 · ${isZh ? '把我想看的盘面信息直接整理出来，大幅减少复盘耗时' : 'Cut daily review time by surfacing exactly what matters'}</b>
          <span>${isZh
            ? '以前盘后复盘要在多个软件和网页间来回切换：看指数、翻 ETF 份额、查龙虎榜、看期货、读新闻，动辄花掉一两个小时。现在所有我关心的核心维度集中在一个工作台里，AI 直接帮我按投研框架汇总当日资金主线与盘面变化，把精力留给真正的思考和判断。'
            : 'Instead of spending hours jumping across terminals for indices, ETFs, seat flows, futures, and news, the workbench pulls my core lenses together and uses AI to summarize daily capital themes so I can focus on judgment.'}</span>
        </div>
        <div>
          <b>02 · ${isZh ? '批量读研报、拆解政策原文与个股正反多空辩论' : 'Digest reports, policy releases & run structured bull/bear debates'}</b>
          <span>${isZh
            ? '面对每天大量券商研报和央行、部委、美联储等政策原文，用 AI 快速提炼核心增量信息与受益/受损环节；在研究重点个股时，让 AI 基于财报、估值和走势生成正反两方的多空辩论，强迫自己跳出单边视角、提前看到潜在风险。'
            : 'Uses AI to extract incremental takeaways and sector impacts from broker reports and central-bank/regulatory releases, and runs structured bull/bear debates on focus stocks to stress-test my own thesis.'}</span>
        </div>
        <div>
          <b>03 · ${isZh ? '借助 AI 持续学习新行业逻辑与技术指标理论' : 'Turn the workbench into a continuous learning engine'}</b>
          <span>${isZh
            ? '我一直把明镜台当成一个“边用边学”的活系统：遇到不熟悉的产业链（如液冷、商业航天、半导体设备环节）或新的技术/量化指标理论，我会先用 AI 帮我拆透原理、验证在历史盘面里的表现，觉得真正有用就立刻做成新模块加进工作台，让工具和认知同步迭代。'
            : 'Whenever I encounter an unfamiliar industry chain or a new technical/quantitative indicator theory, I use AI to unpack its mechanics, test how it behaves on real market data, and ship the useful ones straight into the workbench.'}</span>
        </div>
      </div>
    </section>

    <section class="story-section" id="m-scope">
      <div class="chapter">04 / LIVE SAMPLE OUTPUT · AI LIQUID COOLING (2026-12-03)</div>
      <div class="story-conclusion" style="margin-bottom:24px">
        <h3>${isZh ? '实测产出样板：2 分钟自动生成《AI 算力液冷产业链》买方 Memo' : 'Live Output Sample: AI Liquid Cooling Supply Chain Memo (2 mins)'}</h3>
        <p>${isZh
          ? '输入赛道“AI算力液冷产业链”后，系统自动拆词并发抓取 26 条实时中英文财经报道（上海证券报 / 财联社 / 时代周报等）并精读 3 篇正文；DeepSeek 并行拆解产业链上下游与核心公司，异构模型（gpt-6.2-sol）发起反向挑战并合成结论：<strong>“看多冷板式液冷渗透，不追独立 CDU 厂商普涨；白名单多供挡不住比价，申菱 20 亿扩产未锁批量订单先扛折旧，跨平台复购的上游泵厂与整机柜预制化才是预期差。”</strong> 全文自动写入 SQLite 30 天复盘库。'
          : 'Given "AI Liquid Cooling Supply Chain", the squad fetched 26 live CN/EN financial sources, deep-read 3 full articles, ran parallel DeepSeek supply-chain & company analysis plus heterogeneous contrarian critique (gpt-6.2-sol), and produced an actionable buy-side memo saved to the 30-day SQLite journal.'}</p>
      </div>
      <div class="story-conclusion">
        <h3>${isZh ? '想法 → AI 实现 → 投研复利' : 'Investing Ideas → AI Execution → Research Compounding'}</h3>
        <p>${isZh
          ? '做明镜台不是为了展示我会写多少行代码，而是想证明一件事：我不仅有自己成体系的投资思路、产业视角和持续学习的习惯，而且能真正把 AI 用起来，亲手把脑子里的投研想法落地成每天都在用的生产力工具。无论是加入买方/卖方投研团队，还是做 AI 与金融科技产品，这种“懂业务想法 + 能用 AI 快速实现”的能力，都是我最核心的竞争力。'
          : 'MirrorDesk is not about showing off boilerplate code—it proves that I combine a structured investing framework and continuous learning habit with the execution ability to turn research ideas into working AI tools used every day.'}</p>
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
