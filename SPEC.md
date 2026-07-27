# 三国演义 — Romance of the Three Kingdoms
## Technical Specification

> **Companion plan:** [`PLAN.md`](./PLAN.md) — research, story content, design vision, glossary, sources.
>
> This document covers **how** to build the app: architecture, CSS design tokens, image generation prompts, TTS voice configuration, build order, and technical risks.

---

## 1. Architecture & File Layout

```
romance-three-kingdoms/
├── README.md                  # Project overview + run instructions (EN + CN)
├── LICENSE                    # MIT
├── .gitignore
├── .nojekyll                  # for GitHub Pages deploy
├── index.html                 # Single-page app shell
├── PLAN.md                    # Research + design vision (companion doc)
├── SPEC.md                    # This document — technical specification
├── css/
│   └── style.css              # Míng-gongbi Three-Kingdoms theme, trichrome palette
├── js/
│   ├── story-data.js          # STORY constant: title + 8 chapters × {en, zh, pinyin, image}
│   └── app.js                 # Renderer, navigation, language toggle, audio, autoplay
├── images/
│   ├── chapter-1.webp … chapter-8.webp   # Final gongbi heavy-colour illustrations
│   └── raw/                   # Generated originals (kept for regeneration)
├── audio/
│   ├── en/  chapter-1.mp3 … chapter-8.mp3   # Milo (MiMo TTS, male, deep), 1.0
│   └── zh/  chapter-1.mp3 … chapter-8.mp3   # 冰糖 (MiMo TTS, female, gravitas), 0.95
├── generate-images.py         # Cloudflare FLUX-1-schnell → gongbi heavy-colour illustrations
├── generate-audio.py          # MiMo TTS → bilingual pre-recorded narration (MP3)
└── .github/workflows/deploy.yml  # GitHub Pages deploy (optional)
```

Structurally identical to `~/Projects/nezha/`, the proven high-school-audience scaffold — with one **deliberate backend swap** (Edge TTS → MiMo TTS) per the user's explicit request.

### 1.1 story-data.js schema

Each chapter object follows this structure (identical to the `nezha` convention):

```javascript
const STORY = {
  title: {
    en: "Romance of the Three Kingdoms",
    zh: "三国演义",
    pinyin: "Sān Guó Yǎn Yì"
  },
  chapters: [
    {
      id: 1,
      title: {
        en: "Oath in the Peach Garden",
        zh: "桃园三结义",
        pinyin: "Táo Yuán Sān Jié Yì"
      },
      image: "chapter-1.webp",
      content: {
        en: "…English narration at high-school level…",
        zh: "…中文叙事，高中水平…",
        pinyin: "…pinyin matching the zh content, tone marks…"
      },
      annotation: "…optional cultural context for high-school students…"  // NEW field
    },
    // … chapters 2–8 …
  ]
};
```

The `annotation` field is new (not in the `nezha` schema). When present, it renders as a subtle cultural-context block below the content, e.g.: *"The Oath of the Peach Garden never appears in Chen Shou's historical Records — it was invented for the novel, and has become the most famous symbol of brotherhood in Chinese culture."*

---

## 2. CSS Design Tokens (`css/style.css`)

### 2.1 Palette (CSS custom properties)

```css
/* Ground (Míng silk) */
--silk-dark:       #1A1A22;   /* deep Míng-silk ground — the night court */
--silk-mid:        #252533;   /* mid dark silk */
--silk-edge:       #322E3D;   /* panel edge */

/* Wèi 曹魏 — Water element → Black/dark-jade (cyclical ruler of the north) */
--wei-ink:         #1E2530;   /* inkstone black */
--wei-slate:       #3A4055;   /* slate armour */
--wei-deep:        #0E1118;   /* impenetrable */

/* Shǔ 蜀汉 — Fire element → Vermilion/cinnabar (the Hàn-loyal cause) */
--shu-cinnabar:    #B0411C;   /* 朱砂 cinnabar — Shǔ's signature hue, the novel's moral colour */
--shu-deep:        #7E2A12;
--shu-glow:        rgba(176, 65, 28, 0.26);

/* Wú 东吴 — Wood element → Jade-green/azure (the riparian south-east) */
--wu-jade:         #2F6E5E;   /* 石绿 jade */
--wu-azure:        #1D4F5E;   /* 石青 azure */
--wu-deep:         #103935;

/* Gold (the unifier — imperial seal / 玉玺) */
--gold:            #C9A24B;   /* imperial gold */
--gold-bright:     #EDC766;
--gold-glow:       rgba(201, 162, 75, 0.22);

/* Ink / chalk (text & outline) */
--ink:             #121016;
--chalk-white:     #EBE7DC;   /* silk-white for text on dark ground */
--chalk-muted:     #B7B2A4;

/* Atmospheric accent */
--mist:            rgba(47, 110, 94, 0.07);   /* faint river-mist */
```

### 2.2 Typography

Load from Google Fonts in `index.html`:

| Role | Font | Weight(s) | Notes |
|---|---|---|---|
| English narrative | **Cormorant Garamond** | 400, 500, 600, 700 (+ italics) | Slender classical Roman serif; pairs naturally with vertical Hanzi |
| Chinese body | **Noto Serif SC** | 400, 500, 600, 700 | Rock-solid full-coverage scholarly serif |
| Chinese headings | **Ma Shan Zheng** | 400 | Brush energy matching the war-narrative's tension |
| Title ornament / divider labels | **ZCOOL XiaoWei** | 400 | Slim compressed brushface evoking seal-script feel |
| UI chrome | **Inter** | 300, 400, 500, 600 | Clean sans for language toggle, AUTO label, etc. |

Font stack in CSS:

```css
--font-en:    'Cormorant Garamond', 'Georgia', serif;
--font-zh:    'Noto Serif SC', 'Songti SC', 'SimSun', serif;
--font-brush: 'Ma Shan Zheng', cursive;
--font-seal:  'ZCOOL XiaoWei', serif;
--font-ui:    'Inter', -apple-system, 'Segoe UI', sans-serif;
```

### 2.3 Key layout rules

- **Two-column Hanzi/pinyin grid** for the Chinese content block:

  ```css
  .zh-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.25rem 1.5rem;
    align-items: start;
  }
  .zh-text     { grid-column: 1; }
  .pinyin-line { grid-column: 2; color: var(--chalk-muted); font-size: 0.85em; }
  ```

- **Dark silk ground** on `body` / `main`: `background: var(--silk-dark); color: var(--chalk-white);`
- **Illustration frame border**: subtle bronze-tripod (回纹 / rú-wén) pattern via CSS `border-image` or SVG, not a plain solid border
- **Kingdom-colour class per chapter**: each chapter wrapper receives `data-kingdom="wei|shu|wu"` and the CSS scopes colour accents accordingly
- **Responsive breakpoints**: mobile-first; illustration frame stacks above text below 768px; pinyin column collapses beneath Hanzi below 640px (still separate blocks, but stacked vertically rather than side-by-side)

### 2.4 Particles (plum-blossom + seal-script)

CSS-driven (or tiny JS particle initializer, per the `nezha` pattern):

- **Plum-blossom petals**: small `<span>` elements with `var(--shu-cinnabar)` opacity, drifting downward with `@keyframes fall { transform: translateY(100vh) rotate(360deg); }` at random delays and horizontal offsets
- **Seal-script characters**: faded `var(--chalk-muted)` characters (忠, 义, 智, 仁, 勇) drifting *upward* with `@keyframes rise { … }`
- **Density control**: a CSS custom property `--particle-density` scaled per chapter (higher for chapters 5–7, lower for 1–4 and 8)

---

## 3. Image Generation (`generate-images.py`)

### 3.1 Technical setup

| Parameter | Value |
|---|---|
| Model | `@cf/black-forest-labs/flux-1-schnell` |
| Dimensions | 1024 × 768 |
| Steps | 4 |
| Guidance | 7.5 |
| Format | WebP (saved as `.webp`) |
| Daily budget | ~173 images/day (free tier) — we need ~8, well within budget |
| Retries | Max 3 attempts, 8s exponential back-off |
| Skip existing | Yes — idempotent |
| Reference script | `~/Projects/nezha/generate-images.py` (exact HTTP shape + retry logic) |

### 3.2 Shared style prefix (prepended to every prompt)

This string is the **anchor** that stops FLUX from drifting to shuimo ink-wash or modern digital art:

```
"Chinese gongbi heavy-colour painting (工笔重彩画), meticulous fine brushwork, layered mineral pigments on sized silk, rich saturated jewel-like colour, precise controlled outlines, Míng-dynasty 三国 illustration tradition, 16th-century Jiājìng-era woodblock 战图 aesthetic, late Hàn dynasty armour and court dress, deep inkstone-black, cinnabar-red, jade-green, gold accents on dark silk ground, dramatic narrative battle composition, masterpiece quality, balanced composition, clear focal point."
```

Key anchoring terms: **gongbi, heavy-colour, mineral pigments, silk, precise outlines, Míng dynasty, 16th-century, 三国 woodblock 战图, late Hàn armour**.

### 3.3 Per-chapter prompts

All prefixed with the §3.2 style string. Each scene prompt is colour-cast to its dominant kingdom tension (see PLAN.md §2 chapter table for full scene descriptions). The `SCENES` dict for the script:

```python
SCENES = {
    1: (  # Oath in the Peach Garden — warm earth + peach blossom
        "A blossoming peach orchard at sunset: "
        "three men kneeling before an altar of incense and a small bronze sacrificial tripod (鼎); "
        "the one in the centre is calm-faced, in plain humble robes (Liú Bèi); "
        "to his left a giant black-bearded warrior with a 1.8-zhang lance grounded at his side (Zhāng Fēi); "
        "to his right a red-faced long-bearded general in green silk robe holding the Green Dragon Crescent Blade (Guān Yǔ); "
        "smoke rising from the altar; a wooden banner behind reads 上报国家下安黎庶 in seal-script characters; "
        "pale-cinnabar peach-blossoms thick in the upper boughs; warm terracotta earth below; "
        "the solemn founding moment of a brotherhood; meticulously painted peach petals and robe-folds."
    ),
    2: (  # The Tyrant Burns Luoyang — Wèi-black + cinnabar fire
        "The Hàn imperial capital of Luoyang in flames at night: "
        "the tyrant Dǒng Zhuō — a massive scarlet-faced armoured warlord atop a war-chariot, ordering the burning; "
        "civilian refugees fleeing through ink-black smoke; "
        "the imperial palace consumed by cinnabar and gold flame; "
        "a young child-emperor carried on a minister's back; "
        "charred roof-tiles raining; torches and banners of a withdrawing army in the foreground; "
        "full-night composition; ink-black smoke, cinnabar fire, gold imperial roofs, "
        "every roof-tile and torch meticulously painted; chaos rendered as colour."
    ),
    3: (  # Three Visits to the Thatched Cottage — Shǔ cinnabar muffled by winter white
        "Deep winter snow in the quiet mountain thatched hermitage of Lóngzhōng: "
        "Liú Bèi in humble plain brown robes standing outside a small thatched cottage, "
        "two respectful followers behind him, all three bowed-in by the cold; "
        "inside, glimpsed through the half-open door, the young sage Zhūgě Liàng seated calm on a straw mat, "
        "a single feather fan barely suggested, a crane-patterned folding screen behind; "
        "a single red plum-blossom branch at the window; "
        "warm interior candlelight against cold exterior snow; "
        "restrained palette of ink, jade-green pine, pale plum, and white snow; "
        "the calm soul within the cold world."
    ),
    4: (  # The Longzhong Plan — trichrome: all three kingdoms visible as future
        "Inside the thatched cottage by candlelight: "
        "Zhūgě Liàng and Liú Bèi seated opposite across a low writing-table; "
        "on the table an unrolled bamboo-strip map of the Hàn realm; "
        "Zhūgě's finger tracing the future tripartite division — pointing precisely at three regions of the map; "
        "a vertical banner behind marked Wèi north, Shǔ west, Wú east in seal-script; "
        "outside the window the moonlit mountains of Lóngzhōng; "
        "gold candle-glow on the map; deep-blue night light in the surrounding room; "
        "the moment of crystallized vision; "
        "every character-line and mountain-line on the map painted in gongbi detail."
    ),
    5: (  # The Fire at Red Cliffs — Wèi-black + Shǔ-cinnabar fire + Wú-jade wind
        "The great naval battle of Red Cliffs at night on the Yangtze River: "
        "Cáo Cāo's chained iron-clad war-fleet in the foreground, every ship artfully chained together, "
        "illuminated by erupting walls of cinnabar flame; "
        "small fire-ships crashing the line with burning straw bales; "
        "allied banners visible across the dark water — vermilion Shǔ banners and jade-green Wú banners; "
        "an unseen eastern wind visible as streaked orange-particle trails from off-frame; "
        "high on a narrow cliffside ceremony platform at the upper edge, "
        "a lone feather-fan figure (Zhūgě Liàng) gestures toward the sky at the rising wind; "
        "the most densely-painted scene — every sail, wave-crest, flame-tongue and banner-figure individually rendered; "
        "cinnabar + ink-black + gold dominate, jade-green banners in the allied distance; "
        "the pivot of the entire novel rendered at full saturation."
    ),
    6: (  # Guān Yǔ at Mài Chéng — Wú-jade closing on faded Shǔ vermilion
        "A frozen snowbound mountain pass at dawn at Mài Chéng: "
        "the great general Guān Yǔ — Green Dragon Crescent Blade broken at his feet, "
        "his iconic green silk robe tattered, his white horse wounded and kneeling — standing alone; "
        "in the far distance, jade-green Wú banners closing in from two sides of the pass; "
        "heavy white snow piled on the pine branches; "
        "in the foreground an abandoned Shǔ-supply cart overturned in the snow; "
        "lone faded vermilion Shǔ banner still raised; "
        "no gore, only the dignified solitude of tragedy and loyalty at its last stand; "
        "white-on-jade winter palette, cinnabar only for the wounded banner and the wounded horse; "
        "every pine-needle and armour-segment meticulously painted; "
        "the most emotionally devastating plate."
    ),
    7: (  # Wǔzhāngyuán — Shǔ cinnabar dimmed to grief
        "An autumn night inside a Shǔ military command tent on the windswept plateau of Wǔzhāngyuán: "
        "the dying strategist Zhūgě Liàng seated upright at his writing-desk covered in bamboo-strip dispatches; "
        "his feather fan at rest to one side; "
        "vermilion Shǔ Northern-Expedition banners limp outside the half-open tent-flap; "
        "his trusted officers weeping silently at the threshold of the tent; "
        "a single oil-lamp sputters gold on the desk; "
        "above the tent, visible through a gap in the canvas, "
        "a single falling-star (将星陨落) streaks across a deep-blue autumn sky toward the western hills; "
        "deep indigo night, gold lamp-glow within the tent, cinnabar banners dimmed to sepia; "
        "every banner-figure, lamp-bracket, and bamboo-strip painted in gongbi detail; "
        "restrained grief, no spectacle; the death of genius before the work is done."
    ),
    8: (  # Three Houses Return to Jìn — all three dissolve into unified gold
        "A grand closing tableau at sunset: "
        "the great bronze ritual tripod (鼎) of the Hàn realm standing alone beneath a vast empty heavens; "
        "on the ground before it, the folded banners of all three fallen kingdoms arranged in a ceremonial arc — "
        "Wèi's black banner at left, Shǔ's vermilion banner at centre, Wú's jade-green banner at right; "
        "in the far distance, beyond low purple mountains, "
        "a single mounted standard of the new Sīmǎ / Jìn dynasty rises into the sunlight; "
        "in the foreground an open bamboo-strip scroll bearing the opening characters 话说天下大势 visible in seal-script; "
        "the palette is all three kingdom colours resolved into one unified gold Míng-evening light; "
        "doves wheel once in the sky; "
        "the incense smoke from the tripod drifts up and away; "
        "sunset-dominant, gold-cinnabar-jade trichrome harmony; "
        "three-kingdom crests subtly woven into the bronze decoration; "
        "the culminating image of accommodation and the long breath of history."
    ),
}
```

### 3.4 Output convention

- Raw output: `images/raw/chapter-N.webp` (kept for regeneration)
- Final serving copy: `images/chapter-N.webp` (copied from raw by the script)
- Script is idempotent: skips existing files

---

## 4. Audio Generation (`generate-audio.py`) — MiMo TTS

> **The user specified MiMo TTS** (requirement #7). Unlike `nezha` (which uses Edge TTS), this project uses MiMo TTS throughout. The script structure (parsing `js/story-data.js` for chapter text, idempotent skip-existing, per-language loop) is reused from the `nezha` generate-audio.py, but the **TTS call itself** is swapped to MiMo's chat-completions API per the `mimo-tts` skill, emitting MP3.

### 4.1 Voice configuration

| Language | MiMo Voice ID | Gender | Speed | Style instruction (sent as the TTS *user* message) | Purpose |
|---|---|---|---|---|---|
| Mandarin Chinese | **冰糖** | Female | **0.95** (5% slowed) | "沉稳大气的女声旁白，像在讲述一部千年史诗。语速稍缓，语气庄重，带有古意与敬畏感，适合高中生的节奏与意境。" | Recommended classical-storytelling voice per the MiMo skill; gravitas suits epic & melancholy register |
| English | **Milo** | Male | **1.0** (normal) | "Deep, dignified narrator voice, like telling a thousand-year-old historical epic. Measured pace, gravitas, the authority of a chronicler, suited to a high-school reader." | Milo's deep register is the MiMo voice that best matches the epic-historical English register |

> **Alternative pair** (may be A/B tested during build): 白桦 (male, Chinese) + Dean (male, English) for an all-male register. Default is 冰糖 + Milo.

### 4.2 Text pipeline

- **Text source:** parsed from `js/story-data.js` — regex on each chapter's `title.en`, `title.zh`, `content.en`, `content.zh`
- **Text sent to TTS:** `"{title}.{content}"` per chapter, per language — **the pinyin block is NOT sent to TTS** (pinyin is for reading only, not narration)
- **Output:** `audio/en/chapter-N.mp3` (Milo) and `audio/zh/chapter-N.mp3` (冰糖)
- **Format:** MP3 (MiMo supports both MP3 and WAV; MP3 keeps static-site payload small)
- **Idempotent:** skips existing MP3s; 1s inter-request delay to respect MiMo's 100 RPM ceiling

### 4.3 MiMo TTS API shape (per the `mimo-tts` skill)

```python
import json, base64
from pathlib import Path
from urllib.request import Request, urlopen

def call_mimo_tts(text, voice, style, speed=1.0):
    """Call MiMo TTS API and return audio bytes."""
    key = os.environ["MIMO_API_KEY"]
    payload = {
        "model": "mimo-v2.5-tts",
        "messages": [
            {"role": "user",      "content": style},   # style instruction
            {"role": "assistant", "content": text}      # text to speak
        ],
        "audio": {"format": "mp3", "voice": voice, "speed": speed}
    }
    req = Request(
        "https://token-plan-sgp.xiaomimimo.com/v1/chat/completions",
        data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"}
    )
    with urlopen(req, timeout=120) as resp:
        data = json.loads(resp.read())
    return base64.b64decode(data["choices"][0]["message"]["audio"]["data"])
```

### 4.4 Error surfaces

| Error | Meaning | Action |
|---|---|---|
| `402` | Insufficient account balance | Surface clear error; pause mid-batch; user tops up credits and re-runs (idempotent) |
| `400` | Unknown voice | Verify voice ID against the table in §4.1 |
| `401` | Unauthorized | Check `MIMO_API_KEY` in `~/.pi/agent/.env` |
| Timeout | Text too long | Split into smaller chunks (~500 chars per call) |

### 4.5 High-school vocabulary in the audio text

- **English** (Milo): full long-form sentences, embedded clauses, literary vocabulary — *legitimacy, mandate, usurpation, stratagem, expedition, exhausted, betrayed, the cyclical law of history*
- **Mandarin** (冰糖): classical 4-character idioms (成语) woven into the content — 桃园结义, 三顾茅庐, 鞠躬尽瘁, 卧龙凤雏, 出师未捷身先死, 草船借箭, 借东风, 分久必合合久必分
- **Pacing**: 冰糖 at 0.95 speed gives high-school 《语文》 learners time to follow dense classical-register sentences; Milo at 1.0 sustains the epic English register without dragging

---

## 5. Execution Plan — Build Order

> **Spec-only phase: complete.** The following steps will be executed in the build phase after this SPEC.md is approved.

1. **Scaffold** — create `romance-three-kingdoms/` directory tree, `.gitignore`, `.nojekyll`, `LICENSE` (MIT), `README.md`, `PLAN.md`, `SPEC.md` (this document, already drafted).

2. **Story content** — write `js/story-data.js` with all 8 chapters:
   - English narration at high-school reading level
   - Mandarin Hanzi adaptation with literary vocabulary + 成语
   - Accurate pinyin with tone marks, hand-authored and proofread against the Hanzi (cross-check with `pypinyin` where uncertain)
   - Optional `annotation` block per chapter for cultural context (e.g. the meaning of 问鼎, the date of 董卓 burning Luoyang)

3. **Theme & CSS** — `css/style.css`: dark Míng-silk ground, **trichrome 五行 kingdom palette** (Wèi-black + Shǔ-cinnabar + Wú-jade + gold unifier), gongbi silk-texture overlay, bronze-tripod-border around illustration frames, Hàn-war-drum texture on the audio console, tripod-fill progress bar, drifting plum-blossom + drifting seal-script particles, two-block Hanzi/pinyin grid layout, responsive rules, animations. Adapt the nezha `style.css` theme-dependent tokens.

4. **App logic** — `js/app.js`: chapter renderer, navigation, language toggle (with **mid-play audio swap at the same timestamp**), autoplay, audio progress, keyboard shortcuts, tripod-fill progress, particle init, completion reward (three crests → imperial seal). Adapt the nezha `app.js` logic; swap all theme-dependent tokens.

5. **HTML shell** — `index.html`: dark-silk hero with the bronze-tripod / three-fold shadow animation + imperial-seal title ornament + "开卷 / Open the Scroll" CTA; header with tripod-fill nav and kingdom-crest indicator; story container; fixed-bottom war-drum audio console; audio element; script tags.

6. **Generate images** — run `generate-images.py` (Cloudflare FLUX) → 8 gongbi-heavy-colour illustrations into `images/` (kingdom-colour-cast per chapter; ~8 images well within the flux-1-schnell free daily ceiling).

7. **Generate audio** — run `generate-audio.py` (MiMo TTS) → 16 MP3 files (8 EN Milo + 8 ZH 冰糖) into `audio/{en,zh}/`.

8. **Test locally** — `python3 -m http.server 8000`; verify:
   - Language toggle swaps both text and audio, mid-play, at same timestamp
   - Autoplay advances through all 8 chapters in both languages
   - Hanzi and pinyin render as two distinct blocks, line-aligned
   - Gongbi-style images display correctly on dark silk ground, kingdom-colour-cast visible
   - Mobile viewport is readable and dramatic
   - Plum-petal + seal-script particles work
   - Tripod-fill progress fills correctly, **kingdom-crest indicator** lights three crests → resolves to imperial seal at completion
   - No audio 402 (insufficient MiMo balance) — confirm `MIMO_API_KEY` valid

9. **Polish** — typographic tuning, pinyin line-break alignment with Hanzi, accessibility pass, favicon, meta tags, dark-mode refinement.

10. **Commit & deploy (optional)** — `git init`, push to a new GitHub repo named `romance-three-kingdoms`, enable GitHub Pages (`.nojekyll` present). A `.github/workflows/deploy.yml` may be added at this step.

---

## 6. Technical Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **MiMo TTS rate-limited or 402** | 1s delay between requests; check key before batch; if 402 returned, surface a clear error and pause mid-batch — audio is idempotent so user can top-up credits and re-run |
| **MiMo voice not-quite-right** (冰糖/Milo chosen blind at spec time) | Build phase will A/B test 冰糖 + Milo against 白桦 + Dean; spec defaults to 冰糖 + Milo (the skill's recommended storytelling pair), with documented alternatives |
| **FLUX drifts to shuimo ink-wash instead of gongbi** | Strong prefix (§3.2) anchored on "gongbi heavy-colour, Míng 16th-century 三国 woodblock 战图, late Hàn armour, meticulous fine brushwork, mineral pigments on silk" — every prompt opens with this; duds are regenerated |
| **FLUX struggles to render three-banner scenes at 1024×768** (Red Cliffs has the most figures) | Add "masterpiece quality, balanced composition, clear focal point" to scene prompt; allow up to 2 re-generation attempts per illustration; acceptable to crop, not to mistake the scene |
| **Three-kingdoms trichrome may visually conflict** if used at equal saturation | Per chapter, *one* kingdom colour dominates; the other two appear as banners/accents. Gold unifies. This is the 五行 generative-cycle logic (Water→Wood→Fire→…) encoded visually |
| **Cultural taboos** (per traditional-Chinese-design skill) | ◆ No green hats anywhere (Wú's green is banner-green not headwear-green) ◆ No red-ink names (Shǔ's vermilion distinguishes banners/seals, not personal-name calligraphy) ◆ Implied mourning scenes (ch 6, 7) handled with restrained dignity, no celebratory red |
| **Pinyin accuracy** | Hand-author and proofread each pinyin block against the Hanzi; use `pypinyin` for sanity cross-check; mark any uncertain tones before commit |
| **Dark silk ground readability** | High contrast: `--chalk-white: #EBE7DC` on `--silk-dark: #1A1A22`; verify WCAG AA at body sizes; test in mobile bright light |
| **The novel is *history* more than *folktale*** | Acknowledge explicitly in PLAN.md §1.1 and in the README; treat the blend 七分真实/三分虚构 as a high-school-appropriate teaching point |
| **The novel's length (98 chapters beyond our 8)** | Our 8-chapter adaptation is explicitly an *abridgement* — note this in the README and in chapter 8's closing annotation |

---

*This spec is the source of truth for how to build the app. For what we are building and why, see [`PLAN.md`](./PLAN.md).*
*Implementation will follow the execution order in §5, commencing only after both documents are approved.*
*All images will be generated in Chinese gongbi heavy-colour painting style, NOT shuimo ink-wash or modern digital art.*
*All audio will use MiMo TTS (冰糖 for Chinese, Milo for English) as MP3 — per the user's explicit requirement.*
*The app targets high-school students — vocabulary, themes, and visual maturity all reflect this.*
*Cultural authenticity: palette and motifs follow the 五行 (Five Elements) philosophy of the traditional-Chinese-design skill, mapped to the three kingdoms' elemental identities.*
