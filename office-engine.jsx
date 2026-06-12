// ===== Office simulation engine: world layout, A* pathfinding, agent state machine =====
// Pure logic + a React hook. No JSX. Exposed on window.

const WORLD = {
  W: 1180,
  H: 850,
  cell: 40,
};

// --- Desk grid (cx,cy = center of desk surface) ---
const DESKS = [
  { id: 'd0', cx: 330, cy: 205 },
  { id: 'd1', cx: 590, cy: 205 }, // Marvis (leader)
  { id: 'd2', cx: 850, cy: 205 },
  { id: 'd3', cx: 330, cy: 415 },
  { id: 'd4', cx: 590, cy: 415 },
  { id: 'd5', cx: 850, cy: 415 },
  { id: 'd6', cx: 330, cy: 620 },
  { id: 'd7', cx: 590, cy: 620 },
  { id: 'd8', cx: 850, cy: 620 },
];

// --- Agent roster: a "one-person company" team. Each has a home desk + skills. ---
const AGENT_DEFS = [
  { id: 'marvis',  name: '小天', role: '创始人 CEO · 总调度', color: '#ef4444', screen: 'blue', deskId: 'd1', lead: true,
    title: '创始人', dept: 'CEO',
    skills: ['task-planning', 'agent-dispatch', 'agent-creator', 'agent-invoke', 'decision-making'] },
  { id: 'code',    name: '阿码', role: 'CTO · 技术工程', color: '#f97316', screen: 'dark', deskId: 'd3',
    title: 'CTO', dept: '技术',
    skills: ['code-runner', 'shell-executor', 'browser-automation', 'git-ops', 'device-ops'] },
  { id: 'data',    name: '薇薇', role: 'CMO · 市场增长', color: '#ec4899', screen: 'dark', deskId: 'd4',
    title: 'CMO', dept: '市场',
    skills: ['data-analysis', 'canvas-design', 'market-research', 'chart-builder'] },
  { id: 'browser', name: '大鹏', role: '公关总监 · 调研传播', color: '#14b8a6', screen: 'dark', deskId: 'd5',
    title: '公关', dept: '公关',
    skills: ['web-fetch', 'content-extract', 'social-publish', 'feishu-doc', 'clawhub'] },
  { id: 'file',    name: '小琪', role: '项目经理 · 文档协作', color: '#8b5cf6', screen: 'dark', deskId: 'd7',
    title: 'PM', dept: '项目',
    skills: ['docx', 'feishu-doc', 'cron-job', 'task-tracker', 'export-xlsx'] },
];

// --- Props (interactive zones the agents wander to) ---
const PROPS = [
  { id: 'coffee',   type: 'coffee',   x: 150, y: 145, w: 150, h: 110, spot: { x: 250, y: 208 }, label: '喝咖啡' },
  { id: 'plant1',   type: 'plant',    x: 150, y: 300, w: 60,  h: 60,  spot: null },
  { id: 'treadmill',type: 'treadmill',x: 150, y: 415, w: 120, h: 110, spot: { x: 250, y: 450 }, label: '跑步机运动' },
  { id: 'plant2',   type: 'plant',    x: 985, y: 165, w: 60,  h: 60,  spot: null },
  { id: 'toilet',   type: 'toilet',   x: 150, y: 605, w: 100, h: 100, spot: { x: 250, y: 640 }, label: '去趟洗手间' },
  { id: 'water',    type: 'water',    x: 1000, y: 450, w: 60, h: 90,  spot: { x: 980, y: 520 }, label: '接水' },
];

// --- Meeting table (collaboration gather point) ---
const MEETING = {
  x: 590, y: 770, w: 150, h: 58,
  seats: [
    { x: 500, y: 764 }, { x: 590, y: 802 }, { x: 680, y: 764 },
    { x: 545, y: 730 }, { x: 635, y: 730 },
  ],
};

// --- Free-roam waypoints (aisle intersections) for idle wandering ---
const WANDER = [
  { x: 460, y: 120 }, { x: 720, y: 120 }, { x: 250, y: 310 },
  { x: 460, y: 310 }, { x: 720, y: 310 }, { x: 980, y: 310 },
  { x: 460, y: 520 }, { x: 720, y: 520 }, { x: 980, y: 640 },
  { x: 460, y: 710 }, { x: 720, y: 710 }, { x: 250, y: 520 },
];

// ---------- Obstacle grid + A* ----------
function buildGrid() {
  const { W, H, cell } = WORLD;
  const cols = Math.ceil(W / cell);
  const rows = Math.ceil(H / cell);
  const rects = [];
  const inflate = 4;
  DESKS.forEach((d) => rects.push({ x: d.cx - 80, y: d.cy - 48, w: 160, h: 82 }));
  PROPS.forEach((p) => rects.push({ x: p.x - p.w / 2, y: p.y - p.h / 2, w: p.w, h: p.h }));
  rects.push({ x: MEETING.x - MEETING.w / 2, y: MEETING.y - MEETING.h / 2, w: MEETING.w, h: MEETING.h });
  const blocked = [];
  for (let r = 0; r < rows; r++) {
    blocked[r] = [];
    for (let c = 0; c < cols; c++) {
      const px = c * cell + cell / 2;
      const py = r * cell + cell / 2;
      let hit = false;
      for (const re of rects) {
        if (px > re.x - inflate && px < re.x + re.w + inflate &&
            py > re.y - inflate && py < re.y + re.h + inflate) { hit = true; break; }
      }
      // border padding
      if (px < 20 || px > W - 20 || py < 20 || py > H - 20) hit = true;
      blocked[r][c] = hit;
    }
  }
  return { cols, rows, blocked };
}

const GRID = buildGrid();

function cellOf(p) {
  return { c: Math.max(0, Math.min(GRID.cols - 1, Math.floor(p.x / WORLD.cell))),
           r: Math.max(0, Math.min(GRID.rows - 1, Math.floor(p.y / WORLD.cell))) };
}
function isFree(c, r) {
  return c >= 0 && r >= 0 && c < GRID.cols && r < GRID.rows && !GRID.blocked[r][c];
}
function nearestFree(c, r) {
  if (isFree(c, r)) return { c, r };
  for (let rad = 1; rad < 12; rad++) {
    for (let dc = -rad; dc <= rad; dc++) {
      for (let dr = -rad; dr <= rad; dr++) {
        if (Math.abs(dc) !== rad && Math.abs(dr) !== rad) continue;
        if (isFree(c + dc, r + dr)) return { c: c + dc, r: r + dr };
      }
    }
  }
  return { c, r };
}

function aStar(start, goal) {
  const s = nearestFree(start.c, start.r);
  const g = nearestFree(goal.c, goal.r);
  const key = (c, r) => r * GRID.cols + c;
  const open = new Map();
  const came = new Map();
  const gScore = new Map();
  const h = (c, r) => Math.abs(c - g.c) + Math.abs(r - g.r);
  const sk = key(s.c, s.r);
  open.set(sk, { c: s.c, r: s.r, f: h(s.c, s.r) });
  gScore.set(sk, 0);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let guard = 0;
  while (open.size && guard++ < 6000) {
    let curKey = null, cur = null, best = Infinity;
    for (const [k, v] of open) { if (v.f < best) { best = v.f; curKey = k; cur = v; } }
    if (cur.c === g.c && cur.r === g.r) {
      const path = [];
      let k = curKey;
      while (k !== undefined) {
        const c = k % GRID.cols, r = Math.floor(k / GRID.cols);
        path.unshift({ x: c * WORLD.cell + WORLD.cell / 2, y: r * WORLD.cell + WORLD.cell / 2 });
        k = came.get(k);
      }
      return path;
    }
    open.delete(curKey);
    for (const [dc, dr] of dirs) {
      const nc = cur.c + dc, nr = cur.r + dr;
      if (!isFree(nc, nr)) continue;
      const nk = key(nc, nr);
      const tentative = gScore.get(curKey) + 1;
      if (tentative < (gScore.get(nk) ?? Infinity)) {
        came.set(nk, curKey);
        gScore.set(nk, tentative);
        open.set(nk, { c: nc, r: nr, f: tentative + h(nc, nr) });
      }
    }
  }
  return [{ x: goal.c * WORLD.cell, y: goal.r * WORLD.cell }];
}

function route(from, to) {
  const path = aStar(cellOf(from), cellOf(to));
  if (path.length) path.push({ x: to.x, y: to.y }); // exact final approach
  // drop the very first node (current cell center) to avoid backtrack jitter
  if (path.length > 2) path.shift();
  return path;
}

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------- Workflow scripts (drive the live "plan" in the workspace panel) ----------
let _uid = 1;
const uid = () => _uid++;

const FLOW_SCRIPTS = {
  marvis: () => [
    { type: 'say', text: '我来拆解这个任务,并分派给最合适的智能体处理。' },
    { type: 'tool', tool: 'dispatch task' },
    { type: 'say', text: '已分派,我会持续跟进各子任务的进展。' },
  ],
  browser: () => [
    { type: 'say', text: '我来打开目标页面并抓取所需内容。' },
    { type: 'tool', tool: 'web fetch' },
    { type: 'say', text: '页面已加载,正在提取关键信息。' },
    { type: 'tool', tool: 'extract content' },
    { type: 'say', text: '信息提取完成,已结构化整理。' },
  ],
  file: () => [
    { type: 'say', text: '先读取并梳理这批文件的结构。' },
    { type: 'tool', tool: 'file read' },
    { type: 'say', text: '按维度归类后导出为表格。' },
    { type: 'tool', tool: 'export xlsx' },
    { type: 'say', text: '表格已生成并归档到文档库。' },
  ],
  code: () => [
    { type: 'say', text: '先定位涉及的代码与运行环境。' },
    { type: 'tool', tool: 'shell executor' },
    { type: 'say', text: '复现问题并进行修复。' },
    { type: 'tool', tool: 'code edit' },
    { type: 'say', text: '已修复并通过自测。' },
  ],
  data: () => [
    { type: 'say', text: '拉取相关数据,准备进行分析。' },
    { type: 'tool', tool: 'data query' },
    { type: 'say', text: '构建对比维度并生成图表。' },
    { type: 'tool', tool: 'build chart' },
    { type: 'say', text: '分析完成,关键结论已产出。' },
  ],
};

const TOOL_ARTIFACT = {
  'export xlsx': { name: '竞品定价对比.xlsx', kind: 'sheet' },
  'build chart': { name: '对比分析图表.png', kind: 'image' },
  'extract content': { name: '抓取结果.json', kind: 'data' },
  'code edit': { name: '修复补丁.diff', kind: 'code' },
  'file read': { name: '原始资料.pdf', kind: 'doc' },
};

// ---------- The simulation hook ----------
function useOffice() {
  const React = window.React;
  const seatOf = (deskId) => {
    const d = DESKS.find((x) => x.id === deskId);
    return { x: d.cx, y: d.cy + 78 };
  };

  const agentsRef = React.useRef(
    AGENT_DEFS.map((a) => {
      const seat = seatOf(a.deskId);
      return {
        ...a, seat, x: seat.x, y: seat.y, facing: 1,
        state: 'idle', path: [], arriveState: 'idle',
        task: null, until: 0, nextDecide: rand(1, 4), bubble: null, bubbleUntil: 0,
      };
    })
  );
  const logRef = React.useRef([]);
  const statsRef = React.useRef({ active: 0, done: 0, total: 0, energy: 24600 });
  const ENERGY_CAP = 100000;
  const flowRef = React.useRef([
    { id: uid(), agentId: 'marvis', type: 'say', text: '我来拆解「竞品定价调研」并分派给团队。', status: 'info' },
    { id: uid(), agentId: 'marvis', type: 'tool', tool: 'dispatch task', status: 'done' },
    { id: uid(), agentId: 'browser', type: 'say', text: '抓取 Notion / 飞书 / Trello 三家定价页。', status: 'info' },
    { id: uid(), agentId: 'browser', type: 'tool', tool: 'web fetch', status: 'done' },
    { id: uid(), agentId: 'browser', type: 'tool', tool: 'extract content', status: 'done' },
    { id: uid(), agentId: 'data', type: 'say', text: '建立对比维度并分析单价与功能差异。', status: 'info' },
    { id: uid(), agentId: 'data', type: 'tool', tool: 'data query', status: 'done' },
    { id: uid(), agentId: 'file', type: 'say', text: '把结果整理成表格并导出。', status: 'info' },
    { id: uid(), agentId: 'file', type: 'tool', tool: 'export xlsx', status: 'done' },
  ]);
  const artifactsRef = React.useRef([
    { id: uid(), agentId: 'file', name: '竞品定价对比.xlsx', kind: 'sheet', t: nowClock() },
    { id: uid(), agentId: 'browser', name: '抓取结果.json', kind: 'data', t: nowClock() },
  ]);
  const [, force] = React.useReducer((x) => x + 1, 0);

  const log = (text, color) => {
    logRef.current.unshift({ id: Date.now() + Math.random(), text, color, t: nowClock() });
    if (logRef.current.length > 40) logRef.current.pop();
  };

  const pushFlow = (e) => { flowRef.current.push(e); if (flowRef.current.length > 80) flowRef.current.shift(); };
  const completeRunning = (agentId) => {
    for (let i = flowRef.current.length - 1; i >= 0; i--) {
      const f = flowRef.current[i];
      if (f.agentId === agentId && f.type === 'tool' && f.status === 'running') {
        f.status = 'done';
        const art = TOOL_ARTIFACT[f.tool];
        if (art) {
          artifactsRef.current.unshift({ id: uid(), agentId, name: art.name, kind: art.kind, t: nowClock() });
          if (artifactsRef.current.length > 14) artifactsRef.current.pop();
        }
        break;
      }
    }
  };

  const setBubble = (a, text, dur = 3) => {
    a.bubble = text;
    a.bubbleUntil = performance.now() / 1000 + dur;
  };

  const goWork = (a, taskTitle) => {
    a.task = { title: taskTitle, progress: 0, duration: rand(9, 17) };
    a.path = route(a, a.seat);
    a.state = 'walking';
    a.arriveState = 'working';
    a.flowScript = (FLOW_SCRIPTS[a.id] || FLOW_SCRIPTS.browser)();
    a.flowCursor = 0;
    a.flowNext = performance.now() / 1000 + 1.4;
    statsRef.current.active++;
    statsRef.current.total++;
    setBubble(a, '收到任务', 2.5);
    log(`${a.name} 接到任务「${taskTitle}」,正赶回工位`, a.color);
  };

  // ---- public actions ----
  const dispatchTask = (title, agentId) => {
    const agents = agentsRef.current;
    let a = agentId ? agents.find((x) => x.id === agentId) : null;
    if (!a) {
      // route by keyword, else least-busy
      const t = (title || '').toLowerCase();
      const kw = [
        ['browser', /网页|浏览|搜索|检索|抓取|http|爬/i],
        ['code', /代码|编程|脚本|bug|函数|工程|code|api/i],
        ['file', /文件|文档|整理|pdf|word|excel|表格|归档/i],
        ['data', /数据|分析|统计|图表|报表|可视化/i],
      ];
      for (const [id, re] of kw) { if (re.test(title)) { a = agents.find((x) => x.id === id); break; } }
      if (!a) {
        const free = agents.filter((x) => !x.task && x.id !== 'marvis');
        a = free.length ? pick(free) : pick(agents.filter((x) => x.id !== 'marvis'));
      }
    }
    if (a.task) { // bump: marvis assists
      const m = agents.find((x) => x.id === 'marvis');
      if (m && !m.task) a = m;
    }
    goWork(a, title);
    force();
  };

  const dispatchTeam = (title) => {
    const agents = agentsRef.current;
    const team = agents.filter((x) => !x.task).slice(0, Math.max(3, 0));
    const chosen = (team.length >= 2 ? team : agents).slice(0, Math.min(4, agents.length));
    chosen.forEach((a, i) => {
      a.task = null;
      a.teamTitle = title;
      a.path = route(a, MEETING.seats[i % MEETING.seats.length]);
      a.targetSeat = MEETING.seats[i % MEETING.seats.length];
      a.state = 'walking';
      a.arriveState = 'meeting';
      a.meetingUntil = 0;
      setBubble(a, '去开会', 2.5);
    });
    log(`小天 召集 ${chosen.length} 个智能体讨论「${title}」`, '#ef4444');
    statsRef.current.total++;
    statsRef.current.active++;
    force();
  };

  // ---- main loop ----
  React.useEffect(() => {
    let raf, last = performance.now();
    const speed = 96; // px/s
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const tSec = now / 1000;
      const agents = agentsRef.current;
      let working = 0;

      for (const a of agents) {
        if (a.bubble && tSec > a.bubbleUntil) a.bubble = null;

        // advance the live workflow plan (independent of movement state)
        if (a.flowScript && tSec > a.flowNext && a.flowCursor < a.flowScript.length) {
          completeRunning(a.id);
          const item = a.flowScript[a.flowCursor++];
          pushFlow({ id: uid(), agentId: a.id, type: item.type, text: item.text, tool: item.tool, status: item.type === 'tool' ? 'running' : 'info' });
          a.flowNext = tSec + (item.type === 'tool' ? 2.3 : 1.5);
        }

        if (a.state === 'walking') {
          const wp = a.path[0];
          if (!wp) { arrive(a, tSec); }
          else {
            const dx = wp.x - a.x, dy = wp.y - a.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 4) { a.path.shift(); if (!a.path.length) arrive(a, tSec); }
            else {
              const step = speed * dt;
              a.x += (dx / dist) * step;
              a.y += (dy / dist) * step;
              if (Math.abs(dx) > 2) a.facing = dx > 0 ? 1 : -1;
            }
          }
        } else if (a.state === 'working') {
          working++;
          a.task.progress += dt / a.task.duration;
          statsRef.current.energy = Math.min(ENERGY_CAP, statsRef.current.energy + rand(40, 95) * dt);
          if (!a.bubble && Math.random() < 0.012) setBubble(a, pick(['思考中…', '处理中', '调用工具…', '生成中…']), 2.5);
          if (a.task.progress >= 1) {
            log(`${a.name} 完成「${a.task.title}」`, a.color);
            setBubble(a, '✓ 完成', 3);
            completeRunning(a.id);
            a.flowScript = null;
            a.task = null;
            a.state = 'idle';
            a.nextDecide = tSec + rand(2, 5);
            statsRef.current.active = Math.max(0, statsRef.current.active - 1);
            statsRef.current.done++;
          }
        } else if (a.state === 'meeting') {
          if (!a.meetingUntil) { a.meetingUntil = tSec + rand(6, 9); if (Math.random() < 0.5) setBubble(a, pick(['讨论中', '我来负责…', '同意', '拆解任务']), 3); }
          if (!a.bubble && Math.random() < 0.02) setBubble(a, pick(['讨论中', '这块归我', '收到', '没问题']), 2.5);
          if (tSec > a.meetingUntil) {
            const sub = a.teamTitle + ' · ' + a.role.split(' ')[0];
            a.teamTitle = null;
            goWork(a, sub);
          }
        } else if (a.state === 'coffee' || a.state === 'treadmill' || a.state === 'toilet' || a.state === 'water') {
          if (tSec > a.until) { a.state = 'idle'; a.nextDecide = tSec + rand(1, 3); }
        } else if (a.state === 'idle') {
          if (tSec > a.nextDecide && !a.task) decide(a, tSec);
        }
      }

      // throttle re-render to ~33fps
      force();
      raf = requestAnimationFrame(tick);
    };

    const arrive = (a, tSec) => {
      a.path = [];
      a.state = a.arriveState;
      if (a.state === 'working') {
        a.facing = 1;
        setBubble(a, '开始工作', 2);
      } else if (a.state === 'meeting') {
        if (a.targetSeat) a.facing = a.targetSeat.x < MEETING.x ? 1 : -1;
      } else if (a.state === 'coffee') { a.until = tSec + rand(4, 7); }
      else if (a.state === 'treadmill') { a.until = tSec + rand(5, 9); a.facing = 1; }
      else if (a.state === 'toilet') { a.until = tSec + rand(3, 6); }
      else if (a.state === 'water') { a.until = tSec + rand(3, 5); }
      else if (a.state === 'idle') { a.nextDecide = tSec + rand(2, 6); }
    };

    const decide = (a, tSec) => {
      const r = Math.random();
      const send = (target, arriveState, bubble) => {
        a.path = route(a, target);
        a.state = 'walking';
        a.arriveState = arriveState;
        if (bubble) setBubble(a, bubble, 2.5);
      };
      if (r < 0.46) {
        send(pick(WANDER), 'idle', null);
      } else if (r < 0.62) {
        send(PROPS.find((p) => p.id === 'coffee').spot, 'coffee', '喝咖啡 ☕');
      } else if (r < 0.74) {
        send(PROPS.find((p) => p.id === 'treadmill').spot, 'treadmill', '活动一下');
      } else if (r < 0.84) {
        send(PROPS.find((p) => p.id === 'toilet').spot, 'toilet', '离开一下');
      } else if (r < 0.92) {
        send(PROPS.find((p) => p.id === 'water').spot, 'water', '接杯水');
      } else {
        a.nextDecide = tSec + rand(3, 6); // just stand
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // kick off one live task so the workspace shows an in-progress plan on load
  React.useEffect(() => {
    const t = setTimeout(() => dispatchTask('校验三家竞品定价页是否有更新'), 1000);
    return () => clearTimeout(t);
  }, []);

  return {
    agents: agentsRef.current,
    log: logRef.current,
    stats: statsRef.current,
    flow: flowRef.current,
    artifacts: artifactsRef.current,
    dispatchTask,
    dispatchTeam,
  };
}

function nowClock() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

Object.assign(window, { WORLD, DESKS, AGENT_DEFS, PROPS, MEETING, useOffice });
