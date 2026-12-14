Your site is nearly finished. It has pages joined by links, a stylesheet, a layout that works on a phone, a form and a little JavaScript. Before you share it, picture some of the people who might visit. A grandparent who enlarges the text because small print is hard to read. A classmate who is blind and listens to pages through a screen reader. Someone with a broken wrist who cannot use a mouse and moves through the page with the Tab key. Someone colour-blind, for whom your red and green look the same. Someone reading on a phone in bright sunshine. Will your site work for all of them?

This last chapter is about making sure that it does — **accessibility** — and then about putting the site online, which brings its own checks: that every link still works on a real server, and that you have the right to publish everything on it, without giving away anyone's private information. Most of the work is not new. Alt text, labels, headings and separating content from style, from earlier chapters, already do most of the job; here we learn to check a whole site systematically, including the one thing we have not yet measured: whether the text stands out clearly enough from its background.

## Pages for everyone {#sec-accessibility}

::: definition Accessibility {#def-accessibility}
A website is **accessible** when people with disabilities can perceive, understand, navigate and use it as fully as anyone else. Many people use **assistive technology**: a **screen reader** reads the page aloud (or on a braille display) and lets the user jump between headings, links and form controls; a **screen magnifier** enlarges part of the screen; many people use only the **keyboard**, or a switch, or their voice instead of a mouse.
:::

Accessibility helps far more people than it seems at first. Disabilities can be **permanent** (blindness), **temporary** (a broken arm, eyes dilated after a visit to the optician) or **situational** (a phone in bright sun, a noisy room where you cannot play the sound of a video). Captions help deaf viewers and anyone watching on a silent bus; clear headings help screen-reader users and anyone skimming; good contrast helps people with low vision and anyone reading outdoors. In many countries, including the UK, the EU countries and China, there are also laws and standards requiring public websites to be accessible.

The international standard is the **Web Content Accessibility Guidelines** (WCAG) of the W3C. It arranges its many detailed checks under four principles: content must be **perceivable** (for example, pictures have text alternatives), **operable** (for example, everything works with a keyboard), **understandable** (for example, forms have clear labels and helpful error messages) and **robust** (the HTML is correct, so that assistive technology can read it). Each check has a level, A (essential), AA (the usual target, required by most laws) or AAA (the highest).

### Why good HTML matters most

A screen reader does not see the page; it reads the DOM. Everything it can tell its user comes from the HTML: that this text is a heading of level 2, that this is a list of 4 items, that this is a link to "Match results", that this box is labelled "Nickname", that this is a button. If the page is built from correct, meaningful elements, most of accessibility comes for free. If it is built from `<div>`s styled to *look* like headings and buttons, the screen-reader user hears an undivided stream of text with no way to navigate it.

::: theorem Use the element that means what you mean {#thm-semantic}
For every part of a page, use the HTML element whose meaning matches its job — `<h1>`–`<h6>` for headings, `<ul>`/`<ol>` for lists, `<a href>` for links to other pages, `<button>` for actions, `<label>` for form labels, `<nav>` and `<main>` for those parts of the page — and use CSS only to change how they look.
:::

::: proof
The browser gives each built-in element its behaviour and its meaning for assistive technology: a `<button>` can be reached with the Tab key, pressed with Enter or Space, and is announced as "button"; an `<h2>` appears in the screen reader's list of headings; a `<label>` is read with its control. A `<div>` that only *looks* like a button has none of these: it cannot be reached with the keyboard, is announced as plain text, and pressing Enter on it does nothing. It is possible to add all these behaviours back with extra attributes and JavaScript, but it is long, easy to get wrong, and gives a worse result than the element that already does it. CSS can make any element look however we like, so choosing the meaningful element costs nothing in appearance.
:::

::: example Spot the problems {#ex-audit-small}
Find four accessibility problems in this piece of a page, and fix them.

```html
<div class="big-bold">Opening times</div>
<p>We are open every day. <a href="times.html">Click here</a> for details.</p>
<img src="map.png">
<div class="button" onclick="showMap()">Show map</div>
```

::: solution
1. "Opening times" is a heading, so it should be one: `<h2>Opening times</h2>` (at whatever level fits the outline), styled with CSS if needed.
2. "Click here" says nothing about where the link goes. Better: `<a href="times.html">Opening times for each day</a>`.
3. The image has no `alt`. If the map gives information, describe its point: `alt="Map: the club is on Mill Lane, opposite the library"`.
4. The "button" is a `div` with a click handler: keyboard users cannot reach or press it, and screen readers do not announce it as a button. Use `<button id="show-map">Show map</button>` with a listener added in the script.
:::
:::

## Colour and contrast {#sec-contrast}

Text must stand out from its background. Light grey text on white may look elegant on a designer's bright screen, but it is hard or impossible to read for people with low vision, on a cheap screen or in sunlight. WCAG measures this with a number.

::: definition Contrast ratio {#def-contrast}
The **relative luminance** $L$ of a colour is its brightness as the eye sees it, from $0$ (black) to $1$ (white). For a colour with red, green and blue amounts $R, G, B$ from 0 to 255, each amount is first converted to a "linear" value — for most amounts, $c = \left(\frac{v/255 + 0.055}{1.055}\right)^{2.4}$ — and then

$$
L = 0.2126\,c_R + 0.7152\,c_G + 0.0722\,c_B .
$$ {#eq-luminance}

The **contrast ratio** of two colours with luminances $L_1 \ge L_2$ is

$$
\frac{L_1 + 0.05}{L_2 + 0.05},
$$ {#eq-contrast}

which ranges from $1$ (two identical colours) to $21$ (black on white).
:::

The weights in [[#eq-luminance]] say that our eyes are much more sensitive to green light than to red, and least to blue: full green alone is much brighter than full blue. The power 2.4 undoes a correction that screens apply to colour values. You will not usually work these out by hand — the developer tools show the contrast ratio of any text in their colour picker, and there are many free contrast checkers — but it helps to know what the number means.

::: theorem Minimum contrast (WCAG level AA) {#thm-contrast}
Normal text needs a contrast ratio of at least **4.5 : 1** with its background. Large text (at least about 24 pixels, or about 19 pixels if bold) needs at least **3 : 1**, and so do the edges of buttons and boxes that people need to see. The higher level AAA asks for 7 : 1 for normal text.
:::

::: widget plot
f: 1.05/(if(x/255 <= 0.04045, x/255/12.92, ((x/255 + 0.055)/1.055)^2.4) + 0.05)
x: 0, 255
y: 0, 22
labels: contrast of grey text on white
hlines: 7; 4.5; 3
vlines: 118.5
caption: Across: the grey level of text, from 0 (#000000, black) to 255 (#ffffff, white), with the same amount of red, green and blue. Up: its contrast ratio against a white background. The horizontal lines are 7, 4.5 and 3. Find where the curve crosses 4.5: greys up to 118 (#767676) pass for normal text, and from 119 (#777777) they fail, although the two look almost the same. Notice how fast the contrast falls for the darkest greys — even a very dark grey has much less contrast than black.
:::

::: example Which colours pass? {#ex-contrast}
Do these pass level AA for normal text on a white background: (a) pure red `#ff0000`; (b) pure blue `#0000ff`; (c) grey `#777777`? And (d) is white text on the orange `#ff8800` readable?

::: solution
White has $L = 1$.

(a) For `#ff0000` the red amount is 255, so $c_R = 1$, and green and blue are 0. So $L = 0.2126$ and the contrast with white is $\frac{1.05}{0.2126 + 0.05} = \frac{1.05}{0.2626} \approx 4.0$. **Fails** for normal text (needs 4.5), passes only for large text.

(b) For `#0000ff`, $L = 0.0722$ and the contrast is $\frac{1.05}{0.1222} \approx 8.6$. **Passes**, even level AAA.

(c) For `#777777` each amount is 119; $c = \left(\frac{119/255 + 0.055}{1.055}\right)^{2.4} \approx 0.1845$, and since all three are equal, $L \approx 0.1845$. Contrast $\frac{1.05}{0.2345} \approx 4.48$. **Fails**, just — the slightly darker `#767676` gives 4.54 and passes.

(d) For orange, $L = 0.2126 \times 1 + 0.7152 \times c_G + 0$ where $c_G$ for 136 is about $0.246$, so $L \approx 0.389$. White on orange: $\frac{1.05}{0.439} \approx 2.4$ — **fails**, even for large text. *Black* on the same orange gives $\frac{0.439}{0.05} \approx 8.8$ and passes easily.

(These ratios were computed with a short Python program implementing [[#eq-luminance]] and [[#eq-contrast]].) Red looks bold and strong, yet it fails as text on white, while white-on-orange buttons, very common on the web, are hard to read. Contrast must be measured, not guessed.
:::
:::

::: warning Colour alone
Never use colour as the *only* way to show something. About 1 in 12 men and 1 in 200 women have some form of colour-blindness, most often difficulty telling red from green, and screen-reader users do not get colours at all. "Fields in red are required", "the green answers are right", a red/green status dot: all are lost on many visitors. Add a word or a symbol as well: "Nickname (required)", "✓ Right" and "✗ Wrong", a dot *and* the word "Online". The same goes for links inside paragraphs: the underline that browsers give them is there for a reason; if you remove it, make links different in some way other than colour.
:::

::: quiz
A designer wants light grey text, `#999999`, on a white background for the captions of photos. Its contrast ratio is about 2.85. What is the best advice?
- [ ] It is fine, because captions are not important
- [ ] Make the text bold, and then it passes
- [x] Use a darker grey such as `#595959`, which has a contrast of about 7 : 1
- [ ] Put the captions in a `<strong>` element
::: solution
2.85 is below 3, so it fails even for large text; captions are content and must be readable. Bold normal-size text still needs 4.5, and `<strong>` only changes the meaning and boldness, not the colour. A darker grey keeps the soft look and passes comfortably — the plot shows that any grey up to 118 (`#767676`) passes level AA, and `#595959` (89) passes AAA.
:::
:::

## Checking a site {#sec-checking}

Accessibility is checked the same way as anything else in programming: systematically, with a list, testing the real thing. Automatic checkers (several are built into browsers' developer tools) find many problems quickly, such as missing alt text and low contrast, but not all — a checker can see that an image *has* alt text, not whether the alt text is any good. So we combine automatic checks with checks by hand.

::: algorithm Accessibility check for each page {#alg-accessibility-check}
```text
1. Structure: one h1; headings in order without skipped levels;
   lists marked up as lists; header, nav, main and footer used;
   <html lang="..."> set; a meaningful <title>.
2. Images: every <img> has alt; informative images described,
   decorative ones alt="".
3. Links and buttons: link text says where it goes; actions are
   <button> elements.
4. Forms: every control has a joined <label>; errors are explained
   in words.
5. Colour: text contrast at least 4.5:1 (3:1 for large text);
   nothing shown by colour alone.
6. Keyboard: put the mouse away. Press Tab through the whole page:
   can you reach and use every link, button and control, in a
   sensible order, and can you always see where you are (the focus)?
7. Zoom: enlarge the page to 200% (Ctrl and +). Is everything still
   readable, without text cut off or overlapping?
8. Validate the HTML and run an automatic accessibility checker;
   fix what they find, then repeat the checks by hand.
```
:::

Step 6 is worth a special mention. When you press Tab, the browser moves the **focus** to the next link, button or form control, and draws an outline around it so that the visitor can see where they are. Some stylesheets remove that outline because a designer found it ugly (`outline: none`); this leaves keyboard users lost. If you change the focus style, make sure it stays clearly visible — the `:focus-visible` pseudo-class lets you style it.

::: example Following the Tab key {#ex-tab}
A visitor loads this page and presses Tab again and again. In what order does the focus move, and what is wrong?

```html
<header>
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
</header>
<main>
  <h1>Join the club</h1>
  <p>Read the <a href="rules.html">club rules</a> first.</p>
  <label for="nick">Nickname</label>
  <input type="text" id="nick">
  <div class="button" onclick="join()">Join</div>
  <button type="button">Help</button>
</main>
```

::: solution
The focus visits only the elements a visitor can *use*, in the order of the HTML: **Home**, **About**, **club rules**, the **Nickname** box, then **Help**. One more Tab leaves the page (to the browser's address bar). The heading and the paragraph are skipped, as they should be — screen-reader users move between headings with other keys.

The problem is *Join*: a `div` with a click handler is not focusable, so the most important action on the page cannot be reached from the keyboard at all. Replacing it with `<button type="button" id="join">Join</button>` (and attaching the listener in the script) puts it into the Tab order between the box and *Help*. We checked the order by pressing Tab in a headless browser and reading `document.activeElement` after each press. Because the Tab order follows the HTML, a page whose HTML is in a sensible order usually has a sensible Tab order too — another reason to lay pages out with CSS rather than by shuffling the HTML.
:::
:::

## Publishing a site {#sec-publishing}

To be visited by others, a site's files must be on a **web server** that is always switched on and connected to the internet. Very few people run their own; instead a **hosting** service stores the files and serves them. Many schools have a platform for publishing pupils' work, and several services host simple sites of HTML, CSS, JavaScript and images — called **static sites**, because the server only sends files and runs no programs — free of charge (as of 2026).

::: algorithm Publishing a static site {#alg-publish}
```text
1. Ask permission: check with a parent, carer or teacher that you may
   publish the site, and where. Read the hosting service's rules,
   including its minimum age.
2. Check the content: no personal information, permission for every
   picture, credit for everything you did not make (see below).
3. Check the files: the home page is called index.html; all names are
   lower case with no spaces; all links between your pages are relative.
4. Upload the whole folder, keeping its sub-folders, to the host.
5. Open the site at its new https:// address and test it again:
   every page, link, image, form and script, on a laptop and a phone.
6. Fix anything that broke, upload again, and test again.
```
:::

Step 3 explains a rule from the first chapter. When a browser asks a server for a *folder* — such as `https://www.example.com/` or `https://www.example.com/pets/` — the server sends the file called `index.html` in that folder. That is why every site's home page has that name. And step 5 matters because servers are stricter than your own computer: many treat `Cat.jpg` and `cat.jpg` as different files, so links that worked at home can break online.

Your site will have an address such as `https://yourname.example-host.com/`. You can also buy a **domain name** of your own, such as `example.com`, for a yearly fee; it is connected to the server's IP address through DNS, as described in [[networks-and-security/ip-and-dns]]. Hosting services provide **HTTPS** automatically, so that pages travel encrypted and browsers show the padlock.

## Copyright and privacy {#sec-rights}

Publishing makes your site visible to anyone in the world, permanently — copies of web pages can survive long after you delete them. Two kinds of rights need checking before you publish: other people's rights to their work, and everyone's right to privacy.

::: theorem Check before you publish {#thm-publish-check}
Publish only what you have the right to publish:

1. **your own work**, or work whose creator has given permission or whose **licence** allows it, with the credit the licence asks for;
2. **no personal information** — your own or anyone else's: full names together with your school or town, home addresses, phone numbers, email addresses, dates of birth, timetables;
3. **no photos or videos of people** without their permission (for under-18s, also a parent's or carer's permission) — and no photos that show where you live or go to school.
:::

::: proof
Copyright is automatic: in the UK, the EU, China and most countries, whoever creates a picture, text, piece of music or code owns the right to copy it the moment it is made, without registering anything, and the right lasts for decades (in the UK and the EU, generally 70 years after the creator's death; in China, generally 50). So "I found it on the web" never means "I may copy it". Only the creator's permission, or a licence they chose, makes copying allowed. Personal information is different: once published it can be copied, searched and combined by anyone, and combining small facts — a first name, a school, a photo of the street — can be enough to find a person. It cannot be taken back, so the only safe rule is not to publish it.
:::

Many creators *want* their work to be reused and say so with a licence. The most common are the **Creative Commons** licences, marked with letters: CC BY means "you may reuse this if you credit me", BY-SA adds "and share your version under the same licence", NC means "not for commercial use" and ND "no changed versions". Some work is in the **public domain** (copyright has run out, or the creator gave it up), and may be used freely. A credit usually names the work, the creator, the licence and where you found it:

```html
<figure>
  <img src="images/hedgehog.jpg" alt="A hedgehog curled up in autumn leaves" width="600" height="400">
  <figcaption>Hedgehog by A. Photographer, licensed under CC BY 4.0, from an online photo library.</figcaption>
</figure>
```

(The photographer here is invented; a real credit gives the real name and a link to the source.) Your code can be licensed too, and the same courtesy applies to code you reuse: keep its licence and credit its author.

::: example Is it safe to publish? {#ex-publish-check}
Before publishing her club's website, Jo finds these on it. Which may stay, and what should she do about each? (a) A photo of the team, all recognisable, with the caption "Our under-13s at Greenfield School". (b) A logo she designed herself. (c) A picture of a cartoon character copied from a film's official website. (d) A song from the radio playing as background music. (e) A map photo taken on her phone of the field where they train — the phone saved the location in the file. (f) A photo of a sunset from a photo library, marked CC BY.

::: solution
(a) Only with the permission of everyone in it and their parents or carers, and better without naming the school: together, faces and a school name tell strangers where children can be found. Many clubs use photos where faces cannot be seen, or none.
(b) Stays: it is her own work.
(c) Remove: the character is copyrighted by the film company, and being on their website does not make it free to copy. She could draw a mascot of her own.
(d) Remove: the song is copyrighted, and playing it on a website is a kind of copying (background music also makes pages harder to use with a screen reader).
(e) Remove the location data before publishing (or do not publish the photo): phones often store the GPS position inside photo files as **metadata**, which anyone who downloads the picture can read. Many phones and editors can remove it.
(f) May stay, with a credit to the photographer and the licence, as CC BY requires.
:::
:::

::: quiz
Which of these is true about copyright?
- [ ] A picture with no © sign is free to copy
- [ ] Anything on the web may be used in a school project website, because it is for education
- [x] A creator owns the copyright of their work automatically, from the moment they make it
- [ ] Crediting the creator always makes copying allowed
::: solution
Copyright needs no sign and no registration. Using work for education is allowed in some limited ways in some countries (for example, inside a classroom), but *publishing* it on a public website is copying it to the whole world and needs permission or a suitable licence. A credit is required by many licences, but on its own it does not give permission.
:::
:::

::: history Accessibility guidelines for the web
The web was designed to be open to everyone; Tim Berners-Lee wrote that "the power of the Web is in its universality. Access by everyone regardless of disability is an essential aspect." In 1997 the W3C started its Web Accessibility Initiative, and in 1999 it published the first Web Content Accessibility Guidelines (WCAG 1.0), with rules such as giving every image a text alternative. WCAG 2.0 followed in 2008, rewritten so that its checks could be tested on any technology, and it introduced the 4.5 : 1 contrast rule of this chapter. Versions 2.1 (2018) and 2.2 (2023) added checks for phones, people with low vision and people with cognitive disabilities. Laws in many countries now point to WCAG, so the guidelines written by a web standards group have become the measure of whether public websites are usable by everyone.
:::

## Where this leads

You have now built a complete small website: structure, style, layout, forms, behaviour, accessibility and publication. The best way to continue is to build something real that you care about — a site for a club, a hobby, a game — and to look up anything new on MDN Web Docs (see the references of this course). [[software-projects]] shows how to plan, test and evaluate a larger project; [[networks-advanced/the-web-and-http]] explains what happens between browser and server in detail; and copyright, licences and data protection are covered further in [[computing-and-society/computing-law]] and [[computing-and-society/data-and-privacy]].

::: summary
- An **accessible** site works for people with disabilities — permanent, temporary or situational — and is better for everyone. WCAG is the standard; level AA is the usual target.
- Use the **element that means what you mean**: real headings, lists, links, buttons and labels; CSS only for looks.
- **Contrast ratio** $(L_1 + 0.05)/(L_2 + 0.05)$, from 1 to 21: at least **4.5 : 1** for normal text, 3 : 1 for large text. Measure it — red on white fails.
- Never show information by **colour alone**.
- Check every page: structure, alt text, link text, labels, contrast, **keyboard only** with visible focus, zoom to 200%, a validator and an automatic checker.
- Publishing: permission first; `index.html` is the home page; relative links; lower-case names; test again online over HTTPS.
- **Copyright** is automatic: publish only your own work, or licensed work (such as Creative Commons) with credit, or with permission.
- **No personal information** and no photos of people without permission; remove location metadata from photos.
:::

## Exercises

::: exercise Quick fixes {level=1}
Rewrite each line to make it accessible: (a) `<img src="logo.png">` (a logo that links to the home page, inside `<a href="index.html">`); (b) `<p>Required fields are shown in red.</p>`; (c) `<html>`; (d) `<span class="link" onclick="goHome()">Home</span>`.

::: solution
(a) `<a href="index.html"><img src="logo.png" alt="Home page"></a>` — alt text for a linked image says where it goes. (b) Mark required fields with a word as well, for example "Nickname (required)", and say so: "Fields marked (required) must be filled in." (c) `<html lang="en">`, so that screen readers use the right language. (d) A link to another page should be a link: `<a href="index.html">Home</a>`.
:::
:::

::: exercise Pass or fail? {level=1}
Using the ratios given, say whether each passes WCAG level AA for normal-size text: (a) dark blue `#1a237e` on white, 13.2; (b) red `#ff0000` on white, 4.0; (c) green `#008000` on white, 5.1; (d) yellow `#ffff00` on white, 1.07; (e) light blue `#90caf9` on very dark grey `#121212`, 10.7.

::: solution
(a) Pass. (b) Fail (below 4.5; it would pass for large text). (c) Pass. (d) Fail badly — yellow text on white is nearly invisible. (e) Pass; this was the link colour of the dark theme in [[web-pages/css-styling]].
:::
:::

::: exercise Blue on white {level=2 check="8.6"}
Pure blue `#0000ff` has red and green amounts 0 and blue amount 255. Use [[#eq-luminance]] and [[#eq-contrast]] to find its contrast ratio against white ($L = 1$), to one decimal place. (Enter the ratio.)

::: solution
For 255, $v/255 = 1$ and $c = \left(\frac{1.055}{1.055}\right)^{2.4} = 1$; for 0, $c = 0$. So $L = 0.0722 \times 1 = 0.0722$. The contrast ratio is $\frac{1 + 0.05}{0.0722 + 0.05} = \frac{1.05}{0.1222} \approx 8.59$, which is **8.6** to one decimal place — a pass even at level AAA. Compare full green, $L = 0.7152$, whose contrast with white is only $\frac{1.05}{0.7652} \approx 1.4$.
:::
:::

::: exercise Keyboard only {level=2}
Max tests his game page with only the keyboard. Pressing Tab skips straight past the four answer "buttons", which are `<div class="answer">` elements with click listeners, and when he tabs through the menu links he cannot see which one is selected. His CSS contains `a:focus { outline: none; }`. Explain both problems and fix them.

::: solution
1. A `div` is not focusable and has no keyboard behaviour, so Tab skips it and Enter cannot press it. Use `<button class="answer">` elements (keeping the class for styling and the same click listeners): buttons are reached by Tab and pressed by Enter or Space, and a `click` listener on a button also runs when it is pressed with the keyboard.
2. `outline: none` removes the focus outline, so keyboard users cannot see where they are. Delete the rule, or replace it with a clear style of his own, for example `a:focus-visible { outline: 3px solid orange; }`.
:::
:::

::: exercise Ready to publish? {level=2}
Put these publishing steps in a sensible order, and say which one people most often forget: (A) open the site at its `https://` address and click every link; (B) ask a parent or teacher; (C) rename `Home.html` to `index.html` and `My Photo.JPG` to `my-photo.jpg`, updating the links; (D) upload the folder; (E) remove photos that show other people's faces without permission.

::: solution
B, E, C, D, A. Permission first; then content (E) and file checks (C) before anything leaves your computer; upload; then test online. The most forgotten step is A — testing the site *after* it is online — which is exactly where problems with capital letters in file names and wrong paths appear.
:::
:::

::: exercise Can I use it? {level=2}
For each, say whether Tom may put it on his public website about birds, and what he must do: (a) a photo of a robin he took in his garden; (b) a drawing of an owl from a children's book, scanned; (c) a photo of a heron marked "CC BY-NC" on a photo-sharing site; (d) a bird-call sound recording marked "public domain"; (e) a paragraph copied from an encyclopaedia website.

::: solution
(a) Yes — his own work (check that it shows nothing private, such as the house number, and remove any location metadata). (b) No — the drawing is copyrighted by its illustrator or publisher; he would need their permission. (c) Yes, with a credit naming the photographer and the licence, because his site is not commercial (NC = non-commercial). (d) Yes; a credit is still polite. (e) Not copied word for word as his own; he should write the information in his own words and link to the source. (A short quotation, clearly marked as a quotation with its source, is often acceptable.)
:::
:::

::: exercise Choose the text colour {level=3}
A button has the background colour `#3366cc`. Its relative luminance is about 0.146. Should its text be white ($L = 1$) or black ($L = 0$)? Work out both contrast ratios and decide. Then find, to two decimal places, the luminance a background must have for white and black text to have *equal* contrast with it.

::: solution
White: $\frac{1.05}{0.146 + 0.05} = \frac{1.05}{0.196} \approx 5.4$. Black: $\frac{0.146 + 0.05}{0.05} = \frac{0.196}{0.05} \approx 3.9$. White passes AA for normal text and black does not, so the text should be white. (A precise calculation gives a luminance of 0.1457 and a contrast of 5.37 with white.)

For equal contrast, $\frac{1.05}{L + 0.05} = \frac{L + 0.05}{0.05}$, so $(L + 0.05)^2 = 0.0525$, $L + 0.05 \approx 0.229$, and $L \approx 0.18$ — about the luminance of the grey `#767676`. Backgrounds darker than this suit white text, lighter ones black text; at that luminance both have a contrast of $\sqrt{21} \approx 4.58$, so both only just pass 4.5. On every background, then, at least one of black and white passes AA.
:::
:::

::: exercise A full audit {level=3}
Find at least six accessibility, copyright or privacy problems in this page, and explain how to fix each.

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Page</title>
    <style>
      body { color: #aaaaaa; background: white; }
      .title { font-size: 40px; font-weight: bold; }
      button:focus { outline: none; }
    </style>
  </head>
  <body>
    <div class="title">Sam's skateboard tricks</div>
    <p>I'm Sam Lee, Year 8 at Riverside School. I practise every Saturday at the park on Elm Road.</p>
    <img src="trick.jpg">
    <p>Song of the week: <audio src="hit-song.mp3" autoplay></audio></p>
    <input type="email" placeholder="Your email">
    <button>Subscribe</button>
  </body>
</html>
```

::: solution
1. **No `lang`** on `<html>`: add `lang="en"`. The `<title>` "Page" is not meaningful: "Sam's skateboard tricks".
2. **Contrast**: `#aaaaaa` on white is about 2.3 : 1 — fails. Use a dark grey such as `#333333`.
3. **Fake heading**: the title is a styled `div`; use `<h1>`.
4. **Focus removed**: `button:focus { outline: none; }` hides keyboard focus; delete it.
5. **Missing alt** on the image: describe the trick, for example `alt="Sam mid-air doing a kickflip"`.
6. **Form control without a label**; the placeholder is not a label. Add `<label for="email">Your email</label>` and an `id`. And reconsider collecting emails at all on a personal site — it would mean storing other people's personal data.
7. **Privacy**: full name, school, and where and when he can be found every week. Remove all of it; a first name or nickname is enough.
8. **Copyright**: a hit song is copyrighted and may not be published; and `autoplay` audio is itself an accessibility problem — it talks over screen readers and startles everyone. Remove it.
9. The photo may show people or places that identify Sam; check it, and remove location metadata.
:::
:::
