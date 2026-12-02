const grScreens = [
  {
    tabZh: '01 场景引导与工坊主页',
    tabEn: '01 Scenario & Workspace',
    url: 'giftright/hero_workspace.png',
    titleZh: 'GiftRight · 零门槛送礼场景引导与决策入口',
    titleEn: 'GiftRight · Low-Friction Gift Scenario Guidance',
    capZh: '实机界面：不让用户面对空白聊天框发愁，而是通过清晰的送礼场景与关系入口引导决策，让平时很少挑礼物的人也能在 1 分钟内顺畅起步。',
    capEn: 'Live UI: replaces intimidating blank chat boxes with guided gifting scenarios, helping infrequent gift-buyers start smoothly in under a minute.'
  },
  {
    tabZh: '02 关系、预算与避坑录入',
    tabEn: '02 Relationship & Taboo Lock',
    url: 'giftright/intro_modal.png',
    titleZh: 'GiftRight · 把模糊人情诉求拆解为可执行边界',
    titleEn: 'GiftRight · Turning Subtle Social Context into Clear Boundaries',
    capZh: '实机界面：将“想体面又怕送错”的模糊需求结构化为收礼对象、关系亲疏、预算红线与地域/民俗禁忌，前置自动拦截 100+ 常见送礼雷区，让不善揣摩人情世故的用户也能稳妥出手。',
    capEn: 'Live UI: translates subtle social expectations into explicit recipient profiles, strict budget bounds, and 100+ cultural taboo guardrails—removing the fear of awkward faux pas.'
  },
  {
    tabZh: '03 分层好物推荐与手写贺卡',
    tabEn: '03 Tiered Picks & Gift Card',
    url: 'giftright/handwritten_card.png',
    titleZh: 'GiftRight · 三类策略 8 件真实口碑好物 + 朴素真诚手写贺卡',
    titleEn: 'GiftRight · 8 Curated Picks across 3 Strategies + Sincere Note Card',
    capZh: '实机界面：直接从高口碑品牌官旗与手作库中收敛出「稳妥安全 / 心意共鸣 / 独特惊喜」三类策略共 8 件真实在售品，并附带 3 种朴素真诚口吻的手写贺卡生成器，彻底解决“礼买了却不知怎么开口”的尴尬。',
    capEn: 'Live UI: narrows choice overload into 8 verified flagship-store picks across safe, resonant, and surprising tiers—paired with a 3-tone handwritten note generator for effortless delivery.'
  },
  {
    tabZh: '04 常驻送礼礼仪顾问',
    tabEn: '04 Etiquette & Pairing Advisor',
    url: 'giftright/streaming_advisor.png',
    titleZh: 'GiftRight · 随时追问包装搭配、递送时机与礼仪细节',
    titleEn: 'GiftRight · On-Demand Etiquette & Pairing Follow-ups',
    capZh: '实机界面：页面常驻悬浮顾问，针对“要不要拆价格签”“送长辈/客户怎么搭配更得体”等临门一脚的细节提供实时流式解答，把选品延伸为完整的送礼交付体验。',
    capEn: 'Live UI: persistent advisor dock answering last-mile etiquette questions—from packaging and timing to pairing—turning product search into an end-to-end gifting experience.'
  }
];

const grUserInsights = [
  {
    painZh: '关系分寸难拿捏，怕送错踩雷',
    painEn: 'Fear of social missteps & awkward gifts',
    whoZh: '30–50 岁忙碌职场人士、偏理性务实或平时较少钻研人情世故的送礼者',
    whoEn: 'Busy 30–50 professionals and pragmatic buyers less versed in subtle gifting etiquette',
    solveZh: '将 100+ 地域风俗、关系禁忌与预算红线前置硬过滤（禁忌规避率 100%），先帮用户守住“绝不出错、得体体面”的底线。',
    solveEn: 'Enforces 100+ cultural/relational taboos and strict budget bounds upfront (100% avoidance), securing a safe, tasteful baseline first.'
  },
  {
    painZh: '货架过载、种草软文难辨真伪',
    painEn: 'Catalog overload & noisy sponsored reviews',
    whoZh: '临近节日/纪念日才临时抱佛脚、没时间刷几小时攻略对比评价的用户',
    whoEn: 'Time-pressed buyers who cannot spend hours vetting reviews before an occasion',
    solveZh: '提前梳理沉淀 4,180 件真实在售品与手作库（99%+ 来自品牌官方旗舰店与天猫超市），按「稳妥 / 共鸣 / 惊喜」三档直接收敛出 8 件高口碑方案。',
    solveEn: 'Curates 4,180 verified real SKUs (99%+ from official flagship stores) and frames 8 concrete picks across safe, resonant, and surprising tiers.'
  },
  {
    painZh: '买完不会表达，文案假大空显敷衍',
    painEn: 'Awkward delivery & robotic AI clichés',
    whoZh: '心里重视对方但不擅长说漂亮话、容易把心意送成“完成任务”的用户',
    whoEn: 'Thoughtful buyers who struggle to put care into natural words',
    solveZh: '封杀“愿岁月温柔以待”“兼具实用与美观”等 AI 套话，推荐理由直切材质与使用场景，并提供 3 种朴素真诚口吻的手写贺卡一键微调。',
    solveEn: 'Bans cliché LLM phrasing in favor of concrete product value, and pairs picks with grounded, editable handwritten gift-card notes in 3 natural tones.'
  }
];

const grMetrics = [
  {
    labelZh: '真实口碑商品库',
    labelEn: 'Verified Reputation Catalog',
    val: '4,180',
    noteZh: '99%+ 锚定淘宝/天猫品牌官方旗舰店与天猫超市，品质与报价真实可查',
    noteEn: '99%+ anchored in official brand flagship stores & Tmall Supermarket for authentic pricing'
  },
  {
    labelZh: '民俗与关系避坑率',
    labelEn: 'Taboo Avoidance Rate',
    val: '100%',
    noteZh: '100+ 地域风俗与关系禁忌规则硬性拦截，杜绝送错礼的社交尴尬',
    noteEn: '100+ cultural and relational taboo rules strictly enforced before ranking'
  },
  {
    labelZh: '首屏感知延迟',
    labelEn: 'Perceived First-Screen Wait',
    val: '0.05s',
    noteZh: '适配“临阵挑礼”的即时心态，50ms 先出精选候选，后台异步热更新 AI 重排',
    noteEn: '50ms instant candidate preview + async AI hot-swap eliminates 40s blank-screen drop-off'
  },
  {
    labelZh: '离线基准与成本优化',
    labelEn: 'Eval Coverage & Token Cut',
    val: '174 / -35%',
    noteZh: '覆盖 12 类高频送礼场景 174 样本评测集，规则前置剪枝使单次推理 Token 削减 35%',
    noteEn: 'Validated on 12 scenarios / 174 samples while pre-pruning cuts LLM token usage by 35%'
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
        <span class="ms-badge">${isZh ? 'LIVE WEB APP' : 'CONSUMER AI'}</span>
      </div>
      <img id="gr-screen-img" src="${first.url}" alt="${isZh ? first.titleZh : first.titleEn}" loading="lazy">
      <figcaption id="gr-screen-cap">${isZh ? first.capZh : first.capEn}</figcaption>
    </figure>
  </div>`;
}

function giftrightCard() {
  return `<a class="project rb-card" href="#case-8"><div class="project-visual rb-card-visual"><div class="visual-top"><span>CONSUMER AI PRODUCT · GIFTING DECISION</span><span>07</span></div><div class="rb-card-preview"><img src="giftright/hero_workspace.png" alt="${t('GiftRight 智能送礼决策顾问界面预览','GiftRight consumer gift decision advisor')}" loading="lazy"><div class="rb-card-badges"><span>4,180 官旗口碑品</span><span>100+ 避坑规则</span><span>Live · HTTPS</span></div></div><div class="visual-note">USER INSIGHT → CURATED REPUTATION CATALOG → GUARDRAILED AI</div></div><div class="project-body"><div class="project-meta">07 / ${t('消费决策 AI 产品 · 场景洞察与口碑选品','CONSUMER AI PRODUCT · GIFTING INSIGHT & CURATION')}</div><h3>${t('GiftRight：<br>面向“怕出错”人群的智能送礼决策顾问','GiftRight:<br>Decision-First AI Gifting Advisor for Pragmatic Buyers')}</h3><p>${t('切中忙碌职场人及不善人情表达的理性送礼群体“怕踩雷、挑花眼、不会说”三大痛点：从品牌官旗与高口碑渠道精选 4,180 件真实在售品，前置 100+ 民俗禁忌避坑，按“稳妥 / 共鸣 / 惊喜”分层给出 8 件决策方案，并配真诚手写贺卡与流式礼仪顾问。','Designed for time-pressed, pragmatic gift-buyers who worry about social missteps: curates 4,180 verified flagship-store SKUs, enforces 100+ cultural taboo guardrails, frames 8 picks across safe/resonant/surprising tiers, and closes the loop with natural handwritten gift cards.')}</p><div class="tags"><span>${t('高口碑真实选品','Verified Flagship SKUs')}</span><span>${t('防踩雷决策分层','Taboo-Safe Framing')}</span><span>${t('去AI化贺卡闭环','Sincere Card Loop')}</span></div><div class="project-link">${t('阅读用户洞察、选品逻辑与在线体验','Read product insight, curation & live demo')}<span>↗</span></div></div></a>`;
}

function giftrightCase() {
  const isZh = lang === 'zh';
  return `<a class="back" href="#projects">← ${isZh ? '返回精选项目' : 'Back to Selected Work'}</a>
  <article class="finance-story mirror-story rb-story">
    <div class="story-hero">
      <div class="eyebrow">CONSUMER AI PRODUCT &amp; DECISION DESIGN / 07 · LIVE WEB APPLICATION</div>
      <h1>${isZh ? 'GiftRight：<br>帮“重实用、怕出错”的理性送礼人群把礼物挑得体面又省心' : 'GiftRight:<br>Helping Pragmatic, Time-Pressed Buyers Choose Tasteful Gifts with Confidence'}</h1>
      <p class="story-lead">${isZh
        ? '在真实送礼场景中，最焦虑的往往不是预算不够，而是平时偏理性务实、工作繁忙、不太擅长揣摩细微人情世故的职场与成熟人群——面对伴侣、长辈、领导或客户时，既怕买到廉价鸡肋的雷品，又没时间在真假难辨的种草帖里大海捞针，买完还常卡在“贺卡怎么写才不尴尬”。GiftRight 从真实口碑选品与避坑逻辑切入，先帮用户筛掉雷区、扒出市面上评价扎实的正品好物，再按「稳妥安全 / 心意共鸣 / 独特惊喜」直接帮他做好决策并补齐表达闭环。'
        : 'In real-world gifting, the hardest problem is rarely budget—it is decision anxiety among busy, pragmatic buyers who are less fluent in subtle social cues. Facing partners, elders, or clients, they fear awkward missteps, drown in noisy reviews, and stall on writing a natural note. GiftRight tackles this end-to-end: filtering out 100+ taboos, curating 4,180 reputable flagship-store items, framing 8 tiered choices, and closing the loop with sincere handwritten cards.'}</p>
      <div class="rb-actions">
        <a class="primary" href="https://giftright.lidonglin.com.cn/" target="_blank" rel="noopener">${isZh ? '打开在线体验（giftright.lidonglin.com.cn）' : 'Open Live App (giftright.lidonglin.com.cn)'} ↗</a>
        <a class="secondary" href="#gr-curation" data-gr-section="gr-curation">${isZh ? '查看口碑选品与决策设计' : 'Inspect Curation & Framing'} ↓</a>
      </div>
      <div class="story-meta">
        <span>${isZh ? '角色：独立完成（用户洞察与产品定义、高口碑选品库沉淀、规则与 AI 工作流编排及云端上线）' : 'Role: Independent Build (User insight, product definition, curated catalog, workflow orchestration & cloud launch)'}</span>
        <span>${isZh ? '核心供给：4,180 件真实在售品与手作库（99%+ 品牌官旗/天猫超市）· 100+ 地域民俗禁忌库' : 'Supply: 4,180 verified real SKUs (99%+ official flagship stores) · 100+ cultural taboo rules'}</span>
        <span>${isZh ? '验证体系：12 类高频送礼场景 · 174 样本离线评测集（首屏感知 0.05s · 禁忌规避率 100%）' : 'Validation: 12 gifting scenarios · 174-sample benchmark (0.05s first screen · 100% taboo avoidance)'}</span>
      </div>
    </div>

    <div class="story-toc">
      <a href="#gr-insight" data-gr-section="gr-insight">01 / ${isZh ? '用户洞察与业务痛点' : 'User Insight & Pain Points'}</a>
      <a href="#gr-curation" data-gr-section="gr-curation">02 / ${isZh ? '口碑选品与决策闭环' : 'Curation & Decision Loop'}</a>
      <a href="#gr-tech" data-gr-section="gr-tech">03 / ${isZh ? '支撑体验的技术底座' : 'Technical Architecture'}</a>
      <a href="#gr-deploy" data-gr-section="gr-deploy">04 / ${isZh ? '上线状态与体验说明' : 'Live Status & Scope'}</a>
    </div>

    <section class="story-section" id="gr-insight">
      <div class="chapter">01 / USER INSIGHT &amp; DECISION PAIN POINTS</div>
      <h2>${isZh ? '先理解“不善人情表达的理性送礼者”，再设计产品流程' : 'Designing for pragmatic, time-pressed buyers who just want to get it right'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '市面上多数 AI 送礼工具把问题当成“开放式聊天”，让用户自己写 Prompt，结果输出一堆虚构报价或“保温杯/香水/护手霜”万金油清单。回到真实业务场景，需要帮手的核心人群往往是工作节奏快、偏重实用逻辑、对隐性礼仪不敏感的成熟职场人——他们真正需要的是一个**懂分寸、懂口碑、能直接拍板替自己缩小选择范围的靠谱顾问**。'
          : 'Most AI gift tools treat gifting as open-ended chat, returning generic clichés or made-up prices. In reality, the users who need help most are busy, pragmatic professionals who care about getting it right but lack time or fluency in subtle gifting norms—they need a dependable advisor that filters out risks and narrows choices with clear rationale.'}</p>
      </div>

      <div class="mirror-table-wrap">
        <table class="mirror-table">
          <thead>
            <tr>
              <th>${isZh ? '核心业务痛点' : 'Core Pain Point'}</th>
              <th>${isZh ? '典型目标人群' : 'Target User Segment'}</th>
              <th>${isZh ? 'GiftRight 产品解法' : 'GiftRight Product Solution'}</th>
            </tr>
          </thead>
          <tbody>
            ${grUserInsights.map(row => `<tr>
              <td><strong>${isZh ? row.painZh : row.painEn}</strong></td>
              <td>${isZh ? row.whoZh : row.whoEn}</td>
              <td>${isZh ? row.solveZh : row.solveEn}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>

      ${grGalleryHtml(isZh)}
    </section>

    <section class="story-section" id="gr-curation">
      <div class="chapter">02 / CURATED REPUTATION CATALOG &amp; DECISION FRAMING</div>
      <h2>${isZh ? '帮用户扒出市面上评价扎实的正品好物，并做“去 AI 化”的体面交付' : 'Curating reputable retail picks &amp; eliminating awkward AI copy'}</h2>
      <div class="story-principles">
        <div>
          <b>01 · ${isZh ? '先守住货盘口碑：99%+ 锚定品牌官方旗舰店与天猫超市' : 'Reputation-First Supply: 99%+ Official Flagship Stores'}</b>
          <span>${isZh
            ? '送礼最忌“买到杂牌或实物掉价”。项目系统梳理沉淀 4,180 件真实在售品与特色手作，99% 以上来自淘宝/天猫品牌官方旗舰店与天猫超市，确保每一件推荐品都是市面上口碑经过验证、价格透明、拆开体面的真实好物，而非大模型凭空编造的商品名。'
            : 'Nothing ruins a gift faster than questionable quality. GiftRight grounds recommendations in 4,180 verified items—99%+ from official brand flagship stores and Tmall Supermarket—so every pick has proven reputation and transparent real-world pricing.'}</span>
        </div>
        <div>
          <b>02 · ${isZh ? '替用户收敛选择困难：三类决策策略满配 8 件方案' : 'Decision Framing: 8 Picks across 3 Clear Strategies'}</b>
          <span>${isZh
            ? '不丢给用户几十个链接让他重新纠结，而是按「稳妥安全（绝不出错）」「心意共鸣（贴合偏好）」「独特惊喜（体面加分）」三类策略输出满配 8 件方案，并在推荐理由中直接讲清材质、使用场景与适配原因，帮犹豫不决的人快速拍板。'
            : 'Instead of dumping dozens of links, GiftRight structures 8 picks into Safe (zero-risk), Resonant (tailored to taste), and Surprising (memorable upgrade) tiers—explaining concrete materials and everyday utility so buyers can decide in minutes.'}</span>
        </div>
        <div>
          <b>03 · ${isZh ? '补齐“临门一脚”：全面去 AI 化的手写贺卡与礼仪顾问' : 'Last-Mile Polish: De-AI Copy &amp; Sincere Handwritten Cards'}</b>
          <span>${isZh
            ? '封杀“价格落在预算内”“兼具实用与美观”“愿岁月温柔以待”等让人脚趾抠地的 AI 套话，通过提示词约束 + 前后端双重正则防线把推荐语和贺卡打磨成自然真诚的便签口吻，支持 3 种情绪风格切换与自由编辑，配合常驻礼仪顾问解决送出前的最后顾虑。'
            : 'Strips out robotic boilerplate via prompt rules and dual backend/frontend regex filters, turning both rationales and 3-tone handwritten gift cards into natural, sincere human notes backed by an on-demand etiquette advisor.'}</span>
        </div>
      </div>

      <div class="mirror-table-wrap" style="margin-top:24px">
        <table class="mirror-table">
          <thead>
            <tr>
              <th>${isZh ? '业务与体验指标' : 'Product &amp; UX Metric'}</th>
              <th>${isZh ? '实测结果' : 'Result'}</th>
              <th>${isZh ? '对应的用户价值' : 'User Value'}</th>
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

    <section class="story-section" id="gr-tech">
      <div class="chapter">03 / TECHNICAL ARCHITECTURE BEHIND THE UX</div>
      <h2>${isZh ? '技术为业务体验服务：确定性规则护栏 + 异步双擎工作流' : 'Engineering in service of UX: deterministic guardrails &amp; async AI workflow'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '为了让“绝不踩雷”和“秒开不卡顿”真正落地，底层采用轻量且高容错的双擎架构：<strong>前置纯 Python 确定性规则引擎（engine.py）</strong>在 50ms 内完成预算硬锁、100+ 禁忌排查与多样性加权，率先渲染首屏候选消除 40 秒白屏等待；<strong>后置 Dify 13 节点复合工作流</strong>在后台异步执行意图识别、多路知识库语义检索与 LLM 心意重排，并内置万字级 JSON 容错解析节点防熔断，完成后平滑热更新页面。后端仅依赖 Python 标准库（ThreadingHTTPServer + 异步任务队列 + SSE 透传），内置 IP 限流与访问口令门禁。'
          : 'To guarantee both zero taboo misses and instant responsiveness, the backend pairs a zero-dependency Python stdlib guardrail engine (50ms upfront budget/taboo filtering and diversity scoring) with an async 13-node Dify workflow (intent parsing, multi-KB RAG, LLM reranking, and a 10K-char fault-tolerant JSON repair node) plus SSE streaming and IP rate limiting.'}</p>
      </div>
    </section>

    <section class="story-section" id="gr-deploy">
      <div class="chapter">04 / LIVE STATUS &amp; RUNTIME SCOPE</div>
      <div class="story-conclusion">
        <h3>${isZh ? '在线体验与运行模式说明' : 'Live Demo &amp; Runtime Mode'}</h3>
        <p>${isZh
          ? '在线站点（https://giftright.lidonglin.com.cn/）托管于 Render 新加坡节点，通过腾讯云 DNSPod 绑定自有域名与自动 HTTPS。为保护公网接口的第三方大模型额度，当前公开站点默认运行在「确定性规则引擎离线模式」（4,180 件真实口碑商品库、100+ 禁忌过滤、分层推荐与手写贺卡均可直接体验），填入 DIFY_API_KEY 后即可无缝切换完整 AI 重排与流式顾问模式；免费节点闲置 15 分钟后会休眠，首次访问唤醒约需 30–50 秒。'
          : 'Hosted on Render (Singapore) with Tencent DNSPod custom domain & automatic HTTPS at giftright.lidonglin.com.cn. To protect external model quota on a public URL, the demo runs in deterministic local-rule mode by default (full 4,180-SKU catalog, 100+ taboo filters, and card generator active) and switches seamlessly to full Dify AI + SSE streaming when DIFY_API_KEY is configured. Free instances cold-start in ~30–50s after 15 minutes of inactivity.'}</p>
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
