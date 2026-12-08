Our pages so far look plain: black text in a standard font on a white background, headings in bold, blue underlined links. That is the browser's **default style**, and every unstyled page in the world looks roughly the same. Yet the same HTML can be dressed in completely different ways — playful or serious, bright or calm, a newspaper or a comic. In 2003 a website called the *CSS Zen Garden* made this point famous: it offered one fixed HTML page and invited designers to send in stylesheets, and hundreds of them turned the same words into hundreds of completely different-looking pages.

The language that does the dressing is **CSS**. In this chapter we learn how a CSS rule is built, where to put rules so that a whole site shares them, how colours are written (including the six-digit codes such as `#ff8800` that you see everywhere), how to choose fonts, and how to aim a rule at exactly the elements we want with **selectors** and **classes**. Finally we answer the question every CSS writer meets on their first day: when two rules disagree, which one wins?

## Rules, selectors and properties {#sec-rules}

A stylesheet is a list of **rules**. Each rule says which elements to style and how.

::: definition CSS rule {#def-rule}
A **CSS rule** has a **selector**, which chooses the elements the rule applies to, and a block of **declarations** in curly brackets. Each declaration is a **property**, a colon, a **value** and a semicolon:

```css
h1 {
  color: navy;
  font-size: 40px;
}
```

Here the selector is `h1`, so the rule applies to every `h1` element. It has two declarations: the property `color` gets the value `navy`, and the property `font-size` gets the value `40px` (40 pixels).
:::

Spaces and line breaks do not matter in CSS, so `h1 { color: navy; font-size: 40px; }` on one line is the same rule; the layout above, with one declaration per line, is the usual style because it is easy to read and to change. The semicolon *separates* declarations — strictly the last one does not need it, but always writing it means you can add another line later without breaking anything.

Comments in CSS are written between `/*` and `*/`:

```css
/* Main headings: dark blue and large */
h1 {
  color: navy;
}
```

::: example A first stylesheet {#ex-first-css}
What does this stylesheet do to a page?

```css
body {
  background-color: lightyellow;
  font-family: Verdana, sans-serif;
}
h1 {
  color: darkgreen;
  text-align: center;
}
p {
  line-height: 1.5;
}
```

::: solution
- The whole page gets a pale yellow background, and all its text is in the font Verdana — or, if the visitor's device does not have Verdana, in its standard **sans-serif** font (letters without the little "feet" called serifs).
- Every `h1` heading is dark green and centred.
- Every paragraph has its lines spaced 1.5 times the height of the letters, which makes long text easier to read.

Notice that the headings are in Verdana too, although no rule says so. Many properties, including the font and the text colour, are **inherited**: an element takes them from its parent unless a rule says otherwise. Setting the font once on `body` sets it for the whole page.
:::
:::

## Where CSS goes {#sec-where}

There are three places to write CSS.

1. **An external stylesheet**: a separate file, such as `style.css`, linked from the `<head>` of each page:

   ```html
   <link rel="stylesheet" href="style.css">
   ```

   `rel="stylesheet"` says what kind of file it is; `href` is its URL, relative to the page, exactly like a link.
2. **A `<style>` element** in the `<head>` of one page, with rules inside it. These rules affect only that page.
3. **A `style` attribute** on one element: `<p style="color: red;">`. This affects only that element.

::: theorem Use one external stylesheet {#thm-external}
Put the style of a site in one external stylesheet, linked from every page. Use `<style>` and `style` attributes only for quick experiments.
:::

::: proof
This is separation of concerns, [[web-pages/how-a-web-page-is-made#thm-separation]], put into practice. With one external stylesheet, every page of the site looks the same automatically, a change to the design is made in one file, and the stylesheet is downloaded once and then taken from the browser's cache for every other page. With `style` attributes, the same declarations are copied into hundreds of elements; changing the design means editing every one of them, and the HTML becomes hard to read.
:::

::: example Linking from pages in different folders {#ex-link-css}
The site of [[web-pages/links-and-images]] has `style.css` next to `index.html` in its top folder, and pages in the folder `pets`. Write the `<link>` element for `index.html` and for `pets/cats.html`.

::: solution
On `index.html`: `<link rel="stylesheet" href="style.css">`.

On `pets/cats.html`: `<link rel="stylesheet" href="../style.css">` — up one folder first, as for any relative URL. If a page in a sub-folder suddenly looks unstyled while the others are fine, a wrong path in its `<link>` is the first thing to check. In the developer tools, the Network tab shows a failed request for `style.css` with the status 404 (not found).
:::
:::

## Colours {#sec-colours}

The two colour properties you will use most are `color`, for the colour of the text, and `background-color`, for the colour behind it. A colour value can be written in several ways.

::: definition Colour values {#def-colour-values}
- A **colour name**: CSS knows nearly 150 names, such as `red`, `navy`, `tomato`, `gold` and `lightyellow`.
- An **RGB value**: `rgb(255, 136, 0)` gives the amounts of red, green and blue light, each a whole number from 0 (none) to 255 (full). Screens make every colour by mixing these three: `rgb(0, 0, 0)` is black, `rgb(255, 255, 255)` white, `rgb(255, 255, 0)` yellow (red and green light together).
- A **hex colour**: `#ff8800` gives the same three numbers in **hexadecimal**, two digits each: `ff` red, `88` green, `00` blue.
:::

Why 0 to 255? Each amount is stored in one **byte** of 8 bits, and 8 bits have $2^8 = 256$ patterns, the numbers 0 to 255. Two hexadecimal digits are exactly one byte, because each hex digit stands for 4 bits. So a hex colour is the colour's three bytes written as six hex digits — which is why designers like it. [[data-representation/hexadecimal]] explains hexadecimal in full; here is the one fact we need: in a two-digit hex number the first digit counts sixteens and the second counts ones, with A = 10, B = 11, … F = 15.

::: widget binary
bits: 8
value: 136
hex: true
caption: One colour channel is one byte. This is the green amount of #ff8800: binary 10001000, hex 88, denary 136. Switch the bits to make 255 (hex FF, full brightness) and 0 (hex 00, none). Find 128 (hex 80): half brightness. How many different amounts of green can one byte hold?
:::

::: example Hex to RGB and back {#ex-hex}
(a) Convert `#ff8800` to an `rgb(…)` value and say roughly what colour it is. (b) Write `rgb(51, 102, 204)` as a hex colour.

::: solution
(a) Split into pairs: `ff`, `88`, `00`.

- `ff` = $15 \times 16 + 15 = 255$ (full red);
- `88` = $8 \times 16 + 8 = 136$ (about half green);
- `00` = $0$ (no blue).

So `#ff8800` is `rgb(255, 136, 0)`: full red with some green and no blue, which is orange.

(b) Divide each number by 16: $51 = 3 \times 16 + 3$, so `33`; $102 = 6 \times 16 + 6$, so `66`; $204 = 12 \times 16 + 12$, and 12 is C, so `cc`. The colour is `#3366cc`, a medium blue. (Capital or small letters do not matter: `#3366CC` is the same colour. When the digits of each pair are equal, CSS also allows a three-digit short form: `#36c`.)
:::
:::

You do not have to calculate colours in your head: every developer tools panel has a colour picker that shows a colour in all three forms. But being able to read a hex code roughly — "lots of red, a bit of green, no blue: orange" — helps you understand stylesheets written by others.

::: warning colour or color?
CSS uses American spelling: `color`, `background-color`, `center`, `gray`. If you write `colour: red;` or `text-align: centre;`, the browser does not recognise the property or value and **silently ignores the declaration** — no error, just no effect. Other declarations that silently vanish: a missing colon (`color red;`), a value with a space before the unit (`font-size: 20 px;`), a missing semicolon between two declarations (the two are read as one broken declaration). A missing `}` is worse: the next rule is swallowed into this one. When a style does not appear, open the developer tools: the Styles panel shows each rule that matched the element, with any declaration the browser could not understand struck through and marked with a warning sign.
:::

## Fonts and text {#sec-fonts}

| property | example | what it does |
|---|---|---|
| `font-family` | `Georgia, serif` | the font; a list of choices, the first one available is used |
| `font-size` | `18px`, `1.5rem` | size of the letters |
| `font-weight` | `bold`, `normal` | thickness |
| `font-style` | `italic` | slanted letters |
| `text-align` | `left`, `center`, `right` | lines lined up to the left, centre or right |
| `line-height` | `1.5` | spacing of lines, as a multiple of the font size |
| `text-decoration` | `none`, `underline` | lines under (or through) text; `none` removes the underline from links |

A visitor's computer can only show fonts it has. That is why `font-family` takes a list, ending with a **generic family** — `serif`, `sans-serif` or `monospace` (every letter the same width, like code) — which always exists. Websites can also download fonts with the page, but every extra font is another file to download.

Sizes can be given in **pixels** (`px`), or in `rem`: `1rem` is the browser's standard text size (usually 16 pixels), so `1.5rem` is one and a half times that. Sizes in `rem` grow when a visitor increases the text size in their browser settings, which matters to people who find small text hard to read, so many designers prefer them for text.

## Choosing elements: selectors and classes {#sec-selectors}

A rule with the selector `p` styles *every* paragraph. Often we want to style only some: one paragraph that is a warning, the list items that are finished tasks. For that we label elements in the HTML and use the labels in selectors.

::: definition Classes and ids {#def-class}
The **class** attribute gives an element one or more labels, separated by spaces: `<p class="note">`, `<li class="done urgent">`. Many elements may share a class. The **id** attribute gives an element a name that is unique on its page: `<p id="footer">`. Choose names that describe what the element *is* (`note`, `done`), not what it looks like (`red-text`) — the look may change, the meaning will not.
:::

::: definition Selectors {#def-selectors}
| selector | chooses |
|---|---|
| `p` | every `p` element (a **type selector**) |
| `.note` | every element with the class `note` (a **class selector**: a dot before the class name) |
| `#footer` | the element with `id="footer"` (an **id selector**) |
| `p.note` | every `p` element that has the class `note` (both at once — no space) |
| `nav a` | every `a` element *anywhere inside* a `nav` element (a **descendant selector**: a space) |
| `h1, h2` | every `h1` and every `h2` (a **group**: a comma) |
| `a:hover` | an `a` element while the mouse pointer is over it (a **pseudo-class**) |
:::

The small differences — a dot, a space, a comma — change the meaning completely, so it is worth getting a feel for them with sets. Think of the elements of a page as a collection. A type selector `p` picks out one set, a class selector `.note` another. Writing them together, `p.note`, means elements in **both** sets — the overlap. A comma, `p, .note`, means elements in **either** set.

::: widget venn
sets: 2
labels: Paragraphs; Class note
expr: Paragraphs & Class note
caption: The left circle is the set of p elements on a page, the right circle the set of elements with class="note". The shaded overlap is what p.note selects. Type Paragraphs | Class note to see what the group p, .note selects, and Class note - Paragraphs for the elements with the class that are not paragraphs (such as an li with class="note").
:::

::: example Which elements are chosen? {#ex-which}
For the page below, how many elements does each selector choose: `p`, `.note`, `p.note`, `p, .note`, `ul li`, `#footer`, `p .note`?

```html
<h1>Club news</h1>
<p>Welcome to the news page.</p>
<p class="note">The hall is closed on Friday.</p>
<ul>
  <li class="note">Bring a water bottle.</li>
  <li>Training starts at 4 pm.</li>
</ul>
<p id="footer">Written by the club secretary.</p>
```

::: solution
| selector | count | which |
|---|---|---|
| `p` | 3 | the three paragraphs |
| `.note` | 2 | the second paragraph and the first list item |
| `p.note` | 1 | the second paragraph |
| `p, .note` | 4 | the three paragraphs and the first list item |
| `ul li` | 2 | both list items |
| `#footer` | 1 | the last paragraph |
| `p .note` | 0 | an element with class `note` *inside* a `p` — there is none |

The last one shows how much a space matters: `p.note` (no space) is a paragraph with the class, `p .note` (space) is something with the class inside a paragraph. You can check every answer in the console: `document.querySelectorAll("p .note").length` gives `0`. JavaScript uses the same selectors as CSS, as we will see in [[web-pages/javascript-basics]].
:::
:::

::: example Styling a menu and a to-do list {#ex-classes}
Write CSS so that the links in the `nav` are white with no underline on a dark blue background, and turn orange when the pointer is over them; and so that to-do items with the class `done` are grey and crossed out.

::: solution
```css
nav {
  background-color: #1a237e;
}
nav a {
  color: white;
  text-decoration: none;
}
nav a:hover {
  color: orange;
}
li.done {
  color: gray;
  text-decoration: line-through;
}
```

with HTML such as

```html
<nav>
  <a href="index.html">Home</a>
  <a href="todo.html">To do</a>
</nav>
<ul>
  <li class="done">Write the home page</li>
  <li>Add photos</li>
</ul>
```

`nav a` affects only the links inside the menu; other links on the page keep their usual style. To mark a task as finished, we change the HTML from `<li>` to `<li class="done">` and the style follows — we never write "grey" in the HTML.
:::
:::

## When rules disagree {#sec-cascade}

What happens when two rules give the same property different values for the same element? Suppose a stylesheet says `p { color: blue; }` and `.note { color: green; }`. A `<p class="note">` matches both. The browser settles every such conflict in the same way, by a process called the **cascade** — the C in CSS.

::: theorem The cascade (simplified) {#thm-cascade}
When several declarations set the same property of the same element:

1. a declaration in a `style` attribute beats any rule in a stylesheet;
2. otherwise, the rule with the more **specific** selector wins: an id selector beats a class selector, and a class selector beats a type selector (a selector with more ids, or else more classes, or else more types, is more specific);
3. if the selectors are equally specific, the rule that comes **later** wins.

If no rule sets a property for an element, an inherited property (such as `color` or `font-family`) takes its value from the element's parent; other properties get their default value.
:::

The idea behind rule 2 is that a more specific selector expresses a more particular wish. "All paragraphs are blue" is a general wish; "notes are green" is about fewer elements; "the footer is red" is about exactly one. It would be strange if the general wish beat the particular one.

::: example Who wins? {#ex-cascade}
What colour is each piece of text?

```css
p { color: blue; }
.note { color: green; }
p { color: purple; }
#footer { color: red; }
body { color: brown; }
```

```html
<p>One</p>
<p class="note">Two</p>
<p class="note" id="footer">Three</p>
<h2>Four <em>five</em></h2>
<div class="note" style="color: orange;">Six</div>
```

::: solution
| text | colour | reason |
|---|---|---|
| One | purple | two `p` rules match, equally specific; the later one wins |
| Two | green | `.note` (class) beats both `p` rules (type), whatever the order |
| Three | red | `#footer` (id) beats `.note` and `p` |
| Four | brown | no rule sets the colour of `h2`, so it inherits `body`'s colour |
| five | brown | inherits from `h2`, which inherited from `body` |
| Six | orange | the `style` attribute beats every stylesheet rule |

(The browser's computed colours, read with `getComputedStyle` in the console, are `rgb(128, 0, 128)`, `rgb(0, 128, 0)`, `rgb(255, 0, 0)`, `rgb(165, 42, 42)` twice and `rgb(255, 165, 0)`: purple, green, red, brown and orange.)
:::
:::

::: quiz
A stylesheet has `#menu a { color: white; }` and later `a { color: yellow; }`. What colour is a link inside the element with `id="menu"`?
- [ ] yellow, because that rule comes later
- [x] white, because the first selector is more specific
- [ ] the browser's default link colour, because the rules conflict
- [ ] white for the first link and yellow for the rest
::: solution
"Later wins" only decides between rules that are *equally* specific. `#menu a` contains an id, so it is more specific than `a`, and it wins wherever it applies. Links outside the menu match only `a` and are yellow.
:::
:::

::: quiz
Which selector chooses only the list items with class `done` that are inside the element with `id="today"`?
- [ ] `#today, li.done`
- [x] `#today li.done`
- [ ] `#today.li.done`
- [ ] `today li .done`
::: solution
A space means "inside": `#today li.done` is an `li` with the class `done` somewhere inside `#today`. The comma version selects two separate groups; `#today.li.done` would be one element with the id `today` and the classes `li` and `done`; and `today` without `#` would look for a (non-existent) element called `today`.
:::
:::

::: history Style sheets for the web
The first browsers let the *reader* choose fonts and colours, and page authors had almost no control. In the mid-1990s, as the web became popular, browser makers added tags such as `<font color="red">` to HTML, mixing appearance into content. In October 1994 Håkon Wium Lie, working with Tim Berners-Lee at CERN, proposed *Cascading HTML Style Sheets*: separate rules, from both the author and the reader, combined by a cascade. Bert Bos joined the work, and the W3C published CSS level 1 in December 1996. Browsers supported it slowly and unevenly for years, which is why the 2003 CSS Zen Garden, showing what a stylesheet alone could do, made such an impression. Today CSS is developed in many separate modules — colours, fonts, layout, animation — each updated on its own.
:::

## Where this leads

So far we have styled the *contents* of boxes: text, colours and fonts. In [[web-pages/page-layout]] we style the boxes themselves — their sizes, borders and spacing — and arrange them in rows and columns that adapt to the screen. Classes and selectors return in [[web-pages/javascript-basics]], where a script finds elements with `document.querySelector` and changes a page's style by adding and removing classes. Choosing colours with enough contrast for everyone to read is part of [[web-pages/publishing-and-accessibility]].

::: summary
- A **CSS rule** is a **selector** and declarations `property: value;` in curly brackets.
- Put a site's style in one **external stylesheet**, linked with `<link rel="stylesheet" href="style.css">` (a relative URL).
- Colours: names, `rgb(r, g, b)` with amounts 0–255, or hex `#rrggbb` — two hex digits (one byte) per colour.
- CSS spells `color` and `center` the American way; anything the browser does not understand is ignored silently, so check the developer tools.
- `font-family` takes a list ending with `serif`, `sans-serif` or `monospace`; colour and font are **inherited** from the parent.
- Selectors: `p` (type), `.note` (class), `#footer` (id), `p.note` (both), `nav a` (inside), `h1, h2` (either), `a:hover`.
- Name classes by meaning, not appearance, and style through classes rather than `style` attributes.
- In a conflict, a `style` attribute beats stylesheets; then the more **specific** selector wins (id > class > type); then the **later** rule.
:::

## Exercises

::: exercise Name the parts {level=1}
In the rule `.warning { background-color: gold; font-weight: bold; }`, name the selector, each property and each value, and say which elements the rule affects.

::: solution
The selector is `.warning`. The properties are `background-color` (value `gold`) and `font-weight` (value `bold`). It affects every element with the class `warning`, whatever type of element it is, giving it a gold background and bold text.
:::
:::

::: exercise How much green? {level=1 check="102"}
What is the green amount, from 0 to 255, in the colour `#3366cc`? (Enter the number.)

::: solution
The green pair is `66`, which is $6 \times 16 + 6 = 102$. (The full colour is `rgb(51, 102, 204)`.)
:::
:::

::: exercise Write the CSS {level=1}
Write a stylesheet that makes the page background `#f0f8ff`, all text the font Arial (or any sans-serif font), all `h2` headings maroon, and every paragraph with the class `intro` 20 pixels high and italic.

::: solution
```css
body {
  background-color: #f0f8ff;
  font-family: Arial, sans-serif;
}
h2 {
  color: maroon;
}
p.intro {
  font-size: 20px;
  font-style: italic;
}
```

`.intro` alone would also work if only paragraphs have that class. The font is set on `body` and inherited by everything.
:::
:::

::: exercise Count the matches {level=2 check="4"}
For the page in [[#ex-which]], how many elements does the selector `h1, p` choose? (Enter the number of elements.)

::: solution
4: the `h1` and the three paragraphs. The comma means "either", so every element that is an `h1` or a `p` is chosen.
:::
:::

::: exercise Why is nothing happening? {level=2}
This stylesheet has four mistakes, and none of its rules work as intended. Find and fix them.

```css
body {
  background-colour: lightblue;
  font-family: Verdana sans-serif
}
h1 {
  color: navy
  text-align: centre;
}
note {
  color: red;
}
```

::: solution
1. `background-colour` must be `background-color`.
2. The font list needs a comma between the choices: `Verdana, sans-serif;`. Without it, the browser reads `Verdana sans-serif` as the name of *one* font, which does not exist, so it falls back to its default font. (The missing semicolon there is harmless only because it is the last declaration.)
3. In the `h1` rule, `navy` has no semicolon, so `color: navy text-align: centre;` is read as one broken declaration and both are lost; and `centre` must be `center`.
4. `note` selects elements *called* `note`, which do not exist; a class selector needs a dot: `.note`.

```css
body {
  background-color: lightblue;
  font-family: Verdana, sans-serif;
}
h1 {
  color: navy;
  text-align: center;
}
.note {
  color: red;
}
```
:::
:::

::: exercise What colour? {level=2}
With this stylesheet, what colour is each of the three list items?

```css
li { color: black; }
#jobs li { color: blue; }
.urgent { color: red; }
li.urgent { color: orange; }
```

```html
<ul id="jobs">
  <li>Feed the cat</li>
  <li class="urgent">Hand in homework</li>
</ul>
<ul>
  <li class="urgent">Charge the tablet</li>
</ul>
```

::: solution
- "Feed the cat": blue. It matches `li` (one type) and `#jobs li` (an id and a type); the id makes the second more specific.
- "Hand in homework": blue. It matches all four rules. `#jobs li` contains an id, and an id beats any number of classes, so it wins over `li.urgent` and `.urgent`. (Surprising! If the author wanted urgent jobs orange, the selector `#jobs li.urgent` would do it.)
- "Charge the tablet": orange. It matches `li`, `.urgent` and `li.urgent`; `li.urgent` has a class and a type, more specific than `.urgent` (a class only).
:::
:::

::: exercise Specificity scores {level=3}
One way to compare selectors is to count (ids, classes, types) and compare the counts like the digits of a number, ids first. Give the counts for `nav a`, `.menu a:hover` (a pseudo-class counts as a class), `#top`, `ul li.done` and `p`, and put the selectors in order from least to most specific.

::: solution
| selector | ids | classes | types |
|---|---|---|---|
| `p` | 0 | 0 | 1 |
| `nav a` | 0 | 0 | 2 |
| `ul li.done` | 0 | 1 | 2 |
| `.menu a:hover` | 0 | 2 | 1 |
| `#top` | 1 | 0 | 0 |

From least to most specific: `p`, `nav a`, `ul li.done`, `.menu a:hover`, `#top`. Comparing "like digits": $(0,1,2)$ is less than $(0,2,1)$ because the class counts differ, so the type count is not even looked at; and $(1,0,0)$ beats them all because of its id. Because ids win so strongly, many designers avoid id selectors in CSS altogether and use classes, so that rules are easier to override.
:::
:::

::: exercise A dark theme {level=3}
A site's pages all link to `style.css`, which is written with these classes and colours:

```css
body { background-color: white; color: #222222; }
nav { background-color: #eeeeee; }
a { color: #1a237e; }
```

Explain how to give the whole site a "dark theme" (dark background, light text) by changing only `style.css`, and write the new rules. Then explain how a theme *switch* could offer both themes, using a class on `body` — which part would be written in JavaScript?

::: solution
Change the three rules, for example:

```css
body { background-color: #121212; color: #eeeeee; }
nav { background-color: #333333; }
a { color: #90caf9; }
```

Every page uses the same stylesheet, so every page changes at once — separation of concerns at work. (Link colours must change too: the old dark blue would be almost invisible on a dark background.)

For a switch, keep the light rules and add rules that apply only when `body` has the class `dark`:

```css
body.dark { background-color: #121212; color: #eeeeee; }
body.dark nav { background-color: #333333; }
body.dark a { color: #90caf9; }
```

These are more specific than the light rules, so they win whenever the class is there. The switch itself is a button in the HTML, and the only JavaScript needed adds or removes the class `dark` on `body` when the button is clicked — [[web-pages/events-and-interaction]] shows how. The colours stay in the CSS.
:::
:::
