#!/usr/bin/env python3
"""
Generate gongbi heavy-colour (工笔重彩) painting illustrations for 三国演义.
Uses Cloudflare Workers AI (FLUX-1-schnell) with Míng-dynasty 三国 prompts.
"""
import os
import sys
import base64
import time
import requests
from pathlib import Path

# Load Cloudflare credentials
env_path = Path.home() / ".pi" / "agent" / ".env"
if env_path.exists():
    with open(env_path) as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, val = line.split("=", 1)
                os.environ[key.strip()] = val.strip().strip('"')

ACCOUNT_ID = os.environ.get("CLOUDFLARE_ID", "")
API_KEY    = os.environ.get("CLOUDFLARE_API_KEY", "")

if not ACCOUNT_ID or not API_KEY:
    print("❌ Cloudflare credentials not found in ~/.pi/agent/.env", file=sys.stderr)
    sys.exit(1)

API_URL = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell"

# ─── Shared style prefix ────────────────────────────────
STYLE = (
    "Chinese gongbi heavy-colour painting (工笔重彩画), "
    "meticulous fine brushwork, layered mineral pigments on sized silk, "
    "rich saturated jewel-like colour, precise controlled outlines, "
    "Míng-dynasty 三国 illustration tradition, "
    "16th-century Jiājìng-era woodblock 战图 aesthetic, "
    "late Hàn dynasty armour and court dress, "
    "deep inkstone-black, cinnabar-red, jade-green, "
    "gold accents on dark silk ground, "
    "dramatic narrative battle composition, masterpiece quality, "
    "balanced composition, clear focal point."
)

# ─── Per-chapter illustration prompts ────────────────────
SCENES = {
    1: (
        "A blossoming peach orchard at sunset: "
        "three men kneeling before an altar of incense and a small bronze sacrificial tripod (鼎); "
        "the one in the centre is calm-faced, in plain humble robes (Liú Bèi); "
        "to his left a giant black-bearded warrior with a 1.8-zhang lance grounded at his side (Zhāng Fēi); "
        "to his right a red-faced long-bearded general in green silk robe holding the Green Dragon Crescent Blade (Guān Yǔ); "
        "smoke rising from the altar; a wooden banner behind reads 上报国家下安黎庶 in seal-script characters; "
        "pale-cinnabar peach-blossoms thick in the upper boughs; warm terracotta earth below; "
        "the solemn founding moment of a brotherhood; meticulously painted peach petals and robe-folds."
    ),
    2: (
        "The Hàn imperial capital of Luoyang in flames at night: "
        "the tyrant Dǒng Zhuō — a massive scarlet-faced armoured warlord atop a war-chariot, ordering the burning; "
        "civilian refugees fleeing through ink-black smoke; "
        "the imperial palace consumed by cinnabar and gold flame; "
        "a young child-emperor carried on a minister's back; "
        "charred roof-tiles raining; torches and banners of a withdrawing army in the foreground; "
        "full-night composition; ink-black smoke, cinnabar fire, gold imperial roofs, "
        "every roof-tile and torch meticulously painted; chaos rendered as colour."
    ),
    3: (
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
    4: (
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
    5: (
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
    6: (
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
    7: (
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
    8: (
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
    )
}

MAX_RETRIES = 3
RETRY_DELAY = 8


def generate_image(prompt, output_path):
    """Generate an image using Cloudflare AI FLUX model with retries."""
    payload = {
        "prompt":     STYLE + ", " + prompt,
        "width":      1024,
        "height":     768,
        "num_steps":  4,
        "guidance":   7.5
    }
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type":  "application/json"
    }

    for attempt in range(1, MAX_RETRIES + 1):
        try:
            print(f"  🎨 Attempt {attempt}/{MAX_RETRIES} — requesting image…")
            resp = requests.post(API_URL, headers=headers, json=payload, timeout=180)
            resp.raise_for_status()
            data = resp.json()

            if "result" in data and "image" in data["result"]:
                img_bytes = base64.b64decode(data["result"]["image"])
                with open(output_path, "wb") as f:
                    f.write(img_bytes)
                print(f"  ✅ Saved {output_path.name} ({len(img_bytes)//1024} KB)")
                return True
            else:
                print(f"  ⚠️  Unexpected response: {str(data)[:200]}")

        except requests.exceptions.HTTPError as e:
            status = e.response.status_code if e.response else 0
            if status == 429:
                wait = RETRY_DELAY * attempt
                print(f"  ⏳ Rate-limited (429). Waiting {wait}s…")
                time.sleep(wait)
                continue
            print(f"  ❌ HTTP {status}: {e}")
        except requests.exceptions.Timeout:
            print(f"  ⏰ Timeout on attempt {attempt}")
        except Exception as e:
            print(f"  ❌ Error: {e}")

        if attempt < MAX_RETRIES:
            print(f"  ⏳ Retrying in {RETRY_DELAY}s…")
            time.sleep(RETRY_DELAY)

    return False


def main():
    output_dir = Path("images/raw")
    output_dir.mkdir(parents=True, exist_ok=True)

    print("=" * 60)
    print("🎨 三国演义 — Image Generation (FLUX-1-schnell)")
    print("=" * 60)
    print(f"📁 Output: {output_dir.absolute()}")
    print(f"🎯 Model:  @cf/black-forest-labs/flux-1-schnell")
    print(f"🖌️  Style:  Gongbi heavy-colour (工笔重彩)")
    print()

    success = 0
    total = len(SCENES)

    for ch_num in sorted(SCENES):
        prompt = SCENES[ch_num]
        out = output_dir / f"chapter-{ch_num}.webp"

        if out.exists():
            sz = out.stat().st_size // 1024
            print(f"⏭️  Chapter {ch_num} — already exists ({sz} KB)")
            success += 1
            continue

        print(f"\n📖 Chapter {ch_num}/{total}: Generating…")
        if generate_image(prompt, out):
            success += 1
        else:
            print(f"  ❌ FAILED for chapter {ch_num}")

    print(f"\n{'='*60}")
    print(f"✅ Done: {success}/{total} images generated")
    print(f"{'='*60}")

    # Copy raw → images/ (final serving dir)
    final_dir = Path("images")
    for webp in output_dir.glob("chapter-*.webp"):
        dest = final_dir / webp.name
        if not dest.exists():
            import shutil
            shutil.copy2(webp, dest)
            print(f"📋 Copied {webp.name} → images/")

    return success == total


if __name__ == "__main__":
    ok = main()
    sys.exit(0 if ok else 1)
