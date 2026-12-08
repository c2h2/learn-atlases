# School Coding Atlas — content guide

School Coding Atlas (`/a/coding/`) teaches programming and computing from the first year of school
to the end of school (ages 5–18), in English and Simplified Chinese. It is the sibling of School
Maths Atlas (`/a/school/`) and the school-level companion of the Computer Science Atlas (`/a/cs/`).
Every chapter is a self-contained lesson that a child (with an adult, at stage 1) or a teenager (on
their own, at stages 3–4) can learn the topic from: a concrete problem first, then the idea, then
many worked examples and programs, things to try, quick checks and graded exercises with answers.

The site runs on the same engine as Maths Atlas. Its reference lesson,
`/var/www/f.g77k.com/a/maths/content/en/calculus-1/limits.md`, shows the markup; a good
programming lesson for older students is `/var/www/f.g77k.com/a/cs/content/en/programming-1/control-flow.md`.
Read both before writing. The lesson for a 6-year-old is much shorter and simpler, but it has the
same structure and the same care.

**Status: curriculum skeleton.** Every course and chapter is defined in the `course.json` files.
Write each lesson **by hand**, to the standard below. Never generate lessons, course fields or
exercises from templates, word lists or scripts: a chapter is either written properly or it stays
"to be written". Placeholder text that only looks like a lesson is worse than no lesson.

## 1. Files

```
content/en/<course>/course.json    course record (structure fixed — see §2)
content/en/<course>/<chapter>.md   one lesson per chapter, in the order listed in course.json
content/zh/<course>/…              Chinese overlay and lessons (tools/TRANSLATION_GUIDE_ZH.md)
data/milestones.json               field-wide events for the timeline
data/widgets-local.json            figure types that belong to this atlas (tools/WIDGET_GUIDE.md)
```

The curriculum (36 courses, 281 chapters, seven areas, four stages) is fixed in the `course.json`
files. **Do not rename, add, remove or reorder courses or chapters**: other lessons link to them.

Stages (the `level` of a course):

| level | label | ages | UK | China |
|---|---|---|---|---|
| 1 | Ages 5–7 | 5–7 | Key Stage 1 (Years 1–2) | 小学 1–2 年级 |
| 2 | Ages 7–11 | 7–11 | Key Stage 2 (Years 3–6) | 小学 3–6 年级 |
| 3 | Ages 11–14 | 11–14 | Key Stage 3 (Years 7–9) | 初中 |
| 4 | Ages 14–18 | 14–18 | GCSE and A level Computer Science | 高中信息技术（必修与选择性必修）, 信息学竞赛入门 |

Areas: `thinking` (algorithms and logic), `programming`, `data` (data and information), `systems`
(computers and networks), `creative` (making things: games, gadgets, web pages, projects), `ai`
(artificial intelligence), `society` (digital citizenship).

Topics taught in the sibling atlases are not repeated at length; link to them instead: school
mathematics (binary place value is taught here, but fractions, graphs of functions, probability
are in `/a/school/`), university computer science (`/a/cs/`), machine learning and language models
(`/a/llm/`), digital electronics (`/a/ee/`). Write such links as ordinary Markdown links
(`[School Maths Atlas: place value](/a/school/lesson.php?c=place-value&l=…)`); `[[…]]` references
only reach chapters of this atlas.

## 2. course.json — what to fill in

The generator wrote `slug`, `title`, `full_title`, `area`, `level`, `order`, `prerequisites` and
`next`. You complete:

| field | content |
|---|---|
| `tagline` | one line listing the main topics ("Events, loops, conditions, variables, broadcasts, clones and debugging"). |
| `summary` | 2–3 sentences for the course card: what the learner will be able to do. |
| `overview` | 2–4 paragraphs: what the subject is, why it is worth learning at this age, how the course is organised, what is hard about it and how to approach it, and (stage 1–2) how an adult can help. |
| `outcomes` | 5–9 outcomes, each a sentence starting with a verb ("Write…", "Explain…", "Trace…", "Design…", "Spot…"), at a level that suits the stage ("Give a robot a sequence of instructions to reach a square", not "Specify an algorithm"). |
| `chapters` | the chapter slugs are already listed: fill in `title`, `summary` and `requires` for each, keeping slugs and order; `summary` 1–2 sentences; `requires` = earlier chapters of this course or chapters of prerequisite courses, as `"course/chapter"`. Keep titles plain text, sentence case, short. |
| `history` | 4–8 events `{"year", "title", "detail", "people"}` in chronological order, tied to a machine, language, product or paper whose date you have checked (Jacquard loom 1804, Lovelace’s Note G 1843, Boole 1854, Turing 1936, ENIAC 1945, Grace Hopper’s compiler 1952, Logo 1967, the floor turtle in the early 1970s, BASIC 1964, Python 0.9 1991, the web 1989–91, Scratch 2007, Raspberry Pi 2012, BBC micro:bit 2016…). |
| `references` | 3–6 books, sites or tools `{"title", "authors", "year", "note"}` that children, parents and teachers actually use (e.g. *Hello Ruby*, *Computer Science Unplugged*, the Scratch site, *Python Crash Course*, *Automate the Boring Stuff with Python*, Isaac Computer Science, *Think Python*, CLRS for stage 4 extension, 《信息学奥赛一本通》). `note` says what each is good for and for whom. Give the year of the edition you describe. |

The Chinese overlay `content/zh/<course>/course.json` translates the same fields (see the
translation guide).

The timeline (`data/milestones.json`) holds about 30 milestones `{"year", "title", "detail",
"people", "area"}` with `area` one of the seven area keys.

## 3. Depth targets for every lesson (checked by tools/check.php)

| | stage 1 | stage 2 | stage 3 | stage 4 |
|---|---|---|---|---|
| words of explanation (warns below) | 800 | 1,500 | 2,500 | 3,000 |
| what to aim for | 900–1,500 | 1,800–2,800 | 2,800–4,000 | 3,200–5,000 |

And for every stage (the checker warns below these):

- **≥ 3 numbered blocks** — definitions (`:::definition`), rules (`:::theorem`, shown as "Rule";
  its `:::proof` is shown as "Why it works") and algorithms (`:::algorithm`). At stage 1 a definition
  is one or two plain sentences ("An **algorithm** is a list of steps that tells someone exactly
  what to do.").
- **≥ 4 worked examples** (`:::example` with a `:::solution`): a robot route planned square by
  square, a Scratch script and what the sprite does, a Python program and its exact output, a
  trace table, a binary conversion, a sort with the list after every pass, a query and its result.
- **≥ 1 interactive figure** (§6), 2 is better, each with a caption saying what to try and what
  to notice.
- **≥ 1 quick check** (`:::quiz`), ideally 2–3; **≥ 1 `:::warning`** (a common mistake:
  `=` versus `==`, off-by-one in `range`, "the computer knows what I meant", "a website looks
  professional so it is true"); **one `:::history` block**; a **`:::summary`** ("Key takeaways",
  4–8 bullets) just before the exercises.
- **`## Exercises` with ≥ 8 exercises**, each with a complete `:::solution`: about 3 routine
  (`level=1`), 3 standard (`level=2`) and 2 challenging (`level=3`). At stage 1 they are short
  ("Which instruction is missing?"), and some are things to do away from the screen. At stages 3–4
  include predicting output, finding and fixing a bug, and writing a small program. Add `check="…"`
  when the answer is a single number and say which number to enter ("(Enter the number of
  comparisons.)"). `check` takes numeric expressions only.

Suggested shape (adapt to the topic):

```
(intro, no heading: a concrete problem or activity that motivates the chapter)
## <first idea>            definition, picture, first examples
## <second idea>           how it works, worked examples, figure, quick check
## …                       3–6 main sections in total
## Try it yourself         stage 1–2: an activity away from the screen, or a small project
## Where this leads        short: later chapters/courses that build on this one (with links)
:::summary
## Exercises
```

## 4. Writing for children and teenagers

- **Stage 1 (5–7):** written to be read aloud by an adult. Short sentences, everyday words, one
  idea at a time. Use activities with the body and objects (being a robot, sorting toys, arrows on
  paper) before screens. Introduce each new word in bold with a one-line meaning. No code text
  beyond short instruction lists (`forward 2`, `turn right`); block programs are described in words
  and shown as instruction lists. A short note for the adult (`:::intuition` titled "For the grown-up")
  may explain the bigger idea behind an activity.
- **Stage 2 (7–11):** the child reads with help. Scratch scripts are written as block lists in a
  ```text fence, one block per line, indentation for blocks inside `repeat`/`if`
  (`when green flag clicked` / `repeat 4` / `  move 50 steps` / `  turn ↻ 90 degrees`), using the
  exact English block names of Scratch 3.0 (the Chinese translation uses the Chinese Scratch block
  names). Turtle programs use Python’s `turtle` module, kept tiny.
- **Stage 3 (11–14):** the student reads alone. Python 3 throughout, short programs (≤ 25 lines),
  every program followed by its exact output. Introduce trace tables, pseudocode and flowcharts.
- **Stage 4 (14–18):** the level of GCSE/A level Computer Science and 高中信息技术, with the rigour of
  a good textbook: precise definitions, correctness arguments (loop invariants in plain words,
  induction for recursion), Big-O with reasons, exam-style questions. Python is the main language;
  the olympiad course introduces C++ in its last chapter; pseudocode follows the AQA/OCR style or
  CLRS style — be consistent within a course.
- Voice: "we" for things we work out together, "you" for things to do. Warm, encouraging,
  precise. Never talk down, never say "obviously", "simply", "easy" or "trivial". Mistakes are
  normal: show bugs and how to find them.
- **British spelling** (colour, behaviour, programme for a TV show but *program* for software,
  recognise) except in names, quotations, code and identifiers (`color` in CSS and turtle).
- Sentence case for headings. Original text only — never copy textbooks, curriculum documents,
  tutorials or other people’s code.
- **Correctness is non-negotiable.** Every Python program must run as shown with `python3`
  (3.10+); show its output exactly. Check JavaScript with `node` (DOM code: reason carefully and
  keep it minimal), SQL with `sqlite3`, C++ with `g++ -std=c++17 -Wall`. Scratch scripts must be
  buildable from real Scratch 3.0 blocks. Check every trace table, binary conversion, count and
  answer by running it.
- **Accuracy over currency.** Teach ideas that last. Date anything that changes (app versions,
  devices, which AI tools exist, prices) "as of 2026" and avoid brand promotion; name a product
  only where it is the thing taught (Scratch, Python, micro:bit, Raspberry Pi) or a standard
  example.

### Safety and wellbeing rules

- Online-safety lessons teach children to **tell a trusted adult**, keep personal information
  private, and be kind; they never frighten, never describe abuse in detail, and give the reason
  behind each rule. No real people, no real usernames, no real websites as bad examples.
- Security lessons teach threats **conceptually, always with the defence**: what phishing,
  malware, weak passwords or SQL injection are and how people and systems protect against them.
  No attack recipes, no working exploits, no instructions for getting into accounts or systems
  the reader does not own; examples run only on the reader’s own toy programs.
- Cryptography: Caesar and similar ciphers as puzzles, with the warning that they are not secure;
  real encryption is explained by idea, and real programs use vetted libraries.
- AI lessons: explain honestly what AI tools can and cannot do, that they make mistakes, the
  rules many schools set about using them, and privacy (do not paste personal information).
- Fictional people and data only. Physical computing: low-voltage kits only; safe handling of
  batteries.

## 5. Markup and notation

Markup is exactly as in Maths Atlas — see `/var/www/f.g77k.com/a/maths/tools/CONTENT_GUIDE.md`
§5 for blocks (`:::definition`, `:::theorem`, `:::proof`, `:::example` + `:::solution`,
`:::exercise`, `:::quiz`, `:::warning`, `:::intuition`, `:::application`, `:::history`,
`:::summary`), references (`[[#id]]`, `[[course/chapter]]`, `[[course/chapter#id]]`), answer
checks and KaTeX. Lessons here use definitions, rules and algorithms; no lemmas or corollaries.

Programming conventions:

- **Algorithms** go in `:::algorithm Name {#alg-…}` blocks, as a numbered list of steps (stage
  1–2, plain words) or pseudocode in a ```text fence (stage 3–4).
- **Code listings**: fenced blocks with a language tag (```python, ```javascript, ```html,
  ```css, ```sql, ```cpp, ```text for Scratch blocks, robot instructions and pseudocode,
  ```console for a terminal session with `$ ` prompts). Show output in a separate ```text block
  headed "Output:" or as a `# →` comment for one-liners. Identifiers in running text in backticks.
- **Trace tables** are Markdown tables, one row per step, one column per variable.
- **Numbers**: binary with a subscript in maths ($1011_2$) or `0b1011` in code; hexadecimal `0x2F`
  or $2F_{16}$; units bit (b), byte (B), KB = 1000 B and KiB = 1024 B (say which; school
  syllabuses differ — explain both in data-representation).
- Maths only where it helps (Big-O, binary arithmetic, logic): $\land$ $\lor$ $\lnot$, $O(n^2)$.

## 6. Interactive figures

The available types are in `data/widgets.json`; try each at `/a/coding/lab.php?w=<type>`. Shared
types: `plot`, `sequence`, `truthtable` (logic), `venn` (sorting into groups), `relation`,
`mapping`, `graph` (networks, routes, BFS/DFS/Dijkstra step by step, trees), `permutation`,
`pascal`, `modular` (clock arithmetic, ciphers), `euclid`, `sieve`, `floatline` (floating point),
`markov`, `montecarlo`, `distribution`, `regression`, `bayes`, `transform2d` (moving sprites:
translate, rotate, scale) and `gradientdescent` (how a model learns).

Figures made for this atlas (implemented in `assets/js/widgets/coding.js`; full key lists, defaults
and examples in `data/widgets.json` and on the Lab page; `tools/WIDGET_GUIDE.md` has the details):

| type | use it for | main keys |
|---|---|---|
| `gridrobot` | floor robots, sequences, loops, debugging a route | `cols`, `rows`, `start` (col, row, N/E/S/W; row 1 at the top), `goal`, `walls`, `items` (stars), `program` (`forward 2; left; repeat 4 [forward; right]`), `editor` (buttons that add commands) |
| `turtle` | turtle graphics, repeat, angles of polygons, variables | `program` (`repeat n [forward 100; right 360/n]`, also `penup`, `pendown`, `goto -40 -110`, `setheading 90`, `color black yellow` (pen, fill), `begin_fill` … `end_fill`, `width 3`, `circle 50`, `home`, variables `set n 5` / `add n 5` for growing spirals), `sliders` (`n=5:3:12:1`), `heading` (90 = up, 0 = right as in Python turtle), `grid`, `drawn` |
| `binary` | bits, place value, denary/hex, ASCII, overflow, shifts, two's complement | `bits`, `value`, `mode` (unsigned / signed), `hex`, `ascii`, `shifts` |
| `pixels` | bitmaps, colour depth, file size, run-length encoding | `image` (`00111100; 01000010; …`, digits index the palette), `palette` (`white; black` or up to 16 colours), `width`, `height`, `view` (bits / runs / none), `edit` |
| `sorter` | bubble, insertion, selection, merge and quick sort, counting comparisons and swaps | `list`, `algorithm`, `choose`, `speed`, `seed` |
| `searcher` | linear versus binary search; numbers or words | `list` (in order for binary search), `target`, `method` (both / linear / binary) |
| `gates` | AND, OR, NOT, XOR, NAND, NOR with switches, lamps and truth table; small circuits | `gate` (one gate, reader can switch), `circuit` (`halfadder`, `fulladder` or `S = A XOR B; C = A AND B`), `labels` (`A=Door open; Q=Alarm`), `inputs`, `outputs`, `on`, `table` |
| `tracer` | tracing a short Python program line by line with variables, output and a trace table | `code` (lines separated by ` \| `; after the `\|` and one space, further spaces indent), `inputs` (values for `input()`), `vars`, `table` (changes / full / none), `maxsteps` |
| `caesar` | shift ciphers, encrypting/decrypting, brute force | `text`, `shift`, `mode` (encrypt / decrypt), `brute`, `input` |
| `stackqueue` | stacks and queues, LIFO / FIFO, overflow | `kind` (both / stack / queue), `items`, `values`, `capacity`, `ops` (`push 5; pop; enqueue X; dequeue; peek`) |
| `fsm` | state machines: turnstile, vending machine, pattern matchers | `states` (`S0=even; S1=odd`), `start`, `accept`, `transitions` (`S0,1,S1; …`), `input` (`1011` or `coin push`), `buttons` |
| `knn` | classifying by nearest neighbours, the effect of k | `points` (`x,y,group`, 0–10) or `labels` + `classes` + `n` + `seed`, `k`, `query`, `region`, `xlabel`, `ylabel` |
| `packets` | packet switching, out-of-order arrival, reassembly, resending | `message`, `size`, `lose`, `seed` |
| `flowchart` | flowcharts (terminator, process, input/output, decision, subroutine), tracing one by hand, loops drawn as flowcharts | `nodes` (`s,start,Start; a,io,Input age; d,decision,age >= 12?; y,io,Output "Yes"; e,stop,Stop`), `edges` (`s>a>d; d>y,Yes; d>e,No; y>e`), `run` (step through), `inputs`, `vars` (`total = 0; n = 5`), `maxsteps` |

All text a reader sees in these figures comes either from the interface (translated
automatically) or from your keys: in a Chinese lesson translate `title`, `labels`, word `list`s and
messages in `text`/`code` strings (`print("你好")` is fine), but keep commands (`forward`, `repeat`),
Python keywords and gate names in English. In a `flowchart`, translate box labels and arrow labels
(`d>y,是`) but keep box ids, kinds and variable names; a run-mode label is also the code it runs, so
`Input age` may become `输入 age` and `Output total` `输出 total`, and a label that is not code keeps
its code after `|` (`d,decision,下雨了吗？| rain == 1`). Every value is one line: a `tracer` program is written
`code: total = 0 | for i in range(1, 5): |     total = total + i | print(total)` (four spaces of
indent after `| `). The tracer runs only the small Python subset listed in `data/widgets.json`
(functions and recursion, lists, dictionaries, tuples, slices and f-strings; no classes, `try`, files or imports — see tools/WIDGET_GUIDE.md) — check the program in the Lab before using it.

Example:

```text
:::widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 1
walls: 3,3; 3,4
program: forward; left; forward 3; right; forward 3
caption: Step through the program. Which command would you change to reach the flag?
:::
```

## 7. Check your work

```
cd /var/www/f.g77k.com/a/coding
bash tools/check.sh <course> [<course> …]
```

This typesets every formula with KaTeX, validates figures, checks and references, and prints a
depth table per lesson. Fix every `ERROR` (also on the `build:` line); depth `warn`ings must be
gone for finished lessons. Run `node tools/labcheck.js --lessons` (long timeout) to load every
figure. Preview at `http://f.g77k.com/a/coding/lesson.php?c=<course>&l=<chapter>` (from this
machine: `curl --resolve f.g77k.com:80:127.0.0.1 …` or
`node tools/shot.js "lesson.php?c=…&l=…" out.png`). Read your rendered lesson at least once.
