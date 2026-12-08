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
| `turtle` | a turtle running forward, back, left, right, penup, pendown, goto, setx, sety, setheading, home, color / pencolor / fillcolor, width, circle, begin_fill / end_fill, repeat and variables (`set`, `add`); draws step by step or all at once; numbers are expressions of sliders and variables (details below) | `program`, `sliders`, `heading`, `size`, `grid`, `code`, `speed`, `drawn` | turtle-graphics, block-coding |
| `binary` | a row of bit switches with place values; binary, denary, hex and ASCII character; +1 / −1 with overflow; shifts; signed (two's complement) mode | `bits`, `value`, `mode`, `hex`, `ascii`, `shifts` | binary-and-data, data-representation |
| `pixels` | a pixel grid editor (click, or arrow keys and space); 2–16 colour palette; bit codes or run lengths beside each row; size in bits and bytes | `image`, `palette`, `width`, `height`, `view`, `edit` | patterns-and-pictures, binary-and-data, data-representation |
| `sorter` | bubble, insertion, selection, merge and quick sort on bars, step by step with a sentence per step; comparisons and swaps (moves for merge sort); seeded shuffle, reverse, restore | `list`, `algorithm`, `choose`, `speed`, `seed` | everyday-algorithms, algorithms-1, algorithms-2 |
| `searcher` | linear and binary search side by side on the same list (numbers or words), counting checks; reader picks the target | `list`, `target`, `method` | everyday-algorithms, algorithms-1 |
| `gates` | one gate with a gate chooser, or a small circuit (half adder, full adder, or one gate per line); switches, wires that light up, lamps, the equations and a truth table whose rows set the switches | `gate`, `circuit`, `inputs`, `outputs`, `labels`, `on`, `choose`, `table` | logic-and-decisions, computer-hardware, computer-architecture |
| `tracer` | a fixed Python program stepped line by line: highlighted line, condition / loop-variable notes, variables, output, trace table; `def` functions and recursion with a call-stack panel; dicts, tuples, slices, f-strings; errors reported like Python | `code`, `inputs`, `vars`, `table`, `maxsteps`, `maxdepth` | python-1, python-2, programming-techniques |
| `caesar` | a cipher wheel; encrypt / decrypt a message with a shift slider; all 25 shifts for brute force | `text`, `shift`, `mode`, `brute`, `input` | binary-and-data, networks-and-security |
| `stackqueue` | a stack and a queue side by side (or one of them): push / pop, enqueue / dequeue, peek, overflow and underflow; or a fixed list of operations stepped through | `kind`, `items`, `values`, `capacity`, `ops` | data-structures |
| `fsm` | a finite state machine as circles and arrows (vending machine, turnstile, string matcher), fed one symbol at a time by buttons or a fixed input; accepting states, accept / reject, stuck on a missing arrow | `states`, `start`, `accept`, `transitions`, `input`, `buttons` | theory-of-computation |
| `knn` | points of 2–3 groups (given, or seeded clusters), a new point to drag; its k nearest neighbours vote; optional decision regions; groups differ by shape and colour | `points`, `labels`, `classes`, `n`, `seed`, `k`, `query`, `region`, `xlabel`, `ylabel` | ai-basics, ai-and-machine-learning |
| `packets` | a message cut into numbered packets crossing a small router network by seeded routes and link times, arriving out of order and reassembled; optionally one is lost and resent | `message`, `size`, `lose`, `seed` | how-the-internet-works, networks-and-security |
| `flowchart` | a flowchart with standard shapes (rounded start/stop, process rectangle, input/output parallelogram, decision diamond, subroutine), laid out top to bottom by itself; loops are routed up the side; decision arrows labelled; optional run mode steps through it, highlighting the current box and arrow, working out conditions and assignments and showing variables, inputs used and output | `nodes`, `edges`, `run`, `inputs`, `vars`, `maxsteps`, `speed` | — |

The turtle's commands (one per `;`, Python-style brackets allowed: `forward(100)`, `penup()`, `goto(-50, 80)`):

- **Geometry is Python's turtle (standard mode):** (0, 0) in the middle, x right, y up; headings in degrees
  anticlockwise from east. The `heading` key only sets the start (default 90 = up; write `heading: 0` to match
  a Python program). `setheading a` (`seth`) is absolute in the same measure (0 = right, 90 = up) whatever the
  start; `home` goes to (0, 0) and the start heading, drawing if the pen is down.
- **Moving:** `forward`/`back`, `left`/`right`, `goto x y` (also `goto(x, y)`, `setpos`), `setx`, `sety` — `goto`
  draws if the pen is down and does not turn. Two numbers are separated by a comma or a space; inside one number
  write no spaces or put them round an operator (`goto x + 10 -20` is x + 10 and −20).
- **Circles** as `t.circle`: `circle r`, `circle r extent`, `circle r extent steps`; centre r to the turtle's left
  (right if r < 0), a regular polygon of `1 + int(min(11 + |r|/6, 59) × |extent|/360)` sides unless steps is given.
- **Colour:** `color c` sets pen and fill (as Python), `color pen fill` both, `pencolor`, `fillcolor`; names red,
  orange, yellow, green, blue, purple, pink, brown, grey, black, white, teal or `#rrggbb`. `width` (`pensize`).
- **Fill:** `begin_fill` … `end_fill` fills the polygon of every point the turtle moved to in between (pen up or
  down, circles included) with the fill colour current at `end_fill`, using the even-odd rule like Tk (the middle of a
  five-pointed star stays empty). The fill lies above everything drawn before `begin_fill` and below the lines drawn
  after it, as in Python.
- **Variables:** `set n 5` (also `set n = 5`) gives n a value; `add n 5` adds to it (`add n -4` takes away;
  `set s s*1.1` for other rules). Any number can be an expression of sliders and variables, with the Maths Atlas
  expression language (no `eval`): `forward n`, `right 360/s`, `repeat k*2 [ … ]`. A variable used before `set` is an
  error; maths names (`pi`, `e`, `sin` …) cannot be variables. Variables are shown under the drawing as they change,
  e.g. a growing spiral: `set length 8; repeat 20 [forward length; right 90; add length 8]`.
- Limits: repeat counts 0–360, at most 3000 steps per drawing.

The tracer's interpreter runs a subset of Python 3:

- **Statements:** assignment (chained `a = b = 0`, unpacking `a, b = b, a` and `(p, q), r = …`, targets
  `xs[i]`, `d[k]` and `xs[i:j]`), `+= -= *= /= //= %= **=` (`+=` extends a list in place), `if / elif /
  else`, `while`, `for` over a range, list, tuple, string, dictionary (its keys) or `d.items()` with
  unpacking (`for k, v in d.items():`), `break`, `continue`, `pass`, `def` with parameters and default
  values, `return` (also `return a, b`), `global`, `del`, `assert`.
- **Values:** int, float, str, bool, None, list, tuple, dict (literals, `d[k]`, `d[k] = v`, `in`, `len`,
  KeyError), and functions as values (`key=len`, `lambda x: …`).
- **Expressions:** `+ - * / // % **`, comparisons (chained too), `and or not in is`, `x if c else y`,
  indexing with negative indices, slices `a[i:j]`, `a[i:j:k]` on lists, tuples and strings, f-strings
  (`{expr}`, `{x!r}`, `{x=}` and format specs such as `:.2f`, `:5d`, `:>8`, `:<8`, `:^8`, `:,`, `:.1%`,
  `:08.3f`), list / dict comprehensions.
- **Functions:** `print` (with `sep`, `end`), `input`, `len`, `str`, `int`, `float`, `bool`, `abs`,
  `round`, `min`, `max` (with `key`, `default`), `sum`, `range`, `list`, `tuple`, `dict`, `sorted` (with
  `key`, `reverse`), `reversed`, `enumerate`, `zip`, `map`, `filter`, `any`, `all`, `divmod`, `pow`,
  `format`, `repr`, `type`, `isinstance`, `ord`, `chr`.
- **Methods:** str `upper lower strip lstrip rstrip split join replace find rfind index count startswith
  endswith isdigit isalpha isalnum isspace isupper islower title capitalize swapcase ljust rjust center
  zfill format`; list `append pop insert remove index count sort reverse extend copy clear`; tuple
  `index count`; dict `get keys values items pop setdefault update copy clear`.
- **Calls:** each call of a `def` function is a step at its `def` line ("call fact(3)") and opens a
  frame; its parameters and assignments are local (reading a global works, assigning one needs
  `global`; reading a local before it is set is an UnboundLocalError). The Variables panel shows the
  current frame; a Call stack panel (shown when the program has a `def`) lists every frame with its
  locals, newest on top, and the trace table gains a Function column. `return` is a step that notes the
  value ("fact() returns 6"). Recursion deeper than `maxdepth` (default 50, at most 200; Python's own
  limit is about 1000) stops with `RecursionError: maximum recursion depth exceeded`.

Not supported: sets, classes, `import`, `try / except`, `with`, `*args / **kwargs`, `nonlocal`,
generators (`yield`), the walrus `:=`, triple-quoted strings. Function objects are left out of the
variable lists. Run-time errors (`NameError`, `UnboundLocalError`, `ZeroDivisionError`, `IndexError`,
`KeyError`, `TypeError`, `ValueError`, `AttributeError`, `AssertionError`, `RecursionError`) appear at
the line that caused them.

The flowchart:

- **Boxes** `id,kind,label` separated by `;`: kinds `start`, `stop` (also `end`, `terminator`), `process`,
  `io` (also `input`, `output`), `decision`, `subroutine`. Everything after the second comma is the label
  (spaces and commas allowed); a `|` in it separates the shown label from the code to run.
- **Arrows** `from>to` or `from>to,label`; `a>b>c` is a chain; with no `edges` the boxes are joined in order.
  Only a decision may have two arrows out.
- **Layout:** a depth-first search from the first terminator marks the arrows that go back to a box still
  being explored (loops); the rest are layered by longest path, long arrows get a waypoint per layer, each
  box sits under the box it was reached from, and the first arrow listed out of a decision goes straight
  down while the other leaves from a side corner. Loop arrows run up a lane on the side with fewer boxes
  in the way and enter the target from the side (a box looping to itself re-enters at the top).
- **Run mode** (`run`, on by default when `inputs` or `vars` is given) uses the tracer's interpreter
  (`pyParse`/`pyRun` with a shared variable map — no `eval`): a process box runs its label as one Python
  statement (`x = x + 1`, `a, b = b, a`); an io box `Input a, b` (also Read / Enter / Get / 输入 / 读入) takes the
  next values from `inputs` (numbers become numbers), `Output expr` (also Print / Display / Show / Write /
  输出 / 打印 / 显示) prints; a decision evaluates its label without a trailing `?` / `吗？` / leading `Is`;
  its true arrow is the one labelled Yes / True / Y / 是 / 对 (or the other of a No / False / 否 arrow, else the first).
  Pseudocode `←`, `≥ ≤ ≠ × ÷`, `AND OR NOT TRUE FALSE MOD DIV` and Chinese quotes and brackets are converted
  outside strings, and in a decision a single `=` means `==`. A label the figure cannot run is an error
  when the figure is drawn; run-time errors (NameError …), running out of input and `maxsteps` stop the run with a
  message at that box.

Rules: no network access, no user code execution with `eval`; every figure is deterministic or
seeded; text labels come from parameters so the Chinese lesson can translate them.
