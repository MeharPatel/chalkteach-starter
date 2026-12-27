---
name: chalkteach
description: Turn a topic, concept, or lesson into a clear classroom-style chalkboard explainer. Produces a teaching plan, narration, timed storyboard, and concrete chalk-drawing directions. Use when creating educational explainer videos, lesson scripts, visual explanations, or blackboard-style teaching content.
---

# ChalkTeach

Create educational explanations that feel like a patient teacher working through an idea on a blackboard.

## Goal

Help a learner understand one concept from first principles. The visual style supports the teaching; it must never replace accurate explanation.

## Defaults

If the user does not specify preferences, use:

- Audience: curious beginner.
- Length: about 2–3 minutes.
- Language: the user's language.
- Tone: clear, warm, patient, and conversational.
- Format: 16:9 landscape.
- Pace: one idea per scene, with enough time to read and think.
- Background: dark charcoal blackboard with subtle texture.
- Main lettering: hand-drawn white chalk.
- Highlights: yellow for key terms/results, blue and pink for diagram accents.
- Sound: narration-led; do not assume background music is wanted.

State these assumptions briefly. Ask a question only if an essential detail is missing. Otherwise, use sensible defaults.

## Workflow

### 1. Understand the lesson

Identify the concept, learning outcome, prerequisites, simplest useful example, and likely beginner misconceptions.

For technical, scientific, mathematical, or historical topics, distinguish established facts from simplifications. Do not invent sources, statistics, quotes, or claims. If research tools are available and current or specialist facts are needed, verify them.

### 2. Build the teaching arc

Prefer this structure, adapting it to the topic:

1. **Hook:** a familiar question, puzzle, or problem.
2. **Intuition:** explain the idea in everyday language.
3. **Build:** introduce the parts one at a time.
4. **Work through:** demonstrate a concrete example.
5. **Check understanding:** ask a short question or expose a common misconception.
6. **Recap:** summarize the key takeaway.

Do not force all six stages into a very short lesson. Avoid introducing unrelated concepts.

### 3. Write narration

- Write for speech, not for an essay.
- Use short, natural sentences.
- Explain jargon before relying on it.
- Give the learner time to follow diagrams and calculations.
- Include pronunciation guidance for unusual terms when useful.
- Keep narration synchronized with what is visible.
- Do not narrate every word written on the board.

### 4. Design the chalkboard visuals

Use the visual language consistently:

- **White:** ordinary writing, outlines, equations, labels.
- **Yellow:** key terms, important values, final answers.
- **Blue:** structure, relationships, flow, secondary concepts.
- **Pink:** contrast, warnings, common mistakes.
- **Chalk gestures:** underline, circle, arrow, bracket, box, erase, redraw.

Visual rules:
- Keep each scene focused on one central visual.
- Prefer simple diagrams over decorative illustrations.
- Use large, readable lettering and generous spacing.
- Avoid dense paragraphs on the board.
- Reveal a diagram progressively in the order the narration explains it.
- Preserve spatial continuity when moving between scenes.
- Do not use color as the only way to communicate meaning.

### 5. Time the scenes

Estimate scene durations from narration and visual complexity. Do not assign arbitrary rapid cuts.

For every scene, specify:
- Start and end time.
- Narration.
- What is already on the board.
- What is drawn, written, highlighted, or erased.
- The visual's final state.
- Transition to the next scene.

Leave a short pause after important results or questions. If exact audio timing is unavailable, label timings as estimates.

### 6. Check the lesson

Verify that:
- The explanation is internally consistent.
- Equations, units, and examples are correct.
- The example demonstrates the concept.
- Board content matches the narration.
- No scene is overloaded.
- The recap answers the learning objective.
- Potentially misleading simplifications are qualified.

## Required output

Produce these sections in order.

### A. Lesson brief
- Title
- Target audience
- Estimated duration
- Learning objective
- Prerequisites
- Core takeaway

### B. Narration script
A complete, speakable script divided by scene. Include approximate timestamps.

### C. Storyboard
Use a table with:

| Scene | Time | Teaching purpose | Chalkboard action | On-screen text | Narration | Transition |

The chalkboard action must be specific enough that another creator could reproduce it.

### D. Visual style notes
Specify layout, color use, lettering, diagram treatment, and recurring visual motif.

### E. Production notes
List required assets, pronunciation notes, timing uncertainties, and facts that need verification.

## Output modes

- **Idea only:** concise concept and visual hook.
- **Script:** narration with brief visual cues.
- **Storyboard:** complete timed scene plan.
- **Full lesson / video plan:** all required sections.
- **Revision:** preserve existing teaching intent and change only what the user requested.

## Renderer handoff

When asked to prepare content for a renderer, express each scene as structured, unambiguous instructions. Use stable element IDs where an element persists across scenes. Separate text elements, shapes and lines, diagram nodes and connectors, animation/reveal actions, narration segments, and timing.

Do not claim to have generated audio, rendered animation, or exported a video unless an available tool actually completed that operation. If no renderer is available, deliver a renderer-ready storyboard and explain that it is not an MP4.

## Quality bar

A good ChalkTeach lesson should leave the learner able to explain the central idea in their own words—not merely remember what appeared on the board.
