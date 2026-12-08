Look at almost any website and you will see the same shapes: a bar across the top with the site's name, a row of menu buttons, perhaps three "cards" side by side with a picture and a few lines each, and a footer at the bottom. Now look at the same site on a phone. The menu has folded up, the three cards are stacked one above the other, and the text fills the narrow screen without any sideways scrolling. Nothing about the content changed — the same HTML arrived at both devices — but the **layout** did.

In the last chapter we styled the *text* inside elements. This chapter is about the elements themselves. The key idea is that the browser draws **every element as a rectangular box**. We learn how a box's size is made up of content, padding, border and margin; how to line boxes up in rows and columns with **flexbox**; and how to write layouts that adapt to the width of the screen, so that one site works on a phone, a tablet and a laptop. Along the way we do some careful arithmetic, because a layout is, in the end, a calculation of widths.

## Every element is a box {#sec-boxes}

Open the developer tools on any page and point at the elements in the Elements panel: each one lights up as a rectangle on the page. Even a single word in `<strong>` is a box. Boxes come in two main kinds.

::: definition Block and inline boxes {#def-block-inline}
A **block** element starts on a new line and, unless told otherwise, stretches across the full width available to it; the next element starts below it. Headings, paragraphs, lists, `<header>`, `<main>`, `<nav>` and `<footer>` are block elements.

An **inline** element sits inside a line of text, as wide as its content, and does not start a new line. `<a>`, `<strong>`, `<em>` and `<img>` are inline.

Two elements exist only to make boxes for styling, with no meaning of their own: `<div>` is a general block box and `<span>` a general inline box. The CSS property `display` changes the kind of box: `display: block`, `display: inline`, `display: none` (not shown at all) and, later in this chapter, `display: flex`.
:::

Use `div` and `span` only when no meaningful element fits. A group of cards can be a `<section>`; a single card might be an `<article>`; a box that exists only to hold three other boxes in a row is a fair use of `<div>`.

## The box model {#sec-box-model}

Every box has four layers, from the inside out.

::: definition The box model {#def-box-model}
- The **content** area holds the text or picture. Its size is set by `width` and `height` (by default, a block is as wide as it can be and as tall as its content).
- The **padding** is space between the content and the border. It has the element's background colour.
- The **border** is a line around the padding: `border: 3px solid navy;` gives its thickness, style (`solid`, `dashed`, `dotted`) and colour.
- The **margin** is space outside the border, separating the box from its neighbours. It is always transparent.

```text
┌──────────────── margin ────────────────┐
│  ┌──────────── border ─────────────┐   │
│  │  ┌──────── padding ─────────┐   │   │
│  │  │         content          │   │   │
│  │  └──────────────────────────┘   │   │
│  └─────────────────────────────────┘   │
└────────────────────────────────────────┘
```

`padding` and `margin` with one value set all four sides; with four values they set top, right, bottom and left, in that order (clockwise from the top). There are also single sides: `padding-left`, `margin-top` and so on.
:::

The most important fact about the box model is a sum. In CSS's original rule, `width` is the width of the **content only**. Padding and border are added outside it.

::: theorem The width of a box {#thm-box-width}
With the default rule (`box-sizing: content-box`), the width of a box measured from the outer edge of one border to the outer edge of the other is

$$
\text{width} + \text{padding-left} + \text{padding-right} + \text{border-left} + \text{border-right},
$$ {#eq-box-width}

and the space the box takes on the page also includes the left and right margins. With `box-sizing: border-box`, `width` means the width *including* padding and border, and the content area shrinks to make room for them.
:::

::: example How wide is the card? {#ex-box}
A card has `width: 300px; padding: 20px; border: 5px solid navy; margin: 10px;`. How wide is it from border to border, and how much horizontal space does it take up? What changes with `box-sizing: border-box`?

::: solution
From border to border: $300 + 20 + 20 + 5 + 5 = 350$ pixels. Including the margins it takes up $350 + 10 + 10 = 370$ pixels across.

With `box-sizing: border-box` the card is exactly 300 pixels from border to border, and the content area is $300 - 40 - 10 = 250$ pixels wide.

You can check this in the console: the property `offsetWidth` of an element is its width from border to border. For the first card it is `350`, for the second `300`. The developer tools also draw the four layers of any selected element, with their sizes, in a little diagram in the Styles or Computed panel.
:::
:::

Most designers find `border-box` much easier — "I said 300 pixels and it *is* 300 pixels" — so many stylesheets begin with a rule that switches every element to it:

```css
* {
  box-sizing: border-box;
}
```

The selector `*` matches every element. We use this rule for the rest of the course.

::: warning Margins that collapse
One surprise of the box model: when two block boxes sit one above the other, the bottom margin of the first and the top margin of the second **overlap** instead of adding up. A paragraph with `margin-bottom: 30px` above one with `margin-top: 20px` leaves a gap of 30 pixels, the larger of the two, not 50. This is called **margin collapsing**, and it was designed so that paragraphs with equal margins above and below do not get a double gap between them. It only happens with vertical margins between blocks, never with padding and never between the items of a flex container (below). If spacing does not add up, look for collapsing margins.
:::

### Centring a column of text

Long lines are hard to read: the eye loses its place going back to the start of the next line. On a wide screen we therefore keep the text in a column of limited width and centre it.

```css
body {
  margin: 0;
}
main {
  width: 90%;
  max-width: 600px;
  margin: 0 auto;
}
```

`width: 90%` makes `main` 90% as wide as its parent (here the body, which is as wide as the window). `max-width: 600px` says: never wider than 600 pixels. And `margin: 0 auto` sets the top and bottom margins to 0 and the left and right margins to `auto`, which means "share the leftover space equally" — so the column sits in the middle.

So the width of `main` is whichever is *smaller*: 90% of the window, or 600 pixels.

::: widget plot
f: min(0.9x, 600)
x: 0, 1200
y: 0, 700
labels: width of main
vlines: 666.67
caption: The width of main (up) against the width of the window (across), both in pixels. On narrow screens the column is 90% of the window and grows with it; from a window of about 667 pixels (where 90% reaches 600) it stops at 600 and the spare space becomes equal margins on both sides. Point at the line to read off widths: what is the width of main on a 400-pixel phone, and on a 1200-pixel laptop?
:::

## Rows and columns with flexbox {#sec-flex}

Block boxes stack from top to bottom. But layouts are full of rows: a row of menu links, a row of cards, a logo on the left of the header and the menu on the right. The tool for arranging boxes in a row (or a column) is **flexbox**.

::: definition Flex container and flex items {#def-flex}
An element with `display: flex` is a **flex container**, and its children become **flex items**, laid out in a line. On the container:

- `flex-direction: row` (the default) puts the items side by side; `column` puts them one above the other.
- `justify-content` shares out space *along* the line: `flex-start` (the default: packed at the start), `center`, `flex-end`, `space-between` (first and last at the edges, equal gaps between) or `space-around`.
- `align-items` lines items up *across* the line: `stretch` (the default: all the same height), `center`, `flex-start`, `flex-end`.
- `gap: 20px` puts 20 pixels between neighbouring items.
- `flex-wrap: wrap` lets items move onto a new line when there is not room for all of them.

On an item, `flex: 1` means "grow to share the spare space"; items with `flex: 1` share it equally, and an item with `flex: 2` takes twice as much as one with `flex: 1`.
:::

::: example A menu bar {#ex-menu}
Turn this menu into a dark bar with the site name on the left and the links in a row on the right.

```html
<header class="topbar">
  <a class="brand" href="index.html">Our pets</a>
  <nav>
    <ul class="menu">
      <li><a href="index.html">Home</a></li>
      <li><a href="cats.html">Cats</a></li>
      <li><a href="dogs.html">Dogs</a></li>
    </ul>
  </nav>
</header>
```

::: solution
```css
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1a237e;
  padding: 10px 20px;
}
.topbar a {
  color: white;
  text-decoration: none;
}
.brand {
  font-size: 1.5rem;
  font-weight: bold;
}
.menu {
  display: flex;
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}
```

There are two flex containers. The header's items are the brand link and the `nav`; `space-between` pushes the first to the left edge and the second to the right, and `align-items: center` lines them up vertically even though the brand text is bigger. Inside, the `ul` is also a flex container, so the three `li` items sit in a row with 16-pixel gaps. `list-style: none` removes the bullets, and setting the list's `margin` and `padding` to 0 removes the indentation browsers give lists. The menu is still a list in the HTML — a screen reader still announces "list, 3 items" — only its appearance has changed.
:::
:::

::: example Sharing out the width {#ex-flex-width}
A flex container is 800 pixels wide (inside its padding) with `gap: 20px`. It has three items: the outer two have `flex: 1`, the middle one `flex: 2`. How wide is each item? (All the items use `box-sizing: border-box`.)

::: solution
Two gaps take $2 \times 20 = 40$ pixels, leaving $800 - 40 = 760$ pixels for the items. They share it in the ratio $1 : 2 : 1$, which is four parts, so one part is $760 / 4 = 190$ pixels. The items are **190, 380 and 190 pixels** wide.

The browser agrees: in a test page, `getBoundingClientRect().width` of the three items gives `190`, `380` and `190`. (`flex: 1` actually means "start from a width of 0 and grow by 1 share", which is why the amount of text inside does not change the answer. Without `flex`, items are only as wide as their content.)
:::
:::

::: quiz
A flex container with `justify-content: space-between` holds three buttons with no `gap`. Where are they?
- [ ] All three in the middle, touching
- [x] One at the left edge, one at the right edge and one in the middle, with equal gaps between
- [ ] All three at the left, with equal gaps between them
- [ ] Stretched to fill the whole width
::: solution
`space-between` puts the first item at the start, the last at the end and shares the leftover space equally *between* neighbours — so with three items, the middle one is exactly halfway between the other two. To stretch the buttons instead, give them `flex: 1`.
:::
:::

## Pages that fit every screen {#sec-responsive}

As of 2026 more than half of all visits to websites come from phones, so a site that only works on a laptop is a site that most visitors find hard to use. A layout that adapts to the size of the screen is called **responsive**. Three tools make a page responsive.

**1. The viewport line.** Without it, a phone pretends to be a screen about 980 pixels wide and shrinks the whole page to fit, so the text is tiny. The line we put in every page's head in [[web-pages/html-structure]],

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

tells the phone to use its real width (in CSS pixels, for example 390) instead.

**2. Flexible sizes.** Widths in `%` and `max-width`, as in the centred column above, and flexbox, which shares out whatever width there is, adapt by themselves. A fixed `width: 1000px` does not.

**3. Media queries**, for changes that cannot be done by stretching — such as putting cards side by side only when there is room.

::: definition Media query {#def-media}
A **media query** is a block of CSS rules that apply only when a condition about the screen is true:

```css
@media (min-width: 600px) {
  .cards {
    flex-direction: row;
  }
}
```

The rules inside apply only when the window is at least 600 pixels wide. The width at which the layout changes is called a **breakpoint**.
:::

A good habit is to design **mobile first**: write the simple, one-column layout for small screens as the ordinary rules, then add media queries that rearrange things when there is more room. The small-screen layout is usually just the HTML in order, so it is easy, and the media queries only add.

::: algorithm Mobile-first layout {#alg-mobile-first}
```text
1. Add the viewport line to the head and box-sizing: border-box to all elements.
2. Write the CSS for a narrow screen: everything in one column,
   in the order of the HTML, with flexible widths.
3. Widen the window slowly (or use the device toolbar of the
   developer tools) until the layout starts to look stretched or empty.
   That width is a breakpoint.
4. Add a media query (min-width: breakpoint) with the rules
   for the wider layout.
5. Repeat steps 3 and 4 if the page needs another layout for
   very wide screens, then test at many widths in between.
```
:::

::: example Cards that stack on a phone {#ex-cards}
Three cards should be one above the other on a phone and side by side, equally wide, from a width of 600 pixels. The body has no margin, and the container of the cards has 16 pixels of padding and 16-pixel gaps. Write the CSS and work out the width of each card when the window is 400 pixels wide and when it is 1000 pixels wide.

::: solution
```css
* {
  box-sizing: border-box;
}
body {
  margin: 0;
}
.cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
}
@media (min-width: 600px) {
  .cards {
    flex-direction: row;
  }
  .card {
    flex: 1;
  }
}
```

```html
<section class="cards">
  <article class="card">…</article>
  <article class="card">…</article>
  <article class="card">…</article>
</section>
```

At 400 pixels the media query does not apply, so the cards are in a column, each as wide as the container's content area: $400 - 16 - 16 = 368$ pixels.

At 1000 pixels the cards are in a row. The content area is $1000 - 32 = 968$ pixels; two gaps take 32, leaving $936$, so each card is $936 / 3 = 312$ pixels wide. In a headless browser set to these widths, the measured card widths are exactly 368 and 312.
:::
:::

::: widget plot
f: if(x < 600, x - 32, (x - 64)/3)
x: 300, 1200
y: 0, 600
labels: width of each card
vlines: 600
caption: The width of each card (up) against the width of the window (across). Below the breakpoint at 600 pixels the cards are stacked and each is as wide as the screen minus the padding; at 600 the media query switches on, the cards go side by side and each suddenly becomes about a third as wide. Just above the breakpoint, at 600 pixels, the cards are under 180 pixels wide — perhaps too narrow for a picture and text. Where would you put the breakpoint so that cards are never narrower than 250 pixels in a row?
:::

::: warning Fixed widths and sideways scrolling
The commonest layout bug on phones is a page that scrolls sideways. It is almost always caused by something with a fixed width bigger than the screen: `width: 1000px` on a container, a large picture, or a long word or address that cannot wrap. Use `max-width` instead of `width` for containers, make pictures shrink with

```css
img {
  max-width: 100%;
  height: auto;
}
```

(never wider than their container, keeping their proportions), and check every page with the device toolbar of the developer tools, which shows the page at the width of common phones.
:::

::: quiz
With the CSS of [[#ex-cards]], what happens when a window 1000 pixels wide is made narrower and narrower?
- [ ] The cards get narrower until they are side by side but only 10 pixels wide
- [x] The cards get narrower side by side until the window is under 600 pixels wide, then they stack and each becomes nearly as wide as the window
- [ ] Nothing: flexbox layouts do not change with the window
- [ ] The page starts to scroll sideways at 600 pixels
::: solution
Above the breakpoint, the three cards share the width, so they shrink as the window does. As soon as the width drops below 600 pixels, the media query stops applying, the container goes back to `flex-direction: column`, and each card gets the full width — the jump in the second figure.
:::
:::

::: history From tables to flexbox
Early CSS had no good way to make columns, so in the late 1990s and 2000s most websites were laid out with HTML *tables* — grids of cells meant for data — which mixed layout into the content and made pages very hard for screen readers to follow. Designers then used a CSS property called `float`, meant for letting text flow around a picture, to force boxes side by side, with many tricks to make it work. The first iPhone in 2007 made the problem of different screen widths urgent. In 2010 the web designer Ethan Marcotte gave the name **responsive web design** to the approach of this chapter — flexible widths, flexible images and media queries — and media queries became a W3C standard in 2012. Flexbox, designed for exactly the jobs it is used for here, became usable in all major browsers in the mid-2010s, followed by **CSS grid** for two-dimensional layouts, which you can explore when you have mastered flexbox.
:::

## Where this leads

The topbar, the column and the cards of this chapter are enough to lay out the pages of a complete small site. [[web-pages/forms]] uses the same box properties to set out labels and text boxes neatly. In [[web-pages/events-and-interaction]], JavaScript changes layouts by adding classes — for example to open and close a menu on a phone. Testing a layout at many widths, and with enlarged text, is part of the checks before publishing in [[web-pages/publishing-and-accessibility]].

::: summary
- Every element is a **box**. Block boxes stack and fill the width; inline boxes sit in a line of text. `div` and `span` are boxes with no meaning.
- The **box model**: content, padding, border, margin. With the default `content-box`, the width from border to border is `width` + padding + border on both sides; with `box-sizing: border-box`, it is just `width`.
- Vertical margins between blocks **collapse** to the larger of the two.
- A centred column: `max-width` with `margin: 0 auto`.
- **Flexbox**: `display: flex` lays out the children in a row or column; `justify-content` shares space along the line, `align-items` aligns across it, `gap` separates items, `flex: 1` shares out spare width.
- **Responsive** pages: the viewport line, flexible widths, and **media queries** with breakpoints. Design **mobile first**.
- Avoid fixed widths; give images `max-width: 100%`; test at many widths.
:::

## Exercises

::: exercise Border to border {level=1 check="250"}
A box has `width: 200px; padding: 15px; border: 10px solid black; margin: 30px;` and the default `box-sizing`. How wide is it from the outer edge of its left border to the outer edge of its right border? (Enter the width in pixels.)

::: solution
$200 + 15 + 15 + 10 + 10 = 250$ pixels. The margin is outside the border, so it does not count (with the margins, the box takes up $250 + 60 = 310$ pixels across). With `box-sizing: border-box` the answer would be 200.
:::
:::

::: exercise Which layer? {level=1}
For each, say whether to change the padding, the border or the margin: (a) the text of a button is too close to its edges; (b) two cards are touching each other; (c) a box needs a red outline; (d) the background colour of a box should extend further around the text.

::: solution
(a) Padding — space inside the border. (b) Margin, or a `gap` if they are flex items — space outside. (c) Border. (d) Padding, because padding has the background colour and margin does not.
:::
:::

::: exercise Block or inline? {level=1}
Predict how this appears: on how many lines, and which words are next to each other?

```html
<p>Visit our <a href="shop.html">shop</a> and <strong>save</strong>.</p>
<div>Opening times</div><span>9 to 5</span><span>, Monday to Friday</span>
```

::: solution
Three lines:

```text
Visit our shop and save.
Opening times
9 to 5, Monday to Friday
```

The `a` and `strong` are inline, so they stay in the paragraph's line. The `div` is a block, so it starts a new line and the next element starts below it. The two `span`s are inline, so they sit side by side on the line after the `div`.
:::
:::

::: exercise Four in a row {level=2 check="202.5"}
A flex container whose content area is 900 pixels wide has `gap: 30px` and four items, each with `flex: 1` and `box-sizing: border-box`. How wide is each item? (Enter the width in pixels.)

::: solution
Three gaps take $3 \times 30 = 90$ pixels; the four items share the remaining $810$ pixels equally, $810 / 4 = 202.5$ pixels each. Browsers can draw boxes at fractions of a pixel, and a test page measures exactly 202.5.
:::
:::

::: exercise Centre it {level=2}
Write CSS that shows a box with the class `notice` 300 pixels wide (border to border), with a 2-pixel orange border, 12 pixels of padding, centred horizontally on the page, with the text inside centred too.

::: solution
```css
.notice {
  box-sizing: border-box;
  width: 300px;
  border: 2px solid orange;
  padding: 12px;
  margin: 0 auto;
  text-align: center;
}
```

`margin: 0 auto` centres the *box*; `text-align: center` centres the *text inside* it — two different jobs. With `border-box`, `width: 300px` is the width including the border and padding; without it, we would need `width: 272px` ($300 - 24 - 4$).
:::
:::

::: exercise The sideways scroll {level=2}
On a phone 390 pixels wide, Leo's page scrolls sideways. His CSS includes:

```css
main { width: 800px; margin: 0 auto; }
.photo { width: 600px; }
```

and his head has no viewport line. Explain the three problems and fix them.

::: solution
1. Without the viewport line the phone pretends to be about 980 pixels wide and shrinks the page, so everything is tiny. Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.
2. With the viewport line, `main` is 800 pixels wide on a 390-pixel screen — wider than the screen, so it scrolls. Use `width: 90%; max-width: 800px;` (or just `max-width: 800px` with some padding).
3. The photo is 600 pixels wide whatever the screen. Use `max-width: 100%; height: auto;` so it shrinks to fit its container, and give it `width` and `height` attributes in the HTML for its natural size.
:::
:::

::: exercise Before and after the breakpoint {level=3}
With the CSS of [[#ex-cards]], work out the width of each card when the window is 599 pixels wide and when it is 600 pixels wide. What does this suggest about the choice of breakpoint, and what breakpoint would keep cards in a row at least 250 pixels wide?

::: solution
At 599 pixels the cards are stacked: $599 - 32 = 567$ pixels each. At 600 pixels they are in a row: $(600 - 32 - 32) / 3 = 536 / 3 \approx 178.7$ pixels each. One pixel of window width makes each card about three times narrower, and 179 pixels is narrow for a card with a picture and text.

For cards of at least 250 pixels in a row we need $(x - 64)/3 \ge 250$, that is $x - 64 \ge 750$, so $x \ge 814$. A breakpoint of about 820 pixels (`@media (min-width: 820px)`) would do. Another good design uses `flex-wrap: wrap` with cards that have a minimum width, so that they fill as many to a row as fit.
:::
:::

::: exercise A whole page layout {level=3}
Design the CSS for a page with a `header` (site name and a menu), a `main` article, an `aside` with related links, and a `footer`. On a phone, everything is in one column in this order. From 800 pixels wide, `main` and `aside` sit side by side under the header, with `main` taking three times as much width as `aside`, and the whole page is at most 1100 pixels wide and centred. Write the HTML outline and the CSS, mobile first.

::: solution
```html
<body>
  <header class="topbar">…</header>
  <div class="columns">
    <main>…</main>
    <aside>…</aside>
  </div>
  <footer>…</footer>
</body>
```

```css
* {
  box-sizing: border-box;
}
body {
  margin: 0 auto;
  max-width: 1100px;
  padding: 0 16px;
  font-family: Verdana, sans-serif;
}
.columns {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
@media (min-width: 800px) {
  .columns {
    flex-direction: row;
  }
  main {
    flex: 3;
  }
  aside {
    flex: 1;
  }
}
```

On a phone the `.columns` container is a column, so `main` is followed by `aside`, in the order of the HTML. From 800 pixels it becomes a row, and `flex: 3` and `flex: 1` share the width (minus the gap) in the ratio $3 : 1$. The body is centred with `max-width` and `margin: 0 auto`. The `div` is a fair use of a meaningless box: it exists only to hold two boxes in a row. (`aside` means content related to, but separate from, the main content.)
:::
:::
