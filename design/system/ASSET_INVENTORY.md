# WorkRadar V4.1 — Asset Inventory & Provenance

## 1. Fictional Portrait Assets (7 Distinct Synthetic Portraits)
All portraits are AI-generated synthetic images stored locally under `images/` and added to the canvas as exportable `image` nodes. Zero real employee photographs are used.

| Filename | Fictional Persona | Role in Demo | Source & Rights |
| :--- | :--- | :--- | :--- |
| `images/avatar_jordan.jpg` | Jordan Taylor | Manager (Header & Briefing) | Synthetic AI portrait (`generate-image`), local demo use only |
| `images/avatar_kenji.jpg` | Kenji Sato | Platform Systems (`DEMO-402`) | Synthetic AI portrait (`generate-image`), local demo use only |
| `images/avatar_marcus.jpg` | Marcus Chen | Mobile Engineering (`DEMO-398`) | Synthetic AI portrait (`generate-image`), local demo use only |
| `images/avatar_sara.jpg` | Sara Al-Mansoor | Product Design (`DEMO-391`) | Synthetic AI portrait (`generate-image`), local demo use only |
| `images/avatar_elena.jpg` | Elena Rostova | User Research (`DEMO-385`) | Synthetic AI portrait (`generate-image`), local demo use only |
| `images/avatar_devon.jpg` | Devon Brooks | Data Analytics (`DEMO-374`) | Synthetic AI portrait (`generate-image`), local demo use only |
| `images/avatar_maya.jpg` | Maya Patel | API Docs (`DEMO-360`) | Synthetic AI portrait (`generate-image`), local demo use only |

## 2. Radar Companion SVG Assets (7 States)
- `images/radar_default.svg` — Default / Focused Radar
- `images/radar_scanning.svg` — Scanning Radar
- `images/radar_briefing_ready.svg` — Briefing-Ready Radar
- `images/radar_loading.svg` — Loading Radar
- `images/radar_empty.svg` — Empty-State Radar
- `images/radar_error.svg` — Error-Recovery Radar
- `images/radar_unavailable.svg` — AI-Unavailable Radar

## 3. External CDN Dependencies (Bundle Locally for Production)
- `https://cdn.tailwindcss.com?plugins=forms,container-queries`
- `https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&family=Geist+Mono:wght@500;600&display=swap`
- `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block`
