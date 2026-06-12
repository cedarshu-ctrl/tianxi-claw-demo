// ===== Slide-out workspace panel: tabs + mini office + live workflow plan =====
const { useState: wuS, useRef: wuR, useEffect: wuE } = window.React;

function fmtK(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1000) return Math.round(n / 1000) + 'K';
  return Math.round(n).toString();
}

function WorkspacePanel({ office, onClose, onOpenFull }) {
  const [tab, setTab] = wuS('log');
  const { agents, flow, artifacts, stats } = office;
  const tabs = [['log', '工作日志'], ['art', '产出物'], ['preview', '预览']];
  return (
    <aside className="wspace">
      <div className="ws-head">
        <button className="ws-collapse" onClick={onClose} aria-label="收起">{iconCollapse()}</button>
        <div className="ws-tabs">
          {tabs.map(([k, label]) => (
            <button key={k} className={`ws-tab ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>{label}</button>
          ))}
        </div>
      </div>

      <MiniOffice agents={agents} stats={stats} onOpenFull={onOpenFull} />

      <div className="ws-body">
        {tab === 'log' && <WorkLog flow={flow} />}
        {tab === 'art' && <Artifacts artifacts={artifacts} />}
        {tab === 'preview' && <Preview artifacts={artifacts} />}
      </div>
    </aside>
  );
}

// ---- Compact office status widget ----
function MiniOffice({ agents, stats, onOpenFull }) {
  const front = agents.slice(0, 3); // marvis, browser, file
  const busy = (a) => a.state === 'working' || a.state === 'meeting';
  const workingN = agents.filter(busy).length;
  const statusText = workingN > 0 ? `${workingN} 只工作中…` : '空闲中';
  const collab = agents.filter((a) => a.state === 'meeting').length >= 2;
  return (
    <div className="mini-office">
      <div className="mo-stage">
        {front.map((a, i) => (
          <div className="mo-desk" key={a.id} style={{ left: 12 + i * 116 }}>
            <div className="mo-name">{busy(a) ? a.name : ''}</div>
            <div className={`mo-monitor ${busy(a) ? 'on' : ''}`} style={busy(a) ? { '--c': a.color } : {}} />
            <div className="mo-surface" />
            {busy(a) && (
              <div className="mo-horse">
                {i === 1 && collab && <span className="mo-bubble">到你了</span>}
                <Horse color={a.color} state="working" facing={1} size={50} />
              </div>
            )}
            <div className="mo-chair" />
          </div>
        ))}
      </div>
      <div className="mo-status">
        <button className="mo-stat" onClick={onOpenFull}>
          <div className="mo-stat-v">{statusText}</div>
          <div className="mo-stat-l">查看全部 <span className="mo-arr">›</span></div>
        </button>
        <button className="mo-stat" onClick={onOpenFull}>
          <div className="mo-stat-v">{fmtK(stats.tokens)} <span className="mo-bean">●</span></div>
          <div className="mo-stat-l">会话消耗Token <span className="mo-arr">›</span></div>
        </button>
      </div>
    </div>
  );
}

// ---- Live workflow plan (the work log) ----
function WorkLog({ flow }) {
  const scRef = wuR(null);
  const defOf = (id) => AGENT_DEFS.find((a) => a.id === id);
  wuE(() => { if (scRef.current) scRef.current.scrollTop = scRef.current.scrollHeight; }, [flow.length]);

  // group consecutive items by agent
  const groups = [];
  flow.forEach((item) => {
    const last = groups[groups.length - 1];
    if (last && last.agentId === item.agentId) last.items.push(item);
    else groups.push({ agentId: item.agentId, items: [item] });
  });

  return (
    <div className="worklog" ref={scRef}>
      {groups.map((g, gi) => {
        const a = defOf(g.agentId);
        return (
          <div className="wl-group" key={gi}>
            <div className="wl-head">
              <AgentAvatar color={a.color} size={30} />
              <span className="wl-name">{a.name}</span>
            </div>
            <div className="wl-body">
              {g.items.map((it) => it.type === 'say' ? (
                <p className="wl-say" key={it.id}>{it.text}</p>
              ) : (
                <div className={`tool-chip ${it.status}`} key={it.id}>
                  {iconHex()}
                  <span className="tc-name">{it.tool}</span>
                  {it.status === 'running'
                    ? <span className="tc-st"><span className="spinner" />进行中</span>
                    : <span className="tc-st done">{iconCheck()}已完成</span>}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---- Artifacts list ----
const KIND_META = {
  sheet: { ic: '▦', tint: '#1f8a5b', label: '表格' },
  image: { ic: '◑', tint: '#b3541e', label: '图片' },
  data: { ic: '⟨⟩', tint: '#2a6fdb', label: '数据' },
  code: { ic: '‹/›', tint: '#7c3aed', label: '代码' },
  doc: { ic: '▤', tint: '#c2410c', label: '文档' },
};
function Artifacts({ artifacts }) {
  const defOf = (id) => AGENT_DEFS.find((a) => a.id === id);
  if (!artifacts.length) return <div className="ws-empty">还没有产出物</div>;
  return (
    <div className="artifacts">
      {artifacts.map((f) => {
        const m = KIND_META[f.kind] || KIND_META.doc;
        const a = defOf(f.agentId);
        return (
          <div className="art-card" key={f.id}>
            <div className="art-ic" style={{ background: `color-mix(in srgb, ${m.tint} 14%, #fff)`, color: m.tint }}>{m.ic}</div>
            <div className="art-meta">
              <div className="art-name">{f.name}</div>
              <div className="art-sub">{a ? a.name : ''} · {f.t}</div>
            </div>
            <button className="art-dl" aria-label="下载">{iconDownload()}</button>
          </div>
        );
      })}
    </div>
  );
}

// ---- Preview (shows latest artifact) ----
function Preview({ artifacts }) {
  const f = artifacts[0];
  if (!f) return <div className="ws-empty">暂无可预览的产出物</div>;
  return (
    <div className="preview">
      <div className="pv-bar"><span className="pv-name">{f.name}</span><span className="pv-time">{f.t}</span></div>
      <div className="pv-stage">
        {f.kind === 'sheet' ? (
          <div className="pv-sheet">
            <div className="pv-row pv-hd"><span>产品</span><span>月度单价</span><span>席位</span><span>AI</span></div>
            {[['Notion', '$10', '不限', '溢价'], ['飞书', '$6', '≤50', '内置'], ['Trello', '$5', '不限', '插件']].map((r, i) => (
              <div className="pv-row" key={i}>{r.map((c, j) => <span key={j}>{c}</span>)}</div>
            ))}
          </div>
        ) : (
          <div className="pv-ph"><span>{f.name}</span><span className="pv-ph-t">预览占位 · 替换为真实产出物</span></div>
        )}
      </div>
    </div>
  );
}

// --- icons ---
function iconCollapse() { return (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /><path d="m14 9 3 3-3 3" /></svg>); }
function iconHex() { return (<svg className="tc-hex" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 3l7 4v8l-7 4-7-4V7z" /><circle cx="12" cy="11" r="2.4" /></svg>); }
function iconCheck() { return (<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m5 12 4 4L19 7" /></svg>); }
function iconDownload() { return (<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14" /></svg>); }

Object.assign(window, { WorkspacePanel, MiniOffice, fmtK });
