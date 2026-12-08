Every time you search for something, sign in to a school system, vote in a poll or choose the size of a T-shirt in an online shop, you are filling in a **form**. Forms are the part of the web that goes the other way: instead of a server sending pages to you, *you* send information to a server. A page with a form is not a poster any more; it is the start of a conversation.

In this chapter we build forms in HTML: text boxes, buttons, tick boxes, choices of one option from several, and drop-down menus. We learn why every box needs a **label**, how the browser can check what has been typed before it is sent, and — most importantly — where the information goes when you press the button, and who can see it. That last question matters as much as the code. A form is a request for someone's information, so making one is a responsibility.

::: warning Practice forms and real information
The forms in this course are for practice. Never build a form that asks visitors for real personal information — full names, addresses, phone numbers, dates of birth, photos, passwords — and never type your own real details into a practice form, or into any form you do not trust. Use made-up data such as "Sam" and `sam@example.com` (the domain `example.com` is reserved for examples, so no real person receives mail there). If a real project ever needs to collect information, plan it with a teacher.
:::

## A first form {#sec-first-form}

::: definition Form and form controls {#def-form}
A **form** is a `<form>` element containing **form controls**: elements the visitor can type in, tick, choose from or press. The commonest control is `<input>`, a void element whose `type` attribute decides what kind of control it is. Each control that sends data has a `name` attribute, and when the form is sent, the browser sends each control's name together with its value, as a **name–value pair** such as `nickname=Sam`. A `<button>` inside the form sends (**submits**) it.
:::

::: example A search box {#ex-search}
Here is the smallest useful form: a box and a button. What does each part do?

```html
<form action="search.html" method="get">
  <label for="q">Search the club website</label>
  <input type="search" id="q" name="q">
  <button type="submit">Search</button>
</form>
```

::: solution
- `<form action="search.html" method="get">` starts the form. `action` is the URL the data is sent to when the form is submitted; `method` says how to send it (more below).
- `<label for="q">` is the text that tells the visitor what the box is for. Its `for` attribute matches the `id` of the input, which joins the label to the box.
- `<input type="search" id="q" name="q">` is a one-line text box (`search` is a text box that browsers may give a small "clear" cross). Its `id` is for the label, its `name` is for the data.
- `<button type="submit">` sends the form. Pressing Enter in the text box does the same.

If the visitor types *robots* and presses Search, the browser goes to `search.html?q=robots`: the page named in `action`, followed by a `?` and the name–value pair. A real search page would have a program on the server that reads `q=robots` and builds a page of results.
:::
:::

Notice the two different attributes, `id` and `name`, which beginners often mix up. The `id` identifies the element within the page — for labels, for CSS (`#q`) and for JavaScript. The `name` is the label the data carries when it leaves the page. They are often given the same value, as here, but they do different jobs, and a control with no `name` is not sent at all.

## Labels {#sec-labels}

::: theorem Every control needs a label {#thm-label}
Give every form control a visible `<label>` joined to it, either with `for` matching the control's `id`, or by putting the control inside the label: `<label>Nickname <input type="text" name="nickname"></label>`.
:::

::: proof
A joined label does three jobs that loose text next to a box cannot. (1) Screen readers announce the label when the visitor moves into the box — "Nickname, edit text" — so a blind visitor knows what to type; loose text is not connected to the box, and the screen reader just says "edit text". (2) Clicking the label puts the cursor in the box, or ticks the tick box, which gives everyone, especially on a phone, a much bigger target to tap. (3) The label stays visible while you type, so you can check what the box was for.
:::

::: warning A placeholder is not a label
The `placeholder` attribute shows grey example text inside an empty box: `<input type="email" placeholder="sam@example.com">`. It looks like a neat way to save space, but it disappears as soon as you start typing, it is often too pale to read, and many screen readers do not treat it as a label. Use a placeholder only for an *example* of the answer, in addition to a proper label.
:::

## Kinds of control {#sec-controls}

| control | HTML | for |
|---|---|---|
| text box | `<input type="text">` | short text: a nickname, a town |
| email | `<input type="email">` | an email address (phones show a keyboard with @) |
| number | `<input type="number" min="1" max="10">` | whole numbers in a range (with up and down arrows) |
| password | `<input type="password">` | text shown as dots |
| tick box | `<input type="checkbox">` | yes / no; several in a group can all be ticked |
| option button | `<input type="radio">` | choose **exactly one** of a group |
| drop-down | `<select>` with `<option>`s | choose one from a list (saves space) |
| text area | `<textarea rows="4"></textarea>` | several lines of text |
| date | `<input type="date">` | a date, with a calendar to pick from |
| slider | `<input type="range" min="0" max="10">` | a rough amount |
| button | `<button type="submit">` | send the form |

Option buttons are usually called **radio buttons**, after the buttons of old car radios: pressing one pops the others out. The browser knows which buttons belong together because they share the same `name`. Picking one of them unpicks whichever was picked before. Notice also something you cannot do: once one of the group is picked, clicking it again does not unpick it, so there is no way back to "nothing chosen" (short of resetting the whole form). Step through this picture of the group's possible states.

::: widget fsm
states: None=nothing chosen; S=Small; M=Medium; L=Large
start: None
transitions: None,small,S; None,medium,M; None,large,L; S,small,S; S,medium,M; S,large,L; M,small,S; M,medium,M; M,large,L; L,small,S; L,medium,M; L,large,L
caption: A group of three radio buttons as a state machine: each circle is a possible state of the group and each arrow a click. Click the buttons in different orders. Whatever you do, the group is always in exactly one state — at most one size is chosen — and no arrow leads back to "nothing chosen". If "no preference" must be possible, it needs a radio button of its own. Tick boxes are different: each one has its own two states, ticked and not ticked, independent of the others.
:::

::: example A club sign-up form {#ex-signup}
Write a form for joining a (fictional) school club that asks for a nickname, an age from 11 to 14, a T-shirt size from three, which club (from a list) and whether the person wants the newsletter.

::: solution
```html
<form action="thanks.html" method="get">
  <p>
    <label for="nickname">Nickname</label>
    <input type="text" id="nickname" name="nickname" required maxlength="20">
  </p>
  <p>
    <label for="age">Age</label>
    <input type="number" id="age" name="age" min="11" max="14">
  </p>
  <fieldset>
    <legend>T-shirt size</legend>
    <input type="radio" id="size-s" name="size" value="S">
    <label for="size-s">Small</label>
    <input type="radio" id="size-m" name="size" value="M">
    <label for="size-m">Medium</label>
    <input type="radio" id="size-l" name="size" value="L">
    <label for="size-l">Large</label>
  </fieldset>
  <p>
    <label for="club">Club</label>
    <select id="club" name="club">
      <option value="chess">Chess</option>
      <option value="coding" selected>Coding</option>
      <option value="drama">Drama</option>
    </select>
  </p>
  <p>
    <input type="checkbox" id="news" name="news" value="yes">
    <label for="news">Send me the club newsletter</label>
  </p>
  <button type="submit">Join</button>
</form>
```

Points to notice:

- The three radio buttons share `name="size"`, so only one can be picked; each has its own `id` for its label, and a `value` that is sent if it is picked. A `<fieldset>` groups them with a `<legend>`, the label of the whole group — a screen reader says "T-shirt size, group" before reading "Small, radio button".
- Each `<option>` has a `value` to send and text to show; `selected` makes Coding the starting choice.
- The checkbox sends `news=yes` only if it is ticked; if it is not ticked, nothing about it is sent.
- Each control is in its own `<p>` simply to put it on its own line; CSS could lay the form out more neatly (for example, with a flexbox row for each label and box).

If the visitor types *Sam & Max*, enters 12, picks Large and ticks the newsletter, the browser sends these pairs:

```text
nickname=Sam & Max
age=12
size=L
club=coding
news=yes
```
:::
:::

::: quiz
A form has two radio buttons, "Yes" and "No", but a visitor can pick both at once. What is the most likely mistake?
- [ ] They have the same `name`
- [x] They have different `name`s
- [ ] They have different `id`s
- [ ] They are missing a `<fieldset>`
::: solution
The browser groups radio buttons by `name`: buttons with the same name form one group in which only one can be picked. With different names, each button is a group on its own. Different `id`s are correct and needed, one for each label.
:::
:::

## Checking the input {#sec-validation}

People make mistakes when they type: a letter in an age box, a missing @ in an email address, an empty box that should not be. HTML5 lets the browser check many such things *before* the form is sent. This is called **validation**.

::: definition Validation attributes {#def-validation}
- `required` — the box must not be empty (a radio group must have one picked).
- `min` and `max` — the smallest and largest number (or date) allowed. A number box also allows only whole numbers, unless `step` says otherwise (`step="0.5"`).
- `maxlength` and `minlength` — the longest and shortest text allowed.
- `type="email"` — the text must have the shape of an email address.

When the visitor submits, the browser checks every control. If any check fails, it does not send the form; it shows a message next to the first problem, such as *Value must be less than or equal to 14.*, and puts the cursor there.
:::

::: example What does the browser accept? {#ex-validate}
A form has `<input type="number" name="n" min="1" max="10">` and `<input type="email" name="e" required>`. Which of these values does the browser accept?

(a) for the number: 0, 1, 5.5, 10, 11, nothing at all;
(b) for the email: nothing at all, `sam`, `sam@example`, `sam@example.com`, `sam @example.com`.

::: solution
(a) 1 and 10 are accepted — the limits themselves are allowed. 0 and 11 are outside the range. 5.5 is refused because a number box allows only whole steps of 1 unless `step` says otherwise. An *empty* box is accepted: the number box does not have `required`, so leaving it blank is allowed.

(b) An empty box is refused (`required`), and so are `sam` (no @) and `sam @example.com` (a space). Both `sam@example` and `sam@example.com` are accepted. The first is surprising, but the browser only checks that the text has the *shape* of an address — something, an @, something — not that the address exists. (These answers were checked by calling the browser's own `checkValidity()` method on each value.)
:::
:::

That last point leads to the most important rule about validation.

::: theorem The server must check again {#thm-server-check}
Checks made in the browser help honest visitors fix mistakes, but they cannot be relied on. A website must check all data again on the server, before using it.
:::

::: proof
The browser's checks run on the *visitor's* computer, which the website's owner does not control. Anyone can open the developer tools and delete the `required` or `max` attribute from their copy of the page, use an old browser that does not check, or send data to the `action` URL with a program that is not a browser at all. So data arriving at the server may break any rule the form set. Only checks made on the server, which the owner does control, can be trusted. This is why networked systems treat all input as untrusted — the same idea that protects databases against injected commands, see [[networks-and-security/defences]].
:::

## Where the information goes {#sec-where}

When the form is submitted, the browser turns its name–value pairs into one piece of text and sends it to the URL in `action`. The `method` says how.

::: definition GET and POST {#def-get-post}
With `method="get"`, the data is added to the end of the URL after a `?`, as `name=value` pairs joined by `&`:

```text
thanks.html?nickname=Sam+%26+Max&age=12&size=L&club=coding&news=yes
```

Spaces become `+`, and characters that have a special meaning in URLs are written as `%` and a hexadecimal code — `&` inside a value becomes `%26`, so that it is not mistaken for the `&` between pairs. GET suits searches and filters: the URL can be bookmarked and shared.

With `method="post"`, the same text is sent **inside the request**, not in the URL. POST suits anything that changes something on the server (joining a club, posting a message) and anything private: data in a URL stays in the browser's history and in records kept by servers.
:::

::: widget packets
message: nickname=Sam+%26+Max&age=12&size=L&club=coding&news=yes
size: 6
seed: 2
caption: The sign-up form's data on its way to the server, in packets. Run it and watch the pieces cross the network by different routes and get put back in order. Every router on the way passes the packets along; with HTTPS their contents are encrypted, so the routers cannot read them, but the website that receives them can read everything.
:::

::: quiz
Which form should use `method="post"` rather than `method="get"`?
- [ ] A search box for a library catalogue
- [ ] A drop-down that sorts a list of products by price
- [x] A form for posting a comment on a class blog
- [ ] A form that chooses which month of a calendar to show
::: solution
Posting a comment changes something on the server (a new comment is stored), so it should use POST. The other three only *ask for* a page — search results, a sorted list, a month — and GET suits them: the resulting URL can be bookmarked or shared, and loading it again does no harm.
:::
:::

The server at the other end runs a program — written in Python, PHP, JavaScript or another language — that reads the pairs, checks them again ([[#thm-server-check]]), and does something with them: stores them in a database, sends an email, or builds a page of search results. Writing such programs is beyond this course; [[databases-and-sql/why-databases]] shows where the data is often stored. A form opened straight from your disk, with no server, goes nowhere useful: the browser just loads the `action` page with the data in its URL. In [[web-pages/events-and-interaction]] we will use JavaScript to read a form's values *in the page* instead, which needs no server at all — that is how a quiz page can mark your answers.

::: example A privacy check {#ex-privacy}
A student designs a form for a class "favourite books" survey with the boxes: full name, home address, date of birth, email, favourite book, and why you like it. Which boxes should she keep?

::: solution
Ask of every box: *what will this be used for?* The survey needs the favourite book and the reason. It does not need a home address or a date of birth for anything, so those should go; collecting information you do not need only creates a risk that it leaks. A full name and email are not needed for an anonymous survey either — if she wants to avoid double votes, a class code or a first name is enough. The improved form has three boxes: first name (optional), favourite book (required), and why (optional). This principle — collect only the data you need, for a purpose you can explain — is called **data minimisation**, and it is part of data-protection law in the UK, the EU, China and many other places (see [[computing-and-society/data-and-privacy]]).
:::
:::

Before you type into any real form, look for three things: the padlock and `https://` in the address bar (so the data is encrypted on its way), a site you know and trust (check the address carefully — scam sites copy the look of real ones, see [[digital-citizenship/spotting-scams]]), and a reason for each piece of information it asks for. If in doubt, ask a trusted adult.

::: history Forms on the web
The first web pages could only be read. Forms appeared in 1993 in experimental browsers such as Mosaic, and became part of the standard in HTML 2.0 in 1995 — the moment the web became a place where you could *do* things: search, order, register, post. For almost twenty years every check on a form's input had to be written in JavaScript, and many forms were difficult to use with screen readers. HTML5, finished in 2014, added the controls for email addresses, numbers, dates and sliders, and the `required`, `min` and `max` checks, so that browsers could do the most common jobs themselves — and do them in a way that works the same for everyone, including people using assistive technology.
:::

## Where this leads

The next two chapters bring the page to life with JavaScript. In [[web-pages/javascript-basics]] we learn the language; in [[web-pages/events-and-interaction]] we read what a visitor types into a form and respond at once, without sending anything to a server — a quiz that marks itself, a calculator, a password-strength meter. The journey of form data across the network is covered in [[networks-and-security/protocols-and-layers]], and the requests and responses of HTTP in detail in [[networks-advanced/the-web-and-http]].

::: summary
- A `<form>` contains **controls**; each control's `name` and value are sent as a **name–value pair** when a `<button type="submit">` is pressed.
- `id` joins a control to its label (and to CSS and JavaScript); `name` labels its data.
- **Every control needs a joined `<label>`** (`for` = `id`). A placeholder is not a label.
- Controls: `text`, `email`, `number`, `password`, `checkbox`, `radio` (same `name` = one group, exactly one picked), `<select>`, `<textarea>`, `date`, `range`. Group radio buttons in a `<fieldset>` with a `<legend>`.
- `required`, `min`, `max`, `maxlength` and `type="email"` let the browser check input — only its shape — before sending. **The server must always check again.**
- `action` is where the data goes; `method="get"` puts it in the URL, `method="post"` inside the request.
- Collect only the information you need, use HTTPS, and never collect or type real personal information in practice forms.
:::

## Exercises

::: exercise Choose the control {level=1}
Which control would you use for each? (a) the number of tickets, from 1 to 6; (b) "I agree to the club rules"; (c) choosing one of four answers to a quiz question; (d) choosing a country from a list of nearly 200; (e) a message of a few sentences; (f) the date of a match.

::: solution
(a) `<input type="number" min="1" max="6">`. (b) A checkbox. (c) Four radio buttons with the same `name`, in a `fieldset` whose `legend` is the question. (d) A `<select>` drop-down (200 radio buttons would fill the page). (e) A `<textarea>`. (f) `<input type="date">`.
:::
:::

::: exercise Add the labels {level=1}
Rewrite this so that every box has a properly joined label.

```html
<form>
  Favourite colour: <input type="text" name="colour">
  <input type="checkbox" name="subscribe"> Email me updates
</form>
```

::: solution
```html
<form>
  <p>
    <label for="colour">Favourite colour</label>
    <input type="text" id="colour" name="colour">
  </p>
  <p>
    <input type="checkbox" id="subscribe" name="subscribe" value="yes">
    <label for="subscribe">Email me updates</label>
  </p>
</form>
```

Each label's `for` matches an `id`. Now clicking "Email me updates" ticks the box, and a screen reader reads each label with its control. (Wrapping each control inside its `<label>` would also be correct.)
:::
:::

::: exercise How many are accepted? {level=1 check="3"}
A box is `<input type="number" min="1" max="10">`. How many of these values does the browser accept when the form is submitted: 0, 1, 5.5, 10, 11, 7? (Enter the number of values.)

::: solution
3: the values 1, 10 and 7. 0 and 11 are outside the range, and 5.5 is not a whole number, which a number box refuses unless `step` allows it.
:::
:::

::: exercise Predict the URL {level=2}
This form is submitted after the visitor types *red fox* in the box, picks the second option and leaves the box unticked. What URL does the browser go to?

```html
<form action="animals.html" method="get">
  <input type="text" name="q" value="">
  <select name="sort">
    <option value="az">A to Z</option>
    <option value="new">Newest</option>
  </select>
  <input type="checkbox" name="photos" value="yes">
  <button>Go</button>
</form>
```

::: solution
`animals.html?q=red+fox&sort=new`

The text box sends `q=red fox`, with the space written `+`; the select sends the `value` of the chosen option, `new` (not its text "Newest"); and an unticked checkbox sends nothing. A `<button>` inside a form submits it by default. (A real form would also need labels for all three controls!)
:::
:::

::: exercise The muddled radio buttons {level=2}
Find and fix the problems in this question of a quiz form. Visitors can pick several answers, and clicking the words does nothing.

```html
<p>What does CSS stand for?</p>
<input type="radio" name="a1" value="cascading"> Cascading Style Sheets
<input type="radio" name="a2" value="computer"> Computer Style Sheets
<input type="radio" name="a3" value="creative"> Creative Style Sheets
```

::: solution
The three buttons have different names, so each is a group of its own and all can be picked; give them the same name. The words are loose text, not labels, so clicking them does nothing and screen readers cannot connect them; give each button an `id` and a label. And the question should be the `legend` of a `fieldset`:

```html
<fieldset>
  <legend>What does CSS stand for?</legend>
  <input type="radio" id="q1-a" name="q1" value="cascading">
  <label for="q1-a">Cascading Style Sheets</label>
  <input type="radio" id="q1-b" name="q1" value="computer">
  <label for="q1-b">Computer Style Sheets</label>
  <input type="radio" id="q1-c" name="q1" value="creative">
  <label for="q1-c">Creative Style Sheets</label>
</fieldset>
```
:::
:::

::: exercise Build a feedback form {level=2}
Write a form, sent with POST to `feedback.html`, for feedback on a school website, with: a required rating from 1 to 5 (your choice of control), a list of tick boxes for which pages the visitor used (Home, Clubs, News), an optional comment of up to 500 characters, and a send button. No names or emails.

::: solution
One possible answer:

```html
<form action="feedback.html" method="post">
  <fieldset>
    <legend>How useful was the website?</legend>
    <input type="radio" id="r1" name="rating" value="1" required>
    <label for="r1">1</label>
    <input type="radio" id="r2" name="rating" value="2">
    <label for="r2">2</label>
    <input type="radio" id="r3" name="rating" value="3">
    <label for="r3">3</label>
    <input type="radio" id="r4" name="rating" value="4">
    <label for="r4">4</label>
    <input type="radio" id="r5" name="rating" value="5">
    <label for="r5">5</label>
  </fieldset>
  <fieldset>
    <legend>Which pages did you use?</legend>
    <input type="checkbox" id="p-home" name="pages" value="home">
    <label for="p-home">Home</label>
    <input type="checkbox" id="p-clubs" name="pages" value="clubs">
    <label for="p-clubs">Clubs</label>
    <input type="checkbox" id="p-news" name="pages" value="news">
    <label for="p-news">News</label>
  </fieldset>
  <p>
    <label for="comment">Any comments? (optional)</label>
    <textarea id="comment" name="comment" rows="4" maxlength="500"></textarea>
  </p>
  <button type="submit">Send feedback</button>
</form>
```

`required` on one radio button makes the whole group required. Tick boxes in a group can share a name: if two are ticked, two pairs are sent, `pages=home&pages=news`. POST suits feedback, since it is sending something to be stored rather than asking for a page.
:::
:::

::: exercise Hacking your own form {level=3}
A page sells raffle tickets with `<input type="number" name="tickets" min="1" max="5">`. Explain step by step how a visitor could send `tickets=500` without breaking any law or using any special software (only on a copy of the page on their own screen), and what the website's server should do about it. Why does this not make the `max` attribute useless?

::: solution
The visitor opens the developer tools, finds the input in the Elements panel, and deletes `max="5"` (or changes it to 1000) — this edits only their own copy of the page, in their own browser. Now the browser's check allows 500, and submitting sends `tickets=500`. (They could equally send the request with a different program.) So the server must check again ([[#thm-server-check]]): its program should refuse any value that is not a whole number from 1 to 5 and send back a helpful error page.

`max` is still useful: it tells honest visitors the limit at once, before anything is sent, and gives them a clear message in their own language. Browser checks are for helpfulness; server checks are for safety. A good site has both.
:::
:::

::: exercise What is really needed? {level=3}
A (fictional) school wants an online form for booking a parents' evening appointment. Its first draft asks for: parent's full name, child's full name, child's class, the parent's phone number, home address, date of birth of the child, the subject teacher, and a preferred time. For each item, decide whether to keep it, and explain. Then say which `method` the form should use and why, and what the page's address must start with.

::: solution
- Parent's name, child's name and class: **keep** — the teacher must know who is coming and about which child.
- Subject teacher and preferred time: **keep** — they are the booking itself.
- Phone number: **perhaps keep, as optional** — useful if the appointment has to change, but an email address or the school's existing contact system might already provide it.
- Home address and child's date of birth: **remove** — the school already holds them, and a booking does not need them. Collecting them again only adds risk.

The form should use `method="post"`, because it creates a booking (it changes something on the server) and contains personal data that should not appear in URLs, browser history or server records of addresses. The page must be served over HTTPS (its address starts `https://`) so the data is encrypted on its way to the school's server. And the school's server must check every value again before storing it.
:::
:::
