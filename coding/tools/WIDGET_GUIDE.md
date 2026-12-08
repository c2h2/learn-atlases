# School Coding Atlas — figures for this atlas (plan)

Shared figure types come from the Maths Atlas engine (`data/widgets.json`, refreshed by
`tools/mkatlas.py`). Types that belong only to this atlas are declared in
`data/widgets-local.json` (each with `file`, `title`, `zh`, `params`) and implemented in
`assets/js/widgets/coding.js`; a refresh keeps them. A type is usable in lessons only once it is in
the catalogue, works in both languages, and passes `node tools/labcheck.js`.

Planned (build before the lessons that need them; none exists yet):

| type | what it shows | used in |
|---|---|---|
| `gridrobot` | a robot on a grid, programmed with forward / turn left / turn right / repeat; run, step, reset; goal and walls | floor-robots, first-algorithms, block-coding |
| `turtle` | a turtle that runs a short command list (forward, left, right, repeat, pen colour) and draws | turtle-graphics, block-coding |
| `binary` | a row of switches (bits) with place values, showing the denary, hex and character value | binary-and-data, data-representation |
| `pixels` | a pixel grid editor with 1-bit or small-palette colour, showing the bit string and file size | patterns-and-pictures, binary-and-data, data-representation |
| `sorter` | bubble, insertion, selection, merge and quick sort step by step on bars, counting comparisons and swaps | everyday-algorithms, algorithms-1, algorithms-2 |
| `searcher` | linear versus binary search on a sorted list, counting steps | everyday-algorithms, algorithms-1 |
| `gates` | logic gates (AND, OR, NOT, XOR, NAND) with switches and a lamp, and small circuits like the half adder | logic-and-decisions, computer-hardware, computer-architecture |
| `tracer` | a fixed short Python-like program stepped line by line with a trace table of its variables (the program is given in the lesson, not typed by the reader) | python-1, python-2, programming-techniques |
| `caesar` | shift cipher wheel: encrypt and decrypt a message, try all shifts | binary-and-data, networks-and-security |
| `packets` | a message split into numbered packets travelling different routes and reassembled | how-the-internet-works, networks-and-security |
| `stackqueue` | push / pop and enqueue / dequeue on a stack and a queue | data-structures |
| `fsm` | a finite state machine (vending machine, turnstile, string matcher) fed one input at a time | theory-of-computation |
| `knn` | points of two classes, drag a new point and see its k nearest neighbours vote | ai-basics, ai-and-machine-learning |

Rules: no network access, no user code execution with `eval`; every figure is deterministic or
seeded; text labels come from parameters so the Chinese lesson can translate them.
