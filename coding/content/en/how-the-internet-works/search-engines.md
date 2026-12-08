Imagine a library with billions of books, all jumbled together on the shelves, with no labels and no catalogue — and new books arriving every second. You want to know how long a blue whale is. Where would you even start?

That is what the web would be like without **search engines**. You type a few words, and in less than a second you get a list of pages about exactly that, out of billions. The search engine cannot possibly be reading all those pages while you wait. The secret is that it has done almost all the work **before** you asked. In this chapter we find out how: a search engine **crawls** the web to find pages, builds an **index** of the words in them, and **ranks** the pages to decide which to show first. Then we turn to you: how to choose good search words, and how to read the results.

You need: some sticky notes, a pencil, paper, and a few short books with an index at the back.

## Three jobs {#sec-jobs}

::: definition Search engine {#def-search-engine}
A **search engine** is a website (or app) that helps you find web pages. You type some **search words**, and it shows a list of pages that match, called the **results**, with the most useful ones first.
:::

Every search engine does three jobs. The first two happen all the time, in the background, on thousands of computers; only the last happens when you press Search.

1. **Crawl:** visit as many web pages as possible, following links from page to page.
2. **Index:** write down which words appear on which pages, in a huge list.
3. **Rank:** when someone searches, find the pages in the list that match, and put the best ones first.

## Crawling: following the links {#sec-crawl}

How does a search engine find out which pages exist? Nobody gives it a list. It finds them the same way you might explore a website: by following links.

::: definition Crawler {#def-crawler}
A **crawler** (also called a **spider**) is a program that visits web pages automatically. It reads each page, keeps a copy of it, and adds every link on the page to its list of pages still to visit.
:::

::: algorithm Crawling the web {#alg-crawl}
1. Start with a list of a few well-known pages to visit.
2. Take the next page from the front of the list and visit it.
3. Keep a copy of the page, for the index.
4. Add every link on the page to the **back** of the list, unless that page has been visited or is already waiting.
5. Go back to step 2, and keep going for ever — the web keeps changing, so pages are visited again from time to time.
:::

This is the **spreading out** method from [[everyday-algorithms/shortest-way]]: the crawler visits the pages one click from the start, then the pages two clicks away, and so on.

::: widget graph
nodes: Zoo home@2,4; Lions@0,3; Penguins@2,3; Map@4,3; Tigers@0,2; Penguin facts@2,2; Class blog@4,1.5
edges: Zoo home>Lions; Zoo home>Penguins; Zoo home>Map; Lions>Tigers; Tigers>Lions; Penguins>Penguin facts; Class blog>Penguin facts; Penguin facts>Zoo home; Map>Zoo home
algorithm: bfs
start: Zoo home
caption: A crawler starting at a zoo's home page. Each arrow is a link. Step through: the queue is the crawler's list of pages to visit. Which pages does it find, and in what order? Look at the Class blog — does the crawler ever reach it? Then start the crawl at the Class blog instead.
:::

::: example Following a crawler {#ex-crawl}
The crawler in the figure starts at the Zoo home page. In what order does it visit pages? Which page does it never find, and why?

::: solution
| step | visit | links found | list of pages still to visit |
|---|---|---|---|
| 1 | Zoo home | Lions, Penguins, Map | Lions, Penguins, Map |
| 2 | Lions | Tigers | Penguins, Map, Tigers |
| 3 | Penguins | Penguin facts | Map, Tigers, Penguin facts |
| 4 | Map | Zoo home (already visited) | Tigers, Penguin facts |
| 5 | Tigers | Lions (already visited) | Penguin facts |
| 6 | Penguin facts | Zoo home (already visited) | (empty) |

The crawler visits 6 pages and stops. It never finds the **Class blog**. The blog links **to** Penguin facts, but no page links **to the blog**, and a crawler can only follow links forwards. A page that nothing links to is invisible to a crawler, unless its owner tells the search engine about it.
:::
:::

## Indexing: a list of words {#sec-index}

Look at the back of a non-fiction book. There is probably an **index**: a list of words in alphabetical order, each with the page numbers where it appears. To find "volcano", you do not read the whole book — you look up "volcano" in the index and go straight to pages 12 and 47.

::: definition Index {#def-index}
A search engine's **index** is a giant list of words. Next to each word is the list of web pages that contain it.
:::

Building the index is slow — it means reading every page the crawler found — but it is done in advance. Then, when you search, the engine only needs to **look up** your words, which is very fast.

::: example Building a tiny index {#ex-index}
A crawler has found four very short pages:

| page | words on the page |
|---|---|
| 1 | my dog likes long walks |
| 2 | the best food for a puppy and a dog |
| 3 | cat food and fish food |
| 4 | how to train a puppy to walk |

Make the index for the words *cat*, *dog*, *fish*, *food*, *puppy*, *train*, *walk* and *walks*.

::: solution
Go through the pages one at a time, and for each word write the page number next to it (only once, even if the word appears twice on a page, like *food* on page 3):

| word | pages |
|---|---|
| cat | 3 |
| dog | 1, 2 |
| fish | 3 |
| food | 2, 3 |
| puppy | 2, 4 |
| train | 4 |
| walk | 4 |
| walks | 1 |

A real index has the same shape, only it lists billions of pages and every word in every language — and some extra notes, such as where on the page each word appears.
:::
:::

::: algorithm Answering a search {#alg-search}
1. Look up each search word in the index, to get its list of pages.
2. Keep only the pages that are in **every** list: those pages contain all the search words.
3. Rank the pages that are left (see the next section), and show them best first.
:::

::: example Searching the tiny index {#ex-search}
Using the index from [[#ex-index]], which pages match the search *dog food*? Which match *walk*?

::: solution
*dog* → pages 1, 2. *food* → pages 2, 3. The only page in **both** lists is **page 2** ("the best food for a puppy and a dog"). Page 1 is about a dog but not food; page 3 is about food but not dogs.

*walk* → only **page 4**. Page 1 says *walks*, which our simple index treats as a different word, so it does not match. Real search engines are cleverer: they know that *walk*, *walks* and *walking* belong together, and even fix many spelling mistakes.
:::
:::

The figure shows the same idea as two circles: pages with the word *dog* in one, pages with *food* in the other. Searching for both words means looking only where the circles overlap.

::: widget venn
sets: 2
labels: dog; food
expr: dog & food
caption: The shaded part is the pages that contain both dog and food — the answer to the search dog food. Type dog | food to see the pages that contain either word. Which gives you more pages? Which gives you more useful ones?
:::

## Ranking: which page first? {#sec-rank}

For most searches, thousands or millions of pages match. Nobody reads past the first few results, so the order matters enormously. Search engines keep their exact methods secret, and they use hundreds of clues, but two of the oldest clues are easy to understand.

- **Where and how often the words appear.** A page with *volcano* in its title, mentioned several times, is probably more about volcanoes than one that mentions it once at the bottom.
- **How many other pages link to it.** When people make a page, they link to pages they find useful. So a link is a bit like a **vote**. A page that many other pages link to is probably useful. This was the big idea behind the search engine that started in 1998 (see the history note below).

::: example A ranking rule {#ex-rank}
A tiny search engine gives each matching page **1 point for every time** the search word appears and **3 points for every other page that links to it**. Three pages match *volcano*:

| page | times *volcano* appears | pages linking to it |
|---|---|---|
| A | 1 | 5 |
| B | 8 | 0 |
| C | 3 | 2 |

In what order are they shown?

::: solution
| page | points for the word | points for links | total |
|---|---|---|---|
| A | 1 | 3 × 5 = 15 | **16** |
| B | 8 | 3 × 0 = 0 | **8** |
| C | 3 | 3 × 2 = 6 | **9** |

The order is **A (16), C (9), B (8)**. Page B says *volcano* the most, but nobody links to it, so it comes last. Page A is linked from five other pages, which suggests that people find it useful.
:::
:::

::: quiz
When you press Search, what does the search engine look through to find matching pages?
- [ ] Every page on the web, read again from the start.
- [x] Its index, which it built earlier from the pages its crawler visited.
- [ ] Only the pages you have visited before.
- [ ] A list of pages typed in by hand by people working at the search engine.
::: solution
Reading every page on the web would take far too long. The engine looks your words up in its index, which was made in advance from the pages its crawler visited. That also means a brand-new page, or one that nothing links to, may not show up yet.
:::
:::

## Searching well {#sec-searching}

The search engine can only work with the words you give it. A few habits make a big difference.

**Use the important words.** For "I want to find out how long a blue whale is", the words that matter are *blue whale length*. Short words such as *I*, *to* and *a* appear on almost every page, so they help very little. Many search engines also understand a whole question, such as *how long is a blue whale*, so that is fine too — but leave out the extra chat.

**Be specific.** *Whale* gives millions of pages about every kind of whale. *Blue whale length* goes straight to the point. If a word has two meanings, add a word to show which one you mean: *bat* could be an animal or something to hit a ball with, but *bat animal night* is clear.

**Check your spelling.** Search engines fix many mistakes, but not all. If the results look strange, check what you typed.

**Try again with different words.** If the first search does not work, change the words rather than scrolling for ever. Try a word that means the same thing (*car* or *vehicle*), or a more exact word.

**Use quotation marks for an exact phrase.** In many search engines, putting words in quotation marks, such as *"the owl and the pussycat"*, finds pages with exactly those words in that order.

### Reading the results

Each result usually shows a **title** (which is a link), the page's **web address**, and a **snippet**: a few lines from the page with your search words in them. Read all three before you click. The web address tells you whose website it is; you learned to read it in [[how-the-internet-works/the-world-wide-web]].

Some results are **adverts**: a company has **paid** for its page to appear at the top when people search for certain words. Search engines must label them with a word such as **Ad** or **Sponsored**, but the label is often small. An advert is not chosen because it is the best answer; it is there because someone paid.

As of 2026, some search engines also show a **summary written by AI** at the top of the results. It can be handy, but it can also be wrong, because it is made by a program that puts together pieces from different pages. Treat it as a starting point and check the pages it comes from.

::: warning The first result is not automatically the best, or the truest
The ranking is a computer's guess about which pages are **useful** for your words. It is not a judge of **truth**. A page can be near the top because lots of pages link to it, because it uses your words often, or because someone paid for an advert — and still be wrong, out of date or one-sided. Look at a few results, notice which are adverts, and check important facts in more than one place. The next-but-one chapter, [[how-the-internet-works/judging-websites]], shows you how.
:::

::: example Better search words {#ex-words}
Lily wants to know what food hedgehogs eat, for a school project. She types *hedgehog*. What might go wrong, and what would be better?

::: solution
*Hedgehog* alone matches pages about hedgehogs of every kind: pictures, stories, toys and games with hedgehog characters, places named after them. The few pages about food may be far down the list.

Better search words are *hedgehog food* or *what do hedgehogs eat*. Better still, if Lily lives in Britain, *wild hedgehog food UK*, because pet hedgehogs and wild hedgehogs in other countries may eat different things. Each extra important word narrows the results towards what she actually wants.
:::
:::

::: application Searching safely
Search engines show whatever matches your words, and once in a while something may appear that is upsetting or not meant for children. That is not your fault. If it happens, **close the page or turn the screen off and tell a trusted adult**. Many families and schools switch on a "safe search" setting, which hides many unsuitable results; ask a grown-up to check it.
:::

::: history
The first search engines for the web appeared in the early 1990s, soon after the web itself, and the biggest ones soon had index lists of millions of pages. But they ranked pages mainly by how often the search words appeared, and people learned to fool them by repeating words many times. In **1998** two students at Stanford University in California, **Sergey Brin** and **Larry Page**, described a search engine that also counted **links**: a page ranks higher when many pages link to it, and higher still when those pages are themselves important. They called the idea **PageRank**, and the search engine they built was Google. Today every big search engine uses links as one of its many clues.
:::

## Try it yourself {#sec-try}

**Be the search engine.** Each person writes a "web page" of one sentence on a sticky note and numbers it. Together, build an **index** on a big sheet: each word down the side, with the numbers of the notes it appears on. (Leave out tiny words like *the* and *a*.) Now take turns to "search": someone says two words, and everyone else looks them up in the index to find the notes that contain both. Who is faster — someone reading every note, or someone using the index?

**Links as votes.** Draw arrows from each note to the notes you think are most interesting. Count the arrows pointing at each note. Which note would be ranked first?

**A book index.** Choose a non-fiction book with an index. Pick three words, look them up, and check that each page listed really mentions the word. Is any word missing from the index that you think should be there?

**Search together.** With a grown-up, search for something you want to know. Before clicking, read each result: Is it an advert? Whose website is it? Does the snippet answer your question?

## Where this leads {#sec-leads}

Now that you can find pages, you need to decide which ones to believe: that is [[how-the-internet-works/judging-websites]]. Indexes are also used inside databases, where they make it fast to find one record among millions; you meet databases in [[working-with-data]] and [[databases-and-sql]]. The crawler's spreading-out method returns as breadth-first search in [[algorithms-2]].

::: summary
- A **search engine** finds pages that match your **search words** and shows the best ones first.
- It does three jobs: **crawl** (a crawler follows links to find pages), **index** (a list of which words are on which pages) and **rank** (order the matching pages).
- Crawling and indexing are done **in advance**. A search only **looks up** your words, which is why it is so fast.
- A page that **nothing links to** may never be found by a crawler.
- Ranking uses clues such as **where and how often** the words appear and **how many pages link** to a page.
- Search well: use the **important words**, be **specific**, check **spelling**, try **different words**.
- Read results carefully: look for **adverts** ("Ad", "Sponsored"), read the **address**, and remember that the top result is **not automatically true**.
:::

## Exercises

::: exercise Three jobs {level=1}
Put these search-engine jobs in order, and say in a few words what each one does: rank, crawl, index.

::: solution
**Crawl** — visit pages by following links. **Index** — make a list of which words are on which pages. **Rank** — when someone searches, put the matching pages in order, best first.
:::
:::

::: exercise Look it up {level=1}
Using the index in [[#ex-index]], which pages contain the word *food*? Which contain *puppy*?

::: solution
*food*: pages **2 and 3**. *puppy*: pages **2 and 4**.
:::
:::

::: exercise Choose the words {level=1}
Write good search words for: "I would like to know how many legs a spider has, please."

::: solution
For example *spider legs*, *how many legs does a spider have*, or *spider number of legs*. The important words are *spider* and *legs*; "I would like to know" and "please" do not help the search engine.
:::
:::

::: exercise Two words {level=2 check="4"}
Using the index in [[#ex-index]], which page matches the search *puppy walk*? (Enter the page number.)

::: solution
*puppy* → 2, 4. *walk* → 4. The page in both lists is **page 4**, "how to train a puppy to walk".
:::
:::

::: exercise The lonely page {level=2}
Explain why the crawler in the figure never finds the Class blog. Suggest two ways the blog could get into the search engine's index.

::: solution
A crawler only finds pages by following links, and no page links **to** the Class blog (the blog only links out, to Penguin facts). Ways to fix it: get another page that the crawler visits to **link to the blog** — for example, the school's website, or the Penguin facts page; or have the owner **tell the search engine** about the page directly (search engines let website owners send in their addresses).
:::
:::

::: exercise Where does it come? {level=2 check="2"}
Using the ranking rule in [[#ex-rank]], a new page D also matches *volcano*. The word appears on it 2 times, and 4 other pages link to it. In which place is D shown, among A, B, C and D? (Enter the place: 1 for first, 2 for second, and so on.)

::: solution
D gets 2 + 3 × 4 = 14 points. The totals are A 16, D 14, C 9, B 8, so the order is A, D, C, B, and D comes **2nd**.
:::
:::

::: exercise Fooling the rule {level=3 check="100"}
Someone makes page E with the word *volcano* written 100 times, and nothing else useful. No pages link to it. How many points does it get with the rule in [[#ex-rank]]? What does this show, and how could the rule be made harder to fool? (Enter E's points.)

::: solution
E gets 100 + 3 × 0 = **100** points, far more than A's 16, so it would come first — even though it is useless. This shows that ranking only by how often a word appears is easy to cheat, which is exactly what happened to early search engines.

Ideas to make it harder to fool: only count each word a few times (say, at most 3) so repeating it does not help; count links from other pages much more; ignore pages that just repeat words; and give more weight to links from pages that are themselves well linked, as PageRank does. Real search engines do all of these and more.
:::
:::

::: exercise Bats {level=3}
Ravi searches for *bat* and gets pages about sports equipment, when he wanted to know about the animal. Explain why this happens, using what you know about indexes, and suggest two better searches.

::: solution
The index only records **which words** are on each page, not which **meaning** the writer had. Pages about sport and pages about animals both contain *bat*, so both match, and the sports pages may rank higher because many pages link to them.

Better searches add words that only fit the meaning he wants, so that only pages containing those words match too: for example *bat animal*, *bats that fly at night*, or *what do bats eat*.
:::
:::
