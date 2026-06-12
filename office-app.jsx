// ===== 智能体办公室 — 嵌入天禧Claw版本 =====
// 去掉 ClawSidebar / MainHeader / SingleChatView，只保留办公室场景
(function () {
  const { useState: uS, useEffect: uE } = window.React;

  function OfficeApp() {
    const office = useOffice();
    const [selected, setSelected] = uS(null);
    const { stats, agents, log } = office;

    uE(() => {
      const el = document.getElementById('office-root');
      if (!el) return;
      const setH = () => { el.style.height = el.parentElement.offsetHeight + 'px'; };
      setH();
      window.addEventListener('resize', setH);
      return () => window.removeEventListener('resize', setH);
    }, []);

    const selAgent = agents.find((a) => a.id === selected) || null;
    const send = (t) => { if (t) office.dispatchTask(t); };

    const QUICK = ['分析今日板块异动', '生成个股诊断报告', '宏观政策面解读', '基金组合优化建议', '扫描市场热点概念'];

    return (
      <div className="oa-shell">
        {/* 左：办公室场景 + 派发台 */}
        <div className="oa-main">
          <div className="oa-scene-wrap">
            <OfficeScene office={office} selected={selected} setSelected={setSelected} />
          </div>
          <div className="oa-console">
            <div className="oa-quick">
              {QUICK.map((q) => (
                <button key={q} className="oa-chip" onClick={() => send(q)}>{q}</button>
              ))}
              <button className="oa-chip oa-chip-team" onClick={() => office.dispatchTeam('深度研判本周市场机会')}>
                <span className="oa-dot-team" />团队协作
              </button>
            </div>
            <div className="oa-input-row">
              <OAInput onSend={send} />
            </div>
          </div>
          {selAgent && <OADetailCard a={selAgent} onClose={() => setSelected(null)} office={office} />}
        </div>

        {/* 右：统计面板 */}
        <aside className="oa-right">
          <div className="oa-metrics">
            <div className="oa-metric">
              <div className="oa-metric-label">今日消耗 Token</div>
              <div className="oa-metric-val">{fmtTokens(stats.tokens)}<span className="oa-metric-cap">/1000万</span></div>
              <div className="oa-bar"><div className="oa-bar-fill" style={{ width: Math.min(100,(stats.tokens/10000000)*100)+'%' }} /></div>
            </div>
            <div className="oa-metric">
              <div className="oa-metric-label">本地模型节省</div>
              <div className="oa-metric-val">{fmtTokens(stats.saved)}</div>
            </div>
          </div>

          <div className="oa-section-head">协作明细</div>
          <div className="oa-stat-row">
            <div className="oa-stat"><div className="oa-stat-n" style={{color:'#f59e0b'}}>{stats.active}</div><div className="oa-stat-l">进行中</div></div>
            <div className="oa-stat"><div className="oa-stat-n" style={{color:'#22c55e'}}>{stats.done}</div><div className="oa-stat-l">已完成</div></div>
            <div className="oa-stat"><div className="oa-stat-n">{stats.total}</div><div className="oa-stat-l">总计</div></div>
          </div>

          <div className="oa-roster">
            {agents.map((a) => (
              <div className="oa-roster-row" key={a.id} onClick={() => setSelected(a.id)}>
                <AgentAvatar color={a.color} size={24} />
                <span className="oa-roster-name">{a.name}</span>
                <span className={`oa-roster-state s-${a.state}`}>{STATE_LABEL[a.state] || a.state}</span>
              </div>
            ))}
          </div>

          <div className="oa-section-head" style={{marginTop:20}}>实时动态</div>
          <div className="oa-log">
            {log.length === 0 && <div className="oa-log-empty">派发一个任务，看他们行动起来</div>}
            {log.map((l) => (
              <div className="oa-log-item" key={l.id}>
                <span className="oa-log-dot" style={{background: l.color||'#555'}} />
                <span className="oa-log-text">{l.text}</span>
                <span className="oa-log-time">{l.t}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    );
  }

  function OAInput({ onSend }) {
    const [val, setVal] = uS('');
    const send = () => { const t = val.trim(); if (!t) return; onSend(t); setVal(''); };
    return (
      <div className="oa-input">
        <input
          value={val}
          placeholder="给团队派个活，AI 会自动分配给合适的成员…"
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <button className="oa-send" onClick={send}>派发</button>
      </div>
    );
  }

  function OADetailCard({ a, onClose, office }) {
    const prog = a.task ? Math.round(a.task.progress * 100) : null;
    return (
      <div className="oa-detail" style={{'--c': a.color}}>
        <button className="oa-detail-close" onClick={onClose}>✕</button>
        <div className="oa-detail-head">
          <AgentAvatar color={a.color} size={36} />
          <div>
            <div className="oa-detail-name">{a.name}</div>
            <div className="oa-detail-role">{a.role}</div>
          </div>
        </div>
        <div className="oa-detail-state">当前：<b>{STATE_LABEL[a.state] || a.state}</b></div>
        {a.task && (
          <div className="oa-detail-task">
            <div className="oa-detail-task-title">{a.task.title}</div>
            <div className="oa-detail-bar"><div className="oa-detail-bar-fill" style={{width: prog+'%'}} /></div>
            <div className="oa-detail-pct">{prog}%</div>
          </div>
        )}
        {!a.task && a.state !== 'meeting' && (
          <button className="oa-assign-btn" onClick={() => { office.dispatchTask('请 '+a.name+' 处理一个任务', a.id); onClose(); }}>
            指派任务给 {a.name}
          </button>
        )}
      </div>
    );
  }

  window.OfficeApp = OfficeApp;
})();
