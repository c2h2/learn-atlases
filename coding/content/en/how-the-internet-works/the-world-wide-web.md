You are reading a page about cats. There is a link to "Big cats", so you click it, and a page about lions appears. On that page there is a map of where lions live, and you click that too. In a few seconds you have visited three pages. Each one might be stored on a different computer, in a different country — and you never had to know where any of them were.

This is the **World Wide Web**: billions of pages, joined by links, that anyone with a browser can visit. People often say "the internet" when they mean the web, but they are not the same thing. In this chapter we find out what the web is, what really happens when you click a link, and how to read a web address.

You need: paper, a pencil, some string, and a few friends.

## The internet and the web {#sec-internet-web}

In the last three chapters we built up the **internet**: a network of networks that carries packets from any device to any other. The internet carries the packets, but it does not care what is inside them. Lots of different services send packets across it:

- **web pages**, which you look at in a browser;
- **email** and **messages**;
- **video calls** and online **games**;
- **music and video streaming**;
- **updates** for the apps and systems on your devices.

The web is just one of these.

::: definition The World Wide Web {#def-web}
The **World Wide Web** (or just **the web**) is all the **web pages** in the world, joined together by **links**, that people look at using a **browser**. It is one of the services that use the internet.
:::

Here is a way to picture it. The internet is like the **roads** of a country. The web is like one **kind of traffic** on those roads, say the buses. Delivery vans, cars and bicycles use the same roads for other jobs, just as email and video calls use the internet. Without the roads, the buses could not run; but the roads would still be there without the buses. (Like every comparison, this one stops working if you push it too far: web pages are not vehicles, and they are cut into packets on the way.)

::: example Internet or web? {#ex-internet-or-web}
Which of these use the **web**? All of them use the **internet**.

1. Reading a page about volcanoes in a browser.
2. A video call with your grandparents in a video-call app.
3. Searching for "how far away is the Moon" on a search engine's website.
4. A games console downloading an update.
5. Clicking a link in a page to watch a video on another page.

::: solution
1. **Web.** A page, in a browser.
2. **Not the web.** The video call uses the internet to send sound and pictures, but it is not a web page.
3. **Web.** The search engine's results are web pages.
4. **Not the web** (usually). The console fetches files over the internet, but nobody is looking at pages in a browser.
5. **Web.** Pages and links, in a browser.

The test is: *are you looking at pages, joined by links, in a browser?* If so, you are using the web. Anything that sends information between devices uses the internet.
:::
:::

::: quiz
Which sentence is true?
- [ ] The internet and the web are two names for the same thing.
- [ ] The web is the network of cables and routers, and the internet runs on top of it.
- [x] The internet is the network that carries packets; the web is pages and links that travel across it.
- [ ] You need the web to send an email.
::: solution
The internet is the network of networks. The web is one service that uses it: pages joined by links, looked at in a browser. Email, video calls and games also use the internet, but they are not the web.
:::
:::

## Pages, links, browsers and servers {#sec-parts}

Four words do most of the work on the web.

::: definition Web page, link and website {#def-page}
A **web page** is a document on the web. It can hold writing, pictures, sound, video and games. A **link** (or **hyperlink**) is a word, button or picture on a page that takes you to another page when you click or tap it. A **website** is a group of web pages that belong together, made by the same person or organisation, with a **home page** to start from.
:::

::: definition Browser and web server {#def-browser}
A **browser** is the app you use to visit web pages: it asks for pages and shows them on your screen. A **web server** is a computer that **stores** web pages and **sends** them to any browser that asks.
:::

When you visit a page, there are always two computers involved: yours, running the browser, and the web server, which may be on the other side of the world. Your browser sends a **request** ("Please send me this page"), and the server sends back a **response** (the page itself). This way of working is called **client and server**: the browser is the *client* that asks, and the server is the one that *serves*.

::: algorithm Visiting a web page {#alg-visit}
1. You type a web address, or click a link.
2. The browser looks up the **domain name** in the address using DNS, to get the server's **IP address** (see [[how-the-internet-works/addresses-and-routers]]).
3. The browser sends a **request** to that address, in packets: "Please send me this page."
4. The packets travel from router to router to the web server.
5. The web server finds the page and sends it back as a **response**, cut into packets.
6. The browser puts the packets back together and reads the page. If the page has pictures, the browser sends **another request for each picture**.
7. The browser shows the finished page on your screen.
:::

All of this usually takes less than a second.

::: example How many requests? {#ex-requests}
A page about rainforests has some writing and 3 photos. How many requests does the browser send to show the whole page? What if you then click a link to a page with 2 more photos?

::: solution
One request for the page itself, and one for each photo: 1 + 3 = **4 requests**. Clicking the link starts again: 1 request for the new page and 2 for its photos, 3 more. That is 7 requests altogether.

Real pages often need many more: style files that say what the page looks like, small programs, fonts and adverts can each need a request of their own. You will see what is inside a page in [[web-pages/how-a-web-page-is-made]].
:::
:::

## Reading a web address {#sec-url}

Every web page has its own address, so that a browser can ask for exactly that page. A web address is also called a **URL** (short for *uniform resource locator*).

::: definition Parts of a web address {#def-url}
A web address such as `https://www.example.com/animals/lions.html` has three main parts:

- the **protocol**, `https://` — the rules the browser and the server use to talk;
- the **domain name**, `www.example.com` — which web server to ask;
- the **path**, `/animals/lions.html` — which page on that server, like the folders and file name on a computer.
:::

The protocol is usually `https`. The **s** stands for **secure**: the browser and the server scramble everything they send each other, so nobody along the way can read it or change it. Browsers often show a padlock symbol for this. An older protocol, `http`, without the s, sends everything unscrambled; browsers warn you about it.

::: example Taking an address apart {#ex-url}
Name the protocol, the domain name and the path in `https://library.example.net/books/space/planets.html`. What do you think the page is about?

::: solution
- Protocol: `https` (secure).
- Domain name: `library.example.net` — the browser looks this up in DNS to find the server.
- Path: `/books/space/planets.html` — on that server, go into the folder `books`, then the folder `space`, and fetch the page `planets.html`.

The page is probably about planets, in the space section of the library's books pages. Paths are chosen by the people who make the website, so they are often (but not always) a good clue.
:::
:::

::: warning The padlock does not mean the page is true
The `s` in `https` and the padlock mean only that the **connection** is private: nobody between your browser and the server can read or change the page on the way. They say **nothing** about whether the website is honest, kind or correct. Anyone can make a website that uses `https`, including people who write things that are wrong or try to trick you. Deciding whether to trust what a page says is a different question, and it has its own chapter: [[how-the-internet-works/judging-websites]].
:::

## A web of links {#sec-links}

Why is it called a *web*? Because the links join pages to pages, all over the world, like the threads of a spider's web. Any page can link to any other page on any website, without asking anyone's permission.

The figure below lets you click around a tiny website. Each circle is a page, and each arrow is a link with its name written on it. Press a link button to follow it.

::: widget fsm
states: Home; Animals; Cats; Dogs; Quiz
start: Home
transitions: Home,Animals,Animals; Home,Quiz,Quiz; Animals,Cats,Cats; Animals,Dogs,Dogs; Animals,Home,Home; Cats,Dogs,Dogs; Cats,Home,Home; Dogs,Home,Home; Quiz,Home,Home
caption: A tiny website. The filled circle is the page you are on. Press a button to click that link. If you press a link that is not on the current page — say Cats while you are on Home — there is no arrow to follow and the figure gets stuck, just as there is nothing to click. Press Reset and try to get from Home to Dogs, then back home.
:::

Notice that links go **one way**. The Cats page has a link to Dogs, but the Dogs page has no link back to Cats: to get there you go Home, then Animals, then Cats. On a real site you can also use the browser's **Back** button, which remembers the pages you came from.

Below is a slightly bigger website drawn as a map of pages and one-way links. The search counts the **fewest clicks** needed to reach each page from the home page.

::: widget graph
nodes: Home@3,4; Animals@1,3; Games@3,3; About@5,3; Cats@0,2; Dogs@2,2; Quiz@3,2; Lions@0,1; Scores@3,1
edges: Home>Animals; Home>Games; Home>About; Animals>Cats; Animals>Dogs; Animals>Home; Cats>Lions; Dogs>Home; Games>Quiz; Quiz>Scores; Lions>Home; About>Home; Scores>Home
algorithm: bfs
start: Home
caption: A website with nine pages. Each arrow is a link you can click. Step through the search from Home: d = 2 on a page means you need at least 2 clicks to reach it. Then start the search from Dogs. Which page is furthest away now?
:::

::: example Fewest clicks {#ex-clicks}
Using the bigger website, what is the fewest number of clicks to get from Home to Lions? And from Lions to Scores?

::: solution
**Home to Lions.** Spread out from Home: 1 click reaches Animals, Games and About; 2 clicks reach Cats, Dogs and Quiz; 3 clicks reach Lions and Scores. So Home → Animals → Cats → Lions, **3 clicks**.

**Lions to Scores.** Lions has only one link, to Home. From there it is Home → Games → Quiz → Scores. So Lions → Home → Games → Quiz → Scores, **4 clicks**. Because links go one way, the way from A to B can be longer than the way back from B to A.
:::
:::

Search engines use exactly this web of links to find pages, as we shall see in [[how-the-internet-works/search-engines]].

::: history
In **1989** **Tim Berners-Lee**, a British computer scientist working at CERN, a physics laboratory near Geneva, wrote a proposal for a way to share documents between scientists, with links from one document to another, on any computer connected to the internet. By the end of **1990** he had written the first web browser and the first web server, and the first website went live at CERN, at the address `info.cern.ch`. In **August 1991** he announced the World Wide Web to people outside CERN, and in **1993** CERN made the web software free for anyone to use. That decision helped the web to grow from a few hundred websites to the billions of pages there are today.
:::

## Try it yourself {#sec-try}

**A paper web.** Each person makes one "web page" on a sheet of paper: a title, a few sentences or a drawing about a favourite animal, and one to three **links** written as boxes, such as "→ Lions (Asha's page)". Stick the pages round the room. Now pick a start page and travel by "clicking" (walking to the linked page). What is the fewest number of clicks from your page to someone else's? Can you get stuck on a page with no links out?

**Browser and server.** One person is the **web server**. They have a folder with a few pages, each labelled with its path (`/animals/cats`, `/animals/dogs`, `/games/quiz`). Another person is the **browser**. The browser writes a request on a slip — "Please send `/animals/cats`" — and passes it along a line of "routers". The server finds the page, and sends it back cut into pieces, numbered, along the line. The browser puts it together and "shows" it by reading it aloud. What happens if the browser asks for a path that is not in the folder? (On the real web, the server sends back an error page; you may have seen "404 Not Found".)

**Look closely, with a grown-up.** Open a page you use often, such as your school's website. Find the protocol, the domain name and the path in its address. Click a link and see which parts change.

## Where this leads {#sec-leads}

The web is far too big to explore by clicking. In [[how-the-internet-works/search-engines]] we see how search engines visit billions of pages and help you find the right one; [[how-the-internet-works/judging-websites]] is about deciding which pages to trust. When you are older, [[web-pages]] shows how to write web pages yourself, and [[networks-and-security/protocols-and-layers]] explains the HTTP and HTTPS rules that browsers and servers follow.

::: summary
- The **internet** is the network of networks that carries packets. The **web** is one service that uses it: **web pages** joined by **links**, looked at in a **browser**.
- Email, video calls, games and app updates use the internet but are not the web.
- A **web server** stores pages and sends them to browsers that **request** them; the browser is the **client**.
- To show a page, the browser looks up the domain name, sends a request, receives the page in packets, and asks again for each picture.
- A web address (URL) has a **protocol** (`https://`), a **domain name** (which server) and a **path** (which page).
- `https` and the padlock mean the **connection is private**, not that the page is true.
- Links go one way and join pages all over the world into a **web**.
:::

## Exercises

::: exercise Match the words {level=1}
Match each word to its meaning: browser, web server, link, website.
(a) A computer that stores pages and sends them when asked. (b) Something on a page that takes you to another page. (c) The app you use to look at pages. (d) A group of pages that belong together.

::: solution
Browser — (c). Web server — (a). Link — (b). Website — (d).
:::
:::

::: exercise Internet, web, or both? {level=1}
Sort these: sending an email in an email app; reading a museum's website; playing an online game in a games app; watching a video on a page in a browser.

::: solution
Every one of them uses the **internet**. Only **reading a museum's website** and **watching a video on a page in a browser** use the **web** as well. The email app and the games app send packets across the internet without using web pages.
:::
:::

::: exercise Parts of an address {level=1}
In `https://school.example.org/clubs/chess.html`, which part is the domain name, and which is the path?

::: solution
Domain name: `school.example.org`. Path: `/clubs/chess.html`. (The protocol is `https`.)
:::
:::

::: exercise Counting requests {level=2 check="6"}
A page has 5 pictures on it. How many requests does the browser send to show the page and all of its pictures? (Enter the number of requests.)

::: solution
One request for the page and one for each picture: 1 + 5 = **6**.
:::
:::

::: exercise Put the steps in order {level=2}
Put these in the right order: (A) the browser shows the page; (B) DNS turns the domain name into an IP address; (C) you click a link; (D) the server sends the page back in packets; (E) the browser sends a request to the server.

::: solution
**C, B, E, D, A**: you click, the name is looked up, the request is sent, the page comes back in packets, and the browser shows it.
:::
:::

::: exercise A secure page? {level=2}
Jo says: "This page has a padlock and starts with `https`, so everything on it must be true." Is Jo right? What does the padlock really tell you?

::: solution
Jo is **not** right. The padlock means the connection between the browser and the server is scrambled, so nobody on the way can read or change what is sent. It says nothing about whether the person who wrote the page is honest or correct. To decide that, you need the checks in [[how-the-internet-works/judging-websites]].
:::
:::

::: exercise Clicks from Dogs {level=3 check="4"}
In the bigger website figure, what is the fewest number of clicks from Dogs to Lions? Give the route. (Enter the number of clicks.)

::: solution
Dogs has only one link, to Home. From Home: Animals (1 click), then Cats, then Lions. So Dogs → Home → Animals → Cats → Lions: **4** clicks. Spreading out from Dogs in the figure gives the same answer.
:::
:::

::: exercise Improve the website {level=3}
In the bigger website, it takes 4 clicks to get from Lions to Scores. Add **one** link to make it 2 clicks, and explain why it works. Is there more than one way?

::: solution
For 2 clicks we need Lions → (some page) → Scores. The only page that links to Scores is Quiz, so add a link **Lions → Quiz**. Then Lions → Quiz → Scores is 2 clicks.

There are other answers. A link **Lions → Scores** makes it just 1 click, which is even better than asked. But not every new link helps enough: **Home → Quiz** only brings it down to 3 clicks (Lions → Home → Quiz → Scores), because Lions still has to go through Home first.
:::
:::
