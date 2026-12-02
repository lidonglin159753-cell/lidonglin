const fiCharts = [
  {
    tabZh: '01 五模块架构',
    tabEn: '01 Pipeline Architecture',
    url: 'fixedincome/arch.png',
    titleZh: '端到端五模块架构与统一月度防泄漏对齐协议（t → t+1）',
    titleEn: 'End-to-End Five-Module Architecture & Anti-Leakage Alignment (t → t+1)',
    capZh: '所有决策严格在月末 t（signal_month）生成并在 t+1（next_holding_month）结算，历史样本外（is_oof=1）与 2026-11 实盘前瞻信号（is_live=1）物理隔离。',
    capEn: 'Every portfolio decision forms at month-end t (signal_month) and settles over t+1 (next_holding_month), strictly separating OOF history (is_oof=1) from forward live signals (is_live=1).'
  },
  {
    tabZh: '02 利率预测 (Task 1)',
    tabEn: '02 Yield Curve (Task 1)',
    url: 'fixedincome/task1-rmse.png',
    titleZh: 'Task 1 核心实证：Ridge48 显著压降 OLS 过拟合，但在测试期仍弱于随机游走',
    titleEn: 'Task 1 Core Result: Ridge48 Cuts OLS Overfitting but Trails Random Walk in Test',
    capZh: '以 9 个 1 年期远期利率滚动 48 个月预测 5 个核心期限下月收益率变动：Ridge48 相比 OLS 将三个区间 RMSE 分别降低 30.1%、14.8% 与 17.8%，在验证集（16.69 vs 16.91 bp）小幅胜出 RW，但在 2023–2026 单边下行测试集（11.53 vs 9.35 bp）未延续优势。',
    capEn: 'Rolling 48-month forecasts across five core tenors: Ridge48 cuts OLS RMSE by 30.1%, 14.8%, and 17.8% across splits, narrowly beating RW in validation (16.69 vs 16.91 bp) while trailing RW in the 2023–2026 rate-decline test period (11.53 vs 9.35 bp).'
  },
  {
    tabZh: '03 动态债底 vs 静态期限',
    tabEn: '03 Dynamic vs Static Bond Core',
    url: 'fixedincome/bond-core.png',
    titleZh: 'Task 2 审计：动态债券底仓 178 期选中分布与 109 个月夏普对比',
    titleEn: 'Task 2 Audit: Dynamic Bond Core Selection Frequency & 109-Month Sharpe Comparison',
    capZh: '零息债久期/凸性复制映射至 5 档中债国债财富指数，独立复算 890 条记录 100% 吻合；但受 48.7% 负复制权重与选最高预期“赢家诅咒”拖累，动态债底夏普（0.93）低于全部静态期限国债（1.36–3.09）。',
    capEn: 'Zero-coupon duration/convexity replication across five CGB segments matched 890/890 audited rows, yet 48.7% negative replicating weights and winner’s curse left dynamic bond core Sharpe (0.93) below all static segments (1.36–3.09).'
  },
  {
    tabZh: '04 近 36 月 BL 净值 (v6)',
    tabEn: '04 Recent 36m BL NAV (v6)',
    url: 'fixedincome/bl-36m-nav.png',
    titleZh: 'Task 4 (v6) 近 36 个月净值表现：Constrained BL vs Fixed 80/5/15 基准',
    titleEn: 'Task 4 (v6) Recent 36-Month NAV: Constrained BL vs Fixed 80/5/15 Benchmark',
    capZh: '2023-11 至 2026-10 区间，约束 BL 期末净值 1.0803 跑赢同底仓 80/5/15 基准（1.0609）+0.618 pp/年，同时年化波动率小幅下降、最大回撤收窄 0.291 pp（−2.454% vs −2.745%）。',
    capEn: 'Over 2023-11 to 2026-10, Constrained BL reaches 1.0803 NAV vs 1.0609 for Fixed 80/5/15 (+0.618 pp/yr), lowering volatility while reducing max drawdown by 0.291 pp (−2.454% vs −2.745%).'
  },
  {
    tabZh: '05 109 月多基准对比',
    tabEn: '05 109m Multi-Benchmark',
    url: 'fixedincome/bl-109m-nav.png',
    titleZh: 'Task 5 独立多基准回测：动态 BL、固定权重、纯债轮动与静态 7–10y 国债基准',
    titleEn: 'Task 5 Multi-Benchmark Audit: Dynamic BL, Fixed Policy, Bond Rotation & Static 7–10y CGB',
    capZh: '109 个月跨策略净值轨迹清晰揭示核心瓶颈：BL 显著压降纯债轮动回撤并小幅跑赢同底仓固定权重，但零换手的静态 7–10y 国债底仓基准在夏普比率上仍明显占优。',
    capEn: '109-month cumulative trajectories isolate the real bottleneck: constrained BL improves upon same-core fixed weights and cuts bond-rotation drawdown, yet a zero-switching static 7–10y CGB core still leads on Sharpe.'
  },
  {
    tabZh: '06 置信度门控敏感性',
    tabEn: '06 Confidence Gating Sensitivity',
    url: 'fixedincome/sensitivity.png',
    titleZh: '弱信号环境下的门控价值：未收缩的强观点单调拉低收益并加深回撤',
    titleEn: 'Value of Confidence Gating Under Weak Signals: Unshrunk Views Degrade Return & Drawdown',
    capZh: '八情景敏感性测试表明：若关闭 OOF AUC 置信度门控并将观点乘数从 s=2 提高至 s=8，年化收益从 3.55% 降至 3.28%、最大回撤加深至 −4.46%；滚动 AUC 门控在 109/109 个月自动屏蔽噪声转债信号，守住风险底线。',
    capEn: 'Across eight scenarios, removing OOF AUC shrinkage and raising view multipliers (s=2→8) monotonically lowers return (3.55%→3.28%) and deepens drawdown (−4.46%), validating automated gating under weak signals.'
  }
];

function fiGalleryHtml(isZh) {
  const first = fiCharts[0];
  return `<div class="mirror-gallery">
    <div class="mg-bar">
      <div class="mg-tabs" role="tablist" aria-label="${isZh ? '固收+ 实证图表切换' : 'Fixed-Income-Plus empirical charts'}">
        ${fiCharts.map((s, idx) => `<button type="button" class="mg-tab" role="tab" data-fi-chart-idx="${idx}" aria-selected="${idx === 0 ? 'true' : 'false'}">${isZh ? s.tabZh : s.tabEn}</button>`).join('')}
      </div>
      <a class="mg-raw" id="fi-chart-raw" href="${first.url}" target="_blank" rel="noopener">${isZh ? '查看高清原图 ↗' : 'Full resolution ↗'}</a>
    </div>
    <figure class="mirror-shot fi-shot" style="margin-top:0">
      <div class="mirror-shot-bar">
        <span class="ms-dots"><i></i><i></i><i></i></span>
        <span class="ms-title" id="fi-chart-title">${isZh ? first.titleZh : first.titleEn}</span>
        <span class="ms-badge">${isZh ? 'EMPIRICAL AUDIT' : 'WALK-FORWARD OOF'}</span>
      </div>
      <img id="fi-chart-img" src="${first.url}" alt="${isZh ? first.titleZh : first.titleEn}" loading="lazy">
      <figcaption id="fi-chart-cap">${isZh ? first.capZh : first.capEn}</figcaption>
    </figure>
  </div>`;
}

function fixedIncomeCard() {
  return `<a class="project" href="#case-7"><div class="project-visual v5"><div class="visual-top"><span>MULTI-ASSET QUANT · FIXED-INCOME-PLUS</span><span>01</span></div><div class="fi-mini-stats"><div><small>109m BL (v6)</small><strong>4.42%</strong><span>Sharpe 1.19</span></div><div><small>Ridge48 vs OLS</small><strong>−14.8%</strong><span>Val RMSE</span></div><div><small>QR Assertions</small><strong>150.9k</strong><span>0 Leakage</span></div></div><div class="visual-note">YIELD CURVE → BOND CORE → CONSTRAINED BL</div></div><div class="project-body"><div class="project-meta">01 / ${t('固收+ 量化配置 · 利率曲线预测与 BL 实证','FIXED-INCOME-PLUS QUANT · YIELD CURVE & BL')}</div><h3>${t('利率驱动债券底仓与<br>“固收+” BL 动态资产配置','Yield-Curve Bond Core &<br>Constrained BL Asset Allocation')}</h3><p>${t('基于 2007–2026 中债国债曲线与股债转债日频数据，搭建从远期利率 Ridge48 滚动预测、久期凸性复制到 OOF AUC 门控约束 Black-Litterman 配置的端到端实证管线；109 个月跑赢同底仓基准 +0.466 pp/年，并系统拆解动态债底瓶颈与交易成本边界。','End-to-end empirical pipeline on 2007–2026 ChinaBond curves and multi-asset indices: rolling Ridge48 yield forecasting, duration-convexity bond replication, and OOF AUC-gated Black-Litterman QP (+0.466 pp/yr over 109m) with full failure-mode auditing.')}</p><div class="tags"><span>${t('利率曲线 Ridge48','Yield Curve Ridge48')}</span><span>Black-Litterman QP</span><span>${t('防泄漏 Walk-Forward','Leak-Free Walk-Forward')}</span></div><div class="project-link">${t('阅读完整实证与六图审计','Read empirical study & 6-chart audit')}<span>↗</span></div></div></a>`;
}

function fixedIncomeCase() {
  const isZh = lang === 'zh';
  return `<a class="back" href="#projects">← ${isZh ? '返回精选研究与系统' : 'Selected work'}</a>
  <article class="finance-story mirror-story">
    <div class="story-hero">
      <div class="eyebrow">MULTI-ASSET QUANT RESEARCH / 01 · FIXED-INCOME-PLUS &amp; YIELD CURVE MODELING</div>
      <h1>${isZh ? '利率驱动的动态债券底仓与<br>“固收+” Black-Litterman 资产配置实证' : 'Interest-Rate-Driven Bond Core &amp;<br>Fixed-Income-Plus Constrained Black-Litterman Allocation'}</h1>
      <p class="story-lead">${isZh
        ? '多数“固收+”策略将债券底仓视为静态久期指数，忽略了收益率曲线水平、斜率与曲率变化对各期限持有期收益的冲击。本项目构建了严格防泄漏的五模块端到端实证管线（2007–2026，238 个月末）：以 9 个 1 年期远期利率预测下月 13 节点国债即期曲线，经零息久期/凸性复制构建动态债底，再以嵌套 Walk-Forward 逻辑回归结合滚动 36 个月 OOF AUC 置信度门控输入约束 Black-Litterman 凸二次规划求解四资产权重。我主导核心上游模块 Task 1 的统一 Walk-Forward 协议、OLS/RW/Ridge 七档网格对比与官方模型 Ridge48 验证锁定。'
        : 'Most Fixed-Income-Plus frameworks treat the bond sleeve as a static duration proxy. We built a leak-free, five-module empirical pipeline (2007–2026, 238 month-ends) linking 9 one-year forward rates to 13-node spot yield forecasts, zero-coupon duration/convexity replication across five CGB segments, expanding walk-forward win-rate classifiers, and OOF AUC-gated Constrained Black-Litterman convex QP. I led Task 1 model selection: designing the unified walk-forward protocol, benchmarking OLS/RW/Ridge grids, and locking official Ridge48 on strict validation.'}</p>
      <div class="story-meta">
        <span>${isZh ? '本人角色：Task 1 模型选型负责人（统一 Walk-Forward 协议 · Ridge48 选型 · 150,961 项 QR 校验）' : 'My Role: Task 1 Model Selection Lead (Walk-Forward Protocol · Ridge48 · 150,961 QR Assertions)'}</span>
        <span>${isZh ? '数据覆盖：中债国债即期曲线与财富指数 2007–2026（4,954 交易日 / 109 月公共 OOF 回测）' : 'Coverage: ChinaBond Curves & Wealth Indices 2007–2026 (4,954 days / 109m OOF backtest)'}</span>
        <span>${isZh ? '协作与审计：8 人量化协作管线 · 9/9 SHA-256 验签 · <10⁻¹⁰ 独立复算精度' : 'Governance: 8-member modular pipeline · 9/9 SHA-256 verified · <10⁻¹⁰ rebuild tolerance'}</span>
      </div>
    </div>

    <div class="story-toc">
      <a href="#fi-charts" data-fi-section="fi-charts">01 / ${isZh ? '核心图表与架构总览' : 'Charts & Architecture'}</a>
      <a href="#fi-task1" data-fi-section="fi-task1">02 / ${isZh ? 'Task 1：利率曲线预测（本人主导）' : 'Task 1: Yield Forecasting (My Lead)'}</a>
      <a href="#fi-t23" data-fi-section="fi-t23">03 / ${isZh ? '动态债底与胜率消融诊断' : 'Bond Core & Win-Rate Ablation'}</a>
      <a href="#fi-bl" data-fi-section="fi-bl">04 / ${isZh ? '约束 BL 回测、成本压测与结论' : 'Constrained BL, Costs & Limits'}</a>
    </div>

    <section class="story-section" id="fi-charts">
      <div class="chapter">01 / END-TO-END PIPELINE &amp; VISUAL AUDIT</div>
      <h2>${isZh ? '六张核心实证图：从上游曲线预测到下游组合归因' : 'Six core empirical charts: from yield curve forecasting to portfolio attribution'}</h2>
      <div class="story-metrics-4">
        <div><small>${isZh ? 'BL (v6) 109 月年化' : 'BL (v6) 109m Ann.'}</small><strong>4.421%</strong><span>${isZh ? 'vs 固定 80/5/15 (+0.466 pp)' : 'vs Fixed 80/5/15 (+0.466 pp)'}</span></div>
        <div><small>${isZh ? '近 36 月超额与回撤' : 'Recent 36m Edge'}</small><strong>+0.618 pp</strong><span>${isZh ? '回撤收窄 0.291 pp (−2.45%)' : 'MDD 0.291 pp shallower'}</span></div>
        <div><small>${isZh ? 'Ridge48 验证集 RMSE' : 'Ridge48 Val RMSE'}</small><strong>16.69 bp</strong><span>${isZh ? '较 OLS 降 14.8% · 略胜 RW' : '−14.8% vs OLS · < RW 16.91'}</span></div>
        <div><small>${isZh ? '转债弱信号自动屏蔽' : 'CB Weak-Signal Gate'}</small><strong>0 / 109</strong><span>${isZh ? 'OOF AUC ≤ 0.50 置信度归零' : 'Muted whenever OOF AUC ≤ 0.50'}</span></div>
      </div>

      ${fiGalleryHtml(isZh)}
    </section>

    <section class="story-section" id="fi-task1">
      <div class="chapter">02 / TASK 1: YIELD CURVE FORECASTING (MY CORE MODULE)</div>
      <h2>${isZh ? '用正则化压降远期利率共线性方差，但绝不事后挑测试集模型' : 'Taming forward-rate collinearity with Ridge—without post-hoc test peeking'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? '参考华泰金工远期利率久期轮动框架并适配为月度预测：由当月末中债即期曲线通过负对数折现因子线性插值构造 9 个非重叠 1 年期远期利率（覆盖 [0,1] 至 [29,30] 年），滚动 48 个月窗口、按年重估预测 13 个期限节点下月收益率变化（2012-01 至 2026-10 共 178 期）。由于仅用 48 个观测拟合 10 个高度共线性参数，无约束 OLS 在全部区间均严重跑输随机游走（RW），在 2023–2026 利率下行期 10 年期节点更产生 +11.76 bp/月的均值回归上偏。'
          : 'Adapting forward-rate duration timing to a monthly horizon, we extract 9 non-overlapping one-year forward rates via negative log-discount interpolation and refit annually on 48-month rolling windows across 13 maturity nodes (178 monthly forecasts, 2012–2026). Estimating 10 collinear parameters on 48 rows causes unconstrained OLS to underperform Random Walk in every split, generating a +11.76 bp/month upward mean-reversion bias at the 10y tenor during 2023–2026.'}</p>
        <p>${isZh
          ? '我负责搭建统一 Walk-Forward 评估协议并系统对比 7 档 Ridge 正则化强度（λ ∈ {0.1, 1, 10, 48, 100, 480, 1000}），严格仅依据验证集（2017-01 至 2022-11，71 个月）五期限均权 RMSE 锁定官方交付模型 Ridge48（16.69 bp vs OLS 19.58 bp / RW 16.91 bp），全部 178 条预测曲线通过非负收益率与折现有效性检验，并通过 150,961 项独立 Householder-QR 断言核对（最大误差 3.86×10⁻¹¹ bp）。'
          : 'I designed the unified walk-forward benchmark across seven Ridge penalties (λ ∈ {0.1, 1, 10, 48, 100, 480, 1000}) and locked Ridge48 strictly on the 71-month validation split (16.69 bp vs OLS 19.58 bp / RW 16.91 bp). All 178 predicted curves passed curve-validity checks and 150,961 independent Householder-QR numerical assertions (max error 3.86×10⁻¹¹ bp).'}</p>
      </div>

      <div class="story-table">
        <table>
          <thead>
            <tr>
              <th>${isZh ? '模型（五期限均权 · 单位 bp）' : 'Model (5-Tenor Mean, bp)'}</th>
              <th>${isZh ? '预验证滚动 MAE / RMSE (59m)' : 'Pre-Val MAE / RMSE (59m)'}</th>
              <th>${isZh ? '验证集选型 MAE / RMSE (71m)' : 'Validation MAE / RMSE (71m)'}</th>
              <th>${isZh ? '历史测试集 MAE / RMSE (45m)' : 'Test MAE / RMSE (45m)'}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Random Walk (RW)</strong></td><td>14.65 / 19.14</td><td>12.78 / 16.91</td><td><strong>7.12 / 9.35</strong></td></tr>
            <tr><td>OLS Baseline</td><td>23.93 / 29.86</td><td>14.70 / 19.58</td><td>10.56 / 14.02</td></tr>
            <tr><td>Ridge (λ = 10)</td><td>17.36 / 22.21</td><td>12.52 / 16.97</td><td>9.61 / 13.04</td></tr>
            <tr style="background:var(--accent-soft)"><td><strong>Ridge48 (Locked Official)</strong></td><td>16.29 / 20.87</td><td><strong>12.44 / 16.69</strong></td><td>8.51 / 11.53</td></tr>
            <tr><td>Ridge (λ = 100)</td><td>15.86 / 20.34</td><td>12.49 / 16.71</td><td>8.19 / 10.93</td></tr>
            <tr><td>Ridge (λ = 1000)</td><td>15.07 / 19.48</td><td>12.69 / 16.85</td><td>7.39 / 9.73</td></tr>
          </tbody>
        </table>
      </div>

      <div class="story-callout">
        <b>${isZh ? '关键实证洞察：为什么月度窗口下没有把模型换成测试集最优的 λ=1000？' : 'Key discipline: why we did not switch to λ=1000 after seeing test errors'}</b>
        <p>${isZh
          ? '尽管 Ridge48 在 2023–2026 测试集上误差（11.53 bp）劣于 RW（9.35 bp，+23.34%）——反映月度利率噪声远大于年频久期轮动假设——我们在下游全流程仍严格保留验证集锁定的 Ridge48，拒绝基于测试集或组合收益事后调参，确保后续归因结论真实可信。'
          : 'Although Ridge48 trailed Random Walk in the 2023–2026 test window (11.53 vs 9.35 bp)—highlighting that 1-month yield changes carry far more noise than annual duration horizons—we preserved the pre-registered Ridge48 specification downstream rather than overfitting to test outcomes.'}</p>
      </div>
    </section>

    <section class="story-section" id="fi-t23">
      <div class="chapter">03 / BOND CORE ROTATION &amp; RELATIVE WIN-RATE ABLATION (TASKS 2–3)</div>
      <h2>${isZh ? '逐层拆解真实瓶颈：负复制权重、赢家诅咒与小样本高维过拟合' : 'Diagnosing upstream bottlenecks: negative weights, winner’s curse, and feature-block overfitting'}</h2>
      <div class="mirror-feature-grid">
        <div class="mirror-feature-card">
          <div class="mf-head"><span>Task 2 · ${isZh ? '债券指数久期/凸性映射' : 'Duration/Convexity Mapping'}</span><b>${isZh ? '890 条 100% 独立复算 + 赢家诅咒诊断' : '890/890 Verified + Winner’s Curse'}</b></div>
          <p>${isZh
            ? '基于中债官方凸性口径（PJSZFTX 单位为年²，乘数为 1），以三只零息债复制 5 档国债财富指数（1–3y 至 10y+）。实证暴露两大机制缺陷：无约束线性求解在 433/890（48.7%）观测出现负权重放大预测噪声；每月取五档最高预期导致预期均值（0.4810%）高于实现均值（0.3022%）达 59%，选中档位排名第一（24.3%）与垫底（24.9%）几乎各半，109 个月动态债底夏普（0.929）低于全部静态期限国债。'
            : 'Using verified ChinaBond convexity conventions (PJSZFTX in years²), three zero-coupon bonds replicate five CGB wealth segments. Independent rebuild exposed two structural flaws: unconstrained matching generated negative weights in 433/890 rows (48.7%), and picking the maximum of five noisy forecasts caused a 59% expectation-vs-realization gap (0.4810% vs 0.3022%), leaving dynamic bond Sharpe (0.929) below every static maturity.'}</p>
        </div>
        <div class="mirror-feature-card">
          <div class="mf-head"><span>Task 3 · ${isZh ? '股债/转债相对胜率消融' : 'Win-Rate Logit & Ablation'}</span><b>${isZh ? '高维曲线特征反向恶化 OOF AUC' : '38-Dim Curve Block Worsens OOF'}</b></div>
          <p>${isZh
            ? '扩展窗口嵌套逻辑回归（最小 60 月训练 + 1 月隔离期）预测沪深 300（117m OOF AUC 0.4959，近 36m 升至 0.6204）与中证转债（109m AUC 0.3649）跑赢动态债底的概率。四组固定特征块消融证实：在早期仅约 40 条内层训练样本下，加入 Task 1 的 13 节点曲线（Block D 共 38 维）反而使转债 OOF AUC 从纯价量 Block A 的 0.5057 恶化至 0.3918，直接证明了下游置信度门控的必要性。'
            : 'Expanding walk-forward logistic regressions (60m min train + 1m embargo) estimate CSI 300 (117m OOF AUC 0.4959; recent 36m 0.6204) and CSI CB (109m AUC 0.3649) win probabilities. Ablation proved that adding Task 1’s 13-node curve (Block D, 38 features) degraded CB OOF AUC from 0.5057 (Block A price/vol) to 0.3918 under small-sample folds.'}</p>
        </div>
      </div>
    </section>

    <section class="story-section" id="fi-bl">
      <div class="chapter">04 / CONSTRAINED BLACK-LITTERMAN, COST STRESS &amp; TAKEAWAYS (TASKS 4–5)</div>
      <h2>${isZh ? '弱信号下的风险门控：多基准回测与 0–30 bp 交易成本压力测试' : 'Risk gating under weak signals: multi-benchmark audit &amp; 0–30 bp transaction cost stress'}</h2>
      <div class="story-prose">
        <p>${isZh
          ? 'Task 4 (v6) 以 80/5/15/0（债底/权益/转债/现金）为政策先验，在多头固收+约束下（债底 ≥ 70%、权益 ≤ 20%、转债 ≤ 20%、股+转债 ≤ 25%、现金 ≤ 30%）求解凸二次规划。核心治理机制是滚动 36 个月 OOF AUC 置信度门控：当历史观测不足 24 月或滚动 OOF AUC ≤ 0.50 时，自动令 Ωᵢᵢ → ∞（观点权重归零、无偏移还原政策基准）。'
          : 'Anchored on an 80/5/15/0 policy prior (bond/equity/CB/cash) with Fixed-Income-Plus bounds (bond ≥ 70%, equity ≤ 20%, CB ≤ 20%, equity+CB ≤ 25%), Task 4 (v6) gates each BL view by trailing 36-month OOF AUC: whenever OOF AUC ≤ 0.50, Ωᵢᵢ → ∞ automatically mutes the view and recovers the equilibrium prior exactly.'}</p>
      </div>

      <div class="story-table">
        <table>
          <thead>
            <tr>
              <th>${isZh ? '策略（109 个月公共 OOF：2017-10 至 2026-10）' : 'Strategy (109m Common OOF: 2017-10 to 2026-10)'}</th>
              <th>${isZh ? '年化收益' : 'Ann. Ret'}</th>
              <th>${isZh ? '年化波动' : 'Ann. Vol'}</th>
              <th>${isZh ? '夏普 (rf=0)' : 'Sharpe'}</th>
              <th>${isZh ? '最大回撤' : 'Max DD'}</th>
              <th>${isZh ? '关键说明' : 'Audit Notes'}</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background:var(--accent-soft)"><td><strong>Task 4 v6 Constrained BL (80/5/15)</strong></td><td><strong>4.421%</strong></td><td>3.724%</td><td><strong>1.187</strong></td><td>−3.759%</td><td>${isZh ? '较同底仓基准 +0.466 pp/yr；近 36m +0.618 pp' : '+0.466 pp/yr vs fixed; recent 36m +0.618 pp'}</td></tr>
            <tr><td>Fixed 80/5/15 &amp; No-View BL (Same Dyn. Core)</td><td>3.955%</td><td>3.755%</td><td>1.053</td><td>−3.742%</td><td>${isZh ? '无观点 BL 与基准完全重合，验证求解一致性' : 'Exact no-view policy recovery verified'}</td></tr>
            <tr><td>Static Benchmark: 80% 7–10y CGB + 5/15</td><td><strong>4.502%</strong></td><td>2.780%</td><td><strong>1.619</strong></td><td><strong>−1.853%</strong></td><td>${isZh ? '零债底切换；揭示 Layer 1 动态债底为主要拖累' : 'Zero bond switches; isolates Layer 1 drag'}</td></tr>
            <tr><td>100% Dynamic Bond Rotation (Ridge48 Core)</td><td>3.923%</td><td>4.222%</td><td>0.929</td><td>−6.317%</td><td>${isZh ? '108 次调仓切换 18 次，月单边换手 16.67%' : '18 switches / 108 transitions (16.67%/mo)'}</td></tr>
            <tr><td>Task 5 Audited v1 BL (80/10/10, 10bp/side net)</td><td>3.574%</td><td>3.835%</td><td>0.932</td><td>−3.755%*</td><td>${isZh ? '14.04%/月漂移换手对应约 35 bp/年摩擦损耗' : '14.04%/mo drifted turnover (~35 bp/yr drag)'}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="story-evolution">
        <div>
          <b>01 · ${isZh ? '归因透明与口径披露' : 'Transparent Attribution & Return-Basis Audit'}</b>
          <span>${isZh
            ? '主动偏离全部来自权益观点（转债 0/109 月激活），v1 归档审计显示超额高度集中于 2025 年（配对 t = 0.944, p = 0.347）；同时明确披露沪深 300 为不含分红的价格指数而国债为全收益财富指数，后续升级需切换至沪深 300 全收益（H00300）并引入货币基金现金代理。'
            : 'Active tilts were 100% equity-driven (CB muted 0/109 months) and concentrated in 2025 (archived v1 paired t = 0.944, p = 0.347). We explicitly disclose the CSI 300 price-vs-total-return gap and recommend H00300 plus a money-market cash proxy.'}</span>
        </div>
        <div>
          <b>02 · ${isZh ? '对实际固收+ 投研的可落地改进' : 'Actionable Research Roadmap'}</b>
          <span>${isZh
            ? '实证定位了四项高优先级改造：Task 1 拉长预测窗口至 3–12 个月并引入无修订偏差的 Point-in-Time 宏观/流动性特征；Task 2 强制非负零息复制权重（NNLS）并加切换成本惩罚；Task 3 采用多折时序验证与滚动概率校准（Platt/Isotonic）。'
            : 'Pinpoints four high-leverage upgrades: aligning yield horizons to 3–12m with point-in-time macro features, enforcing non-negative replication (NNLS) with switching penalties, and adding multi-fold temporal validation with probability calibration.'}</span>
        </div>
        <div>
          <b>03 · ${isZh ? '可复现工程契约的价值' : 'Value of an Auditable Modular Architecture'}</b>
          <span>${isZh
            ? '全管线统一时间键、SHA-256 校验全部 9 份输入、独立复算净值误差 < 10⁻¹⁰；任何上游预测器升级均可无痛替换而无需改动下游优化器与回测审计协议。'
            : 'Unified calendar keys, 9/9 SHA-256 input verification, and <10⁻¹⁰ independent rebuild precision allow upstream alpha models to be swapped cleanly without breaking downstream optimization or audit contracts.'}</span>
        </div>
      </div>

      <p style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">
        <a class="secondary" href="#case-1">${isZh ? '继续阅读：A 股指增超额归因与风险监测' : 'Next: A-Share Index Enhancement Attribution'} →</a>
        <a class="secondary" href="#case-5">${isZh ? '查看明镜台 · MirrorDesk 投研工作台' : 'View MirrorDesk Research Workbench'} →</a>
      </p>
    </section>
  </article>`;
}

function bindFixedIncome() {
  document.querySelectorAll('[data-fi-section]').forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      document.getElementById(a.dataset.fiSection)?.scrollIntoView();
    };
  });
  const tabs = document.querySelectorAll('[data-fi-chart-idx]');
  const imgEl = document.getElementById('fi-chart-img');
  const titleEl = document.getElementById('fi-chart-title');
  const capEl = document.getElementById('fi-chart-cap');
  const rawEl = document.getElementById('fi-chart-raw');
  if (!tabs.length || !imgEl) return;
  tabs.forEach(tab => {
    tab.onclick = () => {
      const s = fiCharts[+tab.dataset.fiChartIdx];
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
