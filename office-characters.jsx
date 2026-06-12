// ===== Visual components: 2D horse character + furniture/props. Babel/JSX. =====
const { useState: _useState } = window.React;

// ---------- Horse ----------
// Side-profile stylized horse facing right. Flip via scaleX(-1).
function Horse({ color = '#ef4444', state = 'idle', facing = 1, size = 74, selected = false }) {
  const walking = state === 'walking';
  const working = state === 'working';
  const active = state === 'treadmill';
  const cls = ['horse', walking && 'walking', (working || active) && 'busy'].filter(Boolean).join(' ');
  return (
    <svg
      className={cls}
      width={size} height={size * (110 / 130)}
      viewBox="0 0 130 110"
      style={{ overflow: 'visible' }}
    >
      <g style={{ transformBox: 'view-box', transformOrigin: '65px 55px', transform: `scaleX(${facing})` }}>
      {/* tail */}
      <path d="M30 46 q-17 3 -20 27 q9 -7 13 -9 q-3 11 1 18 q9 -15 10 -30 z" fill="#161616" />
      {/* back legs */}
      <g className="leg leg-b" style={{ transformBox: 'fill-box', transformOrigin: 'top center' }}>
        <rect x="44" y="64" width="9" height="30" rx="4" fill="#1c1c1c" />
      </g>
      <g className="leg leg-a" style={{ transformBox: 'fill-box', transformOrigin: 'top center' }}>
        <rect x="58" y="64" width="9" height="30" rx="4" fill="#222" />
      </g>
      {/* body */}
      <ellipse cx="66" cy="52" rx="39" ry="22" fill="#1a1a1a" />
      {/* saddle / band */}
      <path d="M50 34 q16 -7 33 0 l-3 22 q-13 5 -27 0 z" fill={color} opacity="0.95" />
      {/* front legs */}
      <g className="leg leg-a" style={{ transformBox: 'fill-box', transformOrigin: 'top center' }}>
        <rect x="82" y="64" width="9" height="30" rx="4" fill="#222" />
      </g>
      <g className="leg leg-b" style={{ transformBox: 'fill-box', transformOrigin: 'top center' }}>
        <rect x="95" y="64" width="9" height="30" rx="4" fill="#1c1c1c" />
      </g>
      {/* neck */}
      <path d="M92 44 L100 18 L114 18 L110 50 Z" fill="#191919" />
      {/* mane */}
      <path d="M90 42 L99 14 L105 14 L98 46 Z" fill="#000" opacity="0.55" />
      {/* head */}
      <path d="M99 22 L104 7 L126 13 L123 31 L107 34 Z" fill="#1a1a1a" />
      {/* muzzle */}
      <rect x="118" y="22" width="10" height="9" rx="3" fill="#111" />
      {/* ears */}
      <path d="M103 10 L106 -2 L110 11 Z" fill="#1a1a1a" />
      <path d="M110 11 L115 1 L118 13 Z" fill="#191919" />
      {/* eye */}
      <circle cx="114" cy="19" r="2.6" fill="#fff" />
      <circle cx="114.7" cy="19.3" r="1.3" fill="#111" />
      {selected && (
        <ellipse cx="66" cy="99" rx="42" ry="8" fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="5 5" />
      )}
      </g>
    </svg>
  );
}

// ---------- Desk ----------
function Desk({ desk, screen, active, owner }) {
  const glow = active;
  return (
    <div className="desk" style={{ left: desk.cx, top: desk.cy }}>
      {/* desktop surface */}
      <div className="desk-surface" />
      {/* monitor */}
      <div className={`monitor ${glow ? 'on' : ''}`} style={glow && owner ? { '--scr': owner.color } : {}}>
        <div className="monitor-screen" style={{
          background: screen === 'blue'
            ? 'linear-gradient(160deg,#4d9bff,#2f7aef)'
            : (glow ? `linear-gradient(160deg,${owner ? owner.color : '#3b82f6'},#111)` : '#1c1c1f'),
        }}>
          {glow && <div className="scr-lines" />}
        </div>
        <div className="monitor-stand" />
      </div>
      {/* chair */}
      <div className="chair" />
    </div>
  );
}

// ---------- Props ----------
function Prop({ p }) {
  return (
    <div className={`prop prop-${p.type}`} style={{ left: p.x, top: p.y, width: p.w, height: p.h }}>
      {p.type === 'coffee' && (
        <svg viewBox="0 0 150 110" width={p.w} height={p.h}>
          <rect x="6" y="60" width="138" height="44" rx="6" fill="#ececef" />
          <rect x="6" y="56" width="138" height="8" rx="3" fill="#dadade" />
          <rect x="92" y="14" width="50" height="46" rx="6" fill="#e6e6ea" />
          <rect x="100" y="24" width="34" height="22" rx="3" fill="#bfc0c6" />
          {[18, 40, 62].map((x, i) => (
            <g key={i}>
              <path d={`M${x} 44 h18 l-3 14 h-12 z`} fill={['#c08a5a', '#a9714a', '#caa06e'][i]} />
            </g>
          ))}
          <ellipse cx="75" cy="106" rx="70" ry="6" fill="#000" opacity="0.05" />
        </svg>
      )}
      {p.type === 'treadmill' && (
        <svg viewBox="0 0 120 110" width={p.w} height={p.h}>
          <rect x="10" y="70" width="100" height="26" rx="8" fill="#d7d8dc" />
          <rect x="16" y="74" width="88" height="18" rx="6" fill="#3b3c42" />
          <rect x="84" y="20" width="8" height="54" rx="4" fill="#c8c9cf" />
          <rect x="60" y="16" width="36" height="8" rx="4" fill="#c8c9cf" />
          <ellipse cx="60" cy="100" rx="56" ry="6" fill="#000" opacity="0.05" />
        </svg>
      )}
      {p.type === 'toilet' && (
        <svg viewBox="0 0 100 100" width={p.w} height={p.h}>
          <rect x="34" y="14" width="34" height="34" rx="5" fill="#e9e9ed" />
          <ellipse cx="50" cy="66" rx="30" ry="22" fill="#f0f0f3" />
          <ellipse cx="50" cy="64" rx="20" ry="13" fill="#cfd0d6" />
          <ellipse cx="50" cy="92" rx="34" ry="6" fill="#000" opacity="0.05" />
        </svg>
      )}
      {p.type === 'water' && (
        <svg viewBox="0 0 60 90" width={p.w} height={p.h}>
          <rect x="16" y="6" width="28" height="34" rx="5" fill="#bfe0ff" opacity="0.85" />
          <rect x="14" y="38" width="32" height="46" rx="6" fill="#e8e9ed" />
          <rect x="22" y="52" width="16" height="6" rx="3" fill="#9fb6c6" />
          <ellipse cx="30" cy="86" rx="24" ry="5" fill="#000" opacity="0.05" />
        </svg>
      )}
      {p.type === 'plant' && (
        <svg viewBox="0 0 60 60" width={p.w} height={p.h}>
          <path d="M30 34 C18 30 16 12 26 8 C30 18 30 26 30 34" fill="#9bbf8a" />
          <path d="M30 34 C42 30 44 12 34 8 C30 18 30 26 30 34" fill="#86b075" />
          <path d="M22 40 h16 l-3 14 h-10 z" fill="#d8c4a8" />
          <ellipse cx="30" cy="56" rx="16" ry="4" fill="#000" opacity="0.05" />
        </svg>
      )}
    </div>
  );
}

function MeetingTable({ m }) {
  return (
    <div className="meeting-table" style={{ left: m.x, top: m.y, width: m.w, height: m.h }}>
      <div className="mt-top" />
      <span className="mt-label">会议桌</span>
    </div>
  );
}

// ---------- Avatars ----------
// Small horse-head avatar in a tinted circle (matches office agents).
function AgentAvatar({ color = '#ef4444', size = 34 }) {
  return (
    <span className="agent-av" style={{ width: size, height: size, background: `color-mix(in srgb, ${color} 16%, #fff)` }}>
      <svg viewBox="0 0 40 40" width={size * 0.78} height={size * 0.78}>
        {/* horse head facing right */}
        <path d="M12 30 L15 12 L21 9 L24 13 L23 30 Z" fill="#1a1a1a" />
        <path d="M21 9 L24 4 L31 9 L30 17 L24 19 L20 16 Z" fill="#1a1a1a" />
        <rect x="27" y="11" width="6" height="6" rx="2" fill="#111" />
        <path d="M22 6 L24 -1 L27 7 Z" fill="#1a1a1a" />
        <circle cx="27" cy="10" r="1.7" fill="#fff" />
        <rect x="14" y="20" width="11" height="6" rx="2" fill={color} />
      </svg>
    </span>
  );
}

// Crab mascot avatar (product's single-agents like 小天).
function ClawAvatar({ size = 38, hue = 0 }) {
  return (
    <span className="claw-av" style={{ width: size, height: size }}>
      <svg viewBox="0 0 44 44" width={size} height={size}>
        <defs>
          <radialGradient id={`cg${hue}`} cx="38%" cy="30%">
            <stop offset="0%" stopColor={`hsl(${18 + hue} 95% 70%)`} />
            <stop offset="100%" stopColor={`hsl(${8 + hue} 85% 52%)`} />
          </radialGradient>
        </defs>
        <ellipse cx="22" cy="26" rx="13" ry="10" fill={`url(#cg${hue})`} />
        <path d="M9 22 q-5 -2 -6 -7 q3 2 5 2 q-1 -3 1 -5 q2 4 3 7" fill={`url(#cg${hue})`} />
        <path d="M35 22 q5 -2 6 -7 q-3 2 -5 2 q1 -3 -1 -5 q-2 4 -3 7" fill={`url(#cg${hue})`} />
        <circle cx="17" cy="23" r="2.4" fill="#fff" /><circle cx="17.6" cy="23.4" r="1.2" fill="#222" />
        <circle cx="27" cy="23" r="2.4" fill="#fff" /><circle cx="27.6" cy="23.4" r="1.2" fill="#222" />
        <path d="M16 30 q6 4 12 0" stroke="#7a2a14" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}

Object.assign(window, { Horse, Desk, Prop, MeetingTable, AgentAvatar, ClawAvatar });
