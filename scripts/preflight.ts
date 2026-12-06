import fs from "node:fs";
import path from "node:path";

type Style = {
  palette: string[];
  motionLanguage: string;
  shotStructure: string[];
  typography: string;
};

const REG_PATH = path.resolve("docs/style-registry.json");
const stylePath = process.argv[2];
if (!stylePath) {
  console.error("Usage: tsx scripts/preflight.ts <project>/style.json");
  process.exit(1);
}

const current: Style = JSON.parse(fs.readFileSync(stylePath, "utf8"));
const reg = JSON.parse(fs.readFileSync(REG_PATH, "utf8")) as {
  projects: (Style & { id: string })[];
  rules: { min_dissimilarity: number };
};

// A project's own registered signature is a record, not a previous-project collision.
const currentProjectId = path.basename(path.dirname(path.resolve(stylePath)));
const jaccard = (a: string[], b: string[]) => {
  const A = new Set(a), B = new Set(b);
  const inter = [...A].filter((x) => B.has(x)).length;
  const uni = new Set([...A, ...B]).size;
  return uni === 0 ? 0 : inter / uni;
};

let worst = {id: "none", score: 0};
for (const p of reg.projects) {
  if (p.id === currentProjectId) continue;
  const score =
    jaccard(current.palette, p.palette) * 0.35 +
    jaccard(current.shotStructure, p.shotStructure) * 0.35 +
    (current.motionLanguage === p.motionLanguage ? 0.15 : 0) +
    (current.typography === p.typography ? 0.15 : 0);
  if (score > worst.score) worst = {id: p.id, score};
}

const threshold = reg.rules.min_dissimilarity;
if (worst.score > threshold) {
  console.error(`REJECTED: too similar to ${worst.id} (score=${worst.score.toFixed(2)} > ${threshold})`);
  process.exit(1);
}
console.log(`OK: max similarity ${worst.score.toFixed(2)} vs ${worst.id} (self signature excluded: ${currentProjectId})`);
