function iba6102Card() {
  return `<a class="project" data-track="finance" href="#case-iba6102">
    <div class="project-visual v1" aria-hidden="true">
      <div class="visual-top"><span>QUANT FIXED-INCOME+ · IBA6102 v2</span><span>02</span></div>
      <div class="flow"><span>${t('利率 Ridge48', 'Ridge48')}</span><i>→</i><span>${t('双逻辑回归', 'Dual Logit')}</span><i>→</i><span>${t('AUC收缩BL', 'AUC-BL')}</span></div>
      <div class="visual-note">80/10/10/0 POLICY · 109M OOF · CAGR/VOL 1.031</div>
    </div>
    <div class="project-body">
      <div class="project-meta">02 / ${t('固收+ 量化资产配置 · 四阶段可复现流水线 (IBA6102 v2)', 'FIXED-INCOME+ QUANT PIPELINE · 4-STAGE REPRODUCIBLE (v2)')}</div>
      <h3>${t('利率曲线预测、债券底仓转换与<br>AUC 收缩约束型 Black–Litterman 配置', 'Yield Curve Forecasting, Bond Core &amp;<br>AUC-Shrunk Constrained Black–Litterman')}</h3>
      <p>${t('端到端串联 Ridge48 利率预测（验证集 RMSE 16.69 bp）、中债五段 178 期底仓转换、扩展窗口双逻辑回归胜率观点与 80/10/10/0 政策基准约束 BL：109 个月样本外回测年化 3.92%、收益波动比 1.031（胜基准 0.999）、月均换手仅 0.47%，并物理隔离输出 2026-11 前瞻权重。', 'End-to-end 4-stage pipeline: Ridge48 yield curve forecasting (16.69 bp val RMSE), 178-month 5-tenor ChinaBond core, expanding-window dual logistic probabilities, and 80/10/10/0 constrained BL achieving 3.92% CAGR, 1.031 CAGR/Vol (vs 0.999 benchmark), and 0.47% avg monthly turnover over 109 OOF months.')}</p>
      <div class="tags">
        <span>Ridge48 · ${t('178期底仓', '178m Bond Core')}</span>
        <span>${t('滚动36月AUC收缩', '36m AUC Shrinkage')}</span>
        <span>${t('109月回测 · 收益波动比 1.031', '109m OOF · 1.031 Ratio')}</span>
      </div>
      <div class="project-link">${t('查看四阶段实证结果与 2026-11 前瞻配置', 'View 4-stage empirical results & Nov 2026 live weights')}<span>↗</span></div>
    </div>
  </a>`;
}

function iba6102Case() {
  return `<a class="back" href="#projects">← ${t('返回精选项目', 'Back to Selected Work')}</a>
  <article class="finance-story">
    <header class="story-hero">
      <div class="eyebrow">QUANTITATIVE FIXED-INCOME+ / IBA6102 v2</div>
      <h1>${t('利率曲线 Ridge48 × 双逻辑回归 ×<br>AUC 收缩约束型 Black–Litterman 配置', 'Yield Curve Ridge48 × Dual Logistic ×<br>AUC-Shrunk Constrained Black–Litterman')}</h1>
      <p class="story-lead">${t('一套完全可串联复现的固收+四阶段量化配置流水线：从国债收益率曲线预测出发，经中债五段指数转换生成债券底仓，再由双逻辑回归生成股/转债胜率观点，最终在 80/10/10/0 政策基准与滚动 36 月 AUC 收缩机制下完成组合优化。', 'A fully reproducible 4-stage Fixed-Income+ quantitative allocation pipeline: Ridge48 yield curve forecasting → 5-tenor ChinaBond core conversion → dual logistic equity/CB probability views → constrained Black–Litterman optimization under an 80/10/10/0 policy benchmark.')}</p>
      <div class="story-meta">
        <span>${t('四阶段串联复现 · Python 完整代码与数据快照', '4-Stage Reproducible Pipeline · Python Code & Snapshots')}</span>
        <span>${t('回测区间 2017-10 至 2026-10（109 个月）', 'Backtest: 2017-10 to 2026-10 (109 Months)')}</span>
        <span>${t('2026-11 前瞻配置与历史回测物理隔离', 'Nov 2026 Forward Weights Isolated from OOF')}</span>
      </div>
      <div style="margin-top:14px">
        <a class="primary" href="downloads/IBA6102_v2_BL_Report.html" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none">${t('查看任务 4 约束型 BL 完整分析报告 (HTML) ↗', 'Open Full Task 4 Constrained BL Report (HTML) ↗')}</a>
      </div>
    </header>

    <div class="story-summary">
      <div><small>${t('核心方法创新', 'Key Innovation')}</small><p>${t('用滚动 36 月历史 AUC 动态收缩 BL 观点置信度：当某资产近期预测力低于随机（AUC ≤ 0.50）时自动将观点置信度归零，杜绝噪声观点污染底仓。', 'Dynamically shrinks BL view confidence using rolling 36-month OOF AUC: whenever an asset’s predictive AUC drops to ≤ 0.50, its view confidence automatically shrinks to zero.')}</p></div>
      <div><small>${t('109 个月样本外实证', '109-Month OOF Performance')}</small><p>${t('推荐方案年化收益 3.92%、年化波动 3.80%、收益波动比（CAGR/Vol）1.031（跑赢 80/10/10/0 固定基准 0.999），Calmar 1.044，月均换手仅 0.47%。', 'Recommended scheme delivers 3.92% CAGR, 3.80% volatility, 1.031 CAGR/Vol (vs 0.999 fixed benchmark), 1.044 Calmar, and 0.47% avg monthly turnover.')}</p></div>
      <div><small>${t('口径严谨性修正 (v2)', 'v2 Metric Audit')}</small><p>${t('明确区分无风险利率假设：将旧版易误解的 sharpe_zero_rf 更正为公式描述列名 cagr_to_annual_volatility（复合年化收益 ÷ 年化波动率），所有核验脚本通过。', 'Replaced ambiguous sharpe_zero_rf with explicit cagr_to_annual_volatility (CAGR ÷ annualized std), audited across all four pipeline stages.')}</p></div>
    </div>

    <section class="story-section">
      <div class="chapter">01 / ${t('四阶段串联架构', '4-Stage Architecture')}</div>
      <h2>${t('严格防前视偏差的月度端到端流水线', 'Anti-Leakage Monthly End-to-End Pipeline')}</h2>
      <div class="story-table">
        <table>
          <thead>
            <tr>
              <th>${t('阶段', 'Stage')}</th>
              <th>${t('核心模块', 'Module')}</th>
              <th>${t('关键方法与防泄漏约束', 'Method & Anti-Leakage Protocol')}</th>
              <th>${t('核心产出与核验结果', 'Verified Output')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Task 1</strong></td>
              <td>${t('利率曲线预测', 'Yield Curve Forecast')}</td>
              <td>${t('仅在验证集（71月）筛选正则化参数，严格不使用测试集挑参', 'Validation-only model selection (71m); test set never touched for selection')}</td>
              <td>${t('选中 Ridge48：验证集五期限均方根误差 16.69 bp（优于 RW 16.91 / OLS 19.58 bp）；测试集 11.53 bp', 'Selected Ridge48: 16.69 bp val RMSE (beats RW 16.91 & OLS 19.58 bp); 11.53 bp test RMSE')}</td>
            </tr>
            <tr>
              <td><strong>Task 2</strong></td>
              <td>${t('中债五段指数转换与底仓', 'Bond Index & Core')}</td>
              <td>${t('将预测曲线映射至中债五段国债财富指数，逐月生成债券底仓序列', 'Maps forecasted curve to 5 ChinaBond treasury segments to construct monthly bond core')}</td>
              <td>${t('复跑 100% 吻合：890 条期限段记录、178 次月度底仓选择（2012-01 至 2026-10）', '100% reproducible: 890 segment rows & 178 monthly core selections (2012-01 to 2026-10)')}</td>
            </tr>
            <tr>
              <td><strong>Task 3</strong></td>
              <td>${t('双逻辑回归胜率预测', 'Dual Logistic Views')}</td>
              <td>${t('扩展窗口 walk-forward（最小训练 60 月、embargo=1），预测股/转债跑赢债底概率', 'Expanding-window walk-forward (min_train=60, embargo=1) predicting stock & CB win probabilities')}</td>
              <td>${t('输出 178 期样本外历史概率与 2026-11 前瞻概率（p_stock=47.95%, p_cb=35.10%）', 'Outputs 178 OOF probability months + Nov 2026 forward views (p_stock=47.95%, p_cb=35.10%)')}</td>
            </tr>
            <tr>
              <td><strong>Task 4</strong></td>
              <td>${t('约束型 BL 固收+配置', 'Constrained BL')}</td>
              <td>${t('政策基准 80/10/10/0；约束债≥70%、股/转债各≤20%、股+转债≤25%、现金≤30%；60月协方差收缩 + 36月AUC收缩', '80/10/10/0 policy benchmark; Bond≥70%, Eq/CB≤20%, Eq+CB≤25%; 60m shrunk cov + 36m AUC shrinkage')}</td>
              <td>${t('推荐方案 109 月 CAGR/Vol 达 1.031，换手 0.47%，显著优于未收缩概率方案（0.910 / 0.858）', '109-month CAGR/Vol 1.031 with 0.47% turnover, outperforming unshrunk probability schemes (0.910 / 0.858)')}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="story-section">
      <div class="chapter">02 / ${t('任务 4 绩效与敏感性对比', 'Task 4 Performance & Sensitivity')}</div>
      <h2>${t('109 个月样本外回测（2017-10 至 2026-10）：为什么 AUC 收缩至关重要？', '109-Month OOF Backtest (2017-10 to 2026-10): Why AUC Shrinkage Matters')}</h2>
      <div class="story-prose">
        <p>${t('下表汇总了 v2 流水线在完全相同 109 个持有月上的全方案对比。可以看到：若直接将原始预测概率代入 BL（仅概率置信度 s=2 / s=4），换手率飙升至 7.13% 以上且收益波动比反跌至 0.910 / 0.858；而引入“滚动 36 月 AUC 收缩”后，系统自动屏蔽失效时期的预测噪声，在将月均换手压低至 0.47% 的同时，实现了 3.92% 年化收益、1.031 收益波动比与 1.044 Calmar 比率的全面改善。', 'Directly feeding raw logistic probabilities into BL degrades CAGR/Vol to 0.910 / 0.858 while pushing monthly turnover above 7%. Introducing rolling 36-month AUC shrinkage filters out regime noise, cutting average monthly turnover to 0.47% while lifting annualized return to 3.92%, CAGR/Vol to 1.031, and Calmar to 1.044.')}</p>
      </div>
      <div class="story-table">
        <table>
          <thead>
            <tr>
              <th>${t('配置方案', 'Portfolio Scheme')}</th>
              <th>${t('年化收益', 'CAGR')}</th>
              <th>${t('年化波动', 'Ann. Vol')}</th>
              <th>${t('收益波动比', 'CAGR/Vol')}</th>
              <th>${t('最大回撤', 'Max DD')}</th>
              <th>Calmar</th>
              <th>${t('月胜率', 'Win Rate')}</th>
              <th>${t('月均换手', 'Turnover')}</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background:#eff6ff;font-weight:700">
              <td>${t('推荐：滚动36月AUC收缩 s=2', 'Recommended: Rolling 36m AUC-Shrunk s=2')}</td>
              <td>3.92%</td>
              <td>3.80%</td>
              <td><strong>1.031</strong></td>
              <td>−3.76%</td>
              <td><strong>1.044</strong></td>
              <td>66.1%</td>
              <td>0.47%</td>
            </tr>
            <tr>
              <td>${t('三期平滑 + 滚动36月AUC收缩 s=2', '3m Smooth + Rolling 36m AUC-Shrunk s=2')}</td>
              <td>3.87%</td>
              <td>3.81%</td>
              <td>1.017</td>
              <td>−3.75%</td>
              <td>1.031</td>
              <td>66.1%</td>
              <td>0.37%</td>
            </tr>
            <tr>
              <td>${t('固定配置基准 80/10/10/0（及无观点 BL）', 'Fixed Policy Benchmark 80/10/10/0 (No-View BL)')}</td>
              <td>3.82%</td>
              <td>3.82%</td>
              <td>0.999</td>
              <td>−3.73%</td>
              <td>1.022</td>
              <td>65.1%</td>
              <td>0.00%</td>
            </tr>
            <tr>
              <td>${t('扩展历史 AUC 收缩 s=2', 'Expanding AUC-Shrunk s=2')}</td>
              <td>3.79%</td>
              <td>3.81%</td>
              <td>0.994</td>
              <td>−3.76%</td>
              <td>1.009</td>
              <td>65.1%</td>
              <td>0.05%</td>
            </tr>
            <tr>
              <td>${t('仅概率置信度 s=2（无 AUC 收缩）', 'Probability-Only s=2 (No AUC Shrinkage)')}</td>
              <td>3.55%</td>
              <td>3.90%</td>
              <td>0.910</td>
              <td>−4.01%</td>
              <td>0.884</td>
              <td>63.3%</td>
              <td>7.13%</td>
            </tr>
            <tr>
              <td>${t('仅概率置信度 s=4（激进观点）', 'Probability-Only s=4 (Aggressive Views)')}</td>
              <td>3.40%</td>
              <td>3.96%</td>
              <td>0.858</td>
              <td>−4.26%</td>
              <td>0.799</td>
              <td>—</td>
              <td>&gt;10%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="story-section">
      <div class="chapter">03 / ${t('2026年11月前瞻实盘信号（与历史回测物理隔离）', 'Nov 2026 Forward Allocation (Isolated from OOF)')}</div>
      <h2>${t('信号日 2026-10-30 → 持有月 2026-11：AUC 收缩如何自动防错？', 'Signal 2026-10-30 → Holding 2026-11: Automatic Safeguard in Action')}</h2>
      <div class="story-callout">
        <b>${t('前瞻配置权重（推荐方案 · 债券底仓选中第 5 段长端国债指数）', 'Forward Weights (Recommended · Bond Core Segment 5)')}</b>
        <p>${t('债券 80.19%（+0.19%） · 股票 9.81%（−0.19%） · 可转债 10.00%（0.00%） · 现金 0.00%。原因拆解：股票近 36 月历史 AUC 为 0.620（有效），模型依 p_stock=47.95% 温和微减股票 0.19% 并增配债券；而可转债近 36 月历史 AUC 仅为 0.400（&lt;0.50 无效区间），AUC 收缩机制自动将其观点置信度归零，保持可转债 10.00% 政策中性权重，避免低质量信号触发无谓调仓。', 'Bond 80.19% · Equity 9.81% · Convertible 10.00% · Cash 0.00%. Equity rolling 36m AUC is 0.620 (informative), trimming equity by 0.19% given p_stock=47.95%; Convertible rolling 36m AUC is 0.400 (<0.50), so AUC shrinkage automatically zeroes out the CB view and holds the neutral 10.00% policy weight.')}</p>
      </div>
      <div style="margin-top:16px">
        <a class="primary" href="downloads/IBA6102_v2_BL_Report.html" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none">${t('阅读完整 Task 4 约束型 BL 建模报告 (HTML) ↗', 'Read Full Task 4 Constrained BL Report (HTML) ↗')}</a>
      </div>
    </section>
  </article>`;
}
