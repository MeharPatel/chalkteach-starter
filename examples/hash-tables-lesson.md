# Example: How a hash table works

> Demonstration of the ChalkTeach output format. Beginner audience; approximately 2–3 minutes. Timings are illustrative.

## Lesson brief

- **Audience:** Beginner programmer.
- **Learning objective:** Understand how a hash table uses a key to find a stored value.
- **Prerequisites:** Familiarity with arrays and key–value pairs.
- **Core takeaway:** A hash function maps a key to an array index, allowing fast average-case lookup when collisions are handled well.

## Narration and storyboard

| Scene | Time | Teaching purpose | Chalkboard action | On-screen text | Narration | Transition |
|---|---:|---|---|---|---|---|
| 1 | 0:00–0:20 | Hook | Draw a small row of numbered boxes. Write “Where is Meera's phone number?” above it. | Finding a value | “Imagine you have a list of names and phone numbers. If I ask for Meera's number, how can we find it without checking every single entry?” | Circle the idea of a name as a key. |
| 2 | 0:20–0:45 | Introduce key–value pairs | Write Meera → 9876… as a pair. Underline the name in yellow and the number in blue. | key → value | “We store information as key–value pairs. The name is the key. The phone number is the value.” | Move the key toward an empty index row. |
| 3 | 0:45–1:15 | Explain hashing | Draw hash(key) → index. Animate a key entering a simple function box and an index coming out. | hash(key) → index | “A hash function takes the key and calculates where its value should go in an array. That calculated position is the index.” | Highlight one target array slot. |
| 4 | 1:15–1:50 | Work an example | Draw slots 0, 1, 2, 3, 4. Show hash("Meera") = 2 as a made-up illustrative mapping, then place the value in slot 2. | index 2 | “For this example, imagine the hash function maps Meera to index two. We store the phone number there. Later, we run the same hash function on Meera and go straight to that location.” | Circle slot 2, then introduce a second key. |
| 5 | 1:50–2:15 | Explain collisions | Show a second key mapping to slot 2. Draw a small linked list / bucket at that slot. | collision | “But what if two different keys map to the same index? That is called a collision. Hash tables use strategies such as chaining or open addressing to handle it.” | Keep the two entries visible. |
| 6 | 2:15–2:35 | Recap | Write three steps vertically and draw arrows between them. | Key → Hash → Index → Value | “So remember: provide a key, hash it to get an index, and use that index to find the value. That is the basic idea behind a hash table.” | Underline the final sequence in yellow. |

## Visual style

- Charcoal board, subtle chalk dust texture.
- White chalk for labels and array outlines.
- Yellow for the key and the final lookup path.
- Blue for values and the hash function output.
- Pink for the collision warning.
- Keep the array centered and reuse the same slot positions across scenes.

## Production notes

- The mapping hash("Meera") = 2 is illustrative, not a claim about a real hash function.
- The example omits resizing and load factor to keep the first explanation focused.
- Leave a brief pause after introducing “collision”.
