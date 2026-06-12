// ===== 天禧 Claw sidebar + group-chat view =====
const { useState: cuS, useRef: cuR, useEffect: cuE } = window.React;

// ---- Claw brand mark (crab claw) ----
function ClawMark({ size = 26 }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size}>
      <defs>
        <radialGradient id="clawg" cx="40%" cy="30%">
          <stop offset="0%" stopColor="#ff9a5a" /><stop offset="100%" stopColor="#ef4d2e" />
        </radialGradient>
      </defs>
      <path d="M20 22 q-10 -2 -13 -12 q5 4 8 4 q-2 -5 1 -9 q3 6 4 11 q3 -1 5 0 q1 -5 4 -11 q3 4 1 9 q3 0 8 -4 q-3 10 -13 12 z" fill="url(#clawg)" />
      <circle cx="20" cy="26" r="6" fill="url(#clawg)" />
    </svg>
  );
}

// ---- The conversation list defines what shows in the sidebar ----
const SINGLE_AGENTS = [
  {
    id: 'xiaotian', name: '小天', hue: 0,
    desc: '开箱即用,越用越强,7x24…',
    history: ['AU750是什么金属', '/cron-job 帮我新建一…', '帮我写封邮件:', '哥们儿!', '/cron-job 帮我新建一…'],
    activeHistory: '哥们儿!',
  },
  {
    id: 'clawhelper', name: '天禧Claw助手', hue: 20,
    desc: '天禧Claw产品专属智能助…',
    history: [],
  },
];

function ClawSidebar({ activeConv, setActiveConv }) {
  const bottomNav = [
    ['plaza', '智能体广场', navAgent],
    ['skill', '技能广场', navSkill],
    ['task', '任务中心', navTask],
    ['sub', '订阅管理', navSub],
  ];
  return (
    <aside className="claw-side">
      <div className="cs-head">
        <div className="cs-brand"><ClawMark /> <span className="cs-brand-t">天禧 <b>Claw</b></span></div>
        <button className="cs-collapse" aria-label="收起">⬓</button>
      </div>

      <button className="cs-new">＋ 新建智能体</button>

      <div className="cs-scroll">
        {/* GROUP CHAT entry — one conversation, no per-chat history */}
        <button
          className={`cs-group ${activeConv === 'group' ? 'on' : ''}`}
          onClick={() => setActiveConv('group')}
        >
          <span className="cs-group-stack">
            {AGENT_DEFS.slice(0, 4).map((a) => (
              <span key={a.id} className="cs-stack-dot"><AgentAvatar color={a.color} size={20} /></span>
            ))}
          </span>
          <span className="cs-group-meta">
            <span className="cs-group-title">智能体群聊 <span className="cs-badge">群聊</span></span>
            <span className="cs-group-sub">5 个智能体协作 · 办公室</span>
          </span>
        </button>

        <div className="cs-divider" />

        {/* SINGLE agents, each with its own chat history */}
        {SINGLE_AGENTS.map((ag) => (
          <div className="cs-agent-block" key={ag.id}>
            <button
              className={`cs-agent ${activeConv === ag.id ? 'on' : ''}`}
              onClick={() => setActiveConv(ag.id)}
            >
              <ClawAvatar size={36} hue={ag.hue} />
              <span className="cs-agent-meta">
                <span className="cs-agent-name">{ag.name}</span>
                <span className="cs-agent-desc">{ag.desc}</span>
              </span>
            </button>
            {ag.history.map((h, i) => (
              <button
                key={i}
                className={`cs-hist ${activeConv === ag.id + i ? 'on' : ''}`}
                onClick={() => setActiveConv(ag.id + i)}
              >
                <span className="cs-hist-i">{iconChat()}</span>
                <span className="cs-hist-t">{h}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="cs-bottom">
        {bottomNav.map(([k, label, icon]) => (
          <button className="cs-bnav" key={k}>{icon()}<span>{label}</span></button>
        ))}
      </div>
    </aside>
  );
}

// ---- Group chat transcript ----
const SEED_MESSAGES = [
  { from: 'user', text: '帮我调研 Notion、飞书、Trello 三家的定价策略,产出一份对比报告' },
  { from: 'marvis', text: '收到。我拆成三步分派给团队 —— Browser 抓取定价页,Data 定对比维度,File 汇总成表。' },
  { from: 'browser', text: '正在抓取三家官网定价页…已拿到各档套餐与价格 ✓' },
  { from: 'data', text: '对比维度建好了:套餐档位 / 月度单价 / 席位限制 / 核心功能 / 协作能力。' },
  { from: 'file', text: '已按维度整理成表格,生成《竞品定价对比.xlsx》,放进文档库了。' },
  { from: 'marvis', text: '汇总完成 ✓ 要点:三家都走「免费 + 订阅」,飞书席位单价最低,Notion 在 AI 能力上溢价明显。完整报告已生成。' },
];

function GroupChatView({ onDispatch }) {
  const [messages, setMessages] = cuS(SEED_MESSAGES);
  const [draft, setDraft] = cuS('');
  const scRef = cuR(null);
  const defOf = (id) => AGENT_DEFS.find((a) => a.id === id);

  cuE(() => { if (scRef.current) scRef.current.scrollTop = scRef.current.scrollHeight; }, [messages]);

  const send = () => {
    const t = draft.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: 'user', text: t }]);
    setDraft('');
    onDispatch && onDispatch(t);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'marvis', text: '收到,已把任务分派到办公室,团队正在处理 —— 可点右上角「切换为智能体办公室」实时围观。' }]);
    }, 700);
  };

  return (
    <div className="gc">
      <div className="gc-scroll" ref={scRef}>
        <div className="gc-daytag">今天</div>
        {messages.map((m, i) => {
          if (m.from === 'user') {
            return (
              <div className="gc-row user" key={i}>
                <div className="gc-bubble user">{m.text}</div>
              </div>
            );
          }
          const a = defOf(m.from);
          return (
            <div className="gc-row" key={i}>
              <AgentAvatar color={a.color} size={36} />
              <div className="gc-msg">
                <div className="gc-name">{a.name}<span className="gc-role" style={{ color: a.color }}>{a.role}</span></div>
                <div className="gc-bubble">{m.text}</div>
              </div>
            </div>
          );
        })}
      </div>

      <ClawInput value={draft} setValue={setDraft} onSend={send} placeholder="给整个团队派活,或 @ 某个智能体…" />
    </div>
  );
}

// ---- Claw-style composer ----
function ClawInput({ value, setValue, onSend, placeholder }) {
  return (
    <div className="claw-input-wrap">
      <div className="claw-input">
        <textarea
          rows={1}
          value={value}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(); } }}
        />
        <div className="ci-toolbar">
          <button className="ci-pill">◈ 旗舰模式 <span className="ci-caret">⌄</span></button>
          <button className="ci-pill ghost">⚙ 技能</button>
          <button className="ci-pill ghost">@ 提及</button>
          <span className="ci-spacer" />
          <button className="ci-ic" aria-label="附件">{iconFolder()}</button>
          <button className="ci-ic" aria-label="图片">{iconImage()}</button>
          <button className="ci-ic" aria-label="语音">{iconMic()}</button>
          <button className="ci-send" onClick={onSend} aria-label="发送">→</button>
        </div>
      </div>
      <div className="claw-tip">内容由AI大模型生成,请仔细甄别</div>
    </div>
  );
}

// --- icons ---
function iconChat() { return (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z" /></svg>); }
function navAgent() { return (<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 8V4M9 13h.01M15 13h.01" /></svg>); }
function navSkill() { return (<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4z" /></svg>); }
function navTask() { return (<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>); }
function navSub() { return (<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>); }
function iconFolder() { return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>); }
function iconImage() { return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="8.5" cy="9" r="1.5" /></svg>); }
function iconMic() { return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>); }

Object.assign(window, { ClawSidebar, GroupChatView, ClawInput, ClawMark });
