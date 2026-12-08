Open a newspaper or a recipe book and, without reading a single word, you can tell which line is the headline, which lines are paragraphs, and where a numbered list of steps begins. Size, boldness and position tell you. A browser cannot see the meaning of words, so it needs to be *told*: "this is the main heading", "this is a paragraph", "these three lines are a list". HTML is the language for telling it.

In the last chapter we wrote a first page and saw that the parts in angle brackets are instructions, not text. In this chapter we learn the rules behind those instructions: what tags and elements are, the tags for headings, paragraphs and lists, how elements fit inside one another like boxes inside boxes, and the skeleton that every HTML page needs. By the end you will be able to write a complete, correct page from memory and draw the tree that the browser builds from it.

## Tags and elements {#sec-elements}

HTML works by **marking up** text: putting labels around pieces of it. Each label is a **tag**, a word in angle brackets.

::: definition Tag and element {#def-element}
A **start tag** is a name in angle brackets, such as `<p>`; the matching **end tag** has a slash before the name, `</p>`. An **element** is a start tag, its **content** and its end tag, taken together:

```html
<p>Pancakes are easy to make.</p>
```

is one `p` element (a paragraph) whose content is the text *Pancakes are easy to make.* Tag names are written in lower case by convention (the browser accepts capitals, but lower case is easier to read and is what everyone uses).
:::

Some elements cannot have content, because there is nothing to put inside them — a line break, or a picture. They have a start tag and no end tag.

::: definition Void elements and attributes {#def-attribute}
A **void element** has no content and no end tag; examples are `<br>` (line break), `<hr>` (a dividing line between topics), `<img>` (an image) and `<meta>` (information about the page).

An **attribute** gives extra information about an element. It is written inside the start tag as `name="value"`, after the tag name and separated from it by a space:

```html
<html lang="en">
<img src="pancake.jpg" alt="A stack of pancakes with lemon">
```

The first line says the page is in English (`lang` is the attribute, `en` its value). The second has two attributes: `src` says which file to show and `alt` gives a description of the picture for anyone who cannot see it. An element can have several attributes, in any order, but not the same one twice.
:::

Put the values of attributes in double quotes. HTML sometimes allows you to leave them out, but a value containing a space then breaks, and it is easier to have one habit that always works.

::: example Taking an element apart {#ex-anatomy}
Name every part of this line.

```html
<p class="tip">Use a <strong>hot</strong> pan.</p>
```

::: solution
- `<p class="tip">` is the start tag of a `p` element. It has one attribute: the name is `class`, the value is `tip`. (Classes are labels we will use for styling in [[web-pages/css-styling]].)
- `Use a <strong>hot</strong> pan.` is the content of the paragraph. It contains text *and* another element.
- `<strong>hot</strong>` is a `strong` element with content *hot*. It sits *inside* the paragraph.
- `</p>` is the end tag of the paragraph.

So the line contains two elements, one inside the other. On the page you see the sentence *Use a **hot** pan.*, with *hot* in bold.
:::
:::

## Headings, paragraphs and text {#sec-text}

Most of the text on a page is headings and paragraphs.

- `<h1>` to `<h6>` are headings of six levels. `<h1>` is the main heading of the page — normally there is one — `<h2>` marks the main sections, `<h3>` the sub-sections inside an `<h2>` section, and so on. Most pages never need more than three levels.
- `<p>` is a paragraph. Browsers leave a gap before and after each paragraph.
- Inside a paragraph, `<strong>` marks words as **important** (shown in bold) and `<em>` marks words that are **emphasised**, as you would stress them when speaking (shown in italic). `<br>` starts a new line without starting a new paragraph — useful for poems and addresses, not for making gaps.

The headings of a page form an outline, like the contents list of a book. The browser, search engines and screen readers all use that outline: a blind visitor using a screen reader can jump from heading to heading to find the section they want, just as you skim a page with your eyes.

::: example A page of headings {#ex-outline}
Write the body of a page about a school's after-school clubs, with a main heading, sections for sports clubs and creative clubs, and two clubs in each section with a sentence about each. Then write down the outline formed by the headings.

::: solution
```html
<h1>After-school clubs</h1>
<p>All clubs run from 3:30 to 4:30 pm and are free.</p>

<h2>Sports clubs</h2>
<h3>Football</h3>
<p>Mondays on the top field. Bring <strong>shin pads</strong>.</p>
<h3>Table tennis</h3>
<p>Wednesdays in the sports hall.</p>

<h2>Creative clubs</h2>
<h3>Coding club</h3>
<p>Tuesdays in room 12. We are making a website <em>about</em> our clubs!</p>
<h3>Art club</h3>
<p>Thursdays in the art room.</p>
```

The outline is:

```text
After-school clubs
  Sports clubs
    Football
    Table tennis
  Creative clubs
    Coding club
    Art club
```

Each `<h3>` belongs to the `<h2>` above it, just as each `<h2>` belongs to the `<h1>`. The blank lines between sections are only to make the code easier to read; the browser ignores them.
:::
:::

::: warning Choosing a heading for its size
`<h1>` to `<h6>` say how *important* a heading is, not how big it should look. It is tempting to use `<h4>` because its default size looks right, or to make a sentence big and bold by putting it in an `<h2>` when it is not a heading at all. Both break the outline: a screen-reader user hears a heading that is not one, or finds that a level has been skipped. Choose the level by the structure — `<h2>` for a main section, `<h3>` inside it — and change the size, if you want to, with CSS. Equally, do not use `<br><br><br>` to make space; spacing is CSS's job too.
:::

## Lists {#sec-lists}

Lists are everywhere on the web: menus, ingredients, steps, search results. HTML has two main kinds.

::: definition Ordered and unordered lists {#def-lists}
An **unordered list** `<ul>` is a list where the order does not matter; browsers show each item with a bullet. An **ordered list** `<ol>` is a list where the order matters, such as steps or a top ten; browsers number the items 1, 2, 3, … automatically. In both, each item is a **list item** element `<li>`, and the only elements allowed directly inside `<ul>` or `<ol>` are `<li>` elements.
:::

::: example Ingredients and method {#ex-lists}
Mark up the ingredients and the method of a pancake recipe.

::: solution
```html
<h2>Ingredients</h2>
<ul>
  <li>1 egg</li>
  <li>100 g flour</li>
  <li>300 ml milk</li>
</ul>

<h2>Method</h2>
<ol>
  <li>Mix the flour and the egg.</li>
  <li>Add the milk a little at a time.</li>
  <li>Fry for one minute on each side.</li>
</ol>
```

The browser shows:

```text
Ingredients
  • 1 egg
  • 100 g flour
  • 300 ml milk

Method
  1. Mix the flour and the egg.
  2. Add the milk a little at a time.
  3. Fry for one minute on each side.
```

The ingredients can be bought in any order, so they form an unordered list; the steps cannot be done in any order, so they form an ordered list. We never type the numbers: if we add a step in the middle, the browser renumbers the rest. Two attributes of `<ol>` change the numbering: `<ol start="4">` starts counting at 4, and `<ol reversed>` counts down, which suits a top-ten countdown.
:::
:::

A list item can contain a whole list of its own. This is a **nested list**, and it is how most website menus with sub-menus are built.

```html
<ul>
  <li>Fruit
    <ul>
      <li>Apples</li>
      <li>Pears</li>
    </ul>
  </li>
  <li>Vegetables</li>
</ul>
```

The inner `<ul>` goes *inside* the `<li>` for Fruit, before its `</li>`; it is not placed straight inside the outer `<ul>`, because only `<li>` elements may go there. Browsers indent the inner list and usually give it a different bullet.

## Elements inside elements {#sec-nesting}

We have now seen many elements inside other elements: `<strong>` inside `<p>`, `<li>` inside `<ol>`, a whole list inside an `<li>`. This is called **nesting**, and it has one strict rule.

::: theorem Elements nest like boxes {#thm-nesting}
If an element starts inside another element, it must also end inside it. So end tags come in the reverse order of their start tags: the element opened last is closed first.

```html
<p>I <em>really <strong>love</strong></em> cake.</p>
```

is correctly nested: `strong` is opened last and closed first, then `em`, then `p`.
:::

::: proof
Think of each element as a box, with its start tag as the left side of the box and its end tag as the right side. Boxes can sit side by side or one inside another, but two boxes cannot overlap partly — a box cannot be half inside another. If `<em>` opens inside `<p>`, its box is inside the `p` box, so its right side `</em>` must come before the right side of the `p` box, `</p>`. Reading the tags left to right, every end tag must therefore close the most recently opened element that is still open. This is exactly the rule for brackets in maths: $( [ \, ] )$ is fine, $( [ \, ) ]$ is not.
:::

::: example Crossed tags {#ex-crossed}
What is wrong with this line, and how should it be written?

```html
<p>I <em>really <strong>love</em> cake</strong></p>
```

::: solution
`<strong>` was opened after `<em>`, so it must be closed first, but here `</em>` comes before `</strong>`: the boxes overlap. The browser does not complain. It repairs the code by guessing, and in this case it closes `strong` early and then opens a *second* `strong` for " cake", so the HTML it actually uses is

```html
<p>I <em>really <strong>love</strong></em><strong> cake</strong></p>
```

which happens to look as intended — but other mistakes of the same kind give strange results, and code that only works because of the browser's guesses is fragile. Decide what you mean. If *really love* is emphasised and *love cake* is important, the two overlap and cannot both be single elements; usually what was meant is

```html
<p>I <em>really <strong>love</strong></em> cake.</p>
```
:::
:::

### The document tree

Because elements nest like boxes, the whole page forms a **tree**: each element is a **child** of the element it is directly inside, its **parent**. The browser builds this tree in its memory as it reads the HTML (step 5 of [[web-pages/how-a-web-page-is-made#alg-load-page]]), and everything else — CSS styling, JavaScript changes — works on the tree, not on the text of the file.

::: definition The DOM {#def-dom}
The **Document Object Model (DOM)** is the tree of elements that the browser builds from a page. Its **root** is the `html` element; each element's **children** are the elements directly inside it, in order; the element it is directly inside is its **parent**. Elements with the same parent are **siblings**. The text inside the elements forms the leaves of the tree.
:::

Here is the tree for a short pancake page. Its file is:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Pancakes</title>
  </head>
  <body>
    <h1>Pancakes</h1>
    <p>Makes eight small pancakes.</p>
    <ul>
      <li>1 egg</li>
      <li>100 g flour</li>
      <li>300 ml milk</li>
    </ul>
  </body>
</html>
```

::: widget graph
nodes: html@3.5,4; head@1,3; body@5,3; title@1,2; h1@3,2; p@4.5,2; ul@6.5,2; li 1@5.5,1; li 2@6.5,1; li 3@7.5,1
edges: html>head; html>body; head>title; body>h1; body>p; body>ul; ul>li 1; ul>li 2; ul>li 3
algorithm: dfs
start: html
caption: The DOM tree of the pancake page (the three list items are numbered so that you can tell them apart; in the file all three are just li). Step through the depth-first search from html, which always goes down to the first child it has not visited before going across. Compare the "Discovered" order with the order of the start tags in the file — they are the same. That is no accident: the file is the tree written out depth first.
:::

::: example Reading the tree {#ex-tree}
For the pancake page: (a) What is the parent of `h1`? (b) What are the children of `body`? (c) Which elements are siblings of `p`? (d) How many elements are there in the whole tree?

::: solution
(a) `body`. (b) `h1`, `p` and `ul`, in that order. (c) `h1` and `ul` (same parent, `body`). (d) Ten: `html`, `head`, `title`, `body`, `h1`, `p`, `ul` and three `li`. You can check this in the console of the developer tools: `document.querySelectorAll("*").length` counts every element of the page and gives `10`.
:::
:::

::: quiz
In the tree of the pancake page, which statement is true?
- [ ] `title` is a child of `body`
- [x] `head` and `body` are siblings
- [ ] `ul` is the parent of `body`
- [ ] each `li` has three children
::: solution
`head` and `body` are both children of `html`, so they are siblings. `title` is inside `head`, not `body`; `ul` is a *child* of `body`; and the list items contain only text, no elements.
:::
:::

## The skeleton of every page {#sec-skeleton}

Every HTML page has the same outer structure, which you can now read line by line.

::: algorithm The HTML page skeleton {#alg-skeleton}
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>A short, clear title</title>
  </head>
  <body>
    <!-- everything the visitor sees goes here -->
  </body>
</html>
```
:::

- `<!DOCTYPE html>` is not an element; it tells the browser to follow the modern HTML rules. Without it, browsers fall back to an old "quirks mode" that copies the mistakes of 1990s browsers.
- `<html lang="en">` is the root of the tree. The `lang` attribute tells screen readers which language to pronounce and tells browsers when to offer a translation. A page in Chinese has `lang="zh"`.
- `<head>` holds information *about* the page, which is not shown in the page itself: the character encoding (`utf-8` can store every character of every language, plus emoji), the **viewport** line, which tells phones to show the page at its real width instead of shrinking a desktop-sized page (more in [[web-pages/page-layout]]), and the `<title>`. Links to stylesheets will go here too.
- `<body>` holds everything the visitor sees.

Note that `<head>` is not the same as a heading. Heading elements (`<h1>`…) go in the body; the head is the hidden part at the top.

### Comments and special characters

Text between `<!--` and `-->` is a **comment**. The browser ignores it completely, so comments are notes for people reading the code: what a section is for, or a reminder of something still to do. Do not put anything secret in a comment — anyone can read it with *view source*.

Because `<` starts a tag, you cannot write it directly in text that you want to show. HTML has **character references** for such characters, which start with `&` and end with `;`:

| write | to show | why |
|---|---|---|
| `&lt;` | < | "less than"; otherwise it starts a tag |
| `&gt;` | > | "greater than" (for symmetry) |
| `&amp;` | & | otherwise it starts a character reference |
| `&copy;` | © | copyright sign |

So `<p>5 &lt; 7 &amp; 7 &gt; 5</p>` shows *5 < 7 & 7 > 5*, and `Use the &lt;p&gt; tag.` shows *Use the <p> tag.*

### Elements that describe the parts of a page

Most pages have the same large parts: a header with the site's name, a menu, the main content, and a footer with contact details. HTML5 added elements for exactly these, called **semantic** elements because they say what a part *means*:

| element | meaning |
|---|---|
| `<header>` | introductory part of the page: site name, logo |
| `<nav>` | the main navigation menu |
| `<main>` | the main content, different on each page (one per page) |
| `<section>` | a section of related content, usually with a heading |
| `<article>` | a self-contained piece such as a blog post or a news story |
| `<footer>` | closing information: contact details, copyright |

They look like nothing special — the browser shows them as plain blocks — but they give the tree a meaningful shape, which CSS can style and screen readers can use ("skip to main content").

::: example A complete page {#ex-complete}
Write a complete, correct page for the coding club, with a header containing the club's name, a main part with a short introduction and a list of three projects, and a footer with a copyright line. Draw its tree (just the elements inside `body`).

::: solution
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Coding club</title>
  </head>
  <body>
    <header>
      <h1>Coding club</h1>
    </header>
    <main>
      <p>We meet on Tuesdays in room 12. Everyone is welcome!</p>
      <h2>This term's projects</h2>
      <ol>
        <li>A quiz website</li>
        <li>A robot that follows a line</li>
        <li>A game in Scratch</li>
      </ol>
    </main>
    <footer>
      <p>&copy; 2026 Coding club</p>
    </footer>
  </body>
</html>
```

```text
body
├── header
│   └── h1
├── main
│   ├── p
│   ├── h2
│   └── ol
│       ├── li
│       ├── li
│       └── li
└── footer
    └── p
```

The indentation of the code follows the tree: each child is indented two spaces more than its parent. This is not required, but it makes nesting mistakes easy to spot, because every end tag lines up under its start tag.
:::
:::

::: quiz
Which of these belongs in the `<head>` of a page rather than the `<body>`?
- [ ] `<h1>My blog</h1>`
- [x] `<title>My blog</title>`
- [ ] `<header>My blog</header>`
- [ ] `<footer>&copy; 2026</footer>`
::: solution
The `title` is information *about* the page (shown on the browser tab), so it goes in the head. `h1`, `header` and `footer` are all parts of the visible page, so they go in the body — despite the similar names, `<header>` is not `<head>`.
:::
:::

::: history From a handful of tags to a living standard
The first HTML, written by Tim Berners-Lee in 1990–91, had only a few tags — headings, paragraphs, lists and links — and borrowed its angle-bracket style from SGML, an older system for marking up documents. As browsers competed in the 1990s, each invented tags of its own, and pages often worked in only one browser. Standard versions followed: HTML 2.0 in 1995, HTML 4.01 in 1999, and HTML5, which became a W3C recommendation in 2014 and added the semantic elements of this chapter. HTML5 also, for the first time, wrote down exactly how browsers must repair broken HTML, so that every browser now builds the same tree from the same mistakes. Today HTML is a "living standard", updated a little at a time instead of in big numbered versions.
:::

## Where this leads

Pages become a website when they are joined by links, in [[web-pages/links-and-images]], which also adds pictures. The `class` attribute and the tree of elements are what CSS uses to choose what to style, in [[web-pages/css-styling]], and JavaScript finds and changes elements of the DOM in [[web-pages/javascript-basics]]. Trees like the DOM are a basic data structure of computer science; see [[data-structures/trees]].

::: summary
- An **element** is a start tag, content and an end tag: `<p>…</p>`. **Void elements** such as `<br>`, `<hr>`, `<img>` and `<meta>` have no content and no end tag.
- **Attributes** go in the start tag as `name="value"` and give extra information: `<html lang="en">`.
- Headings `<h1>`–`<h6>` form the page's outline: choose them by importance, not size. `<p>` is a paragraph; `<strong>` and `<em>` mark important and emphasised words.
- `<ul>` (bullets) and `<ol>` (numbers) contain only `<li>` items; a nested list goes inside an `<li>`.
- Elements **nest like boxes**: the element opened last is closed first.
- The browser builds the **DOM**, a tree of elements with parents, children and siblings; the file is that tree written out depth first.
- Every page needs the skeleton: `<!DOCTYPE html>`, `<html lang>`, a `<head>` with `charset`, `viewport` and `<title>`, and a `<body>`. Semantic elements (`header`, `nav`, `main`, `section`, `footer`) name the parts of the page.
- Write `&lt;` and `&amp;` to show `<` and `&`; comments `<!-- … -->` are for people.
:::

## Exercises

::: exercise Parts of a line {level=1}
In the line `<ol start="3"><li>Stir</li></ol>`, name (a) the attribute and its value, (b) every start tag, (c) every end tag, (d) every element.

::: solution
(a) The attribute is `start`, its value `3`. (b) `<ol start="3">` and `<li>`. (c) `</li>` and `</ol>`. (d) Two elements: an `ol` element and, inside it, an `li` element whose content is *Stir*. On the page the item is numbered 3.
:::
:::

::: exercise Count the elements {level=1 check="8"}
How many elements are inside this `body` (not counting `body` itself)? (Enter the number of elements.)

```html
<body>
  <h1>Our class blog</h1>
  <p>Welcome! This week we <em>finally</em> finished our <strong>robot</strong>.</p>
  <h2>What we used</h2>
  <ol>
    <li>Two motors</li>
    <li>A battery pack</li>
  </ol>
</body>
```

::: solution
8: `h1`, `p`, `em`, `strong`, `h2`, `ol` and two `li`. Elements inside other elements count too — `em` and `strong` are inside `p`. In the developer tools, `document.body.querySelectorAll("*").length` gives `8` for this page.
:::
:::

::: exercise Fix the nesting {level=1}
Rewrite each line so that the elements are correctly nested.

1. `<p><strong>Warning:</p></strong>`
2. `<ul><li>Red<li>Green</ul></li></li>`
3. `<h2>Our <em>best</h2> day</em>`

::: solution
1. `<p><strong>Warning:</strong></p>`
2. `<ul><li>Red</li><li>Green</li></ul>` — each item must be closed before the next one starts, and before the list ends.
3. A heading cannot end in the middle of an emphasised phrase. Either `<h2>Our <em>best</em> day</h2>` or, if "day" was not part of the heading, `<h2>Our <em>best</em></h2>` followed by the text in a paragraph.
:::
:::

::: exercise Which list? {level=2}
For each, say whether you would use `<ul>` or `<ol>`, and why: (a) the rules of a game, numbered so that people can refer to "rule 3"; (b) a list of the club's members; (c) instructions for building a model; (d) the top 5 films voted by your class, announced from 5th place up to 1st; (e) a shopping list.

::: solution
(a) `<ol>`: the numbers matter, because people refer to them. (b) `<ul>` (unless they are in order of joining, say). (c) `<ol>`: the steps must be done in order. (d) `<ol reversed>`, so the browser counts 5, 4, 3, 2, 1. (e) `<ul>`: the order does not matter.
:::
:::

::: exercise Draw the tree {level=2}
Draw the DOM tree of the elements in this body. Then answer: what is the parent of the second `li`, and how many children does `nav` have?

```html
<body>
  <nav>
    <ul>
      <li>Home</li>
      <li>Games</li>
    </ul>
  </nav>
  <main>
    <h1>Games</h1>
    <p>Try our <strong>new</strong> quiz.</p>
  </main>
</body>
```

::: solution
```text
body
├── nav
│   └── ul
│       ├── li   (Home)
│       └── li   (Games)
└── main
    ├── h1
    └── p
        └── strong
```

The parent of the second `li` is `ul`. `nav` has one child, the `ul` — the list items are its grandchildren, not its children.
:::
:::

::: exercise A page from scratch {level=2}
Without copying, write a complete page about your favourite animal. It must have the full skeleton with a sensible title, a main heading, two sections with `<h2>` headings, at least one paragraph containing a `<strong>` or `<em>` word, one unordered list and one ordered list, and a footer. Then check it: open it in a browser and, if you can, a validator.

::: solution
One possible answer:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Hedgehogs</title>
  </head>
  <body>
    <h1>Hedgehogs</h1>
    <main>
      <h2>Facts</h2>
      <p>A hedgehog has about <strong>5,000 spines</strong>. They come out mostly at night.</p>
      <ul>
        <li>Eats beetles, worms and caterpillars</li>
        <li>Hibernates in winter</li>
      </ul>
      <h2>How to help hedgehogs in your garden</h2>
      <ol>
        <li>Make a small gap under the fence so they can pass.</li>
        <li>Leave a pile of leaves in a corner.</li>
        <li>Put out a shallow dish of <em>water</em>, never milk.</li>
      </ol>
    </main>
    <footer>
      <p>Made by a coding club student, 2026</p>
    </footer>
  </body>
</html>
```

Check list: one `<h1>`; every `<h2>` is a real section; every start tag has its end tag (except void elements); lists contain only `<li>` elements; the title on the tab makes sense.
:::
:::

::: exercise Fix the outline {level=3}
A student's page has these headings, in this order. Explain what is wrong with the outline and give a corrected list of heading levels.

```html
<h3>My holiday</h3>
<h1>Day 1: the beach</h1>
<h4>What we ate</h4>
<h1>Day 2: the castle</h1>
<h2>The dungeon</h2>
```

::: solution
The title of the whole page, "My holiday", should be the single `<h1>`. The days are its main sections, so they are `<h2>`; the parts of a day are `<h3>`. The original skips levels (`h1` straight to `h4`) and has the page title at a lower level than its sections, presumably chosen for size. Corrected:

```html
<h1>My holiday</h1>
<h2>Day 1: the beach</h2>
<h3>What we ate</h3>
<h2>Day 2: the castle</h2>
<h3>The dungeon</h3>
```

If the student liked the smaller look of `<h3>` for the page title, that is a job for CSS.
:::
:::

::: exercise Find five mistakes {level=3}
This page has five mistakes. Find them all and write the corrected page.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Maths tricks</title>
  <head>
  <body>
    <h1>Maths tricks</h1>
    <p>To check if a number is divisible by 9, add its digits.
    <ul>
      <li>Example: 153 → 1 + 5 + 3 = 9, so 153 is divisible by 9.</li>
      Another: 9 < 10, of course.
    </ul>
    <p>Trick <strong>two</p></strong>
  </body>
</html>
```

::: solution
1. The second `<head>` should be the end tag `</head>`.
2. The first `<p>` is never closed: add `</p>` after "add its digits." (A list cannot go inside a paragraph, so the browser would close the paragraph anyway; write it explicitly.)
3. "Another: …" is text placed directly in the `<ul>`; it must be in an `<li>`.
4. `9 < 10` contains a bare `<`; write `9 &lt; 10`.
5. `</p></strong>` is crossed nesting; it must be `</strong></p>`.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Maths tricks</title>
  </head>
  <body>
    <h1>Maths tricks</h1>
    <p>To check if a number is divisible by 9, add its digits.</p>
    <ul>
      <li>Example: 153 → 1 + 5 + 3 = 9, so 153 is divisible by 9.</li>
      <li>Another: 9 &lt; 10, of course.</li>
    </ul>
    <p>Trick <strong>two</strong></p>
  </body>
</html>
```

(It would also be good to add the `viewport` line to the head.) Notice that the browser would have *shown* something sensible for most of the broken version — which is exactly why such mistakes go unnoticed.
:::
:::
