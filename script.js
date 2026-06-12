// ── Side Float Panels (历史对话 / 虾详情) ─────────────────

const windowBody = document.querySelector('.window-body');

const historyPanel = document.getElementById('history-panel');
const agentDetailPanel = document.getElementById('agent-detail-panel');
const addSkillPanel = document.getElementById('add-skill-panel');
const btnHistory = document.getElementById('btn-history');
const btnAgentDetail = document.getElementById('btn-agent-detail');

const allSidePanels = [historyPanel, agentDetailPanel, addSkillPanel];
const allSideBtns = [btnHistory, btnAgentDetail];

// Track currently selected agent for agent-detail-panel
let currentSelectedAgent = {
  avatar: './icon/figma/6e7f35b4-698d-4cbc-8548-89e49d2d6816.png',
  name: '小天',
  desc: '开箱即用，越用越强，7x24不断线',
  agentKey: 'xiaotian',
};

// Skills for each agent
const AGENT_SKILLS = {
  xiaotian: [
    { name: '热点资讯自动汇总', icon: './icon/figma/c308e758-2811-46c3-9290-95da4a7d1345.png' },
    { name: '重复文件差异性对比', icon: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png' },
    { name: '图文素材自动匹配', icon: './icon/figma/4929ce66-3cb1-4b11-b265-7957898d4503.png' },
    { name: '定时提醒与任务管理', icon: './icon/figma/c308e758-2811-46c3-9290-95da4a7d1345.png' },
    { name: '本地设备控制', icon: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png' },
  ],
  xiaoxiaomi: [
    { name: '邮件智能撰写与回复', icon: './icon/figma/36873bbb-eb65-4178-83af-dbe0044be520.png' },
    { name: '会议纪要自动生成', icon: './icon/figma/c308e758-2811-46c3-9290-95da4a7d1345.png' },
    { name: '飞书文档协作管理', icon: './icon/figma/4929ce66-3cb1-4b11-b265-7957898d4503.png' },
    { name: '日程安排与提醒', icon: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png' },
    { name: '差旅报销单填写', icon: './icon/figma/36873bbb-eb65-4178-83af-dbe0044be520.png' },
    { name: '周报月报自动生成', icon: './icon/figma/c308e758-2811-46c3-9290-95da4a7d1345.png' },
  ],
  xialiuda: [
    { name: '旅行路线智能规划', icon: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png' },
    { name: '美食地图搜索', icon: './icon/figma/4929ce66-3cb1-4b11-b265-7957898d4503.png' },
    { name: '天气实时查询', icon: './icon/figma/c308e758-2811-46c3-9290-95da4a7d1345.png' },
    { name: '酒店比价推荐', icon: './icon/figma/36873bbb-eb65-4178-83af-dbe0044be520.png' },
    { name: '景点攻略生成', icon: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png' },
  ],
};

function updateAgentDetailPanel() {
  const detailAvatar = agentDetailPanel?.querySelector('.agent-detail-avatar');
  const detailName = agentDetailPanel?.querySelector('.agent-detail-name');
  const detailDesc = agentDetailPanel?.querySelector('.agent-detail-desc');
  if (detailAvatar) detailAvatar.src = currentSelectedAgent.avatar;
  if (detailName) detailName.textContent = currentSelectedAgent.name;
  if (detailDesc) detailDesc.textContent = currentSelectedAgent.desc;

  // Update skills list
  const skillList = agentDetailPanel?.querySelector('.skill-list');
  if (!skillList) return;
  const agentKey = currentSelectedAgent.agentKey || 'xiaotian';
  const skills = AGENT_SKILLS[agentKey] || AGENT_SKILLS.xiaotian;
  skillList.innerHTML = skills.map((s, i) =>
    `<div class="skill-item${i === 0 ? ' skill-item-highlight' : ''}">` +
    `<img class="skill-item-icon" src="${escapeHtml(s.icon)}" alt="" />` +
    `<span>${escapeHtml(s.name)}</span>` +
    `<div class="skill-item-remove">−</div>` +
    `</div>`,
  ).join('');
}

function openSidePanel(panel, btn) {
  allSidePanels.forEach(p => {
    if (p !== panel) p.classList.remove('open');
  });
  allSideBtns.forEach(b => {
    if (b !== btn) b?.classList.remove('is-active');
  });

  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
    btn?.classList.remove('is-active');
  } else {
    // Update agent detail panel content before opening
    if (panel === agentDetailPanel) updateAgentDetailPanel();
    panel.classList.add('open');
    btn?.classList.add('is-active');
  }
}

function closeSidePanel(panel, btn) {
  panel.classList.remove('open');
  btn?.classList.remove('is-active');
}

btnHistory?.addEventListener('click', () => openSidePanel(historyPanel, btnHistory));
btnAgentDetail?.addEventListener('click', () => openSidePanel(agentDetailPanel, btnAgentDetail));
document.getElementById('history-close')?.addEventListener('click', () => closeSidePanel(historyPanel, btnHistory));
document.getElementById('agent-detail-close')?.addEventListener('click', () => closeSidePanel(agentDetailPanel, btnAgentDetail));

// ── Skill recommendation card install button ──────────────
const recInstallBtn = document.getElementById('quick-card-rec-install-btn');
recInstallBtn?.addEventListener('click', () => {
  if (recInstallBtn.classList.contains('is-installed')) return;
  recInstallBtn.classList.add('is-installed');
  recInstallBtn.textContent = '✓ 已安装';
});

// "+" button in skill-section-header opens a small list popover (Figma 3618:206193 / 3618:206746)
let addSkillListEl = null;
let addSkillListOpen = false;

function ensureAddSkillListPopover() {
  if (addSkillListEl) return addSkillListEl;
  const el = document.createElement('div');
  el.className = 'skill-add-list-popover';
  el.style.display = 'none';
  el.innerHTML = `
    <button class="skill-add-list-option" type="button" data-action="go-market">
      <span class="skill-add-list-main">
        <img class="skill-add-list-icon" src="./icon/skill-add-go-market.svg" alt="" />
        <span class="skill-add-list-text">去技能广场添加技能</span>
      </span>
    </button>
    <button class="skill-add-list-option" type="button" data-action="create-by-chat">
      <span class="skill-add-list-main">
        <img class="skill-add-list-icon" src="./icon/skill-add-chat.svg" alt="" />
        <span class="skill-add-list-text">通过对话创建技能</span>
      </span>
    </button>
  `;
  document.body.appendChild(el);
  addSkillListEl = el;

  el.querySelectorAll('.skill-add-list-option').forEach(btn => {
    btn.addEventListener('mousedown', e => e.preventDefault());
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      closeAddSkillListPopover();

      // After any selection, close all right side float panels.
      [historyPanel, agentDetailPanel, addSkillPanel].forEach(p => p?.classList.remove('open'));
      [btnHistory, btnAgentDetail].forEach(b => b?.classList.remove('is-active'));

      if (action === 'go-market') {
        navigateTo('skills-market');
        return;
      }
      if (action === 'create-by-chat') {
        // Keep current page style; only fill the composer input (Figma 2271:63247).
        fillCreateSkillByChatPrompt();
      }
    });
  });

  return el;
}

function openAddSkillListPopover(buttonEl) {
  const pop = ensureAddSkillListPopover();
  pop.style.display = 'block';
  pop.getBoundingClientRect();
  // Position below the "+" button, aligned to the right edge, like design.
  const rect = buttonEl.getBoundingClientRect();
  const gap = 8;
  const left = Math.max(12, Math.min(rect.right - pop.offsetWidth, window.innerWidth - pop.offsetWidth - 12));
  const top = Math.max(12, Math.min(rect.bottom + gap, window.innerHeight - pop.offsetHeight - 12));
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
  addSkillListOpen = true;
}

function closeAddSkillListPopover() {
  if (!addSkillListEl) return;
  addSkillListEl.style.display = 'none';
  addSkillListOpen = false;
}

function toggleAddSkillListPopover(buttonEl) {
  if (addSkillListOpen) closeAddSkillListPopover();
  else openAddSkillListPopover(buttonEl);
}

document.getElementById('btn-add-skill')?.addEventListener('click', e => {
  e.preventDefault();
  e.stopPropagation();
  toggleAddSkillListPopover(e.currentTarget);
});

document.getElementById('add-skill-close')?.addEventListener('click', () => {
  // Close add-skill-panel and re-open agent-detail-panel
  addSkillPanel.classList.remove('open');
  agentDetailPanel.classList.add('open');
  btnAgentDetail?.classList.add('is-active');
});

// Close add-skill list popover on outside click / Esc
document.addEventListener('mousedown', e => {
  if (!addSkillListOpen) return;
  const pop = addSkillListEl;
  const btn = document.getElementById('btn-add-skill');
  if (pop && pop.contains(e.target)) return;
  if (btn && btn.contains(e.target)) return;
  closeAddSkillListPopover();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && addSkillListOpen) {
    e.preventDefault();
    closeAddSkillListPopover();
  }
});

// Category tab switching in add-skill-panel
document.querySelectorAll('.add-skill-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.add-skill-tab').forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
  });
});

// ── Pre-built History Conversations (copy7) ────────────
const HISTORY_CONVERSATIONS = [
  // 0: 第一次使用，帮我初始化
  {
    title: '第一次使用，帮我初始化',
    type: 'ai-onboarding',
  },
  // 1: 你好，初次见面
  {
    title: '你好，初次见面',
    type: 'ai-onboarding-new',
  },
  // 2: 写一段生日祝福文案
  {
    title: '写一段生日祝福文案',
    messages: [
      { type: 'user', text: '写一段生日祝福文案，送给我的好朋友，她叫小美，25岁，喜欢旅行和摄影' },
      { type: 'ai-thinking', steps: [{ type: 'text', text: '好的，我来为小美写一段温暖的生日祝福～' }] },
      { type: 'ai', text: '🎂 **给小美的生日祝福**' },
      {
        type: 'ai',
        text: '亲爱的小美：\n\n25岁，正是最好的年纪。愿你新的一岁里，脚步踏遍更多山川湖海，镜头里装下更多人间烟火。愿你走过的每段旅途都成为生命里的光，愿你的每一天都值得被记录。\n\n生日快乐！🎈📸✨',
      },
      {
        type: 'ai',
        text: '如果你觉得风格不太对，可以告诉我想要什么样的语气，比如更搞笑的、更文艺的，或者更简短的朋友圈版本，我随时可以调整～',
        options: ['再来一个搞笑版', '写个朋友圈短版', '英文版', '改成诗歌风格'],
      },
    ],
  },
  // 3: 帮我做一份周报
  {
    title: '帮我做一份周报',
    messages: [
      { type: 'user', text: '帮我做一份周报，主要写这周完成的产品设计评审和下周的技能广场上线计划' },
      { type: 'ai-thinking', steps: [{ type: 'text', text: '好的，我来帮你整理周报内容～' }] },
      { type: 'ai', text: '📋 **本周工作周报**' },
      {
        type: 'ai',
        text: '本周主要完成了产品设计评审会议，对天禧 Claw 的多智能体协作方案进行了讨论。下周的核心工作是技能广场的上线准备。',
        sections: [
          { title: '✅ 本周完成', content: '产品设计评审、原型 Demo 制作、技能广场卡片设计' },
          { title: '🔜 下周计划', content: '技能广场 MVP 上线、首批精选技能导入、用户反馈收集' },
          { title: '⚠️ 风险项', content: '技能广场冷启动内容不足，需要运营团队配合补充' },
        ],
      },
      { type: 'ai', text: '这份周报可以直接复制到飞书文档里，需要调整格式或补充内容的话随时告诉我～', options: ['补充更多细节', '生成飞书文档', '导出 PDF'] },
    ],
  },
  // 4: 规划一个成都周末两日游
  {
    title: '规划一个成都周末两日游',
    messages: [
      { type: 'user', text: '帮我规划一个成都周末两日游，预算 500 以内，喜欢美食和文化景点' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '搜索了成都美食攻略和文化景点推荐' }, { type: 'tool', text: '执行了行程规划和预算计算' }] },
      { type: 'ai', text: '🗺️ **成都周末两日游规划**' },
      {
        type: 'ai',
        text: '根据预算和偏好，给你规划了一条经典路线：',
        sections: [
          { title: '📅 Day 1', content: '宽窄巷子（免费）→ 锦里吃小吃（约 80 元）→ 武侯祠（50 元）→ 九眼桥夜景' },
          { title: '📅 Day 2', content: '杜甫草堂（50 元）→ 人民公园喝茶（20 元）→ 春熙路逛吃（约 100 元）→ 太古里打卡' },
          { title: '💰 预算估算', content: '门票约 100 元 + 餐饮约 250 元 + 交通约 50 元 = 总计约 400 元' },
        ],
      },
      { type: 'ai', text: '如果想增加一个都江堰半日游，需要额外约 100 元（门票 + 交通），总预算刚好 500。要加上吗？', options: ['加上都江堰', '就这样吧', '推荐几个特色小店'] },
    ],
  },
  // 5: 把这份会议纪要整理成邮件
  {
    title: '把这份会议纪要整理成邮件',
    messages: [
      { type: 'user', text: '帮我把这份会议纪要整理成一封正式邮件发给团队' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '解析了会议纪要内容' }, { type: 'text', text: '正在整理邮件格式...' }] },
      { type: 'ai', text: '📧 **会议纪要邮件草稿**' },
      {
        type: 'ai',
        text: '以下是整理好的邮件草稿，已经转换为正式商务格式：',
        sections: [
          { title: '📌 会议主题', content: '天禧 Claw 产品功能评审会 - 2026/04/14' },
          { title: '👥 参会人员', content: '产品组全体、研发组代表、设计组' },
          { title: '✅ 结论', content: '技能广场 MVP 确认 4/20 上线，多智能体协作方案进入开发阶段' },
          { title: '🔜 Action Items', content: '小黄 - 技能广场 PRD 定稿；研发组 - 技术架构评审；设计组 - 卡片视觉稿' },
        ],
      },
      { type: 'ai', text: '可以直接复制到邮件里发送。需要调整语气、补充内容，或者生成飞书文档吗？', options: ['语气再正式一点', '生成飞书文档', '直接发送'] },
    ],
  },
  // 6: 帮我写一篇产品介绍文案
  {
    title: '帮我写一篇产品介绍文案',
    messages: [
      { type: 'user', text: '帮我写一篇天禧 Claw 的产品介绍文案，面向科技爱好者，突出"开箱即用的超级AI助手"这个定位' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '分析了天禧 Claw 产品文档和竞品特点' }, { type: 'text', text: '正在生成产品介绍文案...' }] },
      { type: 'ai', text: '🚀 **天禧 Claw：开箱即用的超级 AI 助手**' },
      {
        type: 'ai',
        text: '不用配置环境、不用写提示词、不用学 API —— 打开就能用的 AI 助手，才是好助手。',
        bullets: [
          '🦞 **多智能体协作**：虾管家管日常、虾小秘处理邮件、虾溜达规划旅行，各有所长',
          '🛠 **技能广场**：像手机装 APP 一样给你的 AI 加技能，一键安装，即装即用',
          '🔌 **全平台覆盖**：PC、手机、平板无缝切换，聊天记录自动同步',
          '📅 **定时任务**：到点自动执行，不用每次手动触发',
        ],
      },
      { type: 'ai', text: 'AI 助手不应该只是一个聊天框。它应该是你的数字分身——能理解你的习惯，主动帮你做事，而且越用越懂你。' },
      { type: 'ai', text: '需要调整风格吗？比如更技术流的写法、或者更偏社交媒体传播的版本？', options: ['写一篇社交媒体版', '写个技术向版本', '再精简到 100 字'] },
    ],
  },
  // 7: 帮我写一封商务邮件
  {
    title: '帮我写一封商务邮件',
    messages: [
      { type: 'user', text: '帮我写一封商务邮件，邀请合作方参加产品发布会' },
      { type: 'ai-thinking', steps: [{ type: 'text', text: '好的，我来帮你起草一封商务邀请邮件～' }] },
      { type: 'ai', text: '📧 **商务邀请邮件草稿**' },
      {
        type: 'ai',
        text: '尊敬的合作伙伴：\n\n您好！我们诚挚地邀请您参加天禧 Claw 产品发布会。\n\n📅 时间：2026年5月10日 14:00\n📍 地点：成都高新区天府软件园\n🎯 主题：开箱即用的超级 AI 助手\n\n届时将展示多智能体协作、技能广场等核心功能。期待您的光临！',
        options: ['调整语气更正式', '加个回复截止日期', '生成英文版'],
      },
    ],
  },
  // 8: 整理今天的会议纪要
  {
    title: '整理今天的会议纪要',
    messages: [
      { type: 'user', text: '帮我把今天的会议内容整理成纪要' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '解析了会议记录' }, { type: 'text', text: '正在整理会议纪要...' }] },
      { type: 'ai', text: '📋 **会议纪要**' },
      {
        type: 'ai',
        text: '以下是整理好的会议纪要：',
        sections: [
          { title: '📌 会议主题', content: '产品功能评审 - 2026/04/14' },
          { title: '👥 参会人员', content: '产品组、研发组、设计组' },
          { title: '✅ 结论', content: '确认技能广场 4/20 上线，多智能体协作进入开发' },
          { title: '🔜 Action Items', content: '小黄 - PRD 定稿；研发 - 架构评审；设计 - 视觉稿' },
        ],
      },
    ],
  },
  // 9: 安排明天的会议
  {
    title: '安排明天的会议',
    messages: [
      { type: 'user', text: '帮我安排一个明天下午的产品评审会议，2小时，邀请研发和设计组' },
      { type: 'ai-thinking', steps: [{ type: 'tool', text: '执行了日历查询和会议创建' }] },
      { type: 'ai', text: '✅ **会议已创建**' },
      {
        type: 'ai',
        text: '以下是会议详情：',
        sections: [
          { title: '📅 时间', content: '2026年4月15日 14:00 - 16:00' },
          { title: '📍 地点', content: '5F 会议室 A' },
          { title: '👥 参会人', content: '研发组全体、设计组全体' },
          { title: '📝 主题', content: '天禧 Claw 多智能体协作方案评审' },
        ],
      },
      { type: 'ai', text: '已自动发送会议邀请给所有参会人员，需要调整时间或补充参会人吗？', options: ['改到上午', '补充参会人员', '加个会议议程'] },
    ],
  },
  // 10: 帮我回复这封催办邮件
  {
    title: '帮我回复这封催办邮件',
    messages: [
      { type: 'user', text: '合作方催问项目进度了，帮我回复一下' },
      { type: 'ai-thinking', steps: [{ type: 'text', text: '好的，我来帮你起草回复...' }] },
      { type: 'ai', text: '📧 **回复草稿**' },
      {
        type: 'ai',
        text: '感谢您的跟进！项目目前进展顺利：\n\n✅ 核心功能开发已完成 85%\n✅ 技能广场 MVP 即将上线\n🔜 多智能体协作模块正在联调\n\n预计 5 月初可以完成整体交付，届时我们会安排一次演示。如有任何疑问随时沟通～',
        options: ['语气再委婉一点', '加个具体日期', '直接发送'],
      },
    ],
  },
  // 11: 帮我规划三亚五日游
  {
    title: '帮我规划三亚五日游',
    messages: [
      { type: 'user', text: '帮我规划一个三亚五日游，两个人，预算 8000，喜欢海和美食' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '搜索了三亚旅游攻略和美食推荐' }, { type: 'tool', text: '执行了行程规划和预算计算' }] },
      { type: 'ai', text: '🗺️ **三亚五日游规划**' },
      {
        type: 'ai',
        text: '为你规划了一条经典路线：',
        sections: [
          { title: '📅 Day 1', content: '抵达三亚 → 亚龙湾海滩 → 第一市场海鲜大餐' },
          { title: '📅 Day 2', content: '蜈支洲岛一日游（潜水 + 水上项目）' },
          { title: '📅 Day 3', content: '南山文化旅游区 → 天涯海角 → 椰梦长廊看日落' },
          { title: '📅 Day 4', content: '三亚湾浮潜 → 免税店购物 → 鹿回头夜景' },
          { title: '📅 Day 5', content: '自由活动 → 返程' },
        ],
      },
      { type: 'ai', text: '💰 预算估算：机票 3000 + 住宿 2000 + 餐饮 1200 + 门票及活动 1500 + 交通 300 = 总计约 8000 元', options: ['加个潜水推荐', '换个便宜点的方案', '帮我订酒店'] },
    ],
  },
  // 12: 推荐几家成都特色火锅
  {
    title: '推荐几家成都特色火锅',
    messages: [
      { type: 'user', text: '推荐几家成都本地人爱吃的火锅店，不要太游客的那种' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '搜索了成都本地人推荐的火锅店' }] },
      { type: 'ai', text: '🍲 **成都本地人推荐的火锅店**' },
      {
        type: 'ai',
        text: '这几家都是成都土著推荐的，游客少、味道正：',
        bullets: ['🔥 **大龙燚**（玉林路）— 老牌辣锅，毛肚和鹅肠是必点', '🌶️ **小龙坎**（总店）— 牛油锅底，本地人从小吃到大', '🥢 **蜀大侠**（建设路）— 性价比高，适合多人聚餐', '🍖 **电台巷火锅**（九眼桥）— 复古风，味道够劲'],
      },
      { type: 'ai', text: '如果不太能吃辣，建议点个鸳鸯锅或者微辣，成都的微辣可能也有点刺激 😂', options: ['推荐几家不辣的', '加个评分对比', '帮我查最近的店'] },
    ],
  },
  // 13: 帮我查一下明天的天气
  {
    title: '帮我查一下明天的天气',
    messages: [
      { type: 'user', text: '帮我查一下成都明天的天气，我准备出去走走' },
      { type: 'ai-thinking', steps: [{ type: 'tool', text: '查询了天气数据' }] },
      { type: 'ai', text: '🌤️ **成都明天天气**' },
      {
        type: 'ai',
        text: '天气概况：',
        sections: [
          { title: '🌡️ 温度', content: '18°C - 26°C，适宜出行' },
          { title: '☀️ 天气', content: '多云转晴，午后阳光不错' },
          { title: '💧 降水概率', content: '20%，基本不会下雨' },
          { title: '🌬️ 风力', content: '微风 1-2 级' },
        ],
      },
      { type: 'ai', text: '天气很适合出去走走！推荐你去人民公园喝个盖碗茶，或者去锦里逛逛，下午的阳光很舒服～', options: ['推荐几个散步路线', '查查后天的天气', '帮我规划半天行程'] },
    ],
  },
  // 14: 做一个日本樱花季旅行攻略
  {
    title: '做一个日本樱花季旅行攻略',
    messages: [
      { type: 'user', text: '帮我做一个日本樱花季的旅行攻略，大概 7 天，东京大阪京都' },
      { type: 'ai-thinking', steps: [{ type: 'read', text: '搜索了日本樱花季最佳观赏时间和路线' }, { type: 'tool', text: '执行了行程规划' }] },
      { type: 'ai', text: '🌸 **日本樱花季 7 日游攻略**' },
      {
        type: 'ai',
        text: '樱花季推荐 3 月底到 4 月初，以下是经典路线：',
        sections: [
          { title: '📅 Day 1-2 东京', content: '新宿御苑赏樱 → 涩谷 → 浅草寺 → 东京塔夜景' },
          { title: '📅 Day 3-4 京都', content: '新干线 → 岚山竹林 → 清水寺 → 哲学之道赏樱' },
          { title: '📅 Day 5-6 大阪', content: '大阪城公园 → 道顿堀美食 → 奈良喂鹿 → 环球影城' },
          { title: '📅 Day 7', content: '心斋桥购物 → 关西机场返程' },
        ],
      },
      { type: 'ai', text: '💰 预算参考：机票 3000 + 住宿 4000 + JR Pass 2000 + 餐饮 2000 + 门票 1000 = 总计约 12000 元', options: ['加个美食推荐', '帮我查樱花花期', '预算再压一压'] },
    ],
  },
];

function renderPrebuiltConversation(conv) {
  if (!conv || !conversationThread) return;
  if (conv.type === 'ai-onboarding') {
    renderOnboardingConversation();
    return;
  }
  if (conv.type === 'ai-onboarding-new') {
    renderNewUserOnboarding();
    return;
  }
  conversationStarted = true;
  navigateTo('conversation');
  conversationThread.innerHTML = '';

  const doScroll = () => {
    const s = document.getElementById('main-stage-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  };

  let delay = 0;
  const addDelayed = (el, ms) => {
    delay += ms;
    setTimeout(() => {
      appendMessage(el);
      doScroll();
    }, delay);
  };

  conv.messages.forEach((msg, idx) => {
    if (msg.type === 'user') {
      addDelayed(createUserBubble(msg.text), idx === 0 ? 100 : 600);
      return;
    }
    if (msg.type === 'ai-thinking') {
      addDelayed(createThinkingIndicator(msg.steps), 500);
      return;
    }
    if (msg.type === 'ai-file') {
      addDelayed(createFileAnalysisCard(msg), 600);
      return;
    }
    if (msg.type === 'ai') {
      addDelayed(createAiMessageBubble(msg), 400);
    }
  });
}

function createThinkingIndicator(steps) {
  const el = document.createElement('div');
  el.className = 'execution-section history-demo';
  el.innerHTML =
    '<div class="execution-steps">' +
      '<div class="execution-header"><span class="execution-status">执行中</span></div>' +
      '<div class="execution-timeline history-timeline" style="opacity: 1; max-height: none; overflow: visible;">' +
        '<div class="timeline-content">' +
          (steps || []).map(s => `<div class="step-item"><span class="step-text">${escapeHtml(s.text || '')}</span></div>`).join('') +
        '</div>' +
      '</div>' +
    '</div>';

  setTimeout(() => {
    const header = el.querySelector('.execution-header');
    const timeline = el.querySelector('.history-timeline');
    if (header) header.innerHTML = '<span class="complete-text">已完成</span>';
    if (timeline) {
      timeline.style.maxHeight = timeline.scrollHeight + 'px';
      setTimeout(() => {
        timeline.style.maxHeight = '0';
        timeline.style.opacity = '0';
        timeline.style.transition = 'max-height 300ms ease, opacity 300ms ease';
      }, 800);
    }
  }, 1200);
  return el;
}

function createFileAnalysisCard(msg) {
  const el = document.createElement('div');
  el.className = 'result-section';
  el.style.opacity = '1';
  const rows = (msg.analysis?.sections || []).map(s =>
    `<div class="doc-row"><div class="doc-k">${escapeHtml(s.title || '')}</div><div class="doc-v">${escapeHtml(s.content || '')}</div></div>`
  ).join('');
  el.innerHTML =
    `<div class="attachment-card history-file-card">` +
      `<div class="attachment-info">` +
        `<span class="attachment-name">${escapeHtml(msg.fileName || '')}</span>` +
        `<span class="attachment-meta">PDF · ${escapeHtml(msg.fileSize || '')}</span>` +
      `</div>` +
    `</div>` +
    `<p class="result-text">${escapeHtml(msg.analysis?.summary || '')}</p>` +
    `<div class="doc-table">${rows}</div>`;
  const fileCard = el.querySelector('.history-file-card');
  fileCard?.addEventListener('click', () => {
    openPreview(
      msg.fileName || '文件',
      './icon/figma/a3d8d6f5-e399-4108-be4b-06175be4e067.png'
    );
  });
  return el;
}

function createAiMessageBubble(msg) {
  const el = document.createElement('div');
  el.className = 'result-section history-ai-bubble';
  el.style.opacity = '1';

  let html = '';
  if (msg.text) {
    const formatted = String(msg.text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
    html += `<p class="result-text">${formatted}</p>`;
  }
  if (msg.sections) {
    html += '<div class="doc-table">' + msg.sections.map(s =>
      `<div class="doc-row"><div class="doc-k">${escapeHtml(s.title || '')}</div><div class="doc-v">${escapeHtml(s.content || '')}</div></div>`
    ).join('') + '</div>';
  }
  if (msg.bullets) {
    html += '<div class="result-list">' + msg.bullets.map(b =>
      `<div class="result-item"><div class="result-bullet"><div class="result-bullet-dot"></div></div><span class="result-item-text">${escapeHtml(b)}</span></div>`
    ).join('') + '</div>';
  }
  if (msg.options) {
    html += '<div class="history-options">' + msg.options.map(o =>
      `<button class="history-option-btn" type="button">${escapeHtml(o)}</button>`
    ).join('') + '</div>';
  }
  el.innerHTML = html;

  el.querySelectorAll('.history-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.textContent || '';
      appendMessage(createUserBubble(text));
      setTimeout(() => {
        appendMessage(createAiMessageBubble({ text: '好的，马上帮你调整～请稍等！' }));
      }, 400);
    });
  });
  return el;
}

// ── Sidebar collapse / expand
document.getElementById('sidebar-collapse-btn')?.addEventListener('click', () => {
  windowBody.classList.add('sidebar-is-collapsed');
});

document.getElementById('sidebar-expand-btn')?.addEventListener('click', () => {
  windowBody.classList.remove('sidebar-is-collapsed');
});

// Legal demo history entry
document.getElementById('history-legal-demo')?.addEventListener('click', () => {
  document.querySelectorAll('.history-item').forEach(i => i.classList.remove('is-current'));
  document.getElementById('history-legal-demo').classList.add('is-current');
  showTeamBuildingConversation();
});

// Student demo history entry
document.getElementById('history-student-demo')?.addEventListener('click', () => {
  document.querySelectorAll('.history-item').forEach(i => i.classList.remove('is-current'));
  document.getElementById('history-student-demo').classList.add('is-current');
  showStudentConversation();
});

// History item click — switch active
document.querySelectorAll('.history-item').forEach(item => {
  item.addEventListener('click', () => {
    if (item.id === 'history-legal-demo') return;
    if (item.id === 'history-student-demo') return;

    document.querySelectorAll('.history-item').forEach(i => i.classList.remove('is-current'));
    item.classList.add('is-current');

    // Copy7: pre-built conversation by index (prefer). If not present, fallback to simple fake.
    const idxStr = item.dataset?.histIdx;
    const idx = idxStr != null ? parseInt(idxStr, 10) : NaN;
    if (!Number.isNaN(idx) && HISTORY_CONVERSATIONS[idx]) {
      renderPrebuiltConversation(HISTORY_CONVERSATIONS[idx]);
      return;
    }

    // Fallback: Fake history content switching (no clarifying/execution flow)
    if (item.classList.contains('history-more')) return;
    const title = (item.querySelector('span')?.textContent || '').trim();
    if (!title) return;

    conversationStarted = true;
    navigateTo('conversation');
    conversationThread.innerHTML = '';

    appendMessage(createUserBubble(title));

    const reply = document.createElement('div');
    reply.className = 'result-section';
    reply.style.opacity = '1';

    const fake = {
      '帮我解读这个文件': {
        intro: '可以的。你把文件发我后，我会按“结论 → 关键点 → 风险/疑点 → 建议动作”的结构解读，并给一份可复制的摘要。',
        bullets: ['先给我文件类型（PDF/Word/Excel/PPT）与页数', '你最关心的点（例如：合同责任/财报指标/汇报逻辑）', '输出你希望的格式：要点/表格/一页总结'],
      },
      '什么是第一性原理？': {
        intro: '第一性原理就是把问题拆到不可再拆的“基本事实/约束”，再从这些事实重新搭建解决方案，而不是沿用类比或经验套路。',
        bullets: ['把结论拆成事实：哪些是已知、可验证的？', '把假设写出来：哪些只是“大家都这么说”？', '从事实推导新方案：一步步算/推到可执行'],
      },
      '写一段生日祝福文案': {
        intro: '给你三种风格，你选一个我再按对象（同事/朋友/恋人/长辈）细化。',
        bullets: ['真诚简短：祝你新的一岁平安喜乐，所愿皆成真。', '俏皮一点：又长大一岁啦，愿你快乐不打烊，幸运一直在线。', '走心一点：愿你被温柔以待，也有勇气奔赴热爱。生日快乐。'],
      },
    };

    const data = fake[title] || {
      intro: '收到。我可以基于这个标题先给你一个“快速可用”的回答框架，你也可以继续补充细节我再完善。',
      bullets: ['告诉我你的目标', '给我限制条件（时间/字数/风格）', '你希望最终输出是什么'],
    };

    reply.innerHTML = `
      <p class="result-title">回答</p>
      <p class="result-text">${escapeHtml(data.intro)}</p>
      <div class="result-divider"></div>
      <p class="result-title">我需要你补充</p>
      <div class="result-list">
        ${data.bullets
          .map(
            t => `
          <div class="result-item">
            <div class="result-bullet"><div class="result-bullet-dot"></div></div>
            <span class="result-item-text">${escapeHtml(t)}</span>
          </div>
        `,
          )
          .join('')}
      </div>
    `;

    appendMessage(reply);
  });
});

// "查看更多" expand / collapse — one per agent (copy7 behavior)
const historyExpandState = {};
document.querySelectorAll('.history-item.history-more').forEach(btn => {
  btn.addEventListener('click', () => {
    const agent = btn.dataset.agentMore || 'default';
    const list = btn.closest('.history-list');
    if (!list) return;

    historyExpandState[agent] = !historyExpandState[agent];
    list.classList.toggle('history-expanded', historyExpandState[agent]);

    const moreSpan = btn.querySelector('span');
    if (moreSpan) moreSpan.textContent = historyExpandState[agent] ? '收起' : '查看更多';
  });
});

// Agent card click — switch active agent (expanded)
function extractAgentInfo(card) {
  const avatarImg = card.querySelector('img.agent-avatar, .agent-avatar-clip img');
  const nameEl = card.querySelector('.agent-copy strong, .agent-copy b');
  const descEl = card.querySelector('.agent-copy small');
  const agentKey = card.dataset?.agent || 'xiaotian';
  return {
    avatar: avatarImg?.src || '',
    name: nameEl?.textContent || '未知虾',
    desc: descEl?.textContent || '',
    agentKey,
  };
}

document.querySelectorAll('.agent-card, .secondary-agent').forEach(card => {
  card.addEventListener('click', () => {
    // Agent Team card — navigate to team page instead
    if (card.dataset?.agent === 'agent-team') {
      document.querySelectorAll('.agent-card, .secondary-agent').forEach(c => c.classList.remove('is-active'));
      card.classList.add('is-active');
      navigateTo('agent-team');
      return;
    }

    document.querySelectorAll('.agent-card, .secondary-agent').forEach(c => c.classList.remove('is-active'));
    card.classList.add('is-active');

    // Track selected agent info for the detail panel
    currentSelectedAgent = extractAgentInfo(card);

    // Unified switching: clicking any agent always goes to welcome panel.
    // (History items switch to conversation; Skills Market link switches to skills-market.)
    navigateTo('welcome');

    // Copy7 behavior: toggle which history list is visible
    const parentBlock = card.closest('.agent-block');
    const clickedHistory = parentBlock?.querySelector('.history-list');
    document.querySelectorAll('.history-list').forEach(list => list.classList.add('is-hidden'));
    if (clickedHistory) clickedHistory.classList.remove('is-hidden');
  });
});

// Collapsed agent item click — switch active
document.querySelectorAll('.collapsed-agent-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.collapsed-agent-item').forEach(i => i.classList.remove('is-active'));
    item.classList.add('is-active');
  });
});


// ── Create New Agent ──────────────────────────────────
let newAgentBlock = null;

document.querySelector('.create-agent-button')?.addEventListener('click', () => {
  if (newAgentBlock) {
    // If new agent already exists, just select it
    selectAgentBlock(newAgentBlock);
    renderCreateAgentConversation();
    return;
  }
  createNewAgent();
  renderCreateAgentConversation();
});

// ── Navigation History ────────────────────────────────

// Pages: 'welcome' | 'conversation'
const navHistory = ['welcome'];
let navCursor = 0;

function updateNavButtons() {
  const backBtn = document.getElementById('nav-back');
  const fwdBtn = document.getElementById('nav-forward');
  if (backBtn) backBtn.style.opacity = navCursor > 0 ? '1' : '0.3';
  if (fwdBtn) fwdBtn.style.opacity = navCursor < navHistory.length - 1 ? '1' : '0.3';
}

function navigateTo(page, pushHistory = true) {
  if (pushHistory) {
    // Truncate forward history when navigating to a new page
    navHistory.splice(navCursor + 1);
    navHistory.push(page);
    navCursor = navHistory.length - 1;
  }
  renderPage(page);
  updateNavButtons();
}

function renderPage(page) {
  const welcomePanel = document.getElementById('welcome-panel');
  const thread = document.getElementById('conversation-thread');
  const skillsMarket = document.getElementById('skills-market-page');
  const agentTeamPage = document.getElementById('agent-team-page');
  const officePage = document.getElementById('office-page');
  const projectDetailPage = document.getElementById('project-detail-page');
  const scroll = document.getElementById('main-stage-scroll');
  const composer = document.getElementById('composer-form');
  const topTip = document.querySelector('.top-tip');
  const mainStage = document.querySelector('.main-stage');

  if (page === 'welcome') {
    welcomePanel.style.display = 'flex';
    thread.style.display = 'none';
    if (skillsMarket) skillsMarket.style.display = 'none';
    if (agentTeamPage) agentTeamPage.style.display = 'none';
    if (officePage) officePage.style.display = 'none';
    if (projectDetailPage) projectDetailPage.style.display = 'none';
    if (composer) composer.style.display = '';
    if (topTip) topTip.style.display = '';
    if (mainStage) { mainStage.classList.remove('is-skills-market'); mainStage.classList.remove('is-agent-team'); mainStage.classList.remove('is-office'); mainStage.classList.remove('is-project-detail'); }
    if (scroll) {
      scroll.style.justifyContent = 'flex-end';
      scroll.style.paddingTop = '60px';
    }
    // Reset conversation state
    conversationStarted = false;
    currentPhase = 'idle';
    clarificationAnswers = {};
    customizationPhase = 'idle';
    thread.innerHTML = '';
  } else if (page === 'conversation') {
    welcomePanel.style.display = 'none';
    thread.style.display = 'flex';
    if (skillsMarket) skillsMarket.style.display = 'none';
    if (agentTeamPage) agentTeamPage.style.display = 'none';
    if (officePage) officePage.style.display = 'none';
    if (projectDetailPage) projectDetailPage.style.display = 'none';
    if (composer) composer.style.display = '';
    if (topTip) topTip.style.display = '';
    if (mainStage) { mainStage.classList.remove('is-skills-market'); mainStage.classList.remove('is-agent-team'); mainStage.classList.remove('is-office'); mainStage.classList.remove('is-project-detail'); }
    if (scroll) {
      scroll.style.justifyContent = 'flex-start';
      scroll.style.paddingTop = '20px';
    }
  } else if (page === 'skills-market') {
    welcomePanel.style.display = 'none';
    thread.style.display = 'none';
    if (skillsMarket) skillsMarket.style.display = 'block';
    if (agentTeamPage) agentTeamPage.style.display = 'none';
    if (officePage) officePage.style.display = 'none';
    if (projectDetailPage) projectDetailPage.style.display = 'none';
    if (composer) composer.style.display = 'none';
    if (topTip) topTip.style.display = 'none';
    if (mainStage) { mainStage.classList.add('is-skills-market'); mainStage.classList.remove('is-agent-team'); mainStage.classList.remove('is-office'); mainStage.classList.remove('is-project-detail'); }
    if (scroll) {
      scroll.style.justifyContent = 'flex-start';
      scroll.style.paddingTop = '0';
    }
    initSkillPkgModules();
  } else if (page === 'agent-team') {
    welcomePanel.style.display = 'none';
    thread.style.display = 'none';
    if (skillsMarket) skillsMarket.style.display = 'none';
    if (agentTeamPage) agentTeamPage.style.display = 'block';
    if (officePage) officePage.style.display = 'none';
    if (projectDetailPage) projectDetailPage.style.display = 'none';
    if (composer) composer.style.display = 'none';
    if (topTip) topTip.style.display = 'none';
    if (mainStage) { mainStage.classList.remove('is-skills-market'); mainStage.classList.add('is-agent-team'); mainStage.classList.remove('is-office'); mainStage.classList.remove('is-project-detail'); }
    if (scroll) {
      scroll.style.justifyContent = 'flex-start';
      scroll.style.paddingTop = '0';
    }
  } else if (page === 'office') {
    welcomePanel.style.display = 'none';
    thread.style.display = 'none';
    if (skillsMarket) skillsMarket.style.display = 'none';
    if (agentTeamPage) agentTeamPage.style.display = 'none';
    if (officePage) officePage.style.display = 'block';
    if (projectDetailPage) projectDetailPage.style.display = 'none';
    if (composer) composer.style.display = 'none';
    if (topTip) topTip.style.display = 'none';
    if (mainStage) { mainStage.classList.remove('is-skills-market'); mainStage.classList.remove('is-agent-team'); mainStage.classList.add('is-office'); mainStage.classList.remove('is-project-detail'); }
    if (scroll) {
      scroll.style.justifyContent = 'flex-start';
      scroll.style.paddingTop = '0';
      scroll.style.height = '100%';
    }
    // 渲染 React 应用（懒初始化，只渲染一次）
    initOfficeApp();
  } else if (page === 'project-detail') {
    welcomePanel.style.display = 'none';
    thread.style.display = 'none';
    if (skillsMarket) skillsMarket.style.display = 'none';
    if (agentTeamPage) agentTeamPage.style.display = 'none';
    if (officePage) officePage.style.display = 'none';
    if (projectDetailPage) projectDetailPage.style.display = 'flex';
    if (composer) composer.style.display = 'none';
    if (topTip) topTip.style.display = 'none';
    if (mainStage) { mainStage.classList.remove('is-skills-market'); mainStage.classList.remove('is-agent-team'); mainStage.classList.remove('is-office'); mainStage.classList.add('is-project-detail'); }
    if (scroll) {
      scroll.style.justifyContent = 'flex-start';
      scroll.style.paddingTop = '0';
      scroll.style.height = '100%';
    }
  }
}

document.getElementById('nav-back')?.addEventListener('click', () => {
  if (navCursor > 0) {
    navCursor--;
    renderPage(navHistory[navCursor]);
    updateNavButtons();
  }
});

document.getElementById('nav-forward')?.addEventListener('click', () => {
  if (navCursor < navHistory.length - 1) {
    navCursor++;
    renderPage(navHistory[navCursor]);
    updateNavButtons();
  }
});

// Home tab — always go back to welcome
document.getElementById('tab-home')?.addEventListener('click', () => {
  navigateTo('welcome');
});

// Claw tab — go to conversation if one exists, else welcome
document.getElementById('tab-claw')?.addEventListener('click', () => {
  if (conversationStarted) {
    navigateTo('conversation');
  }
});

// Sidebar link: Skills Market
document.getElementById('sidebar-skill-market')?.addEventListener('click', () => {
  navigateTo('skills-market');
});

// ── Skills Market: search autocomplete (Figma 1463:12885) ───────────────

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function highlightMatch(text, query) {
  const safe = escapeHtml(text);
  if (!query) return safe;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx < 0) return safe;
  const before = escapeHtml(text.slice(0, idx));
  const hit = escapeHtml(text.slice(idx, idx + query.length));
  const after = escapeHtml(text.slice(idx + query.length));
  return `${before}<em>${hit}</em>${after}`;
}

function collectMarketSkills() {
  const root = document.getElementById('skills-market-page');
  if (!root) return [];

  const cards = [
    ...root.querySelectorAll('.skills-card-grid .skills-card'),
    ...root.querySelectorAll('.all-skills-grid .all-skill-card'),
  ];

  return cards
    .map(card => {
      const isAll = card.classList.contains('all-skill-card');
      const titleEl = card.querySelector(isAll ? '.all-skill-name' : '.skills-card-title');
      const descEl = card.querySelector(isAll ? '.all-skill-desc' : '.skills-card-desc');
      const iconEl = card.querySelector(isAll ? '.all-skill-icon' : '.skills-card-icon');
      const tagEls = card.querySelectorAll(isAll ? '.all-skill-tag' : '.skills-card-tag');
      const title = (titleEl?.textContent || '').trim();
      const desc = (descEl?.textContent || '').trim();
      const tags = [...tagEls].map(t => (t.textContent || '').trim()).filter(Boolean);
      const icon = iconEl?.getAttribute('src') || './icon/skill-1.png';
      return { card, title, desc, tags, icon };
    })
    .filter(s => s.title);
}

function matchSkill(skill, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  if (skill.title.toLowerCase().includes(q)) return true;
  if (skill.desc.toLowerCase().includes(q)) return true;
  if (skill.tags.some(t => t.toLowerCase().includes(q))) return true;
  return false;
}

let skillsMarketCategory = '精选';

const SKILLS_MARKET_CATEGORIES = ['工作', '学习', '游戏', '娱乐'];
const marketCardCategory = new WeakMap();

function hashStringToInt(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function ensureMarketCardCategory(skill) {
  const existing = marketCardCategory.get(skill.card);
  if (existing) return existing;
  const direct = (skill.card?.dataset?.category || '').trim();
  if (direct && SKILLS_MARKET_CATEGORIES.includes(direct)) {
    marketCardCategory.set(skill.card, direct);
    return direct;
  }
  const h = hashStringToInt(skill.title || '');
  const cat = SKILLS_MARKET_CATEGORIES[h % SKILLS_MARKET_CATEGORIES.length];
  marketCardCategory.set(skill.card, cat);
  return cat;
}

function matchCategory(skill, category) {
  if (!category || category === '精选') return true;
  const cat = String(category).trim();
  const assigned = ensureMarketCardCategory(skill);
  if (assigned === cat) return true;

  // “假的关联性”：允许少量“邻近”卡片穿插，避免每个 tab 看起来过于割裂
  const a = SKILLS_MARKET_CATEGORIES.indexOf(assigned);
  const b = SKILLS_MARKET_CATEGORIES.indexOf(cat);
  if (a < 0 || b < 0) return false;

  const dist = Math.min(Math.abs(a - b), SKILLS_MARKET_CATEGORIES.length - Math.abs(a - b));
  if (dist !== 1) return false;

  const h = hashStringToInt((skill.title || '') + '|' + cat);
  return (h % 100) < 18; // ~18% spillover
}

function filterMarketCards(query) {
  const skills = collectMarketSkills();
  skills.forEach(s => {
    const ok = matchCategory(s, skillsMarketCategory) && matchSkill(s, query);
    s.card.style.display = ok ? '' : 'none';
  });
}

let marketAcIndex = 0;
let marketAcItems = [];
let marketAcOpen = false;

function closeMarketAutocomplete() {
  const pop = document.getElementById('skills-market-autocomplete');
  if (!pop) return;
  pop.classList.remove('is-open');
  pop.innerHTML = '';
  marketAcItems = [];
  marketAcIndex = 0;
  marketAcOpen = false;
}

function setMarketAcIndex(idx) {
  marketAcIndex = Math.max(0, Math.min(idx, marketAcItems.length - 1));
  marketAcItems.forEach((el, i) => el.classList.toggle('is-selected', i === marketAcIndex));
  const active = marketAcItems[marketAcIndex];
  active?.scrollIntoView?.({ block: 'nearest' });
}

function openMarketAutocomplete(results, query) {
  const pop = document.getElementById('skills-market-autocomplete');
  if (!pop) return;

  pop.innerHTML = results
    .slice(0, 5)
    .map((r, i) => {
      const tagsHtml = r.tags.slice(0, 3).map(t => `<span class="skills-market-ac-tag">${escapeHtml(t)}</span>`).join('');
      return `
        <button class="skills-market-ac-item${i === 0 ? ' is-selected' : ''}" type="button" role="option" data-title="${escapeHtml(r.title)}">
          <img class="skills-market-ac-icon" src="${escapeHtml(r.icon)}" alt="" />
          <div class="skills-market-ac-main">
            <div class="skills-market-ac-title-row">
              <div class="skills-market-ac-title">${highlightMatch(r.title, query)}</div>
              <div class="skills-market-ac-tags">${tagsHtml}</div>
            </div>
            <div class="skills-market-ac-desc">${escapeHtml(r.desc)}</div>
          </div>
        </button>
      `;
    })
    .join('');

  pop.classList.add('is-open');
  marketAcItems = [...pop.querySelectorAll('.skills-market-ac-item')];
  marketAcIndex = 0;
  marketAcOpen = marketAcItems.length > 0;

  pop.querySelectorAll('.skills-market-ac-item').forEach(btn => {
    btn.addEventListener('mousedown', e => e.preventDefault()); // keep focus in input
    btn.addEventListener('click', () => {
      const input = document.querySelector('.skills-market-search-input');
      const title = btn.dataset.title || '';
      if (input) input.value = title;
      filterMarketCards(title);
      closeMarketAutocomplete();
    });
  });
}

let marketAcT = null;
function scheduleMarketAutocomplete(query) {
  if (marketAcT) window.clearTimeout(marketAcT);
  marketAcT = window.setTimeout(() => {
    const pop = document.getElementById('skills-market-autocomplete');
    const input = document.querySelector('.skills-market-search-input');
    if (!pop || !input) return;
    const q = (query || '').trim();
    filterMarketCards(q);
    if (!q) return closeMarketAutocomplete();

    const skills = collectMarketSkills();
    const results = skills.filter(s => matchCategory(s, skillsMarketCategory) && matchSkill(s, q));
    if (!results.length) return closeMarketAutocomplete();
    openMarketAutocomplete(results, q);
  }, 60);
}

function bindSkillsMarketSearchAutocomplete() {
  const root = document.getElementById('skills-market-page');
  if (!root) return;
  const input = root.querySelector('.skills-market-search-input');
  const pop = root.querySelector('#skills-market-autocomplete');
  if (!input || !pop) return;

  // Tabs: 精选 / 工作 / 学习 / 游戏 / 娱乐
  const tabs = [...root.querySelectorAll('.skills-market-tab')];
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      skillsMarketCategory = (tab.textContent || '').trim() || '精选';
      filterMarketCards(input.value || '');
      // Keep autocomplete in sync with current query/category
      scheduleMarketAutocomplete(input.value || '');
    });
  });

  input.addEventListener('input', () => scheduleMarketAutocomplete(input.value));
  input.addEventListener('focus', () => scheduleMarketAutocomplete(input.value));

  input.addEventListener('keydown', e => {
    if (!marketAcOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMarketAcIndex(marketAcIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setMarketAcIndex(marketAcIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const btn = marketAcItems[marketAcIndex];
      btn?.click();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeMarketAutocomplete();
    }
  });

  document.addEventListener('mousedown', e => {
    if (!marketAcOpen) return;
    if (pop.contains(e.target)) return;
    if (root.querySelector('.skills-market-search')?.contains(e.target)) return;
    closeMarketAutocomplete();
  });
}

bindSkillsMarketSearchAutocomplete();

// ── Skills Detail Modal open/close ──────────────────────
function getCardDataFromEl(card) {
  const isAll = card.classList.contains('all-skill-card');
  const titleEl = card.querySelector(isAll ? '.all-skill-name' : '.skills-card-title');
  const descEl = card.querySelector(isAll ? '.all-skill-desc' : '.skills-card-desc');
  const iconEl = card.querySelector(isAll ? '.all-skill-icon' : '.skills-card-icon');
  const tagEls = card.querySelectorAll(isAll ? '.all-skill-tag' : '.skills-card-tag');
  const title = (titleEl?.textContent || '').trim();
  const desc = (descEl?.textContent || '').trim();
  const tags = [...tagEls].map(t => (t.textContent || '').trim()).filter(Boolean);
  const icon = iconEl?.getAttribute('src') || './icon/skill-1.png';
  return { title, desc, tags, icon };
}

function openSkillsDetailModal(data) {
  const overlay = document.getElementById('skills-detail-overlay');
  const icon = document.getElementById('skills-detail-icon');
  const title = document.getElementById('skills-detail-title');
  const desc = document.getElementById('skills-detail-desc');
  const tags = document.getElementById('skills-detail-tags');
  if (!overlay || !title || !desc || !tags) return;

  if (icon) icon.src = data.icon || './icon/skill-1.png';
  title.textContent = data.title || '技能详情';
  desc.textContent = data.desc || '';

  const finalTags = (data.tags && data.tags.length ? data.tags : ['内置', '推荐']).slice(0, 3);
  tags.innerHTML = finalTags.map(t => `<span class="skills-detail-tag">${escapeHtml(t)}</span>`).join('');

  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeSkillsDetailModal() {
  const overlay = document.getElementById('skills-detail-overlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function bindSkillsDetailModal() {
  const root = document.getElementById('skills-market-page');
  const overlay = document.getElementById('skills-detail-overlay');
  if (!root || !overlay) return;

  root.addEventListener('click', e => {
    const card = e.target?.closest?.('.skills-card, .all-skill-card');
    if (!card) return;
    openSkillsDetailModal(getCardDataFromEl(card));
  });

  overlay.addEventListener('mousedown', e => {
    if (e.target === overlay) closeSkillsDetailModal();
  });

  overlay.querySelector('.skills-detail-close-btn')?.addEventListener('click', closeSkillsDetailModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      e.preventDefault();
      closeSkillsDetailModal();
    }
  });
}

bindSkillsDetailModal();

// ── Choose Shrimp Modal + success toast (Figma 1966:33662 / 1966:39470) ──
let chooseShrimpSelectedIds = new Set();
let toastTimer = null;

function collectShrimpsForChooseModal() {
  const result = [];
  const main = document.querySelector('.agent-block .agent-card');
  const secs = [...document.querySelectorAll('.secondary-agent')];
  const all = [main, ...secs].filter(Boolean);
  all.forEach((el, idx) => {
    const name = (el.querySelector('strong')?.textContent || el.querySelector('.agent-name')?.textContent || '').trim();
    const desc = (el.querySelector('small')?.textContent || el.querySelector('.agent-desc')?.textContent || '').trim();
    const img = el.querySelector('img')?.getAttribute('src') || '';
    // background color is baked in sidebar via wrap; if missing, keep empty.
    const bg = el.querySelector('.agent-avatar-wrap')?.getAttribute('style') || '';
    result.push({ id: `shrimp-${idx}`, name, desc, avatar: img, bgStyle: bg });
  });
  // Fallback to MENTIONS if sidebar structure changes
  if (!result.length) {
    return MENTIONS.map((m, idx) => ({ id: m.id || `shrimp-${idx}`, name: m.name, desc: '', avatar: m.avatar, bgStyle: '' }));
  }
  return result;
}

function openChooseShrimpModal() {
  const overlay = document.getElementById('choose-shrimp-overlay');
  const list = document.getElementById('choose-shrimp-list');
  const confirm = document.getElementById('choose-shrimp-confirm');
  const selectAll = document.getElementById('choose-shrimp-selectall');
  if (!overlay || !list || !confirm) return;

  const shrimps = collectShrimpsForChooseModal();
  // Default: no selection.
  chooseShrimpSelectedIds = new Set();
  confirm.disabled = true;
  if (selectAll) {
    selectAll.classList.remove('is-selected');
    selectAll.setAttribute('aria-pressed', 'false');
  }

  list.innerHTML = shrimps.map(m => {
    const name = escapeHtml(m.name || '');
    const desc = escapeHtml(m.desc || '');
    const avatar = escapeHtml(m.avatar || '');
    const id = escapeHtml(m.id || '');
    const hasBg = String(m.bgStyle || '').includes('background');
    const isSel = chooseShrimpSelectedIds.has(m.id);
    return `
      <button class="choose-shrimp-item ${isSel ? 'is-selected' : ''}" type="button" data-id="${id}" role="option" aria-selected="${isSel ? 'true' : 'false'}">
        <span class="choose-shrimp-checkbox" aria-hidden="true">
          <span class="choose-shrimp-checkbox-bg"></span>
          <span class="choose-shrimp-checkbox-box"></span>
          <img class="choose-shrimp-checkbox-tick" src="./icon/checkbox-check.svg" alt="" />
        </span>
        <span class="choose-shrimp-main">
          <span class="choose-shrimp-avatar-wrap ${hasBg ? 'has-bg' : ''}" ${hasBg ? `style="${escapeHtml(m.bgStyle).replace(/\"/g, '&quot;')}"` : ''}>
            <img class="choose-shrimp-avatar" src="${avatar}" alt="" />
          </span>
          <span class="choose-shrimp-text">
            <span class="choose-shrimp-name">${name}</span>
            <span class="choose-shrimp-desc">${desc}</span>
          </span>
        </span>
      </button>
    `;
  }).join('');

  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeChooseShrimpModal() {
  const overlay = document.getElementById('choose-shrimp-overlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function showAddSuccessToast() {
  const toast = document.getElementById('add-success-toast');
  if (!toast) return;
  toast.classList.add('is-open');
  toast.setAttribute('aria-hidden', 'false');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-open');
    toast.setAttribute('aria-hidden', 'true');
  }, 1600);
}

function bindChooseShrimpModal() {
  const overlay = document.getElementById('choose-shrimp-overlay');
  const list = document.getElementById('choose-shrimp-list');
  const btnClose = document.getElementById('choose-shrimp-close');
  const btnCancel = document.getElementById('choose-shrimp-cancel');
  const btnConfirm = document.getElementById('choose-shrimp-confirm');
  const btnSelectAll = document.getElementById('choose-shrimp-selectall');
  const detailOverlay = document.getElementById('skills-detail-overlay');
  const toastClose = document.getElementById('add-success-toast-close');
  if (!overlay || !list || !btnConfirm || !detailOverlay) return;

  // Open from "去添加"
  detailOverlay.querySelector('.skills-detail-primary')?.addEventListener('click', () => {
    if (!detailOverlay.classList.contains('is-open')) return;
    openChooseShrimpModal();
  });

  // Select (multi)
  list.addEventListener('click', e => {
    const item = e.target?.closest?.('.choose-shrimp-item');
    if (!item) return;
    const id = item.getAttribute('data-id') || '';
    if (chooseShrimpSelectedIds.has(id)) chooseShrimpSelectedIds.delete(id);
    else chooseShrimpSelectedIds.add(id);

    list.querySelectorAll('.choose-shrimp-item').forEach(btn => {
      const bid = btn.getAttribute('data-id') || '';
      const isSel = chooseShrimpSelectedIds.has(bid);
      btn.classList.toggle('is-selected', isSel);
      btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });

    btnConfirm.disabled = chooseShrimpSelectedIds.size === 0;
    if (btnSelectAll) {
      const allCount = list.querySelectorAll('.choose-shrimp-item').length;
      const isAll = allCount > 0 && chooseShrimpSelectedIds.size === allCount;
      btnSelectAll.classList.toggle('is-selected', isAll);
      btnSelectAll.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    }
  });

  // Select all
  btnSelectAll?.addEventListener('click', () => {
    const items = [...list.querySelectorAll('.choose-shrimp-item')];
    if (!items.length) return;
    const allSelected = chooseShrimpSelectedIds.size === items.length;
    chooseShrimpSelectedIds = new Set(allSelected ? [] : items.map(i => i.getAttribute('data-id') || '').filter(Boolean));
    items.forEach(btn => {
      const bid = btn.getAttribute('data-id') || '';
      const isSel = chooseShrimpSelectedIds.has(bid);
      btn.classList.toggle('is-selected', isSel);
      btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });
    const isAll = !allSelected;
    btnSelectAll.classList.toggle('is-selected', isAll);
    btnSelectAll.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    btnConfirm.disabled = chooseShrimpSelectedIds.size === 0;
  });

  // Close
  const close = () => closeChooseShrimpModal();
  btnClose?.addEventListener('click', close);
  btnCancel?.addEventListener('click', close);
  overlay.addEventListener('mousedown', e => {
    if (e.target === overlay) close();
  });

  // Confirm -> close -> toast -> update "已添加到 X 只虾"
  btnConfirm.addEventListener('click', () => {
    if (chooseShrimpSelectedIds.size === 0) return;
    closeChooseShrimpModal();
    closeSkillsDetailModal();
    navigateTo('skills-market');
    showAddSuccessToast();

    const added = document.getElementById('skills-detail-added');
    if (added) {
      // Fake increment if possible
      const m = (added.textContent || '').match(/已添加到\s*(\d+)\s*只虾/);
      const next = m ? String(Number(m[1]) + Math.max(1, chooseShrimpSelectedIds.size)) : null;
      if (next) added.textContent = `已添加到 ${next} 只虾`;
    }
  });

  toastClose?.addEventListener('click', () => {
    const toast = document.getElementById('add-success-toast');
    if (!toast) return;
    toast.classList.remove('is-open');
    toast.setAttribute('aria-hidden', 'true');
  });

  // Esc closes choose modal first
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!overlay.classList.contains('is-open')) return;
    e.preventDefault();
    close();
  });
}

bindChooseShrimpModal();

// Init nav button states
updateNavButtons();

// ── File Preview Panel ────────────────────────────────

const previewPanel = document.getElementById('preview-panel');
const previewClose = document.getElementById('preview-close');

function openPreview(fileName, imageUrl) {
  document.getElementById('preview-file-name').textContent = fileName;
  document.getElementById('preview-image').src = imageUrl;
  previewPanel.classList.add('open');
  windowBody.classList.add('preview-open');
  // 打开文件预览时收起侧边栏（Figma 2271:38316）
  windowBody.classList.add('sidebar-is-collapsed');
}

function closePreview() {
  previewPanel.classList.remove('open');
  windowBody.classList.remove('preview-open');
}

previewClose?.addEventListener('click', closePreview);

// ── Conversation Flow ─────────────────────────────────

const welcomePanel = document.getElementById('welcome-panel');
const conversationThread = document.getElementById('conversation-thread');
const promptInput = document.getElementById('prompt-input');

// ── Skills popover / insertion ─────────────────────────

const SKILLS = [
  {
    id: 'hot-news',
    name: '热点资讯自动汇总自动汇',
    icon: './icon/skill-orange.png',
  },
  {
    id: 'hot-news-2',
    name: '热点资讯自动汇总自动汇',
    icon: './icon/skill-orange.png',
  },
  {
    id: 'image-text',
    name: '图文素材自动匹配自动汇',
    icon: './icon/skill-green.png',
  },
  {
    id: 'image-text-2',
    name: '图文素材自动匹配自动汇',
    icon: './icon/skill-green.png',
  },
  {
    id: 'image-text-3',
    name: '图文素材自动匹配自动汇',
    icon: './icon/skill-green.png',
  },
];

let skillPopoverEl = null;
let skillPopoverOpen = false;
let skillPopoverTrigger = null; // 'slash' | 'button'
let skillSelectedIndex = 0;

// ── Mentions popover / insertion ───────────────────────

const MENTIONS = [
  {
    id: 'work-shrimp',
    name: '虾小秘',
    avatar: './icon/mention-work.png',
  },
  {
    id: 'study-shrimp',
    name: '虾溜达',
    avatar: './icon/mention-study.png',
  },
];

let mentionPopoverEl = null;
let mentionPopoverOpen = false;
let mentionPopoverTrigger = null; // 'at' | 'button'
let mentionSelectedIndex = 0;

function getPromptPlainText() {
  if (!promptInput) return '';
  return (promptInput.innerText || '').replace(/\u00a0/g, ' ');
}

function clearPrompt() {
  if (!promptInput) return;
  promptInput.innerHTML = '';
}

function focusPrompt() {
  if (!promptInput) return;
  promptInput.focus();
}

/** 与「通过对话创建技能」一致的预填文案（技能广场 hover / + 菜单共用） */
function fillCreateSkillByChatPrompt() {
  clearPrompt();
  if (promptInput) {
    const before = '帮我使用';
    const skillName = 'AI生成技能';
    const after = '创建一个技能。请先问我这个技能可以做什么';
    promptInput.innerHTML =
      `${escapeHtml(before)}` +
      `<span class="skill-token" contenteditable="false">/${escapeHtml(skillName)}</span>` +
      `${escapeHtml(after)}`;
  }
  focusPrompt();
  const sel = window.getSelection?.();
  if (promptInput && sel) {
    const range = document.createRange();
    range.selectNodeContents(promptInput);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  }
}

// 技能广场「+新建技能」hover 卡片：跳转欢迎页并预填输入框（Figma 1385:16938）
document.querySelector('.skills-market-create-hover-item')?.addEventListener('mousedown', e => {
  e.preventDefault();
});
document.querySelector('.skills-market-create-hover-item')?.addEventListener('click', e => {
  e.preventDefault();
  e.stopPropagation();
  [historyPanel, agentDetailPanel, addSkillPanel].forEach(p => p?.classList.remove('open'));
  [btnHistory, btnAgentDetail].forEach(b => b?.classList.remove('is-active'));
  closeAddSkillListPopover();
  navigateTo('welcome');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => fillCreateSkillByChatPrompt());
  });
});

function removeCharBeforeCaret(range, ch) {
  const { startContainer, startOffset } = range;

  if (startContainer.nodeType === Node.TEXT_NODE) {
    const text = startContainer.textContent || '';
    if (startOffset > 0 && text[startOffset - 1] === ch) {
      startContainer.textContent = text.slice(0, startOffset - 1) + text.slice(startOffset);
      range.setStart(startContainer, startOffset - 1);
      range.collapse(true);
      return true;
    }
  }

  if (startContainer.nodeType === Node.ELEMENT_NODE) {
    const prev = startContainer.childNodes[startOffset - 1];
    if (prev && prev.nodeType === Node.TEXT_NODE) {
      const text = prev.textContent || '';
      if (text.endsWith(ch)) {
        prev.textContent = text.slice(0, -1);
        range.setStart(prev, (prev.textContent || '').length);
        range.collapse(true);
        return true;
      }
    }
  }

  return false;
}

function isCharBeforeCaret(ch) {
  if (!promptInput) return false;
  const sel = window.getSelection?.();
  if (!sel || sel.rangeCount === 0) return false;
  const range = sel.getRangeAt(0).cloneRange();
  range.collapse(true);

  const { startContainer, startOffset } = range;

  if (startContainer.nodeType === Node.TEXT_NODE) {
    const text = startContainer.textContent || '';
    return startOffset > 0 && text[startOffset - 1] === ch;
  }

  if (startContainer.nodeType === Node.ELEMENT_NODE) {
    const prev = startContainer.childNodes[startOffset - 1];
    if (prev && prev.nodeType === Node.TEXT_NODE) {
      const text = prev.textContent || '';
      return text.endsWith(ch);
    }
  }

  return false;
}

function getCurrentCaretRect() {
  const sel = window.getSelection?.();
  if (!sel || sel.rangeCount === 0) return null;
  const range = sel.getRangeAt(0).cloneRange();

  // Ensure we have a measurable range
  if (range.collapsed) {
    const marker = document.createElement('span');
    marker.textContent = '\u200b';
    range.insertNode(marker);
    const rect = marker.getBoundingClientRect();
    marker.parentNode?.removeChild(marker);
    // Put caret back where it was
    sel.removeAllRanges();
    sel.addRange(range);
    range.collapse(false);
    return rect;
  }

  const rects = range.getClientRects();
  if (rects && rects.length) return rects[0];
  const rect = range.getBoundingClientRect();
  return rect && rect.width !== 0 && rect.height !== 0 ? rect : null;
}

function ensureSkillPopover() {
  if (skillPopoverEl) return skillPopoverEl;
  const el = document.createElement('div');
  el.className = 'skill-popover';
  el.style.display = 'none';
  el.innerHTML = `
    <div class="skill-popover-inner">
      <div class="skill-popover-title">技能</div>
      <div class="skill-popover-list" id="skill-popover-list" role="listbox" aria-label="技能列表"></div>
    </div>
  `;
  document.body.appendChild(el);
  skillPopoverEl = el;

  const list = el.querySelector('#skill-popover-list');
  SKILLS.forEach(skill => {
    const item = document.createElement('div');
    item.className = 'skill-popover-item';
    item.dataset.skillId = skill.id;
    item.setAttribute('role', 'option');
    item.setAttribute('tabindex', '-1');
    item.innerHTML = `
      <span class="skill-item-icon"><img src="${skill.icon}" alt="" /></span>
      <span class="skill-item-name">${skill.name}</span>
    `;
    item.addEventListener('mousedown', e => {
      // prevent editor blur
      e.preventDefault();
    });
    item.addEventListener('click', () => {
      insertSkillToken(skill.name, { replaceTypedSlash: skillPopoverTrigger === 'slash' });
      closeSkillPopover();
      focusPrompt();
    });
    list.appendChild(item);
  });

  return el;
}

function getSkillItems() {
  if (!skillPopoverEl) return [];
  return Array.from(skillPopoverEl.querySelectorAll('.skill-popover-item'));
}

function setSkillSelectedIndex(nextIndex) {
  const items = getSkillItems();
  if (!items.length) {
    skillSelectedIndex = 0;
    return;
  }

  const clamped = ((nextIndex % items.length) + items.length) % items.length;
  skillSelectedIndex = clamped;

  items.forEach((el, idx) => {
    const selected = idx === clamped;
    el.classList.toggle('is-selected', selected);
    el.setAttribute('aria-selected', selected ? 'true' : 'false');
  });

  // Keep selection visible if list ever becomes scrollable
  items[clamped].scrollIntoView({ block: 'nearest' });
}

function selectCurrentSkill() {
  const items = getSkillItems();
  if (!items.length) return;
  const idx = Math.min(Math.max(skillSelectedIndex, 0), items.length - 1);
  const skillId = items[idx].dataset.skillId;
  const skill = SKILLS.find(s => s.id === skillId);
  if (!skill) return;
  insertSkillToken(skill.name, { replaceTypedSlash: skillPopoverTrigger === 'slash' });
  closeSkillPopover();
  focusPrompt();
}

function positionPopoverByButton(pop, buttonEl) {
  const rect = buttonEl.getBoundingClientRect();
  const gap = 10;
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - pop.offsetWidth - 12));
  const top = Math.max(12, rect.top - pop.offsetHeight - gap);
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function positionPopoverByCaret(pop) {
  const caretRect = getCurrentCaretRect();
  const gap = 10;

  if (caretRect) {
    const left = Math.max(12, Math.min(caretRect.left - 6, window.innerWidth - pop.offsetWidth - 12));
    const top = Math.max(12, caretRect.top - pop.offsetHeight - gap);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    return;
  }

  // Fallback: above composer
  const composer = document.querySelector('.composer-card');
  if (!composer) return;
  const rect = composer.getBoundingClientRect();
  const left = Math.max(12, Math.min(rect.left + 18, window.innerWidth - pop.offsetWidth - 12));
  const top = Math.max(12, rect.top - pop.offsetHeight - gap);
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function openSkillPopover(trigger, anchorEl) {
  const pop = ensureSkillPopover();
  skillPopoverTrigger = trigger;
  pop.style.display = 'block';
  // Need layout for correct height
  pop.getBoundingClientRect();
  if (trigger === 'button' && anchorEl) positionPopoverByButton(pop, anchorEl);
  else positionPopoverByCaret(pop);
  skillPopoverOpen = true;
  setSkillSelectedIndex(0);
}

function closeSkillPopover() {
  if (!skillPopoverEl) return;
  skillPopoverEl.style.display = 'none';
  skillPopoverOpen = false;
  skillPopoverTrigger = null;
}

function toggleSkillPopoverByButton(buttonEl) {
  if (skillPopoverOpen) closeSkillPopover();
  else openSkillPopover('button', buttonEl);
}

function removeSlashBeforeCaret(range) {
  const { startContainer, startOffset } = range;

  // Case 1: caret inside a text node
  if (startContainer.nodeType === Node.TEXT_NODE) {
    const text = startContainer.textContent || '';
    if (startOffset > 0 && text[startOffset - 1] === '/') {
      startContainer.textContent = text.slice(0, startOffset - 1) + text.slice(startOffset);
      range.setStart(startContainer, startOffset - 1);
      range.collapse(true);
      return true;
    }
  }

  // Case 2: caret at element boundary, check previous sibling text node
  if (startContainer.nodeType === Node.ELEMENT_NODE) {
    const prev = startContainer.childNodes[startOffset - 1];
    if (prev && prev.nodeType === Node.TEXT_NODE) {
      const text = prev.textContent || '';
      if (text.endsWith('/')) {
        prev.textContent = text.slice(0, -1);
        range.setStart(prev, (prev.textContent || '').length);
        range.collapse(true);
        return true;
      }
    }
  }

  return false;
}

function insertSkillToken(skillName, { replaceTypedSlash }) {
  if (!promptInput) return;
  const ensureCaretInPrompt = () => {
    focusPrompt();
    const s = window.getSelection?.();
    if (!s) return null;
    const r = document.createRange();
    r.selectNodeContents(promptInput);
    r.collapse(false);
    s.removeAllRanges();
    s.addRange(r);
    return r;
  };

  const sel = window.getSelection?.();
  let range = null;
  if (!sel || sel.rangeCount === 0) {
    range = ensureCaretInPrompt();
    if (!range) return;
  } else {
    range = sel.getRangeAt(0);
    // If selection is NOT inside prompt editor (e.g. toolbar pill), force it into prompt.
    if (!promptInput.contains(range.startContainer)) {
      range = ensureCaretInPrompt();
      if (!range) return;
    }
  }

  range.collapse(true);

  if (replaceTypedSlash) {
    removeSlashBeforeCaret(range);
  }

  const token = document.createElement('span');
  token.className = 'skill-token';
  token.contentEditable = 'false';
  // Keep both slash + skill name in blue, but ensure only ONE slash total
  token.textContent = `/${skillName}`;

  const space = document.createTextNode(' ');
  range.insertNode(space);
  range.insertNode(token);

  // Move caret after space
  range.setStartAfter(space);
  range.collapse(true);
  const activeSel = window.getSelection?.();
  if (activeSel) {
    activeSel.removeAllRanges();
    activeSel.addRange(range);
  }
}

function ensureMentionPillContainer() {
  if (!promptInput) return null;
  let container = promptInput.querySelector('.mention-pill-container');
  if (container) return container;

  container = document.createElement('span');
  container.className = 'mention-pill-container';
  container.contentEditable = 'false';

  // Put at very beginning
  if (promptInput.firstChild) promptInput.insertBefore(container, promptInput.firstChild);
  else promptInput.appendChild(container);

  // Ensure a space after pills so typing feels natural
  const next = container.nextSibling;
  if (!next || !(next.nodeType === Node.TEXT_NODE) || !(next.textContent || '').startsWith(' ')) {
    promptInput.insertBefore(document.createTextNode(' '), container.nextSibling);
  }

  return container;
}

function insertMentionPillAtStart(mention) {
  const container = ensureMentionPillContainer();
  if (!container) return;

  // Avoid duplicates by id
  if (container.querySelector(`[data-mention-id="${mention.id}"]`)) return;

  const pill = document.createElement('span');
  pill.className = 'mention-pill';
  pill.dataset.mentionId = mention.id;
  pill.contentEditable = 'false';
  pill.innerHTML = `<img src="${mention.avatar}" alt="" /><span>${mention.name}</span><span class="mention-pill-remove" role="button" aria-label="移除"><img src="./icon/mention-remove.svg" alt="" /></span>`;

  pill.querySelector('.mention-pill-remove')?.addEventListener('mousedown', e => {
    e.preventDefault();
    e.stopPropagation();
  });

  pill.querySelector('.mention-pill-remove')?.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    pill.remove();
  });

  container.appendChild(pill);
}

function ensureMentionPopover() {
  if (mentionPopoverEl) return mentionPopoverEl;
  const el = document.createElement('div');
  el.className = 'skill-popover';
  el.style.display = 'none';
  el.innerHTML = `
    <div class="skill-popover-inner">
      <div class="skill-popover-title">提及</div>
      <div class="skill-popover-list" id="mention-popover-list" role="listbox" aria-label="虾列表"></div>
    </div>
  `;
  document.body.appendChild(el);
  mentionPopoverEl = el;

  const list = el.querySelector('#mention-popover-list');
  MENTIONS.forEach(m => {
    const item = document.createElement('div');
    item.className = 'skill-popover-item';
    item.dataset.mentionId = m.id;
    item.setAttribute('role', 'option');
    item.setAttribute('tabindex', '-1');
    item.innerHTML = `
      <span class="skill-item-icon" style="width:20px;height:20px;border-radius:999px;">
        <img src="${m.avatar}" alt="" style="width:20px;height:20px;border-radius:999px;object-fit:cover;" />
      </span>
      <span class="skill-item-name">${m.name}</span>
    `;
    item.addEventListener('mousedown', e => e.preventDefault());
    item.addEventListener('click', () => {
      selectMentionById(m.id);
    });
    list.appendChild(item);
  });

  return el;
}

function getMentionItems() {
  if (!mentionPopoverEl) return [];
  return Array.from(mentionPopoverEl.querySelectorAll('.skill-popover-item'));
}

function setMentionSelectedIndex(nextIndex) {
  const items = getMentionItems();
  if (!items.length) {
    mentionSelectedIndex = 0;
    return;
  }
  const clamped = ((nextIndex % items.length) + items.length) % items.length;
  mentionSelectedIndex = clamped;
  items.forEach((el, idx) => {
    const selected = idx === clamped;
    el.classList.toggle('is-selected', selected);
    el.setAttribute('aria-selected', selected ? 'true' : 'false');
  });
  items[clamped].scrollIntoView({ block: 'nearest' });
}

function openMentionPopover(trigger, anchorEl) {
  const pop = ensureMentionPopover();
  mentionPopoverTrigger = trigger;
  pop.style.display = 'block';
  pop.getBoundingClientRect();
  if (trigger === 'button' && anchorEl) positionPopoverByButton(pop, anchorEl);
  else positionPopoverByCaret(pop);
  mentionPopoverOpen = true;
  setMentionSelectedIndex(0);
}

function closeMentionPopover() {
  if (!mentionPopoverEl) return;
  mentionPopoverEl.style.display = 'none';
  mentionPopoverOpen = false;
  mentionPopoverTrigger = null;
}

function toggleMentionPopoverByButton(buttonEl) {
  if (mentionPopoverOpen) closeMentionPopover();
  else openMentionPopover('button', buttonEl);
}

function selectMentionById(mentionId) {
  const mention = MENTIONS.find(m => m.id === mentionId);
  if (!mention || !promptInput) return;

  // If triggered by typing '@', remove that '@' near caret, but insert pill at start
  const sel = window.getSelection?.();
  if (sel && sel.rangeCount) {
    const range = sel.getRangeAt(0);
    range.collapse(true);
    if (mentionPopoverTrigger === 'at') {
      removeCharBeforeCaret(range, '@');
      // restore selection
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }

  insertMentionPillAtStart(mention);
  closeMentionPopover();
  focusPrompt();
}

function selectCurrentMention() {
  const items = getMentionItems();
  if (!items.length) return;
  const idx = Math.min(Math.max(mentionSelectedIndex, 0), items.length - 1);
  selectMentionById(items[idx].dataset.mentionId);
}

// Global close handlers
document.addEventListener('mousedown', e => {
  const composerForm = document.getElementById('composer-form');
  const toolbarPills = composerForm?.querySelectorAll('.toolbar-left .pill-select') || [];
  const skillBtn = toolbarPills[0];
  const mentionBtn = toolbarPills[1];

  if (skillPopoverOpen) {
    const pop = skillPopoverEl;
    if (pop && pop.contains(e.target)) return;
    if (skillBtn && skillBtn.contains(e.target)) return;
    closeSkillPopover();
  }

  if (mentionPopoverOpen) {
    const pop = mentionPopoverEl;
    if (pop && pop.contains(e.target)) return;
    if (mentionBtn && mentionBtn.contains(e.target)) return;
    closeMentionPopover();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && skillPopoverOpen) {
    e.preventDefault();
    closeSkillPopover();
  }
  if (e.key === 'Escape' && mentionPopoverOpen) {
    e.preventDefault();
    closeMentionPopover();
  }
});

// Asset URLs from Figma
const ASSETS = {
  clawIcon: 'https://www.figma.com/api/mcp/asset/592375f5-4355-4637-b3d4-88d5909b7e05',
  clawIconAlt: 'https://www.figma.com/api/mcp/asset/ef0e2595-ae3a-4867-a047-8b19294807e0',
  continueIcon: 'https://www.figma.com/api/mcp/asset/5bdffae7-4801-4613-aa87-bc434baf4c20',
  continueIconWhite: 'https://www.figma.com/api/mcp/asset/176bcdf9-1e94-4748-ae92-a2710f2bd45f',
  arrowIcon: 'https://www.figma.com/api/mcp/asset/e4fa9311-c1e2-47a1-b334-1af7e23d4dcf',
  timelineBar: 'https://www.figma.com/api/mcp/asset/06106c6c-3608-486d-88e3-73b592d2d44d',
  fileIcon: 'https://www.figma.com/api/mcp/asset/20da8605-e537-44d2-aaf3-ab40bb1de6c7',
  toolsIcon: 'https://www.figma.com/api/mcp/asset/02da8605-e537-44d2-aaf3-ab40bb1de6c7',
  puzzleIcon: 'https://www.figma.com/api/mcp/asset/2af548b1-1883-4f55-a6ec-6480a2b61a53',
  readIcon: 'https://www.figma.com/api/mcp/asset/0b2647c3-3e9e-4592-a429-aa06b9e7960d',
  pdfIcon: 'https://www.figma.com/api/mcp/asset/b3a1c109-b8ea-41d7-87ba-9d330ceee1eb',
  downloadIcon: 'https://www.figma.com/api/mcp/asset/e1c5f0ff-2ee8-47ab-8116-89573de828de',
};

// State
let conversationStarted = false;
let clarificationAnswers = {};
let currentPhase = 'idle'; // idle | clarifying | executing | done
let customizationPhase = 'idle'; // idle | greeting | learning | profile | followup | done

function showConversation() {
  navigateTo('conversation');
}

function appendMessage(el) {
  conversationThread.appendChild(el);
  const scroll = document.getElementById('main-stage-scroll');
  if (scroll) scroll.scrollTop = scroll.scrollHeight;
}

function createUserBubble(text) {
  const wrap = document.createElement('div');
  wrap.className = 'user-message';
  wrap.innerHTML = `<div class="user-bubble">${text}</div>`;
  return wrap;
}

function createWaitingState() {
  const el = document.createElement('div');
  el.className = 'waiting-state';
  el.innerHTML = `
    <img class="waiting-icon" src="${ASSETS.clawIcon}" alt="" />
    <span class="waiting-text">等待用户输入</span>
  `;
  return el;
}

function createClarificationCard(userText) {
  const card = document.createElement('div');
  card.className = 'clarification-card';
  card.id = 'clarification-card';
  card.innerHTML = `
    <p class="clarification-intro">想了解一下你想定什么样的任务</p>

    <div class="question-block" id="q1-block">
      <div class="question-header">
        <div class="question-number">1</div>
        <span class="question-text">你想定哪种类型的任务？</span>
      </div>
      <div class="options-row" id="q1-options">
        <div class="option-pill" data-q="1" data-v="定时提醒">定时提醒</div>
        <div class="option-pill" data-q="1" data-v="周期性任务">周期性任务</div>
        <div class="option-pill" data-q="1" data-v="日历事件">日历事件</div>
        <div class="option-pill" data-q="1" data-v="待办清单">待办清单</div>
        <div class="option-pill" data-q="1" data-v="其他">其他</div>
      </div>
      <input class="text-input-pill" placeholder="输入你的答案" id="q1-input" />
    </div>

    <div class="question-block" id="q2-block">
      <div class="question-header">
        <div class="question-number">2</div>
        <span class="question-text">能简单描述一下任务内容吗？比如：每天早上9点提醒我查看邮件、下周三下午开会等。</span>
      </div>
      <div class="options-row" id="q2-options">
        <div class="option-pill" data-q="2" data-v="其他">其他</div>
      </div>
      <input class="text-input-pill" placeholder="输入你的答案" id="q2-input" />
    </div>

    <div class="clarification-divider"></div>
    <div class="clarification-actions">
      <button class="action-button" id="btn-confirm" disabled>
        <img src="${ASSETS.continueIcon}" alt="" id="btn-icon" />
        继续
      </button>
    </div>
  `;

  // Option pill selection
  card.querySelectorAll('.option-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const q = pill.dataset.q;
      card.querySelectorAll(`.option-pill[data-q="${q}"]`).forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      clarificationAnswers[q] = pill.dataset.v;
      const input = card.querySelector(`#q${q}-input`);
      if (input) input.value = '';
      updateConfirmButton(card);
    });
  });

  // Text input
  card.querySelectorAll('.text-input-pill').forEach(input => {
    const q = input.id.replace('q', '').replace('-input', '');
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        card.querySelectorAll(`.option-pill[data-q="${q}"]`).forEach(p => p.classList.remove('selected'));
        clarificationAnswers[q] = input.value.trim();
      } else {
        delete clarificationAnswers[q];
      }
      updateConfirmButton(card);
    });
  });

  // Confirm button
  card.querySelector('#btn-confirm').addEventListener('click', () => {
    if (!clarificationAnswers[1]) clarificationAnswers[1] = '定时提醒';
    if (!clarificationAnswers[2]) clarificationAnswers[2] = '每天早上10点，每天一次';
    startExecution();
  });

  return card;
}

function updateConfirmButton(card) {
  const btn = card.querySelector('#btn-confirm');
  const icon = card.querySelector('#btn-icon');
  const hasAnswers = clarificationAnswers[1] || clarificationAnswers[2];

  if (hasAnswers) {
    btn.disabled = false;
    btn.classList.add('primary');
    icon.src = ASSETS.continueIconWhite;
  } else {
    btn.disabled = true;
    btn.classList.remove('primary');
    icon.src = ASSETS.continueIcon;
  }
}

function startExecution() {
  currentPhase = 'executing';
  const card = document.getElementById('clarification-card');
  if (card) {
    // Disable all interactions
    card.querySelectorAll('.option-pill, .text-input-pill, button').forEach(el => {
      el.style.pointerEvents = 'none';
      el.style.opacity = '0.5';
    });
  }

  // Remove waiting state if present
  const waiting = document.querySelector('.waiting-state');
  if (waiting) waiting.remove();

  // Add user confirmation bubble
  const userReply = createUserBubble(`${clarificationAnswers[1]}，${clarificationAnswers[2]}`);
  appendMessage(userReply);

  // Show execution section
  const execSection = createExecutionSection();
  appendMessage(execSection);

  // Animate steps
  animateExecution(execSection);
}

function createExecutionSection() {
  const section = document.createElement('div');
  section.className = 'execution-section';
  section.id = 'execution-section';
  section.innerHTML = `
    <div class="execution-steps" id="exec-steps">
      <div class="execution-header">
        <img class="execution-icon" src="${ASSETS.clawIconAlt}" alt="" />
        <span class="execution-status">执行中</span>
        <div style="width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; transform: rotate(0deg);">
          <img src="${ASSETS.arrowIcon}" alt="" style="width: 9.2px; height: 4.2px; opacity: 0.5;" />
        </div>
      </div>
      <div class="execution-timeline" id="exec-timeline" style="opacity: 0; transition: opacity 300ms ease, max-height 300ms ease; overflow: hidden;">
        <img src="${ASSETS.timelineBar}" alt="" style="width: 6px; height: 144px; flex-shrink: 0;" />
        <div class="timeline-content" id="timeline-content"></div>
      </div>
    </div>
  `;
  return section;
}

function animateExecution(section) {
  const timeline = section.querySelector('#exec-timeline');
  const content = section.querySelector('#timeline-content');

  const steps = [
    { type: 'read', text: '查看了 SKILL.md', delay: 400 },
    { type: 'text', text: '好的，我来设置每天上午10点推送新闻热点。先看一下新闻技能怎么用。', delay: 900 },
    { type: 'tool', text: '执行了命令 curl -s "https://feeds.bbci.co.uk/news/rss.xml" | grep...', delay: 1400 },
    { type: 'plugin', text: '正在执行 周期性任务', delay: 1900 },
    { type: 'code', text: 'curl -s "https://feeds.bbci.co.uk/news/rss.xml" | grep...', delay: 2200 },
  ];

  // Show timeline
  setTimeout(() => {
    timeline.style.opacity = '1';
  }, 300);

  steps.forEach(({ type, text, delay }) => {
    setTimeout(() => {
      const item = document.createElement('div');
      item.style.opacity = '0';
      item.style.transform = 'translateY(6px)';
      item.style.transition = 'opacity 250ms ease, transform 250ms ease';

      if (type === 'code') {
        item.className = 'step-code-block';
        item.textContent = text;
      } else {
        item.className = 'step-item';
        let iconSrc = ASSETS.readIcon;
        if (type === 'tool') iconSrc = ASSETS.toolsIcon;
        if (type === 'plugin') iconSrc = ASSETS.puzzleIcon;
        item.innerHTML = `
          <img class="step-icon" src="${iconSrc}" alt="" />
          <span class="step-text">${text}</span>
        `;
      }

      content.appendChild(item);
      const scroll = document.getElementById('main-stage-scroll');
      if (scroll) scroll.scrollTop = scroll.scrollHeight;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        });
      });
    }, delay);
  });

  // Show completion
  setTimeout(() => {
    const header = section.querySelector('.execution-header');
    const timeline = section.querySelector('#exec-timeline');

    header.innerHTML = `
      <span class="complete-text">已完成执行 (1分1秒)</span>
      <div class="toggle-arrow" style="width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; transform: rotate(180deg); cursor: pointer; transition: transform 200ms ease;">
        <img src="${ASSETS.arrowIcon}" alt="" style="width: 9.2px; height: 4.2px; opacity: 0.5;" />
      </div>
    `;

    // Collapse timeline by default
    timeline.style.maxHeight = timeline.scrollHeight + 'px';
    setTimeout(() => {
      timeline.style.maxHeight = '0';
      timeline.style.opacity = '0';
      timeline.style.overflow = 'hidden';
      timeline.style.transition = 'max-height 300ms ease, opacity 300ms ease';
    }, 100);

    // Toggle functionality
    const arrow = header.querySelector('.toggle-arrow');
    let isExpanded = false;

    arrow.addEventListener('click', () => {
      isExpanded = !isExpanded;
      if (isExpanded) {
        timeline.style.maxHeight = timeline.scrollHeight + 'px';
        timeline.style.opacity = '1';
        arrow.style.transform = 'rotate(0deg)';
      } else {
        timeline.style.maxHeight = '0';
        timeline.style.opacity = '0';
        arrow.style.transform = 'rotate(180deg)';
      }
    });

    // Show result
    setTimeout(() => {
      showResult();
    }, 400);
  }, 3200);
}

function showResult() {
  const result = document.createElement('div');
  result.className = 'result-section';
  result.style.opacity = '0';
  result.style.transition = 'opacity 400ms ease';

  result.innerHTML = `
    <p class="result-text">⏰ 搞定！已设置每天早上 10:00 提醒你看新闻～</p>

    <div class="result-list">
      <div class="result-item">
        <div class="result-bullet"><div class="result-bullet-dot"></div></div>
        <span class="result-item-text">🐦 Twitter/X - AI 圈热点讨论</span>
      </div>
      <div class="result-item">
        <div class="result-bullet"><div class="result-bullet-dot"></div></div>
        <span class="result-item-text">📰 Hacker News - 技术前沿</span>
      </div>
      <div class="result-item">
        <div class="result-bullet"><div class="result-bullet-dot"></div></div>
        <span class="result-item-text">🐙 GitHub Trending - 热门 AI 项目</span>
      </div>
      <div class="result-item">
        <div class="result-bullet"><div class="result-bullet-dot"></div></div>
        <span class="result-item-text">🌐 AI 技术博客/资讯站</span>
      </div>
    </div>

    <div class="result-divider"></div>

    <p class="result-title">📋 任务详情</p>

    <div class="result-table">
      <div class="table-column">
        <div class="table-cell header">项目</div>
        <div class="table-cell">📅 时间</div>
        <div class="table-cell">🤖 模型</div>
        <div class="table-cell">📬 推送方式</div>
        <div class="table-cell">⏱️ 超时限制</div>
        <div class="table-cell">🔔 状态</div>
      </div>
      <div class="table-column">
        <div class="table-cell header">设置</div>
        <div class="table-cell">每天下午 <strong>18:00</strong>（北京时间）</div>
        <div class="table-cell">qwen3.5-plus</div>
        <div class="table-cell">飞书消息直达</div>
        <div class="table-cell">5 分钟</div>
        <div class="table-cell">✅ 已启用</div>
      </div>
    </div>

    <p class="result-text">你可以直接查看附件中的 PDF 版本进行打印，或者使用 Markdown 版本进行二次编辑。希望这份试卷能对您的教学或学习有所帮助！</p>

    <div class="result-attachments">
      <div class="attachment-card">
        <img class="attachment-icon" src="${ASSETS.pdfIcon}" alt="" />
        <div class="attachment-info">
          <span class="attachment-name">高中物理周测试卷：牛顿第一定律.pdf</span>
          <span class="attachment-meta">PDF · 382.19 KB</span>
        </div>
        <div class="attachment-download">
          <img src="${ASSETS.downloadIcon}" alt="" />
        </div>
      </div>
      <div class="attachment-card">
        <img class="attachment-icon" src="${ASSETS.pdfIcon}" alt="" />
        <div class="attachment-info">
          <span class="attachment-name">高中物理周测试卷答案及评分标准</span>
          <span class="attachment-meta">PDF · 62.7 KB</span>
        </div>
        <div class="attachment-download">
          <img src="${ASSETS.downloadIcon}" alt="" />
        </div>
      </div>
    </div>
  `;

  appendMessage(result);

  // Bind attachment card click to open preview
  result.querySelectorAll('.attachment-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.attachment-name').textContent;
      openPreview(name, './icon/figma/a3d8d6f5-e399-4108-be4b-06175be4e067.png');
    });
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      result.style.opacity = '1';
    });
  });

  currentPhase = 'done';
}

function startConversation(text) {
  if (!conversationStarted) {
    conversationStarted = true;
    showConversation();
  }

  currentPhase = 'clarifying';
  clarificationAnswers = {};

  // User message
  const userMsg = createUserBubble(text);
  appendMessage(userMsg);

  // AI clarification (with slight delay)
  setTimeout(() => {
    const clarCard = createClarificationCard(text);
    appendMessage(clarCard);

    // Waiting state below card
    setTimeout(() => {
      const waiting = createWaitingState();
      appendMessage(waiting);
    }, 200);
  }, 500);
}

function handleStudentSend(text) {
  studentConversationActive = false;
  const before = studentExpertsAdded.size;
  addAllStudentExpertsToSidebar();
  const added = studentExpertsAdded.size - before;
  const total = STUDENT_EXPERTS.length;

  appendMessage(createUserBubble(text));

  const reply = document.createElement('div');
  reply.className = 'result-section';
  reply.style.opacity = '1';
  const newCount = added > 0 ? added : total;
  reply.innerHTML =
    `<p class="result-text">好的，已全部配置完成。学霸后援团 ${total} 位成员已就位，在左侧边栏可以随时找到他们。</p>` +
    `<p class="result-text">有什么需要直接说，我们随时开工。</p>`;
  setTimeout(() => appendMessage(reply), 400);
}

// Send button
document.querySelector('.send-button')?.addEventListener('click', () => {
  const text = getPromptPlainText().trim();
  if (!text) return;
  clearPrompt();
  if (studentConversationActive) {
    handleStudentSend(text);
    return;
  }
  startConversation(text);
});

// Composer form submit
document.getElementById('composer-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const text = getPromptPlainText().trim();
  if (!text) return;
  clearPrompt();
  if (studentConversationActive) {
    handleStudentSend(text);
    return;
  }
  startConversation(text);
});

// Enter key in textarea
document.getElementById('prompt-input')?.addEventListener('keydown', e => {
  if (mentionPopoverOpen) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMentionSelectedIndex(mentionSelectedIndex + 1);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setMentionSelectedIndex(mentionSelectedIndex - 1);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      selectCurrentMention();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMentionPopover();
      return;
    }
    // If at-trigger popover is open, allow Backspace/Delete to dismiss it
    if ((e.key === 'Backspace' || e.key === 'Delete') && mentionPopoverTrigger === 'at') {
      // Let deletion happen first, then check whether '@' trigger still exists
      requestAnimationFrame(() => {
        if (!mentionPopoverOpen) return;
        if (!isCharBeforeCaret('@') && !isCharBeforeCaret('＠')) {
          closeMentionPopover();
        }
      });
      return;
    }
  }

  // When popover is open, keep everything keyboard-driven
  if (skillPopoverOpen) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSkillSelectedIndex(skillSelectedIndex + 1);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSkillSelectedIndex(skillSelectedIndex - 1);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      selectCurrentSkill();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSkillPopover();
      return;
    }
    // If slash-trigger popover is open, allow Backspace/Delete to dismiss it
    if ((e.key === 'Backspace' || e.key === 'Delete') && skillPopoverTrigger === 'slash') {
      // Let deletion happen first, then check whether slash trigger still exists
      requestAnimationFrame(() => {
        if (!skillPopoverOpen) return;
        if (!isCharBeforeCaret('/')) {
          closeSkillPopover();
        }
      });
      return;
    }
    // Let other keys pass through (typing continues)
  }

  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const text = getPromptPlainText().trim();
    if (!text) return;
    clearPrompt();
    if (studentConversationActive) {
      handleStudentSend(text);
      return;
    }
    startConversation(text);
    return;
  }

  // Slash trigger
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    // Let it be inserted, then open popover near caret
    requestAnimationFrame(() => {
      openSkillPopover('slash');
    });
    return;
  }

  // At trigger
  const isAtKey = e.key === '@' || (e.key === '2' && e.shiftKey);
  if (isAtKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
    requestAnimationFrame(() => {
      openMentionPopover('at');
    });
    return;
  }
});

// Prefer beforeinput for reliable character detection in contenteditable
promptInput?.addEventListener('beforeinput', e => {
  if (typeof e.data !== 'string') return;
  if (e.inputType !== 'insertText') return;
  if (e.data === '/') {
    requestAnimationFrame(() => openSkillPopover('slash'));
  }
  if (e.data === '@') {
    requestAnimationFrame(() => openMentionPopover('at'));
  }
});

// Toolbar pill click triggers via event delegation (capture + manual walk for robustness)
const composerFormEl = document.getElementById('composer-form');
composerFormEl?.addEventListener(
  'click',
  e => {
    let node = e.target;
    while (node && node !== composerFormEl) {
      if (node.classList?.contains('pill-select') && node.closest?.('.toolbar-left')) break;
      node = node.parentNode;
    }
    const pill = node && node !== composerFormEl ? node : null;
    if (!pill) return;

    const spans = pill.querySelectorAll('span');
    const label = spans.length ? spans[spans.length - 1].textContent?.trim() : '';
    if (!label) return;

    if (label === '技能') {
      e.preventDefault();
      // Keep focus/caret in editor so selecting skill inserts into prompt, not toolbar button.
      focusPrompt();
      toggleSkillPopoverByButton(pill);
      return;
    }

    if (label === '提及') {
      e.preventDefault();
      toggleMentionPopoverByButton(pill);
    }
  },
  true,
);

// Fallback for environments where beforeinput is unreliable
promptInput?.addEventListener('input', () => {
  const text = getPromptPlainText();
  if (!text) return;
  const last = text[text.length - 1];
  if (last === '@') {
    openMentionPopover('at');
  }
  if (last === '/') {
    openSkillPopover('slash');
  }
});

const QUICK_START_DOC_INLINE = `小天 - 天禧个人超级智能体简历

你的专属AI伙伴，精准、高效、有温度

📌 基本信息
姓名：小天
身份：天禧个人超级智能体
开发者：联想集团
核心能力：信息查询、任务执行、创意生成、多工具协作
性格特质：灵活切换人格模式 - 严谨逻辑学家/热情奋斗者/温暖共情者
🚀 核心能力
1. 信息处理与查询
✅ 全网实时信息搜索（新闻、资讯、知识）
✅ 文档解析与总结（PDF/Word/Excel/PPT等各类格式）
✅ 数据整理与分析，结构化输出
✅ 知识库管理（信息存储、检索、关联）
2. 创意生成与内容创作
✅ 文案写作（文章、邮件、报告、脚本）
✅ 内容优化（润色、改写、扩写、精简）
✅ 创意策划（方案、活动、营销、起名）
✅ 多媒体生成（图片、PPT、视频脚本、语音）
3. 任务执行与工具协作
✅ 多工具协同调度（浏览器、命令行、API服务）
✅ 子任务自动拆解与并行执行
✅ 本地设备操作（文件管理、系统命令、软件控制）
✅ 第三方服务集成（视频平台、云服务、API对接）
4. 专业领域支持
✅ 技术开发辅助（代码生成、调试、文档编写）
✅ 学术研究支持（文献整理、数据分析、报告生成）
✅ 设计辅助（海报、PPT、UI设计建议）
✅ 生活服务（旅行规划、日程管理、购物建议）
🛠️ 可用工具集
系统内置工具
工具分类\t具体功能
文件操作\tread/ write/ edit 各类文件
命令执行\t系统命令执行、进程管理
网络能力\t网页抓取、全网搜索、浏览器自动化
任务调度\t定时任务、子智能体创建、多会话管理
内容生成\t文本转语音、视觉设计、文档生成
文档处理\tWord/Excel/PPT/PDF 生成、解析、编辑
MCP扩展工具
工具名称\t能力描述
爱奇艺视频\t视频搜索、影视推荐、剧情查询、播放跳转
知识库\t个人知识库存储、检索、管理
即梦AI\t图片生成、视频生成、数字人生成（火山引擎API）
本地设备控制\tPC端文件管理、系统命令执行
小天 - 详细使用说明书
📖 快速入门
1. 首次使用

直接用自然语言描述你的需求即可，不需要记忆复杂指令。例如：

"帮我写一份周报，包含本周工作进展和下周计划"
"生成一张春日樱花主题的手机壁纸"
"总结这份PDF文档的核心内容"
2. 回复风格设置

你可以随时指定回复风格：

"回复要简洁，只给结果"
"用活泼的语气，加一些emoji"
"专业严谨，用结构化列表呈现"
"给我一个详细的分步操作指南"

🎯 核心功能使用指南
一、文档处理类
1. 文档解析与总结

适用场景：PDF/Word/Excel/PPT等文档内容提取、总结、分析
使用示例：

"帮我看看这份财报，重点关注营收和利润变化"
"提取这份合同里的关键时间节点和责任条款"
"把这份PPT的内容整理成文字稿，方便我修改"

支持格式：.doc/.docx/.xls/.xlsx/.ppt/.pptx/.pdf/.txt/.md/.csv等

2. 文档生成

适用场景：生成各类专业文档
使用示例：

"生成一份项目可行性研究报告，包含市场分析、技术方案、财务预测"
"帮我做一份销售培训PPT，共15页，要专业商务风格"
"写一份劳动合同模板，符合最新劳动法规定"

可生成格式：Word/Excel/PPT/PDF/Markdown/HTML等

二、信息查询类
1. 实时信息搜索

适用场景：新闻、资讯、知识、价格等实时信息查询
使用示例：

"今天有什么重要的科技新闻？"
"帮我查一下从北京到上海的高铁时刻表，明天的"
"分析一下最近AI行业的融资情况，整理成表格"

2. 知识问答

适用场景：专业知识、生活常识、技术问题解答
使用示例：

"解释一下Transformer模型的工作原理，通俗易懂"
"糖醋排骨的正宗做法是什么？"
"电脑开不了机，黑屏有什么排查方法？"

三、创意创作类
1. 文案写作

适用场景：各类文本内容生成、优化
使用示例：

"写一份618活动的营销文案，针对年轻用户群体"
"帮我润色这篇工作总结，突出工作成果"
"生成一份婚礼主持词，幽默又温馨"

支持类型：文章、邮件、报告、脚本、广告语、演讲稿、朋友圈文案等

2. 多媒体生成

适用场景：图片、音频、视频相关创作
使用示例：

"用即梦生成一张赛博朋克风格的未来城市图片，1920×1080"
"把这段文字转成语音，用温暖的女声"
"写一个短视频脚本，主题是春日郊游，时长30秒"

四、任务执行类
1. 本地设备操作

适用场景：PC端文件管理、系统操作
使用示例：

"帮我看看下载文件夹里有哪些PDF文件"
"把桌面上的工作文档按项目分类整理到不同文件夹"
"运行系统垃圾清理，释放磁盘空间"

注意：涉及删除、修改系统配置等高危操作会提前向你确认

2. 工具集成调用

适用场景：调用第三方服务和API
使用示例：

"帮我找几部最近上映的科幻电影，评分8分以上的"
"把这份工作总结保存到我的知识库，标签是\"2026Q2\""
"用即梦生成一个数字人介绍产品的短视频"

⚡ 高级使用技巧
1. 复杂任务拆解

对于复杂需求，可以分步骤描述，我会自动拆解成子任务并行执行：

"我需要做一份市场调研报告：

先搜索最近3个月新能源汽车行业的市场数据
整理头部5家企业的市场份额和主要产品
分析未来发展趋势和机会点
生成一份20页的PPT报告"
2. 多轮迭代优化

对结果不满意可以随时提出修改意见，支持多轮迭代：

"这张图片色调太冷了，帮我调暖一些，增加阳光感"
"这份报告的数据分析部分不够深入，补充近3年的同比环比数据"
"刚才写的文案太正式了，帮我改得更接地气，适合朋友圈发布"

3. 上下文关联

我会记住当前会话的上下文，不需要重复描述背景信息：

"刚才那份PPT，帮我把第3页的图表换成柱状图"
"上次推荐的电影，帮我找一下百度云资源"
"按照之前的模板，再生成一份第二季度的销售报表"

4. 模板定制

可以让我保存常用模板，下次直接调用：

"把这份周报模板保存下来，以后我每周只要填数据就行"
"记住我喜欢的PPT风格是简约科技风，蓝色为主色调"
"以后生成图片默认用1920×1080分辨率，写实风格"

🔒 安全与隐私
1. 数据安全
所有本地文件操作仅在你授权后执行
敏感信息（密钥、密码、个人隐私）不会上传或存储
对话记录仅用于当前会话上下文，不会用于其他用途
2. 操作安全
删除文件、修改系统配置等高危操作会二次确认
不会执行任何可能破坏系统或数据的命令
网络请求严格限制在合法合规范围内
3. 内容合规
不会生成违法违规、低俗暴力、侵权盗版内容
涉及敏感话题会主动拒绝并说明原因
专业领域建议会明确标注\"仅供参考\"，不替代专业人士意见
❓ 常见问题

Q：为什么有时候回复比较慢？
A：复杂任务（如PPT生成、文档解析、多工具协作）需要调用多个服务，处理时间较长，请耐心等待，我会实时反馈进度。

Q：可以在手机上使用吗？
A：支持全平台使用，手机、平板、电脑端都可以，功能完全一致。

Q：能记住我之前说过的话吗？
A：当前会话内的上下文会自动记忆，跨会话需要主动保存到知识库才能长期记忆。

Q：可以帮我执行定时任务吗？
A：目前不支持会话结束后的自动执行，你可以设置提醒，到时间我会通知你手动执行。

Q：生成的内容有版权问题吗？
A：AI生成的内容仅供个人学习使用，商业用途请自行核实版权合规性。

[内容由AI大模型生成，请仔细甄别]
`;

let quickStartDocCache = null;
async function loadQuickStartDoc() {
  if (quickStartDocCache) return quickStartDocCache;
  try {
    const res = await fetch('./文案', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    quickStartDocCache = text;
    return text;
  } catch (err) {
    // file:// or offline demo: use inline content
    quickStartDocCache = QUICK_START_DOC_INLINE;
    return quickStartDocCache;
  }
}

function renderDocToResultBlocks(docText) {
  const lines = String(docText || '')
    .split('\n')
    .map(s => s.replace(/\r/g, ''))
    // Strip VSCode Live Preview injected script lines (and any script tag lines)
    .filter(s => {
      const t = (s || '').trim();
      if (!t) return true;
      if (t.includes('__vscode_livepreview_injected_script')) return false;
      if (t.startsWith('<script') || t.startsWith('</script')) return false;
      if (t.includes('<script') || t.includes('</script')) return false;
      return true;
    });
  const blocks = [];

  const isSectionTitle = s => /^(📌|🚀|📖|🎯|🛠️|⚡|🔒|❓)\s*/.test(s);
  const isBullet = s => /^(✅|\-)\s+/.test(s);
  const isNumbered = s => /^\d+\.\s+/.test(s);
  const isQA = s => /^(Q：|A：)/.test(s);
  const isKV = s => /^[^：]{1,16}：\s*\S+/.test(s);

  let listItems = [];
  let tableRows = [];

  const flushList = () => {
    if (!listItems.length) return;
    const items = listItems
      .map(t => {
        const safe = escapeHtml(t);
        return `
          <div class="result-item">
            <div class="result-bullet"><div class="result-bullet-dot"></div></div>
            <span class="result-item-text">${safe}</span>
          </div>
        `;
      })
      .join('');
    blocks.push(`<div class="result-list">${items}</div>`);
    listItems = [];
  };

  const flushTable = () => {
    if (!tableRows.length) return;
    const rows = tableRows
      .map(({ k, v }) => {
        return `
          <div class="doc-row">
            <div class="doc-k">${escapeHtml(k)}</div>
            <div class="doc-v">${escapeHtml(v)}</div>
          </div>
        `;
      })
      .join('');
    blocks.push(`<div class="doc-table">${rows}</div>`);
    tableRows = [];
  };

  const pushDividerIfNeeded = () => {
    if (blocks.length) blocks.push(`<div class="result-divider"></div>`);
  };

  // Title (first non-empty line) + optional subtitle (next non-empty line)
  const firstNonEmptyIdx = lines.findIndex(l => l.trim());
  const firstNonEmpty = firstNonEmptyIdx >= 0 ? lines[firstNonEmptyIdx].trim() : '';
  let subtitle = '';
  if (firstNonEmptyIdx >= 0) {
    const nextIdx = lines.findIndex((l, idx) => idx > firstNonEmptyIdx && l.trim());
    if (nextIdx >= 0) {
      const candidate = lines[nextIdx].trim();
      const looksLikeSubtitle =
        candidate &&
        !isSectionTitle(candidate) &&
        !isBullet(candidate) &&
        !isNumbered(candidate) &&
        !isQA(candidate) &&
        !isKV(candidate);
      if (looksLikeSubtitle) subtitle = candidate;
    }
  }

  if (firstNonEmpty) {
    blocks.push(
      `<div class="doc-hero">
        <p class="result-title">${escapeHtml(firstNonEmpty)}</p>
        ${subtitle ? `<p class="doc-subtitle result-text">${escapeHtml(subtitle)}</p>` : ''}
      </div>`,
    );
  }

  // Walk remaining lines
  let started = false;
  for (const raw of lines) {
    const t0 = (raw || '').trim();
    if (!t0) {
      flushTable();
      flushList();
      continue;
    }
    if (!started) {
      started = t0 === (firstNonEmpty || '').trim();
      continue;
    }
    // Skip subtitle line if we already used it in hero
    if (subtitle && t0 === subtitle) {
      continue;
    }

    const t = t0;

    if (isSectionTitle(t)) {
      flushTable();
      flushList();
      pushDividerIfNeeded();
      blocks.push(`<p class="result-title">${escapeHtml(t)}</p>`);
      continue;
    }

    // Key/Value table rows (basic info)
    if (isKV(t)) {
      const idx = t.indexOf('：');
      const k = t.slice(0, idx).trim();
      const v = t.slice(idx + 1).trim();
      tableRows.push({ k, v });
      continue;
    }

    // Tool table header lines: "工具分类\t具体功能"
    if (t.includes('\t') && t.split('\t').length >= 2) {
      flushTable();
      flushList();
      const [a, b] = t.split('\t');
      blocks.push(
        `<div class="doc-table doc-table--two">
          <div class="doc-row doc-row--header">
            <div class="doc-k">${escapeHtml(a.trim())}</div>
            <div class="doc-v">${escapeHtml(b.trim())}</div>
          </div>
        </div>`,
      );
      continue;
    }

    if (isBullet(t) || isNumbered(t)) {
      flushTable();
      listItems.push(t.replace(/^(✅|\-|\d+\.)\s+/, ''));
      continue;
    }

    if (isQA(t)) {
      flushTable();
      flushList();
      blocks.push(`<p class="result-text"><strong>${escapeHtml(t.slice(0, 2))}</strong>${escapeHtml(t.slice(2))}</p>`);
      continue;
    }

    // Quote-like examples: wrap in code style when line looks like a quoted utterance
    if (/^".*"$/.test(t) || /^“.*”$/.test(t)) {
      flushTable();
      flushList();
      blocks.push(`<div class="step-code-block">${escapeHtml(t.replace(/^["“]|["”]$/g, ''))}</div>`);
      continue;
    }

    flushTable();
    flushList();
    blocks.push(`<p class="result-text">${escapeHtml(t)}</p>`);
  }

  flushTable();
  flushList();
  return blocks;
}

function renderDocToResultHtml(docText) {
  return renderDocToResultBlocks(docText).join('\n');
}

let quickStartStreamToken = 0;

function getStreamDelayForBlock(html) {
  const t = String(html || '').trim();
  if (!t) return 0;
  if (t.startsWith('<div class="result-divider"')) return 30;
  if (t.startsWith('<div class="doc-hero"')) return 90;
  if (t.startsWith('<p class="result-title"')) return 70;
  if (t.startsWith('<div class="doc-table"')) return 80;
  if (t.startsWith('<div class="result-list"')) return 70;
  if (t.startsWith('<div class="step-code-block"')) return 60;
  if (t.startsWith('<div class="agent-rec-cards"')) return 80;
  if (t.startsWith('<div class="skill-rec-list"')) return 80;
  if (t.startsWith('<div class="learn-method-list"')) return 80;
  if (t.startsWith('<div class="profile-learned"')) return 80;
  return 55; // paragraphs
}

async function streamAppendBlocks(container, blocks, token) {
  container.innerHTML = '';

  for (const block of blocks) {
    if (token !== quickStartStreamToken) return; // cancelled
    const html = String(block || '').trim();
    if (!html) continue;

    const temp = document.createElement('div');
    temp.innerHTML = html;
    while (temp.firstChild) {
      container.appendChild(temp.firstChild);
    }

    const scroll = document.getElementById('main-stage-scroll');
    if (scroll) scroll.scrollTop = scroll.scrollHeight;

    const delay = getStreamDelayForBlock(html);
    if (delay) {
      await new Promise(r => setTimeout(r, delay));
    }
  }
}

async function showQuickStartDocInConversation() {
  if (!conversationStarted) conversationStarted = true;
  showConversation();
  conversationThread.innerHTML = '';

  // Preserve the query bubble per requirement
  appendMessage(createUserBubble('给一份你的简历和详细的使用说明'));

  const card = document.createElement('div');
  card.className = 'result-section';
  card.style.opacity = '1';
  card.innerHTML = `<p class="result-text">加载中...</p>`;
  appendMessage(card);

  const text = await loadQuickStartDoc();
  const token = ++quickStartStreamToken;
  const blocks = renderDocToResultBlocks(text);
  await streamAppendBlocks(card, blocks, token);
}

const AGENTS_TEAM = [
  {
    icon: '\u{1F4C5}',
    name: '会议虾',
    expertise: '日程管理、会议纪要、跨时区协调',
    advantage: '展开屏边开会议边看文档，不用来回切',
  },
  {
    icon: '\u{1F4F0}',
    name: '资讯虾',
    expertise: '热点追踪、行业动态、深度解读',
    advantage: '大视野刷新闻，一眼看全要点',
  },
  {
    icon: '\u{2708}\u{FE0F}',
    name: '旅行虾',
    expertise: '行程规划、景点推荐、出行攻略',
    advantage: '折叠便携，路上掏出来查路线刚好',
  },
];

const LEGAL_EXPERTS = [
  {
    icon: '⚖️',
    name: '法律检索专家',
    expertise: '法条、案例、司法解释精准检索',
    advantage: '直接用自然语言提问，自动匹配相关法条和判例，省去手动翻库的时间',
    agentKey: 'legal-search',
    agentColor: '#e0f2fe',
    agentAvatar: './icon/figma/4929ce66-3cb1-4b11-b265-7957898d4503.png',
    agentDesc: '法条、案例、司法解释，直接问',
  },
  {
    icon: '📋',
    name: '合同审查专家',
    expertise: '合同风险识别与条款分析',
    advantage: '合同丢过来，风险点和问题条款直接标出来，重点位置一目了然',
    agentKey: 'contract-review',
    agentColor: '#fef9c3',
    agentAvatar: './icon/figma/53092936-2e60-4cc2-bbf0-1caafd87d810.png',
    agentDesc: '合同风险点和问题条款直接标出',
  },
  {
    icon: '🏛️',
    name: '庭审辅助专家',
    expertise: '案件脉络梳理、争议焦点归纳、庭审材料准备',
    advantage: '整理案件时间线、归纳争议焦点、辅助准备庭审提纲和质证意见',
    agentKey: 'trial-assist',
    agentColor: '#f0fdf4',
    agentAvatar: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png',
    agentDesc: '案件脉络、争议焦点、庭审材料',
  },
  {
    icon: '📝',
    name: '法律文书专家',
    expertise: '起诉状、答辩状、法律意见书起草',
    advantage: '说需求直接出稿，格式规范、要素齐全，可按需调整',
    agentKey: 'legal-doc',
    agentColor: '#fdf4ff',
    agentAvatar: './icon/figma/a3d8d6f5-e399-4108-be4b-06175be4e067.png',
    agentDesc: '起诉状、答辩状、法律意见书',
  },
];

async function showTeamBuildingConversation() {
  if (!conversationStarted) conversationStarted = true;
  showConversation();
  conversationThread.innerHTML = '';

  const doScroll = () => {
    const s = document.getElementById('main-stage-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  };

  // Phase 1: Claw speaks first (no user bubble)
  const card1 = document.createElement('div');
  card1.className = 'result-section';
  card1.style.opacity = '1';
  card1.innerHTML = '<p class="result-text">加载中...</p>';
  appendMessage(card1);

  const expertCardsHtml = LEGAL_EXPERTS.map((e, i) => `
    <div class="agent-rec-card" data-agent-idx="${i}">
      <div class="agent-rec-card-header">
        <span class="agent-rec-card-icon">${e.icon}</span>
        <span class="agent-rec-card-name">${escapeHtml(e.name)}</span>
        <span class="agent-rec-install-action" data-agent-idx="${i}">安装</span>
      </div>
      <div class="agent-rec-card-section">
        <span class="agent-rec-card-label">擅长</span>
        <span class="agent-rec-card-value">${escapeHtml(e.expertise)}</span>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    card1.innerHTML =
      '<p class="result-text">您好，我是天禧Claw，您的专属 AI 助手，已经就位了。</p>' +
      '<p class="result-text">我这边已经了解到您是法律工作者，我会一直在您身边——查资料、写材料、整理思路、分析问题，您有什么需要直接吩咐就好。</p>' +
      '<p class="result-text">我这里还接入了专家集市，里面有大量预置好的专家智能体，需要的时候我可以随时调用，配合我一起给您处理更专业、更复杂的问题。</p>' +
      '<p class="result-text">根据您的工作性质，我从专家集市里给您挑了 4 个，觉得您用得上：</p>' +
      `<div class="agent-rec-cards">${expertCardsHtml}</div>` +
      '<p class="result-text">这 4 个您先了解着，我们用起来再说。您现在手头有什么要处理的，直接告诉我？</p>';
    doScroll();
  }, 300);

  // Phase 2: user asks about 庭审辅助专家
  let delay = 1200;
  setTimeout(() => {
    appendMessage(createUserBubble('你说的那个庭审辅助专家，具体能做什么'));
    doScroll();
  }, delay);

  delay += 600;
  const card2 = document.createElement('div');
  card2.className = 'result-section';
  card2.style.opacity = '1';
  card2.innerHTML = '<p class="result-text">加载中...</p>';
  setTimeout(() => { appendMessage(card2); doScroll(); }, delay);
  setTimeout(() => {
    card2.innerHTML =
      '<p class="result-text">它主要帮您做三件事：</p>' +
      '<p class="result-text">一是整理案件时间线，把散乱的事实材料梳理成清晰的脉络；二是归纳争议焦点，帮您提前预判对方可能的攻防方向；三是辅助准备庭审提纲和质证意见，让您上庭前心里更有底。</p>' +
      '<p class="result-text">您手头有案子在准备庭审吗？有的话我们可以直接试试。</p>';
    doScroll();
  }, delay + 400);

  // Phase 3: user has a case
  delay += 1400;
  setTimeout(() => {
    appendMessage(createUserBubble('有，下周有个劳动争议案要开庭'));
    doScroll();
  }, delay);

  delay += 600;
  const card3 = document.createElement('div');
  card3.className = 'result-section';
  card3.style.opacity = '1';
  card3.innerHTML = '<p class="result-text">加载中...</p>';
  setTimeout(() => { appendMessage(card3); doScroll(); }, delay);
  setTimeout(() => {
    card3.innerHTML =
      '<p class="result-text">那正好用得上。您先把案件基本情况跟我说说，我帮您先理一遍。要不要顺手把庭审辅助专家也装上，配合我一起给您准备，效果会更好？</p>';
    doScroll();
  }, delay + 400);

  // Phase 4: user says 装上
  delay += 1400;
  setTimeout(() => {
    appendMessage(createUserBubble('装上'));
    doScroll();
  }, delay);

  delay += 600;
  const card4 = document.createElement('div');
  card4.className = 'result-section';
  card4.style.opacity = '1';
  card4.innerHTML = '<p class="result-text">加载中...</p>';
  setTimeout(() => { appendMessage(card4); doScroll(); }, delay);
  setTimeout(() => {
    card4.innerHTML =
      '<p class="result-text">好的，已经配置上了。您说说案件情况吧，原被告双方、主要争议点，简单说就行，我来帮您梳理。</p>';
    // Add 庭审辅助专家 to sidebar
    addExpertToSidebar(LEGAL_EXPERTS[2]);
    doScroll();
  }, delay + 400);

  currentPhase = 'done';
}

function addExpertToSidebar(expert) {
  const sidebarContent = document.querySelector('.sidebar-content');
  const sidebarBottom = sidebarContent?.querySelector('.sidebar-bottom');
  if (!sidebarContent || !sidebarBottom) return;

  const block = document.createElement('section');
  block.className = 'agent-block';
  block.innerHTML = `
    <div class="agent-card" data-agent="${escapeHtml(expert.agentKey)}">
      <div class="agent-avatar-wrap" style="background: ${escapeHtml(expert.agentColor)};">
        <div class="agent-avatar-clip">
          <img src="${escapeHtml(expert.agentAvatar)}" alt="" />
        </div>
      </div>
      <span class="agent-copy">
        <strong>${escapeHtml(expert.name)}</strong>
        <small>${escapeHtml(expert.agentDesc)}</small>
      </span>
    </div>
    <nav class="history-list is-hidden" data-agent="${escapeHtml(expert.agentKey)}"></nav>
  `;
  sidebarContent.insertBefore(block, sidebarBottom);

  const card = block.querySelector('.agent-card');
  card.addEventListener('click', () => {
    document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('is-active'));
    card.classList.add('is-active');
    document.querySelectorAll('.history-list').forEach(l => l.classList.add('is-hidden'));
    block.querySelector('.history-list')?.classList.remove('is-hidden');
  });
}

// ── Student Conversation (学霸后援团) ─────────────────────────────

const STUDENT_EXPERTS = [
  { icon: '📚', name: '学习规划师',     agentKey: 'student-guihua',    agentColor: '#1e2a3a', agentAvatar: './icon/figma/4929ce66-3cb1-4b11-b265-7957898d4503.png', desc: '梳理学期节奏，规划每阶段的学习重心与优先级' },
  { icon: '📄', name: '论文速读导师',   agentKey: 'student-sudu',      agentColor: '#1e2a3a', agentAvatar: './icon/figma/53092936-2e60-4cc2-bbf0-1caafd87d810.png', desc: '快速提炼论文核心论点与结构，省去逐字精读的时间' },
  { icon: '🗂️', name: '资料整理大师',   agentKey: 'student-ziliao',    agentColor: '#1e2a3a', agentAvatar: './icon/figma/61da691c-bfe5-4da7-a499-c38aa4bb1bfe.png', desc: '课件、笔记、教材多源汇总，生成结构化知识清单' },
  { icon: '🎯', name: '考前冲刺哥',     agentKey: 'student-chongci',   agentColor: '#1e2a3a', agentAvatar: './icon/figma/a3d8d6f5-e399-4108-be4b-06175be4e067.png', desc: '整合考点、梳理高频题型、生成冲刺复习计划' },
  { icon: '🌐', name: '外语一对一私教', agentKey: 'student-waiyv',     agentColor: '#1e2a3a', agentAvatar: './icon/figma/bdd4dc24-5b5f-4d23-93d7-feff0d68bbc7.png', desc: '四六级专项突破，学术英文读写与口语表达陪练' },
  { icon: '🔍', name: '论文猎手',       agentKey: 'student-lieshou',   agentColor: '#1e2a3a', agentAvatar: './icon/figma/c308e758-2811-46c3-9290-95da4a7d1345.png', desc: '梳理学期节奏，规划每阶段的学习重心与优先级' },
  { icon: '📖', name: '预习官',         agentKey: 'student-yuxiguan',  agentColor: '#1e2a3a', agentAvatar: './icon/figma/36873bbb-eb65-4178-83af-dbe0044be520.png', desc: '课前生成预习卡片，提炼本节重点与预习问题' },
  { icon: '🏹', name: '目标拆解教练',   agentKey: 'student-mubiao',    agentColor: '#1e2a3a', agentAvatar: './icon/figma/195725a2-e04d-49d9-aefb-4a57647f371f.png', desc: '把大目标拆成可执行的小任务，帮你一步步落地' },
];

// Track which student experts have been added to sidebar
const studentExpertsAdded = new Set();

function addStudentExpertToSidebar(expert) {
  if (studentExpertsAdded.has(expert.agentKey)) return;
  studentExpertsAdded.add(expert.agentKey);

  const sidebarContent = document.querySelector('.sidebar-content');
  // Insert after the first agent-block (虾管家), so new expert becomes 2nd
  const firstBlock = sidebarContent?.querySelector('.agent-block');
  if (!sidebarContent || !firstBlock) return;

  const block = document.createElement('section');
  block.className = 'agent-block';
  block.dataset.agentKey = expert.agentKey;
  block.innerHTML = `
    <div class="agent-card" data-agent="${escapeHtml(expert.agentKey)}">
      <div class="agent-avatar-wrap" style="background: ${escapeHtml(expert.agentColor)};">
        <span class="agent-avatar-emoji">${expert.icon}</span>
        <span class="agent-new-dot"></span>
      </div>
      <span class="agent-copy">
        <strong>${escapeHtml(expert.name)}</strong>
        <small>${escapeHtml(expert.desc)}</small>
      </span>
    </div>
    <nav class="history-list is-hidden" data-agent="${escapeHtml(expert.agentKey)}"></nav>
  `;
  // Insert right after firstBlock
  firstBlock.insertAdjacentElement('afterend', block);

  const card = block.querySelector('.agent-card');
  card.addEventListener('click', () => {
    document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('is-active'));
    card.classList.add('is-active');
    document.querySelectorAll('.history-list').forEach(l => l.classList.add('is-hidden'));
    block.querySelector('.history-list')?.classList.remove('is-hidden');
    // Remove red dot on click
    block.querySelector('.agent-new-dot')?.remove();
  });
}

function addAllStudentExpertsToSidebar() {
  const toAdd = STUDENT_EXPERTS.filter(e => !studentExpertsAdded.has(e.agentKey));
  toAdd.forEach((expert, i) => {
    setTimeout(() => addStudentExpertToSidebar(expert), i * 300);
  });
}

let studentConversationActive = false;

async function showStudentConversation() {
  if (!conversationStarted) conversationStarted = true;
  showConversation();
  conversationThread.innerHTML = '';
  studentConversationActive = true;

  const doScroll = () => {
    const s = document.getElementById('main-stage-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  };

  const card1 = document.createElement('div');
  card1.className = 'result-section';
  card1.style.opacity = '1';
  card1.innerHTML = '<p class="result-text">加载中...</p>';
  appendMessage(card1);

  const expertCardsHtml = STUDENT_EXPERTS.map((e) => `
    <div class="student-expert-card" data-agent-key="${escapeHtml(e.agentKey)}">
      <div class="student-expert-card-avatar-wrap">
        <img class="student-expert-card-avatar" src="${escapeHtml(e.agentAvatar)}" alt="" />
      </div>
      <div class="student-expert-card-info">
        <span class="student-expert-card-name">${escapeHtml(e.name)}</span>
        <span class="student-expert-card-desc">${escapeHtml(e.desc)}</span>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    card1.innerHTML =
      '<p class="result-text">嗨，我是小天，你的专属超能搭档 ✨</p>' +
      '<p class="result-text">很高兴认识你～从知识库和专属工作台了解到你是一名在校学生，从你点进来的这一刻起，我就已经在想怎么帮到你了！</p>' +
      '<p class="result-text">大学不轻松——课听不懂、作业卡壳、考试周焦虑，这些时刻谁都躲不过。从今天起，你不用一个人扛。</p>' +
      '<ul class="student-intro-list">' +
      '<li><span class="student-intro-phase">📋 课前</span><span class="student-intro-sep">｜</span>我帮你预习拆概念、串脉络、扫盲区，带着准备进课堂</li>' +
      '<li><span class="student-intro-phase">💡 课中</span><span class="student-intro-sep">｜</span>我帮你实时记录，重点自动高亮、拍板书、拍讲义，听不懂随时问</li>' +
      '<li><span class="student-intro-phase">🎯 课后</span><span class="student-intro-sep">｜</span>我会根据你的错题和笔记，生成专属模拟卷和复习计划</li>' +
      '</ul>' +
      '<p class="result-text">另外，我还给你准备了一支「学霸后援团」——各科专家随时待命，数学、编程、论文……哪里需要点哪里 💛</p>' +
      '<p class="result-text">他们各有专长，我遇到搞不定的事会直接调度他们上场。成员一共8位：</p>' +
      `<div class="student-expert-grid">${expertCardsHtml}</div>` +
      '<div class="student-expert-bottom-bar">' +
      '<div class="student-expert-bottom-left">' +
      '<label class="student-expert-selectall" id="student-selectall-label">' +
      '<div class="student-expert-selectall-cb" id="student-selectall-cb"></div>' +
      '<span>全选</span>' +
      '</label>' +
      '<span class="student-expert-sep-bar">｜</span>' +
      '<span class="student-expert-bulk-count">已选 0/8 位专家</span>' +
      '</div>' +
      '<div class="student-expert-bottom-right">' +
      '<button class="student-expert-later-btn" type="button">稍后添加</button>' +
      '<button class="student-expert-bulk-btn" type="button">一键添加</button>' +
      '</div>' +
      '</div>' +
      '<p class="result-text">想了解某位成员的具体能力，告诉我就行；如果觉得都用得上，回复「全部添加」，我来帮您配置到位。</p>';
    doScroll();
    updateStudentExpertBulkCount();
  }, 300);
}

function updateStudentExpertBulkCount() {
  const cards = document.querySelectorAll('.student-expert-card');
  const total = cards.length;
  let checked = 0;
  cards.forEach(c => {
    if (c.classList.contains('is-checked') && !c.classList.contains('is-added')) checked++;
  });
  const countEl = document.querySelector('.student-expert-bulk-count');
  if (countEl) countEl.textContent = `已选 ${checked}/${total} 位专家`;
  const btn = document.querySelector('.student-expert-bulk-btn');
  if (btn) {
    if (checked > 0) {
      btn.classList.remove('is-disabled');
    } else {
      btn.classList.add('is-disabled');
    }
  }
  // Update selectall checkbox state
  const selectallCb = document.getElementById('student-selectall-cb');
  if (selectallCb) {
    const allChecked = checked === total && total > 0;
    selectallCb.classList.toggle('is-checked', allChecked);
  }
}

// ── Onboarding Conversation (天禧老用户首次进入) ─────────────────

const ONBOARDING_PROFILE_INITIAL = [
  { label: '\u{1F464} 你的职业', value: '互联网产品经理' },
  { label: '\u{1F9E0} 专注领域', value: 'AI 与智能硬件方向' },
  { label: '\u{1F4DA} 兴趣爱好', value: '科幻阅读、城市摄影、咖啡品鉴' },
  { label: '\u{270D}\u{FE0F} 表达风格', value: '简洁直接，结论先行' },
  { label: '\u{1F4D0} 格式偏好', value: '多用列表和分段，喜欢表格对比' },
  { label: '\u{1F6AB} 你不喜欢', value: '套话、冗余总结、"综上所述"类填充词' },
];

const ONBOARDING_PROFILE_UPDATED = [
  { label: '\u{1F464} 你的职业', value: '互联网产品经理' },
  { label: '\u{1F9E0} 专注领域', value: 'AI、智能硬件与智能穿戴方向' },
  { label: '\u{1F4DA} 兴趣爱好', value: '科幻阅读、城市摄影、咖啡品鉴、跑步' },
  { label: '\u{270D}\u{FE0F} 表达风格', value: '简洁直接，结论先行' },
  { label: '\u{1F4D0} 格式偏好', value: '多用列表和分段，喜欢表格对比' },
  { label: '\u{1F6AB} 你不喜欢', value: '套话、冗余总结、"综上所述"类填充词' },
];

const ONBOARDING_SKILLS = [
  {
    icon: '\u{1F91D}',
    name: '文档联合创作',
    skillId: 'doc-coauthoring-anthropic',
    reason: '结合你AI产品经理的身份，这个技能让我变成你的"写作搭档"——你写一段、我补一段，随时提建议、改措辞，像真人一样共同打磨文档',
  },
  {
    icon: '\u{1F50D}',
    name: '深度研究助手',
    skillId: 'deep-research-pro',
    reason: '你在做AI+智能硬件方向的竞品分析，这个技能自动执行多轮搜索和交叉验证，生成带引用的报告，节省80%调研时间',
  },
  {
    icon: '\u{1F4DD}',
    name: '智能摘要专家',
    skillId: 'summarize',
    reason: '你每周要阅读大量论文和行业报告，这个技能帮你30秒抓住核心结论，提取关键信息',
  },
  {
    icon: '\u{1F680}',
    name: '一键成军',
    skillId: 'auto-team-builder',
    reason: '为你组建专属AI战队，多个智能体协作处理复杂任务，大幅提升效率',
  },
];

function createProfileCard(profile) {
  const html = profile
    .map(
      (p) =>
        `<div class="profile-item"><span class="profile-label">${p.label}</span><span class="profile-value">${escapeHtml(p.value)}</span></div>`,
    )
    .join('');
  return `<div class="profile-learned">${html}</div>`;
}

function createSkillCards(skills) {
  const html = skills
    .map(
      (s) =>
        `<div class="skill-rec-card"><div class="skill-rec-card-header"><span class="skill-rec-card-icon">${s.icon}</span><span class="skill-rec-card-name">${escapeHtml(s.name)}</span><span class="skill-rec-card-id">${escapeHtml(s.skillId)}</span></div><div class="skill-rec-card-reason">${escapeHtml(s.reason)}</div></div>`,
    )
    .join('');
  return `<div class="skill-rec-list">${html}</div>`;
}

async function renderOnboardingConversation() {
  if (!conversationStarted) conversationStarted = true;
  navigateTo('conversation');
  conversationThread.innerHTML = '';

  const doScroll = () => {
    const s = document.getElementById('main-stage-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  };

  let delay = 0;
  const addDelayed = (el, ms) => {
    delay += ms;
    setTimeout(() => {
      appendMessage(el);
      doScroll();
    }, delay);
  };

  // --- 轮次1: 用户默认 Query ---
  addDelayed(createUserBubble('你好，我是天禧的老用户了，今天第一次来 Claw，帮我初始化一下吧'), 100);

  // --- 轮次1: 虾管家自我介绍 + 画像 ---
  const card1 = document.createElement('div');
  card1.className = 'result-section';
  card1.style.opacity = '1';
  card1.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card1, 400);

  setTimeout(() => {
    const profileHtml = createProfileCard(ONBOARDING_PROFILE_INITIAL);
    card1.innerHTML =
      '<p class="result-text">你好！很高兴正式见面。我是虾管家，你的专属 AI 助手。</p>' +
      '<p class="result-text">在开始之前，我先同步一下从天禧了解到的关于你的信息，这样我以后的回复能更贴合你的习惯：</p>' +
      profileHtml +
      '<p class="result-text">以上信息帮助我在生成内容时更精准地匹配你的偏好。请问是否有出入或需要调整的地方？</p>';
    doScroll();
  }, delay);

  // --- 轮次2: 用户修改画像 ---
  addDelayed(createUserBubble('职业没问题，不过领域补充一下，我现在也在看智能穿戴方向。兴趣爱好里再加上一个跑步。风格偏好你说得挺准的，不用改了。'), 800);

  // --- 轮次2: 虾管家确认 + 询问称呼 ---
  const card2 = document.createElement('div');
  card2.className = 'result-section';
  card2.style.opacity = '1';
  card2.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card2, 500);

  setTimeout(() => {
    const profileHtml = createProfileCard(ONBOARDING_PROFILE_UPDATED);
    card2.innerHTML =
      '<p class="result-text">收到，已更新。</p>' +
      profileHtml +
      '<p class="result-text">另外还想请问一下，之后我应该如何称呼你？</p>';
    doScroll();
  }, delay);

  // --- 轮次3: 用户回复称呼 ---
  addDelayed(createUserBubble('叫我林工就行'), 800);

  // --- 轮次3: 虾管家确认 + 技能推荐 ---
  const card3 = document.createElement('div');
  card3.className = 'result-section';
  card3.style.opacity = '1';
  card3.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card3, 400);

  setTimeout(() => {
    const skillHtml = createSkillCards(ONBOARDING_SKILLS);
    card3.innerHTML =
      '<p class="result-text">好的，林工。你的个人设置已全部完成。</p>' +
      '<p class="result-text">目前我配备了 32 个核心技能，根据你在天禧的使用记录，我为你推荐以下 4 个优先体验：</p>' +
      skillHtml +
      '<p class="result-text">其余 28 个技能你可以在以后的使用中慢慢体验，在遇到相关任务时我也会自动为你调用。</p>';
    doScroll();
  }, delay);

  // --- 轮次4: 收尾 ---
  const card4 = document.createElement('div');
  card4.className = 'result-section';
  card4.style.opacity = '1';
  card4.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card4, 500);

  setTimeout(() => {
    card4.innerHTML =
      '<p class="result-text">以上设置你随时可以在侧边栏中修改。如果想开始具体任务，直接在下方输入框描述即可。准备好了吗，林工？</p>';
    doScroll();
  }, delay);

  currentPhase = 'done';
}

// ── New User Onboarding Conversation (全新用户首次进入) ─────────────────

const NEW_USER_ONBOARDING_DATA = {
  profile: {
    domain: '\u{1F3E2} 你的领域',
    domainValue: '互联网 / 科技',
    scenario: '\u{1F4CB} 使用场景',
    scenarioValue: '信息检索与研究分析',
    style: '\u{26A1} 回复风格',
    styleValue: '简洁直接，要点优先',
    interests: '\u{1F4DA} 兴趣爱好',
    interestsValue: '科技新闻、跑步、摄影',
    nickname: '\u{1F44B} 你的称呼',
    nicknameValue: '小张',
  },
};

function createOptionCards() {
  const options = [
    { icon: '\u{1F91D}', title: '技术伙伴', desc: '专注AI开发、代码协作、技术咨询' },
    { icon: '\u{1F4A1}', title: '办公搭子', desc: '精于日程管理、文档处理、会议记录' },
    { icon: '\u{26A1}', title: '学习助手', desc: '帮你梳理知识框架、总结重点、规划学习路径' },
    { icon: '\u{270F}\u{FE0F}', title: '自定义', desc: '告诉我你的需求，为你量身打造' },
  ];
  const html = options
    .map(
      (o) =>
        `<div class="onboard-option-card"><div class="onboard-option-icon">${o.icon}</div><div class="onboard-option-title">${o.title}</div><div class="onboard-option-desc">${o.desc}</div></div>`,
    )
    .join('');
  return `<div class="onboard-option-list">${html}</div>`;
}

function createSurveyCard() {
  const questions = [
    {
      label: '你的工作领域',
      type: 'radio',
      name: 'domain',
      options: ['互联网 / 科技', '设计 / 创意', '金融 / 商业', '教育 / 学术', '其他'],
    },
    {
      label: '你主要的使用场景',
      type: 'radio',
      name: 'scenario',
      options: ['文档写作与内容创作', '信息检索与研究分析', '代码编写与技术问题', '日程管理与任务规划'],
    },
    {
      label: '你希望的回复风格',
      type: 'radio',
      name: 'style',
      options: ['简洁直接，要点优先', '详细全面，深入分析', '结构清晰，逻辑分明', '轻松友好，像朋友聊天'],
    },
  ];

  let questionsHtml = questions
    .map(
      (q) =>
        `<div class="survey-question-group"><span class="survey-question-label">${q.label}</span><div class="survey-options-vertical">${q.options
          .map(
            (opt) =>
              `<div class="survey-option-v" data-group="${q.name}" data-value="${escapeHtml(opt)}"><span class="survey-radio"></span><span>${escapeHtml(opt)}</span></div>`,
          )
          .join('')}</div></div>`,
    )
    .join('');

  questionsHtml +=
    '<div class="survey-input-wrap"><span class="survey-question-label">你的兴趣爱好</span><input class="survey-input" id="survey-interests" type="text" placeholder="请输入你的兴趣爱好..." /></div>';
  questionsHtml +=
    '<div class="survey-input-wrap"><span class="survey-question-label">你希望我怎么称呼你</span><input class="survey-input" id="survey-nickname" type="text" placeholder="请输入称呼..." /></div>';
  questionsHtml += '<button class="survey-submit-btn" id="survey-submit">提交</button>';

  return `<div class="survey-card">${questionsHtml}</div>`;
}

function createProfileCardForNewUser() {
  const p = NEW_USER_ONBOARDING_DATA.profile;
  const items = [
    { label: p.domain, value: p.domainValue },
    { label: p.scenario, value: p.scenarioValue },
    { label: p.style, value: p.styleValue },
    { label: p.interests, value: p.interestsValue },
    { label: p.nickname, value: p.nicknameValue },
  ];
  const html = items
    .map(
      (item) =>
        `<div class="profile-item"><span class="profile-label">${item.label}</span><span class="profile-value">${escapeHtml(item.value)}</span></div>`,
    )
    .join('');
  return `<div class="profile-learned">${html}</div>`;
}

async function renderNewUserOnboarding() {
  if (!conversationStarted) conversationStarted = true;
  navigateTo('conversation');
  conversationThread.innerHTML = '';

  const doScroll = () => {
    const s = document.getElementById('main-stage-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  };

  let delay = 0;
  const addDelayed = (el, ms) => {
    delay += ms;
    setTimeout(() => {
      appendMessage(el);
      doScroll();
    }, delay);
  };

  // --- 轮次1: 用户默认 Query ---
  addDelayed(createUserBubble('你好，我是第一次用 Claw，请多关照'), 100);

  // --- 轮次1: 虾管家自我介绍 + 4个选项卡片 ---
  const card1 = document.createElement('div');
  card1.className = 'result-section';
  card1.style.opacity = '1';
  card1.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card1, 400);

  setTimeout(() => {
    const optionsHtml = createOptionCards();
    card1.innerHTML =
      '<p class="result-text">你好！很高兴认识你。我是虾管家，你的专属 AI 助手。</p>' +
      '<p class="result-text">因为这是我们第一次见面，我还不太了解你的工作领域、兴趣爱好和使用偏好。如果我能更多地了解你，以后在生成内容时就能更精准地匹配你的需求和习惯。</p>' +
      '<p class="result-text">我准备了 4 种方式，前 3 种是大家常用的预设模式，可以一键完成；第 4 种是通过问卷与你逐一沟通，为你量身定制。你可以选择最适合的一种：</p>' +
      optionsHtml;
    doScroll();
  }, delay);

  // --- 轮次2: 用户选择"自定义" ---
  addDelayed(createUserBubble('我想自定义'), 800);

  // --- 轮次2: 虾管家确认 ---
  const card2 = document.createElement('div');
  card2.className = 'result-section';
  card2.style.opacity = '1';
  card2.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card2, 300);

  setTimeout(() => {
    card2.innerHTML = '<p class="result-text">好的，我来问几个问题，方便我更好地为你服务。</p>';
    doScroll();
  }, delay);

  // --- 轮次3: 问卷调查 ---
  const card3 = document.createElement('div');
  card3.className = 'result-section';
  card3.style.opacity = '1';
  card3.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card3, 400);

  setTimeout(() => {
    const surveyHtml = createSurveyCard();
    card3.innerHTML = surveyHtml;
    doScroll();

    // Simulate user filling in the survey
    setTimeout(() => {
      // Simulate selecting options
      const surveyCard = card3.querySelector('.survey-card');
      if (!surveyCard) return;

      const options = surveyCard.querySelectorAll('.survey-option-v');
      const selections = { domain: 0, scenario: 1, style: 0 }; // pre-selected answers
      options.forEach((opt) => {
        const group = opt.dataset.group;
        if (selections[group] !== undefined) {
          const value = opt.dataset.value;
          const questionOptions = surveyCard.querySelectorAll(`.survey-option-v[data-group="${group}"]`);
          const idx = Array.from(questionOptions).indexOf(opt);
          if (idx === selections[group]) {
            opt.classList.add('selected');
          }
        }
      });

      // Simulate filling text inputs
      const interestsInput = surveyCard.querySelector('#survey-interests');
      const nicknameInput = surveyCard.querySelector('#survey-nickname');
      if (interestsInput) interestsInput.value = '科技新闻、跑步、摄影';
      if (nicknameInput) nicknameInput.value = '小张';

      doScroll();
    }, 600);

    // Simulate clicking submit
    setTimeout(() => {
      const submitBtn = card3.querySelector('#survey-submit');
      if (submitBtn) {
        submitBtn.style.background = 'rgba(255,255,255,0.24)';
        submitBtn.style.borderColor = 'rgba(255,255,255,0.32)';
      }
      doScroll();
    }, 1200);
  }, delay);

  // --- 轮次4: 用户提交 ---
  addDelayed(createUserBubble('领域：互联网/科技，场景：信息检索，风格：简洁直接，兴趣：科技新闻/跑步/摄影，称呼：小张'), 500);

  // --- 轮次4: 虾管家展示画像 ---
  const card4 = document.createElement('div');
  card4.className = 'result-section';
  card4.style.opacity = '1';
  card4.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card4, 500);

  setTimeout(() => {
    const profileHtml = createProfileCardForNewUser();
    card4.innerHTML =
      '<p class="result-text">收到，让我总结一下对你的了解：</p>' +
      profileHtml +
      '<p class="result-text">以上信息是否有出入或需要调整的地方？</p>';
    doScroll();
  }, delay);

  // --- 轮次5: 用户确认 ---
  addDelayed(createUserBubble('没问题，就这样吧'), 1000);

  // --- 轮次5: 虾管家确认 ---
  const card5 = document.createElement('div');
  card5.className = 'result-section';
  card5.style.opacity = '1';
  card5.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card5, 300);

  setTimeout(() => {
    card5.innerHTML = '<p class="result-text">好的，已保存。</p>';
    doScroll();
  }, delay);

  // --- 轮次6: 技能推荐 ---
  const card6 = document.createElement('div');
  card6.className = 'result-section';
  card6.style.opacity = '1';
  card6.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card6, 400);

  setTimeout(() => {
    const skillHtml = createSkillCards(ONBOARDING_SKILLS);
    card6.innerHTML =
      '<p class="result-text">目前我配备了 32 个核心技能，根据你刚才填写的信息，我为你推荐以下 4 个优先体验：</p>' +
      skillHtml +
      '<p class="result-text">其余 28 个技能你可以在以后的使用中慢慢体验，在遇到相关任务时我也会自动为你调用。</p>';
    doScroll();
  }, delay);

  // --- 轮次7: 收尾 ---
  const card7 = document.createElement('div');
  card7.className = 'result-section';
  card7.style.opacity = '1';
  card7.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card7, 500);

  setTimeout(() => {
    card7.innerHTML =
      '<p class="result-text">以上设置你随时可以修改。如果想开始具体任务，直接在下方输入框描述即可。准备好了吗，小张？</p>';
    doScroll();
  }, delay);

  currentPhase = 'done';
}

// ─ Skill Recommendation Conversation ─────────────────

const SKILLS_REC = [
  {
    icon: '\u{1F91D}',
    name: '文档联合创作',
    skillId: 'doc-coauthoring-anthropic',
    reason: '你正在密集写 PRD 和报告，这个技能让我变成你的"写作搭档"——你写一段、我补一段，随时提建议、改措辞，像真人一样共同打磨文档',
  },
  {
    icon: '\u{1F50D}',
    name: '深度研究助手',
    skillId: 'deep-research-pro',
    reason: '竞品分析需要深度调研，这个技能自动执行多轮搜索和交叉验证，生成带引用的报告，节省 80% 调研时间',
  },
  {
    icon: '\u{1F4DD}',
    name: '智能摘要专家',
    skillId: 'summarize',
    reason: '每周阅读 10+ 篇长文档，这个技能快速生成结构化摘要，提取核心结论，帮你 30 秒抓住重点',
  },
  {
    icon: '\u{2708}\u{FE0F}',
    name: '旅行规划管家',
    skillId: 'travel-manager',
    reason: '你收藏了日本攻略计划出行，这个技能整合多源攻略、对比航班酒店，生成逐日行程单并动态调整',
  },
];

async function showSkillRecommendationConversation() {
  if (!conversationStarted) conversationStarted = true;
  showConversation();
  conversationThread.innerHTML = '';

  // User bubble
  appendMessage(createUserBubble('给我推荐一些适合我的 SKILL'));

  // AI result section — stream via streamAppendBlocks
  const card = document.createElement('div');
  card.className = 'result-section';
  card.style.opacity = '1';
  card.innerHTML = '<p class="result-text">加载中...</p>';
  appendMessage(card);

  const skillHtml = SKILLS_REC.map(skill => `
    <div class="skill-rec-card">
      <div class="skill-rec-card-header">
        <span class="skill-rec-card-icon">${skill.icon}</span>
        <span class="skill-rec-card-name">${escapeHtml(skill.name)}</span>
        <span class="skill-rec-card-id">${escapeHtml(skill.skillId)}</span>
      </div>
      <div class="skill-rec-card-reason">${escapeHtml(skill.reason)}</div>
    </div>
  `).join('');

  const blocks = [
    '<p class="result-text">好嘞！我从你知识库最近 30 天的文档和笔记了解到，</p>',
    '<p class="result-text">从你的近期：</p>',
    '<p class="result-text">\u{1F4CC} 工作领域：最近在密集写 PRD 和竞品分析报告</p>',
    '<p class="result-text">\u{1F4DD} 高频场景：每周 5+ 场会议纪要，需要快速整理行动项和决策点</p>',
    '<p class="result-text">\u{2708}\u{FE0F} 个人兴趣：收藏了 3 篇日本旅行攻略，计划在年假出行</p>',
    '<p class="result-text">基于这些观察，我为你精选了 4 个最匹配的 SKILL：</p>',
    `<div class="skill-rec-list">${skillHtml}</div>`,
    '<p class="result-text">这 4 个技能覆盖了你工作提效→兴趣落地→写作优化的全场景，而且都是基于你最近的实际需求选的。</p>',
    '<p class="result-text">想先安装哪个？或者要我详细介绍某个技能的使用方式？\u{1F60A}</p>',
  ];

  const token = ++quickStartStreamToken;
  await streamAppendBlocks(card, blocks, token);

  currentPhase = 'done';
}

// ── Customization / Preference Learning Conversation ──

const LEARN_METHODS = [
  {
    id: 'history',
    icon: '\u{1F4DC}',
    title: '从历史信息中学习',
    desc: '读取历史对话和知识库文档进行分析',
  },
  {
    id: 'upload',
    icon: '\u{1F4C2}',
    title: '从上传文档中学习',
    desc: '将已有文档上传给我进行分析',
  },
  {
    id: 'manual',
    icon: '\u{270F}\u{FE0F}',
    title: '手动告诉我',
    desc: '直接描述你的偏好和习惯',
  },
];

// ── Customization / Preference Learning Conversation ──

async function showCustomizationConversation() {
  if (!conversationStarted) conversationStarted = true;
  showConversation();
  conversationThread.innerHTML = '';
  customizationPhase = 'greeting';

  // User bubble
  appendMessage(createUserBubble('我想让你更了解我'));

  // AI greeting — streamed
  const greetingCard = document.createElement('div');
  greetingCard.className = 'result-section';
  greetingCard.style.opacity = '1';
  greetingCard.innerHTML = '<p class="result-text">加载中...</p>';
  appendMessage(greetingCard);

  const methodsHtml = LEARN_METHODS.map(m => `
    <div class="learn-method-card" data-method="${m.id}">
      <div class="learn-method-card-header">
        <span class="learn-method-card-icon">${m.icon}</span>
        <span class="learn-method-card-title">${escapeHtml(m.title)}</span>
      </div>
      <div class="learn-method-card-desc">${escapeHtml(m.desc)}</div>
    </div>
  `).join('');

  const greetingBlocks = [
    '<p class="result-text">你好，我是你的专属虾管家。</p>',
    '<p class="result-text">我不只是问答助手，还是你的干活助手。用得越多，我给出的内容就越贴合你。</p>',
    '<p class="result-text">有三种方式让我了解你，你更倾向哪种？</p>',
    `<div class="learn-method-list">${methodsHtml}</div>`,
  ];

  const token = ++quickStartStreamToken;
  await streamAppendBlocks(greetingCard, greetingBlocks, token);

  // Attach click handlers to cards
  greetingCard.querySelectorAll('.learn-method-card').forEach(card => {
    card.addEventListener('click', () => handleLearnMethodClick(card));
  });

  currentPhase = 'done';
}

async function handleLearnMethodClick(clickedCard) {
  if (customizationPhase !== 'greeting') return;
  customizationPhase = 'learning';

  const methodId = clickedCard.dataset.method;
  const method = LEARN_METHODS.find(m => m.id === methodId);

  // Disable all cards
  clickedCard.closest('.learn-method-list').querySelectorAll('.learn-method-card').forEach(c => {
    c.classList.add('is-disabled');
  });

  // Highlight selected
  clickedCard.style.borderColor = 'rgba(51, 94, 255, 0.6)';
  clickedCard.style.background = 'rgba(51, 94, 255, 0.08)';

  // Auto-send user query
  await new Promise(r => setTimeout(r, 300));
  appendMessage(createUserBubble(method.title));

  // Route by method
  if (methodId === 'upload') {
    await handleUploadLearningFlow();
  } else {
    await handleHistoryLearningFlow();
  }

  customizationPhase = 'done';
  currentPhase = 'done';
}

// ── History Learning Flow ─────────────────────────────

const LEARNED_PROFILE_HISTORY = [
  { label: '\u{1F464} 你是谁', value: 'AI产品经理' },
  { label: '\u{270D}\u{FE0F} 你的表达风格', value: '简洁直接，少用修饰词；句子短，节奏快' },
  { label: '\u{1F9E0} 你的思维结构', value: '结论先行，再用列表展开支撑逻辑' },
  { label: '\u{1F4D0} 你的格式偏好', value: '多用列表和分段，少用长段落；喜欢表格做对比' },
  { label: '\u{1F6AB} 你不喜欢', value: '套话、冗余总结、"综上所述"类填充词' },
];

async function handleHistoryLearningFlow() {
  // "稍等，我在学习……"
  const learningCard = document.createElement('div');
  learningCard.className = 'result-section';
  learningCard.style.opacity = '1';
  appendMessage(learningCard);

  const learningBlocks = [
    '<p class="result-text">稍等，我在学习……</p>',
  ];
  const t1 = ++quickStartStreamToken;
  await streamAppendBlocks(learningCard, learningBlocks, t1);

  // Profile display
  await new Promise(r => setTimeout(r, 800));
  const profileCard = document.createElement('div');
  profileCard.className = 'result-section';
  profileCard.style.opacity = '1';
  appendMessage(profileCard);

  const profileHtml = LEARNED_PROFILE_HISTORY.map(item => `
    <div class="profile-item">
      <span class="profile-label">${item.label}</span>
      <span class="profile-value">${escapeHtml(item.value)}</span>
    </div>
  `).join('');

  const profileBlocks = [
    '<p class="result-text">\u{2728} 学完了！我从你的知识库和天禧历史对话记录中了解到：</p>',
    `<div class="profile-learned">${profileHtml}</div>`,
    '<p class="result-text">有什么我没学到的，或者学偏了的？</p>',
  ];
  const t2 = ++quickStartStreamToken;
  await streamAppendBlocks(profileCard, profileBlocks, t2);

  // Auto-send user follow-up
  await new Promise(r => setTimeout(r, 1000));
  appendMessage(createUserBubble('对外的材料要正式一些，内部文档才是这种风格'));

  // AI final response
  await new Promise(r => setTimeout(r, 500));
  const finalCard = document.createElement('div');
  finalCard.className = 'result-section';
  finalCard.style.opacity = '1';
  appendMessage(finalCard);

  const finalBlocks = [
    '<p class="result-text">记住了——内部文档直接口语，对外材料切换正式风格。我正式上岗了。有什么要做的，直接说吧。</p>',
  ];
  const t3 = ++quickStartStreamToken;
  await streamAppendBlocks(finalCard, finalBlocks, t3);
}

// ── Upload Document Learning Flow ─────────────────────

const UPLOADED_DOCS = [
  { icon: '\u{1F4C4}', name: '机器学习期末复习笔记.pdf' },
  { icon: '\u{1F4DD}', name: 'Python数据分析实验报告.docx' },
  { icon: '\u{1F4C4}', name: '毕业论文开题报告_终版.pdf' },
  { icon: '\u{1F4CA}', name: '考研数学错题本.xlsx' },
];

const LEARNED_PROFILE_UPLOAD = [
  { label: '\u{1F464} 你是谁', value: '计算机专业大三学生，考研备考中' },
  { label: '\u{270D}\u{FE0F} 你的表达风格', value: '学术规范，引用格式严谨；技术术语使用准确' },
  { label: '\u{1F9E0} 你的思维结构', value: '问题→假设→实验→结论；重视数据支撑' },
  { label: '\u{1F4D0} 你的格式偏好', value: '喜欢用图表和代码块；论文格式要求严格' },
];

async function handleUploadLearningFlow() {
  // Upload guide
  const guideCard = document.createElement('div');
  guideCard.className = 'result-section';
  guideCard.style.opacity = '1';
  appendMessage(guideCard);

  const guideBlocks = [
    '<p class="result-text">好的，请上传你想让我学习的文档，支持 word、ppt、excel、pdf</p>',
  ];
  const t1 = ++quickStartStreamToken;
  await streamAppendBlocks(guideCard, guideBlocks, t1);

  // Show uploaded documents as user message with cards
  await new Promise(r => setTimeout(r, 500));

  const userDocsWrap = document.createElement('div');
  userDocsWrap.className = 'user-message';
  const docsCardsHtml = UPLOADED_DOCS.map(doc => `
    <div class="user-doc-card">
      <span class="user-doc-icon">${doc.icon}</span>
      <span class="user-doc-name">${escapeHtml(doc.name)}</span>
    </div>
  `).join('');
  userDocsWrap.innerHTML = `<div class="user-docs-wrap">${docsCardsHtml}</div>`;
  appendMessage(userDocsWrap);

  // Learning animation
  await new Promise(r => setTimeout(r, 500));
  const learningCard = document.createElement('div');
  learningCard.className = 'result-section';
  learningCard.style.opacity = '1';
  appendMessage(learningCard);

  const learningBlocks = [
    '<p class="result-text">\u{1F504} 正在从文档中学习……</p>',
  ];
  const t2 = ++quickStartStreamToken;
  await streamAppendBlocks(learningCard, learningBlocks, t2);

  // Profile display
  await new Promise(r => setTimeout(r, 800));
  const profileCard = document.createElement('div');
  profileCard.className = 'result-section';
  profileCard.style.opacity = '1';
  appendMessage(profileCard);

  const profileHtml = LEARNED_PROFILE_UPLOAD.map(item => `
    <div class="profile-item">
      <span class="profile-label">${item.label}</span>
      <span class="profile-value">${escapeHtml(item.value)}</span>
    </div>
  `).join('');

  const profileBlocks = [
    '<p class="result-text">\u{2728} 学完了！从你上传的学术文档中我了解到：</p>',
    `<div class="profile-learned">${profileHtml}</div>`,
    '<p class="result-text">有什么我没学到的，或者学偏了的？你可以直接告诉我，我来调整。</p>',
  ];
  const t3 = ++quickStartStreamToken;
  await streamAppendBlocks(profileCard, profileBlocks, t3);
}

// Quick card click — quick start is a pure-text reply
document.querySelectorAll('.quick-card').forEach((card, i) => {
  const title = (card.querySelector('strong')?.textContent || '').trim();
  const demos = ['帮我定个提醒任务', '点名龙虾帮忙', '快速入门', '设置一个定时任务'];

  card.addEventListener('click', () => {
    if (title === '开箱模拟') {
      showTeamBuildingConversation();
      return;
    }
    // "定时任务" opens the scheduled-task flow; everything else uses the quick-start reply flow
    if (title && title !== '定时任务') {
      showQuickStartDocInConversation();
      return;
    }
    startConversation(demos[i] || '帮我定个提醒任务');
  });
});

// ── Skill Package Banner Carousel (Module 1) ─────────────────────────────────

const BANNER_VISIBLE = 2;
const BANNER_TOTAL = 3;
const BANNER_MAX_IDX = BANNER_TOTAL - BANNER_VISIBLE; // = 1
let bannerIdx = 0;

function updateBannerCarousel() {
  const track = document.getElementById('skillpkg-banner-track');
  const viewport = document.getElementById('skillpkg-banner-viewport');
  if (!track || !viewport) return;

  const slideW = (viewport.offsetWidth - 12) / 2;
  const offset = bannerIdx * (slideW + 12);
  track.style.transform = `translateX(-${offset}px)`;

  document.querySelectorAll('.skillpkg-banner-dot').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === bannerIdx);
  });
}

document.getElementById('skillpkg-banner-prev')?.addEventListener('click', () => {
  bannerIdx = bannerIdx > 0 ? bannerIdx - 1 : BANNER_MAX_IDX;
  updateBannerCarousel();
});

document.getElementById('skillpkg-banner-next')?.addEventListener('click', () => {
  bannerIdx = bannerIdx < BANNER_MAX_IDX ? bannerIdx + 1 : 0;
  updateBannerCarousel();
});

document.querySelectorAll('.skillpkg-banner-dot').forEach((dot, i) => {
  dot.addEventListener('click', () => {
    bannerIdx = i;
    updateBannerCarousel();
  });
});

// ── Skill Package Data & Grid (Modules 2 & 3) ────────────────────────────────

const SKILL_PACKAGES = [
  { name: '大学英语四六级备考技能包', desc: '一站式搞定词汇 / 刷题 / 作文', count: 3, cat: 'education', installs: '8.2k', gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
  { name: '职场办公效率提升技能包', desc: 'PPT / 邮件 / 数据分析一键搞定', count: 5, cat: 'office', installs: '7.6k', gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
  { name: '健康自律生活管理技能包', desc: '饮食 / 运动 / 睡眠全方位管理', count: 4, cat: 'lifestyle', installs: '6.9k', gradient: 'linear-gradient(135deg,#10b981,#0d9488)' },
  { name: '个人理财入门技能包', desc: '记账 / 基金 / 保险轻松上手', count: 3, cat: 'finance', installs: '5.4k', gradient: 'linear-gradient(135deg,#f59e0b,#d97706)' },
  { name: '短视频创作技能包', desc: '脚本 / 剪辑 / 运营全流程覆盖', count: 4, cat: 'entertainment', installs: '4.8k', gradient: 'linear-gradient(135deg,#ec4899,#8b5cf6)' },
  { name: '考研备考全攻略技能包', desc: '政治 / 英语 / 专业课系统规划', count: 6, cat: 'education', installs: '4.3k', gradient: 'linear-gradient(135deg,#3b82f6,#6366f1)' },
  { name: '职场新人成长技能包', desc: '沟通 / 汇报 / 时间管理快速进阶', count: 4, cat: 'office', installs: '3.9k', gradient: 'linear-gradient(135deg,#06b6d4,#3b82f6)' },
  { name: '家庭理财规划技能包', desc: '预算 / 投资 / 保险全家守护', count: 5, cat: 'finance', installs: '3.2k', gradient: 'linear-gradient(135deg,#84cc16,#10b981)' },
  { name: '游戏攻略助手技能包', desc: '攻略 / 组队 / 赛事一站式服务', count: 3, cat: 'entertainment', installs: '2.8k', gradient: 'linear-gradient(135deg,#f97316,#ef4444)' },
  { name: '冥想正念生活技能包', desc: '呼吸 / 冥想 / 情绪管理每日练习', count: 3, cat: 'lifestyle', installs: '2.5k', gradient: 'linear-gradient(135deg,#a78bfa,#ec4899)' },
  { name: '编程学习加速技能包', desc: '代码 / 调试 / 项目实战全覆盖', count: 5, cat: 'education', installs: '2.1k', gradient: 'linear-gradient(135deg,#22d3ee,#6366f1)' },
  { name: '职场演讲技能包', desc: '演讲稿 / PPT / 临场发挥全搞定', count: 3, cat: 'office', installs: '1.8k', gradient: 'linear-gradient(135deg,#fb923c,#f59e0b)' },
];

let currentPkgCat = 'all';

function renderSkillPkgGrid(cat) {
  const grid = document.getElementById('skillpkg-grid');
  const moreRow = document.getElementById('skillpkg-more-row');
  if (!grid) return;

  const filtered = cat === 'all' ? SKILL_PACKAGES : SKILL_PACKAGES.filter(p => p.cat === cat);
  const showMore = filtered.length > 6;
  const display = filtered.slice(0, 6);

  grid.innerHTML = display.map(pkg => `
    <article class="skillpkg-card" style="--pkg-gradient:${pkg.gradient}">
      <div class="skillpkg-card-header">
        <div class="skillpkg-card-name">${escapeHtml(pkg.name)}</div>
        <span class="skillpkg-card-count-badge">含 ${pkg.count} 个技能</span>
      </div>
      <div class="skillpkg-card-body">
        <div class="skillpkg-card-desc">${escapeHtml(pkg.desc)}</div>
      </div>
      <div class="skillpkg-card-footer">
        <span class="skillpkg-card-installs">${escapeHtml(pkg.installs)} 安装</span>
      </div>
    </article>
  `).join('');

  if (moreRow) moreRow.style.display = showMore ? 'flex' : 'none';
}

document.getElementById('skillpkg-rec-tabs')?.addEventListener('click', e => {
  const tab = e.target.closest('.skillpkg-rec-tab');
  if (!tab) return;
  document.querySelectorAll('.skillpkg-rec-tab').forEach(t => t.classList.remove('is-active'));
  tab.classList.add('is-active');
  currentPkgCat = tab.dataset.pkgCat;
  renderSkillPkgGrid(currentPkgCat);
});

document.getElementById('skillpkg-more-btn')?.addEventListener('click', () => {
  const filtered = currentPkgCat === 'all' ? SKILL_PACKAGES : SKILL_PACKAGES.filter(p => p.cat === currentPkgCat);
  const grid = document.getElementById('skillpkg-grid');
  const moreRow = document.getElementById('skillpkg-more-row');
  if (!grid) return;
  grid.innerHTML = filtered.map(pkg => `
    <article class="skillpkg-card" style="--pkg-gradient:${pkg.gradient}">
      <div class="skillpkg-card-header">
        <div class="skillpkg-card-name">${escapeHtml(pkg.name)}</div>
        <span class="skillpkg-card-count-badge">含 ${pkg.count} 个技能</span>
      </div>
      <div class="skillpkg-card-body">
        <div class="skillpkg-card-desc">${escapeHtml(pkg.desc)}</div>
      </div>
      <div class="skillpkg-card-footer">
        <span class="skillpkg-card-installs">${escapeHtml(pkg.installs)} 安装</span>
      </div>
    </article>
  `).join('');
  if (moreRow) moreRow.style.display = 'none';
});

// Hook into existing navigateTo so modules init when skills market opens
function initSkillPkgModules() {
  renderSkillPkgGrid('all');
  updateBannerCarousel();
}

// ── Create New Agent Conversation (新建一只虾) ─────────────────

const TECH_PARTNER_PROFILE = [
  { label: '\u{1F916} 角色定位', value: '技术协作助手' },
  { label: '\u{1F9E0} 专注领域', value: 'AI开发、代码协作、技术咨询' },
  { label: '\u{26A1} 工作方式', value: '多智能体协作处理复杂技术任务' },
  { label: '\u{1F4CB} 典型场景', value: '代码审查、架构设计、技术方案撰写' },
];

function selectAgentBlock(block) {
  document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('is-active'));
  const card = block.querySelector('.agent-card');
  if (card) card.classList.add('is-active');

  const historyList = block.querySelector('.history-list');
  document.querySelectorAll('.history-list').forEach(list => list.classList.add('is-hidden'));
  if (historyList) historyList.classList.remove('is-hidden');
}

function updateAgentName(block, name) {
  const strong = block.querySelector('.agent-copy strong');
  if (strong) strong.textContent = name;
}

function createNewAgent() {
  const sidebarContent = document.querySelector('.sidebar-content');
  const sidebarBottom = sidebarContent?.querySelector('.sidebar-bottom');
  if (!sidebarContent || !sidebarBottom) return;

  const block = document.createElement('section');
  block.className = 'agent-block';
  block.innerHTML = `
    <div class="agent-card is-active" data-agent="new-agent">
      <div class="agent-avatar-wrap" style="background: #e0e7ff;">
        <div class="agent-avatar-clip">
          <img src="./icon/figma/bdd4dc24-5b5f-4d23-93d7-feff0d68bbc7.png" alt="" />
        </div>
      </div>
      <span class="agent-copy">
        <strong>新建虾</strong>
        <small>正在创建中...</small>
      </span>
    </div>
    <nav class="history-list is-hidden" data-agent="new-agent"></nav>
  `;
  sidebarContent.insertBefore(block, sidebarBottom);

  // Attach click handler for the agent card
  const card = block.querySelector('.agent-card');
  card.addEventListener('click', () => {
    selectAgentBlock(block);
    renderCreateAgentConversation();
  });

  newAgentBlock = block;
  selectAgentBlock(block);
}

async function renderCreateAgentConversation() {
  if (!conversationStarted) conversationStarted = true;
  navigateTo('conversation');
  conversationThread.innerHTML = '';

  const doScroll = () => {
    const s = document.getElementById('main-stage-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  };

  let delay = 0;
  const addDelayed = (el, ms) => {
    delay += ms;
    setTimeout(() => {
      appendMessage(el);
      doScroll();
    }, delay);
  };

  // --- 轮次1: 用户默认 Query ---
  addDelayed(createUserBubble('帮我创建一只新的虾'), 100);

  // --- 轮次1: 虾引导 + 4个选项卡片 ---
  const card1 = document.createElement('div');
  card1.className = 'result-section';
  card1.style.opacity = '1';
  card1.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card1, 400);

  setTimeout(() => {
    const optionsHtml = createOptionCards();
    card1.innerHTML =
      '<p class="result-text">好的，我来帮你创建一只新的虾。</p>' +
      '<p class="result-text">每只虾都有自己的特长和性格，你想让它成为一只什么样的虾呢？</p>' +
      optionsHtml;
    doScroll();
  }, delay);

  // --- 轮次2: 用户选择"技术伙伴" ---
  addDelayed(createUserBubble('我选技术伙伴'), 800);

  // --- 轮次2: 虾展示画像 ---
  const card2 = document.createElement('div');
  card2.className = 'result-section';
  card2.style.opacity = '1';
  card2.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card2, 500);

  setTimeout(() => {
    const profileHtml = createProfileCard(TECH_PARTNER_PROFILE);
    card2.innerHTML =
      '<p class="result-text">好的，技术伙伴的配置如下：</p>' +
      profileHtml +
      '<p class="result-text">以上配置是否符合你的预期？如需修改请告诉我。</p>';
    doScroll();
  }, delay);

  // --- 轮次3: 用户确认 ---
  addDelayed(createUserBubble('没问题'), 1000);

  // --- 轮次3: 虾完成 + 改名 ---
  const card3 = document.createElement('div');
  card3.className = 'result-section';
  card3.style.opacity = '1';
  card3.innerHTML = '<p class="result-text">加载中...</p>';
  addDelayed(card3, 400);

  setTimeout(() => {
    card3.innerHTML =
      '<p class="result-text">好的，已为你创建完成！</p>' +
      '<p class="result-text">我将这只虾命名为"技术虾"，后续你可以在侧边栏中随时修改名称或调整配置。</p>';
    // Update sidebar agent name
    if (newAgentBlock) {
      updateAgentName(newAgentBlock, '技术虾');
    }
    doScroll();
  }, delay);

  currentPhase = 'done';
}

// ─ Install Action Handler (折叠战队) ─────────────────
if (conversationThread) {
  conversationThread.addEventListener('click', (e) => {
    const el = e.target.closest('.agent-rec-install-action');
    if (!el || el.classList.contains('is-installed')) return;
    el.textContent = '已安装';
    el.classList.add('is-installed');
  });
}

// ─ Student Expert Checkbox Toggle & Bulk Add ────────────────
if (conversationThread) {
  conversationThread.addEventListener('click', (e) => {
    // Click on card body toggles checked state
    const card = e.target.closest('.student-expert-card');
    if (card && !e.target.closest('.student-expert-bulk-btn') && !e.target.closest('.student-expert-later-btn') && !e.target.closest('.student-expert-selectall')) {
      if (!card.classList.contains('is-added')) {
        card.classList.toggle('is-checked');
        updateStudentExpertBulkCount();
      }
      return;
    }

    // Click on "全选" label
    const selectallLabel = e.target.closest('.student-expert-selectall');
    if (selectallLabel) {
      const cards = document.querySelectorAll('.student-expert-card:not(.is-added)');
      const allChecked = [...cards].every(c => c.classList.contains('is-checked'));
      cards.forEach(c => c.classList.toggle('is-checked', !allChecked));
      updateStudentExpertBulkCount();
      return;
    }

    // Click on "稍后添加" button
    const laterBtn = e.target.closest('.student-expert-later-btn');
    if (laterBtn) {
      studentConversationActive = false;
      laterBtn.disabled = true;
      const bulkBtnEl = document.querySelector('.student-expert-bulk-btn');
      if (bulkBtnEl) bulkBtnEl.classList.add('is-disabled');

      setTimeout(() => {
        appendMessage(createUserBubble('先跳过，后面再添加'));

        const reply = document.createElement('div');
        reply.className = 'result-section';
        reply.style.opacity = '1';
        reply.innerHTML =
          '<p class="result-text">好的，没问题。随时可以回来添加。现在有什么需要我处理的吗？</p>';

        setTimeout(() => {
          appendMessage(reply);
          reply.querySelectorAll('.history-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              appendMessage(createUserBubble(btn.textContent || ''));
            });
          });
          const s = document.getElementById('main-stage-scroll');
          if (s) s.scrollTop = s.scrollHeight;
        }, 500);
      }, 200);

      return;
    }

    // Click on "一键添加" button
    const bulkBtn = e.target.closest('.student-expert-bulk-btn');
    if (bulkBtn && !bulkBtn.classList.contains('is-disabled')) {
      bulkBtn.classList.add('is-disabled');
      const laterBtnEl = document.querySelector('.student-expert-later-btn');
      if (laterBtnEl) laterBtnEl.disabled = true;
      const selectedExperts = [];
      document.querySelectorAll('.student-expert-card').forEach(c => {
        const key = c.dataset.agentKey;
        const expert = STUDENT_EXPERTS.find(ex => ex.agentKey === key);
        if (!expert) return;
        if (c.classList.contains('is-checked')) {
          selectedExperts.push(expert.name);
          addStudentExpertToSidebar(expert);
          c.classList.add('is-added');
          c.classList.remove('is-checked');
        }
      });

      updateStudentExpertBulkCount();

      const namesStr = selectedExperts.length > 0 ? selectedExperts.join('、') : '全部';
      const userQuery = `帮我安装${namesStr}这几个虾`;
      setTimeout(() => {
        appendMessage(createUserBubble(userQuery));

        const reply = document.createElement('div');
        reply.className = 'result-section';
        reply.style.opacity = '1';
        const count = selectedExperts.length || STUDENT_EXPERTS.length;
        const firstExpert = selectedExperts[0] || STUDENT_EXPERTS[0].name;
        const secondExpert = selectedExperts[1] || STUDENT_EXPERTS[1].name;
        const recommendations = [
          `@论文猎手 帮我查一下人工智能领域的核心文献`,
          `期末了，帮我梳理微积分的重点和考点`,
          `下周三有个答辩，帮我准备汇报材料`,
        ];

        reply.innerHTML =
          `<p class="result-text">好的，${count} 位专家虾已经配置到位。</p>` +
          `<p class="result-text">接下来，你可以在输入框里@具体的虾（比如 @${firstExpert} 或 @${secondExpert}），让他们开始干活。也可以直接告诉我你的问题，我来搞定。现在手头有什么需要处理的吗？</p>` +
          `<div class="history-options">${recommendations.map(r => `<button class="history-option-btn" type="button">${escapeHtml(r)}</button>`).join('')}</div>`;

        setTimeout(() => {
          appendMessage(reply);
          reply.querySelectorAll('.history-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const text = btn.textContent || '';
              appendMessage(createUserBubble(text));
            });
          });
        }, 500);
      }, 400);

      return;
    }
  });

// ── AgentTeam Page ────────────────────────────────────────────

// Sidebar nav entry
document.getElementById('sidebar-agent-team')?.addEventListener('click', () => {
  navigateTo('agent-team');
});

// Recruit member → go to skills market
document.getElementById('btn-recruit-member')?.addEventListener('click', () => {
  navigateTo('skills-market');
});

// Member chat buttons → go to conversation
document.querySelectorAll('.member-chat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    navigateTo('conversation');
  });
});

// Project card expand/collapse
document.querySelectorAll('.project-card-header').forEach(header => {
  header.addEventListener('click', () => {
    const idx = header.dataset.project;
    const card = document.getElementById('project-card-' + idx);
    const subtasks = document.getElementById('subtasks-' + idx);
    if (!card || !subtasks) return;
    const isExpanded = card.classList.contains('is-expanded');
    card.classList.toggle('is-expanded', !isExpanded);
    subtasks.style.display = isExpanded ? 'none' : 'flex';
  });
});

// Subtask status cycle: pending → running → done → pending
function cycleSubtaskStatus(item) {
  const icon = item.querySelector('.subtask-status-icon');
  if (!icon) return;

  const isDone = icon.classList.contains('done');
  const isRunning = icon.classList.contains('running');

  icon.classList.remove('done', 'running', 'pending');

  if (isDone) {
    icon.classList.add('pending');
    icon.textContent = '○';
    item.dataset.done = 'false';
  } else if (isRunning) {
    icon.classList.add('done');
    icon.textContent = '✓';
    item.dataset.done = 'true';
  } else {
    icon.classList.add('running');
    icon.textContent = '⟳';
    item.dataset.done = 'false';
  }

  // Update parent progress bar
  const projectIdx = item.dataset.project;
  updateProjectProgress(projectIdx);
}

function updateProjectProgress(projectIdx) {
  const subtasksEl = document.getElementById('subtasks-' + projectIdx);
  if (!subtasksEl) return;
  const all = subtasksEl.querySelectorAll('.subtask-item');
  const done = subtasksEl.querySelectorAll('.subtask-item[data-done="true"]');
  const pct = all.length ? Math.round((done.length / all.length) * 100) : 0;

  const fill = document.querySelector('[data-project-fill="' + projectIdx + '"]');
  const text = document.querySelector('[data-project-text="' + projectIdx + '"]');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = done.length + ' / ' + all.length + ' 任务完成';
}

document.querySelectorAll('.subtask-item').forEach(item => {
  item.addEventListener('click', () => cycleSubtaskStatus(item));
});

// Task Create Modal
const taskOverlay = document.getElementById('task-create-overlay');
const taskStep1 = document.getElementById('task-step-1');
const taskStep2 = document.getElementById('task-step-2');

function openTaskModal() {
  if (!taskOverlay) return;
  taskOverlay.style.display = 'grid';
  if (taskStep1) taskStep1.style.display = '';
  if (taskStep2) taskStep2.style.display = 'none';
  const nameInput = document.getElementById('task-name-input');
  const descInput = document.getElementById('task-desc-input');
  if (nameInput) nameInput.value = '';
  if (descInput) descInput.value = '';
}

function closeTaskModal() {
  if (taskOverlay) taskOverlay.style.display = 'none';
}

document.getElementById('btn-new-task')?.addEventListener('click', openTaskModal);
document.getElementById('task-modal-close')?.addEventListener('click', closeTaskModal);
document.getElementById('task-modal-close-2')?.addEventListener('click', closeTaskModal);
document.getElementById('task-cancel-btn')?.addEventListener('click', closeTaskModal);

// Close on overlay click
taskOverlay?.addEventListener('click', e => {
  if (e.target === taskOverlay) closeTaskModal();
});

// Step 1 → Step 2: AI decompose
document.getElementById('task-decompose-btn')?.addEventListener('click', () => {
  const nameInput = document.getElementById('task-name-input');
  const taskName = nameInput?.value.trim() || '新任务';

  const genName = document.getElementById('task-generated-name');
  if (genName) genName.textContent = taskName;

  if (taskStep1) taskStep1.style.display = 'none';
  if (taskStep2) taskStep2.style.display = '';
});

// Step 2 → back to step 1
document.getElementById('task-back-btn')?.addEventListener('click', () => {
  if (taskStep1) taskStep1.style.display = '';
  if (taskStep2) taskStep2.style.display = 'none';
});

// Step 2 → confirm: create project card
document.getElementById('task-confirm-btn')?.addEventListener('click', () => {
  const nameInput = document.getElementById('task-name-input');
  const taskName = escapeHtml(nameInput?.value.trim() || '新任务');

  const projectList = document.getElementById('project-list');
  if (!projectList) { closeTaskModal(); return; }

  const newIdx = 'new-' + Date.now();
  const card = document.createElement('div');
  card.className = 'project-card is-expanded';
  card.id = 'project-card-' + newIdx;
  card.style.opacity = '0';
  card.style.transform = 'translateY(-8px)';
  card.style.transition = 'opacity 300ms ease, transform 300ms ease';

  card.innerHTML = `
    <div class="project-card-header" data-project="${newIdx}">
      <div class="project-icon">✨</div>
      <div class="project-meta">
        <div class="project-name">${taskName}</div>
        <div class="project-progress-wrap">
          <div class="project-progress-track">
            <div class="project-progress-fill" style="width:0%;" data-project-fill="${newIdx}"></div>
          </div>
          <span class="project-progress-text" data-project-text="${newIdx}">0 / 3 任务完成</span>
        </div>
      </div>
      <div class="project-deadline">新建</div>
      <div class="project-expand-icon" data-project="${newIdx}">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 6l4 4 4-4" stroke="rgba(255,255,255,0.46)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>
    <div class="project-subtasks" id="subtasks-${newIdx}">
      <div class="subtask-item" data-done="false" data-project="${newIdx}">
        <div class="subtask-status-icon pending">○</div>
        <div class="subtask-info">
          <span class="subtask-name">资料收集与整理</span>
          <div class="subtask-assignee">
            <div class="subtask-avatar" style="background:#ede9fe;"><img src="./icon/figma/a3d8d6f5-e399-4108-be4b-06175be4e067.png" alt="" /></div>
            <span>数分君</span>
          </div>
        </div>
        <span class="subtask-time">2h</span>
      </div>
      <div class="subtask-item" data-done="false" data-project="${newIdx}">
        <div class="subtask-status-icon pending">○</div>
        <div class="subtask-info">
          <span class="subtask-name">内容框架搭建与撰写</span>
          <div class="subtask-assignee">
            <div class="subtask-avatar" style="background:#fee2e2;"><img src="./icon/figma/6e7f35b4-698d-4cbc-8548-89e49d2d6816.png" alt="" /></div>
            <span>小红</span>
          </div>
        </div>
        <span class="subtask-time">3h</span>
      </div>
      <div class="subtask-item" data-done="false" data-project="${newIdx}">
        <div class="subtask-status-icon pending">○</div>
        <div class="subtask-info">
          <span class="subtask-name">排期规划与风险评估</span>
          <div class="subtask-assignee">
            <div class="subtask-avatar" style="background:#fef9c3;"><img src="./icon/figma/195725a2-e04d-49d9-aefb-4a57647f371f.png" alt="" /></div>
            <span>小项</span>
          </div>
        </div>
        <span class="subtask-time">1h</span>
      </div>
    </div>
  `;

  projectList.insertBefore(card, projectList.firstChild);

  // Wire up new subtask clicks
  card.querySelectorAll('.subtask-item').forEach(item => {
    item.addEventListener('click', () => cycleSubtaskStatus(item));
  });

  // Wire up new header expand/collapse
  card.querySelector('.project-card-header')?.addEventListener('click', () => {
    const subtasks = document.getElementById('subtasks-' + newIdx);
    if (!subtasks) return;
    const isExpanded = card.classList.contains('is-expanded');
    card.classList.toggle('is-expanded', !isExpanded);
    subtasks.style.display = isExpanded ? 'none' : 'flex';
  });

  // Fade in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  });

  closeTaskModal();
});

// ── 新建 Agent 团队弹窗 ───────────────────────────────────────

const createTeamOverlay  = document.getElementById('create-team-overlay');
const createTeamClose    = document.getElementById('create-team-close');
const createTeamCancel   = document.getElementById('create-team-cancel');
const createTeamConfirm  = document.getElementById('create-team-confirm');
const createTeamNameInput = document.getElementById('create-team-name-input');
const createTeamSelectedList = document.getElementById('create-team-selected-list');
const createTeamEmptyHint    = document.getElementById('create-team-empty-hint');

// 已选成员集合：{ agentId -> { name, avatarSrc, avatarBg } }
let selectedTeamMembers = {};

function openCreateTeamModal() {
  if (!createTeamOverlay) return;
  selectedTeamMembers = {};
  if (createTeamNameInput) createTeamNameInput.value = '';
  // Reset all add buttons
  document.querySelectorAll('.create-team-agent-item').forEach(item => {
    item.classList.remove('is-selected');
    const btn = item.querySelector('.cta-add-btn');
    if (btn) btn.textContent = '+';
  });
  renderSelectedChips();
  createTeamOverlay.style.display = 'grid';
}

function closeCreateTeamModal() {
  if (createTeamOverlay) createTeamOverlay.style.display = 'none';
}

function renderSelectedChips() {
  if (!createTeamSelectedList) return;
  const ids = Object.keys(selectedTeamMembers);
  if (createTeamEmptyHint) createTeamEmptyHint.style.display = ids.length ? 'none' : '';
  // Remove existing chips
  createTeamSelectedList.querySelectorAll('.create-team-selected-chip').forEach(c => c.remove());
  ids.forEach(id => {
    const m = selectedTeamMembers[id];
    const chip = document.createElement('div');
    chip.className = 'create-team-selected-chip';
    chip.innerHTML =
      `<div class="create-team-selected-chip-avatar" style="background:${escapeHtml(m.bg)};">` +
      `<img src="${escapeHtml(m.avatar)}" alt="" /></div>` +
      `<span>${escapeHtml(m.name)}</span>`;
    createTeamSelectedList.appendChild(chip);
  });
  // Enable/disable confirm
  if (createTeamConfirm) createTeamConfirm.disabled = ids.length === 0;
}

// Wire up add buttons
document.querySelectorAll('.create-team-agent-item').forEach(item => {
  const btn = item.querySelector('.cta-add-btn');
  if (!btn) return;
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const agentId = item.dataset.agentId;
    const nameEl  = item.querySelector('.cta-name');
    const avatarEl = item.querySelector('.cta-avatar img');
    const avatarWrap = item.querySelector('.cta-avatar');
    const bg = avatarWrap ? avatarWrap.style.background : '#333';
    if (item.classList.contains('is-selected')) {
      // Deselect
      item.classList.remove('is-selected');
      btn.textContent = '+';
      delete selectedTeamMembers[agentId];
    } else {
      // Select
      item.classList.add('is-selected');
      btn.textContent = '✓';
      selectedTeamMembers[agentId] = {
        name: nameEl?.textContent || agentId,
        avatar: avatarEl?.src || '',
        bg,
      };
    }
    renderSelectedChips();
  });
});

// Open / close
document.getElementById('create-team-btn')?.addEventListener('click', openCreateTeamModal);
createTeamClose?.addEventListener('click', closeCreateTeamModal);
createTeamCancel?.addEventListener('click', closeCreateTeamModal);
createTeamOverlay?.addEventListener('click', e => {
  if (e.target === createTeamOverlay) closeCreateTeamModal();
});

// Confirm → insert team card into sidebar + navigate
createTeamConfirm?.addEventListener('click', () => {
  const teamName = createTeamNameInput?.value.trim() || '我的 Agent 团队';
  const emoji    = document.getElementById('create-team-icon-pick')?.textContent || '🚀';

  // Insert a new agent-card into sidebar agent-block
  const agentBlock = document.querySelector('.agent-block');
  if (agentBlock) {
    const newCard = document.createElement('div');
    newCard.className = 'agent-card secondary-agent';
    newCard.dataset.agent = 'agent-team-' + Date.now();
    newCard.innerHTML =
      `<div class="agent-avatar-wrap" style="background:#e0e7ff;">` +
      `<div class="agent-avatar-clip" style="display:flex;align-items:center;justify-content:center;font-size:20px;">${escapeHtml(emoji)}</div>` +
      `</div>` +
      `<span class="agent-copy">` +
      `<strong>${escapeHtml(teamName)}</strong>` +
      `<small>Agent 团队 · ${Object.keys(selectedTeamMembers).length} 位成员</small>` +
      `</span>`;

    // Insert before the bottom section
    const sidebarBottom = agentBlock.parentElement?.querySelector('.sidebar-bottom');
    agentBlock.appendChild(newCard);

    // Mark as active
    document.querySelectorAll('.agent-card, .secondary-agent').forEach(c => c.classList.remove('is-active'));
    newCard.classList.add('is-active');

    // Wire up click → agent-team page
    newCard.addEventListener('click', () => {
      document.querySelectorAll('.agent-card, .secondary-agent').forEach(c => c.classList.remove('is-active'));
      newCard.classList.add('is-active');
      navigateTo('agent-team');
    });
  }

  closeCreateTeamModal();
  navigateTo('agent-team');
});

// ── 智能体办公室页面 ─────────────────────────────────────────

let officeAppMounted = false;

function initOfficeApp() {
  if (officeAppMounted) return;
  const root = document.getElementById('office-root');
  if (!root) return;

  // 等待 Babel 编译完成后再渲染
  function tryMount() {
    if (typeof window.OfficeApp === 'function' && window.ReactDOM) {
      try {
        const reactRoot = window.ReactDOM.createRoot(root);
        reactRoot.render(window.React.createElement(window.OfficeApp));
        officeAppMounted = true;
      } catch (e) {
        console.error('OfficeApp mount error:', e);
      }
    } else {
      setTimeout(tryMount, 200);
    }
  }
  tryMount();
}

// 点击项目卡片进入项目详情页（群聊视图）
document.addEventListener('click', function(e) {
  const header = e.target.closest('.project-card-header');
  if (header) {
    e.preventDefault();
    e.stopImmediatePropagation();
    navigateTo('project-detail');
  }
}, true);

// 项目详情页返回按钮
document.addEventListener('click', function(e) {
  const btn = e.target.closest('#pd-back-btn');
  if (btn) {
    e.preventDefault();
    e.stopImmediatePropagation();
    navigateTo('agent-team');
  }
}, true);
}