You type an address into a browser, press Enter, and in less than a second a page appears: a heading, some paragraphs, a photo, a button that does something when you press it. It looks like a picture, but it is not one. Somewhere in the world a computer sent your browser a few plain text files, and your browser read those files and *built* the page in front of you, word by word and box by box.

Those text files are code, and you can write them yourself. You need no special software: a text editor that comes with every computer and the browser you already have are enough. By the end of this chapter you will have written a web page, opened it in a browser, changed it and seen the change. On the way we look at what really happens when a page loads, at the three languages that every page is made from — **HTML**, **CSS** and **JavaScript** — and at the tools that let you peek inside any page on the web.

## What happens when you visit a page {#sec-visit}

In [[how-the-internet-works/the-world-wide-web]] we met the two computers involved in every visit to a website. Here they are again, more precisely.

::: definition Browser, server and web page {#def-browser-server}
A **web page** is a document written in HTML, usually together with other files that say how it looks and what it does. A **web server** is a computer program (and the computer it runs on) that stores web pages and sends a copy to anyone who asks for one. A **browser** is the program on your device — a laptop, tablet or phone — that asks servers for pages and turns the files it receives into the page you see and use. Every page has an address, its **URL** (Uniform Resource Locator), such as `https://www.example.com/pets/cats.html`.
:::

The browser and the server talk using a set of agreed rules called **HTTP** (HyperText Transfer Protocol), or its secure version **HTTPS**, which scrambles the conversation so that nobody on the way can read it. The conversation is very short. The browser sends a **request** — "please send me `/pets/cats.html`" — and the server sends back a **response**: a short note saying whether it worked, followed by the file itself. You can see the start of the URL saying which rules to use: `https://`.

The file does not travel in one piece. As [[how-the-internet-works/packets]] explained, the internet chops everything into small numbered **packets**, which may take different routes and arrive in a different order; your computer puts them back together. A web page is no exception.

::: widget packets
message: <h1>Hello!</h1><p>My first web page.</p>
size: 4
lose: 6
seed: 5
caption: The start of a web page on its way from a server to your browser, four characters per packet. Press play and watch the packets take different routes and arrive out of order; the receiver waits until it can put them back in order by their numbers. Packet 6 is lost on the way and sent again. Notice that the browser cannot show the page correctly until every piece has arrived — this is part of why a slow connection makes a page appear bit by bit.
:::

When the HTML file has arrived, the browser's real work begins. It reads the HTML from top to bottom. Whenever the HTML mentions another file — a stylesheet, a picture, a script — the browser sends another request for it. Then it puts everything together.

::: algorithm Loading a web page {#alg-load-page}
```text
1. Read the URL: which protocol (https), which server (www.example.com),
   which file (/pets/cats.html).
2. Look up the server's IP address using DNS.
3. Send an HTTP request for the file to the server.
4. Receive the response: a status (such as 200 OK or 404 Not Found)
   and the HTML file.
5. Read the HTML from top to bottom and build a tree of the page's parts
   (the DOM, see the next chapter).
6. For every other file the HTML mentions (stylesheets, images, scripts),
   send another request.
7. Apply the styles from the CSS: work out the colour, size and position
   of every part. This is called layout.
8. Paint the result on the screen.
9. Run the JavaScript, which may change the page and wait for clicks
   and key presses.
```
:::

Real browsers overlap these steps to save time — they start asking for images while they are still reading the HTML, and they paint the top of the page before the bottom has finished loading — but the order of the ideas is the one above. Step 2 is covered in [[networks-and-security/ip-and-dns]]; in this course we concentrate on steps 5 to 9, which are where your code comes in.

The page itself decides how many requests are needed. Here is a small page, `index.html`, that uses a stylesheet, a script and two pictures. The browser only finds out about those four files when it reads the HTML, so it needs two rounds of requests.

::: widget graph
nodes: Browser@0,1; index.html@1,1; style.css@2,2; script.js@2,1.33; cat.jpg@2,0.67; dog.jpg@2,0
edges: Browser>index.html; index.html>style.css; index.html>script.js; index.html>cat.jpg; index.html>dog.jpg
algorithm: bfs
start: Browser
caption: Each arrow is a request: "this file led the browser to ask for that one". Step through the breadth-first search. The label d says in which round of requests each file is fetched — round 1 for the HTML, round 2 for everything the HTML mentions. Drag the nodes to tidy the picture. How many requests are needed in all?
:::

::: example Counting requests {#ex-requests}
A page `zoo.html` links to one stylesheet, `zoo.css`, and one script, `zoo.js`, and shows six photos of animals. How many files does the browser ask for when it loads the page for the first time? And what happens when the visitor moves on to `reptiles.html`, which uses the same stylesheet and script and shows three other photos?

::: solution
The first visit needs $1 + 1 + 1 + 6 = 9$ requests: the HTML file, the stylesheet, the script and the six photos.

For `reptiles.html` the browser asks for the new HTML file and the three new photos. Browsers keep a copy of files they have recently downloaded, called the **cache**, so `zoo.css` and `zoo.js` normally do not have to be downloaded again (the browser may ask the server whether they have changed, which is much quicker than fetching them). So about $1 + 3 = 4$ new downloads. This is one reason to keep style in a single stylesheet shared by every page of a site: it is downloaded once and reused.
:::
:::

## Three languages, three jobs {#sec-three}

Look closely at any web page and you can pick out three different kinds of thing. There is the **content**: the words, the pictures and how they are organised into headings, paragraphs and lists. There is the **appearance**: colours, fonts, spacing, where each part sits. And there is the **behaviour**: what happens when you click a button, type in a box or press a key. The web uses a separate language for each.

::: definition HTML, CSS and JavaScript {#def-three-languages}
- **HTML** (HyperText Markup Language) describes the **content and structure** of a page: which text is a heading, which is a paragraph, where the pictures and links are. It is a *markup* language: it labels parts of the text with **tags** such as `<h1>` and `<p>`.
- **CSS** (Cascading Style Sheets) describes the **appearance**: colours, fonts, sizes, spacing and layout. It is a *style* language: a list of rules such as "every heading is dark blue".
- **JavaScript** describes **behaviour**: what happens when, step by step. It is a *programming* language, with variables, decisions, loops and functions, like Python and like the scripts you built in Scratch.
:::

A building is a good picture of the three. HTML is the walls, floors and rooms; CSS is the paint, the carpets and where the furniture goes; JavaScript is the wiring that makes the lights come on when you press a switch. You can live in a building with bare walls and no electricity, but you cannot paint walls that are not there. In the same way a page can work with HTML alone, but CSS and JavaScript need HTML to act on.

::: example The same page in three parts {#ex-three-parts}
Here is a tiny page split into its three languages. What does each part do, and what does the visitor see?

```html
<h1>Pet of the week</h1>
<p id="pet">Biscuit the hamster</p>
<button id="vote">Vote!</button>
```

```css
h1 {
  color: darkgreen;
}
p {
  font-size: 24px;
}
```

```javascript
const button = document.getElementById("vote");
button.addEventListener("click", function () {
  button.textContent = "Thanks for voting!";
});
```

::: solution
- The **HTML** says there is a top-level heading, a paragraph and a button, and what words they contain. With nothing else, the visitor sees a large bold heading "Pet of the week", the line "Biscuit the hamster" and a grey button labelled "Vote!", in the browser's default style.
- The **CSS** colours the heading dark green and makes the paragraph's text 24 pixels high. The words do not change; only how they look.
- The **JavaScript** finds the button by its `id`, and tells the browser: when this button is clicked, change its text. When the visitor clicks, the button's label becomes "Thanks for voting!".

Notice how the parts are connected. The CSS mentions `h1` and `p`, which are names of HTML tags; the JavaScript mentions `"vote"`, which is the `id` written in the HTML. We will learn each language properly in later chapters — this is just to see the division of labour.
:::
:::

Notice the spelling `color` in the CSS. CSS was written in American English, so inside code we must write `color`, even though in our sentences we write *colour*. The browser does not understand `colour` and silently ignores the rule.

::: theorem Keep content, style and behaviour apart {#thm-separation}
Put content and structure in HTML, appearance in CSS and behaviour in JavaScript, each in its own file where possible. Then each can be changed without touching the others: one stylesheet can restyle every page of a site, the same content can be shown differently on a phone and on a laptop, and a screen reader for a blind visitor can read the content without being confused by decoration.
:::

::: proof
Suppose the colour of every heading on a 20-page site is written into each heading in the HTML. Changing that colour means finding and editing every heading on all 20 pages, and it is easy to miss one. If instead one CSS rule `h1 { color: darkgreen; }` sits in a shared stylesheet, changing one word changes every page. The same argument works for behaviour: a script in its own file can be used by every page and fixed in one place. And because the HTML then contains only content and structure, programs that read pages for other purposes — screen readers, search engines, translation tools — find exactly the information they need.
:::

This rule is called **separation of concerns**, and it is one of the big ideas of programming in general, not only of web pages: give each part of a system one job.

::: quiz
A website has a "dark mode" switch. When it is pressed, the background becomes black and the text white. Which languages are involved?
- [ ] Only CSS, because it is about colours
- [ ] Only JavaScript, because it is about pressing a switch
- [x] HTML for the switch itself, CSS for the two colour schemes, and JavaScript to change from one to the other when the switch is pressed
- [ ] Only HTML, because the switch is part of the page
::: solution
All three work together. The switch is a part of the page, so it is written in HTML. The two sets of colours are appearance, so they belong in CSS. Changing from one to the other *when something happens* is behaviour, so a few lines of JavaScript react to the press — typically by adding a label (a class) to the page that tells the CSS which colours to use.
:::
:::

## Your first page {#sec-first-page}

Time to make one. You need two programs.

- A **text editor** — a program that edits plain text and nothing else. Every computer has one: Notepad on Windows, TextEdit on a Mac (switch it to plain text with *Format → Make Plain Text*). Editors made for programmers, such as Visual Studio Code, colour your code and help you indent it; many schools also use free online editors that show the page as you type. A **word processor** such as Word is *not* a text editor: it saves fonts, margins and much else in its own format, and a browser cannot read that.
- A **browser**, such as Chrome, Firefox, Edge or Safari.

Make a folder called `my-site` somewhere you can find it, open your text editor and type the following exactly. Indentation does not matter to the browser, but it helps you see which parts are inside which.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, web!</h1>
    <p>This is my first web page. I wrote it in a text editor.</p>
    <p>Things I like: football, drawing and cats.</p>
  </body>
</html>
```

Save it in your folder as `index.html`. The ending **`.html`** is the important part: it tells the computer that the file is a web page. Then open the file in your browser — double-click it, or drag it onto a browser window.

::: example What the browser shows {#ex-first-page}
Describe what appears, and explain which parts of the file are *not* shown on the page itself.

::: solution
The page shows:

```text
Hello, web!

This is my first web page. I wrote it in a text editor.

Things I like: football, drawing and cats.
```

"Hello, web!" is large and bold, because `<h1>` marks it as the main heading; the two paragraphs are in normal text with a gap between them. The words *My first page* do not appear on the page: the `<title>` is shown on the browser's **tab** (and used for bookmarks and search results). Nothing inside the angle brackets is shown either — the tags are instructions to the browser, not text for the reader. The first line, `<!DOCTYPE html>`, tells the browser to use the modern rules for HTML, and `<meta charset="utf-8">` tells it how the characters are stored, so that letters such as é, emoji and Chinese characters show correctly. The next chapter explains every line.
:::
:::

The address bar shows something like `file:///C:/Users/sam/my-site/index.html` instead of `https://…`. The word `file` means the browser is reading the page straight from your own disk: no server is involved, and nobody else can see the page. That is perfect for building and testing. Putting a site on a server so that others can visit it is the subject of [[web-pages/publishing-and-accessibility]].

### The edit–save–refresh loop

Web pages are made in a loop that you will repeat hundreds of times:

1. change the file in the editor;
2. **save** it;
3. **refresh** the browser (F5, or Ctrl+R; ⌘R on a Mac);
4. look at the result, and go back to step 1.

Keep the editor and the browser side by side. Make *one* small change at a time and check it, so that when something goes wrong you know which change caused it. The most common reason that "nothing happened" is forgetting step 2 or step 3.

::: warning The page shows my code instead of the page
If the browser shows your tags as text, or opens the file in a word processor, the file was not saved as plain text with the ending `.html`. Two usual causes:

- The file was saved from a word processor, or from TextEdit in rich-text mode. Save it again from a text editor as plain text.
- The file is really called `index.html.txt`. Many computers hide the last part of a file name, so it *looks* like `index.html`. Turn on "show file name extensions" (in Windows File Explorer: *View → Show → File name extensions*), then rename the file.

A related trap: name files in **lower case with no spaces**, such as `my-pets.html`, not `My Pets.html`. Spaces turn into `%20` in addresses, and many web servers treat `Cats.html` and `cats.html` as different files, so a link that worked on your computer can break once the site is online.
:::

### Spaces and new lines

One surprise when you first write HTML is that the browser does not keep your spacing.

::: example Where did my line breaks go? {#ex-whitespace}
A student wants a short poem on four lines and writes:

```html
<p>Roses     are
red,
   violets are      blue.</p>
```

What does the browser show?

::: solution
```text
Roses are red, violets are blue.
```

All on one line, with single spaces. In HTML, any run of spaces, tabs and line breaks inside text counts as **one space**. This is a feature, not a bug: it means you can lay out your code neatly, with indentation and line breaks, without changing the page. To end a line inside a paragraph you use the tag `<br>` (line break) — `Roses are red,<br>violets are blue.` — and to start a new paragraph you start a new `<p>`. Spacing *between* parts of a page is the job of CSS.
:::
:::

## Looking inside any page {#sec-devtools}

Every page on the web is built from HTML, CSS and JavaScript that your browser has downloaded, so you can read the code of any page you visit. This is a wonderful way to learn.

- **View source** (Ctrl+U, or right-click → *View page source*) shows the HTML exactly as the server sent it.
- **Developer tools** (F12, or right-click → *Inspect*; on a Mac ⌥⌘I) open a panel with several tabs. The **Elements** tab (called *Inspector* in Firefox) shows the page as the browser has understood it, and highlights each part of the page as you point at its code. You can even edit the code there and see the effect at once — the changes are only in your copy and vanish when you refresh. The **Console** tab shows error messages from JavaScript and lets you type JavaScript and see the answer straight away.

::: example Trying JavaScript in the console {#ex-console}
Open the console on your first page and type these lines one at a time, pressing Enter after each. What does the console answer?

```javascript
2 + 3 * 4
"web" + "site"
document.title
document.title = "Changed!"
```

::: solution
```text
14
'website'
'My first page'
'Changed!'
```

The console works out each expression and shows its value, like Python's shell. Multiplication comes before addition, so `2 + 3 * 4` is 14. `+` joins two strings. `document` is JavaScript's name for the page that is open, and `document.title` is the text of its `<title>`. The last line *changes* the title, and you will see the browser tab change to "Changed!". (Refresh the page and it goes back: you changed the page in the browser's memory, not the file on your disk.) The exact way the answers are printed — with or without quotes — varies a little between browsers.
:::
:::

The difference between *view source* and the *Elements* tab matters. View source shows the file; the Elements tab shows what the browser built from it, including any changes made by JavaScript and any repairs the browser made to broken HTML — which brings us to the browser's most surprising habit.

### Browsers forgive mistakes

A Python program with a missing bracket refuses to run and points at the error. A browser almost never refuses to show a page. If the HTML is broken, it guesses what you meant and shows its best attempt. This was a deliberate choice: in the early web, pages written by hand were full of small mistakes, and a browser that showed nothing would have been useless. But it means your mistakes can hide.

::: example A missing closing tag {#ex-missing-close}
The tag `<strong>` marks words as important (browsers show them in bold) and `</strong>` ends it. What does the browser do with this?

```html
<p>This word is <strong>important.</p>
<p>But this one is not.</p>
```

::: solution
`</strong>` is missing. The browser closes the `<strong>` at the end of the first paragraph, as you would hope — but then, because the `<strong>` was never properly ended, it carries it on and the **second paragraph is bold too**. In the Elements tab you would see that the browser has quietly added tags of its own:

```html
<p>This word is <strong>important.</strong></p>
<strong>
<p>But this one is not.</p>
</strong>
```

There was no error message at all. The fix is to close the tag: `<strong>important.</strong></p>`. Two habits catch such mistakes: compare what you see with what you expected after every small change, and run your file through a **validator**, a program that checks HTML against the rules. The W3C, which looks after the web's standards, has a free one on its website.
:::
:::

::: quiz
Your page looks fine in view source, but the Elements tab shows a paragraph that is not in your file. What is the most likely explanation?
- [ ] The server changed your file
- [x] A script on the page added the paragraph after the page loaded, or the browser repaired broken HTML
- [ ] The Elements tab is out of date and needs refreshing
- [ ] View source always hides some paragraphs
::: solution
View source shows the file exactly as it arrived. The Elements tab shows the page as it is *now*, in the browser's memory: JavaScript can add, remove and change parts of the page at any time, and the browser itself adds missing tags when it repairs mistakes. Comparing the two is a good way to see what a script has done.
:::
:::

::: history The first web page
In March 1989 Tim Berners-Lee, a British computer scientist working at CERN, the particle physics laboratory near Geneva, wrote a proposal for a system of linked documents to help scientists share information. By the end of 1990 he had written the first web browser (it was also an editor, so you could change pages as you read them), the first web server and the first pages in HTML, running on a NeXT computer. In August 1991 he announced the World Wide Web publicly, and anyone with an internet connection could try it. The first website explained what the web was and how to make pages of your own. CERN made the web's software free for everyone in 1993 — a big reason why the web, rather than one of several competing systems, became the one we use.
:::

## Where this leads

In [[web-pages/html-structure]] we go through every part of the page skeleton and learn the most useful tags; [[web-pages/links-and-images]] joins pages into a site. [[web-pages/css-styling]] and [[web-pages/page-layout]] take over the appearance, and from [[web-pages/javascript-basics]] onwards we program the page's behaviour. The network side of loading a page — addresses, DNS and protocols — is covered in [[networks-and-security]], and in much more detail in [[networks-advanced/the-web-and-http]].

::: summary
- A **browser** asks a **web server** for a page using **HTTP** or **HTTPS**; the files travel as packets and are put back together.
- The browser reads the HTML from top to bottom, asks for every other file it mentions (stylesheets, images, scripts), works out the layout, paints the page and runs the scripts.
- **HTML** gives content and structure, **CSS** appearance, **JavaScript** behaviour. Keep them apart so that each can be changed on its own.
- Web pages are plain text: write them in a **text editor** (not a word processor), save with the ending `.html`, and open the file in a browser.
- Work in an **edit–save–refresh** loop, one small change at a time. Name files in lower case with no spaces.
- Runs of spaces and line breaks in HTML count as one space.
- **View source** shows the file; **developer tools** show what the browser built and let you try JavaScript in the console. Browsers quietly repair broken HTML, so check your page carefully and use a validator.
:::

## Exercises

::: exercise Which language? {level=1}
For each job, say whether it belongs in HTML, CSS or JavaScript.

1. Make all the links on a site orange.
2. Add a new paragraph about your school trip.
3. Show a message when a visitor clicks "Check my answer".
4. Mark the words "Opening times" as a heading.
5. Put a gap of 20 pixels between the pictures.
6. Count down from 10 to 0, changing the number every second.

::: solution
1 CSS (appearance). 2 HTML (content). 3 JavaScript (something happens when an event occurs). 4 HTML (structure: *which* text is a heading — how big it looks is CSS). 5 CSS (spacing and layout). 6 JavaScript (a step-by-step process that changes the page over time).
:::
:::

::: exercise Good file names {level=1}
Which of these are good names for files of a website? For each bad one, say what is wrong and suggest a better name.

`about.html`, `My Hobbies.html`, `contact.htm.txt`, `photos-2026.html`, `Index.HTML`, `notes.docx`

::: solution
- `about.html` and `photos-2026.html` are good: lower case, no spaces, ending `.html`.
- `My Hobbies.html` has a space and capitals: use `my-hobbies.html`.
- `contact.htm.txt` is really a text file; the browser will show its code as text. Rename it `contact.html` (with file extensions turned on so you can see the real name).
- `Index.HTML` works on some computers but not on many servers, which treat capitals as different letters; use `index.html`.
- `notes.docx` is a word-processor document, not a web page at all. Copy its words into a new `notes.html` written in a text editor.
:::
:::

::: exercise How many requests? {level=1 check="12"}
A page `gallery.html` uses two stylesheets, one script and eight photos. How many files does the browser request when it loads the page for the first time? (Enter the number of requests.)

::: solution
$1 + 2 + 1 + 8 = 12$: the HTML file itself, then the two stylesheets, the script and the eight photos, which the browser only finds out about by reading the HTML.
:::
:::

::: exercise Predict the page {level=2}
Write down exactly what the browser shows for this body (ignore the size and boldness of the text).

```html
<body>
  <h1>   Shopping
      list   </h1>
  <p>Eggs
     Milk
     Bread</p>
  <p>Remember   the   bags!</p>
</body>
```

::: solution
```text
Shopping list

Eggs Milk Bread

Remember the bags!
```

Every run of spaces and line breaks becomes a single space, and the spaces at the start and end of the heading are dropped. The three items are on one line because they are in one paragraph. To show them on separate lines, the next chapter's list tags `<ul>` and `<li>` are the right tool.
:::
:::

::: exercise Why did nothing change? {level=2}
Ali changes the heading in `index.html` from "My page" to "Ali's page", but the browser still shows "My page". Give three different possible reasons and how to check each.

::: solution
1. **The file was not saved.** Many editors show a dot or a star on the tab of an unsaved file. Save and refresh.
2. **The browser was not refreshed**, so it still shows the old copy. Press F5 (or ⌘R).
3. **The browser is showing a different file** — for example a copy of `index.html` in another folder, or the file in the editor is not the one open in the browser. Compare the folder in the address bar with the folder of the file in the editor.

(Another possibility: he changed the `<title>`, which appears on the tab, not on the page.)
:::
:::

::: exercise In the right order {level=2}
Put these steps of loading `https://www.example.com/fish.html` in the right order.

A. The browser paints the page on the screen.
B. The browser asks DNS for the IP address of `www.example.com`.
C. The browser requests `fish.css` and `goldfish.jpg`.
D. The server replies with `200 OK` and the HTML file.
E. The browser sends an HTTP request for `/fish.html`.
F. The browser reads the HTML and finds out which other files it needs.

::: solution
B, E, D, F, C, A. The browser needs the server's address before it can send a request (B before E); it receives the HTML (D) and reads it (F) before it can know about the stylesheet and the photo (C); and it needs the style and the picture to paint the finished page (A). Real browsers start painting before every file has arrived, but they cannot paint what they have not yet read.
:::
:::

::: exercise How long to download? {level=3 check="1.6"}
A page and all its files together are 2 MB (megabytes, where 1 MB = 1,000,000 bytes). How many seconds does it take to download them over a connection of 10 megabits per second (10,000,000 bits each second), ignoring everything except the size? (Enter the number of seconds.)

::: solution
One byte is 8 bits, so 2 MB is $2{,}000{,}000 \times 8 = 16{,}000{,}000$ bits. At $10{,}000{,}000$ bits per second this takes $16{,}000{,}000 / 10{,}000{,}000 = 1.6$ seconds. Most of a typical page's size is images, which is why web designers shrink photos before putting them online (see [[data-representation/images]] and [[data-representation/compression]]). Real downloads take a little longer, because each request also has to travel to the server and back.
:::
:::

::: exercise Plan a site {level=3}
You want to make a three-page website about a club you belong to: a home page, a page of match results and a page with a form for joining the mailing list. A "show only home matches" button on the results page hides away matches.

List the files you would make, and say for each one which language it is written in and what goes in it. Explain why your plan has *one* stylesheet rather than three.

::: solution
One good plan:

- `index.html` (HTML): the home page — club name, what the club does, when it meets, links to the other two pages.
- `results.html` (HTML): a table or list of match results and the "show only home matches" button.
- `join.html` (HTML): the form with labelled boxes and a submit button. (Practice forms should never collect real personal details — see [[web-pages/forms]].)
- `style.css` (CSS): colours, fonts and layout used by all three pages.
- `results.js` (JavaScript): the code that hides or shows the away matches when the button is pressed. Only `results.html` uses it.
- An `images` folder with the club's logo and photos (with permission to use them).

One shared stylesheet keeps the three pages looking the same, is downloaded only once (it is cached for the other pages), and means a change of colour scheme is made in one place rather than three. This is separation of concerns, [[#thm-separation]].
:::
:::
