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
