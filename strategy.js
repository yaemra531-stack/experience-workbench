/* 每天执行清单 & 目标规则看板：把「每天 5 步口令」「当前目标与规则」「三种模板与避坑清单」钉在双工作台侧栏，每天首次打开自动弹出。
   只读展示，不改动经验数据（experience-workbench-data-v1）和创作数据（creation-workbench-v1）。 */
(() => {
  'use strict';

  // ===== 内容配置（改这里）=====
  const STRATEGY = {
    publishedCount: 37,
    lastUpdated: '2026-12-09',
    name: '每天怎么发 5～10 条',
    goal: '一年在抖音发满 1000 条 AI 观察（现在目标每天 5～10 条）',
    target: 1000,
    perDay: '5～10 条',
    startDate: '2026-11-26',
    systemStartNo: '第 33 条',
    checkpointEvery: 100,
    principles: [
      '多发并不会导致限流，关键看内容有没有踩中当下热点、有没有说到普通人心坎里；多发才能更快摸出规律。',
      '前 32 条已经发完，新流程从第 33 条开始正式计数；草稿、测试和废稿不算数。',
      '满意 80% 就直接发，只要不碰红线、版式清楚，就不要反复抠细节拖延发布。',
    ],
    metrics: '点赞数 + 评论数（满意 80% 就发，不用单条数据否定自己）',
    // 每天内容的两个来源
    gears: [
      {
        badge: '来源一 · 早上查热点',
        cadence: '每天最多 1 次 · 3～5 分钟',
        title: '从三个榜单看今天大家在聊什么',
        summary: '用 ego lite 浏览器保持登录，让 Codex 自动读取三个榜单，结合官方活动话题和自己的真实体验找选题，顺便把今天要带的话题标签存下来。',
        points: [
          '抖音热点宝：只看近 1 天点赞特别高的科技科普号，以及飙升话题前 5 名。',
          '巨量算数：看实时热点和飙升热点里的科技/商业词，抄 4～5 个当话题标签。',
          '蝉妈妈免费版：先点「科普」或「财经」过滤无关内容，只看前 10 名，不要点进达人详情页（会扣完免费次数）。',
        ],
      },
      {
        badge: '来源二 · 攒案例 + 批量出稿',
        cadence: '每天主要靠这块出量',
        title: '平时随手存案例，想写的时候找素材直接出稿',
        summary: '把“平时刷抖音存案例”和“集中写稿”分开，刷的时候只存不写；准备出稿前让 Codex 去找现成素材，再交给 Antigravity 批量写成稿或做成图。',
        points: [
          '平时刷到好帖子或烂帖子，随手发给 AI 存进红黑榜，先不写稿。',
          '准备出稿前，让 Codex 按三种模板去网上找今天能用的提示词、反常识实测和真实数据图。',
          '把素材和早上抓的话题标签交给 Antigravity，批量生成备忘录文字或黑底对比图。',
        ],
      },
    ],
    // 发出去的两种形式
    formats: [
      {
        tag: '形式一 · 黑底备忘录',
        title: '单张一屏黑底备忘录截图',
        shells: '适合：R01 一句话分享 / R02 过来人拆台',
        specs: [
          '必须一张图一屏看完，不发两张图。',
          '标题 10～13 字，正文 180～220 字、分 6 小段左右。',
          '全文只加粗 1 句最核心的话，末尾写「— 写完 1000 条 AI 观察 · XX/1000」。',
        ],
      },
      {
        tag: '形式二 · 黑底对比图',
        title: '黑底 3:4「一张图看懂」对比图',
        shells: '适合：R03 一张图看懂',
        specs: [
          '固定 3:4 尺寸（1200×1600），黑底配色，和备忘录主页风格一致。',
          '标题两行居中、直接下结论，不要用黄色，红色用柔和的珊瑚红（#E85D56）。',
          '去掉复杂的英文原图，直接替观众算好倍数差距；正文直接给结论，不要生硬提问。',
        ],
      },
    ],
    // 四条不能碰的红线
    rules: [
      '不碰政治：军事、时政等敏感内容一律不发。',
      '不吹牛、不造假：数据必须有真实出处，个人经历不编造。',
      '不攻击同行：绝不点名拉踩具体博主；可以对大厂产品、AI 工具和行业现象客观说真话。',
      '不用违禁/限流词：禁用“搞钱”等容易被限流的词，避免影响整号流量。',
    ],
    // 每天 5 步口令（发给 AI 的原文保持准确路径与指令，界面说明用大白话）
    launchpad: [
      {
        step: '01',
        title: '早上查热点 + 找今天的话题标签',
        target: 'Codex',
        targetKind: 'codex',
        timing: '每天最多做 1 次',
        hint: '先双击电脑里的 briefs/open-radar.command 打开 ego lite 浏览器，再点右侧复制发给 Codex，让它去热点宝、巨量算数、蝉妈妈把今天的热门和话题标签抓回来。',
        prompt: `请先读取 /Users/curry/Projects/AI不难用-1000条创作实验 下的 brain/facts.md 和 skills/topic-radar/SKILL.md。
使用 Ego 浏览器插件只读巡检已打开的 /Applications/ego lite.app 中三个热点页（热点宝科技科普新增点赞与飙升话题榜、巨量算数实时/飙升热点、蝉妈妈免费版黑马日榜必选科普/财经且严禁点进达人详情页）。
将原始榜单数据与截图落盘至 briefs/today/radar-今天日期/summary.md，并结合近期有效官方话题整理生成 briefs/today/今天日期-今日标签池.md（事实与初筛判断严格分开）。`,
      },
      {
        step: '02',
        title: '平时刷抖音：存好案例和烂案例',
        target: 'Antigravity',
        targetKind: 'agy',
        timing: '刷到就发 · 先不写稿',
        hint: '刷到喜欢或讨厌的帖子，直接把截图和一句想法发给 Antigravity，让它只总结好在哪/差在哪并存起来，不直接写稿打断你。',
        prompt: `读取 brain/me.md、brain/voice.md、brain/facts.md、brain/taste.md、brain/red-black.md 和 skills/fast-remix/SKILL.md。
进入【红黑榜喂料入库模式】：接下来我丢截图/文案 + 红或黑的半句直觉，你只做 2～3 句话底层基因拆解并登记进 brain/red-black.md，绝不直接塞整篇草稿打断我节奏。准备好回我一句即可。`,
      },
      {
        step: '03',
        title: '写稿前：让 Codex 去找今天的素材',
        target: 'Codex',
        targetKind: 'codex',
        timing: '准备集中出稿前做 1 次',
        hint: '把口令发给 Codex，让它按我们的三种模板，去网上找今天能用的三类素材：1）好用的 AI 提示词；2）大家都在吹但其实很坑的做法；3）有真实数据的对比图。',
        prompt: `请先读取 /Users/curry/Projects/AI不难用-1000条创作实验 下的 brain/facts.md、brain/red-black.md、skills/fast-remix/SKILL.md 以及 briefs/today/ 下今天的看盘 summary 与今日标签池。
使用 Ego 浏览器插件在 /Applications/ego lite.app 中只读检索（禁调默认 Chrome、禁点蝉妈妈详情、禁碰时政娱乐），专门为三大常驻母壳捞今日鲜活素材：
1. 配 R01【一句话分享】：外网高赞、拿来即用的短提示词或 AI 实战指令；
2. 配 R02【过来人拆台】：近期大家跟风吹捧、但真干活极易踩坑的 AI/创作伪共识（带近期实测或论文支撑更佳）；
3. 配 R03【一张图看懂（暗黑3:4对比图）】：有权威真实数据出处的极端反差/剪刀差图表或统计报告。
截图存至 briefs/today/candidates-今天日期/，汇总写入 briefs/today/candidates-今天日期.md（严格区分页面事实与切角建议，绝不编造数据）。`,
      },
      {
        step: '04',
        title: '写稿和做图：直接生成今天要发的内容',
        target: 'Antigravity',
        targetKind: 'agy',
        timing: '主要出稿窗口',
        hint: '把口令发给 Antigravity，让它从刚找的素材里挑 3～5 个最容易火的：帮你写成一屏备忘录文字，或者直接生成 3:4 黑底对比图，顺便配好文案和话题标签。',
        prompt: `请按顺序完整读取：
1. brain/me.md、brain/voice.md、brain/facts.md、brain/taste.md、brain/red-black.md
2. skills/fast-remix/SKILL.md
3. briefs/today/ 下今天的标签池与 candidates-今天日期.md

用抖音爆款编辑视角（警惕过度防御、防黑榜 B01-B03）帮我直接拍板今天最能爆的 3～5 条候选：
- 选定 R01【一句话分享】或 R02【过来人拆台】后，结合我给的半句真经历直出一屏深色备忘录定稿；
- 选定 R03【一张图看懂】后，严格按一刀狠定性标题 + skills/fast-remix/templates/ 暗黑克制 3:4 模板，调 scripts/render-card.sh 直接导出 1200×1600 高清成图，并配好“不硬提问、直给有用结论”的抖音外文案与今日标签。`,
      },
      {
        step: '05',
        title: '发完收工：登记今天发了哪几条',
        target: 'Antigravity',
        targetKind: 'agy',
        timing: '发完抖音后 1 分钟',
        hint: '发完抖音后，把今天发了几条、每条标题是什么发给 Antigravity，让它帮你登记到 1000 条总表里编号，并把今天改过的要求记下来。',
        prompt: `读取 brain/AGENTS.md 和 works/INDEX.md。
我今天已在抖音实际发布了以下作品（按发布先后顺序）：
[在这里随口报一下今天发了几条、分别是什么标题]
请帮我按全局唯一编号正式登记进 works/INDEX.md 和 brain/projects/douyin-1000.md；如果今天对话里有重复纠正过的要求，按夜间复盘规范整理到 brain/proposed/今天日期.md 待我审批。`,
      },
    ],
    // 三种最容易火的模板（红榜）
    redShells: [
      {
        code: 'R01',
        name: '一句话分享',
        format: '黑底备忘录 · 容易拿收藏',
        formula: '开头用 12～16 字直接说清楚能带来什么好处，换行直接贴上能复制用的提示词或操作方法。',
        win: '不用看长篇大论，3 秒就能拿到现成的好处，观众最愿意顺手收藏；外网高赞背书更有说服力。',
        avoid: '开头不要写三四十字的铺垫废话，说完好处直接换行给干货。',
      },
      {
        code: 'R02',
        name: '过来人拆台',
        format: '黑底备忘录 · 容易引共鸣',
        formula: '先说“大家都在吹的做法我也试过，结果踩坑了” → 拿出权威实测数据 → 打一个生活比喻 → 算清楚多费多少时间 → 最后 1 句加粗总结。',
        win: '先承认自己踩过坑，像朋友聊天不像说教；字数控制在 180～225 字、分 6 小段。',
        avoid: '不要居高临下教人做事，不要空谈大道理，必须写自己真实试过的细节。',
      },
      {
        code: 'R03',
        name: '一张图看懂',
        format: '黑底 3:4 对比图（1200×1600）',
        formula: '两行居中的直接结论标题 + 重画一张极简中文对比图 + 底部一句大白话结论（正文也直接给结论）。',
        win: '把大家心里模糊的感觉直接画成强烈对比，1 秒看懂；用本地模板 3 秒就能直接导出高清图。',
        avoid: '标题不要像行业报告一样冷冰冰，不要绕弯打文艺比喻，不要重复图里已有数字，全图不用黄色，正文不要硬提问。',
      },
    ],
    // 三条必须避开的坑（黑榜）
    blackRules: [
      {
        code: 'B01',
        label: '端着说话 / 只喊一小撮人',
        bad: '硬凹不自然的播音腔；标题一上来就只喊“宝妈必看”“女生经济独立”或只有程序员懂的偏门技术词。',
        defense: '小号不要一开头就把大部分路人劝退，要聊普通人都有共鸣的痛点，像平时聊天一样自然说话。',
        counter: '可以反着吐槽：为什么很多人用 AI 写完还是没人看？因为还在用十年前的老套口号。',
      },
      {
        code: 'B02',
        label: '居高临下说教 / 灌鸡汤',
        bad: '“不要喝奶茶”“一切都是最好的安排”“不学 AI 就会被淘汰”这种教人做人的废话。',
        defense: '没人刷抖音是为了挨骂听大道理；只讲自己亲手试过的真实体验和具体办法。',
        counter: '可以反着吐槽：劣质 AI 文章最爱干的事，就是居高临下教人做人、灌鸡汤。',
      },
      {
        code: 'B03',
        label: '不看热点，自顾自写日记',
        bad: '不看今天大家在聊什么，脑子里想到啥发啥（之前第 25 条就是这样，几乎没有互动）。',
        defense: '小号想有流量必须借当下热点或官方话题的东风，就算套模板写，也要挂上今天大家正在聊的话题。',
        counter: '可以反着聊：日更没流量不是不够努力，而是把抖音当朋友圈写，没看大家在关注什么。',
      },
    ],
    // 保留旧四系统用于兼容本浏览器已实践作品统计
    columns: [
      { name: '观点', role: '我对 AI 的真实反应' },
      { name: '尝鲜', role: '替你先玩新东西' },
      { name: '干货', role: '教程、测评、速查卡' },
      { name: '感受', role: '抓日常微小困惑' },
    ],
    desires: [
      { name: '懒', heart: '能少干就少干', hook: '直接复制就能用' },
      { name: '怕', heart: '怕落后、怕吃亏、怕踩坑', hook: '别人吹爆的做法其实最坑' },
      { name: '贪', heart: '省钱、白嫖、花小钱办大事', hook: '把顶级 AI 打成白菜价' },
      { name: '面子', heart: '拿出去显得懂行厉害', hook: '一张图看懂行业差距' },
      { name: '爽 / 好奇', heart: '没见过的强烈对比效果', hook: '3 秒出图省掉半天功夫' },
      { name: '被说中', heart: '心里模糊的感受被点破', hook: '绝大多数 AI 应用只是次抛' },
    ],
  };
  // ===== 内容配置到此为止 =====

  const SEEN_KEY = 'strategy-board-last-seen';   // 记录今天是否已自动展示过看板
  const CREATION_KEY = 'creation-workbench-v1';  // 创作工作台的数据，只读
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = () => dayKey(new Date());
  const resolvePrompt = text => String(text || '').replace(/今天日期/g, today());

  let activeTab = 'launchpad';

  function latestUpgrade() {
    try {
      const db = JSON.parse(localStorage.getItem(CREATION_KEY) || 'null');
      return (Array.isArray(db?.analysis) ? db.analysis : [])
        .filter(a => (a.status || '待用') === '待用' && String(a.upgrade || '').trim())
        .sort((a, b) => String(b.updated || b.created || '').localeCompare(String(a.updated || a.created || '')))[0]?.upgrade || '';
    } catch (_) { return ''; }
  }

  function progress() {
    let done = 0, todayDone = 0;
    const byColumn = Object.fromEntries(STRATEGY.columns.map(c => [c.name, 0]));
    try {
      const db = JSON.parse(localStorage.getItem(CREATION_KEY) || 'null');
      (db && Array.isArray(db.short) ? db.short : []).forEach(x => {
        if ((x.practiceStatus || (x.status === '已发布' ? '已实践' : '待实践')) !== '已实践') return;
        done++;
        const column = ({ '想法观察': '观点', '新东西上手': '尝鲜', '痛点解法': '干货', '深度内容': '干货', '文章': '拆解' })[x.column] || x.column;
        if (column && column in byColumn) byColumn[column]++;
        const at = x.practicedAt ? new Date(x.practicedAt) : null;
        if (at && !Number.isNaN(at.getTime()) && dayKey(at) === today()) todayDone++;
      });
    } catch (_) { /* 读不到就按 0 显示 */ }
    const start = new Date(STRATEGY.startDate + 'T00:00:00');
    const day = Math.max(1, Math.floor((Date.now() - start.getTime()) / 86400000) + 1);
    const next = (Math.floor(STRATEGY.publishedCount / STRATEGY.checkpointEvery) + 1) * STRATEGY.checkpointEvery;
    const pct = Math.min(100, STRATEGY.publishedCount / STRATEGY.target * 100);
    return { done, todayDone, byColumn, day, next, pct };
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) { /* 降级到 execCommand */ }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    ta.remove();
    return ok;
  }

  function showToast(msg) {
    const root = document.getElementById('toastRoot');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 220); }, 2000);
  }

  function cardHtml(p) {
    return `<button class="north-star" type="button" data-ns-open title="打开每天 5 步口令和规则">
      <span class="ns-label">每天怎么干 · 快捷入口</span>
      <span class="ns-count">已发 <b>${E(STRATEGY.publishedCount)}</b> / ${STRATEGY.target} 条 · 目标每天 ${E(STRATEGY.perDay)}</span>
      <span class="ns-bar"><i style="width:${Math.max(2, p.pct).toFixed(1)}%"></i></span>
      <span class="ns-cta">打开今日步骤和口令 →</span>${latestUpgrade() ? `<span class="ns-upgrade"><strong>今天的升级点</strong> ${E(latestUpgrade())}</span>` : ''}
    </button>`;
  }

  function launchpadTabHtml() {
    const d = today();
    return `<div class="ns-panel" data-ns-panel="launchpad" ${activeTab === 'launchpad' ? '' : 'hidden'}>
      <div class="ns-banner">
        <div>
          <strong>每天按 01 → 05 顺序，点右侧黄色按钮复制口令，直接粘贴到新窗口就行</strong>
          <span>口令里的日期已自动填成今天（<code>${E(d)}</code>），不用手动改。</span>
        </div>
        <span class="ns-pill-date">今天 ${E(d)}</span>
      </div>
      <div class="ns-steps">
        ${STRATEGY.launchpad.map((item, idx) => `
          <article class="ns-step-card">
            <div class="ns-step-main">
              <div class="ns-step-head">
                <span class="ns-step-num">${E(item.step)}</span>
                <div class="ns-step-meta">
                  <h3>${E(item.title)}</h3>
                  <div class="ns-step-tags">
                    <span class="ns-badge ns-badge-${E(item.targetKind)}">发给 ${E(item.target)}</span>
                    <span class="ns-badge ns-badge-muted">${E(item.timing)}</span>
                  </div>
                </div>
                <button class="ns-copy-btn" type="button" data-ns-copy="${idx}">一键复制口令</button>
              </div>
              <p class="ns-step-hint">${E(item.hint)}</p>
              <details class="ns-prompt-box">
                <summary>查看发给 AI 的完整口令</summary>
                <pre><code>${E(resolvePrompt(item.prompt))}</code></pre>
              </details>
            </div>
          </article>
        `).join('')}
      </div>
    </div>`;
  }

  function strategyTabHtml(p) {
    return `<div class="ns-panel" data-ns-panel="strategy" ${activeTab === 'strategy' ? '' : 'hidden'}>
      <section class="ns-sec ns-progress">
        <div class="ns-progress-head">
          <span>已实际发布 <b>${E(STRATEGY.publishedCount)}</b> / ${STRATEGY.target} 条（新流程从${E(STRATEGY.systemStartNo)}开始算）</span>
          <span>目标：<strong>每天 ${E(STRATEGY.perDay)}</strong> · 更新于 ${E(STRATEGY.lastUpdated)}</span>
        </div>
        <span class="ns-bar big"><i style="width:${Math.max(2, p.pct).toFixed(1)}%"></i></span>
        <div class="ns-progress-sub">
          <span>最看重的数据：${E(STRATEGY.metrics)}</span>
          <span>下一次集中复盘：第 ${p.next} 条</span>
        </div>
      </section>

      <section class="ns-sec">
        <h2>每天内容的两个来源</h2>
        <div class="ns-two-col">
          ${STRATEGY.gears.map(g => `
            <div class="ns-card">
              <div class="ns-card-top">
                <span class="ns-tag-accent">${E(g.badge)}</span>
                <span class="ns-card-cadence">${E(g.cadence)}</span>
              </div>
              <h3>${E(g.title)}</h3>
              <p class="ns-card-desc">${E(g.summary)}</p>
              <ul class="ns-list">${g.points.map(pt => `<li>${E(pt)}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="ns-sec">
        <h2>发出去的两种形式（统一黑底风格，都计入 1000 条）</h2>
        <div class="ns-two-col">
          ${STRATEGY.formats.map(f => `
            <div class="ns-card ns-card-format">
              <div class="ns-card-top">
                <span class="ns-tag-dark">${E(f.tag)}</span>
                <span class="ns-card-cadence">${E(f.shells)}</span>
              </div>
              <h3>${E(f.title)}</h3>
              <ul class="ns-list">${f.specs.map(sp => `<li>${E(sp)}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      </section>

      <div class="ns-cols">
        <section class="ns-sec">
          <h2>核心原则</h2>
          <ul class="ns-list">${STRATEGY.principles.map(s => `<li>${E(s)}</li>`).join('')}</ul>
        </section>
        <section class="ns-sec">
          <h2>四条不能碰的红线</h2>
          <ul class="ns-list ns-rules">${STRATEGY.rules.map(s => `<li>${E(s)}</li>`).join('')}</ul>
        </section>
      </div>

      <details class="ns-legacy-box">
        <summary>备查：六种吸引人的点 &amp; 本浏览器已记录的栏目条数（共 ${p.done} 条）</summary>
        <div class="ns-legacy-body">
          <div class="ns-columns ns-columns-4">
            ${STRATEGY.columns.map(c => `<div class="ns-column" data-system="${E(c.name)}"><div class="ns-column-head"><b>${E(c.name)}</b><span>${p.byColumn[c.name]} 条</span></div><em>${E(c.role)}</em></div>`).join('')}
          </div>
          <div class="ns-desires" style="margin-top:12px;">
            ${STRATEGY.desires.map(d => `<div class="ns-desire"><b>${E(d.name)}</b><span>${E(d.heart)}</span><em>「${E(d.hook)}」</em></div>`).join('')}
          </div>
        </div>
      </details>
    </div>`;
  }

  function redBlackTabHtml() {
    return `<div class="ns-panel" data-ns-panel="redblack" ${activeTab === 'redblack' ? '' : 'hidden'}>
      <section class="ns-sec" style="margin-top:0;">
        <h2>🔴 三种最容易火的模板（红榜）</h2>
        <div class="ns-shell-grid">
          ${STRATEGY.redShells.map(r => `
            <article class="ns-shell-card">
              <div class="ns-shell-head">
                <span class="ns-code-red">${E(r.code)}</span>
                <div>
                  <h3>${E(r.name)}</h3>
                  <span class="ns-shell-fmt">${E(r.format)}</span>
                </div>
              </div>
              <div class="ns-shell-block">
                <label>怎么写</label>
                <p>${E(r.formula)}</p>
              </div>
              <div class="ns-shell-block">
                <label>为什么好用</label>
                <p>${E(r.win)}</p>
              </div>
              <div class="ns-shell-block ns-shell-avoid">
                <label>注意别踩坑</label>
                <p>${E(r.avoid)}</p>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="ns-sec">
        <h2>⚫ 三条必须避开的坑（黑榜）</h2>
        <div class="ns-black-list">
          ${STRATEGY.blackRules.map(b => `
            <article class="ns-black-card">
              <div class="ns-black-head">
                <span class="ns-code-black">${E(b.code)}</span>
                <strong>${E(b.label)}</strong>
              </div>
              <p class="ns-black-bad"><span>坏例子：</span>${E(b.bad)}</p>
              <p class="ns-black-def"><span>避坑要求：</span>${E(b.defense)}</p>
              <p class="ns-black-counter"><span>反着写思路：</span>${E(b.counter)}</p>
            </article>
          `).join('')}
        </div>
      </section>
    </div>`;
  }

  function boardHtml(p) {
    return `<div class="ns-overlay" role="dialog" aria-modal="true" aria-label="每天执行清单与规则">
      <div class="ns-board">
        <div class="ns-header">
          <div class="ns-top">
            <span>抖音「AI不难用」· 每天执行清单</span>
            <span>已发 <b>${E(STRATEGY.publishedCount)} / ${STRATEGY.target}</b> 条 · 目标每天 ${E(STRATEGY.perDay)}</span>
          </div>
          <h1 class="ns-title">${E(STRATEGY.name)}</h1>
          <div class="ns-tabs" role="tablist">
            <button class="ns-tab ${activeTab === 'launchpad' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'launchpad'}" data-ns-tab="launchpad">1. 每天 5 步口令（一键复制）</button>
            <button class="ns-tab ${activeTab === 'strategy' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'strategy'}" data-ns-tab="strategy">2. 目标与规则（${E(STRATEGY.publishedCount)}/${STRATEGY.target}）</button>
            <button class="ns-tab ${activeTab === 'redblack' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'redblack'}" data-ns-tab="redblack">3. 三种模板与避坑清单</button>
          </div>
        </div>

        <div class="ns-body">
          ${launchpadTabHtml()}
          ${strategyTabHtml(p)}
          ${redBlackTabHtml()}
        </div>

        <div class="ns-actions">
          <button class="btn primary big" type="button" data-ns-close>关掉，回工作台</button>
          <span class="ns-tip">每天第一次打开会自动弹出 · 平时点左上角卡片打开 · 按 Esc 关闭</span>
        </div>
      </div>
    </div>`;
  }

  function switchTab(tab) {
    const ov = document.querySelector('.ns-overlay');
    if (!ov) return;
    activeTab = tab;
    ov.querySelectorAll('[data-ns-tab]').forEach(btn => {
      const on = btn.dataset.nsTab === tab;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    ov.querySelectorAll('[data-ns-panel]').forEach(panel => {
      panel.hidden = panel.dataset.nsPanel !== tab;
    });
    const board = ov.querySelector('.ns-board');
    if (board) board.scrollTop = 0;
  }

  function openBoard(defaultTab = 'launchpad') {
    if (document.querySelector('.ns-overlay')) {
      switchTab(defaultTab);
      return;
    }
    activeTab = defaultTab;
    document.body.insertAdjacentHTML('beforeend', boardHtml(progress()));
    const ov = document.querySelector('.ns-overlay');
    requestAnimationFrame(() => ov.classList.add('show'));
    const closeBtn = ov.querySelector('[data-ns-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    ov.querySelector('.ns-board').scrollTop = 0;
    try { localStorage.setItem(SEEN_KEY, today()); } catch (_) {}
  }

  function closeBoard() {
    const ov = document.querySelector('.ns-overlay');
    if (!ov) return;
    ov.classList.remove('show');
    setTimeout(() => ov.remove(), 260);
  }

  // 侧栏卡片：两个工作台都挂一份；创作工作台会整体重绘，所以用观察器补挂
  let lastKey = '';
  function mount() {
    const p = progress();
    const key = `${STRATEGY.publishedCount}|${p.done}|${p.todayDone}|${p.day}|${latestUpgrade()}`;
    document.querySelectorAll('.sidebar').forEach(sb => {
      const brand = sb.querySelector('.brand');
      if (!brand) return;
      const card = sb.querySelector('.north-star');
      if (!card) brand.insertAdjacentHTML('afterend', cardHtml(p));
      else if (key !== lastKey) card.outerHTML = cardHtml(p);
    });
    lastKey = key;
    mountEditHint();
  }

  // 创作工作台编辑短线时，在正文上方提示三条检查项
  function mountEditHint() {
    const edit = document.querySelector('#creativeApp .cw-edit');
    if (!edit || !edit.querySelector('[data-field="practiceStatus"]') || edit.querySelector('.ns-check')) return;
    const body = edit.querySelector('[data-field="body"]');
    const field = body && body.closest('.field');
    if (!field) return;
    const tips = [
      '① 备忘录一张图一屏看完（180～220 字 / 只加粗 1 句）',
      '② 对比图标题直接下结论（不写报告腔、不绕弯子）',
      '③ 不端着、不说教、要挂当下热点',
    ];
    field.insertAdjacentHTML('beforebegin', `<div class="ns-check"><span class="ns-check-title">发前自检</span>${tips.map(t => `<span>${E(t)}</span>`).join('')}${latestUpgrade() ? `<span><strong>今天的升级点：</strong>${E(latestUpgrade())}</span>` : ''}</div>`);
  }

  let queued = false;
  const schedule = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; mount(); }); };
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('storage', schedule);
  window.addEventListener('focus', schedule);

  document.addEventListener('click', async ev => {
    const copyBtn = ev.target.closest('[data-ns-copy]');
    if (copyBtn) {
      const idx = Number(copyBtn.dataset.nsCopy);
      const item = STRATEGY.launchpad[idx];
      if (!item) return;
      const ok = await copyText(resolvePrompt(item.prompt));
      if (ok) {
        const orig = copyBtn.dataset.origText || copyBtn.textContent;
        copyBtn.dataset.origText = orig;
        copyBtn.textContent = '✓ 已复制口令';
        copyBtn.classList.add('copied');
        showToast(`已复制第 ${item.step} 步口令（发给 ${item.target}）`);
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(() => {
          copyBtn.textContent = orig;
          copyBtn.classList.remove('copied');
        }, 1800);
      } else {
        showToast('复制失败，请点开下方“查看发给 AI 的完整口令”手动复制');
      }
      return;
    }
    const tabBtn = ev.target.closest('[data-ns-tab]');
    if (tabBtn) { switchTab(tabBtn.dataset.nsTab); return; }
    if (ev.target.closest('[data-ns-open]')) { openBoard('launchpad'); return; }
    if (ev.target.closest('[data-ns-close]') || ev.target.classList.contains('ns-overlay')) closeBoard();
  });

  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && document.querySelector('.ns-overlay')) {
      ev.stopPropagation();
      closeBoard();
    }
  }, true);

  mount();
  let seen = '';
  try { seen = localStorage.getItem(SEEN_KEY) || ''; } catch (_) {}
  if (seen !== today()) setTimeout(() => openBoard('launchpad'), 350);
})();
