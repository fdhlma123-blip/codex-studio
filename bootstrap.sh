#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo "[1/15] README.md"
cat > README.md <<'__README_END__'
# Codex Studio

إطار إنتاج سينمائي بمساعدة Codex. كل فيديو مشروع مستقل تحت src/projects/.

## البدء بمشروع جديد
1. ./scripts/scaffold.sh perfume-02 "Oriental Oud"
2. عدّل: brief.md, concept.md, storyboard.json, style.json
3. npx tsx scripts/preflight.ts src/projects/perfume-02/style.json
4. أعطِ Codex مهمة التنفيذ.

## القواعد الحاكمة
اقرأ AGENTS.md. البوابات الست إلزامية. لا تتجاوز Gate 2 أو Gate 5.

## الحدود الواقعية
- Remotion يرندر بـ Chromium. Motion blur مكلف.
- الفوتورياليزم يحتاج أصولاً حقيقية.
- TTS ليس تعليقاً بشرياً.
- الرندر في السحابة عبر GitHub Actions.

## الرندر التلقائي
عند دمج PR إلى main، يعمل .github/workflows/render.yml ويُنتج mp4 كـ Artifact.
__README_END__

echo "[2/15] .gitignore"
cat > .gitignore <<'__GITIGNORE_END__'
node_modules/
out/
dist/
*.log
.DS_Store
.remotion/
*.mp4
*.webm
!assets/**/*.mp4
!assets/**/*.webm
.env
.env.local
__GITIGNORE_END__

echo "[3/15] package.json"
cat > package.json <<'__PKG_END__'
{
  "name": "codex-studio",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "preflight": "tsx scripts/preflight.ts",
    "scaffold": "./scripts/scaffold.sh"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.6.0",
    "@types/node": "^22.0.0"
  }
}
__PKG_END__

echo "[4/15] docs/production-methodology.md"
cat > docs/production-methodology.md <<'__DOC1_END__'
# Production Methodology

## الحدود الواقعية
- Remotion يرندر بـ Chromium. Motion blur حقيقي مكلف.
- Depth of field الحقيقي متاح فقط داخل three.js.
- الفوتورياليزم لا يُولَّد من الكود. يحتاج PBR حقيقي أو صورة/فيديو.
- TTS ليس تعليقاً بشرياً.
- 3D داخل Remotion بطيء. الخطة الزمنية جزء من الإنتاج.

## ما نُخرجه
تجربة متماسكة ومُخرجة بعناية ومُتحقَّق منها تقنياً — لا كومة مؤثرات.

## ما هو الإطار
- مهارات (كيف يفكر Codex)
- بوابات جودة (ما يجب أن يتحقق)
- ذرات مشتركة (src/lib/primitives/) — لا مشاهد جاهزة
- سجل أنماط (منع التكرار)
- أتمتة (GitHub Actions للرندر)
__DOC1_END__

echo "[5/15] docs/style-registry.json"
cat > docs/style-registry.json <<'__REG_END__'
{
  "projects": [],
  "rules": {
    "min_dissimilarity": 0.4,
    "compare_on": ["palette", "motionLanguage", "shotStructure", "typography"]
  }
}
__REG_END__

echo "[6/15] docs/asset-licenses.md"
cat > docs/asset-licenses.md <<'__LIC_END__'
# Asset Licenses Registry

كل أصل بصري أو صوتي يُسجَّل هنا قبل استخدامه.

## Logical IDs used in storyboard.json
الـ"assets" في storyboard هي معرّفات منطقية، لا أسماء ملفات.

| ID | Kind | Source | License | Used in |
|----|------|--------|---------|---------|
| —  | —    | —      | —       | —       |

## قواعد
- كل صف TBD يُعبَّأ قبل تنفيذ المشهد الذي يستخدمه.
- أصل بلا ترخيص واضح = مرفوض.
__LIC_END__

echo "[7/15] scripts/preflight.ts"
cat > scripts/preflight.ts <<'__PRE_END__'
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

const jaccard = (a: string[], b: string[]) => {
  const A = new Set(a), B = new Set(b);
  const inter = [...A].filter(x => B.has(x)).length;
  const uni = new Set([...A, ...B]).size;
  return uni === 0 ? 0 : inter / uni;
};

let worst = { id: "none", score: 0 };
for (const p of reg.projects) {
  const score =
    jaccard(current.palette, p.palette) * 0.35 +
    jaccard(current.shotStructure, p.shotStructure) * 0.35 +
    (current.motionLanguage === p.motionLanguage ? 0.15 : 0) +
    (current.typography === p.typography ? 0.15 : 0);
  if (score > worst.score) worst = { id: p.id, score };
}

const threshold = reg.rules.min_dissimilarity;
if (worst.score > threshold) {
  console.error(`REJECTED: too similar to ${worst.id} (score=${worst.score.toFixed(2)} > ${threshold})`);
  process.exit(1);
}
console.log(`OK: max similarity ${worst.score.toFixed(2)} vs ${worst.id}`);
__PRE_END__

echo "[8/15] scripts/scaffold.sh"
cat > scripts/scaffold.sh <<'__SCAF_END__'
#!/usr/bin/env bash
set -euo pipefail

ID="${1:?Usage: scaffold.sh <project-id> <title>}"
TITLE="${2:-Untitled}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/src/projects/$ID"

if [ -d "$DEST" ]; then
  echo "ERROR: $DEST already exists. Pick a new ID." >&2
  exit 1
fi

LAST=$(node -e "const r=require('$ROOT/docs/style-registry.json'); console.log((r.projects.at(-1)||{id:'none'}).id)")
echo "Last project: $LAST — do NOT reuse its palette, motion, or shot structure."

mkdir -p "$DEST"/{scenes,assets,audio}

cat > "$DEST/brief.md" <<BRIEF
# Brief — $ID

## الموضوع
$TITLE

## الجمهور
(be specific: age, taste, platform, what they reject)

## الأثر العاطفي
(from → to)

## المدة والمنصة
- Duration: __s
- Platform: __
- Resolution: __

## CTA
(brand action, not "buy now" unless justified)

## ما نرفضه
- Anything used in $LAST
BRIEF

cat > "$DEST/concept.md" <<CONCEPT
# Concept — $ID

## الفكرة في جملة واحدة
(one sentence. if you need two, you don't have a concept yet.)

## المرجع البصري
(2–3 real films/photographers — no pinterest moodboards)

## ما نرفضه
- Reuse of $LAST's motion language
- (add specific avoidances)

## لغة الحركة
(different from $LAST by construction — see style-registry.json)

## قرار الأصول (Gate 3)
- Photorealistic source available? Y/N
- If N: procedural PBR, and state clearly the result is synthetic.

## التنوع (Gate 5)
سأختلف عن $LAST في: (عنصرين محددين على الأقل)
CONCEPT

echo '{"projectId":"'"$ID"'","fps":30,"scenes":[]}' > "$DEST/storyboard.json"
echo '{"palette":[],"motionLanguage":"","shotStructure":[],"typography":"","forbiddenInNext":[]}' > "$DEST/style.json"

echo "Created $DEST. Fill brief/concept/storyboard/style BEFORE any code."
echo "Then run: npx tsx scripts/preflight.ts $DEST/style.json"
__SCAF_END__

echo "[9/15] .github/workflows/render.yml"
mkdir -p .github/workflows
cat > .github/workflows/render.yml <<'__CI_END__'
name: Render Video

on:
  push:
    branches: [main]
    paths:
      - 'src/projects/**'
  workflow_dispatch:
    inputs:
      project:
        description: 'Project ID (e.g. perfume-01)'
        required: true

jobs:
  render:
    runs-on: ubuntu-latest
    timeout-minutes: 60
    steps:
      - uses: actions/checkout@v4
        with:
          lfs: true
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install
        run: npm ci
      - name: Preflight
        run: |
          for style in src/projects/*/style.json; do
            [ -f "$style" ] || continue
            npx tsx scripts/preflight.ts "$style"
          done
      - name: Render
        run: |
          PROJECT="${{ github.event.inputs.project }}"
          if [ -z "$PROJECT" ]; then
            PROJECT=$(git diff --name-only HEAD~1 HEAD | grep -oP 'src/projects/\K[^/]+' | head -1 || true)
          fi
          if [ -z "$PROJECT" ]; then echo "No project detected."; exit 0; fi
          if npm run | grep -q "render:$PROJECT"; then
            npm run "render:$PROJECT"
          else
            echo "No render script for $PROJECT."; exit 1
          fi
      - name: Upload video
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: video-output
          path: out/*.mp4
          retention-days: 30
          if-no-files-found: warn
__CI_END__

echo "[10/15] skills/cinematography"
cat > .codex/skills/cinematography/SKILL.md <<'__SK1_END__'
# Cinematography Skill
## تكوين
- قاعدة الأثلاث أو النسبة الذهبية. كل كسر له تبرير مكتوب.
- ثلاث طبقات على الأقل (FG/MG/BG) في أي لقطة سينمائية.
## أحجام اللقطات
WS → MS → CU → ECU. ممنوع قفزتان متتاليتان بلا سبب سردي.
## إضاءة
- اتجاه واحد ثابت داخل المشهد. وثّق rig في style.json.
## كاميرا
- push in / pull out / orbit / parallax / whip pan.
- مدة الحركة ≥ 24 إطاراً. حركة رئيسية واحدة لكل مشهد.
__SK1_END__

echo "[11/15] skills/motion-design"
cat > .codex/skills/motion-design/SKILL.md <<'__SK2_END__'
# Motion Design Skill
- easing مخصص. linear ممنوع إلا للحركة المستمرة.
- anticipation 2–4 إطارات، overshoot ≤ 5%.
- stagger 2–6 إطارات. عنصران متحركان كحد أقصى في نفس اللحظة.
- ممنوع particle systems كزخرفة.
- استخدم src/lib/primitives/ فقط. لا نسخ مشاهد كاملة.
__SK2_END__

echo "[12/15] skills/qa-review"
cat > .codex/skills/qa-review/SKILL.md <<'__SK3_END__'
# QA Review Skill
## المراجعة السبعية (إلزامية)
إخراج، تصميم، تحريك، تصوير، صوت، تقني، نهائي — مع مشاكل محددة تم إصلاحها.
## ممنوعات
- "يبدو جيداً". "تم التحقق". مراجعة فارغة. ادعاء فوتورياليزم على عمل إجرائي.
## التسليم
إذا فشل الرندر أو الأصول، STOP. إذا كان الأصل TBD، STOP أو ولّد بديلاً مسجّلاً.
__SK3_END__

echo "[13/15] skills/creative-direction"
cat > .codex/skills/creative-direction/SKILL.md <<'__SK4_END__'
# Creative Direction Skill
- فكرة واحدة في جملة. إذا احتجت جملتين، ليست فكرة.
- مرجعان أو ثلاثة حقيقية. لا moodboard.
- ما نرفضه محدد قبل ما نقبله.
- قرار الأصول موثّق قبل التنفيذ.
__SK4_END__

echo "[14/15] skills/arabic-typography"
cat > .codex/skills/arabic-typography/SKILL.md <<'__SK5_END__'
# Arabic Typography Skill
- dir="rtl" وtextAlign: right.
- letterSpacing: 0.
- خطوط: IBM Plex Sans Arabic، Noto Kufi، Cairo.
- لا overflow:hidden على مستوى الحرف.
- ترجمة: سطران كحد أقصى، 42 حرفاً/سطر.
__SK5_END__

echo "[15/15] skills/audio-production"
cat > .codex/skills/audio-production/SKILL.md <<'__SK6_END__'
# Audio Production Skill
- فرق 6–8 dB بين التعليق والموسيقى.
- لا موسيقى تحت أرقام أو أسماء مهمة.
- وثّق مصدر كل ملف صوتي.
- TTS ليس تعليقاً بشرياً.
__SK6_END__

chmod +x scripts/scaffold.sh
echo ""
echo "DONE: 15 files created."
echo "Now run: npx tsx scripts/preflight.ts src/projects/test/style.json"
