// ===== Office scene: the floor, agents, bubbles, selection, drag =====
const { useState, useRef, useEffect } = window.React;

function fmtTokens(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + '万';
  return Math.round(n).toLocaleString();
}

const STATE_LABEL = {
  idle: '空闲', walking: '走动中', working: '工作中', meeting: '开会',
  coffee: '喝咖啡', treadmill: '跑步机', toilet: '离开', water: '接水',
};

function OfficeScene({ office, selected, setSelected }) {
  const stageRef = useRef(null);
  const [scale, setScale] = useState(1);
  const { agents } = office;

  // fit the fixed-size floor into whatever space we get
  useEffect(() => {
    const fit = () => {
      const host = stageRef.current?.parentElement;
      if (!host) return;
      const s = Math.min(host.clientWidth / WORLD.W, host.clientHeight / WORLD.H);
      setScale(s);
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (stageRef.current?.parentElement) ro.observe(stageRef.current.parentElement);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, []);

  const ownerOf = (deskId) => agents.find((a) => a.deskId === deskId);

  return (
    <div className="stage-host">
      <div
        ref={stageRef}
        className="stage"
        style={{ width: WORLD.W, height: WORLD.H, transform: `scale(${scale})` }}
        onClick={(e) => { if (e.target.classList.contains('stage') || e.target.classList.contains('floor')) setSelected(null); }}
      >
        <div className="floor" />

        {/* props (behind desks) */}
        {PROPS.map((p) => <Prop key={p.id} p={p} />)}
        <MeetingTable m={MEETING} />

        {/* desks */}
        {DESKS.map((d) => {
          const owner = ownerOf(d.id);
          const active = owner && owner.state === 'working';
          return (
            <Desk key={d.id} desk={d} owner={owner}
              screen={owner ? owner.screen : 'empty'}
              active={active} />
          );
        })}

        {/* desk nameplates */}
        {agents.map((a) => {
          const d = DESKS.find((x) => x.id === a.deskId);
          return (
            <div key={'np' + a.id} className="nameplate" style={{ left: d.cx, top: d.cy - 70 }}>
              {a.name}
            </div>
          );
        })}

        {/* agents */}
        {agents.map((a) => (
          <AgentSprite key={a.id} a={a}
            selected={selected === a.id}
            onSelect={() => setSelected(a.id === selected ? null : a.id)} />
        ))}
      </div>
    </div>
  );
}

function AgentSprite({ a, selected, onSelect }) {
  const [hover, setHover] = useState(false);
  const sitting = a.state === 'working';
  return (
    <div
      className="agent"
      style={{ left: a.x, top: a.y, zIndex: Math.round(a.y) + (selected ? 500 : 0) }}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="agent-shadow" />
      <div className={`agent-body ${sitting ? 'sitting' : ''}`}>
        <Horse color={a.color} state={a.state} facing={a.facing} selected={selected} />
      </div>

      {a.bubble && (
        <div className="bubble" style={{ borderColor: a.color }}>
          {a.bubble}
          <span className="bubble-tail" />
        </div>
      )}

      {hover && !a.bubble && (
        <div className="tip">
          <b>{a.name}</b>
          <span className="tip-dot" style={{ background: a.color }} />
          {STATE_LABEL[a.state] || a.state}
          {a.task && <span className="tip-sub">{a.task.title}</span>}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { OfficeScene, fmtTokens, STATE_LABEL });
