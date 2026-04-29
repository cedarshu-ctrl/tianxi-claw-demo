# 天禧Claw 演示demo - 拆分版

## 文件结构

### 核心文件
- `index.html` — 骨架（窗口框架、Tab栏、侧边栏、占位div）
- `styles.css` — 全局样式
- `script.js` — 全局脚本

### 模块文件（partials/）

| 文件 | 对应模块 | 说明 |
|------|---------|------|
| `welcome.html` | 主页欢迎视图 | 品牌logo、欢迎语、4个快捷卡片 |
| `skills-market.html` | 技能市场页 | 轮播banner、技能包推荐、技能卡片网格、全部技能列表 |
| `modals.html` | 弹窗组 | 技能详情弹窗 + 选择虾弹窗 |
| `conversation.html` | 对话线程 | 对话消息容器（内容由JS动态生成） |
| `composer.html` | 输入区域 | 成功提示toast + 输入框 + 工具栏 |
| `preview-panel.html` | 文件预览 | 右侧文件预览面板 |
| `panels.html` | 浮层面板组 | 历史记录浮层 + 虾详情浮层 + 添加技能浮层 |

---

## 修改指南

### 场景1：修改某个页面的布局/内容

发送给 Claude 的文件：
- `partials/对应页面.html` — 要修改的模块
- `styles.css` — 了解现有样式，避免重复定义

示例：
- 改技能市场卡片 → `partials/skills-market.html` + `styles.css`
- 改欢迎页文案 → `partials/welcome.html` + `styles.css`
- 改输入框工具栏 → `partials/composer.html` + `styles.css`
- 改历史/虾详情/添加技能浮层 → `partials/panels.html` + `styles.css`

### 场景2：增加新页面

发送给 Claude 的文件：
- `index.html` — 了解骨架结构，知道在哪里加占位div和导航入口
- `script.js` — 了解页面切换逻辑，新页面要接入同一套机制
- `styles.css` — 了解现有样式体系，保持视觉一致

新增页面步骤：
1. 在 `partials/` 下创建新文件（如 `partials/new-page.html`）
2. 在 `index.html` 中添加占位 `<div id="partial-new-page"></div>`
3. 在 `index.html` 的内联脚本中添加 `['partial-new-page', 'partials/new-page.html']`
4. 在 `script.js` 中添加页面切换逻辑

---

## 运行方式

需要本地 HTTP server（`fetch()` 不支持 `file://` 协议）：

```bash
# 方法1：live-server（推荐，支持热重载）
npx live-server

# 方法2：Python
python -m http.server 8080
# 访问 http://localhost:8080

# 方法3：Node http-server
npx http-server -p 8080
```

修改流程：编辑 `partials/xxx.html` → 保存 → 刷新浏览器（live-server 自动刷新）

---

## 技术说明

`index.html` 底部的内联脚本并行 fetch 所有 partial 文件，用 `outerHTML` 替换占位 div，完成后动态加载 `script.js`。这样 `script.js` 执行时所有 DOM 元素已存在，无需修改原有代码。
