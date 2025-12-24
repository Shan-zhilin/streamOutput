# AI 流式输出演示

一个基于 Server-Sent Events (SSE) 的流式输出演示项目，模拟 AI 对话的实时响应效果。

## 功能特性

- 🚀 **流式输出** - 使用 SSE 技术实现实时数据推送
- ⏯️ **暂停/继续** - 支持暂停和恢复流式输出
- 🎨 **简洁界面** - 清爽的 UI 设计，直观的操作体验

## 技术栈

- **后端**: Node.js + Express
- **前端**: 原生 HTML/CSS/JavaScript
- **通信**: Server-Sent Events (SSE)

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动服务

```bash
npm start
```

服务器将在 `http://localhost:3100` 启动。

### 使用方式

1. 打开浏览器访问 `http://localhost:3100`
2. 点击「开始生成」按钮开始流式输出
3. 可随时点击「暂停」/「继续」控制输出

## 项目结构

```
├── server.js      # Express 服务器，处理 SSE 连接
├── script.js      # 前端 JavaScript 逻辑
├── index.html     # 前端页面
├── text.js        # 模拟的响应数据
└── package.json   # 项目配置
```

## SSE 事件说明

| 事件名 | 说明 |
|--------|------|
| `start` | 开始生成响应 |
| `message` | 流式内容数据 |
| `end` | 生成完成 |

## License

MIT

