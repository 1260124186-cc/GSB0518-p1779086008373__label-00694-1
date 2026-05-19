# 自然拼读通关游戏 (Phonics Game)

一款基于 Web 的自然拼读互动游戏，帮助学生通过趣味闯关掌握英语自然拼读规则。采用原生 HTML/CSS/JS 开发，结合智谱 AI 大模型实时生成练习词汇。

## 1 环境配置

本项目使用智谱 AI 大模型 API 生成单词。API Key 通过环境变量注入，**请勿将 Key 提交至代码仓库**。

```bash
# 1. 复制环境变量模板
cp .env.example .env

# 2. 编辑 .env，填入你的智谱 API Key
#    在 https://open.bigmodel.cn 申请，格式为 id.secret
```

### 环境变量说明

| 变量名 | 必填 | 说明 |
| --- | --- | --- |
| `VITE_ZHIPU_API_KEY` | 是 | 智谱 AI API Key（格式 `id.secret`）。**容器启动时**写入 `env.js` 注入浏览器；本地开发时由 `env.js` 模板读取 `window.__ENV` 或构建环境变量。生产环境建议通过后端代理调用 API 以避免 Key 暴露到浏览器 |

### 注入机制

```
.env (Compose 读取) → 容器内 ENV → docker-entrypoint.sh (envsubst) → env.js → window.__ENV → config.js
```

- **Docker 环境**：entrypoint 启动时通过 `envsubst` 将 `VITE_ZHIPU_API_KEY` 写入 `env.js` 占位符
- **本地开发**：直接编辑 `src/env.js`，填入 `VITE_ZHIPU_API_KEY` 即可

## 2 运行

### 使用 Docker 运行（推荐）

本项目支持多架构（x86/ARM），确保已安装 Docker 和 Docker Compose。

```bash
# 开发模式（默认，带源码挂载，修改即生效）
docker compose up -d --build

# 生产模式（构建镜像，无源码挂载）
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build

# 访问应用
# 打开浏览器访问 http://localhost:8081
```

### 本地直接运行

```bash
# 使用任意静态文件服务器
cd frontend-admin/src
python3 -m http.server 8081
# 或
npx serve -p 8081
```

## 3 Services

| 服务名称 | 端口 | 描述 |
| --- | --- | --- |
| web | 8081 | Nginx 静态资源服务器，托管前端应用 |

## 4 关卡设置

1. **CVC 关卡**：辅音+元音+辅音（例：pen, what）
2. **CVCE 关卡**：辅音+元音+辅音+e（例：like, name）
3. **变音 C/G 关卡**：软音/硬音 C/G（例：girl, age, cake, nice）
4. **元音字母组合关卡**：ai, ea, ee, ie, oa, oe, ue/ui, oo, ou, ow, oy/oi, aw/au, ew
5. **辅音字母组合关卡**：ch, sh, th, ph, gh, wh, ck, ng, nk, qu, tion, sion, ture, cious/tious

## 5 核心功能

| 功能 | 描述 |
| --- | --- |
| AI 单词生成 | 使用智谱 GLM-4-Flash 模型，根据关卡规则动态生成单词 |
| 字母拼写游戏 | 字母随机排列，点击字母放入槽位拼写单词 |
| 字母撤回 | 再次点击已放置的字母可撤回 |
| 单词发音 | 右上角发音按钮，支持多次点击播放 |
| 成功/失败音效 | Web Audio API 实现音效提示 |
| 进度追踪 | 实时显示当前进度（如 3/10） |
| 结果统计 | 完成后显示正确/错误单词列表 |
| 本地存储 | 支持重新闯关，保留上次练习的单词列表 |
| 移动端适配 | 完美支持移动端，音频功能正常工作 |

## 6 项目结构

```
.
├── .env.example                 # 环境变量模板
├── .gitignore                  # Git 忽略文件配置
├── .dockerignore               # Docker 构建忽略文件配置
├── docker-compose.yml          # Compose 基础配置
├── docker-compose.override.yml # Compose 默认开发覆盖（源码挂载）
├── docker-compose.prod.yml     # Compose 生产覆盖（无挂载）
├── README.md                   # 项目说明文档
└── frontend-admin/             # 前端应用目录
    ├── Dockerfile              # 多架构 Docker 构建文件
    ├── docker-entrypoint.sh    # 容器启动脚本（envsubst 注入环境变量）
    ├── nginx.conf              # Nginx 服务器配置
    └── src/                    # 源代码目录
        ├── index.html          # 入口 HTML
        ├── env.js              # 环境变量占位符模板（运行时被替换）
        ├── css/style.css       # 样式文件
        └── js/
            ├── app.js          # 应用入口，事件绑定
            ├── api.js          # API 交互（JWT 生成 & 请求）
            ├── config.js       # 配置文件（API Key, 关卡 Prompts）
            ├── game.js         # 游戏核心逻辑
            ├── ui.js           # UI 渲染与交互
            └── utils.js        # 工具函数（TTS, Shuffle, Storage, 音效）
```

## 7 技术特性

- **零依赖**：纯原生 JS/CSS 实现，无须 npm install
- **AI 驱动**：集成智谱 GLM-4-Flash 模型，动态生成无限题库
- **响应式设计**：完美适配移动端和桌面端，使用 CSS Grid 和 Flexbox
- **音频**：Web Speech API 实现单词发音，Web Audio API 实现音效
