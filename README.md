# ChalkTeach

A small, reusable AI skill for turning a topic into a clear, visual lesson with a **chalkboard teaching style**.

ChalkTeach starts as a planning-and-authoring skill. It helps an AI produce a teachable explanation, narration, storyboard, and precise visual directions before we add a video renderer.

## What it creates

1. A learner-friendly explanation with a clear learning objective.
2. A spoken narration script.
3. A scene-by-scene storyboard with timing.
4. Chalk drawing instructions, labels, equations, and transitions.
5. A production checklist for turning the storyboard into a video.

## Visual identity

- Dark charcoal / blackboard background.
- White chalk for the main writing.
- Yellow for key terms and important results.
- Blue and pink as restrained diagram accents.
- Hand-drawn arrows, circles, underlines, boxes, and simple diagrams.
- A calm classroom pace: introduce, draw, explain, recap.

## Install / use

This starter follows the Agent Skills folder convention.

Copy `.claude/skills/chalkteach/` into a project that supports Agent Skills, or adapt the same `SKILL.md` for your AI coding assistant.

Then ask your assistant:

> Use ChalkTeach to make a 3-minute beginner-friendly lesson explaining how a hash table works.

## Repository layout

```text
.claude/
  skills/
    chalkteach/
      SKILL.md
examples/
  hash-tables-lesson.md
templates/
  lesson-storyboard.md
```

## Current scope

**v0.1:** lesson design, narration, storyboard, and chalkboard visual direction.

**Not included yet:** automatic voice generation, browser animation, audio/video rendering, or MP4 export. Those are future modules.

## Design principles

- Teach the concept, not just decorate the screen.
- One main idea per scene.
- Draw only what helps the learner understand.
- Keep on-screen text short; put detail in narration.
- Verify factual claims and calculations.
- Never pretend a video was rendered when only a storyboard was produced.

## Next milestones

- [ ] Test the skill on several topics and refine its output.
- [ ] Add a simple HTML/CSS/Canvas chalkboard renderer.
- [ ] Add narration/audio timing.
- [ ] Add a reproducible MP4 export pipeline.
