# Asset Licenses Registry

كل أصل بصري أو صوتي يُسجَّل هنا قبل استخدامه.

## Logical IDs used in storyboard.json

| ID | Kind | Source | License | Used in |
|----|------|--------|---------|---------|
| texture_skin | visual procedural vector texture | procedural | project-owned | perfume-01 / s01_texture |
| texture_fabric | visual procedural vector folds | procedural | project-owned | perfume-01 / s01_texture |
| figure_silhouette | Three.js dark mesh and rim lighting | procedural | project-owned | perfume-01 / s02_silhouette |
| bottle_pbr | Three.js MeshPhysicalMaterial model | procedural | project-owned | perfume-01 / s03_bottle_reveal |
| liquid_pbr | Three.js dark physical material with color-shift approximation and rim light | procedural | project-owned | perfume-01 / s04_detail |
| logo_aurum | hand-authored inline SVG wordmark | procedural | project-owned | perfume-01 / s05_tagline, s06_logo_hold |
| room_tone | generated 22.05 kHz mono WAV stem | procedural | project-owned | perfume-01 / all scenes |
| breath | generated filtered-noise WAV stem | procedural | project-owned | perfume-01 / s01_texture |
| glass_clink | generated decaying partials WAV stem | procedural | project-owned | perfume-01 / s02_silhouette |
| glass_resonance | generated inharmonic resonant WAV stem | procedural | project-owned | perfume-01 / s03_bottle_reveal |
| pad_music | generated sine-pad WAV stem | procedural | project-owned | perfume-01 / s03_bottle_reveal–s06_logo_hold |

## Audio generation

All five audio stems are generated offline by `scripts/generate-perfume-audio.mjs`; they use deterministic oscillator/noise equations and no external samples, APIs, or recordings. The committed WAVs are project-owned generated assets. Re-run `npm run generate:perfume-audio` to regenerate them.

## قواعد
- كل أصل TBD يُعبَّأ قبل تنفيذ المشهد الذي يستخدمه.
- أصل بلا ترخيص واضح = مرفوض.
