import fs from "node:fs";
import assert from "node:assert/strict";

const read = (p) => fs.readFileSync(p, "utf8");
const storyboard = JSON.parse(read("src/projects/perfume-01/storyboard.json"));
const style = JSON.parse(read("src/projects/perfume-01/style.json"));
assert.equal(storyboard.fps, 30, "Storyboard fps must be 30");
assert.equal(storyboard.totalDurationInFrames, 900, "Storyboard target must be 900 frames");
assert.equal(storyboard.scenes.length, 6, "Expected six storyboard scenes");
assert.equal(storyboard.scenes.reduce((sum, scene) => sum + scene.durationInFrames, 0), 900, "Scene durations must total 900 frames");
for (const id of ["s01_texture", "s02_silhouette", "s03_bottle_reveal", "s04_detail", "s05_tagline", "s06_logo_hold"]) {
  assert.ok(storyboard.scenes.some((scene) => scene.id === id), `Missing scene ${id}`);
  assert.ok(style.lighting[id], `Missing lighting constants for ${id}`);
}
const license = read("docs/asset-licenses.md");
for (const id of ["room_tone", "breath", "glass_clink", "glass_resonance", "pad_music"]) {
  assert.ok(license.split("\n").some((line) => line.includes(`| ${id} |`) && line.includes("| procedural | project-owned |")), `Missing procedural license row for ${id}`);
  assert.ok(fs.statSync(`public/audio/${id}.wav`).size > 44, `Missing generated audio ${id}`);
}
const root = read("src/Root.tsx");
assert.match(root, /durationInFrames=\{900\}/, "Composition must register 900 frames");
const sceneNames = ["S01Texture", "S02Silhouette", "S03BottleReveal", "S04Detail", "S05Tagline", "S06LogoHold"];
for (const scene of sceneNames) assert.ok(fs.existsSync(`src/projects/perfume-01/scenes/${scene}.tsx`), `Missing scene ${scene}`);
const master = read("src/projects/perfume-01/PerfumeOne.tsx");
for (const scene of sceneNames) assert.ok(master.includes(`./scenes/${scene}`), `Master does not sequence ${scene}`);
for (const file of sceneNames.map((scene) => `src/projects/perfume-01/scenes/${scene}.tsx`)) {
  assert.doesNotMatch(read(file), /Math\.random/, `Math.random is forbidden in ${file}`);
}
console.log("PerfumeOne integrity OK: six scenes, 900 frames, lighting, deterministic code, and five licensed procedural audio stems.");
