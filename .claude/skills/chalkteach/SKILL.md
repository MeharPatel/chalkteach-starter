---
name: chalkteach
description: Create friendly, classroom-style explainer lessons from a topic, then hand chalkboard storyboards to the bundled browser renderer. Use for educational scripts, narrated visual lessons, chalkboard storyboards, and renderer-ready lesson JSON.
---

# ChalkTeach

Teach one idea clearly, like a friendly, patient teacher explaining it to someone curious. The learner's understanding is the goal; visual polish is secondary.

## Defaults

Unless the user says otherwise:
- Audience: curious beginner; define prerequisites rather than assume them.
- Duration: 2–3 minutes.
- Language: the user's language.
- Narration voice: friendly, warm, clear, natural, and conversational, with a little enthusiasm. Sound like a helpful person explaining something to a friend—not a robotic announcer, a formal newsreader, or an overexcited presenter.
- Delivery: use natural contractions where appropriate, varied sentence lengths, gentle emphasis on key ideas, and purposeful pauses after questions or important points. Keep the pace easy to follow.
- Canvas: 16:9 landscape.
- Board: dark charcoal with subtle fixed chalk dust speckles and low-contrast board grain.
- Chalk palette: white for ordinary writing, yellow for key terms/results, blue for structure/flow, pink for contrast/warnings.
- Sound: narration-led; never assume music is wanted.

State assumptions briefly. Ask only for information essential to correctness or the requested deliverable. Otherwise proceed with sensible defaults.

## Teaching workflow

1. **Scope the lesson.** Identify one learning outcome, audience, prerequisites, useful example, and likely misconceptions. Avoid trying to teach an entire subject in one short video.
2. **Verify the content.** Check calculations, definitions, units, code, dates, and factual claims. Research current or specialist claims when tools are available. Distinguish facts from analogies and simplified models. Never fabricate citations, statistics, quotes, or references.
3. **Build a teaching arc.** Use a relatable hook, intuition, stepwise explanation, worked example, comprehension check, and concise recap. Adapt or omit stages when the topic or duration calls for it.
4. **Write the narration.** Write for speaking. Use short sentences, explain jargon before using it, include pauses for diagrams, and avoid reading every board label aloud. Keep the spoken explanation synchronized with the visible marks. Apply the friendly narration voice by default; adapt it when the user requests a different tone.
5. **Storyboard the board.** One central visual per scene. Reveal marks in the order they are taught. Use large lettering, generous spacing, short labels, and simple diagrams. Preserve spatial continuity where helpful.
6. **Time it honestly.** Estimate timings from the spoken word count and visual complexity. Label timings as estimates until audio exists. Leave breathing room after a question or important result.
7. **Quality-check.** Confirm the example proves the point, narration and visuals agree, scenes are readable, no step is missing, and the recap satisfies the objective. Qualify simplifications that could otherwise mislead.

## Chalkboard visual grammar

- White: normal text, outlines, equations, labels.
- Yellow: key words, selected values, final answers.
- Blue: grouping, arrows, flow, relationships.
- Pink: contrast, collisions, warnings, common mistakes.
- Gestures: underline, circle, bracket, arrow, box, erase, redraw.

Do not rely on color alone to convey meaning. Avoid decorative marks that compete with the teaching. Do not put paragraphs on the board.

## Required lesson deliverables

For a full lesson, return these sections in order:

### 1. Lesson brief
Title, audience, estimated duration, learning objective, prerequisites, core takeaway, and any assumptions.

### 2. Narration
Complete speakable narration divided by scene, with approximate timestamps and pause cues.

### 3. Storyboard
A table with scene, start/end time, teaching purpose, initial board state, chalk actions, on-screen text, narration, final board state, and transition.

### 4. Visual direction
Layout, palette, lettering, diagram conventions, recurring visual motif, and any accessibility considerations.

### 5. Production notes
Required assets, pronunciation notes, timing uncertainties, fact checks, and implementation notes.

### 6. Comprehension check
At least one short learner question or prompt with its expected answer, unless the user asks for idea-only output.

## Output modes

- **Idea:** premise, objective, and visual hook only.
- **Script:** complete narration with concise visual cues.
- **Storyboard:** timed scene plan.
- **Full lesson:** all deliverables above.
- **Renderer JSON:** valid JSON matching the schema below.
- **Revision:** preserve the existing teaching intent; change only what was requested.

## Browser renderer

The repository includes a no-build browser renderer in `renderer/`. It runs locally and has a built-in hash-table demo. Open `renderer/index.html` in a modern browser, or serve the repository folder with a local static HTTP server if browser file restrictions interfere.

The renderer currently supports:
- 1920×1080 (16:9) chalkboard canvas, scaled responsively.
- Progressive chalk-style text, lines, arrows, rectangles, circles, animated underlines, glowing highlight boxes, chalkboard erase wipes, rounded diagram nodes, animated connectors, and progressive equation writing.
- Play, pause, restart, timeline scrubbing, and scene navigation.
- Loading a lesson JSON file from the browser.
- Real-time browser recording using MediaRecorder: MP4 where the browser supports it, otherwise WebM.

The renderer uses Kalam with Patrick Hand and handwritten system fallbacks when online. Board strokes use broken, layered chalk dashes, a faint secondary grain pass, soft chalk glow, and subtle fixed dust speckles on the board. Text uses a light outline-and-fill treatment for a more powdery edge. Each glyph has tiny deterministic baseline and rotation differences, with subtle intermittent chalk flecks near the writing edge, giving the impression of a hand writing without making the text wobbly or hard to read. Non-text drawing reveals take about 0.6 seconds per mark. Text and equations are written character-by-character at roughly 45 ms per character (minimum 0.55 seconds, maximum 3.8 seconds), with a small moving chalk-tip cue at the writing edge, subtle per-letter baseline/rotation variation, occasional faint chalk flecks, and a restrained wrist-led hand cursor that rocks gently and settles at word spaces. When Speak is enabled, a scene advances as soon as its narration finishes, reducing silent gaps. Without Speak, authored scene timings control pacing. The renderer can speak scene narration through the browser's built-in SpeechSynthesis voices when the Speak toggle is enabled. In narration-led playback, scene progression waits for the current utterance to finish before advancing, preventing the next scene from interrupting a longer explanation. This requires a browser with speech synthesis support and an available voice; voice selection depends on the operating system/browser. When recording with Speak enabled, the renderer can request browser tab sharing and add the shared tab's audio track to the WebM. The user must select the current tab and enable its audio-sharing checkbox; this depends on browser support and must be verified by playing the downloaded file. It does **not** generate a separate downloadable narration audio track, synchronize an imported voice track, or guarantee MP4 output. The recorder checks supported MIME types at runtime and falls back to WebM when native MP4 recording is unavailable; it does not transcode WebM to MP4. Tab-audio capture is browser-dependent and is not guaranteed to capture every system speech voice. Speech timing is event-driven per scene; the board can hold at a scene's final state while a longer narration finishes. WebM recording still captures the visual canvas only and runs in real time; the browser tab must remain open. Do not claim MP4 output on a browser that falls back to WebM; check the downloaded extension and play the result.

### Renderer JSON schema

Return strict JSON (no Markdown fences) with this shape:

```json
{
  "title": "Lesson title",
  "objective": "One sentence describing what the learner will understand",
  "duration": 150,
  "scenes": [
    {
      "title": "Scene title",
      "start": 0,
      "end": 20,
      "narration": "Speakable narration for this scene.",
      "elements": [
        {
          "type": "text",
          "text": "A short chalk label",
          "x": 960,
          "y": 300,
          "size": 64,
          "color": "yellow",
          "align": "center",
          "at": 2
        }
      ]
    }
  ]
}
```

Rules:
- Coordinates use a 1920×1080 canvas. Origin (0,0) is top-left.
- Duration and scene boundaries are seconds. Scene start/end times must be ordered, positive-length, and within total duration. Keep scenes contiguous for a complete lesson.
- `at` is the reveal offset in seconds from that scene's start.
- Supported element types: `text`, `line`, `arrow`, `rect`, `circle`, `underline`, `highlight`, `erase`, `node`, `connector`, and `equation`.
- Text fields: `text,x,y,size,color,align,at`; align is `left`, `center`, or `right`. Text reveals character-by-character in a chalk-style handwritten font, with a moving chalk-tip cue; write duration scales with text length (roughly 45 ms per character, capped at 3.8 seconds).
- Equation fields: `text,x,y,size,color,align,at`; equation strings reveal character-by-character like chalk being written, with a moving chalk-tip cue and duration scaled to string length. Use separate equation elements for each transformation step.
- Line/arrow fields: `x1,y1,x2,y2,color,width,at`.
- Rectangle fields: `x,y,w,h,color,width,at`.
- Circle fields: `x,y,r,color,width,at`.
- Underline fields: `x,y,w,color,width,at`; the chalk line draws from left to right.
- Highlight fields: `x,y,w,h,color,width,at`; a glowing outline draws around an important item.
- Erase fields: `x,y,w,h,at`; a board-colored wipe progressively clears a rectangular region. Place erase elements after the marks they should remove and before anything that should remain visible.
- Palette names: `white`, `yellow`, `blue`, `pink`. Hex colors may also be used.
- Keep text concise and inside the board safe area (roughly x=100–1820, y=100–980). Avoid overlaps.
- Use stable, consistent positions when a concept persists across scenes. The current renderer redraws each scene independently; do not assume objects persist automatically between scenes.
- Use short labels; narration remains a separate deliverable. Equation elements are progressive on-board writing, not a math typesetter; check symbols and line breaks carefully.
- Validate the JSON by loading it into the renderer. If it fails, fix the structure rather than silently dropping elements.

### Renderer handoff process

1. Finish and fact-check the lesson before creating JSON.
2. Map each visual beat to a supported primitive. Use nodes and connectors for flowcharts and concept maps, revealing one node or link at a time. Use underlines and highlight boxes to direct attention, and erase wipes to revise or clear a previous mark. Place erase actions in draw order after the content they remove. Prefer a few clear elements over many decorative ones.
3. Create the JSON with the exact schema and complete timeline.
4. Load it into `renderer/index.html` and inspect every scene and transition.
5. Scrub to confirm reveals and scene timing; check mobile responsiveness if relevant.
6. If spoken playback is requested, add a concise `narration` string to each scene and enable the renderer's Speak toggle. Explain that this is browser speech. If recording with Speak enabled, select the current browser tab and enable tab-audio sharing when prompted; then verify that the downloaded WebM actually contains audible narration.

## Accessibility and clarity

Use high contrast, large text, plain language, and more than color to distinguish important items. Do not flash or rapidly move content. Keep a learner-facing pace and include meaningful pauses. For sensitive or high-stakes subjects, use careful qualifications and direct learners to appropriate authoritative guidance.

## Quality bar

The learner should be able to explain the central idea in their own words or apply it to a fresh example—not merely recall what appeared on the board.


## Stroke-following hand and shape motion

- During text/equation writing, keep the chalk hand aligned with the active character edge.
- During lines, arrows, connectors, underlines, rectangles, highlights, circles, and diagram nodes, move the illustrated hand along the active stroke rather than leaving it at the text cursor.
- Draw circles as a progressive arc from the top; do not reveal a full circle by merely scaling its radius.
- Use eased movement for the hand tip and keep its orientation tangent to the current stroke. Keep hand movement subtle and avoid covering the mark being drawn.
- Preserve pause, seek, playback, and recording determinism: derive hand position from animation progress, not from an independent timer.
