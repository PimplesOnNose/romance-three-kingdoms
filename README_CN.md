# 三国演义 — Romance of the Three Kingdoms

一部面向**高中生**的双语中国古典名著绘本——**《三国演义》**，以中文和英文双语讲述，配以中国工笔重彩画风格插图。

🌐 **[在线体验](https://pimplesonnose.github.io/romance-three-kingdoms/)**

## 功能特色

- 🇨🇳🇬🇧 **中英双语** — 完整的英文与中文文本，附带独立的拼音注音块
- 🎨 **工笔重彩插画** — 8幅AI生成的明代三国战图风格插画
- 🎙️ **语音朗读** — 每章配有MiMo TTS预录制的中英文MP3音频
- 🏯 **传统中国设计** — 五行三色王国配色（魏/蜀/吴），青铜鼎纹饰，暗色明代丝绸底色
- 📚 **高中水平** — 复杂句式、文学词汇、道德深度、文化注释

## 快速开始

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

## 项目结构

```
├── index.html              # 单页应用
├── css/style.css           # 三色王国主题样式
├── js/
│   ├── story-data.js       # 8章 × {英, 中, 拼音, 注释}
│   └── app.js              # 导航、音频、语言切换
├── images/                 # 工笔重彩插画
├── audio/
│   ├── en/                 # 英文朗读（MiMo Milo）
│   └── zh/                 # 中文朗读（MiMo 冰糖）
├── generate-images.py      # Cloudflare FLUX 图片生成
├── generate-audio.py       # MiMo TTS 音频生成
├── PLAN.md                 # 研究与设计构想
└── SPEC.md                 # 技术规格说明
```

## 键盘快捷键

| 按键 | 功能 |
|---|---|
| `←` `→` | 切换章节 |
| `Space` | 播放 / 暂停音频 |
| `A` | 切换自动播放 |

## 技术栈

- 原生 HTML / CSS / JS — 无构建步骤，无框架依赖
- [MiMo TTS](https://mimo.mi.com/) — 中文（冰糖）与英文（Milo）语音朗读
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) — FLUX-1-schnell 图片生成
- [Google Fonts](https://fonts.google.com/) — Cormorant Garamond、Noto Serif SC、Ma Shan Zheng、ZCOOL XiaoWei、Inter

## 研究与规划

- [PLAN.md](./PLAN.md) — 研究、故事改编、设计构想、术语表
- [SPEC.md](./SPEC.md) — 架构、CSS变量、图片提示词、语音配置、构建顺序

## 许可证

[MIT](./LICENSE)

---

Crafted with 🤖 [Pi](https://pi.dev) | [MiMo](https://mimo.mi.com/)
