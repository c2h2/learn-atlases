You are logged in to your bank in one browser tab and reading a recipe in another. The recipe page comes from a server you have never heard of, and it brings with it scripts from an advertising network, a font from a third company and a video player from a fourth. All of that code runs on your computer, in the same program that holds your bank session, a few pixels away from your account balance. That this is not a catastrophe every single day is the achievement of the **browser security model**: a set of rules, enforced by the browser, about which code may see which data. That it is sometimes a catastrophe anyway is because the rules have edges, and because the applications built on the web keep making three old mistakes — letting data be interpreted as code on the server (**injection**), letting data be interpreted as code in the browser (**cross-site scripting**), and letting one site spend the authority a user has at another (**cross-site request forgery**).

This chapter studies the model and the three mistakes, with most of the space given to the defences: parameterised queries, contextual output encoding, content security policy, cookie attributes and anti-forgery tokens. For each flaw we ask the questions of [[security/security-principles]] — what is trusted, where does untrusted input enter, and which design removes the whole class and not one instance. The examples are toy programs written for this lesson that run on your own machine against an in-memory database or plain strings; nothing here should be tried on a site you do not own or are not authorised to test. HTTP itself — requests, responses, header fields, cookies and TLS — is in [[networks/application-layer]], and SQL in [[databases/sql]].

## The browser security model

A browser is an operating system for mutually distrusting programs: every page is code from somebody, and the user's data — cookies, stored passwords, the contents of other pages — must be protected from it. The unit of protection is not the user or the program, as in [[security/access-control]], but the place the code came from.

::: definition Origin {#def-origin}
The **origin** of a URL is the triple (scheme, host, port), where an omitted port means the scheme's default ($80$ for `http`, $443$ for `https`). Two URLs are **same-origin** if their triples are equal, and **cross-origin** otherwise. The path, query and fragment play no part.
:::

::: example Comparing origins {#ex-origins}
Which of the following URLs have the same origin as `https://shop.example/cart`?
::: solution
```python
from urllib.parse import urlsplit

DEFAULT_PORT = {"http": 80, "https": 443}

def origin(url):
    """The origin of a URL: the triple (scheme, host, port)."""
    u = urlsplit(url)
    return (u.scheme, u.hostname, u.port or DEFAULT_PORT[u.scheme])

base = "https://shop.example/cart"
for other in ["https://shop.example/pay?id=7",
              "https://shop.example:443/",
              "http://shop.example/cart",
              "https://shop.example:8443/cart",
              "https://img.shop.example/logo.png",
              "https://shop.example.evil.test/cart"]:
    same = origin(base) == origin(other)
    print(f"{other:38} {'same origin' if same else 'cross-origin'}")
```

```console
https://shop.example/pay?id=7          same origin
https://shop.example:443/              same origin
http://shop.example/cart               cross-origin
https://shop.example:8443/cart         cross-origin
https://img.shop.example/logo.png      cross-origin
https://shop.example.evil.test/cart    cross-origin
```

A different path is the same origin; a different scheme, port or host is not. A subdomain is a different host. The last line is the one that people misread: the host is the *whole* name `shop.example.evil.test`, which belongs to whoever controls `evil.test`, however reassuring its first two labels look. Hosts are compared as complete names, read from the right.
:::
:::

::: definition Same-origin policy {#def-sop}
Under the **same-origin policy** (SOP), a script running in a document may read and modify the content and state of another resource — the DOM of another window or frame, the response to a request it has made, the origin's local storage — only if that resource has the same origin as the document. Scripts included in a page run with the origin of the *page*, wherever the script file itself was loaded from.
:::

The policy is the browser's reference monitor ([[security/access-control#def-refmon]]): the recipe page cannot reach into the bank's tab, read the bank's pages or look at the bank's stored data, because its origin differs. Modern browsers back the rule with operating-system isolation, placing different sites in different processes (**site isolation**), so that even a compromised page renderer — see [[security/memory-safety]] — cannot read another site's memory.

Three features of the policy shape everything that follows.

**It restricts reading, not sending.** A page may cause requests to any origin: it can embed images, scripts, style sheets and frames from anywhere, link anywhere and submit forms anywhere. The web was built on such embedding and it could not be withdrawn. What the page may not do is *read* the response to a cross-origin request (it sees an image rendered, a script executed, a frame it cannot look inside). Cross-site request forgery lives in the gap between "may send" and "may read".

**An included script is fully trusted.** The second sentence of the definition means that a page which loads a script from an advertising network or a public library host gives that script every power the page has. Including third-party code is a decision to extend the trusted computing base; **subresource integrity** — an attribute giving the expected hash of the script file — at least pins the code to the version that was reviewed.

**Relaxations are explicit.** **Cross-origin resource sharing** (CORS) lets a server opt in to being read: a response carrying the header `Access-Control-Allow-Origin: https://shop.example` tells the browser that scripts from that origin may read it. For requests that could change state in ways ordinary forms cannot, the browser first sends a **preflight** `OPTIONS` request asking permission. CORS is an access-control list published by the resource's owner and enforced by the browser; a server that reflects any requesting origin into that header while also allowing credentials has switched the same-origin policy off for itself.

### Cookies and ambient authority

HTTP is stateless, so a logged-in session is represented by a **session cookie**: after authentication ([[security/authentication]]) the server sends `Set-Cookie: session=…` with a long random identifier, and the browser returns it with later requests to that server. The identifier is a bearer credential: whoever presents it *is* the user for the lifetime of the session.

The crucial rule is how the browser decides when to attach a cookie: by the **destination** of the request, not by which page caused it. Historically, any request to `bank.example` carried `bank.example`'s cookies, even if the request was triggered by a form on another site. Authority that is exercised automatically, without the requester naming it, is **ambient authority**, and it is the precondition for a confused deputy ([[security/access-control]]). Cookie attributes exist to narrow it.

| attribute | effect | what it defends against |
|---|---|---|
| `Secure` | sent only over HTTPS | disclosure of the session to an on-path observer ([[security/network-security#def-net-adversary]]) |
| `HttpOnly` | not readable by scripts through `document.cookie` | theft of the cookie by an injected script |
| `SameSite=Strict`, `Lax` or `None` | controls whether the cookie accompanies cross-site requests | cross-site request forgery |
| `__Host-` name prefix | the cookie must be `Secure`, bound to the exact host and to path `/` | a sibling subdomain overwriting the cookie |

::: definition Site and same-site requests {#def-site}
The **site** of a URL is its scheme together with its **registrable domain**: the public suffix under which names are registered (`com`, `co.uk`, …) plus one more label. A request is **same-site** if the site of the page that initiates it equals the site of its target, and **cross-site** otherwise.
:::

So `https://shop.example` and `https://img.shop.example:8443` are different origins but the same site. Same-origin is the finer relation and the one that governs script access; same-site is the coarser one that governs `SameSite` cookies. Both are equivalence relations, which is what makes them usable as boundaries: they partition all URLs into disjoint classes.

::: widget relation
set: A; B; C; D; E
pairs: A,A; B,B; C,C; D,D; E,E; A,B; B,A
view: properties
name: S
caption: The same-origin relation on five URLs: A is `https://shop.example/cart`, B is `https://shop.example/pay`, C is `http://shop.example/`, D is `https://shop.example:8443/` and E is `https://img.shop.example/`. Only A and B share an origin, so the classes are $\{A, B\}$, $\{C\}$, $\{D\}$, $\{E\}$, and the read-outs confirm an equivalence relation. Now click matrix entries to build the *same-site* relation instead: A, B, D and E share the scheme `https` and the registrable domain `shop.example`, so all pairs among them belong, and C stands alone. Add only some of those pairs and watch transitivity fail — a "boundary" that is not an equivalence relation would let access leak from class to class through intermediaries.
:::

::: quiz
A page at `https://news.example/story` contains `<script src="https://cdn.widgets.test/share.js">`. With which origin's authority does `share.js` run?

- [x] `https://news.example` — it can read and change everything the page can.
- [ ] `https://cdn.widgets.test` — it is confined to its own origin.
- [ ] Neither; cross-origin scripts are blocked by the same-origin policy.
- [ ] Both origins.
::: solution
By [[#def-sop]], a script runs with the origin of the document that includes it. The same-origin policy does not stop cross-origin script *inclusion*; it only stops cross-origin *reading*. The news site has therefore placed `cdn.widgets.test` inside its trusted computing base: if that host is compromised or changes the file, the script can read the page, its non-`HttpOnly` cookies and anything the user types. Subresource integrity and a content security policy limit that trust.
:::
:::

## Injection

Web applications assemble text for other programs to interpret: SQL for the database, HTML for the browser, command lines for a shell, paths for the file system. Injection is what happens when a piece of that text which was meant to be *data* is read by the interpreter as *structure*.

::: definition Injection {#def-injection}
Let an application build a string $q(x)$ from a fixed template and an untrusted input $x$, and pass it to an interpreter that parses it according to a grammar. The intended role of $x$ is a single leaf of the parse tree — one literal value. An **injection** occurs for an input $x$ if the parse tree of $q(x)$ does not have that shape: $x$ contributes operators, keywords, delimiters or additional statements, so that the *structure* of what is executed depends on the input.
:::

This syntactic view (due to Su and Wassermann, 2006) explains at once why the flaw is so general — any language with delimiters has it — and what a real fix must achieve: the structure must be fixed before the data arrives.

::: example String-built SQL and its fix {#ex-sqli}
A login function checks a name and password against a table. (This is a toy: a real system never stores passwords in plain text; see [[security/authentication]].) Compare the two implementations on three inputs.

```python
import sqlite3

db = sqlite3.connect(":memory:")                 # a toy database, in memory only
db.execute("CREATE TABLE users (name TEXT, password TEXT, role TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?, ?)",
               [("alice", "correct horse", "admin"), ("bob", "hunter2", "user")])

def login_unsafe(name, password):
    query = ("SELECT name, role FROM users WHERE name = '" + name +
             "' AND password = '" + password + "'")          # BUG: input becomes SQL text
    return db.execute(query).fetchall()

def login_safe(name, password):
    query = "SELECT name, role FROM users WHERE name = ? AND password = ?"
    return db.execute(query, (name, password)).fetchall()    # values travel separately

for name, password in [("bob", "hunter2"), ("bob", "wrong"), ("alice", "' OR '1'='1")]:
    print(repr(password), login_unsafe(name, password), login_safe(name, password))
```
::: solution
```console
'hunter2' [('bob', 'user')] [('bob', 'user')]
'wrong' [] []
"' OR '1'='1" [('alice', 'admin'), ('bob', 'user')] []
```

On ordinary inputs the two functions agree. On the third, the unsafe function builds the text

```sql
SELECT name, role FROM users WHERE name = 'alice' AND password = '' OR '1'='1'
```

The quotation mark in the input ended the string literal early, and the rest of the input was parsed as SQL: the condition is now `(name = 'alice' AND password = '') OR ('1' = '1')`, which is true for every row, so the query returns all users and a caller that tests "did the query return a row?" would accept the login. In the terms of [[#def-injection]], the input was meant to be one leaf — a string literal — and instead contributed an `OR` node to the tree.

The safe function sends the query text, with `?` placeholders, and the values as *separate arguments*. The database parses the text once, without the values; the third input is then compared, as a ten-character string, with the stored passwords, matches none, and the result is empty. No character of the input is special, because the input is never parsed as SQL.
:::
:::

::: proposition Parameterised queries cannot be injected {#prop-param}
Suppose a query is submitted as a template $t$ containing placeholders, together with a list of values, and the interpreter (i) parses $t$ alone into a tree with one leaf per placeholder and then (ii) executes that tree with each placeholder leaf bound to the corresponding value, never parsing the values. Then for all values the executed tree has the same structure, namely that of $t$, and no injection in the sense of [[#def-injection]] is possible through the values.
:::

::: proof
By (i) the tree is a function of $t$ only, and $t$ is fixed by the programmer. By (ii) a value affects execution only as the content of its leaf: it is compared, stored or returned as a datum of the column's type. The grammar is never applied to the value, so no character of it can be recognised as an operator, delimiter or keyword. Hence the structure of the executed tree is that of $t$ whatever the values, which is exactly the absence of injection.
:::

The proposition has a condition that programmers sometimes miss: $t$ itself must not depend on untrusted input. Placeholders stand for *values*; they cannot stand for table names, column names or `ASC`/`DESC`. When such parts must vary — a sortable table — choose them from a fixed **allow list** in the program (`{"name": "name", "date": "created_at"}`), never from the request text. Stored procedures and object-relational mappers are safe for the same reason and under the same condition: safe when they bind values, unsafe the moment a query is concatenated inside them.

### The same flaw in other interpreters

::: example A shell command {#ex-command}
A service counts the bytes of a file named by the user by running the `wc` program. Compare the two ways of starting it, on a harmless input chosen to show the difference.

```python
import subprocess

def count_unsafe(filename):
    return subprocess.run("wc -c " + filename, shell=True,          # BUG: a shell parses the input
                          capture_output=True, text=True).stdout

def count_safe(filename):
    return subprocess.run(["wc", "-c", "--", filename],             # one argument, never parsed
                          capture_output=True, text=True).stdout

name = "notes.txt; echo INJECTED"
print(repr(count_unsafe(name)))
print(repr(count_safe(name)))
```
::: solution
With a six-byte file `notes.txt` in the current directory:

```console
'6 notes.txt\nINJECTED\n'
''
```

In the first version the string is handed to a shell, whose grammar treats `;` as a command separator: two commands ran, and the second was chosen by the input. Here it only printed a word; the point is that the *user* decided which program the service executed. The second version passes an argument vector directly to the operating system. No shell is involved, so there is no grammar for the input to subvert: `wc` receives one argument, looks for a file with that odd 24-character name, finds none and prints nothing to standard output. The `--` marks the end of options, so that a name beginning with `-` is not taken as an option either — the same data-versus-structure confusion one level down.
:::
:::

The pattern repeats wherever strings are assembled for an interpreter: LDAP filters, XPath expressions, template engines, log files whose lines are later parsed, HTTP headers built from input containing line breaks, and file paths, where `../` components walk out of the intended directory (**path traversal**; resolve the path and check that the result lies inside the allowed directory, or better, map identifiers to files without using input as a path at all). The defences form a hierarchy.

1. **Use an interface that keeps structure and data apart**: parameterised queries, argument vectors, structured builders for HTML, JSON and URLs. This removes the class ([[#prop-param]]).
2. **Validate input against what it should be** — an integer, a date, a name from a fixed list — and reject the rest. This is good practice everywhere and shrinks the problem, but validation alone cannot fix the general case, because legitimate data contains "special" characters: people are called O'Brien.
3. **Escape for the target language**, using the library function written for exactly that context, only where no structured interface exists.
4. **Limit the damage**: the application's database account should have only the rights it needs — no schema changes, no access to other applications' tables ([[security/security-principles#def-saltzer-schroeder]]) — and error messages shown to users should not include query text.

::: warning "We filter out dangerous characters, so we are safe"
Removing or rejecting a list of "bad" strings is the most common wrong fix for injection. It fails in both directions. It breaks legitimate input — names with apostrophes, prose that mentions SQL keywords, mathematics with `<` signs. And it is incomplete, because what is dangerous depends on the interpreter and the exact position in the output, of which there are many, with many encodings; a list written for one of them says nothing about the others. The underlying error is treating a property of the *output context* as a property of the *input*. Input validation checks that data is what it claims to be; it is the encoding step, applied at the moment the data is placed into a query, a page or a command and chosen for that context, that keeps data from becoming code. Deny lists are a last, supplementary layer, never the fix.
:::

## Cross-site scripting

Cross-site scripting is injection into a web page: the interpreter is the victim's browser and the language is HTML and JavaScript.

::: definition Cross-site scripting {#def-xss}
A web application has a **cross-site scripting** (XSS) vulnerability if content supplied by one party can be delivered to another user's browser as part of a page of the application's origin in such a way that the browser interprets part of it as script. It is

- **stored** if the content is saved by the server (a comment, a profile field, a file name) and served to everyone who views it;
- **reflected** if the content travels in the request — typically a URL the victim is induced to open — and is echoed in the response; and
- **DOM-based** if the page's own script takes the content from the URL or another source and writes it into the document in the browser, without the server being involved.
:::

The name is historical and misleading: nothing need cross sites. What matters is the consequence of [[#def-sop]]. The injected script runs *in the application's origin*, so the same-origin policy — the user's whole protection against other sites — does not apply to it. It can read the page and anything the user types into it, read cookies not marked `HttpOnly`, and send requests that the server cannot distinguish from the user's own, complete with any anti-forgery token. Stored XSS needs no cooperation from the victim beyond viewing a page: the Samy worm of October 2005 spread through MySpace profiles in this way and reached more than a million of them in under a day.

### Output encoding

The fix follows from [[#def-injection]]: when data is placed into a page, encode it so that the browser's parser must read it as data in that position.

::: proposition HTML escaping preserves text {#prop-escape}
Let $\mathit{esc}(s)$ replace, in a string $s$, each `&` by `&amp;`, each `<` by `&lt;`, each `>` by `&gt;`, each `"` by `&quot;` and each `'` by `&#x27;`. Then $\mathit{esc}(s)$ contains none of the characters `<`, `>`, `"`, `'`, and every `&` in it begins one of those five character references. Consequently, when $\mathit{esc}(s)$ is inserted as the content of an ordinary HTML element or inside a quoted attribute value, the parser produces a single text value equal to $s$ and no elements, attributes or scripts.
:::

::: proof
Each of the five characters is replaced by a string that contains none of `<`, `>`, `"`, `'`, and other characters are copied, so none of those four occurs in the result. An `&` in the result arises only as the first character of a replacement, hence begins one of the five references. In element content the HTML parser leaves text mode only at `<` (the start of a tag) and treats `&` as the start of a character reference; in a quoted attribute value it leaves the value only at the matching quotation mark. None of `<`, `"`, `'` occurs, so the parser stays in text mode or inside the attribute value until the end of $\mathit{esc}(s)$, and it decodes each reference to the character it replaced. The decoded text is therefore $s$, and nothing else is produced.
:::

The proposition is stated for two contexts, and that restriction is the heart of the matter: **the correct encoding depends on where the data goes**.

::: example Encoding for the context {#ex-contexts}
A comment contains markup-like text. Encode it for four different positions in a page.

```python
import html, json
from urllib.parse import quote

comment = '<script>alert(1)</script> & "quotes"'

print(html.escape(comment, quote=False))          # HTML text content
print(html.escape(comment, quote=True))           # inside a double-quoted attribute value
print(quote(comment, safe=""))                    # a URL query parameter
print(json.dumps(comment).replace("<", "\\u003c"))  # a string in a JSON data block
```
::: solution
```console
&lt;script&gt;alert(1)&lt;/script&gt; &amp; "quotes"
&lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;quotes&quot;
%3Cscript%3Ealert%281%29%3C%2Fscript%3E%20%26%20%22quotes%22
"<script>alert(1)</script> & \"quotes\""
```

Each line is the same data made inert for a different parser. In element content only `<` and `&` could change the parse; in an attribute value the quotation mark must be encoded as well, or the value would end early. In a URL parameter, percent-encoding keeps `&` and other characters from being read as URL syntax. In a block of JSON embedded in a page, the string must be valid JSON *and* must not contain a sequence the HTML parser would take as the end of the enclosing element, hence `<`. Using the first encoding in the third position, or the third in the fourth, would be wrong. Some positions have no safe encoding at all — data placed directly into script code, into an unquoted attribute, or as the whole of a link target (where the scheme must also be checked against an allow list such as `http` and `https`) — and the rule there is not to put untrusted data in them.
:::
:::

Nobody applies four encodings correctly by hand across a large application, so the engineering answer is to make encoding the default:

- **Auto-escaping templates.** Modern template engines and front-end frameworks encode every interpolated value for its context unless the programmer explicitly marks it as trusted markup. XSS then requires *writing* something — a "raw" filter, `dangerouslySetInnerHTML` — that a reviewer or a linter can search for.
- **Safe DOM interfaces.** In browser code, assign untrusted text with `element.textContent = value`, which creates a text node, and never with `element.innerHTML = value`, which invokes the HTML parser. **Trusted Types**, where supported, lets a page forbid string assignments to such parser-invoking sinks entirely.
- **Sanitisation for rich text.** When users must be allowed some markup (bold, links), parse their HTML with a maintained sanitiser library and rebuild it from an allow list of elements and attributes. Do not attempt this with regular expressions.

### Content security policy and other layers

Encoding removes the flaw; the next layers assume one was missed.

A **content security policy** (CSP) is a response header in which the application tells the browser where the page's scripts may come from. A strict policy such as

```text
Content-Security-Policy: script-src 'nonce-R4nd0mPerResponse'; object-src 'none'; base-uri 'none'
```

says that only `<script>` elements carrying this response's random **nonce** may run. The application puts the nonce on its own script elements; text injected into the page does not know the nonce (it is fresh for each response), so the browser refuses to run it, and inline event-handler attributes are refused too. CSP is thus a default-deny rule for script execution, enforced by the browser — defence in depth in the sense of [[security/security-principles#prop-layers]], with a failure mode largely independent of the encoding layer. Policies that list allowed hosts instead of nonces have proved much weaker in practice, since anything executable on an allowed host is allowed.

Two cheaper layers complement it. `HttpOnly` session cookies cannot be read by script, so an injected script cannot simply carry the session away (it can still act within the page). And sensitive actions — changing a password or an e-mail address, making a payment — should require the current password or a fresh second factor, which a script acting in the session does not have.

::: quiz
A page inserts a user's display name with an auto-escaping template: `<p>Hello, {{ name }}</p>`. The same name is also inserted by a script with `greeting.innerHTML = "Hello, " + name`. Which statement is correct?

- [ ] Both are safe, because the template escapes the name.
- [ ] Both are unsafe, because the name is untrusted.
- [x] The template is safe; the script is a DOM-based XSS flaw and should use `textContent`.
- [ ] The script is safe as long as the session cookie is `HttpOnly`.
::: solution
The template encodes the value for element content ([[#prop-escape]]). The script bypasses the template: it concatenates the raw value into a string and hands it to the HTML parser through `innerHTML`, so markup in the name becomes elements. Server-side escaping does not help, because the value reached the page as data and was turned into markup in the browser. `greeting.textContent = "Hello, " + name` creates a text node and involves no parser. `HttpOnly` only limits one consequence of XSS; it does not prevent the script injection.
:::
:::

## Cross-site request forgery

Injection makes the server or the browser run the attacker's *code*. The third classic flaw needs no code to cross any boundary: it makes the user's browser send the attacker's *request*.

::: definition Cross-site request forgery {#def-csrf}
A **cross-site request forgery** (CSRF) is a state-changing request to an application that is caused by a page of another site in the user's browser and that the application accepts because the browser attached the user's credentials to it automatically. An application is vulnerable if, for some state-changing action, everything the server checks about the request can be supplied by such a page: the URL and parameters are predictable, and the only evidence of the user's intent is a cookie.
:::

::: example Anatomy of a forged request {#ex-csrf}
A bank at `bank.example` lets a logged-in customer move money by submitting a form, which sends `POST /transfer` with the fields `to` and `amount`. The session is identified by a cookie set without a `SameSite` attribute, in a browser that applies no default. The customer, still logged in, opens a page on an unrelated site. Describe how a transfer can result, what the attacker can and cannot see, and what was missing.
::: solution
The other site's page contains a form whose target is the bank's transfer URL, with the two fields already filled in, and a line of script that submits the form when the page loads. The same-origin policy permits this: submitting a form to another origin is *sending*, which [[#def-sop]] does not restrict. The browser builds the request

```text
POST /transfer HTTP/1.1
Host: bank.example
Origin: https://recipes.test
Cookie: session=7f3a…
Content-Type: application/x-www-form-urlencoded

to=12345678&amount=500
```

and attaches the session cookie because the request is going *to* `bank.example`. The server finds a valid session and well-formed parameters, and performs the transfer.

The attacker never learns the cookie and cannot read the bank's response — both are protected by the same-origin policy — but needs neither: the damage is the side effect of the request. The bank's server is a **confused deputy** ([[security/access-control]]): it holds the customer's authority, presented automatically, and exercises it on behalf of a request the customer did not make. What was missing is any evidence that the request came from the bank's own page. Notice that one piece of evidence was in fact present and ignored: the `Origin` header names the site that caused the request.
:::
:::

The definition suggests the defences: remove the automatic credential, or add something to the request that a cross-site page cannot supply.

### SameSite cookies

The `SameSite` attribute ([[#def-site]]) removes the automatic credential from cross-site requests.

| request caused by a page on another site | `Strict` | `Lax` | `None` |
|---|---|---|---|
| the user follows a link to the application (top-level `GET`) | not sent | sent | sent |
| a form is submitted to the application with `POST` | not sent | not sent | sent |
| an image, frame or script request to the application | not sent | not sent | sent |
| *any request caused by a page of the same site* | sent | sent | sent |

With `Lax`, the forged `POST` of [[#ex-csrf]] arrives without the session cookie and is rejected as unauthenticated, while ordinary links into the site still find the user logged in. Since 2020 the major browsers have been moving to treat cookies without the attribute as `Lax` by default, which has removed a great deal of CSRF from the web without any change to applications. Three limits remain. `Lax` still sends the cookie on cross-site top-level `GET` navigations, so an application whose `GET` requests change state (`GET /delete?id=7`) is still exposed — HTTP says `GET` must be safe, and here is a security reason to obey. The boundary is the *site*, not the origin, so a page on a sibling subdomain, perhaps a less carefully run one, counts as same-site. And details and defaults differ between browsers and versions. `SameSite` is therefore an excellent default layer and not, by itself, the whole defence.

### Anti-forgery tokens

The classic defence adds a secret to every state-changing request.

::: algorithm Synchroniser-token check {#alg-csrf-token}
*Setup.* When a session is created, the server chooses a **CSRF token** $t$ of at least $128$ random bits from a cryptographic generator and associates it with the session (or derives it from the session identifier with a keyed MAC, as below).

1. In every page it serves to that session, the server embeds $t$ in each form as a hidden field (or exposes it to the page's own scripts, which send it in a custom request header).
2. On every request with a state-changing method (`POST`, `PUT`, `PATCH`, `DELETE`), the server reads the submitted token $t'$.
3. If $t'$ is missing, or differs from the token of the session named by the cookie (compared in constant time), reject the request with status $403$ and do nothing else.
4. Otherwise process the request.
:::

```python
import hashlib, hmac, secrets

SERVER_KEY = secrets.token_bytes(32)              # known only to the server

def csrf_token(session_id):
    """A token bound to one session: HMAC-SHA-256 of the session identifier."""
    return hmac.new(SERVER_KEY, session_id.encode(), hashlib.sha256).hexdigest()

def accept(session_id, submitted_token):
    expected = csrf_token(session_id)
    return hmac.compare_digest(expected, submitted_token or "")   # constant-time comparison

alice, mallory = secrets.token_hex(16), secrets.token_hex(16)
print(accept(alice, csrf_token(alice)))           # the site's own form
print(accept(alice, None))                        # forged request: cookie but no token
print(accept(alice, csrf_token(mallory)))         # attacker's own valid token, wrong session
```

```console
True
False
False
```

The third line matters: an attacker can log in to the application and obtain a perfectly valid token *for the attacker's own session*. Binding the token to the session makes it useless for anyone else's. (The MAC is from [[cryptography/hash-mac]]; in real applications use the framework's CSRF protection, which implements this and its corner cases, and do not write your own.)

::: proposition Forging against a token {#prop-token}
Suppose the token of a session has $b$ uniformly random bits, is delivered only inside pages of the application's own origin, and is not disclosed by any other flaw. Then a cross-site page that submits $q$ forged requests has probability at most $q \cdot 2^{-b}$ that any of them is accepted by [[#alg-csrf-token]].
:::

::: proof
The cross-site page cannot read the application's pages or responses, by the same-origin policy ([[#def-sop]]), and by assumption has no other source of information about the token, so each value it submits is independent of the token. A submitted value equals a uniformly random $b$-bit token with probability $2^{-b}$, and step 3 rejects every request whose value differs. By the union bound over $q$ requests, the probability that at least one is accepted is at most $q \cdot 2^{-b}$.
:::

With $b = 128$ the bound is negligible for any feasible $q$. The assumptions name the ways the defence fails. If the application has an XSS flaw, the injected script runs in the application's origin, reads the token from the page and submits it: **XSS defeats token-based CSRF protection**, which is one reason XSS is the more serious flaw. If tokens are placed in URLs they leak through logs, browser history and `Referer` headers. And the check must cover *every* state-changing endpoint — frameworks apply it globally for that reason ([[security/security-principles#def-saltzer-schroeder]], complete mediation).

A third layer costs almost nothing: **check where the request came from**. Browsers send an `Origin` header with cross-origin and state-changing requests, and modern ones add `Sec-Fetch-Site`, which states directly whether the request is same-origin, same-site or cross-site. A server that rejects state-changing requests whose `Origin` is present and is not its own would have stopped [[#ex-csrf]] on its own.

::: example Layering the defences {#ex-layers}
An application adopts (1) `SameSite=Lax` session cookies, (2) the token check of [[#alg-csrf-token]] and (3) rejection of state-changing requests with a foreign `Origin`. For each of the following situations, say which layers still protect a `POST /transfer`: (a) a user on an old browser that ignores `SameSite`; (b) a compromised blog on `blog.bank.example`; (c) a developer adds a new endpoint and exempts it from the token check for convenience; (d) an XSS flaw in the bank's own search page.
::: solution
(a) Layer 1 is absent; layers 2 and 3 each reject the forgery (no token; foreign origin). (b) The blog is same-*site*, so layer 1 sends the cookie; layer 2 holds, because the blog's origin differs and it cannot read the bank's pages to obtain the token; layer 3 holds, because the `Origin` is `https://blog.bank.example`, not the bank's. (c) Layer 2 is absent for that endpoint; layers 1 and 3 still reject a cross-site `POST`. (d) The script runs in the bank's own origin: the request is same-site, carries a token the script read from the page, and has the bank's `Origin`. No CSRF layer helps, because this is no longer a cross-site request; the defences are those against XSS, and re-authentication for the transfer. Each layer fails under a different assumption, which is what makes the combination strong against (a)–(c), and (d) shows where the trust boundary really is.
:::
:::

## In practice: the rest of the list

Injection, XSS and CSRF are the classics, but surveys of real incidents — the OWASP Top 10, first published in 2003 and revised every few years — show that web applications fail in other ways at least as often. In the 2021 edition the first place went to **broken access control**, with injection (now counted together with XSS) third.

- **Broken access control.** The server performs an action without checking that *this* user may perform it on *this* object: an invoice is fetched by its number, and any logged-in user can fetch any number. The check must be made on the server, for every request, against the object requested ([[security/access-control#def-refmon]]); hiding a button in the page is not a check, and identifiers that are hard to guess are not an access-control mechanism.
- **Server-side request forgery** (SSRF). A feature that fetches a URL supplied by the user (a link preview, an import) can be pointed at addresses only the server can reach, such as internal services or a cloud provider's metadata endpoint. Fetch through a component that resolves the name, refuses internal address ranges and does not follow redirects blindly, and segment the network ([[security/network-security]]) so that the web tier cannot reach what it does not need.
- **Clickjacking.** A hostile page shows the application in an invisible frame and persuades the user to click on it. The response header `Content-Security-Policy: frame-ancestors 'none'` (or a list of permitted embedders) tells the browser not to display the page in other sites' frames.
- **Transport.** Serve everything over HTTPS and send `Strict-Transport-Security`, so that browsers refuse to use plain HTTP for the site in future (HSTS, RFC 6797, 2012); otherwise an on-path attacker can read the session cookie or rewrite the page ([[networks/application-layer]], [[cryptography/protocols]]).
- **Session management.** Generate session identifiers with a cryptographic generator, issue a fresh one at login, expire them, and invalidate them on the server at logout.
- **Vulnerable components.** Most of an application's code is other people's libraries; knowing which versions are deployed and updating them promptly is part of web security ([[security/secure-development]]).

::: history
Lou Montulli added cookies to Netscape's browser in 1994, and the same-origin policy arrived with JavaScript in Netscape Navigator 2 in 1995–96; the web's security model has been repaired around those two decisions ever since. Norm Hardy had described the confused deputy in 1988, long before the web gave it its most common form. SQL injection was described publicly by Jeff Forristal, writing as "rain.forest.puppy", in *Phrack* 54 (1998). The name "cross-site scripting" was coined at Microsoft, and a CERT advisory of February 2000 brought the problem to wide attention; the Samy worm (2005) showed what stored XSS could do on a social network. Peter Watkins named cross-site request forgery in 2001, and Adam Barth, Collin Jackson and John Mitchell's 2008 paper put its defences on a systematic footing. `HttpOnly` cookies appeared in Internet Explorer in 2002; Zhendong Su and Gary Wassermann gave the syntactic definition of injection in 2006. Content security policy grew out of work at Mozilla published in 2010 and became a W3C recommendation in the following years; CORS was standardised in 2014; the origin concept and cookies were specified in RFC 6454 and RFC 6265 in 2011, and HSTS in RFC 6797 in 2012. Browsers began treating cookies as `SameSite=Lax` by default in 2020. The OWASP Top 10 has tracked the shifting list of common failures since 2003.
:::

## Where this leads

The flaws of this chapter are instances of ideas met elsewhere in the course. Injection is the same data-as-code confusion that [[security/memory-safety]] studied at the level of machine instructions, and its cure — fix the structure before the data arrives — is the same kind of cure as a memory-safe language: a design that removes the class. CSRF is a confused deputy, and broken access control a missing reference monitor, both from [[security/access-control]]; sessions rest on [[security/authentication]]. The network attacker who makes HTTPS and `Secure` cookies necessary is in [[security/network-security]], and what cookies and scripts reveal about users to third parties is the subject of [[security/privacy]]. [[security/secure-development]] shows how taint analysis finds flows from untrusted sources to dangerous sinks automatically, and how safe-by-construction interfaces are chosen at design time. The protocols underneath are in [[networks/application-layer]], and the query language in [[databases/sql]].

::: summary
- The browser isolates content by **origin** — scheme, host and port ([[#def-origin]]). The **same-origin policy** ([[#def-sop]]) stops cross-origin *reading*, not cross-origin *sending*, and a script included in a page runs with that page's authority.
- Cookies are attached by destination — **ambient authority**. `Secure`, `HttpOnly` and `SameSite` narrow it; `SameSite` works at the coarser boundary of the **site** ([[#def-site]]).
- **Injection** ([[#def-injection]]) is input changing the structure of what an interpreter executes. **Parameterised queries** and argument vectors remove the class ([[#prop-param]]); validation and escaping are secondary, and deny lists are not a fix.
- **XSS** ([[#def-xss]]) is injection into a page; the script runs inside the origin, so the same-origin policy does not help. Encode output **for its context** ([[#prop-escape]], [[#ex-contexts]]) by default through auto-escaping templates and safe DOM interfaces; add a nonce-based **CSP** and `HttpOnly` cookies as further layers.
- **CSRF** ([[#def-csrf]]) spends the user's ambient authority from another site. Defend with `SameSite` cookies, session-bound **tokens** ([[#alg-csrf-token]], [[#prop-token]]) and `Origin` checks, and never change state on `GET`. XSS defeats all three.
- Check authorisation on the server for every object and request; fetch user-supplied URLs with care; forbid framing; use HTTPS with HSTS; keep components updated.
:::

## Exercises

::: exercise Same origin or not? {level=1}
For the page `http://intranet.test:8080/wiki/home`, say whether each URL is same-origin: (a) `http://intranet.test:8080/admin`; (b) `http://intranet.test/wiki/home`; (c) `https://intranet.test:8080/wiki/home`; (d) `http://INTRANET.test:8080/`; (e) `http://www.intranet.test:8080/wiki/home`.
::: solution
The page's origin is (`http`, `intranet.test`, $8080$). (a) Same origin: only the path differs. (b) Cross-origin: the port defaults to $80$. (c) Cross-origin: the scheme differs. (d) Same origin: host names are case-insensitive, and the path is irrelevant. (e) Cross-origin: `www.intranet.test` is a different host (though the same site).
:::
:::

::: exercise A token that is too short {level=1 check="65536"}
A home-made CSRF token has only $16$ random bits and stays the same for the whole session. How many forged requests, each with a different guess, guarantee that one is accepted? (Enter the number.)
::: solution
There are $2^{16} = 65{,}536$ possible tokens, so trying each once is certain to include the right one. A single page can submit that many requests in minutes. [[#prop-token]] gives the bound $q \cdot 2^{-16}$, which reaches $1$ at $q = 65{,}536$; with $128$ bits the same attack is infeasible.
:::
:::

::: exercise Which kind of XSS? {level=1}
Classify each flaw as stored, reflected or DOM-based ([[#def-xss]]) and name the fix: (a) a forum shows each user's signature, saved in the database, without encoding; (b) a search page prints "No results for …" followed by the query parameter, without encoding; (c) a page's script reads the part of the URL after `#` and assigns it to an element's `innerHTML`.
::: solution
(a) Stored: the content is saved and served to every reader; encode on output with an auto-escaping template (or, if signatures may contain markup, pass them through an allow-list sanitiser). (b) Reflected: the content comes from the request and is echoed in the response; encode on output. (c) DOM-based: the server never sees the fragment; the page's own script turns it into markup. Use `textContent`, and consider Trusted Types to forbid such assignments. In all three, a nonce-based content security policy is a second layer.
:::
:::

::: exercise Bits in a session identifier {level=2 check="131"}
A framework generates session identifiers of $22$ characters, each chosen uniformly and independently from the $62$ letters and digits. How many bits of entropy does an identifier have? (Enter the number of bits, rounded to the nearest integer.)
::: solution
$22 \log_2 62 = 22 \times 5.954 \approx 130.99$, so about $131$ bits — comfortably above the $128$ usually asked of bearer credentials. The calculation assumes a cryptographic random generator; identifiers from a predictable generator have far less entropy than their length suggests.
:::
:::

::: exercise SameSite in four situations {level=2}
A site sets `session` with `SameSite=Lax` and `prefs` with `SameSite=Strict`. Which of the two cookies accompany: (a) a click on a link to the site in an e-mail read in a webmail service; (b) a form on another site that submits a `POST` to the site; (c) an `<img>` on another site whose source is a URL of the site; (d) a `POST` from one of the site's own pages? What does (a) imply for a site that uses only `Strict` cookies for its session?
::: solution
(a) A cross-site top-level `GET`: `session` (Lax) is sent, `prefs` (Strict) is not. (b) Cross-site `POST`: neither. (c) Cross-site subresource request: neither. (d) Same-site: both. With a `Strict` session cookie, a user following a link from e-mail or another site arrives apparently logged out, although a session exists; sites that want `Strict` protection often use two cookies — a `Lax` one that allows reading pages and a `Strict` one required for state-changing actions.
:::
:::

::: exercise A sortable table {level=2}
A product list must be sortable by a column and direction named in the request. Explain why a placeholder cannot be used for the column name, and write a function that is safe against injection. Test it with a valid request and with a sort value that is not a permitted column.
::: solution
Placeholders bind *values* to leaves of an already parsed query ([[#prop-param]]); a column name or a direction is part of the query's structure, which must be known when the template is parsed. So the structure has to come from the program, selected — not copied — by the request.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (name TEXT, price INTEGER)")
db.executemany("INSERT INTO products VALUES (?, ?)", [("pen", 3), ("ink", 9), ("book", 5)])

SORT_COLUMNS = {"name": "name", "price": "price"}      # request value -> column name
DIRECTIONS = {"asc": "ASC", "desc": "DESC"}

def products(max_price, sort="name", direction="asc"):
    column = SORT_COLUMNS.get(sort)
    order = DIRECTIONS.get(direction)
    if column is None or order is None:
        raise ValueError("unknown sort order")         # reject; do not guess
    query = f"SELECT name, price FROM products WHERE price <= ? ORDER BY {column} {order}"
    return db.execute(query, (max_price,)).fetchall()

print(products(10, "price", "desc"))
print(products(5))
try:
    products(10, "secret_cost")
except ValueError as e:
    print("rejected:", e)
```

```console
[('ink', 9), ('book', 5), ('pen', 3)]
[('book', 5), ('pen', 3)]
rejected: unknown sort order
```

The text interpolated into the query is always one of four constants written in the program, so the set of possible templates is finite and fixed; the request only chooses among them, and the price is still bound as a value.
:::
:::

::: exercise Staying inside a directory {level=2}
A download handler serves files from `/srv/app/uploads` by a name taken from the URL. Write a function that returns the path to serve or refuses, and explain why checking that the name does not contain `..` is the wrong approach.
::: solution
```python
from pathlib import Path

ROOT = Path("/srv/app/uploads")

def resolve(name):
    """Return the path of an upload, or None if the name leaves the upload directory."""
    p = (ROOT / name).resolve()
    return p if p.is_relative_to(ROOT) else None

for name in ["cat.png", "2026/cat.png", "../config.ini", "/etc/hostname"]:
    print(f"{name:16} -> {resolve(name)}")
```

```console
cat.png          -> /srv/app/uploads/cat.png
2026/cat.png     -> /srv/app/uploads/2026/cat.png
../config.ini    -> None
/etc/hostname    -> None
```

The function computes the path the operating system would actually open — `resolve` removes `..` components and follows symbolic links — and then checks the *result* against the policy "inside the upload directory". Searching the input for `..` is a deny list on the input, as in the warning above: it misses absolute paths, as the last line shows, as well as encodings decoded later and symbolic links, and it rejects legitimate names containing two dots. Check the property you care about on the value you will use. Better still, store uploads under generated identifiers and look the path up in a table, so that no user-supplied text is ever used as a path.
:::
:::

::: exercise Escaping order {level=3}
An implementation of $\mathit{esc}$ applies five global replacements one after another. (a) Prove that if `&` is replaced first, then decoding the five references in $\mathit{esc}(s)$ gives back $s$ for every $s$. (b) Show by an example that replacing `&` *last* is incorrect, and say what users would see. (c) Explain why applying a correct $\mathit{esc}$ twice is a correctness bug but not a security bug.
::: solution
(a) After the first step, every `&` of $s$ has become `&amp;`, and the string contains no other `&`. The four later steps replace `<`, `>`, `"`, `'` by references that contain a new `&` but none of the four characters, and none of these steps looks for `&`, so they neither re-encode an existing `&` nor interfere with each other. The result is therefore exactly the string obtained by replacing each character of $s$ independently by its reference (or itself), which is $\mathit{esc}(s)$ of [[#prop-escape]]. Decoding reads it left to right; each `&` begins exactly one of the five references, which decodes to the single original character, and all other characters are unchanged, so the decoded string is $s$.

(b) Take $s =$ `a<b`. Replacing `<` first gives `a&lt;b`; replacing `&` last then gives `a&amp;lt;b`, which a browser decodes and displays as `a&lt;b` instead of `a<b`. The output is still inert, but the text shown is wrong.

(c) Applying a correct $\mathit{esc}$ twice gives $\mathit{esc}(\mathit{esc}(s))$, which by [[#prop-escape]] is displayed as the text $\mathit{esc}(s)$ — users see `&lt;` where `<` was meant. No markup is produced, because the output of $\mathit{esc}$ never contains the characters that could start any, so it is not a vulnerability. The dangerous error is the opposite one, encoding zero times. This asymmetry is why "encode at output, exactly once, by default" is the robust rule: data is stored raw, and the template layer, which knows the context, does the encoding.
:::
:::

::: exercise Whose invoice? {level=3}
An endpoint `GET /invoice?id=102` returns the invoice with that number to any logged-in user. (a) Name the flaw and explain why none of the defences against injection, XSS or CSRF addresses it. (b) Implement the missing check on a toy data set. (c) A colleague proposes replacing invoice numbers by random 128-bit identifiers instead of adding a check. Assess the proposal.
::: solution
(a) It is broken access control — an "insecure direct object reference". The request is well-formed, comes from the user's own browser with the user's consent, and contains no code: nothing is injected or forged. The server simply fails to ask whether this user may read this object, so complete mediation ([[security/access-control#def-refmon]]) is violated.

(b)

```python
INVOICES = {101: {"owner": "alice", "total": 40}, 102: {"owner": "bob", "total": 75}}

def get_invoice_unsafe(user, invoice_id):
    return INVOICES.get(invoice_id)                    # BUG: any logged-in user, any invoice

def get_invoice_safe(user, invoice_id):
    inv = INVOICES.get(invoice_id)
    if inv is None or inv["owner"] != user:            # authorise this object for this user
        return None                                    # same answer for "absent" and "not yours"
    return inv

print(get_invoice_unsafe("alice", 102))
print(get_invoice_safe("alice", 102))
print(get_invoice_safe("alice", 101))
```

```console
{'owner': 'bob', 'total': 75}
None
{'owner': 'alice', 'total': 40}
```

The safe version takes the user from the server-side session, never from a request parameter, and answers "not found" in both failure cases so that the response does not reveal which invoice numbers exist.

(c) Unguessable identifiers make *enumeration* infeasible, which is a useful extra layer, but they turn the identifier into a bearer credential that appears in URLs, logs, browser history, e-mails and `Referer` headers, cannot be revoked for one person, and gives no protection once shared or leaked. It also leaves the policy unstated: nothing in the system says who may read what. The check in (b) is the mechanism; random identifiers may be added to it, not substituted for it.
:::
:::
