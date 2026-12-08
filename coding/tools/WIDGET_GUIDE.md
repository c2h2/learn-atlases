# School Coding Atlas — figures for this atlas

Shared figure types come from the Maths Atlas engine (`data/widgets.json`, refreshed by
`tools/mkatlas.py`). Types that belong only to this atlas are declared in
`data/widgets-local.json` (each with `file`, `title`, `zh`, `params`) and implemented in
`assets/js/widgets/coding.js`; a refresh keeps them only if the spec lists them (see below). A
type is usable in lessons only once it is in the catalogue, works in both languages, and passes
`node tools/labcheck.js`.

How a local type is wired up:

- `data/widgets-local.json` — the catalogue entry (`file: "coding"`, `title`, `zh`, `desc`,
  `zh_desc`, `params`, `example`). `tools/build.js` checks lesson keys against `params`; the Lab
  page shows `example`.
- `assets/js/widgets/coding.js` — the code, one `MA.widget(type, …)` per type, sharing small
  helpers (step player, command-list parser, code listing). Colours are theme variables
  (`var(--ink)`, `var(--series-1)` …), so light and dark both work.
- `inc/lang/zh-figures-local.php` — Chinese for every interface string the code passes to `MA.t`.
  A word with a second sense uses a key such as `forward@@robot` or `Step@@count`.
- `data/widgets.json` and the `coding` group in `lab.php` — the merged catalogue. **mkatlas keeps
  only the types listed in the spec**: until `tools/atlas-specs/coding.json` lists these types in
  `widgets` and has a `coding` entry in `lab_groups` (+ `lab_groups_zh`), a run of
  `python3 tools/mkatlas.py tools/atlas-specs/coding.json` drops them from `data/widgets.json`
  and the Lab, and they must be merged again.

## Built

| type | what it shows | keys | used in |
|---|---|---|---|
| `gridrobot` | a robot on a grid running forward / back / left / right / repeat N [ … ]; run, step, step back, reset; walls, stars to collect, a goal flag; optional buttons that add commands (and undo / clear) | `cols`, `rows`, `start`, `goal`, `walls`, `items`, `program`, `editor`, `speed` | floor-robots, first-algorithms, block-coding |
| `turtle` | a turtle running forward, back, left, right, penup, pendown, color, width, circle, home and repeat; draws step by step or all at once; numbers may use slider variables | `program`, `sliders`, `heading`, `size`, `grid`, `code`, `speed`, `drawn` | turtle-graphics, block-coding |
| `binary` | a row of bit switches with place values; binary, denary, hex and ASCII character; +1 / −1 with overflow; shifts; signed (two's complement) mode | `bits`, `value`, `mode`, `hex`, `ascii`, `shifts` | binary-and-data, data-representation |
| `pixels` | a pixel grid editor (click, or arrow keys and space); 2–16 colour palette; bit codes or run lengths beside each row; size in bits and bytes | `image`, `palette`, `width`, `height`, `view`, `edit` | patterns-and-pictures, binary-and-data, data-representation |
| `sorter` | bubble, insertion, selection, merge and quick sort on bars, step by step with a sentence per step; comparisons and swaps (moves for merge sort); seeded shuffle, reverse, restore | `list`, `algorithm`, `choose`, `speed`, `seed` | everyday-algorithms, algorithms-1, algorithms-2 |
| `searcher` | linear and binary search side by side on the same list (numbers or words), counting checks; reader picks the target | `list`, `target`, `method` | everyday-algorithms, algorithms-1 |
| `gates` | one gate with a gate chooser, or a small circuit (half adder, full adder, or one gate per line); switches, wires that light up, lamps, the equations and a truth table whose rows set the switches | `gate`, `circuit`, `inputs`, `outputs`, `labels`, `on`, `choose`, `table` | logic-and-decisions, computer-hardware, computer-architecture |
| `tracer` | a fixed Python program stepped line by line: highlighted line, condition / loop-variable notes, variables, output, trace table; errors reported like Python | `code`, `inputs`, `vars`, `table`, `maxsteps` | python-1, python-2, programming-techniques |
| `caesar` | a cipher wheel; encrypt / decrypt a message with a shift slider; all 25 shifts for brute force | `text`, `shift`, `mode`, `brute`, `input` | binary-and-data, networks-and-security |
| `stackqueue` | a stack and a queue side by side (or one of them): push / pop, enqueue / dequeue, peek, overflow and underflow; or a fixed list of operations stepped through | `kind`, `items`, `values`, `capacity`, `ops` | data-structures |
| `fsm` | a finite state machine as circles and arrows (vending machine, turnstile, string matcher), fed one symbol at a time by buttons or a fixed input; accepting states, accept / reject, stuck on a missing arrow | `states`, `start`, `accept`, `transitions`, `input`, `buttons` | theory-of-computation |
| `knn` | points of 2–3 groups (given, or seeded clusters), a new point to drag; its k nearest neighbours vote; optional decision regions; groups differ by shape and colour | `points`, `labels`, `classes`, `n`, `seed`, `k`, `query`, `region`, `xlabel`, `ylabel` | ai-basics, ai-and-machine-learning |
| `packets` | a message cut into numbered packets crossing a small router network by seeded routes and link times, arriving out of order and reassembled; optionally one is lost and resent | `message`, `size`, `lose`, `seed` | how-the-internet-works, networks-and-security |

The tracer's interpreter runs: assignment (also `a, b = b, a` and `xs[i] = v`), `+= -= *= /= //= %=`,
int, float, str, bool, list and None values, `+ - * / // % **`, comparisons (chained too), `and or
not in`, `if / elif / else`, `while`, `for … in range(…)` / a list / a string, `break`, `continue`,
`pass`, and the functions `print` (with `sep`, `end`), `input`, `len`, `str`, `int`, `float`, `abs`,
`round`, `min`, `max`, `sum`, `range`, `list`, `ord`, `chr`, `bool` and the methods `append`, `pop`,
`insert`, `upper`, `lower`. Not supported: `def`, `return`, slices, f-strings, dictionaries,
`import`. Run-time errors (`NameError`, `ZeroDivisionError`, `IndexError`, `TypeError`,
`ValueError`) appear at the line that caused them.

Rules: no network access, no user code execution with `eval`; every figure is deterministic or
seeded; text labels come from parameters so the Chinese lesson can translate them.
