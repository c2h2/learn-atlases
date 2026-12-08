# School Maths Atlas — content guide

School Maths Atlas (`/a/school/`) teaches school mathematics from the first year of school to the
end of school, in four stages by age. Every chapter is a self-contained lesson in English **and**
Simplified Chinese: a friendly explanation, clear definitions, rules with an explanation of why they
work, fully worked examples, pictures to play with, quick checks and practice questions with full
answers.

The curriculum (45 courses, 310 chapters: 33 basic courses and an Olympiad track of 12) is fixed in `tools/CURRICULUM.md` and the course list in
`../tools/atlas-specs/school.json` (repo root). **Do not rename, add, remove or reorder courses or
chapters**: lessons link to each other by slug, also to chapters that are not written yet.

Markup reference lessons from the university Maths Atlas: `../maths/content/en/calculus-1/limits.md`
(markup and structure) — but the tone and depth here depend on the stage (§3).

## 1. Files

```
content/en/<course>/course.json    course record (§2)
content/en/<course>/<chapter>.md   one English lesson per chapter, in the order of CURRICULUM.md
content/zh/<course>/course.json    Chinese overlay (tools/TRANSLATION_GUIDE_ZH.md)
content/zh/<course>/<chapter>.md   Chinese lesson, same block structure as the English one
```

**Both languages are part of the lesson.** A chapter is finished only when the English and the
Chinese files exist and both pass the check. Write the English lesson, then its Chinese version
(following `tools/TRANSLATION_GUIDE_ZH.md`), before going on to the next chapter.

## 2. course.json

The generated stub has `slug`, `title`, `full_title`, `area`, `level`, `order`, `prerequisites`
and `next`. You fill in:

| field | content |
|---|---|
| `tagline` | one line: what the course is about. |
| `summary` | 1–2 sentences. |
| `chapters` | exactly the chapters of the course in `tools/CURRICULUM.md`, in that order: `{"slug", "title", "summary", "requires"}`. `summary` is one sentence built from the scope given there; `requires` lists earlier chapters as `"course/chapter"` (same course or another course of this atlas; slugs from CURRICULUM.md). |
| `overview` | 2–3 paragraphs: what the course is about, why it matters, how it is organised, how to learn it (at stage 1–2 written for the parent or teacher who reads with the child). |
| `outcomes` | 5–8 sentences starting with a verb ("Count…", "Add…", "Explain…", "Solve…"). |
| `history` | 4–8 events `{"year", "title", "detail", "people"}` in order; years BC negative. Accurate facts only: if you are not sure of a date or name, leave the event out. |
| `references` | 3–6 books `{"title", "authors", "year", "note"}` that really exist (well-known textbooks, practice books, popular maths books). If unsure a book exists as described, leave it out. |

Keep titles plain text (Unicode ½, ×, ÷, ², π, √ are fine; no `$…$`).

## 3. Stages, readers and depth

| stage | ages | reader | words (en, checked) | style |
|---|---|---|---|---|
| 1 | 5–7 | a child reading with an adult | 700–1,500 | very short sentences, one idea each, everyday objects (apples, buttons, cars, birds), lots of small numbers, a figure in most sections. Speak to the child ("Let's count the ducks."). |
| 2 | 7–11 | a child, sometimes with an adult | 1,200–2,500 | short sentences, concrete first, then the general rule; methods shown step by step. |
| 3 | 11–14 | a student on their own | 2,000–3,500 | clear explanations, reasons for every rule, simple proofs. |
| 4 | 14–18 | a student preparing for exams and university | 2,500–4,500 | GCSE / A-level (高中) depth: precise definitions, proofs where the syllabus has them, exam-style examples. |

Every lesson, at every stage:

- **Definitions and rules** as numbered blocks (≥ 3 in total, `definition` and `theorem`; the site
  calls a theorem a "Rule"/法则). Each rule is followed by a `proof` block, which the site calls
  "Why it works"/道理: at stages 1–2 a picture-based or counting explanation in a few sentences
  ("Turn the array round: the same dots, so 3 × 4 = 4 × 3."), at stages 3–4 a real proof where the
  syllabus has one.
- **≥ 4 worked examples** (`:::example` with a `:::solution`), every step shown.
- **≥ 1 interactive figure** (`:::widget`, §6), 2–3 is better; the caption says what to try.
- **≥ 1 quick check** (`:::quiz`), 2–3 spread through the lesson.
- **≥ 1 `:::warning`** (a common mistake), and `:::intuition`, `:::remark`, `:::application` as useful.
  At stages 1–2 add one `::: note For parents and teachers` with a practical tip (how to practise
  at home, which mistakes to expect, what comes next).
- **One `:::history` block**: accurate, simple, no invented stories or quotes (tally bones, Egyptian
  and Babylonian numbers, Chinese counting rods and *The Nine Chapters*, Brahmagupta and zero,
  al-Khwarizmi, Fibonacci, Descartes, Newton and Leibniz…).
- **A `:::summary` block** ("Key takeaways", 4–8 bullets) just before the exercises.
- **`## Exercises` with ≥ 8 exercises**: about 3 easy (`level=1`), 3 medium (`level=2`) and 2+
  harder (`level=3`: a puzzle, a reasoning question, at stages 3–4 a proof). Every exercise has a
  complete `:::solution`; add a `:::hint` to harder ones. When the answer is one number, add
  `check="…"` (§5.4) — at stages 1–2 almost every exercise should have one, so children can check.

**Olympiad lessons** (area `olympiad`) follow the same rules at their stage, with these changes:
the main sections teach one method or idea each and show it on 2–3 worked problems ("Problem",
written as `:::example`), from a warm-up to a real competition problem; the exercises are harder
(about 2 `level=1`, 3 `level=2`, 3+ `level=3`), and every solution explains the idea, not just the
working. Problems are original or classical folklore (chickens and rabbits, Gauss's sum, knights and
knaves, the Josephus problem…); never copy a problem from a named competition paper, and never
claim a problem came from a competition unless you are sure. At stages 1–2 the tone stays playful:
puzzles first, the method second. Classic Chinese problem types keep their names in the Chinese
version (鸡兔同笼、植树问题、盈亏问题…); the English names them in plain words.

Shape of a lesson:

```
(intro, no heading: a question or a story from everyday life, maybe a figure)
## <first idea>         definition, picture, first examples, quick check
## <second idea>        rule + why it works, examples, figure
## …                    3–5 main sections
## Where this leads     short, with links to later chapters (skip at stage 1 if it adds nothing)
:::summary
## Exercises
```

## 4. Writing style

- Friendly, warm and precise. Never talk down; never say "easy", "obviously" or "simply".
- **British spelling** and school terms (maths, colour, centre, metre, litre; "times tables",
  "column addition"). Units are metric; money is pounds and pence (£, p) — the Chinese version turns
  £ into 元 and p into 分 with the same numbers, so keep money amounts sensible in both.
- Do not refer to a school year ("In Year 4 you…") in the lesson text: the stages say it.
- Bold a new word where it is defined (`**numerator**`). Sentence-case headings.
- Use numbers and objects children know. No brand names, no sweets as rewards (fruit, toys,
  stickers, marbles are fine), nothing scary.
- Maths in `$…$` even at stage 1 (`$3 + 4 = 7$`), so formulas look the same everywhere; at stage 1
  numbers inside sentences may be plain text ("3 ducks").
- Original text only — never copy textbooks or exam papers.
- **Correctness is non-negotiable.** Check every number in every example, solution and `check=`
  (use `python3` for anything not obvious). A wrong answer in a children's lesson is the worst bug.

## 5. Markup reference

### 5.1 Blocks

```
## Section heading {#optional-id}
### Subsection

Paragraph text with $inline$ maths, **bold**, *italic*, `code`, [a link](https://example.org).

$$
\int_a^b f(x)\,dx = F(b) - F(a)
$$ {#eq-ftc}

- bullet list item (continuation lines indented by two spaces)
  - nested item
1. numbered item

| $x$ | $f(x)$ |
|---|---|
| $1$ | $2$ |

> quotation

```python
code shown verbatim
```
```

Display maths: `$$` on its own line, the formula, `$$` on its own line (or `$$ … $$` on one
line). Add `{#eq-name}` after the closing `$$` to number the equation and refer to it.
**No blank lines inside `$$ … $$`.** For multi-line work use `\begin{aligned} … \end{aligned}`
with `&` and `\\`; for cases use `\begin{cases} … \end{cases}`.

### 5.2 Containers (`:::`)

```
::: definition Continuity {#def-continuous}
A function $f$ is **continuous at** $a$ if …
:::

::: theorem Intermediate value theorem {#thm-ivt}
Statement…
:::

::: proof
Proof text… (the ∎ is added automatically)
:::

::: example Title of the example {#ex-squeeze}
Problem statement…
::: solution
Every step…
:::
:::
```

Kinds and how they render:

| kind | use |
|---|---|
| `definition`, `theorem`, `lemma`, `proposition`, `corollary`, `axiom`, `algorithm` | numbered together (Theorem 3.2, Definition 3.3 …); listed in the site-wide theorem index with their statement. Put the name after the kind; omit for unnamed results. |
| `proof` | follows the result it proves; open by default (`{collapsed}` to close long proofs). |
| `example` | numbered separately (Example 3.1); contains the problem and a nested `solution` (shown open). |
| `exercise` | numbered (Exercise 3.1); attributes `level=1|2|3`, optional `check="…"`; contains the statement, optional `hint`, required `solution`, optional `answer` (short final answer). Hints and solutions are collapsed. |
| `quiz` | quick check: a question, then a list whose items start with `[x]` (correct) or `[ ]`; then a nested `solution` with the explanation (shown after answering). Several `[x]` make it multiple-answer. |
| `remark`, `note` | asides and subtleties |
| `warning` | "Common mistake" — a typical error and why it is wrong |
| `intuition` | geometric or informal picture |
| `application` | uses outside pure maths (physics, statistics, computing, economics…) |
| `history` | historical note (once per lesson) |
| `summary` | "Key takeaways" bullet list |

Containers nest (solution inside example/exercise/quiz). Every `:::kind` line needs a matching
bare `:::` line. Attributes go in `{…}` at the end of the opening line: `#id`, `level=2`,
`check="pi/4"`, `collapsed`.

### 5.3 References

- `[[#thm-ivt]]` → "Theorem 3.2" linked to that block in this lesson (works for any `{#id}`,
  headings, equations `[[#eq-ftc]]` → "(3.1)").
- `[[calculus-1/continuity]]` → link titled with the chapter title (any chapter of any course).
- `[[calculus-1/continuity#thm-ivt]]` → "Theorem 3.2" in another lesson. **Only use anchors you
  created yourself** (same course or another course you are writing); for other courses link the
  chapter instead.
- `[[linear-algebra]]` → link to a course page.
- `[[target|custom text]]` changes the link text.

Unresolved references are errors. Give ids to every important definition, theorem and equation
(`def-…`, `thm-…`, `lem-…`, `eq-…`, `ex-…`), short and stable (they are part of the URL).

### 5.4 Answer checks

`check="…"` on an exercise holds the exact value in the expression language of §6.2, e.g.
`check="3/4"`, `check="2*sqrt(2)"`, `check="pi^2/6"`, `check="e - 1"`. The reader can type any
equivalent expression; it is compared numerically. Only use it when the whole answer is one number.
An exact value is matched to about six significant figures; a value written as a rounded decimal
(`check="9.686"`, `check="2.5e-3"`) also accepts any answer that rounds to it, so state the
precision the exercise expects. Integers are matched exactly.

### 5.5 Maths conventions (KaTeX)

- KaTeX supports standard LaTeX maths (amsmath environments `aligned`, `cases`, `pmatrix`,
  `bmatrix`, `vmatrix`, `array`, `\operatorname`, `\mathbb`, `\mathcal`, `\boldsymbol` …).
  Not supported: `\label`, `\ref`, `\eqref`, `\begin{equation}`, `\newcommand`, `\def`,
  `\DeclareMathOperator`, TikZ, `\usepackage`. Use `{#eq-…}` and `[[#eq-…]]` instead of labels.
- Site macros (data/macros.json): `\R \N \Z \Q \C \F` (blackboard bold), `\Prob \E \Var \Cov \Corr`,
  `\abs{x}`, `\norm{v}`, `\inner{u}{v}`, `\set{x : x>0}`, `\dd` (upright d), `\deriv{f}{x}`,
  `\pdv{f}{x}`, `\eps` (ε), `\rank \tr \Span \sgn \Img \Res \Arg \Log \diag \proj \lcm \ord \Aut
  \Hom \id \supp \erf \curl \divg \Bin`, `\Normal` (𝒩), `\iid`, `\T` (transpose: `A\T`).
- Write `\,dx` before differentials, `\lvert x\rvert` or `\abs{x}` for absolute values, `\colon`
  for function arrows `f\colon A\to B`, `\varepsilon` (or `\eps`) not `\epsilon`.
- Words inside maths: `\text{if } x>0`. A literal dollar sign in text: `\$`.
- Keep inline maths short; put long formulas on their own lines.

## 6. Interactive figures

```
::: widget riemann
f: sin(x) + 1
a: 0
b: pi
n: 8
method: mid
caption: Increase $n$ and watch the error shrink — roughly like $1/n^2$ for midpoint sums.
:::
```

The available figure types, their keys and examples are in `data/widgets.json`; each one can be
tried live at `/a/school/lab.php?w=<type>`. Unknown types or keys are build errors.

### 6.1 Values

`num` values accept constant expressions (`pi/2`, `sqrt(2)`, `1e-3`); `range` is `min, max`;
`points` is `x,y; x,y`; `matrix` is `a,b; c,d` (rows separated by `;`); `list` is separated by
`;`; `sliders` is `a=1:-3:3:0.1; b=2:0:5` (name=value:min:max:step) — slider names can be used
in the figure's expressions.

### 6.2 Expression language (figures and `check`)

`+ - * / ^`, parentheses, implicit multiplication (`2x`, `3(x+1)`, `x y`), factorial `n!`,
comparisons for `if(cond, a, b)`. Constants `pi e tau phi`; `i` in complex figures.
Functions **need parentheses**: `sin(x)`, never `sin x`. Available: `sin cos tan sec csc cot
asin acos atan atan2 sinh cosh tanh asinh acosh atanh exp ln log (log(x) = ln x, log(x, b))
log10 log2 sqrt cbrt root(x,n) abs sign floor ceil round frac min max mod gamma fact binom erf
heaviside sinc clamp if sum(expr, k, from, to) prod(…) re im conj arg`.

## 7. Check your work

```
cd /var/www/f.g77k.com/a/school
bash tools/check.sh <course> [<course> …]
```

This typesets every formula with KaTeX, validates figures, checks and references, and prints a
depth table (words, numbered blocks, examples, exercises, figures, quizzes, proofs) per lesson.
Fix every `ERROR`; depth `warn`ings must be gone for finished lessons. Preview a lesson at
`http://f.g77k.com/a/school/lesson.php?c=<course>&l=<chapter>` (from this machine:
`curl --resolve f.g77k.com:80:127.0.0.1 …`). Read your rendered lesson at least once.
