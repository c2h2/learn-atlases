One page is a poster. Many pages joined together are a website — and millions of websites joined together are the World Wide Web. What joins them is the humble **link**: a piece of text you can click to go somewhere else. The "web" in World Wide Web is the picture of all these links criss-crossing between pages like the threads of a spider's web.

So far our pages have been single files of text. In this chapter we add the two things that make the web the web: links between pages, and pictures. Both need an *address* of the thing they point to, so we spend some time on addresses, and especially on **relative** addresses like `../images/cat.jpg`, which are the main cause of broken links and missing pictures in student websites. We also learn to describe every picture in words, for visitors who cannot see it. At the end we build a small website of several pages with a menu on each.

## Links {#sec-links}

::: definition Link {#def-link}
A **link** (or **hyperlink**) is made with the `a` element (for *anchor*). Its `href` attribute (for *hypertext reference*) gives the address to go to, and its content is what the visitor clicks:

```html
<a href="about.html">About our club</a>
```

Browsers show link text underlined and in a different colour, and change the pointer to a hand when you hover over it. Clicking the link loads the page at the address in `href`.
:::

A link is an *inline* element, like `<strong>`: it sits inside a paragraph, a list item or a heading, as part of the text.

```html
<p>Read <a href="rules.html">the club rules</a> before your first visit.</p>
```

The content of a link need not be text. An image inside an `<a>` element makes the image clickable; this is how most website logos lead back to the home page.

::: example Three kinds of link {#ex-link-kinds}
Explain what each of these links does.

```html
<a href="games.html">Our games</a>
<a href="https://www.example.com/">Example website</a>
<a href="#method">Skip to the method</a>
```

::: solution
1. `games.html` is a file name with no folder or server in front of it, so the browser looks for `games.html` **in the same folder** as the current page, and loads it.
2. `https://www.example.com/` is a complete address, so the browser goes to that server, wherever the current page is. (`example.com` is a name reserved for examples like this one; it really exists and shows a short page.)
3. `#method` starts with `#`, so it points to a part of the **same page**: the element that has `id="method"`, for example `<h2 id="method">Method</h2>`. Clicking it scrolls the page to that heading. An `id` must be unique within its page — two elements must never share one. This kind of link is useful for a contents list at the top of a long page.

The three can be combined: `recipes.html#method` goes to another page and scrolls to its `method` heading.
:::
:::

::: warning "Click here"
Link text should say where the link goes. "Click here", "this link" or "more" tells the reader nothing, and many people do not read pages line by line: screen-reader users often ask for a list of all the links on a page, and a list of ten "click here"s is useless. Search engines also use link text to understand what the target page is about.

- Poor: `To see our match results, <a href="results.html">click here</a>.`
- Better: `See our <a href="results.html">match results</a>.`

Also be careful with `target="_blank"`, which opens a link in a new tab. Unexpected new tabs confuse many visitors, especially on phones and with screen readers, and the Back button no longer works. Use it rarely, and say so in the link text ("(opens in a new tab)").
:::

## Addresses: absolute and relative {#sec-addresses}

Every link and every image needs an address. There are two ways to write one.

::: definition Absolute and relative URLs {#def-relative}
An **absolute URL** is a complete address, starting with the protocol: `https://www.example.com/pets/cats.html`. It means the same thing on every page.

A **relative URL** is written *relative to the page it appears on*. It has no protocol or server name, and the browser works out the full address by starting from the **folder that contains the current page**:

- `cats.html` means the file `cats.html` in the same folder;
- `pets/cats.html` means go into the folder `pets`, then the file `cats.html`;
- `../index.html` means go **up** one folder (`..` is the folder that contains this one), then the file `index.html`.
:::

Use absolute URLs to link to *other* websites. Use relative URLs for links between the pages of *your own* site. They are shorter, and above all they keep working when the whole site moves: the site works the same from your own computer, from a USB stick and from a server, because the files are still in the same places relative to each other.

Here is a small site in a folder called `site`. Folders and files form a tree, just like the elements of a page.

```text
site
├── index.html
├── about.html
├── pets
│   ├── cats.html
│   └── dogs.html
└── images
    ├── logo.png
    └── cat.jpg
```

To write a relative URL, you find the route through this tree from the folder of the current page to the file you want. Each step **up** is written `..`, each step **down** is the name of the folder or file, and the steps are separated by `/`.

::: algorithm Following a relative URL {#alg-relative}
```text
1. Start in the folder that contains the current page.
2. Split the relative URL at each "/" into parts.
3. For each part, from left to right:
     if the part is "..", move up to the parent folder;
     if the part is ".", stay where you are;
     otherwise move down into the folder (or to the file) with that name.
4. The place you end at is the target. If that file does not exist,
   the link is broken.
```
:::

::: widget graph
nodes: site@3,3; index.html@0.5,2; about.html@1.75,2; pets@3.25,2; images@5,2; cats.html@2.75,1; dogs.html@3.9,1; logo.png@4.75,1; cat.jpg@5.9,1
edges: site-index.html; site-about.html; site-pets; site-images; pets-cats.html; pets-dogs.html; images-logo.png; images-cat.jpg
algorithm: bfs
start: pets
caption: The folder tree of the site. We are writing links on the page cats.html, which lives in the folder pets, so the search starts at pets. Run it to the end, then click any file to see the route from pets. Each step up the tree is one "..", each step down a name: the route to cat.jpg goes up to site, down to images, down to cat.jpg, so the link is ../images/cat.jpg. Change the start to site to see the routes from index.html.
:::

::: example Writing relative URLs {#ex-relative}
On the page `pets/cats.html`, write the relative URL of (a) `dogs.html`, (b) the home page `index.html`, (c) the picture `cat.jpg`. On the home page `index.html`, write the relative URL of (d) `cats.html` and (e) `logo.png`.

::: solution
From `pets/cats.html` we start in the folder `pets`.

(a) `dogs.html` is in the same folder: **`dogs.html`**.
(b) `index.html` is one folder up: **`../index.html`**.
(c) `cat.jpg` is up one folder and then down into `images`: **`../images/cat.jpg`**.

From `index.html` we start in the folder `site`.

(d) Down into `pets`: **`pets/cats.html`**.
(e) Down into `images`: **`images/logo.png`**.

If the site is online at `https://www.example.com/` (with the contents of `site` at the top), the browser turns (c) into `https://www.example.com/images/cat.jpg`. You can check any such answer in the console with JavaScript's `URL`: `new URL("../images/cat.jpg", "https://www.example.com/pets/cats.html").href` gives `'https://www.example.com/images/cat.jpg'`.
:::
:::

::: warning The same link on every page
A link is relative to the page it is *on*. The link `images/cat.jpg` works on `index.html`, but copy it into `pets/cats.html` and the browser looks for `pets/images/cat.jpg`, which does not exist — the picture is missing. This is the most common reason why a picture "works on one page but not on another". When you copy a menu or a picture from one page to a page in a different folder, rework every relative URL. (Addresses that start with `/`, such as `/images/cat.jpg`, mean "from the top of the website" and are the same on every page, but they only work once the site is on a server; opened straight from your disk, `/` means the top of your whole drive.)
:::

::: quiz
The page `games/quiz.html` contains `<a href="../about.html">About</a>`. Which file does the link open?
- [ ] `games/about.html`
- [x] `about.html` in the folder that contains `games`
- [ ] `games/../quiz.html`
- [ ] It is broken, because `about.html` is not in `games`
::: solution
We start in `games`, the folder of the current page; `..` takes us up to the folder that contains it (the top of the site), where we find `about.html`.
:::
:::

## Images {#sec-images}

::: definition The img element {#def-img}
`<img>` is a void element that shows a picture. Its `src` attribute (*source*) is the URL of the image file, and its `alt` attribute (*alternative text*) is a short description of the picture in words:

```html
<img src="images/cat.jpg" alt="A ginger cat asleep in a cardboard box" width="400" height="300">
```

The `width` and `height` attributes give the picture's size in pixels. They are optional, but they let the browser keep the right amount of space for the picture before it has downloaded, so the text does not jump about while the page loads.
:::

The browser asks the server for the image file as a separate request, as we saw in [[web-pages/how-a-web-page-is-made#ex-requests]]. Images on the web are usually in one of these formats:

| format | ending | good for |
|---|---|---|
| JPEG | `.jpg` | photos (lossy compression: small files, tiny loss of detail) |
| PNG | `.png` | screenshots, logos, diagrams with sharp edges; can be partly transparent |
| GIF | `.gif` | small simple animations |
| WebP | `.webp` | a newer format for both photos and graphics, usually smaller than JPEG or PNG |
| SVG | `.svg` | drawings made of shapes and lines, which stay sharp at any size |

Size matters. A photo straight from a phone can be 4,000 pixels wide and several megabytes; on a web page it will rarely be shown more than about 1,000 pixels wide. Make a smaller copy before you put it on your site, and the page loads many times faster. [[data-representation/images]] explains how the size of an image file depends on its resolution and colour depth.

### Alt text

Many people use the web without seeing the pictures: people who are blind and listen to pages with a **screen reader**, people on slow connections who turn images off, and everyone whose picture fails to load. For all of them the `alt` text *replaces* the picture. Search engines also use it to know what a picture shows.

::: theorem Writing alt text {#thm-alt}
Every `<img>` must have an `alt` attribute.

1. If the picture gives information, the alt text says what a sighted visitor would learn from it, in a short phrase or sentence. Do not start with "image of" — screen readers already say it is an image.
2. If the picture is a link or a button, the alt text says where it goes or what it does ("Home page"), not what it looks like.
3. If the picture is pure decoration and adds nothing, write `alt=""` (empty), so that screen readers skip it.
:::

::: proof
Alt text is read *instead of* the picture, in the same place in the text. So the test of good alt text is: if you replaced the picture with its alt text, would a reader lose anything they need? For an informative picture, a description of its point passes; for a link, the reader needs to know where it goes, not that it is "a blue house shape"; for a decoration, any description is noise they must listen through, so silence is best. Leaving `alt` out altogether is worst of all: many screen readers then read out the file name, such as "IMG underscore 4071 dot JPG".
:::

::: example Choosing alt text {#ex-alt}
Write alt text for each picture.

1. On a page about the school trip, a photo of the class in front of a castle.
2. The club's logo in the header, which is a link to the home page.
3. A wavy line drawn between two sections, only for decoration.
4. A bar chart showing that 12 students chose football, 8 chose dance and 5 chose chess.

::: solution
1. `alt="Our class in front of the castle on the school trip"` — what a reader would want to know from the photo.
2. `alt="Coding club home page"` — the function of the link.
3. `alt=""` — decoration.
4. A chart's point is its data, so the alt text should give it: `alt="Bar chart of favourite clubs: football 12, dance 8, chess 5"`. For a bigger chart, also put the numbers in the text or a table on the page, where everyone can read them.
:::
:::

### Pictures with captions

To give a picture a visible caption, wrap it in a `<figure>` element with a `<figcaption>`:

```html
<figure>
  <img src="images/cat.jpg" alt="A ginger cat asleep in a cardboard box" width="400" height="300">
  <figcaption>Marmalade prefers the box to the expensive cat bed.</figcaption>
</figure>
```

The caption is for everyone and adds to the picture; the alt text is for those who cannot see it and replaces it. They should not simply repeat each other.

### Whose picture is it?

Pictures you find on the web belong to the people who made them. Copying one onto your site without permission can break copyright law, even if your site is not for profit, and linking straight to an image file on someone else's server (so that their server pays to send it to your visitors) is bad manners too. Use your own photos and drawings, pictures with a licence that allows reuse (such as many Creative Commons pictures — give the credit they ask for), or ask permission. Never put photos of other people, especially other children, online without their permission. [[web-pages/publishing-and-accessibility]] returns to copyright and privacy before you publish.

## Building a small website {#sec-site}

A website needs a way to get around: a **navigation menu** with the same links on every page, usually near the top. A menu is a list of links, so it is marked up as one, inside a `<nav>` element.

::: example A site with a menu {#ex-site}
Build the home page of the site above, and the page `pets/cats.html`, each with a menu linking to Home, About, Cats and Dogs. Then follow every link to check it.

::: solution
`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Our pets</title>
  </head>
  <body>
    <header>
      <a href="index.html"><img src="images/logo.png" alt="Our pets home page" width="120" height="60"></a>
      <nav>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="pets/cats.html">Cats</a></li>
          <li><a href="pets/dogs.html">Dogs</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>Our pets</h1>
      <p>Meet the animals of class 8B.</p>
    </main>
  </body>
</html>
```

`pets/cats.html` has the same structure, but every relative URL must start from the folder `pets`:

```html
<header>
  <a href="../index.html"><img src="../images/logo.png" alt="Our pets home page" width="120" height="60"></a>
  <nav>
    <ul>
      <li><a href="../index.html">Home</a></li>
      <li><a href="../about.html">About</a></li>
      <li><a href="cats.html">Cats</a></li>
      <li><a href="dogs.html">Dogs</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1>Cats</h1>
  <figure>
    <img src="../images/cat.jpg" alt="A ginger cat asleep in a cardboard box" width="400" height="300">
    <figcaption>Marmalade, who belongs to Priya.</figcaption>
  </figure>
</main>
```

To check, open each page and click every link in its menu, including the link to the page itself, and the logo. On `cats.html`, the four menu links and the logo lead to `index.html`, `about.html`, `cats.html`, `dogs.html` and `index.html`, and both pictures appear. A broken image shows its alt text (or a small "broken picture" icon) instead — a quick way to spot a wrong path.
:::
:::

Copying the same menu into every page and fixing its paths by hand is fine for a small site. Large sites generate their pages with a program, so that the menu is written once — something you may do in a later project.

Links also decide how easy a site is to explore. We can draw a site as a **directed graph**: one node per page, one arrow per link. The number of clicks needed to get from the home page to any other page is then the length of the shortest route along the arrows.

::: widget graph
nodes: Home@2,3; About@0,2; Pets@2,2; Games@4,2; Cats@1.4,1; Dogs@2.6,1; Quiz@4,1; Scores@4,0
edges: Home>About; Home>Pets; Home>Games; Pets>Cats; Pets>Dogs; Cats>Dogs; Dogs>Cats; Games>Quiz; Quiz>Scores; About>Home; Pets>Home; Cats>Home; Dogs>Home; Games>Home; Quiz>Home; Scores>Home
algorithm: bfs
start: Home
caption: A site of eight pages without a full menu: each arrow is a link. Breadth-first search from Home labels each page with d, the fewest clicks needed to reach it. Which page is hardest to reach? Now change the start to Cats: how many clicks from Cats to Scores? A menu on every page linking to Home, About, Pets and Games would bring every page within two clicks of every other.
:::

::: quiz
On the site in the figure, a visitor is on the Scores page. What is the fewest number of clicks to reach the Dogs page?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
::: solution
Scores has only one link, to Home (1 click). From Home to Pets (2) and from Pets to Dogs (3). There is no shorter route, because Scores links nowhere else.
:::
:::

::: history Hypertext before the web
The idea of linked documents is older than computers that could show them. In 1945 the American engineer Vannevar Bush described the "memex", an imaginary desk in which a researcher could join documents by "trails" and follow them later. In the 1960s Ted Nelson coined the word **hypertext** for text with links, and Douglas Engelbart's team demonstrated clickable links with a mouse in 1968. Tim Berners-Lee's contribution, in 1989–91, was to put hypertext on the internet: any page could link to any other page on any server in the world, using a URL. Pictures came a little later: the `<img>` element was proposed in 1993 by Marc Andreessen, one of the makers of the Mosaic browser, the first popular browser to show pictures inside the text of a page.
:::

## Where this leads

With several pages and pictures, the site now needs a consistent look: [[web-pages/css-styling]] gives every page the same colours and fonts from a single shared stylesheet, linked from each page with a relative URL in a `<link>` element, and [[web-pages/page-layout]] turns the menu list into a row of buttons. Alt text and link text return as part of checking a whole site in [[web-pages/publishing-and-accessibility]]. The graph of pages and links is the same idea that search engines use to find pages, see [[how-the-internet-works/search-engines]], and breadth-first search is studied properly in [[algorithms-2/graph-search]].

::: summary
- A **link** is `<a href="address">text</a>`. Link text should say where it goes — never "click here".
- An **absolute URL** (`https://…`) is the same on every page; use it for other sites. A **relative URL** is worked out from the **folder of the current page**: a name goes down, `..` goes up, `/` separates the steps. Use relative URLs within your own site.
- `#id` links to an element with that `id` on the same page.
- `<img src="…" alt="…" width="…" height="…">` shows a picture. Shrink photos before using them.
- **Every image needs alt text**: say what the picture tells the reader, or what a linked picture does; use `alt=""` for decoration.
- A relative URL copied to a page in another folder usually breaks; check every link and picture on every page.
- Respect copyright: use your own pictures, openly licensed ones with credit, or ask permission.
- A site's links form a directed graph; a menu on every page keeps every page a few clicks away.
:::

## Exercises

::: exercise Write the links {level=1}
Write HTML for: (a) a link with the text "Opening times" to the page `times.html` in the same folder; (b) a link with the text "BBC Bitesize" to `https://www.bbc.co.uk/bitesize`; (c) a link with the text "Back to the top" to the element with `id="top"` on the same page.

::: solution
(a) `<a href="times.html">Opening times</a>`
(b) `<a href="https://www.bbc.co.uk/bitesize">BBC Bitesize</a>`
(c) `<a href="#top">Back to the top</a>` — and somewhere at the top of the page an element such as `<h1 id="top">…</h1>`.
:::
:::

::: exercise Absolute or relative? {level=1}
Say whether each URL is absolute or relative: `contact.html`, `https://www.example.com/contact.html`, `../images/map.png`, `#prices`, `games/snake.html`. For the relative ones, say what extra information the browser needs to find the file.

::: solution
Only `https://www.example.com/contact.html` is absolute. The others are relative: the browser needs to know the address of the page they appear on, because it starts from that page's folder (or, for `#prices`, scrolls within that page).
:::
:::

::: exercise Better alt text {level=1}
Improve each `alt`: (a) `<img src="dog.jpg" alt="dog.jpg">`; (b) on a link to the shop's basket, `<img src="basket.png" alt="Image of a basket icon">`; (c) a decorative border, `<img src="border.png" alt="A pretty border with stars">`.

::: solution
(a) Describe the dog as it matters on this page, for example `alt="Our dog Pepper catching a frisbee"` — a file name says nothing. (b) Say what the link does: `alt="Shopping basket"` (and never "image of"). (c) Decoration: `alt=""`.
:::
:::

::: exercise Where does it lead? {level=2}
A site has this structure:

```text
site
├── index.html
├── images
│   └── logo.png
├── pets
│   └── dogs.html
└── games
    ├── quiz.html
    └── levels
        └── level1.html
```

On the page `games/levels/level1.html`, write the relative URL of (a) `level2.html` (in the same folder as `level1.html`), (b) `quiz.html`, (c) `logo.png`, (d) `dogs.html`.

::: solution
We start in `games/levels`.

(a) `level2.html`
(b) `../quiz.html` — up to `games`.
(c) `../../images/logo.png` — up to `games`, up to `site`, down into `images`.
(d) `../../pets/dogs.html`.

Checked with JavaScript's `URL`, taking the page to be `https://www.example.com/games/levels/level1.html`: the four answers become `/games/levels/level2.html`, `/games/quiz.html`, `/images/logo.png` and `/pets/dogs.html` on that server.
:::
:::

::: exercise The missing photo {level=2}
Sam's site has `index.html`, a folder `photos` with `Beach.JPG` in it, and a folder `trips` with `summer.html`. On `summer.html` Sam writes `<img src="photos/beach.jpg" alt="The beach at sunset">`. On his laptop the picture is missing. Find two mistakes and give the correct tag.

::: solution
1. The path starts from the folder `trips`, so `photos/beach.jpg` means `trips/photos/beach.jpg`. Sam needs to go up first: `../photos/…`.
2. The file is called `Beach.JPG`, not `beach.jpg`. Some computers ignore the difference, but most web servers do not, so it will break online even if it seems to work at home. Best is to rename the file `beach.jpg` (lower case) and use

```html
<img src="../photos/beach.jpg" alt="The beach at sunset">
```
:::
:::

::: exercise Contents list {level=2}
A long page has three sections with the headings "Rules", "Scoring" and "Tips". Write a contents list at the top that links to each section, and the three headings with suitable `id`s.

::: solution
```html
<nav>
  <h2>Contents</h2>
  <ol>
    <li><a href="#rules">Rules</a></li>
    <li><a href="#scoring">Scoring</a></li>
    <li><a href="#tips">Tips</a></li>
  </ol>
</nav>

<h2 id="rules">Rules</h2>
<p>…</p>
<h2 id="scoring">Scoring</h2>
<p>…</p>
<h2 id="tips">Tips</h2>
<p>…</p>
```

Each `id` appears once on the page, and each `href` is `#` followed by exactly the same `id`.
:::
:::

::: exercise Clicks between pages {level=3 check="4"}
On the site of eight pages in the second figure, what is the fewest number of clicks needed to get from the Cats page to the Scores page? (Enter the number of clicks.)

::: solution
4. From Cats the links go to Dogs and Home. Scores can only be reached from Quiz, Quiz only from Games, and Games only from Home. So the shortest route is Cats → Home → Games → Quiz → Scores. Breadth-first search from Cats in the figure labels Scores with d = 4. Adding a link to Games in a menu on every page would cut this to 3.
:::
:::

::: exercise One menu for every page {level=3}
Aisha wants to write her site's menu once and paste the same code into every page, whichever folder it is in. (a) Explain why the relative links of [[#ex-site]] cannot do this. (b) Explain how links starting with `/` (such as `/pets/cats.html`) solve the problem once the site is on a server, and why they do not work when she opens the files straight from her disk. (c) Suggest a way of organising a *small* site so that ordinary relative links are the same on every page.

::: solution
(a) A relative URL depends on the folder of the page it is on: `pets/cats.html` is right on `index.html` but wrong on `pets/dogs.html`, where it would mean `pets/pets/cats.html`.

(b) A URL beginning with `/` is worked out from the *top of the website* (the server's root), not from the current folder, so `/pets/cats.html` means the same file on every page of the site. Opened from the disk, the "top" is the top of the whole drive (on Windows something like `C:/`), so `/pets/cats.html` looks for a `pets` folder there, which does not exist. (Small local web servers, which many editors can start for you, avoid this problem while you develop.)

(c) Keep every HTML page in the same top folder (for example `index.html`, `cats.html`, `dogs.html`, `about.html`) and put only images and stylesheets in sub-folders. Then every page's links are of the form `cats.html` and `images/cat.jpg`, the same on every page.
:::
:::
