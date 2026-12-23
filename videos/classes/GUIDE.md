# How to write a class

A class is one lesson told in seven to eight and a half minutes: a voice, and figures that move with it. The browser draws
the figures live (SVG and HTML), so there is no film. One class is one file: `scenes/<atlas>/<course>/<chapter>.js`.

Models to read first: `scenes/maths/linear-algebra/least-squares.js` (short) and `svd.js` (rich). Read `kit.js` whole.

## Commands

```sh
export PATH=~/.cache/maths-tools/node/bin:~/.cache/maths-tools/bin:$PATH
python3 build.py maths/linear-algebra/svd --draft   # speech (cached) and times; prints the length, writes work/…/phrases.txt
node check.js maths/linear-algebra/svd              # pictures of every step in work/…/check/ and a list of problems
sh sheet.sh maths/linear-algebra/svd                # the pictures on contact sheets, twelve each (index.txt names them)
sh pick.sh maths/linear-algebra/svd 005 021 024 030 # some pictures, larger
python3 build.py maths/linear-algebra/svd           # publishes: the class is on the lesson page from this moment
```

## Content

- **The lesson is the source.** Keep its notation, sign conventions, definitions and main examples, so that the class and
  the page agree. Choose: the class carries the main line, the page keeps the long proofs. If the lesson has an error, do
  not copy it; report it.
- 11 to 15 scenes, 30 to 37 steps, **1200 to 1400 spoken words**. The first scene is the title with one or two sentences
  that ask the question of the class. Then the ideas in order, at least one fully worked example, one common mistake, one
  "Try one yourself" with its answer (`Here is one for you … Pause the video to try it.`), and a summary that ends with
  what the next chapter does and `Thank you for watching.`
- Numbered headings: `head(n, 'title')`; a number is a part of the class and may span several scenes (3 to 5 parts).
- **Correct, including the conditions.** Most faults found so far were missing conditions: non-zero, real, square,
  invertible, finite, independent, unit length, "same direction", "in an inertial frame". Say or show each one. Do not
  say "always" or "every" unless it is true. Check every number on the screen and in the voice with Python (numpy, sympy).
- Say what is true of the picture on the screen: "the green arrow" must be green, "on the right" must be on the right.

## Narration

- Plain English for listeners whose first language is not English: short sentences (mostly under 15 words), common words,
  British spelling, no idioms, no jokes that need culture. Speak to "you" and "we". Not "clearly" or "obviously".
- Friendly and quick, but every formula is said in words while it appears. One idea for each step, 25 to 55 words.
- Write **words, not symbols**: "A transpose A", "x one", "two thirds", "minus three", "v squared over c squared", "R three",
  "Z mod six", "S three". Numbers in words. No brackets, slashes, equals signs, or abbreviations such as "e.g.".
- The voice was measured. It says these wrongly, so write the respelling (the captions show the right name):
  `Oiler` Euler, `Arbel` Abel, `Bayzoo` Bézout, `Pwankaray` Poincaré, `Lagronge` Lagrange, `Laplass` Laplace, `Galwah`
  Galois, `Koshy` Cauchy, `Nurter` Noether, `Feezoh` Fizeau, `Minkoffski` Minkowski, `cohsets` cosets (but `coset`).
  These are right as they are: abelian, Cayley, Eisenstein, echelon, Cramer, Lorentz, Michelson, Doppler, monic, bijective.
- The letter *a* is read as the article. Write **`ay`** for the element a ("ay inverse b", "the element ay"); captions show "a". The matrix A needs nothing: build.py speaks a capital A as the letter inside a sentence, and at the start of a sentence when a word like "times", "is" or "transpose" follows. Do not begin a sentence with "A four": write "The group A four".
  Better still, use g, h, x or r where the lesson allows it.
- Names of people and Greek letters: write them normally (Weyl, Lie, Schwarzschild, Christoffel, mu, nu). `SAID` in build.py holds the respelling of those that the voice
  gets wrong, and the captions keep the right name. Indices are hard to follow by ear: say "the metric", "the Ricci tensor", and read out index by index only when the indices are the point.
- For letters that are read one by one, put spaces ("S L two") and give the caption after the array:
  `SCENES.spelt = { 'S L two': 'SL₂', 'G L two': 'GL₂' };`

## Scenes

```js
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));
const SCENES = [
  { id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(9, 'Least squares', 'The best answer when there is no exact one', 'Linear Algebra', 'Maths Atlas'),
    steps: [{ anim: true, say: '…' }] },
  { id: 'fit', chapter: 'The best line',            // `chapter` is the text of the button under the player: 1 to 4 words
    draw: drawFit, html: head(1, 'The best line') + `<div class="cols">…</div>`,
    steps: [{ anim: true, say: '…' }, { say: '…' }] },
];
if (typeof module !== 'undefined') module.exports = SCENES;
```

- `data-s="k"` appears at step k, `data-u="k"` leaves at step k (and takes no room from then on; add `data-gone` if it must
  take no room before either), `data-hl="k"` is highlighted during step k, `data-at="k:0.4"` appears inside step k at u = 0.4
  if the scene's draw calls `late(root, step, u)`.
- `draw(root, step, u)` puts the figure into `.fig` for step `step` at the fraction `u` of that step. It must depend on
  nothing else: people jump about. Steps with `anim: true` are drawn on every frame, the others once with u = 1.
  A figure must not jump between the end of one step and the start of the next.
- `u` follows the voice: `work/…/phrases.txt` lists the part of the step in which each phrase is spoken. **Things appear
  when they are named, not before and not much after.** Do this after the first draft build, then again after a text change.
- The stage is 1280 × 720. Text of a figure is at least 18 px, formulas 24 px or more. Contents: `m('…')` inline formula, `M('…')`
  display formula (KaTeX; `R` is String.raw), `card(tag, body, 'thm' | 'ok' | 'warn' | 'bad')`, classes `cols col grow stack
  two four steps3 readout facts row recipe chips note small soft center sum` in `maths/assets/css/class-player.css`.
- Colours are in `C` and keep their meaning within a class. Main objects `acc`, `g`, `o`, `b`; warnings `y`; errors `r`.
- `globe(cx, cy, r, az, el)` is a sphere: `G.ball()`, `G.path(points, col)` (faint behind), `G.great(a, b)`, `G.vec(point, tangent, col)`; `spin(v, axis, angle)`
  moves a point along a great circle and carries a tangent vector with it (parallel transport along that circle). For other surfaces use `space`.
- Drawing: `plane`, `space` (3D), `grid`, `line`, `arrow`, `path`, `area`, `dot`, `curve`, `corner`, `text`, `mth`, `tip`, `cells`
  and `parens` (matrices, tables), `node` and `link` (graphs, lattices, maps between sets), `ring` (points of a polygon).
  Do not redeclare a name of the kit. Helpers for one class stay in its file.

## What makes it good

- Something moves in most steps, and the movement **is** the explanation: a row operation carries the row, a symmetry
  turns the square, a boost shears the grid. No decoration.
- Nearly every scene has a figure. A screen of text alone is the exception; at most two in a class.
- The title scene has a slow, faint, moving figure of the subject across the whole stage.
- At the end of a step the picture can be read at leisure: all labels in place, none on a line or on another label.

## What the checkers found most often

A second agent checks every class. In the last 21 classes it found faults in each one, nearly always of these kinds; look for them yourself first.

- A condition is missing or a sentence is too strong ("every", "everything", "as if there were none", "always").
- A term is used before it is explained (trace, onto, representative, proper time of what?), or a symbol is on the screen that nobody named.
- The figure runs ahead of the voice or behind it by more than a second, or a formula is on the screen before the voice reaches it.
- A number, sign or direction on the screen does not match the words ("anticlockwise", "twice as fast").
- A word that sounds like another one: "sends one to one" (one-to-one), a sentence that begins with "A three".
- Rings, arrows and labels that vanish suddenly between two steps instead of fading; labels that lie on a line, a dot or the frame.
- An argument with a gap that one more sentence closes. Close it, or say that the lesson page has the proof.

## Before it is finished

1. `check.js` reports 0 problems, and no step takes more than about 8 ms to draw.
2. Look at **every** picture on the contact sheets, at both ends of what moves. Typical faults: a label on a line or cut off by
   the frame, a figure ahead of the voice, a matrix that contradicts the picture beside it, an arrow hidden by another,
   half a screen empty, a colour that changed its meaning.
3. Every number was computed again in Python, apart from the class code.
4. Length between 7:00 and 8:45.
5. Read the narration once more from start to end, as a listener who has not seen the lesson.
