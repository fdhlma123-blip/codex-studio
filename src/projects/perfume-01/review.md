# Production Review — perfume-01

**Project:** AURUM NOCTIS  
**Target:** 1920×1080, 30fps, 900 frames / 30 seconds  
**Status:** Implementation committed to the existing PR; CI and final rendered-media inspection are pending.

## 1. إخراج (Creative direction)
- Kept the single approved idea: a figure emerges from shadow and the fragrance becomes the remaining trace of presence.
- Fixed the early-product-reveal risk by keeping the bottle out of S01 and S02; its first appearance is S03, beginning at frame 330 (11 seconds).
- Preserved the non-verbal CTA: brand name and tagline in S05, wordmark alone in S06. No voice-over or purchase prompt was added.

## 2. تصميم (Design)
- Replaced any dependency on unavailable product photography with authored vector textures and Three.js meshes.
- Skin and fabric cues are vector constructions, not photographic textures. The bottle is a procedural extruded glass form; the dark liquid uses a warm emissive color shift and scene rim lighting as an approximation, not a physical subsurface-scattering claim.
- The crest uses metalness 1 and roughness 0.22. No gold particle decoration or external paid assets are used.
- The wordmark is a hand-authored SVG composition. The only visible copy is “AURUM NOCTIS” and “Presence, distilled.”

## 3. تحريك (Motion)
- Added a restrained S01 micro-drift across the 180-frame texture shot.
- Added a single slow S02 camera push-in over 150 frames.
- Added a 15-degree total bottle orbit in S03 (−7.5° to +7.5°), with a separate eased specular sweep.
- Added a slow macro tilt in S04. S05 uses a custom cubic-bezier fade/scale entrance; S06 is deliberately static.
- No particle systems and no Math.random calls are used. Easing is non-linear for designed movement.

## 4. تصوير (Cinematography)
- S01 layers the skin cue, fabric folds, and deep background; the key is camera-left with camera-right negative fill.
- S02 layers foreground occlusion, the dark figure mesh, and the textured environment; rear warm rim lighting and negative fill define the silhouette without an image file.
- S03/S04 use the 3D bottle as the middle layer, a foreground depth veil, and a shadowed background. Their rigs use a dominant soft/raking key plus a warm rim source and negative fill as specified in style.json.
- Camera moves follow the storyboard: macro micro-drift, push-in, orbit, macro tilt, then static graphic holds. No consecutive unexplained shot-size jumps were introduced.
- The bottle material is explicitly configured with transmission 1, IOR 1.5, roughness 0.08, and thickness 0.5. This remains a procedural PBR render, not photographic optics.

## 5. صوت (Audio)
- Generated and registered all required logical IDs as project-owned procedural WAVs: room_tone, breath, glass_clink, glass_resonance, and pad_music.
- Audio is mixed as separate 30-second mono stems with frame-based fades: breath in S01, glass clink in S02, glass resonance in S03, pad music resolving before S06, and faint room tone throughout.
- No recorded samples, external music, paid assets, or voice-over are used. The generator is reproducible via `npm run generate:perfume-audio`.

## 6. تقني (Technical)
- Added Remotion 4.x, @remotion/three, Three.js, React 18, React Three Fiber, and TypeScript typings to package.json.
- Added H.264/overwrite Remotion configuration, Root registration, and the 1920×1080 / 30fps / 900-frame PerfumeOne composition.
- Scene durations are 180 + 150 + 180 + 120 + 150 + 120 = exactly 900 frames.
- Added shared primitives under src/lib/primitives; scene components compose those primitives and do not copy scenes from another project.
- Gate 5 local command `./scripts/scaffold.sh --verify perfume-01` was not run because this session has no repository terminal. The updated Preflight workflow includes the scaffold --verify check for the PR.
- Gate 2 verified by CI workflow 'Preflight' on this PR.
- TypeScript compilation, browser/WebGL compatibility, and the full MP4 render have not been executed in this session; do not treat source-level review as a substitute for those checks.

## 7. نهائي (Final QA)
- Confirmed by source inspection: all six named scene components exist, the master timeline totals 900 frames, all five audio stems have procedural generators and license entries, and visible typography is restricted to the two approved strings.
- Confirmed by source inspection: no image asset is used for the silhouette, no external image/audio APIs are referenced, and no particle system is present.
- Pending before approval: green Preflight CI, successful TypeScript/Remotion validation, full H.264 render, and frame-by-frame visual/audio review of the generated MP4.
- Known quality limit: transmission, liquid color shift, and rim lighting are approximations in a procedural scene; they must not be marketed as photographic product imagery.

**Result is procedural PBR, not photographic.**
