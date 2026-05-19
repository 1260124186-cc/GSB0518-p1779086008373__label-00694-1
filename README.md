# 自然拼读通关游戏 (Phonics Game)

一款基于 Web 的自然拼读互动游戏，帮助学生通过趣味闯关掌握英语自然拼读规则。采用原生 HTML/CSS/JS 开发，结合智谱 AI 大模型实时生成练习词汇。

## 1 How to Run

### 使用 Docker 运行（推荐）

本项目支持多架构（x86/ARM），确保已安装 Docker 和 Docker Compose。

```bash
# 1. 构建并启动服务
docker compose up -d --build

# 2. 访问应用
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

## 2 Services

| 服务名称 | 端口 | 描述 |
| --- | --- | --- |
| web | 8081 | Nginx 静态资源服务器，托管前端应用 |

## 3 测试账号

本项目为纯前端应用，无需登录账号。
API Key 已内置在 `frontend-admin/src/js/config.js` 中用于演示（智谱 AI GLM-4-Flash）。

## 4 题目内容
你是web开发专家，现在要开发一个自然拼读的HTML交互网页。主页面首行标题显示：自然拼读通关游戏。主页面下面有几个关卡，分别为：1. CVC关卡  即辅音/辅音群+元音+辅音/辅音群。 例词：pen  what2. CVCE关卡，即辅音/辅音群+元音+辅音/辅音群+字母e结尾。例词：like  name。3.变音C/G关卡  即字母c和字母g会发生音变。例词：girl age cake nice4.元音字母组合关卡常见字母组合及发音类型及例词如下：ai / ay /eɪ/ - rain, wait, day, playea /iː/ - eat, tea, read (现在式)或/e/ - head, bread, readyee /iː/ - see, tree, needie /iː/ - field, believe或/aɪ/ - die, lie, pieoa /əʊ/ - boat, coat, roadoe /əʊ/ - toe, foeue / ui /uː/ - blue, true, fruit, juiceoo /uː/ - food, moon或/ʊ/ - book, look, goodou /aʊ/ - out, house, mouth或/əʊ/ - soul, thoughow /aʊ/ - how, cow, now或/əʊ/ - slow, grow, knowoy / oi /ɔɪ/ - boy, toy, coin, oilaw / au /ɔː/ - saw, law, cause, autumnew /juː/ - few, new在/l/, /r/, /j/后发/uː/ - blew, grew, jewel5. 辅音字母组合关卡常见字母组合及发音类型及例词如下：ch /tʃ/ - chair, child, much或 /k/ - school, chemistry, stomachsh /ʃ/ - she, fish, wishth清辅音/θ/ - think, thank, bath 或浊辅音/ð/ - this, that, motherph /f/ - phone, photo, elephantgh常不发音- high, though, through 或发/f/ - laugh, enough, roughwh /w/ - what, when, why ；但在字母o前常发/h/ - who, whose, wholeck /k/ - back, clock, duckng /ŋ/ - sing, long, thingnk /ŋk/ - think, sink, bankqu /kw/ - queen, quick, questiontion /ʃ(ə)n/ - nation, action, stationsion /ʒ(ə)n/ - vision, decision /ʃ(ə)n/ - session, missionture /tʃə(r)/ - picture, nature, futurecious / tious /ʃəs/ - delicious, cautious用户点击每一项关卡，都可以调动智谱清言API大模型,我的API Key是6349f7cd96e8485bb335021ce177981c.CsqDvURTG1dzZCu0，通过模型随机生成该关卡所设定字母组合特点的英文单词，可参照例词作为参考。要求:1.避免重复出现常见的示例单词。2.可以出现一些包含该项字母组合不常见的词。3.每个单词长度3——10个字母，长短单词出现频率搭配合理。3.每次生成10个单词。生成页面格式：右上方有“单词发音”按键，点击按键和生成单词发音，可支持多次点击。给出的字母随机排列，通过点击字母，将其放在下方灰色空格合适的位置，如要撤回，则再次点击该字母即可。正确则给出鼓励性质的提示音或音乐，单词变成绿色。下方设有“下一个”“跳过此词”“重置”的按钮选项。学生完成10次单词任务后，界面分左右界面给出“正确单词”“错误单词”的拼读列表，点击每个单词，可以听到单词的发音，方便学生跟读和复习。界面最下方三个按键，分别设置为“重新闯关”、“勇闯新关”和“返回首页”几个按键。点击“重新闯关”，忆用户可对刚做完的十个拼读进行重复训练，因此要求文件保留一定的本地存储和记。点击“勇闯新关”，系统根据用户之前选择的关卡，生成新的该关卡类型的单词。点击“返回首页”，用户可以回到主页面。此交互性网页HTML文件需要在移动端也能使用，并确保移动端音频工作正常，能正常播放。

### 项目需求

开发一个自然拼读 HTML 交互网页，主页面标题显示「自然拼读通关游戏」，包含以下五个关卡：

#### 关卡设置

1. **CVC 关卡**：辅音/辅音群 + 元音 + 辅音/辅音群
   - 例词：pen, what

2. **CVCE 关卡**：辅音/辅音群 + 元音 + 辅音/辅音群 + 字母 e 结尾
   - 例词：like, name

3. **变音 C/G 关卡**：字母 c 和字母 g 会发生音变
   - 例词：girl, age, cake, nice

4. **元音字母组合关卡**：常见字母组合及发音
   - ai/ay /eɪ/ - rain, wait, day, play
   - ea /iː/ - eat, tea 或 /e/ - head, bread
   - ee /iː/ - see, tree, need
   - ie /iː/ - field, believe 或 /aɪ/ - die, lie, pie
   - oa /əʊ/ - boat, coat, road
   - oe /əʊ/ - toe, foe
   - ue/ui /uː/ - blue, true, fruit, juice
   - oo /uː/ - food, moon 或 /ʊ/ - book, look
   - ou /aʊ/ - out, house, mouth 或 /əʊ/ - soul, though
   - ow /aʊ/ - how, cow, now 或 /əʊ/ - slow, grow, know
   - oy/oi /ɔɪ/ - boy, toy, coin, oil
   - aw/au /ɔː/ - saw, law, cause, autumn
   - ew /juː/ - few, new 或在 l/r/j 后发 /uː/ - blew, grew, jewel

5. **辅音字母组合关卡**：常见字母组合及发音
   - ch /tʃ/ - chair, child, much 或 /k/ - school, chemistry
   - sh /ʃ/ - she, fish, wish
   - th /θ/ - think, thank, bath 或 /ð/ - this, that, mother
   - ph /f/ - phone, photo, elephant
   - gh 不发音 - high, though, through 或 /f/ - laugh, enough
   - wh /w/ - what, when, why 或在 o 前 /h/ - who, whose
   - ck /k/ - back, clock, duck
   - ng /ŋ/ - sing, long, thing
   - nk /ŋk/ - think, sink, bank
   - qu /kw/ - queen, quick, question
   - tion /ʃ(ə)n/ - nation, action, station
   - sion /ʒ(ə)n/ - vision, decision 或 /ʃ(ə)n/ - session, mission
   - ture /tʃə(r)/ - picture, nature, future
   - cious/tious /ʃəs/ - delicious, cautious

#### 单词生成要求

- 调用智谱清言 API（GLM-4-Flash）随机生成符合关卡规则的单词
- 避免重复出现常见示例单词
- 可出现包含该字母组合的不常见词
- 单词长度 3-10 个字母，长短搭配合理
- 每次生成 10 个不重复的单词

#### 游戏交互

- 右上方「单词发音」按键，支持多次点击播放
- 字母随机排列，点击放入空格拼写
- 再次点击已放置字母可撤回
- 正确：播放鼓励音效，单词变绿色
- 下方设置「下一个」「跳过此词」「重置」按钮

#### 结果页面

- 完成 10 个单词后显示正确/错误单词列表
- 点击单词可播放发音，便于跟读复习
- 底部三个按钮：
  - 「重新闯关」：对刚完成的单词重复训练（本地存储）
  - 「勇闯新关」：生成新的同关卡类型单词
  - 「返回首页」：回到主页面

## 核心功能

| 功能 | 描述 |
| --- | --- |
| AI 单词生成 | 使用智谱 GLM-4-Flash 模型，根据关卡规则动态生成单词 |
| 字母拼写游戏 | 字母随机排列，点击字母放入槽位拼写单词 |
| 字母撤回 | 再次点击已放置的字母可撤回 |
| 单词发音 | 右上角发音按钮，支持多次点击播放 |
| 成功音效 | 拼写正确播放高音上行旋律，单词变绿色 |
| 失败音效 | 拼写错误播放低音下行旋律，单词变红色 |
| 进度追踪 | 实时显示当前进度（如：3/10） |
| 结果统计 | 完成后显示正确/错误单词列表 |
| 单词复习 | 结果页面点击单词可播放发音 |
| 本地存储 | 支持重新闯关，保留上次练习的单词列表 |
| 移动端适配 | 完美支持移动端，音频功能正常工作 |

## 项目结构

```
.
├── docker-compose.yml          # 容器编排配置
├── README.md                   # 项目说明文档
├── .gitignore                  # Git 忽略文件配置
└── frontend-admin/             # 前端应用目录
    ├── Dockerfile              # 多架构 Docker 构建文件
    ├── nginx.conf              # Nginx 服务器配置
    └── src/                    # 源代码目录
        ├── index.html          # 入口 HTML
        ├── css/
        │   └── style.css       # 样式文件（CSS Variables, Flex/Grid）
        └── js/
            ├── app.js          # 应用入口，事件绑定
            ├── api.js          # API 交互（JWT 生成 & 请求）
            ├── config.js       # 配置文件（API Key, 关卡 Prompts）
            ├── game.js         # 游戏核心逻辑
            ├── ui.js           # UI 渲染与交互
            └── utils.js        # 工具函数（TTS, Shuffle, Storage, 音效）
```

## 技术特性

### 架构设计

- **零依赖**：纯原生 JS/CSS 实现，无须 npm install
- **AI 驱动**：集成智谱 GLM-4-Flash 模型，动态生成无限题库
- **响应式设计**：完美适配移动端和桌面端，使用 CSS Grid 和 Flexbox

### 音频功能

- Web Speech API 实现单词发音（支持多次点击）
- Web Audio API 实现成功/失败音效提示
- 移动端音频自动初始化（用户交互触发）
- Safari/Chrome 语音引擎自适应选择

### 视觉设计

- 渐变色彩系统（蓝色+绿色教育配色）
- 卡片式布局，清晰的视觉层次
- 流畅的动画过渡效果
- 统一的字体和间距系统（8/16/24px）
