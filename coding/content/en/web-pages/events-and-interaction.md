The scripts of the last chapter ran once, from top to bottom, as soon as the page loaded, and then stopped. That is enough to build a list from data, but not to make a game, a quiz or a calculator. Those need a page that **waits** — that sits quietly until the visitor does something, then responds, then waits again. A button that counts its presses; a box that converts temperatures as you type; a quiz that marks your answers the moment you press "Mark". In each case the program does not decide *when* things happen. The visitor does.

You have programmed like this before. In Scratch, scripts start with hat blocks: `when green flag clicked`, `when this sprite clicked`, `when space key pressed`. Each hat block waits for something to happen and then runs the blocks under it. In JavaScript the "something" is called an **event**, and the code that waits for it is an **event listener**. In this chapter we listen for clicks, typing and key presses, read what the visitor has typed into a form, and put everything together in a small quiz page.

## Events and listeners {#sec-events}

::: definition Event and event listener {#def-event}
An **event** is something that happens on the page, which the browser announces: a click on a button (`"click"`), a change to the text in a box (`"input"`), a key being pressed (`"keydown"`), a form being sent (`"submit"`), the page finishing loading (`"load"`). An **event listener** is a function that the browser runs every time a particular event happens on a particular element. It is attached with `addEventListener`:

```javascript
button.addEventListener("click", sayHello);
```

means "whenever `button` is clicked, run the function `sayHello`". A function used like this is often called an **event handler**.
:::

The Scratch hat blocks have direct partners:

| Scratch | JavaScript |
|---|---|
| `when this sprite clicked` | `element.addEventListener("click", …)` |
| `when space key pressed` | `document.addEventListener("keydown", …)` and test whether `event.key === " "` |
| `when green flag clicked` | the script itself, which runs when the page has loaded |
| `when I receive [message]` | your own functions, called from several listeners |

::: example A click counter {#ex-counter}
Make a page with a button that counts how many times it has been pressed, and a Reset button.

::: solution
`counter.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Counter</title>
    <script src="counter.js" defer></script>
  </head>
  <body>
    <p>Button pressed <span id="count">0</span> times.</p>
    <button id="add">Press me</button>
    <button id="reset">Reset</button>
  </body>
</html>
```

`counter.js`:

```javascript
let count = 0;
const display = document.querySelector("#count");
const addButton = document.querySelector("#add");
const resetButton = document.querySelector("#reset");

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function reset() {
  count = 0;
  display.textContent = count;
}

addButton.addEventListener("click", addOne);
resetButton.addEventListener("click", reset);
```

When the page loads, the script runs from top to bottom: it creates `count`, finds the three elements and attaches two listeners — and then it ends. Nothing else happens until a click. After three clicks on *Press me*, the page says *Button pressed 3 times.*; after *Reset* and one more press it says *Button pressed 1 times.* (Making it say "1 time" is [[#ex-plural]].) In a headless browser, clicking the buttons in this order gives exactly these two messages.

The variable `count` is declared *outside* the functions, so it keeps its value between clicks. If it were declared inside `addOne`, it would start again at 0 at every click and the page would always say 1. The `<span>` is an inline box around the number, so that the script can change the number without rewriting the whole sentence.
:::
:::

::: warning addOne or addOne()?
`addButton.addEventListener("click", addOne);` gives the browser the *function itself*, to run later. It is a very common mistake to write

```javascript
addButton.addEventListener("click", addOne());
```

With brackets, `addOne()` is **called at once**, while the listener is being set up — so the page shows 1 straight away — and what is handed to `addEventListener` is the function's *result*, which is `undefined`. The browser silently ignores a listener of `undefined`, so clicking then does nothing, and there is no error message. Read the line aloud: "when clicked, run addOne", not "run addOne now".
:::

Often the handler is short and used only once, so it is written straight into the call, without a name — an **anonymous function**:

```javascript
resetButton.addEventListener("click", function () {
  count = 0;
  display.textContent = count;
});
```

The two forms do exactly the same thing. Notice how the brackets close at the end: `}` ends the function and `);` ends the call to `addEventListener`.

## Programs that wait {#sec-event-driven}

A program built from listeners is called **event-driven**. It is organised quite differently from the programs of [[web-pages/javascript-basics]].

::: algorithm How the browser runs an event-driven page {#alg-event-loop}
```text
1. Load the page and run its scripts from top to bottom.
   (The scripts set up variables and attach listeners.)
2. Repeat for as long as the page is open:
     wait until an event happens (a click, a key, typing, ...);
     for each listener attached to that event on that element:
         run the listener function to the end;
     update the screen.
```
:::

Two consequences matter in practice. First, a listener should do its job quickly and finish: while it runs, the browser cannot respond to anything else, so a listener with a very long loop freezes the page. Second, the only way for one click to affect the next is through variables that live *outside* the listeners — like `count` above. Those variables are the page's **state**: everything the page remembers. A useful way to design an interactive page is to list its possible states and the events that move it from one state to another, as a **state machine**.

::: widget fsm
states: Light=light theme; Dark=dark theme
start: Light
transitions: Light,click,Dark; Dark,click,Light
caption: A theme switch as a state machine: two states, and one event, a click on the switch, that moves between them. Click the button a few times. The page must remember which state it is in; in the code, that memory is a class on the body (dark or not), and the listener toggles it — see [[#ex-theme]].
:::

::: example A theme switch {#ex-theme}
In [[web-pages/css-styling]] (the last exercise) we wrote CSS rules for `body.dark`. Write the button and the script that switch between the light and dark themes, and make the button's text say which theme a click will switch to.

::: solution
```html
<button id="theme">Dark theme</button>
```

```javascript
const themeButton = document.querySelector("#theme");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light theme";
  } else {
    themeButton.textContent = "Dark theme";
  }
});
```

`classList.toggle("dark")` adds the class if it is missing and removes it if it is there — exactly the two arrows of the state machine. `classList.contains("dark")` asks which state we are now in. The script does not mention a single colour: the colours stay in the stylesheet, and the script only changes the state.
:::
:::

Games have more states. A simple arcade game might be in a menu, playing, paused, or over, and the same key may mean different things in different states — the space bar starts the game from the menu but makes the player jump while playing.

::: widget fsm
states: Menu=menu; Play=playing; Pause=paused; Over=game over
start: Menu
transitions: Menu,start,Play; Play,pause,Pause; Pause,resume,Play; Play,lose,Over; Over,restart,Menu
caption: The states of a small game and the events that move between them. Try the sequence start, pause, resume, lose, restart. Then try pressing pause while in the menu: there is no arrow for it, so a well-written game simply ignores that event in that state. In the code, the state is one variable, and each listener begins by checking it, for example if (state === "playing").
:::

::: quiz
On the counter page, the line `let count = 0;` is moved from the top of the script to the first line inside `addOne`. What does the page show after five clicks on *Press me*?
- [ ] Button pressed 5 times.
- [x] Button pressed 1 times.
- [ ] Button pressed 0 times.
- [ ] An error in the console
::: solution
Each click runs `addOne` from the start, so each click creates a new `count` equal to 0 and adds 1. The page remembers nothing between clicks. State that must survive from one event to the next has to be kept in a variable outside the listener.
:::
:::

## Reading what the visitor types {#sec-input}

Every form control from [[web-pages/forms]] has a `value` property, which holds what the visitor has typed or chosen. Two events are especially useful:

- `"input"` happens on a box **every time its value changes** — after every key stroke, paste or deletion — so the page can respond while the visitor types;
- `"submit"` happens on a **form** when it is sent, by a click on its submit button or by Enter.

::: definition Reading a control {#def-value}
For a text, number or email box, or a `<select>`, `element.value` is its current value, **always a string** (an empty string `""` if nothing has been entered). Convert it with `Number(…)` before doing arithmetic. For a checkbox, `element.checked` is `true` or `false`. For a group of radio buttons in a form, `form.elements.groupName.value` is the `value` of the chosen button, or `""` if none is chosen.
:::

::: example A live converter {#ex-converter}
Make a page that converts a temperature from Celsius to Fahrenheit while the visitor types.

::: solution
```html
<label for="celsius">Temperature in °C</label>
<input type="number" id="celsius">
<p id="answer">Type a temperature.</p>
```

```javascript
const box = document.querySelector("#celsius");
const answer = document.querySelector("#answer");

box.addEventListener("input", function () {
  if (box.value === "") {
    answer.textContent = "Type a temperature.";
    return;
  }
  const c = Number(box.value);
  const f = c * 9 / 5 + 32;
  answer.textContent = `${c} °C is ${f} °F`;
});
```

Typing 3 shows *3 °C is 37.4 °F*; typing a 7 after it immediately shows *37 °C is 98.6 °F*; deleting both digits brings back *Type a temperature.*; and typing -40 shows *-40 °C is -40 °F*. (These are the messages a headless browser showed when we typed exactly that.)

The `if` handles the empty box: `Number("")` is `0`, so without it, clearing the box would claim *0 °C is 32 °F*. `return` ends the listener early. The label is a proper `<label>`, as [[web-pages/forms#thm-label]] requires — interactive pages must still be usable with a screen reader.
:::
:::

::: warning "2" + "3" is "23"
A page has two number boxes and an Add button whose listener does

```javascript
const a = document.querySelector("#a").value;
const b = document.querySelector("#b").value;
document.querySelector("#out").textContent = a + b;
```

Typing 2 and 3 and clicking Add shows **23**. Even in a `type="number"` box, `value` is a string, and `+` joins strings. Convert first: `Number(a) + Number(b)` gives 5. This is the single most common bug in interactive pages, and it hides well, because a test with only one box would never show it.
:::

### Forms that stay on the page

When a form is submitted, the browser normally sends the data to the form's `action` URL and loads a new page, as in [[web-pages/forms#sec-where]]. If the script itself is going to deal with the answers, we must stop that.

::: theorem Stop the page from reloading {#thm-prevent-default}
In a `"submit"` listener that handles the data on the page, call `event.preventDefault()` first. The listener receives an **event object** as its parameter, describing what happened; its method `preventDefault()` cancels the browser's usual response to the event — here, sending the form and loading a new page.
:::

::: proof
Without `preventDefault()`, the listener runs, changes the page — and then the browser carries on with its default action and loads the `action` URL (with no `action`, the same page again). The new copy of the page starts from scratch, so the changes the listener made vanish a moment after they appear: the score flashes up and disappears. With `preventDefault()` the default action never happens, so the page, with all its state, stays as the listener left it. Using the `"submit"` event rather than a `"click"` on the button has a second advantage: it also runs when the visitor presses Enter, and the browser still checks `required` and the other validation attributes first.
:::

## A quiz page {#sec-quiz}

Now we can put everything together.

::: example A self-marking quiz {#ex-quiz}
Build a three-question quiz: two multiple-choice questions and one with a number to type in. Pressing *Mark my answers* shows the score on the page, and a perfect score gets the class `perfect`.

::: solution
The body of `quiz.html` (its head links `quiz.js` with `defer`):

```html
<h1>Web quiz</h1>
<form id="quiz">
  <fieldset>
    <legend>1. Which language describes how a page looks?</legend>
    <input type="radio" id="q1a" name="q1" value="html">
    <label for="q1a">HTML</label>
    <input type="radio" id="q1b" name="q1" value="css">
    <label for="q1b">CSS</label>
    <input type="radio" id="q1c" name="q1" value="js">
    <label for="q1c">JavaScript</label>
  </fieldset>
  <fieldset>
    <legend>2. Which tag makes a link?</legend>
    <input type="radio" id="q2a" name="q2" value="a">
    <label for="q2a">&lt;a&gt;</label>
    <input type="radio" id="q2b" name="q2" value="link">
    <label for="q2b">&lt;link&gt;</label>
  </fieldset>
  <p>
    <label for="q3">3. What is 6 * 7 in JavaScript?</label>
    <input type="number" id="q3" name="q3">
  </p>
  <button type="submit">Mark my answers</button>
</form>
<p id="result"></p>
```

`quiz.js`:

```javascript
const form = document.querySelector("#quiz");
const result = document.querySelector("#result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let score = 0;
  if (form.elements.q1.value === "css") {
    score = score + 1;
  }
  if (form.elements.q2.value === "a") {
    score = score + 1;
  }
  if (Number(form.elements.q3.value) === 42) {
    score = score + 1;
  }
  result.textContent = `You scored ${score} out of 3.`;
  if (score === 3) {
    result.classList.add("perfect");
  } else {
    result.classList.remove("perfect");
  }
});
```

We tested it in a headless browser. Submitting with nothing answered gives *You scored 0 out of 3.* Choosing CSS, `<link>` and typing 42 gives *You scored 2 out of 3.*, and the page does not reload. Changing the second answer to `<a>` and marking again gives *You scored 3 out of 3.* with the class `perfect`.

Things to notice: the score starts at 0 *inside* the listener, because each marking starts afresh (unlike the counter); the typed answer is converted with `Number` before comparing with `===`; and the `else` removes the class, so that a perfect result followed by a worse one does not stay highlighted. The answers are written in the script, so anyone who opens the developer tools can read them — fine for practice, but a quiz that really counts must be marked on a server.
:::
:::

## Keys {#sec-keys}

Key presses are announced as `"keydown"` events. Listening on the whole `document` catches keys wherever the visitor is on the page. The event object's `key` property says which key it was: `"a"`, `"A"` (with Shift), `" "` (the space bar), `"Enter"`, `"ArrowLeft"`, `"ArrowRight"`, `"ArrowUp"`, `"ArrowDown"`.

::: example Moving along a track {#ex-keys}
Show a "player" `@` on a track of ten places, drawn as text, which the left and right arrow keys move one place at a time without leaving the track.

::: solution
```html
<p>Use the left and right arrow keys.</p>
<pre id="track"></pre>
```

```javascript
const track = document.querySelector("#track");
let position = 0;

function draw() {
  track.textContent = "-".repeat(position) + "@" + "-".repeat(9 - position);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight" && position < 9) {
    position = position + 1;
  } else if (event.key === "ArrowLeft" && position > 0) {
    position = position - 1;
  }
  draw();
});

draw();
```

The page starts as `@---------`. After three presses of → it shows `---@------`; then ← and the key A give `--@-------` (A matches neither test, so nothing moves); then three presses of ← give `@---------` — the third press is ignored, because `position > 0` is false at the left end. The `<pre>` element shows text in a monospace font with its spaces kept, so the track lines up. `"-".repeat(3)` is `"---"`.

The conditions `position < 9` and `position > 0` keep the player on the track; they are the "if touching edge" checks of a Scratch game. Notice that `draw()` is called once at the end of the script, to draw the starting position before any key is pressed. A real game would draw on a `<canvas>` element instead of with text, but its structure — state in variables, listeners that change the state, a function that draws the state — would be the same.
:::
:::

::: quiz
In the track example, the player is at position 9 (the right end) and the visitor presses → five times and then ← twice. Where is the player?
- [ ] 2
- [x] 7
- [ ] 12
- [ ] 9
::: solution
At position 9, `position < 9` is false, so the five presses of → do nothing. The two presses of ← each subtract 1: $9 - 2 = 7$.
:::
:::

Interactive pages must work for everyone. Use real `<button>` elements for things to click, not a `<div>` with a click listener: a button can be reached with the Tab key and pressed with Enter or Space, and a screen reader announces it as a button, while a `<div>` does none of this. And any game that needs the arrow keys should, if possible, also offer buttons for people using touch screens.

::: history Events and the web
Event handlers arrived together with JavaScript in Netscape Navigator 2.0 in 1996, written as attributes in the HTML, such as `<button onclick="addOne()">`. You will still find this style in old pages, but it mixes behaviour into the content. The method `addEventListener`, which keeps the script separate from the HTML and allows several listeners for the same event, was standardised by the W3C in 2000, though one widely used browser supported it only from 2011. Today events are not only for web pages: phone apps, desktop programs and games are almost all event-driven, built around a loop that waits for something to happen.
:::

## Where this leads

With events, the course has all the parts of a web application: structure, style and behaviour. [[web-pages/publishing-and-accessibility]] checks a finished site so that everyone can use it — including the keyboard and screen-reader checks mentioned above — and puts it online. State machines like the ones in this chapter are studied properly in [[theory-of-computation]]. Building a larger interactive project, with planning and testing, is the subject of [[software-projects]].

::: summary
- An **event** is something that happens (`click`, `input`, `keydown`, `submit`); an **event listener** is a function the browser runs whenever it happens: `element.addEventListener("click", handler)`.
- Pass the function, `handler`, not `handler()`.
- Event-driven pages set up listeners and then **wait**. Variables outside the listeners hold the page's **state** between events; a state machine is a good way to plan it.
- `element.value` is what was typed — **always a string**; convert with `Number`. `checked` is the state of a checkbox; `form.elements.name.value` the chosen radio button.
- The `"input"` event fires on every change, for live updates; the `"submit"` event fires when a form is sent — call `event.preventDefault()` to keep the page.
- `document.addEventListener("keydown", …)` and `event.key` respond to keys.
- Use real buttons and labels, so that interactive pages work with keyboards and screen readers.
:::

## Exercises

::: exercise Which event? {level=1}
Which event and which element would you listen to for each? (a) "When the Start button is pressed, start the timer." (b) "Show how many characters are left as the visitor types a message." (c) "When the player presses the space bar, jump." (d) "When the order form is sent, show a thank-you message instead."

::: solution
(a) `"click"` on the Start button. (b) `"input"` on the message box (or text area). (c) `"keydown"` on `document`, checking `event.key === " "`. (d) `"submit"` on the form, with `event.preventDefault()`.
:::
:::

::: exercise Count the clicks {level=1 check="13"}
A page shows a number, starting at 0, and has three buttons: +1 (adds 1), ×2 (doubles) and Reset (sets it to 0). A visitor presses +1, ×2, +1, ×2, ×2, +1. What number is shown? (Enter the number.)

::: solution
$0 \to 1 \to 2 \to 3 \to 6 \to 12 \to 13$. Each click runs its listener once, in the order the clicks happen, changing the same state variable.
:::
:::

::: exercise The silent button {level=1}
This page shows "Clicked!" as soon as it loads, and clicking the button afterwards does nothing. No error appears in the console. Explain and fix.

```javascript
const button = document.querySelector("#go");
const message = document.querySelector("#message");

function showMessage() {
  message.textContent = "Clicked!";
}

button.addEventListener("click", showMessage());
```

::: solution
`showMessage()` with brackets calls the function immediately, while the listener is being attached — so "Clicked!" appears at once — and passes its result, `undefined`, to `addEventListener`, which ignores it without an error. Pass the function itself:

```javascript
button.addEventListener("click", showMessage);
```
:::
:::

::: exercise Adding two boxes {level=2}
A page has two number boxes, `#a` and `#b`, and a button. Write the listener that shows their sum in `#out`. Explain what goes wrong without `Number`, and what your program shows if one box is empty. Improve it so that it shows "Please fill in both boxes." in that case.

::: solution
```javascript
document.querySelector("#go").addEventListener("click", function () {
  const a = document.querySelector("#a").value;
  const b = document.querySelector("#b").value;
  const out = document.querySelector("#out");
  if (a === "" || b === "") {
    out.textContent = "Please fill in both boxes.";
  } else {
    out.textContent = Number(a) + Number(b);
  }
});
```

Without `Number`, `value` gives strings and `+` joins them: 2 and 3 give `23`. Without the `if`, an empty box becomes `Number("")`, which is 0, so the sum would quietly treat a missing number as 0 — a wrong answer with no warning.
:::
:::

::: exercise Characters left {level=2}
Write the HTML and JavaScript for a message box with a limit of 50 characters and a line under it that says, while the visitor types, how many characters are left ("50 characters left" when empty). (Hint: a string's `length` is its number of characters.)

::: solution
```html
<label for="msg">Your message</label>
<textarea id="msg" maxlength="50" rows="3"></textarea>
<p id="left">50 characters left</p>
```

```javascript
const box = document.querySelector("#msg");
const left = document.querySelector("#left");

box.addEventListener("input", function () {
  const remaining = 50 - box.value.length;
  left.textContent = `${remaining} characters left`;
});
```

Typing "Hello" makes it say *45 characters left*. `maxlength="50"` stops the visitor typing more, so `remaining` never goes below 0. (For extra polish, write "1 character left" when `remaining` is 1.)
:::
:::

::: exercise One time, two times {level=2 #ex-plural}
Change `addOne` in the counter of [[#ex-counter]] so that the page says *Button pressed 1 time.* when the count is 1, and *times* otherwise. Do the change so that `reset` gets it too, without copying code.

::: solution
Change the HTML so that the script controls the whole sentence: `<p id="count">Button pressed 0 times.</p>`. Then put the drawing in one function, used by both listeners:

```javascript
function show() {
  if (count === 1) {
    display.textContent = "Button pressed 1 time.";
  } else {
    display.textContent = `Button pressed ${count} times.`;
  }
}

function addOne() {
  count = count + 1;
  show();
}

function reset() {
  count = 0;
  show();
}
```

This is the same pattern as `draw()` in [[#ex-keys]]: one function that shows the current state, called whenever the state changes. It means the rule for showing the state is written in one place.
:::
:::

::: exercise Show the right answers {level=3}
Extend the quiz of [[#ex-quiz]] so that, after marking, each question's `fieldset` (or `p` for question 3) gets the class `right` or `wrong`, and the CSS shows right answers with a green border and wrong ones with a red border. Make sure that marking a second time updates the borders correctly.

::: solution
Give the three containers ids in the HTML — `<fieldset id="box1">`, `<fieldset id="box2">`, `<p id="box3">` — and write a helper function that sets the class:

```javascript
function mark(boxId, isRight) {
  const box = document.querySelector(boxId);
  box.classList.remove("right", "wrong");
  if (isRight) {
    box.classList.add("right");
  } else {
    box.classList.add("wrong");
  }
  return isRight;
}
```

Inside the submit listener, after `preventDefault()`:

```javascript
let score = 0;
if (mark("#box1", form.elements.q1.value === "css")) {
  score = score + 1;
}
if (mark("#box2", form.elements.q2.value === "a")) {
  score = score + 1;
}
if (mark("#box3", Number(form.elements.q3.value) === 42)) {
  score = score + 1;
}
```

and in the CSS:

```css
.right { border: 3px solid green; }
.wrong { border: 3px solid red; }
```

Removing both classes before adding one is what makes a second marking correct: without it, a question answered wrongly and then rightly would have both classes. Colour should not be the only signal — people who cannot tell red from green would miss it — so it is even better to add a word, for example by setting the `legend`'s text to end with "✓ right" or "✗ wrong".
:::
:::

::: exercise Traffic lights {level=3}
A page simulates a UK traffic light, which goes red → red and amber → green → amber → red. One button, *Next*, moves it on. (a) Draw it as a state machine. (b) Write the script, keeping the state in one variable and showing the state in a paragraph `#light`. (c) How many presses of *Next* bring the light from red back to red?

::: solution
(a) Four states, Red, RedAmber, Green, Amber, with one event, *next*: Red → RedAmber → Green → Amber → Red.

(b)

```javascript
const light = document.querySelector("#light");
let state = "red";

function show() {
  if (state === "red") {
    light.textContent = "Red: stop";
  } else if (state === "redamber") {
    light.textContent = "Red and amber: get ready";
  } else if (state === "green") {
    light.textContent = "Green: go if the way is clear";
  } else {
    light.textContent = "Amber: stop if it is safe to";
  }
}

document.querySelector("#next").addEventListener("click", function () {
  if (state === "red") {
    state = "redamber";
  } else if (state === "redamber") {
    state = "green";
  } else if (state === "green") {
    state = "amber";
  } else {
    state = "red";
  }
  show();
});

show();
```

(c) Four presses: one for each arrow of the cycle. The listener only changes the state and then calls `show()`, so the two jobs — "what happens next" and "how it looks" — stay separate, and a later version could replace the text by three coloured circles by changing `show` alone.
:::
:::
