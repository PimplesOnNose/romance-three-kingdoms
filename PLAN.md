# 三国演义 — Romance of the Three Kingdoms
## Project Plan

> *A bilingual, illustrated web-storybook adaptation of the classic Chinese historical novel **《三国演义》(Sān Guó Yǎn Yì / Romance of the Three Kingdoms)** for **high-school students** — narrated in Mandarin and English, illustrated in classical Chinese **gongbi heavy-colour (工笔重彩)** painting style, themed around the war-torn world of the late Eastern Hàn and three rival kingdoms of Wèi, Shǔ, and Wú.*

> **Companion spec:** [`SPEC.md`](./SPEC.md) — architecture, CSS variables, image prompts, TTS voice config, build order, risks.

---

## 0. Build Status

> **This document is the PLAN only. Nothing has been built yet.**
>
> The directory `romance-three-kingdoms/` contains `PLAN.md` and `SPEC.md`.
> Implementation will follow the execution order in SPEC.md §5 once both documents are approved.

---

## 1. Research Summary

### 1.1 The Work

**《三国演义》** — *Romance of the Three Kingdoms* — is one of China's **Four Great Classical Novels (四大名著)**. It is a **historical novel** attributed to **Luó Guànzhōng (罗贯中)**, composed in the late **Yuán / early Míng dynasty (~14th century)**, and is traditionally dated to c. **1330–1400**. It weaves together a millennium of folk retellings, Sòng-era storytelling scripts (话本), and Yuán-dynasty drama into a unified 120-chapter epic, drawing its historical spine from **Chén Shòu's (陈寿) third-century *Records of the Three Kingdoms* (三国志)** and **Péi Sōngzhī's (裴松之) annotations**.

The novel covers roughly **a century of Chinese history (c. 168–280 CE)**: from the decline of the **Eastern Hàn dynasty** through the Yellow Turban Rebellion, through the rise and fall of three rival kingdoms — **Cáo Wèi (曹魏)** in the north, **Shǔ Hàn (蜀汉)** in the southwest, and **Dōng Wú (东吴)** in the southeast — to the final unification under the **Jìn dynasty (晋朝)** under **Sīmǎ Yán (司马炎)**.

**Genre note.** Despite the folkloric connotation of the English word "folktale," 《三国演义》 is a *historical novel* that crystallizes centuries of oral storytelling tradition into written form. It blends documented history (七分真实 — "seventy percent true") with dramatic invention (三分虚构 — "thirty percent fiction"): the Oath of the Peach Garden, Zhūgě Liàng borrowing arrows with straw boats, summoning the east wind at Red Cliffs, and the empty-fort stratagem are all literary inventions that became more famous than history itself. For a high-school audience, this blend of history and legend is a feature, not a bug — it is exactly what makes the work foundational to Chinese cultural literacy.

### 1.2 The Historical Arc (in brief)

The narrative arc we will adapt proceeds through four great movements:

1. **The Collapse of the Hàn (黄巾之乱 → 董卓乱政)** — corrupt eunuchs (十常侍) weaken the court; the **Yellow Turban Rebellion (黄巾起义, 184 CE)** erupts; warlords rise to "save" the empire; the tyrant **Dǒng Zhuō (董卓)** seizes the capital and burns Luoyang; the coalition against him collapses into warlord rivalry. From this chaos, **Cáo Cāo (曹操)** begins consolidating the north, the puppet child-emperor **Xiàn Dì (献帝)** in tow.

2. **The Three Brothers and the Rise of Shǔ (桃园结义 → 三顾茅庐)** — a humble sandal-maker claiming imperial descent, **Liú Bèi (刘备)**, swears brotherhood with the giant warrior **Zhāng Fēi (张飞)** and the red-faced, green-robed, long-bearded **Guān Yǔ (关羽)** under blossoming peach trees (the **Oath of the Peach Garden, 桃园结义**). After decades of wandering and defeat, Liú Bèi thrice visits the sage **Zhūgě Liàng (诸葛亮)** at his thatched cottage (**三顾茅庐**) and receives the **Longzhong Plan (隆中对)** — a strategy to divide China into three.

3. **The Turning Point: Red Cliffs (赤壁之战, 208–209 CE)** — **Cáo Cāo**, now master of the north, marches south with a vast fleet to crush the surviving warlords. **Zhūgě Liàng** negotiates the **Sun–Liú alliance (孙刘联军)** between Liú Bèi and **Sūn Quán (孙权)**, the young ruler of the east. At **Red Cliffs (赤壁)**, the allied strategist **Zhōu Yú (周瑜)** — aided by Zhūgě Liàng's legendary east wind — burns Cáo Cāo's chained fleet. The three kingdoms take shape: **Wèi** (Cáo Cāo, north), **Shǔ** (Liú Bèi, west), **Wú** (Sūn Quán, east).

4. **The Long Twilight (兄弟殒命 → 三家归晋)** — the three kingdoms endure decades of campaigns. **Guān Yǔ** is captured and executed by Wú (220 CE); **Liú Bèi** dies after his disastrous revenge campaign at **Yílíng / Xiàoting (夷陵之战, 222 CE)**; **Zhūgě Liàng** launches his **Northern Expeditions (六出祁山)** and dies of exhaustion at **Wǔzhāngyuán (五丈原, 234 CE)** "before his undertaking was complete" (出师未捷身先死). Finally, the **Sīmǎ (司马)** clan usurps Wèi, founds **Jìn**, conquers Shǔ (263 CE) and Wú (280 CE), and reunifies China — *as the novel's closing lines put it: "The empire, long divided, must unite; long united, must divide."* (话说天下大势，分久必合，合久必分。)

### 1.3 Principal Characters

Our adaptation will foreground this cast of emblematic figures. (Pinyin + gloss throughout.)

| Character (Hanzi) | Pinyin | House / Role | Emblem in our app |
|---|---|---|---|
| 罗贯中 | Luó Guànzhōng | Authorship attributed; late Yuán/early Míng | Cited in the "author presentation" footer note |
| 刘备 | Liú Bèi | Shǔ Hàn founder — humble, idealistic, claims Hàn descent | Peaches + straw sandals motif |
| 关羽 | Guān Yǔ | Liú Bèi's oath-brother — "God of War"; red face, green robe, Green Dragon Crescent Blade | Green robe + long beard icon |
| 张飞 | Zhāng Fēi | Liú Bèi's oath-brother — giant, fierce, "1.8-zhang Snake Lance" | Boar-spear + thunderous brow |
| 诸葛亮 | Zhūgě Liàng | "The Sleeping Dragon (卧龙)" — Liú Bèi's strategist, the novel's moral & intellectual hero | Feather fan + crane-staff + Eight-Trigrams (八卦) icon |
| 曹操 | Cáo Cāo | Wèi — "the capable minister in times of peace, the unscrupulous hero in times of chaos" (治世之能臣，乱世之奸雄) | Black armour + vermilion war-banner |
| 孙权 | Sūn Quán | Wú — south-eastern ruler, "blue eyes and purple beard" (碧眼紫髯) | Wu banner + river motif |
| 周瑜 | Zhōu Yú | Wú's master strategist at Red Cliffs — young, brilliant, the fated rival of Zhūgě Liàng | Elegant white robes + river-fire |
| 赵云 | Zhào Yún | Shǔ's peerless lancer — rescues Liú Bèi's infant son at Chángbān | Silver-and-white horse (白龙马) |
| 董卓 | Dǒng Zhuō | The first great tyrant — a cautionary figure of the collapse | Burning Luoyang backdrop |
| 司马懿 | Sīmǎ Yì | Wèi general — Zhūgě Liàng's lifelong foil; ancestor of the Jìn dynasty | Dark mantle + restrained menace |

### 1.4 Key Symbolic & Cultural Elements

| Symbol | Meaning | Visual Motif in Our App |
|---|---|---|
| **Peach blossoms (桃花)** | Sworn brotherhood / oath-keeping under heaven | Threaded through Ch 1 hero image and as the screen-particle accent |
| **Three Sword / Kingdoms (三)** | The tripartite division of the realm | Reverse-triangle / tripod (鼎) motif in dividers and progress indicators |
| **Feather fan & crane-staff (羽扇纶巾)** | The sage-strategist, calm amid storm | Zhūgě Liàng's silhouette in illustrations; feather-fan motif in nav |
| **Fire & wind at Red Cliffs (风火)** | The pivot of the whole novel — how the weak jointly defeated the strong | Cinnabar–jade fire-red for the Red Cliffs chapter; wind-wave particle |
| **玉玺 / Imperial Seal** | Legitimacy — who rules "by Heaven's mandate" (天命) | Gold seal block (印章) title ornament |
| **鼎 / ritual tripod** | The state itself — *wèn dǐng* (问鼎) "to ask the weight of the cauldron" = to claim the throne | Bronze-tripod divider motif between chapters |
| **Dragon, tiger, phoenix** | Authority, military might, wisdom (智慧) virtue | The three kingdoms' crests (Wèi = black dragon, Shǔ = vermilion phoenix/Tiger general, Wú = blue tiger — per popular symbolism in the novel's illustration tradition) |
| **分久必合，合久必分** | The novel's famous opening law of history | Closing-screen typographic flourish |

### 1.5 Historical Setting & Theme

The novel is set during the **late Eastern Hàn (东汉, ~168–220 CE)** and the **Three Kingdoms proper (220–280 CE)**. Its *illustration tradition*, however, is firmly **Míng-dynasty (明代, 1368–1644)**: the earliest printed editions of *Sanguo Yanyi* appeared in the Míng, with woodblock-printed 战图 (battle illustrations) that established the canonical visual imagination of the story — and the mature **gongbi heavy-colour (工笔重彩)** court-painting tradition of the Míng period is exactly the visual language best suited to depict it.

Our visual world will therefore layer:

- **Late Hàn / 三国 era motifs** — the story's setting: Hàn-dynasty court dress, lacquered armour, dragon-embroidered banners, bamboo-strip writing, ritual bronzes (鼎), the Yangtze (长江) at Red Cliffs, Western-pass mountain fastnesses (祁山, 剑阁)
- **Míng-dynasty illustration tradition** — the painting style: the canonical woodblock 战图 of the 1522 *Jiājìng edition* of *Sanguo*, the Míng gongbi court-painting aesthetic of figures in landscape, layered mineral pigments on silk

**Theme colour anchor.** Each of the three kingdoms carries its own dominant elemental colour in Chinese tradition (this aligns naturally with the **五行 / Five Elements** of the traditional-Chinese-design skill):

| Kingdom | Element / Colour | Hex anchor | Visual mood |
|---|---|---|---|
| **曹魏 Wèi** | Water → **Black / dark-jade** (黑) | `#1E2530` deep inkstone / `#3A4055` slate | Cold imperial gravity, the power of state machinery |
| **蜀汉 Shǔ** | Fire → **Vermilion / cinnabar** (朱) | `#B0411C` cinnabar / `#7E2A12` deep | Idealistic, fiery loyalty, the Hàn-loyal cause |
| **东吴 Wú** | Wood → **Jade-green / azurite** (青) | `#2F6E5E` jade / `#1D4F5E` green-azure | Riparian, riverine, fertile south-east |

These three colours, suffused across our dark-Míng-silk UI ground, form the visual heart of the app — the same way the three kingdoms form the political heart of the novel.

### 1.6 Gongbi Heavy-Colour Painting (工笔重彩) — Art Style Reference

This is a deliberate differentiator. The bulk of sibling storybook apps (`jade-rabbit`, `magic-paintbrush`, `hua-mulan`, `nuwa-mending-sky`, `pangu-story`) use a **shuimo ink-wash (水墨写意)** style — airy, misty, generous blank space. Our app, like `nezha`, uses **gongbi heavy-colour (工笔重彩)** for the illustrations — a wholly distinct visual grammar that suits the war-torn narrative density of *Three Kingdoms*:

**Gongbi (工笔 — "meticulous brush") core principles:**
- **Precise, controlled outlines** — every figure, banner, wave, and cloud is drawn with fine, deliberate brushstrokes of uniform weight; no expressive line variation as in shuimo
- **Layered mineral-colour washes** — thin, translucent layers (三矾九染 — "three alum, nine dyeings") build luminous, jewel-like colour that glows from within on silk
- **Narrative / figural subjects** — gongbi historically served court painting and illustrated-fiction plates; it depicts people, armour, architecture, and battle scenes with the clarity needed to tell a story
- **Fine decorative detail** — armour rivets, banner script, wave-foam, horse-caparison stitching, all rendered individually
- **Full-scene saturation** — gongbi heavy-colour fills the entire composition; negative space is used intentionally, never as the default

**What this means for our image prompts:**
- Each prompt calls for **"gongbi heavy-colour style, meticulous fine brushwork, layered mineral pigments on silk, rich saturated colour, Míng-dynasty 三国 illustration tradition"** — NOT "ink-wash" or "shuimo" or "leave plenty of blank space"
- Scenes are **densely composed and richly coloured**, like illuminated Míng woodblock battle-plates
- **Three-kingdoms colour anchor per scene**: Wèi → ink-black banners and bronze armour; Shǔ → cinnabar banners and jade-green plum-blossom; Wú → jade-and-azurite river tone. Each chapter illustration is colour-cast to its dominant kingdom/tension.

**Historical precedents to evoke in prompts:**
- The **1522 Jiājìng-era (嘉靖) woodblock edition** of *Sanguo Yanyi* — the earliest surviving illustrated edition; its 战图 (battle illustrations) are the foundational visual canon
- **Ming-dynasty gongbi court figure painting** — generals in landscape, banners and horses, court robes in layered mineral colour
- The **Tang-dynasty *Thirteen Emperors Scroll* (历代帝王图, Yán Lìběn)** — the canonical image of emperors such as Sūn Quán and Liú Bèi as preserved in museum collections (cf. TheCollector source used in research)
- The monumental **long-corridor (长廊) painting of "Cáo Cāo reciting a poem at Red Cliffs"** at the Forbidden City / Summer Palace — a canonical Míng-Qīng gongbi treatment of the most famous scene in the novel

### 1.7 Verification of Build Tooling

All confirmed available on this machine (verified by reference projects `~/Projects/nezha/`, `~/Projects/magic-paintbrush/`, `~/Projects/hua-mulan/`):
- **MiMo TTS** (`MIMO_API_KEY` in `~/.pi/agent/.env`) → confirmed working for:
  - Mandarin narration voice **`冰糖`** (female, gravitas) with a **0.95** speed (5% slowed) — the recommended voice for classical storytelling per the MiMo skill
  - English narration voice **`Milo`** (male, deep, authority) at **1.0** — for an epic-class register matching the novel's tone
- **Cloudflare Workers AI** credentials (`CLOUDFLARE_ID`, `CLOUDFLARE_API_KEY`) → **`@cf/black-forest-labs/flux-1-schnell`** (1024×768, 4 steps, ~173/day free) confirmed available
- **Reference architecture** from `~/Projects/nezha/` provides the proven high-school audience scaffold (`index.html` + `js/story-data.js` + `js/app.js` + `css/style.css` + `generate-audio.py` using MiMo + `generate-images.py` using Cloudflare FLUX with gongbi heavy-colour prompts). We adapt and extend that exact pattern.

> **Note on the user's requirement #7 (MiMo TTS).** The `nezha` reference project uses Edge TTS; this project will instead use **MiMo TTS** exactly as the user explicitly requested, via the proven `generate-audio.py` pattern documented in the `mimo-tts` skill (chat-completions API, user-message = style, assistant-message = text, output MP3). The nezha project's audio script structure is reused for the parsing/idempotent/skip-existing logic; only the TTS backend is swapped to MiMo.

---

## 2. Story Adaptation — 8 Chapters for High-School Students

### Audience calibration

The user specified **high-school students**. Per the precedent set by `nezha`, our text will:
- Use **longer, more complex sentences** — compound and complex structures, subordinate clauses, causal and concessive connectives
- Employ **richer vocabulary** — stratagem (谋略), legitimacy (正统), mandate (天命), loyalty (忠义), expeditions (北伐), usurp (篡位), exhaust (力竭)
- Grapple with **moral ambiguity** — Cáo Cāo is neither villain nor hero but a "capable minister in peace, unscrupulous hero in chaos"; the tension between 忠 (loyalty) and 义 (righteousness) drives the novel; victory and defeat both carry cost
- Include **cultural context cues** — references to 黄巾起义, 董卓乱政, 桃园结义, 三顾茅庐, 赤壁, 六出祁山, 夷陵, 五丈原, 司马代魏 — without over-explaining, trusting the reader's background and rewarding deeper reading
- Allow **thematic depth** — the meaning of legitimacy (正统), the cost of ambition, the loneliness of power, the tragedy of genius dying unfinished, the cyclical law of Chinese history (分久必合，合久必分)

### Chapter table (8 chapters)

The novel's arc divides naturally into an **8-beat** rhythm (matching the proven chapter count of `nezha`): the fallmate oath → the tyrant → the recruit → the pivot battle → the kingdoms form → the breach of brotherhood → the unfinished campaign → the closing law of history.

| # | English Title | 中文标题 | Pinyin | Illustration scene | Key theme |
|---|---|---|---|---|---|
| **1** | Oath in the Peach Garden | 桃园三结义 | Táo Yuán Sān Jié Yì | A blossoming peach orchard at sunset: three men kneel before an altar of incense and a bronze sacrificial vessel (鼎); Liú Bèi (centre, calm faced, in humble robes) flanked by the giant Zhāng Fēi (left, spear grounded) and red-faced long-bearded Guān Yǔ (right, Green Dragon Crescent Blade); a banner behind reads "上报国家，下安黎庶" in seal-script; **gongbi**: every peach-blossom petal and robe-fold meticulously painted, pale-cinnabar blossom-cloud above, warm earth below, a sense of solemn founding moment | Oath, founding fraternity |
| **2** | The Tyrant Burns Luoyang | 董卓焚洛阳 | Dǒng Zhuō Fén Luò Yáng | The Hàn capital in flames at night: the tyrant Dǒng Zhuō (massive, armored, scarlet face) atop a war-chariot ordering the city's burning; refugees flee through the smoke; the imperial palace (汉宫) consumed by cinnabar and gold flame; the child emperor carried on a minister's back; **gongbi**: full-night composition, ink-black smoke, cinnabar fire, gold imperial roofs, every roof-tile and torch painted; chaos as colour | Collapse, the cost of power |
| **3** | Three Visits to the Thatched Cottage | 三顾茅庐 | Sān Gù Máo Lú | Deep winter snow in a quiet mountain thatched hermitage (隆中): Liú Bèi in humble plain robes, two followers standing respectfully outside in the snow; inside, Zhūgě Liàng on a straw mat, calm, a feather fan barely suggested, a crane-patterned screen behind; plum-blossom branch at the window; **gongbi**: warm interior cool exterior contrast, jade-green pine and pale plum on white snow, restrained palette of ink, jade, and white silk, the calm within cold | Patience, the cost of wisdom |
| **4** | The Longzhong Plan | 隆中对 | Lóng Zhōng Duì | Inside the thatched cottage by candlelight: Zhūgě Liàng and Liú Bèi seated opposite across a low table on which lies an unrolled bamboo-strip map of China; Zhūgě's finger traces the tripartite division — pointing at Wèi (north), Shǔ (west), Wú (east); outside the window, the moonlit mountains of Lóngzhōng; **gongbi**: deep-blue night light, gold candle-glow on the map, every character and mountain-line on the map painted; the moment of vision crystallized | Vision, the architecture of the future |
| **5** | The Fire at Red Cliffs | 赤壁之火 | Chì Bì Zhī Huǒ | The great naval battle at night on the Yangtze (长江): Cáo Cāo's chained iron-clad fleet in the foreground, illuminated by erupting walls of cinnabar flame; fire-ships crashing the line; allied banners (Shǔ vermilion + Wú jade) on the opposite bank; the eastern wind visible as streaked orange particle trails; high above, a narrow cliff-side ceremony-platform where a lone feather-fan figure (Zhūgě Liàng) gestures toward the sky; **gongbi**: the most densely painted scene — every sail, wave-crest, flame-tongue and banner-figure individually rendered; cinnabar + ink-black + gold dominate; the novel's pivot point rendered at full saturation | Alliance, how the weak defeat the strong |
| **6** | Loyalty and Loss — Guān Yǔ at Mài Chéng | 败走麦城 | Bài Zǒu Mài Chéng | A frozen, snowbound mountain pass at dawn: the great general Guān Yǔ — Green Dragon Crescent Blade broken, green robe tattered, white horse wounded — stands alone; in the distance, Wú banners (jade-green) closing in; baskets of snow on the pines; in the foreground, an abandoned Shǔ-supply cart overturned; the mood is one of tragedy and dignified solitude, no gore; **gongbi**: white-on-jade winter palette, cinnabar only for the wounded horse and the lone fading Shǔ banner, every pine-needle and armour-segment painted; the most emotionally devastating plate | Loyalty, the cost of betrayal |
| **7** | The Exhausted Strategist — Wǔzhāngyuán | 星落五丈原 | Xīng Luò Wǔ Zhāng Yuán | An autumn night in a military command tent on the windswept plateau of Wǔzhāngyuán: the dying strategist Zhūgě Liàng, seated upright at his desk covered in bamboo-slip dispatches, a feather fan at rest; the Northern Expedition banners (Shǔ vermilion) hang limp outside the tent; his officers weep silently at the threshold; above the tent, a single falling star (将星陨落) streaks across a deep-blue autumn sky toward the western hills; **gongbi**: deep indigo night, gold lamp-glow within the tent, cinnabar banners dimmed; every banner-figure, lamp-bracket and bamboo-strip painted; restrained grief, no spectacle | Duty, genius unfinished (出师未捷身先死) |
| **8** | The Law of History — Three Houses Return to Jìn | 三家归晋 | Sān Jiā Guī Jìn | A grand closing tableau: the great bronze tripod (鼎) of the Hàn realm standing under a vast empty sky; banners of all three fallen kingdoms — Wèi (black), Shǔ (vermilion), Wú (jade) — lie folded in a ceremonial arrangement at its base; a distant mounted standard of the Sīmǎ / Jìn dynasty rises beyond the mountains; in the foreground an open bamboo-slip scroll with the novel's opening characters "话说天下大势" visible in seal-script; the palette is *all three kingdom colours resolved into a single unified gold-Míng-evening light*; doves wheel once in the sky; **gongbi**: sunset-dominant, gold-cinnabar-jade trichrome harmony, three-kingdom crests woven subtly into the bronze's surface decoration; the culminating image of accommodation, history's long breath | The cyclical law of all Chinese empire (分久必合，合久必分) |

> *Chapter count = 8* — matching the proven rhythm of `nezha`: oath/origin → collapse → recruit → plan/turning → climax battle → loss → death of the hero → the closing resolution.

---

## 3. Frontend — Design & UX

### 3.0 Theme — Why this UI is distinct from the sibling apps

Every sibling storybook in the family has its own visual identity, all built on a shared HTML/CSS/JS scaffold. Here is how *Three Kingdoms* is unique:

| Design axis | ⚡ Nezha (closest sibling) | 🏮 Romance of the Three Kingdoms (this app) |
|---|---|---|
| **Art style** | Gongbi heavy-colour — Shang dynasty spirits/dragons | **Gongbi heavy-colour (工笔重彩) — Míng-dynasty 三国 battle-plate tradition**; denser, earthier, more figural; armies, banners, landscape |
| **Palette anchor** | Five sacred colours on dark silk ground | **Trichrome kingdom palette — inkstone-black (Wèi) + cinnabar (Shǔ) + jade-green/azure (Wú) — on a deep Míng-silk ground**, with gold as the unifier (the imperial seal) |
| **Era reference** | Shang dynasty setting + Míng illustration tradition | **Late Eastern Hàn / 三国 setting + Míng-dynasty (1522 Jiājìng) woodblock-illustration tradition** — the era of the canonical *Sanguo Yanyi* illustrations |
| **Mood register** | Dramatic, intense, morally raw | **Epic, dignified, morally complex — the historical register**; grander and more melancholy than any sibling; the "law of history" is the closing emotional beat |
| **Opening screen** | A great crimson lotus blooming in darkness | **A great bronze tripod (鼎) shimmering into view, three-fold shadow splitting into the three kingdom colours (Wèi-black / Shǔ-cinnabar / Wú-jade) cascading like banners; the imperial seal (玉玺) settles above the title; CTA reads "开卷 / Open the Scroll"** |
| **Progress indicator** | Tide line (wave-crest bar) | **Tripod-fill (问鼎)** — a horizontal bronze-tripod-shaped progress bar in the top nav; as chapters are visited, the incense-smoke within it fills left-to-right, kingdom colour coded per chapter |
| **Particle signature** | Rising fire-embers + falling lotus petals | **Drifting plum-blossom petals + wind-blown banner-script fragments** — pale-cinnabar plum petals drift downward, inked seal-script characters (忠, 义, 智, 仁, 勇) drift upward as if breathed off old scrolls; density rises during chapters 5–7 (the tragic core) |
| **Audio console** | Tidal drum (潮鼓) — dragon-scale | **"Debate-Drum (战鼓 / 擂鼓)"** — a dark horizontal bar styled as a Han-dynasty war-drum with bronze-rivet texture; the playhead is a glowing vermilion drumstick-tip that rolls left→right; subtle Han-bronze-pattern inlay |
| **Chapter divider** | Cinnabar lotus petal | **A single bronze ritual-tripod (鼎) icon** — the recurring "state / legitimacy" symbol; stamped flat between content blocks |
| **Typography** | Cinzel + Noto Serif SC + Ma Shan Zheng | **Cormorant Garamond (English — classical, slender, Eastern-adapted Roman serif; pairs naturally with vertical Hanzi) + Noto Serif SC + Ma Shan Zheng (Chinese brushy headings) + ZCOOL XiaoWei (for seal-script-feel accent)** — Ma Shan Zheng's brush energy for chapter Hanzi headings; ZCOOL XiaoWei for the seal-feel of title ornament and divider labels |
| **Unique UI element** | "Three Heads, Six Arms" power indicator | **"Three Kingdoms" indicator** — three small kingdom crests (Wèi / Shǔ / Wú) light up in the header as chapters are read; on completing all 8 chapters, the three crests merge into a single gold Hàn-imperial-seal octave as a completion reward, and the background subtly shifts to a unified gold-evening light — the kingdom-metaphor's resolution |

**Three design principles unique to 三国演义:**
1. **Trichrome discipline** — every chapter's illustration, banner, badge, and divider is colour-cast to its dominant kingdom tension (Wèi / Shǔ / Wú); across the whole app, no fourth primary hue is allowed in. This is the **五行 / Five-Elements mapping** made literal.
2. **Gongbi art-direction for illustrations only** — the UI chrome (controls, dividers, nav) is clean, dark-silk minimal, but the *illustrations themselves* are densely-painted Míng woodblock-plate gongbi — modern interface containing ancient art, the foreground/background dualism that has worked so well in `nezha`.
3. **The bronze tripod (鼎) as recurring motif** — the word 问鼎 ("to ask the weight of the cauldron") historically means *to claim the throne*. Every kingdom in the novel is in effect vying for the Hàn-realm's bronze tripod; the recurring 鼎 icon throughout our UI makes the novel's central political logic physically present in the interface.

### 3.1 Visual atmosphere

- **Drifting plum-blossom petals + floating seal-script characters** — pale-cinnabar plum petals drift downward; faded seal-script characters (忠 / 义 / 智 / 仁 / 勇) drift gently upward as if breathed off an old scroll; density subtly increases through chapter 5–7 (the tragic core) and softens at chapter 8 (resolution)
- **Gongbi silk-texture overlay** — a very low-opacity SVG silk-weave pattern over every illustration frame, so the painted plates read as *on silk*, not *on screen*
- **Dark Míng-silk ground** — like `nezha`'s dark ground, the dark silk makes the saturated gongbi colours *glow*, the way museum cabinets light Míng plate-paintings

### 3.2 Decorative elements

- A vertical **gold seal block (玉玺 / 印章)** beside the title reading 三国 or 蜀·魏·吴 in seal-script (篆书) feel
- **Bronze ritual-tripod (鼎) border motifs** around illustration frames — Hàn-dynasty bronze patterns (rú-wén 乳纹, cloud-and-thunder 回纹) instead of ornamental scroll-borders
- **Han-war-drum texture** on the audio-console bar
- **Bronze-tripod divider** between content blocks — a single stylised 鼎 glyph, not a flower sprig
- **Gold plum-blossom (金梅)** accent on the current chapter badge — Shǔ's emblem flower

### 3.3 Layout per chapter

```
[ Chapter badge:  "Chapter 5 · 第五章" ]                      ← gold plum-blossom on badge
[ Illustration frame — gongbi heavy-colour image, bronze-tripod-border, dark silk surround ]
      ↳ on enter: kingdom-coloured glow pulse radiates from the illustration's centre, then settles
[ Chapter titles: English / Hanzi / Pinyin ]
[ Per-chapter mini play button + small duration readout ]
[ ───────  🏯  bronze tripod (鼎) divider  ─────── ]
[ Content EN block:   <p>…English narration (high-school level)…</p> ]
[ Content ZH blocks (CSS grid, 2 columns, line-aligned):
     col 1 .zh-text      …Hanzi…      (row 1)
     col 2 .pinyin-line  …pinyin…     (row 1) ]
[ optional: cultural-context annotation block for high-school students
     — e.g. "董卓 burned Luoyang in 190 CE, forcing the court to move the capital to Cháng'ān;
             this is one of the most cited acts of tyranny in late Hàn history." ]
```

### 3.4 Controls (header)

1. **Language toggle** — `EN | 中文` segmented control styled as two slim jade tablets. Switching mid-play swaps the audio track and continues from the *same timestamp* (same logic as `nezha`).
2. **Auto-play toggle** — a Han war-drum icon labelled "Auto" (擂鼓 / AUTO). When on, the next chapter auto-advances ~1.2s after audio ends.
3. **Tripod-fill progress (问鼎)** — a horizontal tripod-shaped progress bar at the top of the nav; the incense-smoke within fills left-to-right as chapters are visited; the current-position marker glows in the chapter's kingdom colour.
4. **Chapter tray** — 8 small chips in a row (styled as miniature bronze tripod-glyphs); the current one glows gold; visited ones adopt their chapter's kingdom colour; unvisited ones remain dark outline.
5. **Keyboard**: `← →` navigate · `Space` play/pause · `A` toggle autoplay.

### 3.5 Fixed-bottom audio console — "the Debate-Drum (战鼓 / 擂鼓)"

A persistent horizontal bar styled as a dark Hàn war-drum with bronze-rivet texture: a bright **vermilion drumstick-tip** rolls left→right as audio plays; the bar carries faint Hàn-bronze 回纹 inlay; tapping the bar seeks. Volume slider hidden by default, revealed on hover. Labels show the current chapter in EN+ZH and the active voice (Milo / 冰糖).

### 3.6 Behaviour requirements satisfied (the user's ten requirements)

| # | User requirement | Plan reference |
|---|---|---|
| 1 | Research the folktale 三国演义 | §1 — full research summary with sources |
| 2 | Create a web app around the folktale | SPEC.md §3–§6 — index.html + js/ + css/ + scripts, static SPA per the nezha scaffold |
| 3 | Aimed at high-school students | §2 audience calibration + design vocabulary/typography/morally-complex register |
| 4 | Tale told in both English and Chinese | story-data.js with `{en, zh}` per chapter; language toggle swaps both text and audio |
| 5 | Chinese page includes a separate block of pinyin | story-data.js has `pinyin` field; layout uses two siblings `.zh-text` + `.pinyin-line` in a 2-col CSS grid — *a separate block, NOT ruby* |
| 7 | Pre-recorded MP3 per page using MiMo TTS | SPEC.md §4 — generate-audio.py calls MiMo; EN = Milo at 1.0; ZH = 冰糖 at 0.95 |
| 9 | Traditional Chinese design + colour philosophy for 三国演义 | §1.5 + §3 — 五行 trichrome kingdom palette (Wèi water→black, Shǔ fire→cinnabar, Wú wood→jade) on Míng-silk dark ground; 鼎 tripod motif; 阴阳 balance through chapter pacing; cultural-taboo-checked |
| 10 | Illustration art = Chinese gongbi painting, via cloudflare-images | SPEC.md §3 — Cloudflare FLUX with gongbi heavy-colour prefix; 8 chapter illustrations |
| (Spec only) | Write the plan and spec; do not build | §0 above |

---

## 4. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **MiMo TTS rate-limited or 402** | 1s delay between requests; check key before batch; if 402 returned, surface a clear error and pause mid-batch — audio is idempotent so user can top-up credits and re-run |
| **MiMo voice not-quite-right** (冰糖/Milo chosen blind at spec time) | Build phase will A/B test 冰糖 + Milo against 白桦 + Dean; spec defaults to 冰糖 + Milo (the skill's recommended storytelling pair), with documented alternatives |
| **FLUX drifts to shuimo ink-wash instead of gongbi** | Strong prefix (SPEC.md §3.2) anchored on "gongbi heavy-colour, Míng 16th-century 三国 woodblock 战图, late Hàn armour, meticulous fine brushwork, mineral pigments on silk" — every prompt opens with this; duds are regenerated |
| **FLUX struggles to render three-banner scenes at 1024×768** (Red Cliffs has the most figures) | Add "masterpiece quality, balanced composition, clear focal point" to scene prompt; allow up to 2 re-generation attempts per illustration; acceptable to crop, not to mistake the scene |
| **Three-kingdoms trichrome may visually conflict** if used at equal saturation | Per chapter, *one* kingdom colour dominates; the other two appear as banners/accents. Gold unifies. This is the 五行 generative-cycle logic (Water→Wood→Fire→…) encoded visually |
| **Cultural taboos** (per traditional-Chinese-design skill) | ◆ No green hats anywhere (Wú's green is banner-green not headwear-green) ◆ No red-ink names (Shǔ's vermilion distinguishes banners/seals, not personal-name calligraphy) ◆ Implied mourning scenes (ch 6, 7) handled with restrained dignity, no celebratory red |
| **Pinyin accuracy** | Hand-author and proofread each pinyin block against the Hanzi; use `pypinyin` for sanity cross-check; mark any uncertain tones before commit |
| **Dark silk ground readability** | High contrast: `--chalk-white: #EBE7DC` on `--silk-dark: #1A1A22`; verify WCAG AA at body sizes; test in mobile bright light |
| **The novel is *history* more than *folktale*** | Acknowledge this explicitly in §1.1 and in the README; treat the blend 七分真实/三分虚构 as a high-school-appropriate teaching point |
| **The novel's length (98 chapters beyond our 8)** | Our 8-chapter adaptation is explicitly an *abridgement* — note this in the README and in chapter 8's closing annotation |

---

## 5. Out-of-scope (for now)

- Character-by-character ruby (annotation) pinyin — the requirement explicitly specifies a *separate block* of pinyin, which is what we build
- An interactive *stratagem mini-game* (e.g. "borrowing arrows", "Borrowing the east wind") — out of scope; the audio + gongbi illustrations carry the immersion
- The full 120 chapters — our 8-chapter arc is an explicit abridgement for high-school readers; alternative abridgements or an unabridged edition are not produced here
- Translations beyond English / Mandarin
- Server-side hosting — static GitHub Pages only
- The 2010 / 1994 *Three Kingdoms* television adaptations' specific actor likeness — we illustrate freely per the gongbi art style, not from those filmed adaptations
- Modern 三国 video games (Koei Tecmo's *Romance of the Three Kingdoms* series) — out of scope; the canonical literary / woodblock-illustration tradition is our reference
- Background ambient sounds / music — sibling apps keep the screen silent except for narration; we follow that precedent for parity
- Character family-tree visualisations, timeline visualisations, or map interactions — links in the README will point readers to Wikipedia's existing interactive timelines

---

## 6. Glossary of Key Chinese Terms

| Term (Hanzi) | Pinyin | English | Notes |
|---|---|---|---|
| 三国演义 | Sān Guó Yǎn Yì | Romance of the Three Kingdoms | The novel; one of China's Four Great Classical Novels (四大名著) |
| 罗贯中 | Luó Guànzhōng | Luo Guanzhong | Authorship attributed; late Yuán / early Míng |
| 分久必合，合久必分 | Fēn jiǔ bì hé, hé jiǔ bì fēn | "Long divided, must unite; long united, must divide" | The novel's famous opening law of history |
| 桃园结义 | Táo Yuán Jié Yì | Oath of the Peach Garden | Ch 1; fictional but iconic |
| 三顾茅庐 | Sān Gù Máolú | Three visits to the thatched cottage | Ch 3–4; Liú Bèi recruits Zhūgě Liàng |
| 隆中对 | Lóng Zhōng Duì | The Longzhong Plan | Ch 4; the tripartite-strategy speech |
| 赤壁之战 | Chì Bì Zhī Zhàn | Battle of Red Cliffs | Ch 5; winter 208–209 CE; the novel's pivot |
| 草船借箭 | Cǎo Chuán Jiè Jiàn | Borrowing arrows with straw boats | The famous Red Cliffs legend (Romance only) |
| 借东风 | Jiè Dōng Fēng | Summoning the east wind | The famous Red Cliffs legend (Romance only) |
| 鞠躬尽瘁，死而后已 | Jū Gōng Jìn Cuì, Sǐ Ér Hòu Yǐ | "Bend to the task till death" | Zhūgě Liàng's oath from his 出师表 (Memorial on Taking the Field) |
| 出师未捷身先死 | Chū Shī Wèi Jié Shēn Xiān Sǐ | "He died before his undertaking was complete" | Dù Fǔ's line about Zhūgě Liàng; the moral of Ch 7 |
| 卧龙 | Wò Lóng | The Sleeping/Crouching Dragon | Zhūgě Liàng's sobriquet |
| 五丈原 | Wǔ Zhāng Yuán | Wuzhangyuan plateau | Where Zhūgě Liàng died in 234 CE |
| 夷陵之战 / 猇亭之战 | Yí Líng Zhī Zhàn / Xiāo Tíng Zhī Zhàn | Battle of Yiling / Xiaoting | Liú Bèi's disastrous revenge attack on Wú in 222 CE |
| 鼎 | Dǐng | Bronze ritual tripod | *wèn dǐng* (问鼎) = "to claim the throne"; our recurring UI motif |
| 玉玺 | Yù Xǐ | Imperial Seal of the Realm | The legitimacy motif; our title ornament |
| 工笔重彩 | Gōngbǐ Zhòngcǎi | Gongbi heavy-colour painting | Our illustration art style |
| 三家归晋 | Sān Jiā Guī Jìn | "The Three Houses return to Jin" | The novel's closing event (280 CE) |
| 曹魏 / 蜀汉 / 东吴 | Cáo Wèi / Shǔ Hàn / Dōng Wú | Cao-Wei / Shu-Han / Eastern Wu | The three kingdoms; Wèi=water/black, Shǔ=fire/cinnabar, Wú=wood/jade |
| 五行 | Wǔ Xíng | The Five Elements | The traditional-Chinese-design colour-philosophy foundation for our trichrome kingdom palette |

---

## 7. Sources Consulted (research provenance)

- **Wikipedia** — *Romance of the Three Kingdoms* (en.wikipedia.org/wiki/Romance_of_the_Three_Kingdoms): authorship, dating, plot structure, character roster, the 三分真实/七分虚构 framing
- **Wikipedia** — *Oath of the Peach Garden* (en.wikipedia.org/wiki/Oath_of_the_Peach_Garden): the oath's text, the three brothers' order of seniority, the historicity debate
- **TheCollector** — *Battle of Red Cliffs* (thecollector.com/battle-red-cliffs, by Jimmy Chen): chronology of the Hàn collapse, Cáo Cāo's northern consolidation (Guandu 200 CE), the Sun family's Jiangdong rise, the Zhōu Yú–Zhūgě Liàng coalition, the chained ships / straw-boat arrows / eastern wind legends, the eventual Wèi→Jìn succession (Sīmǎ Yán, 266 / 280 CE)
- **ByArcadia** — *Classical Chinese Novels 101: Romance of the Three Kingdoms* (byarcadia.org): high-level thematic placement among China's Four Great Classical Novels
- **Britannica** — *Romance of the Three Kingdoms* — attempted fetch, returned HTTP 403; the source was replaced by Wikipedia's coverage with cross-checks from TheCollector
- **Skill: traditional-Chinese-design** (`~/.pi/agent/skills/traditional-chinese-design/SKILL.md`): the 五行 (Wu Xing) colour-and-element mapping, 阴阳 balance guidance, cultural-taboo checklist that informed §1.5 / §3 / §4
- **Skill: mimo-tts** (`~/.pi/agent/skills/mimo-tts/SKILL.md`): voice table, chat-completions API shape, speed parameter, error surfaces — all informing SPEC.md §4
- **Skill: cloudflare-images** (`~/.pi/agent/skills/cloudflare-images/SKILL.md`): flux-1-schnell default model + JSON payload shape + retry logic informing SPEC.md §3
- **Reference project: nezha** (`~/Projects/nezha/`): the proven high-school-audience bilingual+pinyin webstorybook scaffold used as the structural model for this app

---

*This plan is the source of truth for what we are building and why. For the technical specification of how to build it, see [`SPEC.md`](./SPEC.md).*
*Implementation will follow the execution order in SPEC.md §5, commencing only after both documents are approved.*
