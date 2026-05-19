# 自然拼读通关游戏 (Phonics Game)

一款基于 Web 的自然拼读互动游戏，帮助学生通过趣味闯关掌握英语自然拼读规则。采用原生 HTML/CSS/JS 开发，结合智谱 AI 大模型实时生成练习词汇。

## 快速开始

### 1. 配置环境变量

复制 `.env.example` 为 `.env` 并填入实际值：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
ZHIPU_API_KEY=your_actual_api_key_here
ZHIPU_API_URL=https://open.bigmodel.cn/api/paas/v4/chat/completions
```

### 2. 使用 Docker Compose 运行

**开发环境（支持热更新）：**

```bash
docker compose --profile dev up -d --build
```

**生产环境：**

```bash
docker compose --profile prod up -d --build
```

### 3. 访问应用

打开浏览器访问 http://localhost:8081

### 本地直接运行（仅开发调试）

```bash
cd frontend-admin/src
# 需先手动在 js/config.js 中替换占位符为实际值
python3 -m http.server 8081
```

---

## 环境变量说明

| 变量名 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `ZHIPU_API_KEY` | 是 | 无 | 智谱 AI API Key，格式为 `id.secret` |
| `ZHIPU_API_URL` | 否 | `https://open.bigmodel.cn/api/paas/v4/chat/completions` | 智谱 AI API 请求地址 |

> **安全提示**：`.env` 文件已被 `.gitignore` 忽略，切勿将包含真实密钥的 `.env` 文件提交到版本库。API Key 通过容器 entrypoint 在运行时注入，不会硬编码在源码中。

---

## Docker Compose Profiles 说明

| Profile | 用途 | 特点 |
| --- | --- | --- |
| `dev` | 开发环境 | 挂载本地源码目录，支持实时修改热更新 |
| `prod` | 生产环境 | 静态文件打包进镜像，无挂载，性能更优 |

---

## 服务端口

| 服务名称 | 端口 | 描述 |
| --- | --- | --- |
| web | 8081 | Nginx 静态资源服务器，托管前端应用 |

---

## 项目结构

```
.
├── .env.example                # 环境变量模板
├── .dockerignore               # Docker 构建忽略文件
├── docker-compose.yml          # 容器编排配置（dev/prod profiles）
├── README.md                   # 项目说明文档
├── .gitignore                  # Git 忽略文件配置
└── frontend-admin/             # 前端应用目录
    ├── Dockerfile              # Docker 构建文件（nginx:1.26-alpine）
    ├── entrypoint.sh           # 容器入口脚本（注入环境变量）
    ├── nginx.conf              # Nginx 服务器配置
    └── src/                    # 源代码目录
        ├── index.html          # 入口 HTML
        ├── css/
        │   └── style.css       # 样式文件
        └── js/
            ├── app.js          # 应用入口，事件绑定
            ├── api.js          # API 交互（JWT 生成 & 请求）
            ├── config.js       # 配置文件（占位符，运行时注入）
            ├── game.js         # 游戏核心逻辑
            ├── ui.js           # UI 渲染与交互
            └── utils.js        # 工具函数（TTS, Shuffle, Storage, 音效）
```

## 技术特性

- **零依赖**：纯原生 JS/CSS 实现，无须 npm install
- **AI 驱动**：集成智谱 GLM-4-Flash 模型，动态生成无限题库
- **安全配置**：API Key 通过环境变量注入，不硬编码在源码中
- **Docker Profiles**：开发/生产环境分离，一键切换
- **响应式设计**：完美适配移动端和桌面端，使用 CSS Grid 和 Flexbox
