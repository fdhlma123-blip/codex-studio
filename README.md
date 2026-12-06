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
