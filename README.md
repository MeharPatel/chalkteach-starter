# ChalkTeach

A reusable AI skill for creating beginner-friendly educational explainers in a hand-drawn classroom / chalkboard style — with a browser-based visual renderer.

## What it does

- Turns a topic into a focused learning objective and teaching arc.
- Writes complete, speakable narration and a timed storyboard.
- Designs progressive chalkboard visuals with a consistent visual language.
- Produces structured lesson JSON for the included renderer.
- Plays the lesson in a browser with scene navigation, timeline scrubbing, and optional spoken narration using built-in browser voices.
- Animates a chalk hand along text and drawn diagram strokes, with progressive circle arcs.
- Records the canvas animation to MP4 when the browser supports MP4 MediaRecorder output, otherwise falls back to WebM.

## Quick start

1. Open `renderer/index.html` in a modern desktop browser.
2. Press **Play** to see the built-in “How hash tables work” demo.
3. Use the timeline or storyboard list to jump around.
4. Choose **Open lesson JSON** to load another lesson.
5. Turn **Speak** on, press **Record Video**, then choose the current browser tab and enable **Share tab audio** when prompted. This lets the WebM capture the board video plus browser tab audio. With Speak on, the board waits at scene boundaries until each narration segment finishes, keeping explanations aligned with the visuals. Keep the tab open until it finishes and play the downloaded file to verify sound.

If opening the file directly causes browser restrictions, run a local static server from the repository root, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/renderer/`.

## Use the AI skill

The Agent Skill lives at `.claude/skills/chalkteach/SKILL.md`. Copy that folder into a project that supports Agent Skills, or adapt the instructions for your AI assistant.

Example prompt:

> Use ChalkTeach to create a 3-minute beginner-friendly lesson explaining how a hash table works. Give me the full narration, storyboard, and renderer JSON.

## Renderer features

- Responsive 16:9 canvas at 1920×1080 internal resolution.
- Chalk-style progressive reveal for text, lines, arrows, rectangles, and circles, with underline, highlight, erase, rounded diagram nodes, and animated connectors, progressive equation writing, and live character-by-character chalk writing with a moving chalk tip, layered broken chalk strokes, powdery text edges, and subtle board dust.
- Play, pause, restart, timeline seek, and scene selection.
- Load a lesson JSON file from disk.
- Real-time browser recording: MP4 where MediaRecorder supports it, otherwise WebM.

## Current limitations

This is a working visual prototype, not a complete automated video-production pipeline.

- Spoken narration uses the browser's built-in SpeechSynthesis voices during playback (no API key required).
- Narration can be included in the recording through browser tab-audio capture when supported; the user must grant tab sharing and enable tab audio.
- MP4 output depends on native browser MediaRecorder support. Unsupported browsers automatically receive WebM instead. Capture and audio routing vary, so always test the downloaded file. No separate narration audio export or transcoding pipeline yet.
- No FFmpeg transcoding pipeline. MP4 is recorded only when the browser exposes a supported native MediaRecorder format; otherwise output is WebM.
- Diagram nodes and connectors are available, but layouts still use explicit canvas coordinates; there is no automatic graph layout. The illustrated hand follows supported geometric strokes with a small lift/reposition phase; it remains a stylized 2D illustration, not a photorealistic hand. Text and equations write character-by-character at a length-based pace, with a moving chalk-tip cue; they use Kalam / Patrick Hand web fonts with handwritten local fallbacks. Chalk strokes have layered broken-dash texture and a subtle glow, and the board has low-contrast dust speckles. Erase wipes are rectangular and should be placed after the marks they clear in the element order.
- Browser recording support varies by browser.

Do not describe a silent WebM as a narrated explainer. Add and validate an audio/video pipeline as a separate milestone.

## Renderer JSON

See `renderer/lesson.json` for a working example and the Agent Skill for the full schema. Canvas coordinates use 1920×1080. Scene times and element reveal offsets are in seconds.

## Repository layout

```text
.claude/skills/chalkteach/SKILL.md  Agent Skill instructions
examples/                          Written lesson example
templates/                         Storyboard template
renderer/index.html                Browser UI
renderer/style.css                 Responsive styling
renderer/app.js                    Canvas renderer and WebM capture
renderer/lesson.json               Editable hash-table demo
```

## Design principles

- Teach the concept, not just decorate the screen.
- One main idea per scene.
- Draw in the same order the learner is taught.
- Keep board text short; put detail in narration.
- Verify factual claims, calculations, and examples.
- Never claim a render, audio track, or export that has not actually been produced and checked.

## Roadmap

- [x] Lesson design, narration, and storyboard skill.
- [x] Browser chalkboard renderer and demo lesson.
- [x] Play, pause, timeline seek, scene navigation, JSON loading.
- [x] Browser WebM canvas capture.
- [ ] External AI narration generation and imported-audio synchronization (current speech is browser-native SpeechSynthesis).
- [x] Browser-native MP4 recording where supported, with WebM fallback.
- [x] Richer chalk gestures: progressive underlines, glowing highlights, and rectangular erase wipes.
- [x] Animated diagram primitives: rounded nodes and progressive directional connectors.
- [x] Progressive chalk-written equations, handwritten font styling, quicker mark reveals, and narration-led scene transitions to reduce dead air.
- [x] Add a Node-based lesson JSON/timeline validator and GitHub Actions workflow.
- [x] Stroke-following hand motion with a small lift/reposition phase for drawn marks.
- [ ] Run the GitHub Actions check and complete browser playback/recording regression tests.
