import fs from 'node:fs';
import assert from 'node:assert/strict';

const lessonPath = new URL('../renderer/lesson.json', import.meta.url);
const lesson = JSON.parse(fs.readFileSync(lessonPath, 'utf8'));
const supported = new Set(['text','equation','line','arrow','rect','circle','underline','highlight','erase','node','connector']);

assert.equal(typeof lesson.title, 'string');
assert.ok(lesson.title.trim().length > 0, 'lesson title must not be empty');
assert.ok(Number.isFinite(lesson.duration) && lesson.duration > 0, 'duration must be positive');
assert.ok(Array.isArray(lesson.scenes) && lesson.scenes.length > 0, 'at least one scene is required');

let previousEnd = 0;
for (const [index, scene] of lesson.scenes.entries()) {
  assert.ok(typeof scene.title === 'string' && scene.title.trim(), `scene ${index+1} needs a title`);
  assert.ok(Number.isFinite(scene.start) && Number.isFinite(scene.end), `scene ${index+1} needs numeric boundaries`);
  assert.ok(scene.start >= 0 && scene.end > scene.start, `scene ${index+1} has invalid boundaries`);
  assert.ok(Math.abs(scene.start - previousEnd) < 0.001, `scene ${index+1} is not contiguous with the previous scene`);
  assert.ok(scene.end <= lesson.duration, `scene ${index+1} exceeds lesson duration`);
  assert.ok(typeof scene.narration === 'string' && scene.narration.trim(), `scene ${index+1} needs narration`);
  assert.ok(Array.isArray(scene.elements), `scene ${index+1} needs an elements array`);
  for (const [j, element] of scene.elements.entries()) {
    assert.ok(supported.has(element.type), `scene ${index+1}, element ${j+1}: unsupported type ${element.type}`);
    assert.ok(Number.isFinite(element.at ?? 0) && (element.at ?? 0) >= 0, `scene ${index+1}, element ${j+1}: invalid reveal offset`);
    if (['text','equation'].includes(element.type)) {
      assert.ok(typeof element.text === 'string' && element.text.length > 0, `scene ${index+1}, element ${j+1}: missing text`);
      assert.ok(Number.isFinite(element.x) && Number.isFinite(element.y), `scene ${index+1}, element ${j+1}: missing text coordinates`);
    }
  }
  previousEnd = scene.end;
}
assert.ok(Math.abs(previousEnd - lesson.duration) < 0.001, 'last scene must end at lesson duration');
console.log(`PASS: "${lesson.title}" — ${lesson.scenes.length} scenes, ${lesson.scenes.reduce((n,s)=>n+s.elements.length,0)} elements.`);
