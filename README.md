# 三国演义 — Romance of the Three Kingdoms

A bilingual, illustrated web-storybook of the classic Chinese historical novel **《三国演义》** for **high-school students** — narrated in Mandarin and English, illustrated in classical Chinese **gongbi heavy-colour (工笔重彩)** painting style.

🌐 **[Live Demo](https://pimplesonnose.github.io/romance-three-kingdoms/)**

## Features

- 🇨🇳🇬🇧 **Bilingual** — full English and Chinese text, with a separate pinyin block for learners
- 🎨 **Gongbi heavy-colour illustrations** — 8 AI-generated plates in the Míng-dynasty 三国 battle-plate tradition
- 🎙️ **Audio narration** — pre-recorded MP3 for each chapter via MiMo TTS
- 🏯 **Traditional Chinese design** — Five-Elements trichrome kingdom palette (Wèi / Shǔ / Wú), bronze tripod (鼎) motifs, dark Míng-silk ground
- 📚 **High-school level** — complex sentences, literary vocabulary, moral depth, cultural annotations

## Quick Start

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Project Structure

```
├── index.html              # Single-page app shell
├── css/style.css           # Trichrome kingdom theme
├── js/
│   ├── story-data.js       # 8 chapters × {en, zh, pinyin, annotation}
│   └── app.js              # Navigation, audio, language toggle
├── images/                 # Gongbi heavy-colour illustrations
├── audio/
│   ├── en/                 # English narration (MiMo Milo)
│   └── zh/                 # Chinese narration (MiMo 冰糖)
├── generate-images.py      # Cloudflare FLUX image generation
├── generate-audio.py       # MiMo TTS audio generation
├── PLAN.md                 # Research & design vision
└── SPEC.md                 # Technical specification
```

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `←` `→` | Navigate chapters |
| `Space` | Play / Pause audio |
| `A` | Toggle auto-play |

## Tech Stack

- Vanilla HTML / CSS / JS — no build step, no frameworks
- [MiMo TTS](https://mimo.mi.com/) — Chinese (冰糖) and English (Milo) narration
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) — FLUX-1-schnell image generation
- [Google Fonts](https://fonts.google.com/) — Cormorant Garamond, Noto Serif SC, Ma Shan Zheng, ZCOOL XiaoWei, Inter

## Research & Plan

- [PLAN.md](./PLAN.md) — Research, story adaptation, design vision, glossary
- [SPEC.md](./SPEC.md) — Architecture, CSS tokens, image prompts, TTS config, build order

## License

[MIT](./LICENSE)

---

Crafted with 🤖 [Pi](https://pi.dev) | [MiMo](https://mimo.mi.com/)
