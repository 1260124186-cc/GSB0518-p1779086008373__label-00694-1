# 自然拼读通关游戏 (Phonics Game)

一款基于 Web 的自然拼读互动游戏，帮助学生通过趣味闯关掌握英语自然拼读规则。采用原生 HTML/CSS/JS 开发，结合智谱 AI 大模型实时生成练习词汇。

## 1 环境变量配置

本项目使用环境变量管理敏感配置，API Key 不再硬编码在代码中。

### 1.1 配置步骤

1. 复制环境变量示例文件：
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，填入实际的配置值：
```bash
API_KEY=your_zhipu_ai_api_key_here
API_URL=https://open.bigmodel.cn/api/paas/v4/chat/completions
```

### 1.2 环境变量说明

| 变量名 | 说明 | 必填 | 默认值 |
| --- | --- | --- | --- |
| API_KEY | 智谱 AI API Key | 是 | 无 |
| API_URL | 智谱 AI API 地址 | 否 | `https://open.bigmodel.cn/api/paas/v4/chat/completions` |

## 2 How to Run

### 使用 Docker 运行（推荐）

#### 开发环境 (dev profile)
```bash
# 1. 配置环境变量
cp .env.example .env
# 编辑 .env 填入 API_KEY

# 2. 构建并启动服务（开发模式，支持热重载）
docker compose --profile dev up -d --build

# 3. 访问应用
# 打开浏览器访问 http://localhost:8081
```

#### 生产环境 (prod profile)
```bash
# 1. 配置环境变量
cp .env.example .env
# 编辑 .env 填入 API_KEY

# 2. 构建并启动服务（生产模式）
docker compose --profile prod up -d --build

# 3. 访问应用
# 打开浏览器访问 http://localhost:8081
```

### 本地直接运行

```bash
# 1. 配置环境变量
cp .env.example .env
# 编辑 .env 填入 API_KEY

# 2. 生成 env.js
./generate-env-js.sh

# 3. 使用任意静态文件服务器
cd frontend-admin/src
python3 -m http.server 8081
# 或
npx serve -p 8081
```

## 3 Docker Compose Profiles

| Profile | 说明 | 端口映射 | 挂载卷 |
| --- | --- | --- | --- |
| dev | 开发模式，支持源码热重载 | 8081:80 | 挂载 `./frontend-admin/src` 到容器 |
| prod | 生产模式，使用构建好的镜像 | 8081:80 | 无挂载卷 |

## 4 Services

| 服务名称 | 端口 | 描述 |
| --- | --- | --- |
| web | 8081 | Nginx 静态资源服务器，托管前端应用 |

## 5 项目结构

```
.
├── docker-compose.yml          # 容器编排配置（支持 dev/prod profiles）
├── README.md                   # 项目说明文档
├── .gitignore                  # Git 忽略文件配置
├── .env.example                # 环境变量示例文件
├── .dockerignore               # Docker 构建忽略文件
├── generate-env-js.sh          # 环境变量生成脚本
└── frontend-admin/             # 前端应用目录
    ├── Dockerfile              # Docker 构建文件（固定 nginx 版本）
    ├── nginx.conf              # Nginx 服务器配置
    └── src/                    # 源代码目录
        ├── index.html          # 入口 HTML
        ├── css/
        │   └── style.css       # 样式文件
        └── js/
            ├── env.js          # 运行时环境变量（自动生成，不提交到 Git）
            ├── app.js          # 应用入口
            ├── api.js          # API 交互
            ├── config.js       # 配置文件
            ├── game.js         # 游戏核心逻辑
            ├── ui.js           # UI 渲染与交互
            └── utils.js        # 工具函数
```

## 6 技术特性

- **零依赖**：纯原生 JS/CSS 实现，无须 npm install
- **AI 驱动**：集成智谱 GLM-4-Flash 模型，动态生成无限题库
- **响应式设计**：完美适配移动端和桌面端
- **环境变量管理**：敏感配置通过环境变量注入，不硬编码在代码中
- **多环境支持**：Docker Compose 支持 dev/prod 两种 profile
