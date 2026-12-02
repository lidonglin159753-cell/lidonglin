const grScreens = [
  {
    tabZh: '01 场景引导与工坊主页',
    tabEn: '01 Scenario & Workspace',
    url: 'giftright/hero_workspace.png',
    titleZh: 'GiftRight · 送礼场景引导与暖色手作工坊主页',
    titleEn: 'GiftRight · Gift Scenario Guidance & Craft Workspace',
    capZh: '实机界面：以低门槛的场景卡片引导用户进入送礼决策流，结合 Canvas 粒子动效与跨视图无损导航状态机，在多页面切换时完整保留用户输入与筛选上下文。',
    capEn: 'Live UI: low-friction scenario entry cards with warm craft aesthetics and a lossless multi-view state machine preserving user inputs across navigation.'
  },
  {
    tabZh: '02 结构化偏好录入',
    tabEn: '02 Preference Capture',
    url: 'giftright/intro_modal.png',
    titleZh: 'GiftRight · 收礼对象、预算红线与风俗禁忌约束录入',
    titleEn: 'GiftRight · Recipient Profile, Budget Lock & Taboo Constraints',
    capZh: '实机界面：将模糊的送礼诉求收敛为关系对象、场景、严格预算区间与地域/民俗禁忌约束，直接驱动前置确定性规则引擎（100+ 禁忌规则）硬过滤，实现禁忌规避率 100%。',
    capEn: 'Live UI: structures recipient relationship, occasion, strict budget bounds, and cultural taboos—feeding the deterministic guardrail engine (100+ taboo rules) for 100% taboo avoidance.'
  },
  {
    tabZh: '03 决策结果与手写贺卡',
    tabEn: '03 Recommendations & Card',
    url: 'giftright/handwritten_card.png',
    titleZh: 'GiftRight · 8 件分层推荐卡与随礼手写贺卡生成器',
    titleEn: 'GiftRight · 8-Item Tiered Picks & Handwritten Note Generator',
    capZh: '实机界面：50ms 秒出本地规则精选候选，后台异步并发热更新满配 8 件 AI 推荐（覆盖稳妥安全、心意共鸣、独特惊喜三类策略），并内置 3 种情绪风格的去 AI 化手写贺卡生成器。',
    capEn: 'Live UI: 50ms instant local preview followed by async hot-swap to 8 tiered AI picks (safe, resonant, surprising), paired with a 3-tone handwritten gift-card generator.'
  },
  {
    tabZh: '04 流式 SSE 智能顾问',
    tabEn: '04 Streaming SSE Advisor',
    url: 'giftright/streaming_advisor.png',
    titleZh: 'GiftRight · 页面常驻 Action Dock 与流式 SSE 赠礼顾问',
    titleEn: 'GiftRight · Persistent Action Dock & Streaming SSE Advisor',
    capZh: '实机界面：常驻悬浮顾问入口，通过服务端 SSE 透传实时解答包装搭配、送礼礼仪与预算微调问题，在未配置外部模型密钥时平滑降级为本地规则模式保障可用性。',
    capEn: 'Live UI: persistent advisor dock powered by server-side SSE streaming for etiquette and pairing follow-ups, with graceful offline rule-mode fallback when external keys are absent.'
  }
];

const grMetrics = [
  {
    labelZh: '首屏感知延迟',
    labelEn: 'Perceived First-Screen Latency',
    val: '0.05s',
    noteZh: '两阶段异步架构，由 40s 降至 50ms 先出本地候选，再热更新 AI 结果',
    noteEn: 'Two-stage async pipeline cuts wait from 40s to 50ms local preview + async AI hot-swap'
  },
  {
    labelZh: '真实商品与手作库',
    labelEn: 'Verified Catalog & DIY Items',
    val: '4,180',
    noteZh: '99%+ 来自品牌官方旗舰店与天猫超市，杜绝大模型虚构报价幻觉',
    noteEn: '99%+ sourced from official brand flagship stores, eliminating LLM price hallucination'
  },
  {
    labelZh: '民俗禁忌规避率',
    labelEn: 'Taboo Avoidance Rate',
    val: '100%',
    noteZh: '100+ 地域风俗与禁忌规则下沉至前置 Python 确定性引擎硬性过滤',
    noteEn: '100+ regional & cultural taboo rules enforced upfront in the Python rule engine'
  },
  {
    labelZh: '推理 Token 削减',
    labelEn: 'Inference Token Reduction',
    val: '-35%',
    noteZh: '规则前置剪枝 + 12 类场景 174 样本离线评测集持续迭代压缩上下文',
    noteEn: 'Rule-based pre-pruning + 12-scenario / 174-sample offline eval benchmark'
  }
];

function grGalleryHtml(isZh) {
  const first = grScreens[0];
  return `<div class="mirror-gallery">
    <div class="mg-bar">
      <div class="mg-tabs" role="tablist" aria-label="${isZh ? 'GiftRight 界面切换' : 'GiftRight UI screenshots'}">
        ${grScreens.map((s, idx) => `<button type="button" class="mg-tab" role="tab" data-gr-screen-idx="${idx}" aria-selected="${idx === 0 ? 'true' : 'false'}">${isZh ? s.tabZh : s.tabEn}</button>`).join('')}
      </div>
      <a class="mg-raw" id="gr-screen-raw" href="${first.url}" target="_blank" rel="noopener">${isZh ? '查看高清原图 ↗' : 'Full resolution ↗'}</a>
    </div>
    <figure class="mirror-shot" style="margin-top:0">
      <div class="mirror-shot-bar">
        <span class="ms-dots"><i></i><i></i><i></i></span>
        <span class="ms-title" id="gr-screen-title">${isZh ? first.titleZh : first.titleEn}</span>
        <span class="ms-badge">${isZh ? 'LIVE WEB APP' : 'AI AGENT'}</span>
      </div>
      <img id="gr-screen-img" src="${first.url}" alt="${isZh ? first.titleZh : first.titleEn}" loading="lazy">
      <figcaption id="gr-screen-cap">${isZh ? first.capZh : first.capEn}</figcaption>
    </figure>
  </div>`;
}

function giftrightCard() {
  return `<a class="project rb-card" href="#case-8"><div class="project-visual rb-card-visual"><div class="visual-top"><span>AI DECISION AGENT · RULE GUARDRAILS</span><span>07</span></div><div class="rb-card-preview"><img src="giftright/hero_workspace.png" alt="${t('GiftRight 智能送礼决策系统界面预览','GiftRight AI gift decision workspace')}" loading="lazy"><div class="rb-card-badges"><span>4,180 SKUs</span><span>0.05s First Paint</span><span>Live · HTTPS</span></div></div><div class="visual-note">RULE GUARDRAILS → ASYNC 50MS PREVIEW → DIFY 13-NODE WORKFLOW</div></div><div class="project-body"><div class="project-meta">07 / ${t('智能送礼决策系统 · 双擎架构与 AI 工作流','AI GIFT DECISION AGENT · HYBRID RULE & WORKFLOW ENGINE')}</div><h3>${t('GiftRight：<br>确定性规则护栏 + Dify AI 双擎送礼决策系统','GiftRight:<br>Deterministic Guardrail + Dify AI Gift Decision System')}</h3><p>${t('针对纯大模型送礼推荐易编造报价、踩民俗禁忌且响应慢的痛点，以纯 Python 确定性规则引擎前置硬锁预算与 100+ 禁忌规则（50ms 秒出候选），异步串联 Dify 13 节点 RAG 重排工作流与 4,180 件真实在售商品库，内置手写贺卡生成器与流式 SSE 顾问并上线独立域名。','Solves LLM price hallucination, cultural taboo misses, and slow response times by pairing a zero-dependency Python guardrail engine (100+ taboo rules, 50ms preview) with a 13-node Dify RAG workflow, 4,180 real SKUs, a handwritten card generator, and live HTTPS hosting.')}</p><div class="tags"><span>${t('4,180 真实商品库','4,180 Real SKUs')}</span><span>${t('禁忌规避 100%','100% Taboo Guardrail')}</span><span>Python · Dify · SSE</span></div><div class="project-link">${t('阅读双擎架构与在线体验','Read hybrid architecture & live demo')}<span>↗</span></div></div></a>`;
}

function giftrightCase() {
  const isZh = lang === 'zh';
  return `<a class="back" href="#projects">← ${isZh ? '返回精选项目' : 'Back to Selected Work'}</a>
  <article class="finance-story mirror-story rb-story">
    <div class="story-hero">
      <div class="eyebrow">AI DECISION AGENT &amp; WORKFLOW ENGINEERING / 07 · LIVE WEB APPLICATION</div>
      <h1>${isZh ? 'GiftRight：<br>确定性规则护栏 + Dify AI 双擎驱动的智能送礼决策系统' : 'GiftRight:<br>Hybrid Rule-Guardrail &amp; Dify AI Gift Decision System'}</h1>
      <p class="story-lead">${isZh
        ? '在送礼消费决策中，纯大模型方案普遍面临“虚构商品报价、触碰地域/关系禁忌、40 秒长等待白屏、文案充满 AI 套话”四大体验断层。GiftRight 采用「前置 Python 确定性规则引擎 + 后置 Dify 13 节点复合工作流」双擎架构，依托 4,180 件真实在售品与手作库，在 50ms 内秒出本地精选候选并后台异步热更新 AI 推荐，打通随礼手写贺卡与流式 SSE 顾问闭环。'
        : 'Pure-LLM gift recommenders routinely hallucinate prices, violate cultural taboos, stall users for 40 seconds, and output robotic copy. GiftRight pairs an upfront Python deterministic guardrail engine with an async 13-node Dify RAG workflow over 4,180 real SKUs—delivering 50ms first-screen candidates, hot-swapped AI picks, handwritten gift cards, and a streaming SSE advisor.'}</p>
      <div class="rb-actions">
        <a class="primary" href="https://giftright.lidonglin.com.cn/" target="_blank" rel="noopener">${isZh ? '打开在线站点（giftright.lidonglin.com.cn）' : 'Open Live App (giftright.lidonglin.com.cn)'} ↗</a>
        <a class="secondary" href="#gr-arch" data-gr-section="gr-arch">${isZh ? '查看双擎架构与评测指标' : 'Inspect Architecture & Eval'} ↓</a>
      </div>
      <div class="story-meta">
        <span>${isZh ? '角色：独立完成（架构设计、规则引擎与工作流编排、离线评测及云端域名部署）' : 'Role: Independent Build (Architecture, rule engine, Dify workflow orchestration, offline eval & cloud deployment)'}</span>
        <span>${isZh ? '技术栈：Python 标准库（ThreadingHTTPServer / SSE）· 原生 JS 状态机 · Dify 13 节点工作流 · Render + 腾讯云 DNSPod' : 'Stack: Python stdlib (ThreadingHTTPServer / SSE) · Vanilla JS state machine · Dify 13-node workflow · Render + Tencent DNSPod'}</span>
        <span>${isZh ? '评测体系：12 类送礼场景 · 174 样本自动化基准集（eval/run_eval.py）' : 'Evaluation: 12 gift scenarios · 174-sample automated offline benchmark (eval/run_eval.py)'}</span>
      </div>
    </div>

    <div class="story-toc">
      <a href="#gr-ui" data-gr-section="gr-ui">01 / ${isZh ? '全链路交互与实机界面' : 'Product Flow & Live UI'}</a>
      <a href="#gr-metrics" data-gr-section="gr-metrics">02 / ${isZh ? '核心指标与商品数据底座' : 'Metrics & Real Catalog'}</a>
      <a href="#gr-arch" data-gr-section="gr-arch">03 / ${isZh ? '双擎架构与去 AI 化工程' : 'Hybrid Engine & De-AI Copy'}</a>
      <a href="#gr-deploy" data-gr-section="gr-deploy">04 / ${isZh ? '部署边界与运行说明' : 'Deployment & Scope'}</a>
    </div>

    <section class="story-section" id="gr-ui">
      <div class="chapter">01 / PRODUCT DESIGN &amp; FULL-LOOP UX</div>
      <h2>${isZh ? '从场景约束录入到 50ms 秒出候选，再到手写贺卡与流式顾问闭环' : 'From structured constraints to 50ms candidates, handwritten cards &amp; SSE advice'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? 'GiftRight 将送礼决策拆解为「场景引导 → 预算与禁忌录入 → 分层 8 件推荐 + 手写便签贺卡 → 常驻流式顾问」四段闭环。前端采用原生 HTML/CSS/JS 与双 Canvas 粒子特效构建无损导航状态机，避免多视图切换时丢失用户输入，同时保证零构建依赖与极速首屏加载。'
          : 'GiftRight structures gifting into a 4-stage loop: scenario guidance, budget/taboo capture, 8 tiered picks with a handwritten card generator, and a persistent SSE advisor dock—built on a zero-framework state machine for instant loads and lossless navigation.'}</p>
      </div>

      ${grGalleryHtml(isZh)}
    </section>

    <section class="story-section" id="gr-metrics">
      <div class="chapter">02 / BENCHMARKS &amp; VERIFIED CATALOG</div>
      <h2>${isZh ? '4,180 件真实在售品底座 + 174 样本离线评测验证' : '4,180 verified SKUs &amp; 174-sample offline benchmark validation'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '所有候选商品均来自结构化沉淀的 4,180 件真实在售品与手作工艺库（99% 以上来自淘宝/天猫品牌官方旗舰店与天猫超市），大模型仅在规则引擎筛选出的合法真实候选集内执行意图重排与理由生成，彻底杜绝虚构商品与离谱报价。'
          : 'Every candidate is grounded in a curated catalog of 4,180 real retail and craft items (99%+ from official flagship stores). The LLM reranks and explains only verified candidates pre-filtered by the rule engine, eliminating hallucinated products and prices.'}</p>
      </div>

      <div class="mirror-table-wrap">
        <table class="mirror-table">
          <thead>
            <tr>
              <th>${isZh ? '核心维度' : 'Dimension'}</th>
              <th>${isZh ? '实测表现' : 'Metric'}</th>
              <th>${isZh ? '工程实现与口径说明' : 'Engineering Mechanism'}</th>
            </tr>
          </thead>
          <tbody>
            ${grMetrics.map(m => `<tr>
              <td><strong>${isZh ? m.labelZh : m.labelEn}</strong></td>
              <td><code>${m.val}</code></td>
              <td>${isZh ? m.noteZh : m.noteEn}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="story-section" id="gr-arch">
      <div class="chapter">03 / HYBRID ENGINE &amp; PRODUCTION HARDENING</div>
      <h2>${isZh ? '两阶段异步提速、万字容错解析与双重去 AI 化防线' : 'Two-stage async UX, fault-tolerant JSON repair &amp; de-AI copy filters'}</h2>
      <div class="story-principles">
        <div>
          <b>01 · ${isZh ? '前置确定性规则护栏 + 50ms 异步首屏' : 'Upfront Rule Guardrails + 50ms Async Preview'}</b>
          <span>${isZh
            ? '用户提交需求后，后端 engine.py 在 50ms 内完成预算硬锁、100+ 地域/民俗禁忌排查与多样性加权并立即返回首屏候选；同时后台线程异步调用 Dify 13 节点复合工作流（意图识别 → 多库 RAG → 心意打分 → 结构校验），完成后热更新页面为满配 8 件 AI 精选。'
            : 'engine.py enforces budget bounds, 100+ cultural taboo filters, and diversity weighting in 50ms to eliminate blank-screen waits, while an async worker runs the 13-node Dify workflow (intent, multi-KB RAG, scoring, validation) and hot-swaps in 8 AI-ranked picks.'}</span>
        </div>
        <div>
          <b>02 · ${isZh ? '推荐文案与手写贺卡全面去 AI 化' : 'Dual-Layer De-AI Copy &amp; Sincere Card Rewrite'}</b>
          <span>${isZh
            ? '封杀“价格落在预算内”“兼具实用与美观”“愿岁月温柔以待”等流水线 AI 套话，强制直切材质、功能与真实使用场景，并在后端 app.py 与前端 app.js 建立双重正则过滤防线；贺卡模块支持 3 种朴素真诚口吻切换与自由编辑。'
            : 'Bans boilerplate LLM phrasing in both prompts and dual backend/frontend regex filters, grounding copy in concrete materials and usage scenarios; gift cards use grounded, editable notes across 3 tones.'}</span>
        </div>
        <div>
          <b>03 · ${isZh ? '纯标准库轻量网关与万字级高容错解析' : 'Zero-Dependency Stdlib Gateway &amp; Fault-Tolerant Parser'}</b>
          <span>${isZh
            ? '后端仅使用 Python 标准库（ThreadingHTTPServer + 异步任务队列 + SSE 透传）构建，内置 IP 限流与访问口令门禁；Dify 代码节点内置万字级容错解析脚本，自动修复大模型偶发尾逗号与畸形 JSON，防止工作流熔断。'
            : 'Built solely on Python stdlib with IP rate limiting and optional access-token gating; the Dify code node includes a 10K-char tolerant parser that auto-repairs trailing commas and malformed LLM JSON.'}</span>
        </div>
      </div>
    </section>

    <section class="story-section" id="gr-deploy">
      <div class="chapter">04 / DEPLOYMENT &amp; RUNTIME SCOPE</div>
      <div class="story-conclusion">
        <h3>${isZh ? '云端托管与运行模式说明' : 'Cloud Hosting &amp; Runtime Mode'}</h3>
        <p>${isZh
          ? '在线体验站点（https://giftright.lidonglin.com.cn/）托管于 Render 新加坡免费计算节点，并通过腾讯云 DNSPod CNAME 绑定自有域名与自动签发 HTTPS 证书。为避免公网裸奔消耗第三方大模型额度，当前公开站点默认运行在「确定性规则引擎离线模式」（4,180 件真实商品库 + 100+ 禁忌规则 + 贺卡生成器均可直接体验），配置 DIFY_API_KEY 后即可无缝切换为完整双擎 AI 推荐与流式 SSE 顾问模式；免费节点闲置 15 分钟后会休眠，首次访问唤醒约需 30–50 秒。'
          : 'Hosted on Render (Singapore free tier) with Tencent DNSPod CNAME and automatic HTTPS at giftright.lidonglin.com.cn. To protect external LLM quota on a public URL, the live demo runs in deterministic local-rule mode by default (full 4,180-SKU catalog, 100+ taboo rules, and card generator active) and switches seamlessly to full Dify AI + SSE streaming once DIFY_API_KEY is set. Free-tier cold starts take ~30–50s after 15 minutes of inactivity.'}</p>
      </div>

      <p style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">
        <a class="primary" href="https://giftright.lidonglin.com.cn/" target="_blank" rel="noopener">${isZh ? '访问 GiftRight 在线站点' : 'Visit Live GiftRight'} ↗</a>
        <a class="secondary" href="#case-6">${isZh ? '查看 RouteBuddy 本地生活 AI 引擎' : 'View RouteBuddy Local-Life AI Case'} →</a>
      </p>
    </section>
  </article>`;
}

function bindGiftRight() {
  document.querySelectorAll('[data-gr-section]').forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      document.getElementById(a.dataset.grSection)?.scrollIntoView();
    };
  });
  const tabs = document.querySelectorAll('[data-gr-screen-idx]');
  const imgEl = document.getElementById('gr-screen-img');
  const titleEl = document.getElementById('gr-screen-title');
  const capEl = document.getElementById('gr-screen-cap');
  const rawEl = document.getElementById('gr-screen-raw');
  if (!tabs.length || !imgEl) return;
  tabs.forEach(tab => {
    tab.onclick = () => {
      const s = grScreens[+tab.dataset.grScreenIdx];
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
