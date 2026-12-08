HTML and CSS describe a page that sits still. To make a page that *does* something — counts your score, checks your answer, changes colour when you press a button, builds a list from data — we need a programming language, and the one built into every browser is **JavaScript**. Every phone, tablet and computer with a web browser can run it, with nothing to install.

You already know more JavaScript than you think. In Scratch you used variables to keep a score, `if` blocks to make decisions, `repeat` blocks to do things again and again, and you made your own blocks. JavaScript has exactly the same ideas, written as text instead of coloured blocks. This chapter goes through them one by one, comparing each with Scratch (and with Python, if you have met it), and then uses them for the job that makes JavaScript special: changing a web page while it is open. In the next chapter we add **events**, so that the changes happen when the visitor clicks or types.

## Running JavaScript {#sec-running}

JavaScript code is put into a page with the `<script>` element. As with CSS, the best place for it is a separate file:

```html
<script src="script.js" defer></script>
```

This line goes in the `<head>`. `src` is the URL of the script file (relative, like any other); `defer` tells the browser to download the script straight away but to run it only **after** it has read the whole HTML and built the DOM. Note that `<script>` is not a void element: even with `src`, it needs its end tag.

To see what a script is doing, we use the **console** of the developer tools (F12). `console.log(…)` writes a message there, like `print` in Python or the `say` block in Scratch:

```javascript
console.log("Hello from JavaScript!");
console.log(6 * 7);
```

Output in the console:

```text
Hello from JavaScript!
42
```

Visitors never see the console, so `console.log` is a tool for *you*, the programmer, to check what is going on. You can also type JavaScript straight into the console to try things out, as we did in [[web-pages/how-a-web-page-is-made#ex-console]]. Every program in this chapter that does not change a page was run with **Node.js**, a program that runs JavaScript outside a browser, and the outputs shown are exactly what it printed; programs that change a page were run in a real browser.

Every JavaScript statement ends with a semicolon `;`. (JavaScript can often guess where a missing one should be, but the guesses are sometimes wrong, so we always write them.) Comments start with `//` and run to the end of the line.

## Variables and values {#sec-variables}

::: definition Variables in JavaScript {#def-let}
A **variable** is a named place that holds a value. It is created (**declared**) with `let` or `const`:

```javascript
let score = 0;        // a variable whose value can change
const name = "Mia";   // a constant: its value can never be changed
```

After `let`, the variable can be given a new value with `=` (assignment): `score = score + 10;`. Trying to assign a new value to a `const` stops the program with an error. JavaScript's three basic types of value are **numbers** (`42`, `3.5`), **strings** of text in quotes (`"Mia"` or `'Mia'`) and **Booleans**, `true` or `false`.
:::

Use `const` for anything that will not change and `let` for the rest; then a reader can see at once which values are meant to change. (Older code uses `var` instead of `let`; it works slightly differently, and we do not use it.)

::: example A score, in Scratch and in JavaScript {#ex-score}
In Scratch:

```text
when green flag clicked
set score to 0
change score by 10
change score by 5
say (join "Mia has " score)
```

Write the same in JavaScript, and show the output.

::: solution
```javascript
let score = 0;
score = score + 10;
score += 5;
const name = "Mia";
console.log(name + " has " + score + " points");
console.log(`${name} has ${score} points`);
```

Output:

```text
Mia has 15 points
Mia has 15 points
```

`score += 5` is a shorter way of writing `score = score + 5` — the "change by" block. The two `console.log` lines show two ways to build a message. The first joins strings with `+`, like Scratch's `join` block. The second is a **template literal**: a string in backticks `` ` `` (on most keyboards, the key left of 1) in which `${…}` is replaced by the value of what is inside. Template literals are easier to read, like Python's f-strings.
:::
:::

The arithmetic operators are `+`, `-`, `*`, `/` and `%` (the remainder: `7 % 2` is `1`). Unlike Python, JavaScript has one kind of number for whole numbers and decimals alike, so `7 / 2` is `3.5`; to round down use `Math.floor(7 / 2)`, which gives `3`. JavaScript's numbers are stored in binary floating point, as in Python, so `0.1 + 0.2` gives `0.30000000000000004`.

::: warning When + joins instead of adds
`+` means "add" for two numbers but "join" when either side is a string, and JavaScript, unlike Python, does not complain about mixing the two — it quietly turns the number into a string:

```javascript
console.log("5" + 3);
console.log("5" * 3);
console.log(5 + 3 + "1");
console.log("1" + 5 + 3);
```

```text
53
15
81
153
```

`"5" + 3` joins, giving the string `"53"`. `*` has no meaning for strings, so `"5" * 3` turns `"5"` into a number and gives `15`. `+` works left to right: in `5 + 3 + "1"`, first $5 + 3 = 8$, then `8 + "1"` joins to `"81"`; in `"1" + 5 + 3`, everything is joining. This matters because **text typed into a form is always a string**, even if it looks like a number. To add it, turn it into a number first: `Number("12") + 1` gives `13`.
:::

## Decisions {#sec-if}

JavaScript's `if` works just like Scratch's `if … then … else` block and Python's `if`. The condition goes in round brackets, and the blocks of code go in curly brackets.

::: definition if, else if, else {#def-if-js}
```javascript
if (condition1) {
  // runs if condition1 is true
} else if (condition2) {
  // runs if condition1 is false and condition2 is true
} else {
  // runs if neither is true
}
```

The conditions are tested from the top, and only the first block whose condition is true runs. The comparison operators are `===` (equal), `!==` (not equal), `<`, `>`, `<=` and `>=`; conditions are combined with `&&` (and), `||` (or) and `!` (not).
:::

The curly brackets, not the indentation, show which statements belong to the `if` — but indent anyway, by two or four spaces, so that people can see the structure. Editors do it for you.

::: example Grades {#ex-grade}
Write a function `grade` that gives "A" for marks of 80 or more, "B" for 65–79, "C" for 50–64 and "Not yet" below 50, and test it on the marks 92, 65, 64 and 12.

::: solution
```javascript
function grade(mark) {
  if (mark >= 80) {
    return "A";
  } else if (mark >= 65) {
    return "B";
  } else if (mark >= 50) {
    return "C";
  } else {
    return "Not yet";
  }
}

for (const m of [92, 65, 64, 12]) {
  console.log(m, grade(m));
}
```

Output:

```text
92 A
65 B
64 C
12 Not yet
```

When `mark >= 65` is tested we already know the mark is below 80, so there is no need to write `mark >= 65 && mark < 80`. The test marks were chosen at and next to the boundaries, where a mistake such as `>` instead of `>=` would show. (Functions and the `for … of` loop are explained below.) `console.log` with several values separated by commas prints them with spaces between, like Python's `print`.
:::
:::

::: theorem Use === for equality {#thm-triple-equals}
Compare values with `===` and `!==`. They are true only when both values are of the same type and equal. The older operators `==` and `!=` first convert values to a common type, which gives surprising results.
:::

::: proof
The two kinds of equality give different answers whenever the types differ:

```javascript
console.log("5" == 5, "5" === 5, 0 == "", 0 === "");
```

```text
true false true false
```

With `==`, the string `"5"` is converted to the number 5, so `"5" == 5` is true; stranger still, the empty string converts to 0, so `0 == ""` is true. With `===` no conversion happens: a string is never equal to a number. A program that compares a typed answer with `==` may therefore accept answers it should not, or hide the fact that a value has the wrong type. With `===`, what you see is what you compare.
:::

And never write a single `=` in a condition: `if (count = 10)` does not compare, it *assigns* 10 to `count`, and since 10 counts as true, the `if` block always runs. JavaScript gives no error — it is one of the bugs to look for first.

## Loops {#sec-loops}

Scratch has `repeat 10`, `forever` and `repeat until`. JavaScript's loops are `for` and `while`.

::: definition for and while loops {#def-loops}
The **counting loop**

```javascript
for (let i = 1; i <= 5; i++) {
  // body
}
```

has three parts in its brackets: a **start** (`let i = 1`), a **test** checked before each repetition (`i <= 5`), and an **update** done after each repetition (`i++`, which adds 1 to `i`). So the body runs with `i` equal to 1, 2, 3, 4 and 5.

The **while loop** `while (condition) { … }` repeats its body as long as the condition is true, like Scratch's `repeat until` with the condition turned round.

The loop `for (const item of list) { … }` runs the body once for each item of a list (an **array**), like Python's `for item in list:`.
:::

The parts of a counting loop run in a fixed order, which is easiest to see as a diagram of where the program can go next.

::: widget graph
nodes: Start@0,1; Test@1,1; Body@1,0; Update@2,0; After@2.5,1
edges: Start>Test; Test>Body; Body>Update; Update>Test; Test>After
caption: The flow through for (let i = 1; i <= 5; i++) { body }. Start is let i = 1, done once. Test is i <= 5: if true, the body runs, then the update i++, then back to the test; if false, the program leaves the loop to After. Follow the arrows with your finger for i = 1, 2, …: how many times is the test checked? (Six: five times true and once false.) Drag the nodes to rearrange the picture.
:::

::: example A times table {#ex-times}
Print the 7 times table from 1 × 7 to 5 × 7.

::: solution
```javascript
for (let i = 1; i <= 5; i++) {
  console.log(`${i} x 7 = ${i * 7}`);
}
```

Output:

```text
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35
```

In Scratch this is a `repeat 5` with a variable `i` that starts at 1 and is changed by 1 at the end of each repetition; the `for` loop puts the start, the test and the change together on one line. A common slip is `i < 5`, which stops after 4 × 7 — the **off-by-one** error. Check the first and the last time round the loop.
:::
:::

::: example Until the total passes 20 {#ex-while}
What does this program print? Show a trace table.

```javascript
let total = 0;
let n = 1;
while (total < 20) {
  total = total + n;
  n = n + 1;
}
console.log(total, n);
```

::: solution
| step | `total` | `n` | `total < 20`? |
|---|---|---|---|
| start | 0 | 1 | true |
| 1 | 1 | 2 | true |
| 2 | 3 | 3 | true |
| 3 | 6 | 4 | true |
| 4 | 10 | 5 | true |
| 5 | 15 | 6 | true |
| 6 | 21 | 7 | false |

Output:

```text
21 7
```

The program adds 1, 2, 3, … until the total is no longer below 20. A `while` loop is the right choice when we do not know in advance how many repetitions are needed. Make sure something in the body changes the condition, or the loop never ends and the page freezes.
:::
:::

## Functions {#sec-functions}

In Scratch you can make your own blocks with *Make a Block*. In JavaScript you write **functions**.

::: definition Function {#def-function}
A **function** is a named piece of code that can be run (**called**) whenever it is needed:

```javascript
function toFahrenheit(c) {
  return c * 9 / 5 + 32;
}
```

`c` is a **parameter**: a variable that receives a value when the function is called. `return` ends the function and gives back a value. The call `toFahrenheit(100)` runs the body with `c` equal to 100 and has the value `212`.
:::

```javascript
console.log(toFahrenheit(100), toFahrenheit(0), toFahrenheit(37), toFahrenheit(-40));
```

```text
212 32 98.6 -40
```

Functions let us give a name to an idea, test it on its own, and use it many times. JavaScript also has many built-in functions and methods: `Math.round(2.5)` is `3`, `Math.max(3, 9, 4)` is `9`, `Math.random()` gives a random number from 0 up to (not including) 1, `"Hello".length` is `5` and `"hello".toUpperCase()` is `"HELLO"`.

::: quiz
What does this print?

```javascript
let a = 4;
let b = a * 3;
a = a + 1;
console.log(a + b);
```
- [ ] `15`
- [x] `17`
- [ ] `20`
- [ ] `"512"`
::: solution
`b` is worked out as $4 \times 3 = 12$ when its line runs. Changing `a` to 5 afterwards does not change `b`: a variable holds a value, not a formula. So `a + b` is $5 + 12 = 17$. Both are numbers, so `+` adds.
:::
:::

## Changing the page {#sec-dom}

Now for what makes JavaScript in a browser different from Python on a computer: a script can read and change the page. It does so through the **DOM**, the tree of elements from [[web-pages/html-structure#def-dom]]. The whole tree is available to the script as the variable `document`.

::: definition Finding and changing elements {#def-query}
- `document.querySelector(selector)` returns the **first** element that matches a CSS selector, or `null` if there is none. `document.querySelectorAll(selector)` returns all of them.
- An element's `textContent` is the text inside it; assigning to it replaces that text.
- An element's `style` holds its inline style, with property names written in **camelCase**: `element.style.color = "red";`, `element.style.backgroundColor = "gold";`.
- `element.classList.add("done")`, `.remove("done")` and `.toggle("done")` add, remove or switch a class.
- `document.createElement("li")` makes a new element, and `parent.append(child)` adds it as the last child of `parent`.
:::

The selectors are exactly the ones from [[web-pages/css-styling#def-selectors]]. "First" means first in the order of the HTML — which, as we saw, is the order of a depth-first walk through the tree.

::: widget graph
nodes: body@3,4; nav@1.5,3; main@4.5,3; ul 1@1.5,2; h1@3.5,2; ul 2@5.5,2; Home@1,1; Games@2,1; Snake@5,1; Quiz@6,1
edges: body>nav; body>main; nav>ul 1; main>h1; main>ul 2; ul 1>Home; ul 1>Games; ul 2>Snake; ul 2>Quiz
algorithm: dfs
start: body
caption: The tree of a page with a menu list in nav and a list of games in main; the four list items are labelled by their text. Run the depth-first search: the "Discovered" order is document order. document.querySelector("li") returns the first li met in this order — Home, in the menu, which may not be the one you wanted. document.querySelector("main li") skips the menu and returns Snake.
:::

::: example Building a list from data {#ex-todo}
A page `todo.html` has this body, and its head contains `<script src="todo.js" defer></script>`:

```html
<h1 id="title">My to-do list</h1>
<p class="count">Tasks:</p>
<ul id="tasks"></ul>
```

What does the page show after this script has run?

```javascript
const tasks = ["Feed the cat", "Finish homework", "Practise piano"];
const list = document.querySelector("#tasks");
for (const task of tasks) {
  const item = document.createElement("li");
  item.textContent = task;
  list.append(item);
}
document.querySelector(".count").textContent = `Tasks: ${tasks.length}`;
document.querySelector("#title").style.color = "darkgreen";
```

::: solution
The page shows a dark green heading, the paragraph *Tasks: 3* and a bulleted list:

```text
My to-do list

Tasks: 3

• Feed the cat
• Finish homework
• Practise piano
```

The array `tasks` holds three strings, and `tasks.length` is 3. The loop runs once per task: it makes a new `li` element, puts the task's text in it, and appends it to the empty `ul`. In the Elements panel of the developer tools the list now contains three `<li>` elements, although the file `todo.html` has none — exactly the difference between *view source* and the live DOM. The heading has gained `style="color: darkgreen;"`.

This pattern — data in an array, a loop that builds an element for each item — is how most websites show lists of messages, products or search results.
:::
:::

::: warning Cannot read properties of null
If the script runs *before* the browser has built the elements it is looking for, `querySelector` finds nothing and returns `null`, and the first attempt to use the result stops the script with an error in the console such as

```text
Uncaught TypeError: Cannot read properties of null (reading 'append')
```

This happens when a `<script>` without `defer` is in the head: the browser runs it as soon as it meets it, before it has read the body. The same error appears if the selector is misspelt — `"#task"` instead of `"#tasks"`, or `"tasks"` without the `#`. Fixes: use `defer` (or put the `<script>` at the very end of the body), and check selectors in the console with `document.querySelector("#tasks")`, which should show the element, not `null`.
:::

Changing the style directly, as in the last line of [[#ex-todo]], works, but it puts appearance into the script. Usually it is better to add or remove a *class* and leave the colours to the stylesheet: `heading.classList.add("finished")`, with `.finished { color: darkgreen; }` in the CSS. Then a designer can change the colour without touching the code — separation of concerns again.

::: quiz
On the page of the tree figure, what does `document.querySelectorAll("li").length` give, and what does `document.querySelector(".new")` give if no element has the class `new`?
- [ ] `2` and an error
- [x] `4` and `null`
- [ ] `4` and an empty string
- [ ] `2` and `undefined`
::: solution
There are four `li` elements in the page — two in the menu and two in `main` — and `querySelectorAll` finds all of them. `querySelector` returns `null`, meaning "nothing", when no element matches; the error only comes later if the program tries to use that `null` as an element.
:::
:::

::: history Ten days in May
In May 1995 Brendan Eich, working at Netscape, the company whose browser was then the most popular, was asked to create a simple scripting language for web pages. He wrote the first version in about ten days. It was called Mocha, then LiveScript, and finally JavaScript — a name chosen partly to borrow the fame of the Java language, to which it is not closely related. To stop it splitting into incompatible versions, it was standardised in 1997 under the name **ECMAScript**, which is still its official name. A large update in 2015 (ECMAScript 2015, often called ES6) added `let`, `const`, template literals and the `for … of` loop used in this chapter. Today JavaScript runs not only in every browser but also on servers and in apps, and is one of the most widely used programming languages in the world.
:::

## Where this leads

So far our scripts run once, when the page loads. In [[web-pages/events-and-interaction]] they wait for things to happen — a click, a key press, typing in a form — and respond, which is how quizzes, games and calculators on the web work. The ideas of this chapter are the same as in Python; [[python-1/variables-and-values]], [[python-1/decisions-with-if]] and [[python-2/functions]] go deeper into each one, and [[algorithms-1/tracing-algorithms]] practises trace tables like the one in [[#ex-while]].

::: summary
- JavaScript is added with `<script src="script.js" defer></script>` in the head; `defer` runs it after the page has been read. `console.log` prints to the developer console.
- `let` declares a variable, `const` a constant. Values: numbers, strings, Booleans; arrays such as `["a", "b"]`.
- `+` adds numbers but **joins** if either side is a string; text from a form is a string — convert with `Number(…)`. Template literals: `` `Score: ${score}` ``.
- `if (…) { } else if (…) { } else { }`; compare with **`===`** and `!==`; combine with `&&`, `||`, `!`. Never `=` in a condition.
- `for (let i = 1; i <= 5; i++)` counts; `while (…)` repeats until a condition fails; `for (const x of list)` goes through a list. Check the first and last repetition.
- `function name(parameter) { … return value; }` makes your own block.
- `document.querySelector` finds the first element matching a CSS selector (or `null`); change `textContent`, `style`, or better `classList`; build new elements with `createElement` and `append`.
:::

## Exercises

::: exercise Predict the output {level=1}
What does this program print?

```javascript
let a = 4;
let b = a * 3;
a = a + 1;
console.log(a, b);
console.log("a" + a);
console.log(a > b || a === 5);
```

::: solution
```text
5 12
a5
true
```

`b` is 12, worked out before `a` changes to 5. `"a" + a` joins the string `"a"` and the number 5. `a > b` is false, but `a === 5` is true, and `||` needs only one true side.
:::
:::

::: exercise From Scratch to JavaScript {level=1}
Write this Scratch script in JavaScript, using `console.log` for `say`.

```text
when green flag clicked
set lives to 3
repeat 3
  change lives by -1
  say (join "Lives left: " lives)
if lives = 0 then
  say Game over
```

::: solution
```javascript
let lives = 3;
for (let i = 1; i <= 3; i++) {
  lives = lives - 1;
  console.log("Lives left: " + lives);
}
if (lives === 0) {
  console.log("Game over");
}
```

Output:

```text
Lives left: 2
Lives left: 1
Lives left: 0
Game over
```
:::
:::

::: exercise Strings or numbers? {level=1}
Give the value of each expression: `"3" + 4`, `3 + 4`, `"3" * 4`, `"2" + 2 + 2`, `2 + 2 + "2"`, `Number("3") + 4`.

::: solution
`"34"`, `7`, `12`, `"222"`, `"42"`, `7`. With `+`, a string on either side means joining, working from left to right; `*` always means multiplying, so it converts the string to a number.
:::
:::

::: exercise Add the odd numbers {level=2 check="100"}
What does this program print? (Enter the number.)

```javascript
let s = 0;
for (let i = 1; i < 20; i += 2) {
  s = s + i;
}
console.log(s);
```

::: solution
`i` takes the values 1, 3, 5, …, 19 (it goes up by 2, and 21 fails the test `i < 20`), so `s` is $1 + 3 + 5 + \dots + 19 = 100$. The program prints `100`. (The sum of the first $n$ odd numbers is always $n^2$; here $n = 10$.)
:::
:::

::: exercise Two bugs {level=2}
This program should print "ten" after counting ten repetitions. It prints "ten", but `count` is wrong. Find the two bugs. Why does the second bug hide the first?

```javascript
let count = 0;
for (let i = 0; i <= 10; i++) {
  count = count + 1;
}
if (count = 10) {
  console.log("ten");
}
```

::: solution
1. `i` goes from 0 to 10 *inclusive*, which is 11 values, so `count` becomes 11 — an off-by-one error. Use `i < 10` (or start at 1).
2. `if (count = 10)` assigns 10 to `count` instead of comparing; the value 10 counts as true, so "ten" is always printed. Use `===`.

Because of bug 2, the program prints "ten" whatever `count` was, so bug 1 is invisible. (After the `if`, `count` is even 10, hiding the 11.) Printing the variable with `console.log(count)` before the `if` reveals it: it shows `11`.
:::
:::

::: exercise A function of your own {level=2}
Write a function `isEven(n)` that returns `true` if `n` is even and `false` otherwise, and a loop that uses it to print every even number from 1 to 10. Then write a function `initials(first, last)` that returns, for example, `"A.B."` for `initials("Ada", "Byron")`. (Hint: `"Ada"[0]` is `"A"`.)

::: solution
```javascript
function isEven(n) {
  return n % 2 === 0;
}

for (let i = 1; i <= 10; i++) {
  if (isEven(i)) {
    console.log(i);
  }
}

function initials(first, last) {
  return first[0] + "." + last[0] + ".";
}

console.log(initials("Ada", "Byron"));
```

Output:

```text
2
4
6
8
10
A.B.
```

`n % 2 === 0` is itself `true` or `false`, so it can be returned directly; there is no need for an `if`.
:::
:::

::: exercise Countdown on the page {level=3}
A page has `<p id="msg">Hello</p>` and runs this script (with `defer`). What does the paragraph say afterwards? Then change the script so that it also turns the paragraph's text red by adding the class `alert`, and write the CSS rule for that class.

```javascript
const msg = document.querySelector("#msg");
let text = "";
for (let i = 3; i > 0; i--) {
  text = text + i + "... ";
}
msg.textContent = text + "Go!";
```

::: solution
The loop counts *down*: `i` is 3, 2, 1 (`i--` subtracts 1, and 0 fails `i > 0`). `text` grows to `"3... 2... 1... "`, so the paragraph says:

```text
3... 2... 1... Go!
```

The original "Hello" is replaced, not added to. Add one line to the script:

```javascript
msg.classList.add("alert");
```

and to the stylesheet:

```css
.alert {
  color: red;
}
```
:::
:::

::: exercise A table of squares {level=3}
A page has an empty ordered list `<ol id="squares"></ol>`. Write a script that fills it with ten items, `1 x 1 = 1` up to `10 x 10 = 100`, and gives the items whose answer is even the class `even`. How many items get the class? Which line would you change to show the first 20 squares instead?

::: solution
```javascript
const list = document.querySelector("#squares");
for (let i = 1; i <= 10; i++) {
  const item = document.createElement("li");
  const square = i * i;
  item.textContent = `${i} x ${i} = ${square}`;
  if (square % 2 === 0) {
    item.classList.add("even");
  }
  list.append(item);
}
```

A square is even exactly when the number is even, so five items (for 2, 4, 6, 8 and 10) get the class. In a browser, `document.querySelectorAll(".even").length` gives `5`. To show 20 squares, change only the test of the loop to `i <= 20`. The page needs a CSS rule for `.even`, for example a pale background, to make the class visible.
:::
:::
