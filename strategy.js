/* 每天执行清单 & 标题/红黑榜看板：把「每天 4 步口令」「起标题速查」「红黑榜 R01–R07 & B01–B05」「进度与实测复盘」钉在双工作台侧栏，每天首次打开自动弹出。
   只读展示，不改动经验数据（experience-workbench-data-v1）和创作数据（creation-workbench-v1）。 */
(() => {
  'use strict';

  // ===== 内容配置（改这里）=====
  const STRATEGY = {
    publishedCount: 37,
    nextNo: '0038',
    lastUpdated: '2026-12-10',
    name: '每天怎么发 5～10 条（先定标题，再批量出稿）',
    target: 1000,
    perDay: '5～10 条',
    startDate: '2026-11-26',
    checkpointEvery: 100,
    metrics: '第一句话点击率（播放量）+ 点赞/评论互动（满意 80% 就发）',

    // Tab 1：每天 4 步口令（发给 AI 的原文保持准确路径与指令，界面说明用大白话）
    launchpad: [
      {
        step: '01',
        title: '查低粉爆款的第一句话 + 挑 2 个今天能连打的热话题',
        target: 'Codex',
        targetKind: 'codex',
        timing: '每天最多做 1 次',
        hint: '先确保 ego lite 浏览器已打开（没开就双击 briefs/open-radar.command），点右侧复制发给 Codex。它会去抓 8～10 条小号高赞爆款的开头第一句话，并给你挑出今天最值得“一鱼三吃”的 2 个热话题和标签。',
        prompt: `请先读取 /Users/curry/Projects/AI不难用-1000条创作实验 下的 brain/facts.md、brain/voice.md、skills/topic-radar/SKILL.md 和 skills/fast-remix/SKILL.md。
使用 Ego 浏览器插件只读巡检已打开的 /Applications/ego lite.app（禁调默认 Chrome、禁点蝉妈妈达人详情扣额度、禁碰时政娱乐），按最新「抖音版 BlueV 雷达」抓取今日弹药：
1. 【抓低粉爆款第一句话（BlueV Viral）】：在抖音热点宝「热门视频/低粉爆款（科技科普 · 近1～3天）」及抖音搜索核心 AI 词（一天/一周内高赞）中，扒回 8～10 条低粉高赞爆款的「第一句话/标题原句 + 点赞评论数」，分析今天算法最买账哪种开头钩子；
2. 【抓今日热话题与剪刀差数据（BlueV Topics）】：扫热点宝科技科普飙升话题榜前 5、巨量算数实时/飙升科技词、蝉妈妈科普/财经黑马榜前 10，并检索配套权威数据或争议实测；
3. 【输出 2 个“一鱼三吃”母话题方案】：结合有效官方激励话题，挑出今天最值得连打的 2 个热门话题（每个话题给出换 2～3 种母壳 R01/R02/R03 的切角线索）。
相关截图存至 briefs/today/radar-今天日期/，报告写入 briefs/today/radar-今天日期/summary.md，并同步生成 briefs/today/今天日期-今日标签池.md（严格区分页面原始事实与创作建议，严禁编造数据）。`,
      },
      {
        step: '02',
        title: '先挑标题（5 选 1）+ 用 2 个热话题批量出 5 条',
        target: 'Antigravity',
        targetKind: 'agy',
        timing: '主力出稿窗口',
        hint: '把口令发给 Antigravity：先用 2 个热话题排出 5～6 条计划（同一个话题换 2～3 种模板打）；每条动笔前先给你 5 个带悬念的标题挑 1 个，挑完再直接出备忘录或 3:4 黑底对比图。',
        prompt: `请按顺序完整读取：
1. brain/me.md、brain/voice.md、brain/facts.md、brain/taste.md、brain/red-black.md
2. skills/fast-remix/SKILL.md
3. briefs/today/ 下今天的 radar summary 与今日标签池

进入【一鱼三吃 · 标题先行批量生产模式】：
1. 先从今天报告里帮我敲定 2 个核心热话题，排出一份 5～6 条的「一鱼三吃」作战清单（同一个话题分别换 R01 一句话分享 / R02 过来人拆台 / R03 暗黑 3:4 一张图看懂连打）；
2. 【铁律】每做一条前，必须先按 brain/voice.md 的 4 大高胜率钩子（结合今天抓回的低粉爆款句式）给我 5 个带悬念缺口的「第一句话/标题」（10～13字，绝不把结论说死）；
3. 我挑中标题并补半句真体验后：备忘录直接出一屏定稿；暗黑 3:4 对比图直接套 skills/fast-remix/templates/ 调 scripts/render-card.sh 导出 1200×1600 PNG，配好直给结论的外文案与今日标签。`,
      },
      {
        step: '03',
        title: '隔天贴播放量截图：登记编号 + 淘汰废标题',
        target: 'Antigravity',
        targetKind: 'agy',
        timing: '隔 1～2 天做 1 次',
        hint: '截一张抖音主页九宫格播放量图发给 Antigravity，让它顺手把新发的作品登记进总表编号，并直接告诉你哪句标题跑赢了、哪句垫底了、以后怎么避开。',
        prompt: `读取 brain/voice.md、brain/taste.md 和 works/INDEX.md。
这是我最新已发布作品的主页播放量截图：
1. 先按图片上的编号/顺序把新作品标题与当前播放量归档进 works/INDEX.md；
2. 重点对比本批作品的「第一句话（标题）」，告诉我哪几句跑赢了均值、赢在哪个钩子，哪几句垫底、犯了什么病，并把新验证的高点击/低点击标题原句提案更新到 brain/voice.md 或 brain/proposed/今天日期.md。`,
      },
      {
        step: '04',
        title: '平时刷抖音：随手丢图练网感（可选）',
        target: 'Antigravity',
        targetKind: 'agy',
        timing: '随时消遣 · 只拆不写',
        hint: '平时刷到小号爆款截图随手丢给 Antigravity，说说你猜它为什么火，它用 2～3 句话总结好开头和人性需求存进红黑榜，不塞草稿打断你。',
        prompt: `读取 brain/red-black.md 和 skills/fast-remix/SKILL.md。
进入【红黑榜练网感模式】：我随手丢刷到的低粉爆款截图 + 我猜它为什么火，你用 2～3 句话拆透它的「第一句话钩子」和「人性需求×关键词」登记进 brain/red-black.md，不塞草稿、不强求硬套。`,
      },
    ],

    // Tab 2：第一句话定 80% 生死（同步自 brain/voice.md）
    titleRule: {
      headline: '同样版式只换第一句话，播放能差 10～16 倍（9904 vs 603、6265 vs 632）',
      sub: '铁律：10～13 字、站普通观众得失视角、留半个悬念缺口。每写一条必须先出 5 个标题挑 1 个，再写正文。',
      goodHooks: [
        {
          no: '钩子 1',
          name: '亲测翻车 / 死心悬念',
          desc: '先抛出自己亲手试完后的强烈情绪或惨痛结果，但不说具体怎么翻的，勾人点进来看原因。',
          examples: [
            { title: '试完 AI 全自动，我彻底死心了', stat: '6265 播（昨日最高）' },
          ],
        },
        {
          no: '钩子 2',
          name: '痛点找平替 / 省事占便宜',
          desc: '戳中大家正在头疼的麻烦或用不上的门槛，直接告诉他“我找到了更省事的替代方案”。',
          examples: [
            { title: '抖音 CLI 昙花一现，我找了个平替', stat: '4149 播' },
            { title: '做抖音最烦的活，全给 AI 了', stat: '1630 赞 / 1002 藏' },
          ],
        },
        {
          no: '钩子 3',
          name: '偷窥暗规则 / 反差狠数字',
          desc: '用“暗规则”“绝大多数”“活不过 30 天”制造信息差或强烈反差，让人忍不住想确认自己中没中招。',
          examples: [
            { title: '表达高手的十条暗规则', stat: '9904 播（历史标杆）' },
            { title: '绝大多数 AI 应用根本活不过 30 天', stat: '2223 播' },
          ],
        },
        {
          no: '钩子 4',
          name: '普通人切身利益疑问',
          desc: '替普通人问出他心里本来就想问、跟自己装备/钱包直接挂钩的问题。',
          examples: [
            { title: '老电脑也能玩 AI 吗？', stat: '4792 播' },
          ],
        },
      ],
      badHooks: [
        {
          tag: '死穴 1 · 632 播教训',
          name: '把结论说死 + 站生产者视角',
          example: '《人人都能用 AI 量产，「做出来」已经不值钱了》',
          stat: '0036 · 仅 632 播',
          why: '像总结陈词一样把答案全说完了，没有点开的悬念；而且站在创作者/行业视角说话，普通观众觉得跟我没关系。',
        },
        {
          tag: '死穴 2 · 603 播教训',
          name: '干巴说明书 / 老师上课式提问',
          example: '《AI 听不懂，问题在哪？》',
          stat: '0031 · 仅 603 播（比同版式 9904 播低 16 倍）',
          why: '像教程目录或老师点名提问，既没有切身利益钩子，也没有好奇缺口，路人一眼划走。',
        },
      ],
      extraAvoid: '同时避开：冷冰冰的行业报告腔（如“装了 100 个 AI 应用，一个月后只剩不到 1 个”）和绕弯子的文艺比喻（如“99% 的 AI 神器成了电子健身卡”）。',
    },

    // Tab 3：红榜 R01–R07（人性需求 × 特征关键词索引）
    redShells: [
      {
        code: 'R01',
        name: '一句话分享',
        status: '常驻模板（已发 1 条）',
        statusKind: 'active',
        sample: '外网提示词单图（3660赞 / 3626藏）',
        need: '贪便宜 / 懒省事（3 秒白捡现成工具）',
        keywords: ['#零阅读成本', '#拿来即用', '#广告语砸脸', '#冲高收藏'],
        formula: '开头 12～16 字直接说清最爽的一个好处，换行直接贴能复制的提示词/开关，不写废话铺垫。',
        aiAngle: '所有好用的提示词、指令、开关统一用这个模板直出。',
      },
      {
        code: 'R02',
        name: '过来人拆台',
        status: '常驻模板（已发 1 条）',
        statusKind: 'active',
        sample: '黄仁勋谈废除末位淘汰',
        need: '防被割 / 听真话（烦透吹牛说教，想听踩坑实话）',
        keywords: ['#反常识拆台', '#零爹味认错', '#算返工傻账', '#冲信任评论'],
        formula: '先说“我也跟风试过但踩坑了” → 拿出权威实测 → 打一个生活比喻 → 算清多费多少时间 → 1 句加粗总结。',
        aiAngle: '拆穿大家跟风吹捧但真干活很坑的 AI 玩法（已发《试完 AI 全自动，我彻底死心了》6265 播）。',
      },
      {
        code: 'R03',
        name: '一张图看懂',
        status: '常驻模板（已发 2 条）',
        statusKind: 'active',
        sample: 'FT 对比图 & 本号历史爆款（5560赞）',
        need: '模糊痛感被一眼证实（替我说出心里话）',
        keywords: ['#1秒替千字', '#痛感具象化', '#一刀定性', '#暗黑3x4卡'],
        formula: '黑底 3:4 对比图：两行居中带悬念/狠定性标题 + 极简重绘中文对比图 + 底部大白话结论（外文案直接给结论）。',
        aiAngle: '有权威真实数据反差时用本地模板 3 秒出图（注意标题留悬念、站普通人视角）。',
      },
      {
        code: 'R04',
        name: '不信邪自测闯关',
        status: '待用',
        statusKind: 'ready',
        sample: '豆包播报听写汉字（39.7万赞 / 160.4万转）',
        need: '低门槛好胜心 + 拉朋友下水（社交考卷欲）',
        keywords: ['#零门槛参与', '#不信邪自测', '#社交考卷', '#冲裂变转发'],
        formula: '极简场景让观众以为很简单，结果一测就翻车，不信邪看到底并转发给朋友考他。',
        aiAngle: '豆包生活陪练玩法，或 3 秒自测卡“哪段是 AI 写的 / 你哪项能力被 AI 养废了”。',
      },
      {
        code: 'R05',
        name: '神类比黑话词典',
        status: '待用',
        statusKind: 'ready',
        sample: '婚姻 = 炒股 列表（1.9万赞 / 2.9万转）',
        need: '纯找乐子 / 自嘲消遣（不想上课，只想看神吐槽）',
        keywords: ['#好玩不费脑', '#跨界神类比', '#自嘲嘴替', '#冲好友转发'],
        formula: '顶部一个脑洞大等式（A = B）+ 15～20 行左列日常状态 = 右列红绿标签神吐槽（可直接用黑底 3:4 模板）。',
        aiAngle: '黑底 3:4 图做《用 AI 干活 = 带实习生》或《各大模型性格 = 职场同事人设》。',
      },
      {
        code: 'R06',
        name: '3 秒吃瓜 / 惨痛故事钩',
        status: '待用',
        statusKind: 'ready',
        sample: '原创控诉 AI（8470赞）+ 月亏百万（2847赞）',
        need: '窥私吃瓜 / 看别人栽跟头避险',
        keywords: ['#吃瓜猎奇', '#惨痛数字', '#行业嘴替', '#前3秒锁完播'],
        formula: '第一句话零寒暄直砸冲突：[极短时间 + 亏掉/搞砸的具体数字] 或 “AI 时代做 XX 太难了”。',
        aiAngle: '自己在 AI 订阅/折腾上真交过的冤枉钱账单，或 AI 洗稿泛滥下写原创真话的真实处境。',
      },
      {
        code: 'R07',
        name: '30 秒平替三卖点',
        status: '待用（出镜优先）',
        statusKind: 'video',
        sample: '29 秒出镜推 Grokbot（2.9万赞 / 1.9万藏）',
        need: '怕掉队又怕折腾 / 求零门槛抄近道',
        keywords: ['#求平替活路', '#零折腾门槛', '#3点直给卖点', '#出镜冲粉藏'],
        formula: '“用不上高门槛 A/B 的，一定要试 C” + 1-2-3 一口气讲完网络/付费/省事三个大白话卖点（30 秒收工）。',
        aiAngle: '真人出镜首选：测到低门槛真香工具/平替时，30 秒直接讲透 3 个最省事的点。',
      },
    ],

    // 黑榜 B01–B05（避坑清单）
    blackRules: [
      {
        code: 'B01',
        label: '端着说话 / 只喊一小撮人',
        bad: '硬凹播音腔；开口只喊“宝妈必看”“女生经济独立”或只有程序员懂的偏门词。',
        defense: '小号别一开头把路人盘劝退，要聊普通人都有共鸣的痛点，像聊天一样说话。',
      },
      {
        code: 'B02',
        label: '居高临下说教 / 灌鸡汤',
        bad: '“不要喝奶茶”“一切都是最好的安排”“不学 AI 就会被淘汰”等教人做人的废话。',
        defense: '没人刷抖音是为了挨骂听大道理；只讲自己亲手试过的体验和具体办法。',
      },
      {
        code: 'B03',
        label: '不看热点，自顾自写日记',
        bad: '不看今天大家在聊什么，脑子里想到啥发啥（0025 仅 30 赞 0 评论）。',
        defense: '小号破圈必须借当下热点或官方话题东风，哪怕套模板也要挂今天的热词。',
      },
      {
        code: 'B04',
        label: '拖沓寒暄 / 自我感动汇报',
        bad: '慢吞吞开头“太开心了，终于有 100 粉丝了……”。',
        defense: '陌生路人 0.5 秒没看到好处或悬念就划走，第一句直接抛结果/反差，进度只放末尾落款。',
      },
      {
        code: 'B05',
        label: '没结果硬当导师 / 空讲道理',
        bad: '自己刚起步就居高临下“教大家怎么做自媒体”，满嘴空洞方法论。',
        defense: '严守“亲手实测玩家”视角，只摆自己刚测的数据和真实经历，绝不装导师。',
      },
    ],

    // Tab 4：0033～0037 最新实测播放复盘（同步自 works/INDEX.md）
    recentWorks: [
      { no: '0035', date: '12-09', title: '试完 AI 全自动，我彻底死心了', fmt: '备忘录 (R02)', views: '6265 播', level: 'top', note: '当日最高！第一人称惨痛故事悬念钩' },
      { no: '0033', date: '12-09', title: '抖音 CLI 昙花一现，我找了个平替', fmt: '备忘录', views: '4149 播', level: 'good', note: '连续剧二段击 + 痛点平替利益钩' },
      { no: '0034', date: '12-09', title: '四句话，逼 AI 给你提效 100 倍', fmt: '备忘录 (R01)', views: '2865 播', level: 'mid', note: '直给好处钩，阅读成本归零' },
      { no: '0037', date: '12-09', title: '绝大多数 AI 应用根本活不过 30 天', fmt: '暗黑3:4图 (R03)', views: '2223 播', level: 'mid', note: '反差狠数字 + 贴近普通人装 App 体感' },
      { no: '0036', date: '12-09', title: '人人都能用 AI 量产「做出来」已经不值钱了', fmt: '暗黑3:4图 (R03)', views: '632 播', level: 'low', note: '垫底复盘：结论说满缺悬念 + 偏生产者视角' },
    ],

    // 四步循环简表
    loopSteps: [
      { step: '① 扒低粉爆款第一句话', desc: 'Codex 每天 1 次扫热点宝低粉爆款和抖音热搜，扒回 8～10 条小号高赞标题原句，不学大V靠老粉硬推的平庸标题。' },
      { step: '② 2 个热话题“一鱼三吃”', desc: '不东一榔头西一棒子，每天锁定 2 个真热话题，每个话题换 2～3 种模板（R01/R02/R03）连打，直接撑起 5～6 条日更。' },
      { step: '③ 标题 5 选 1 再批量出稿', desc: '每条先出 5 个 10～13 字带悬念标题挑 1 个，挑完再填正文（一屏备忘录或 1200×1600 暗黑 3:4 对比图）。' },
      { step: '④ 隔天九宫格优胜劣汰', desc: '隔 1～2 天贴一张主页播放量截图，自动登记总表编号，留下高播放标题句式、淘汰 600 播废标题。' },
    ],

    formats: [
      {
        tag: '形式一 · 黑底备忘录',
        title: '单张一屏黑底备忘录截图',
        specs: [
          '严格一张图一屏看完（绝不放两张图）',
          '标题 10～13 字留悬念；正文 180～220 字、6 短段',
          '全文只加粗 1 句核心判断，末尾落款「— 写完 1000 条 AI 观察 · XX/1000」',
        ],
      },
      {
        tag: '形式二 · 黑底对比图',
        title: '黑底 3:4「一张图看懂」对比图',
        specs: [
          '固定 3:4（1200×1600）黑底配色，与备忘录主页统一',
          '两行居中标题（去末尾逗号、无黄色、柔珊瑚红 #E85D56）',
          '重绘极简中文对比图替观众算好倍数；外文案直接给结论不硬问',
        ],
      },
    ],

    rules: [
      '不碰政治：军事、时政等敏感内容一律剔除。',
      '不吹牛、不造假：数据必须有真实出处，个人经历零虚构。',
      '不攻击同行：绝不点名拉踩具体博主；可对大厂动作、AI 工具和行业现象客观说真话。',
      '不用违禁/限流词：禁用“搞钱”等易限流表达，防止连累整号流量。',
    ],

    // 保留旧四系统用于兼容本浏览器已实践作品统计
    columns: [
      { name: '观点', role: '我对 AI 的真实反应' },
      { name: '尝鲜', role: '替你先玩新东西' },
      { name: '干货', role: '教程、测评、速查卡' },
      { name: '感受', role: '抓日常微小困惑' },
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
    return `<button class="north-star" type="button" data-ns-open title="打开每天 4 步口令与起标题速查">
      <span class="ns-label">每天怎么干 · 快捷入口</span>
      <span class="ns-count">已发 <b>${E(STRATEGY.publishedCount)}</b> / ${STRATEGY.target} · 下条 <b>${E(STRATEGY.nextNo)}</b></span>
      <span class="ns-bar"><i style="width:${Math.max(2, p.pct).toFixed(1)}%"></i></span>
      <span class="ns-cta">打开 4 步口令 &amp; 标题速查 →</span>${latestUpgrade() ? `<span class="ns-upgrade"><strong>今天的升级点</strong> ${E(latestUpgrade())}</span>` : ''}
    </button>`;
  }

  function launchpadTabHtml() {
    const d = today();
    return `<div class="ns-panel" data-ns-panel="launchpad" ${activeTab === 'launchpad' ? '' : 'hidden'}>
      <div class="ns-banner">
        <div>
          <strong>每天按 01 → 04 顺序，点右侧黄色按钮复制口令，直接粘贴到新窗口就行</strong>
          <span>口令里的日期已自动填成今天（<code>${E(d)}</code>），不用手动改。记住铁律：先挑出好标题（5 选 1），再写正文。</span>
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

  function titlesTabHtml() {
    const t = STRATEGY.titleRule;
    return `<div class="ns-panel" data-ns-panel="titles" ${activeTab === 'titles' ? '' : 'hidden'}>
      <div class="ns-title-hero">
        <strong>🔥 第一句话定 80% 生死：${E(t.headline)}</strong>
        <span>${E(t.sub)}</span>
      </div>

      <section class="ns-sec">
        <h2>✅ 4 种已验证跑出 4000～9900 播放的高胜率标题写法</h2>
        <div class="ns-hook-grid">
          ${t.goodHooks.map(h => `
            <article class="ns-hook-card">
              <div class="ns-hook-top">
                <span class="ns-tag-accent">${E(h.no)}</span>
                <h3>${E(h.name)}</h3>
              </div>
              <p class="ns-hook-desc">${E(h.desc)}</p>
              <div class="ns-hook-examples">
                ${h.examples.map(ex => `
                  <div class="ns-example-row">
                    <span class="ns-example-title">《${E(ex.title)}》</span>
                    <span class="ns-stat-good">${E(ex.stat)}</span>
                  </div>
                `).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="ns-sec">
        <h2>❌ 2 类 600 播放死穴（起标题前先对照，犯了直接毙掉）</h2>
        <div class="ns-two-col">
          ${t.badHooks.map(b => `
            <article class="ns-dead-card">
              <div class="ns-dead-top">
                <span class="ns-tag-warn">${E(b.tag)}</span>
                <span class="ns-stat-bad">${E(b.stat)}</span>
              </div>
              <h3>${E(b.name)}</h3>
              <p class="ns-dead-ex">${E(b.example)}</p>
              <p class="ns-dead-why"><span>为什么没人点：</span>${E(b.why)}</p>
            </article>
          `).join('')}
        </div>
        <p class="ns-extra-avoid">${E(t.extraAvoid)}</p>
      </section>
    </div>`;
  }

  function redBlackTabHtml() {
    return `<div class="ns-panel" data-ns-panel="redblack" ${activeTab === 'redblack' ? '' : 'hidden'}>
      <section class="ns-sec" style="margin-top:0;">
        <h2>🔴 红榜 R01～R07 模板库（按「人性需求 × 特征关键词」直接挑）</h2>
        <div class="ns-rb-grid">
          ${STRATEGY.redShells.map(r => `
            <article class="ns-shell-card">
              <div class="ns-shell-head">
                <span class="ns-code-red">${E(r.code)}</span>
                <div class="ns-shell-title-wrap">
                  <div class="ns-shell-title-row">
                    <h3>${E(r.name)}</h3>
                    <span class="ns-status-pill ns-status-${E(r.statusKind)}">${E(r.status)}</span>
                  </div>
                  <span class="ns-shell-fmt">参考样本：${E(r.sample)}</span>
                </div>
              </div>
              <div class="ns-need-box">
                <span class="ns-need-label">人性需求</span>
                <strong>${E(r.need)}</strong>
                <div class="ns-kw-list">${r.keywords.map(k => `<span class="ns-kw">${E(k)}</span>`).join('')}</div>
              </div>
              <div class="ns-shell-block">
                <label>怎么写</label>
                <p>${E(r.formula)}</p>
              </div>
              <div class="ns-shell-block">
                <label>怎么用在 AI 选题上</label>
                <p>${E(r.aiAngle)}</p>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="ns-sec">
        <h2>⚫ 黑榜 B01～B05 避坑清单（写前自查，一条都别犯）</h2>
        <div class="ns-black-list">
          ${STRATEGY.blackRules.map(b => `
            <article class="ns-black-card">
              <div class="ns-black-head">
                <span class="ns-code-black">${E(b.code)}</span>
                <strong>${E(b.label)}</strong>
              </div>
              <p class="ns-black-bad"><span>坏例子：</span>${E(b.bad)}</p>
              <p class="ns-black-def"><span>避坑要求：</span>${E(b.defense)}</p>
            </article>
          `).join('')}
        </div>
      </section>
    </div>`;
  }

  function strategyTabHtml(p) {
    return `<div class="ns-panel" data-ns-panel="strategy" ${activeTab === 'strategy' ? '' : 'hidden'}>
      <section class="ns-sec ns-progress">
        <div class="ns-progress-head">
          <span>已实际发布 <b>${E(STRATEGY.publishedCount)}</b> / ${STRATEGY.target} 条 · 下一条正式编号 <b>${E(STRATEGY.nextNo)}</b></span>
          <span>目标：<strong>每天 ${E(STRATEGY.perDay)}</strong> · 更新于 ${E(STRATEGY.lastUpdated)}</span>
        </div>
        <span class="ns-bar big"><i style="width:${Math.max(2, p.pct).toFixed(1)}%"></i></span>
        <div class="ns-progress-sub">
          <span>核心看重：${E(STRATEGY.metrics)}</span>
          <span>下一次集中复盘：第 ${p.next} 条</span>
        </div>
      </section>

      <section class="ns-sec">
        <h2>📊 0033～0037 首日真实播放复盘（验证了“标题定 80% 生死”）</h2>
        <div class="ns-table-wrap">
          <table class="ns-review-table">
            <thead>
              <tr><th>编号</th><th>作品标题</th><th>形式</th><th>首日播放</th><th>复盘结论</th></tr>
            </thead>
            <tbody>
              ${STRATEGY.recentWorks.map(w => `
                <tr class="ns-row-${E(w.level)}">
                  <td><code>${E(w.no)}</code></td>
                  <td class="ns-td-title">${E(w.title)}</td>
                  <td class="ns-td-fmt">${E(w.fmt)}</td>
                  <td class="ns-td-views"><span class="ns-view-pill ns-view-${E(w.level)}">${E(w.views)}</span></td>
                  <td class="ns-td-note">${E(w.note)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="ns-sec">
        <h2>🔄 抖音版 BlueV 四步循环（怎么稳定日更 5～10 条）</h2>
        <div class="ns-loop-grid">
          ${STRATEGY.loopSteps.map(s => `
            <div class="ns-loop-card">
              <strong>${E(s.step)}</strong>
              <p>${E(s.desc)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <div class="ns-cols">
        <section class="ns-sec">
          <h2>发出去的两种黑底形式</h2>
          <div class="ns-stack">
            ${STRATEGY.formats.map(f => `
              <div class="ns-card ns-card-format">
                <div class="ns-card-top"><span class="ns-tag-dark">${E(f.tag)}</span></div>
                <h3>${E(f.title)}</h3>
                <ul class="ns-list">${f.specs.map(sp => `<li>${E(sp)}</li>`).join('')}</ul>
              </div>
            `).join('')}
          </div>
        </section>
        <section class="ns-sec">
          <h2>四条不能碰的红线</h2>
          <div class="ns-card">
            <ul class="ns-list ns-rules">${STRATEGY.rules.map(s => `<li>${E(s)}</li>`).join('')}</ul>
          </div>
          <details class="ns-legacy-box">
            <summary>备查：本浏览器四系统已实践统计（共 ${p.done} 条）</summary>
            <div class="ns-legacy-body">
              <div class="ns-columns ns-columns-2">
                ${STRATEGY.columns.map(c => `<div class="ns-column" data-system="${E(c.name)}"><div class="ns-column-head"><b>${E(c.name)}</b><span>${p.byColumn[c.name]} 条</span></div><em>${E(c.role)}</em></div>`).join('')}
              </div>
            </div>
          </details>
        </section>
      </div>
    </div>`;
  }

  function boardHtml(p) {
    return `<div class="ns-overlay" role="dialog" aria-modal="true" aria-label="每天执行清单与规则">
      <div class="ns-board">
        <div class="ns-header">
          <div class="ns-top">
            <span>抖音「AI不难用」· 每天执行清单（2026-12-10 升级版）</span>
            <span>已发 <b>${E(STRATEGY.publishedCount)} / ${STRATEGY.target}</b> · 下条 <b>${E(STRATEGY.nextNo)}</b></span>
          </div>
          <h1 class="ns-title">${E(STRATEGY.name)}</h1>
          <div class="ns-tabs" role="tablist">
            <button class="ns-tab ${activeTab === 'launchpad' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'launchpad'}" data-ns-tab="launchpad">1. 每天 4 步口令（一键复制）</button>
            <button class="ns-tab ${activeTab === 'titles' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'titles'}" data-ns-tab="titles">2. 起标题速查（定 80% 生死）</button>
            <button class="ns-tab ${activeTab === 'redblack' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'redblack'}" data-ns-tab="redblack">3. 红黑榜模板（R01–R07）</button>
            <button class="ns-tab ${activeTab === 'strategy' ? 'active' : ''}" type="button" role="tab" aria-selected="${activeTab === 'strategy'}" data-ns-tab="strategy">4. 进度与实测复盘（${E(STRATEGY.publishedCount)}/${STRATEGY.target}）</button>
          </div>
        </div>

        <div class="ns-body">
          ${launchpadTabHtml()}
          ${titlesTabHtml()}
          ${redBlackTabHtml()}
          ${strategyTabHtml(p)}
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
    const key = `${STRATEGY.publishedCount}|${STRATEGY.nextNo}|${p.done}|${p.todayDone}|${p.day}|${latestUpgrade()}`;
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

  // 创作工作台编辑短线时，在正文上方提示三条发前自检项
  function mountEditHint() {
    const edit = document.querySelector('#creativeApp .cw-edit');
    if (!edit || !edit.querySelector('[data-field="practiceStatus"]') || edit.querySelector('.ns-check')) return;
    const body = edit.querySelector('[data-field="body"]');
    const field = body && body.closest('.field');
    if (!field) return;
    const tips = [
      '① 先挑标题（5 选 1，10～13 字留悬念缺口）',
      '② 避开 600 播死穴（不说死结论、不干巴提问）',
      '③ 备忘录一屏 1 处加粗 / 3:4 黑底图无黄',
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
