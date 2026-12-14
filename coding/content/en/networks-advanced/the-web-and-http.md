You type `https://www.example.org/timetable?year=10` into a browser and press Enter. Within half a second a page appears, with the school logo, a stylesheet that colours the table, and a script that highlights today. That half-second hides a remarkable amount of work: the browser took the address apart, asked the Domain Name System for the server's IP address, opened a TCP connection, set up encryption, sent a short text message asking for the page, received a text reply with the page inside, noticed that the page needed a logo, a stylesheet and a script, and asked for each of those too — perhaps from different servers.

This chapter follows that journey step by step. The web is the most important client–server system ([[networks-advanced/client-server-and-peer-to-peer]]): the browser is the client, the web server is the server, and the protocol between them is **HTTP**, the Hypertext Transfer Protocol. We will take URLs apart, follow a DNS lookup through the hierarchy of name servers, read real HTTP requests and responses — which are plain text, and which we will produce with a Python server of our own — and learn what methods, status codes, headers and cookies do. We finish with web APIs that return data in JSON, and with what the S in HTTPS adds, which the next chapter explains in depth.

## What happens when you load a page

Here is the whole journey in outline. The rest of the chapter fills in each step.

::: algorithm Loading a web page {#alg-load-page}
```text
1. Parse the URL: scheme https, host www.example.org, path /timetable, query year=10.
2. DNS: find the IP address of www.example.org (from a cache, or by asking a resolver).
3. TCP: open a connection to that address, port 443 (three-way handshake).
4. TLS: agree encryption keys and check the server's certificate (HTTPS only).
5. HTTP: send a request: GET /timetable?year=10, with headers such as Host and Cookie.
6. HTTP: receive a response: a status code (200 OK), headers, and the HTML page.
7. Parse the HTML; for each image, stylesheet and script it refers to, repeat from step 2
   (often reusing the same connection) and fetch it.
8. Lay out and draw the page; run its scripts, which may make further requests.
```
:::

## URLs

::: definition URL {#def-url}
A **URL** (uniform resource locator) is the address of a resource on the web. Its parts are

```text
https://www.example.org:443/school/timetable?year=10&week=B#monday
└─┬─┘   └──────┬──────┘ └┬┘└───────┬───────┘ └─────┬─────┘ └──┬──┘
scheme       host      port      path           query     fragment
```

the **scheme** (which protocol: `http`, `https`), the **host** (a domain name or an IP address), an optional **port** (default $80$ for `http`, $443$ for `https`), the **path** (which resource on that server), an optional **query** of `name=value` pairs after `?`, and an optional **fragment** after `#`, which names a part of the page and is never sent to the server — the browser uses it to scroll.
:::

Python's standard library can take a URL apart for you.

```python
from urllib.parse import urlsplit, parse_qs

u = urlsplit("https://www.example.org:443/school/timetable?year=10&week=B#monday")
print(u.scheme)
print(u.hostname)
print(u.port)
print(u.path)
print(u.query)
print(u.fragment)
print(parse_qs(u.query))
```

Output:

```text
https
www.example.org
443
/school/timetable
year=10&week=B
monday
{'year': ['10'], 'week': ['B']}
```

`parse_qs` gives a **list** for each name because a query may repeat a name (`?tag=maths&tag=physics`). Characters that have a special meaning in URLs, such as spaces, `&` and `#`, must be **percent-encoded** inside a value: a space becomes `%20`, `&` becomes `%26`.

## Finding the server: DNS in depth

The host part of a URL is a name, but IP packets need an address. In [[networks-and-security/ip-and-dns]] you met the **Domain Name System** as the internet's phone book. It is not one book but a distributed, hierarchical database spread over millions of servers.

Domain names are read from the right. `www.example.org` lies inside `example.org`, which lies inside the **top-level domain** `org`, which lies inside the unnamed **root**. Each level **delegates** responsibility for the names below it: the root servers know which servers are responsible for `org`; the `org` servers know which servers are responsible for `example.org`; and those servers — the **authoritative** servers for the domain, run by its owner or their hosting company — know the address of `www.example.org`.

::: widget graph
nodes: root@2,3; org@0,2; uk@2,2; com@4,2; example@-0.5,1; wikipedia@0.5,1; ac@1.5,1; gov@2.5,1; shop@4,1; www@-1,0; mail@0,0
edges: root-org; root-uk; root-com; org-example; org-wikipedia; uk-ac; uk-gov; com-shop; example-www; example-mail
title: Part of the DNS hierarchy
caption: Each node is a label; a full domain name is read from a node up to the root, so the leftmost leaf is `www.example.org` and its neighbour is `mail.example.org`. Each parent delegates its children to their own name servers. Drag the nodes to tidy the tree, and find the path a resolver follows to learn the address of `www.example.org`: root, then `org`, then `example.org`.
:::

::: definition DNS resolution {#def-dns-resolution}
Your device does not search the hierarchy itself. It asks a **recursive resolver** (usually run by your internet provider, school or a public DNS service), which does the search on its behalf: it asks a **root server**, which refers it to the servers for the top-level domain; it asks one of those, which refers it to the domain's **authoritative** servers; it asks one of those, which gives the answer. Every answer comes with a **time to live** (TTL) saying how many seconds it may be **cached**; the resolver and your device keep answers for that long and do not ask again.
:::

DNS stores several kinds of **record**. The most common are `A` (an IPv4 address), `AAAA` (an IPv6 address), `CNAME` (this name is an alias for another name), `MX` (the mail servers for the domain) and `NS` (the name servers that a zone is delegated to).

::: example A lookup from an empty cache {#ex-dns-lookup}
A student's laptop needs the address of `www.example.org`, and neither the laptop nor the school's resolver has anything cached. List the questions and answers. Then explain what happens when a second student asks for the same name a minute later, if the answer's TTL is $3600$.
::: solution
| # | who asks | whom | question | answer |
|---|---|---|---|---|
| 1 | laptop | school resolver | address of `www.example.org`? | (resolver goes to work) |
| 2 | resolver | a root server | address of `www.example.org`? | "ask the `org` servers, at these addresses" |
| 3 | resolver | an `org` server | address of `www.example.org`? | "ask the `example.org` servers, at these addresses" |
| 4 | resolver | an `example.org` server | address of `www.example.org`? | `A 203.0.113.7`, TTL $3600$ |
| 5 | resolver | laptop | — | `203.0.113.7` |

The resolver stores the answer for $3600$ seconds (one hour), and also the referrals for `org` and `example.org`. When the second student asks a minute later, the resolver answers immediately from its cache, with no messages to any other server. That is why DNS can serve billions of devices: most questions are answered from a cache near the user, and the root servers are asked rarely. The price is that a change of address takes up to a TTL to reach everyone.
:::
:::

DNS questions are tiny and usually go over **UDP** to port $53$ ([[networks-advanced/tcp-ip-stack#def-udp]]); if no answer comes, the resolver simply asks again. Traditional DNS is not encrypted, so anyone on the path can see which names you look up; newer variants carry DNS over TLS or HTTPS for privacy.

## HTTP requests and responses

HTTP is an application-layer protocol in the client–server model: the client sends a **request**, the server sends back a **response**, and then the exchange is over. In HTTP/1.1, both are plain text — lines ending in a carriage return and line feed, `\r\n` — so you can read them with your own eyes.

::: definition HTTP request and response {#def-http}
An **HTTP request** consists of a **request line** — a **method**, the **path** (with any query) and the protocol version, such as `GET /timetable?year=10 HTTP/1.1` — then **header** lines of the form `Name: value`, then a blank line, then an optional **body** (for example the data from a form).

An **HTTP response** consists of a **status line** — the version, a three-digit **status code** and a short reason, such as `HTTP/1.1 200 OK` — then header lines, then a blank line, then the **body**: the HTML page, image, JSON data or other content requested.
:::

A minimal request for the timetable looks like this:

```text
GET /timetable?year=10 HTTP/1.1
Host: www.example.org
User-Agent: ExampleBrowser/1.0
Accept: text/html
Accept-Language: en-GB

```

The `Host` header is required in HTTP/1.1, because one server at one IP address often hosts many websites; it says which one is wanted. `Accept` and `Accept-Language` say what kinds of content and which languages the client prefers.

### A web server is a socket server

To see that there is nothing magic about HTTP, here is a web server written with the socket tools of the last chapter. It reads the request line, skips the headers, and writes a response by hand. It has three pages: a home page in HTML, a menu as JSON data, and an old address that **redirects** to the new one.

```python
import json, socketserver

MENU = {"monday": "pasta bake", "tuesday": "vegetable curry"}

def respond(path):
    """Return (status line, content type, body) for a requested path."""
    if path == "/":
        return "200 OK", "text/html", "<h1>Canteen</h1><p>See /api/menu</p>"
    if path == "/api/menu":
        return "200 OK", "application/json", json.dumps(MENU)
    if path == "/old-menu":
        return "301 Moved Permanently", "text/plain", "Moved to /api/menu"
    return "404 Not Found", "text/plain", "No such page: " + path

class WebHandler(socketserver.StreamRequestHandler):
    def handle(self):
        request_line = self.rfile.readline().decode("ascii").strip()   # e.g. GET / HTTP/1.1
        while self.rfile.readline() not in (b"\r\n", b"\n", b""):      # skip the headers
            pass
        method, path, version = request_line.split()
        status, ctype, body = respond(path)
        data = body.encode("utf-8")
        head = ("HTTP/1.1 " + status + "\r\n" +
                "Content-Type: " + ctype + "; charset=utf-8\r\n" +
                "Content-Length: " + str(len(data)) + "\r\n")
        if status.startswith("301"):
            head += "Location: /api/menu\r\n"
        head += "Connection: close\r\n\r\n"
        self.wfile.write(head.encode("ascii") + data)

socketserver.TCPServer.allow_reuse_address = True    # allow a quick restart
with socketserver.TCPServer(("127.0.0.1", 8765), WebHandler) as server:
    server.serve_forever()
```

Run it, then open `http://127.0.0.1:8765/` in a browser on the same computer: you will see the heading "Canteen". The browser cannot tell that this server is twenty lines of Python. Now let us be the browser ourselves, sending a request by hand over a socket and printing the raw response:

```python
import socket

request = ("GET /api/menu HTTP/1.1\r\n"
           "Host: 127.0.0.1:8765\r\n"
           "User-Agent: raw-example\r\n"
           "\r\n")
with socket.create_connection(("127.0.0.1", 8765)) as sock:
    sock.sendall(request.encode("ascii"))
    response = b""
    while True:                       # read until the server closes the connection
        chunk = sock.recv(4096)
        if not chunk:
            break
        response += chunk
print(response.decode("utf-8"))
```

Output:

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 54
Connection: close

{"monday": "pasta bake", "tuesday": "vegetable curry"}
```

`Content-Type` tells the client how to interpret the body; `Content-Length` says how many bytes of body follow, which is how the client knows where the response ends (the problem of message boundaries from [[networks-advanced/client-server-and-peer-to-peer]]); `Connection: close` says the server will close the connection afterwards. Real servers usually keep connections open for further requests, which saves a TCP and TLS handshake each time.

### Methods

The method says what the client wants done with the resource.

| method | meaning | body in request? | safe? | idempotent? |
|---|---|---|---|---|
| `GET` | send me the resource | no | yes | yes |
| `HEAD` | like `GET`, but only the headers | no | yes | yes |
| `POST` | here is data: process it (submit a form, create something new) | yes | no | no |
| `PUT` | store this as the resource at this path (create or replace) | yes | no | yes |
| `DELETE` | delete the resource | no | no | yes |

A **safe** method only reads; it should never change anything on the server. An **idempotent** method has the same effect whether it is done once or several times: putting the same file twice leaves one copy; deleting twice leaves it deleted. `POST` is neither — submitting an order twice may buy two things — which is why a browser warns you before re-sending a form.

### Status codes

The first digit of the status code gives its class.

| class | meaning | common codes |
|---|---|---|
| `1xx` | informational | `101 Switching Protocols` |
| `2xx` | success | `200 OK`, `201 Created`, `204 No Content` |
| `3xx` | redirection: look elsewhere | `301 Moved Permanently`, `302 Found`, `304 Not Modified` |
| `4xx` | client error: the request was wrong | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests` |
| `5xx` | server error: the server failed | `500 Internal Server Error`, `503 Service Unavailable` |

`401` means "you have not proved who you are" (sign in first); `403` means "I know who you are, and you are not allowed". `304 Not Modified` answers a request that said "send it only if it has changed since my cached copy", saving the body altogether. A program can classify any code by its first digit:

::: widget tracer
code: code = 404 | kind = code // 100 | if kind == 2: |     print("success") | elif kind == 3: |     print("redirection: look elsewhere") | elif kind == 4: |     print("client error: fix the request") | elif kind == 5: |     print("server error: try again later") | else: |     print("informational")
vars: code; kind
title: Classifying a status code
caption: Step through: `404 // 100` is $4$, so the program reports a client error. The tracer's program is fixed, but predict what it prints for $301$, $503$ and $101$ before checking your reasoning against the table — and notice why integer division by $100$ picks out the first digit.
:::

Python's `urllib.request` is a small HTTP client. It follows redirects by itself, and it raises an `HTTPError` for `4xx` and `5xx` responses:

```python
import json
import urllib.request, urllib.error

for path in ["/api/menu", "/old-menu", "/timetable"]:
    try:
        with urllib.request.urlopen("http://127.0.0.1:8765" + path) as reply:
            print(path, "->", reply.status, reply.url)
            menu = json.loads(reply.read())
            print("  Tuesday:", menu["tuesday"])
    except urllib.error.HTTPError as error:
        print(path, "->", error.code, error.reason)
```

Output, with our server running:

```text
/api/menu -> 200 http://127.0.0.1:8765/api/menu
  Tuesday: vegetable curry
/old-menu -> 200 http://127.0.0.1:8765/api/menu
  Tuesday: vegetable curry
/timetable -> 404 Not Found
```

::: example Following a redirect {#ex-redirect}
Explain the `/old-menu` line of output: the program asked for `/old-menu`, whose response is `301`, but it printed `200` and a different URL.
::: solution
The server answered `/old-menu` with `301 Moved Permanently` and the header `Location: /api/menu`. `urlopen` saw a redirect, so instead of returning that response it sent a **second** request, `GET /api/menu`, and returned the response to that one: `200 OK`, with `reply.url` set to the address it finally reached. Browsers do the same, which is how old links keep working after a website is reorganised. (A `301` tells clients and search engines that the move is permanent, so they may update their records; a `302` is a temporary redirect.)
:::
:::

::: quiz
A student's program sends a correct request for a page that exists, but the server's database has crashed. Which status code should the server send?
- [ ] `404 Not Found`
- [ ] `400 Bad Request`
- [x] `503 Service Unavailable` (or `500`)
- [ ] `200 OK` with an error message in the page
::: solution
The request was fine, so it is not a `4xx` (client) error; the fault is on the server's side, so the code is in the `5xx` class: `503` if the service is temporarily unavailable, or the general `500 Internal Server Error`. Sending `200 OK` with an error page is a common bad habit: programs and caches that read the status code will think everything worked.
:::
:::

## Statelessness and cookies

HTTP is **stateless**: each request is handled on its own, and the server does not automatically remember anything about earlier requests from the same browser. That keeps servers simple — any of a thousand servers behind a website can handle any request — but a website with a sign-in, a shopping basket or a saved preference needs to recognise you from one request to the next. The solution is the **cookie**.

::: definition Cookie {#def-cookie}
A **cookie** is a small piece of data, a `name=value` pair, that a server asks the browser to store by sending a `Set-Cookie` header in a response. The browser then sends it back in a `Cookie` header with every later request to the same site, until it expires. Attributes on `Set-Cookie` control it: `Max-Age` or `Expires` (how long to keep it; without one it is deleted when the browser closes), `Path` and `Domain` (which requests it is sent with), `Secure` (only send it over HTTPS), `HttpOnly` (scripts on the page may not read it) and `SameSite` (whether to send it with requests that start on other websites).
:::

A **session cookie** after signing in typically holds a long random **session identifier**. The server keeps a table mapping identifiers to accounts; the cookie itself contains no password or personal details, and the random value is useless to anyone who cannot guess it. Python's `http.cookies` module builds and reads cookie headers:

```python
from http.cookies import SimpleCookie

# What a server sends after a successful sign-in
jar = SimpleCookie()
jar["session"] = "k7Qz91xT"
jar["session"]["path"] = "/"
jar["session"]["secure"] = True
jar["session"]["httponly"] = True
jar["session"]["samesite"] = "Lax"
jar["theme"] = "dark"
jar["theme"]["max-age"] = 31536000          # one year, in seconds
print(jar.output())

# What the browser sends back on every later request to the same site
incoming = SimpleCookie("session=k7Qz91xT; theme=dark")
print({name: morsel.value for name, morsel in incoming.items()})
```

Output:

```text
Set-Cookie: session=k7Qz91xT; HttpOnly; Path=/; SameSite=Lax; Secure
Set-Cookie: theme=dark; Max-Age=31536000
{'session': 'k7Qz91xT', 'theme': 'dark'}
```

(A real session identifier would be much longer — at least $128$ random bits — so that it cannot be guessed.)

::: example A sign-in, step by step {#ex-session}
Describe the requests and responses when a student signs in to a homework website and then opens her homework list.
::: solution
1. `GET /login` — the server replies `200 OK` with the sign-in form.
2. `POST /login` with the username and password in the **body** (never in the URL, where it would be saved in the browser history and server logs). Over HTTPS, the body is encrypted. The server checks the password, creates a random session identifier, stores "this identifier belongs to this student, valid for two hours", and replies `302 Found` with `Location: /homework` and `Set-Cookie: session=…; Secure; HttpOnly`.
3. The browser follows the redirect: `GET /homework` with the header `Cookie: session=…`. The server looks up the identifier, finds the student, and replies `200 OK` with *her* homework list.
4. Every later request carries the same cookie. When she signs out, the server deletes the identifier from its table, so the cookie no longer works even if someone copied it.
:::
:::

Cookies can also follow people. A cookie set by an advertising company whose content appears on many websites (a **third-party cookie**) is sent to that company from every site that includes it, letting it build a picture of a person's browsing. That is why the law in the UK and the EU requires websites to ask for consent before setting cookies that are not essential to the service, and why browsers increasingly restrict third-party cookies. Clearing your cookies signs you out of websites and removes this tracking information.

## Web APIs and JSON

Not every HTTP response is a page for people to read. A **web API** (application programming interface) is a set of URLs that return **data** for programs: a weather service, a bus timetable, a school's lunch menu. The most common format is **JSON** (JavaScript Object Notation), a text format for objects (`{"name": value}`), arrays (`[…]`), strings, numbers, `true`, `false` and `null` — the same shapes as Python's dictionaries, lists, strings, numbers, `True`, `False` and `None`. Many APIs follow the **REST** style, in which each URL names a resource and the HTTP methods act on it: `GET /api/homework/17` to read item $17$, `POST /api/homework` to create a new one, `PUT /api/homework/17` to replace it and `DELETE /api/homework/17` to remove it.

::: example Reading JSON {#ex-json}
Predict the output, then explain the types.

```python
import json

text = '{"day": "monday", "dishes": ["pasta bake", "salad"], "price": 2.5, "vegetarian": true}'
meal = json.loads(text)
print(meal["dishes"][1], len(meal["dishes"]), meal["price"] * 2, meal["vegetarian"])
print(type(meal), type(meal["dishes"]))
print(json.dumps({"ok": False, "count": None, "day": meal["day"]}))
```
::: solution
Output:

```text
salad 2 5.0 True
<class 'dict'> <class 'list'>
{"ok": false, "count": null, "day": "monday"}
```

`json.loads` turns the JSON text into Python values: the object becomes a `dict`, the array a `list`, `2.5` a `float` and `true` the Python `True`. `json.dumps` goes the other way, turning `False` into `false` and `None` into `null`. JSON strings must use double quotes, which is why the whole text is in single quotes in Python.
:::
:::

## HTTPS

Plain HTTP travels as readable text. Anyone who can see the packets — on a shared Wi-Fi network, at an internet provider, at any router on the path — can read the pages, the form data and the cookies, and could even change them. **HTTPS** is HTTP sent through a **TLS** connection ([[networks-advanced/encryption-and-keys]]). It adds three guarantees:

- **Confidentiality**: the requests and responses, including the path, headers, cookies and bodies, are encrypted. An observer can still see which server you connected to and roughly how much data flowed, but not what was said.
- **Integrity**: any change to the data in transit is detected.
- **Authentication**: the server proves, with a **certificate**, that it really is the owner of the domain in the address bar, so you are not talking to an impostor.

HTTPS uses port $443$. As of 2026, the great majority of web pages are loaded over HTTPS, and browsers mark plain-HTTP pages as "not secure".

::: warning The padlock does not mean "this site is safe"
The padlock (or the `https` in the address) means that your connection is encrypted and that you are talking to the genuine owner of **that domain name**. It says nothing about whether the owner is honest. A fake shop or a phishing page that copies a bank's design can have a perfectly valid certificate for its own look-alike domain — and most do. Check the domain name itself, be suspicious of links in unexpected messages, and remember that "secure connection" means the conversation is private, not that the other person is trustworthy.
:::

::: history
Tim Berners-Lee, a software engineer at CERN, proposed a system of linked documents in March 1989. By the end of 1990 he had written the first web server, the first browser and the first versions of HTML and HTTP; the web was made available outside CERN in August 1991, and in 1993 CERN put the web software in the public domain. HTTP/1.0 was documented in 1996 and HTTP/1.1, which added the `Host` header and persistent connections, in 1997. Cookies were invented in 1994 by Lou Montulli at Netscape, originally to remember the contents of shopping baskets. HTTP/2 (2015) sends requests and responses in binary frames and interleaves many of them over one connection, and HTTP/3 (2022) runs over QUIC on UDP. Both keep the same methods, headers and status codes, which is why the text form in this chapter is still the right way to understand HTTP.
:::

## Where this leads

The `S` in HTTPS rests on the ideas of the next chapter, [[networks-advanced/encryption-and-keys]]: how two computers that have never met can agree on a secret key while everyone listens, and how a certificate proves who a server is. Web servers face attacks through every input they accept — URLs, forms, cookies, headers — which [[networks-advanced/network-security]] addresses. How web pages themselves are built, with HTML, CSS and JavaScript, is the subject of [[web-pages]], and the full university treatment of the application layer is in [Computer Science Atlas: the application layer](/a/cs/lesson.php?c=networks&l=application-layer).

::: summary
- Loading a page: parse the **URL** (scheme, host, port, path, query, fragment), look up the host in **DNS**, open a **TCP** connection, set up **TLS** for HTTPS, send an **HTTP request**, receive the **response**, then fetch every resource the page refers to.
- **DNS** is a distributed hierarchy: a recursive resolver asks a root server, then a top-level-domain server, then the domain's authoritative server; answers are **cached** for their TTL.
- An HTTP **request** is a method, path and version, headers, a blank line and an optional body; a **response** is a status line, headers, a blank line and a body. A web server is a socket server that speaks this format.
- **Methods**: `GET` (safe), `POST`, `PUT`, `DELETE`, `HEAD`. **Status codes**: `2xx` success, `3xx` redirect, `4xx` client error, `5xx` server error.
- HTTP is **stateless**; **cookies** (`Set-Cookie`, then `Cookie` on every later request) let a server recognise a browser, for example with a random session identifier.
- **Web APIs** return data, usually **JSON**, to programs. **HTTPS** = HTTP over TLS: confidentiality, integrity and server authentication — but not a guarantee that the site is honest.
:::

## Exercises

::: exercise Parts of a URL {level=1}
For `http://library.example.org:8080/search?q=networks&page=2#results`, give the scheme, host, port, path, query and fragment. Which part is not sent to the server?
::: solution
Scheme `http`; host `library.example.org`; port $8080$ (not the default $80$, so it must be written); path `/search`; query `q=networks&page=2`; fragment `results`. The fragment is not sent: the browser keeps it and scrolls to the part of the page called `results`.
:::
:::

::: exercise Status codes {level=1}
Which status code is most appropriate? (a) The page was found and is being sent. (b) The page has moved permanently to a new address. (c) The user is signed in but asks for a page only teachers may see. (d) The address does not exist on this server. (e) A program has sent $500$ requests in a minute and the server refuses more for now.
::: solution
(a) `200 OK`. (b) `301 Moved Permanently`, with a `Location` header. (c) `403 Forbidden` — the server knows who the user is, and they are not allowed (`401` would mean they have not signed in). (d) `404 Not Found`. (e) `429 Too Many Requests`.
:::
:::

::: exercise Counting requests {level=1 check="16"}
A web page's HTML refers to $2$ stylesheets, $1$ script and $12$ images, all on the same server. Nothing is cached. How many HTTP requests does the browser send to load the whole page, including the page itself? (Enter the number.)
::: solution
$1$ (the HTML page) $+ 2 + 1 + 12 = 16$ requests. With persistent connections they can all travel over one or a few TCP connections, and with HTTP/2 over a single connection, interleaved; but there are still $16$ request–response pairs. On a second visit, many of them may be answered from the browser's cache, or with `304 Not Modified`.
:::
:::

::: exercise Write the request {level=2}
Write the HTTP/1.1 request a browser sends (request line and the `Host` header; you may add others) to load `https://www.example.org/news/today?lang=en`. Then explain why the `Host` header is needed even though the browser has already looked up the server's IP address.
::: solution
```text
GET /news/today?lang=en HTTP/1.1
Host: www.example.org
Accept: text/html

```

(followed by a blank line; over HTTPS this whole text is sent inside the TLS connection to port $443$).

Many websites can share one IP address — a hosting company may run thousands of sites on one server. The IP address only gets the request to the machine; the `Host` header tells the web server **which** of its websites the request is for. Without it, the server could not tell a request for `www.example.org/news/today` from a request for `/news/today` on another site it hosts.
:::
:::

::: exercise Cookies in flight {level=2}
A website's response includes `Set-Cookie: basket=b91x; Path=/; Max-Age=3600` and `Set-Cookie: lang=fr`. (a) Which cookies does the browser send with its next request to the same site, and in what header? (b) What happens to each cookie when the user closes the browser and returns two days later? (c) Why should a site not store the user's name and address in a cookie?
::: solution
(a) Both: `Cookie: basket=b91x; lang=fr`.

(b) `lang` has no `Max-Age` or `Expires`, so it is a session cookie and is deleted when the browser closes. `basket` lasts $3600$ seconds (one hour), so after two days it has expired too. Neither is sent.

(c) Cookies are stored on the user's device and sent with every request; anyone with access to the device, or any script on the page if `HttpOnly` is not set, could read them, and over plain HTTP they would travel in readable form. The user could also edit them. Personal data should stay on the server, with the cookie holding only a random identifier that points to it.
:::
:::

::: exercise A JSON API {level=2}
An API returns this JSON for `GET /api/clubs`:

```text
{"clubs": [{"name": "Chess", "day": "Tue", "places": 4},
           {"name": "Robotics", "day": "Thu", "places": 0},
           {"name": "Choir", "day": "Tue", "places": 12}]}
```

Write a Python program that parses it (paste it into a string) and prints the names of the Tuesday clubs that still have places, then the total number of places left in all clubs.
::: solution
```python
import json

text = '''{"clubs": [{"name": "Chess", "day": "Tue", "places": 4},
           {"name": "Robotics", "day": "Thu", "places": 0},
           {"name": "Choir", "day": "Tue", "places": 12}]}'''
data = json.loads(text)

for club in data["clubs"]:
    if club["day"] == "Tue" and club["places"] > 0:
        print(club["name"])
print("Places left:", sum(club["places"] for club in data["clubs"]))
```

Output:

```text
Chess
Choir
Places left: 16
```
:::
:::

::: exercise Rejecting other methods {level=3}
The web server in this chapter ignores the method: it answers `POST /api/menu` exactly like `GET /api/menu`, and a request line that does not have three parts crashes the handler with a `ValueError`. Change it so that (a) a request line without exactly three words gets `400 Bad Request`, and (b) any method other than `GET` gets `405 Method Not Allowed` with the header `Allow: GET`. Show what `urllib` reports for a `POST`.
::: solution
Replace the two lines that split the request line and call `respond` by

```python
        parts = request_line.split()
        if len(parts) != 3:
            status, ctype, body = "400 Bad Request", "text/plain", "Malformed request line"
        elif parts[0] != "GET":
            status, ctype, body = "405 Method Not Allowed", "text/plain", "Only GET is allowed"
        else:
            status, ctype, body = respond(parts[1])
```

and after the `Location` lines add

```python
        if status.startswith("405"):
            head += "Allow: GET\r\n"
```

Testing with

```python
import urllib.request, urllib.error

req = urllib.request.Request("http://127.0.0.1:8765/api/menu", data=b"day=friday", method="POST")
try:
    urllib.request.urlopen(req)
except urllib.error.HTTPError as e:
    print(e.code, e.reason, e.headers["Allow"])
```

prints `405 Method Not Allowed GET`, and a raw request `HELLO` receives `HTTP/1.1 400 Bad Request` with the body `Malformed request line`. A server should never crash, or behave unpredictably, because a client sent something unexpected: it should say clearly what was wrong.
:::
:::

::: exercise Safe and idempotent {level=3}
(a) A school website lets teachers delete a homework task by visiting `GET /homework/delete?id=17`. Explain two things that could go wrong because `GET` is used. (b) A phone app sends `POST /api/orders` to buy a lunch, but the connection drops before the response arrives. The app does not know whether the order was placed. Why is it unsafe simply to send the request again, and how could the API be designed so that retrying is safe?
::: solution
(a) `GET` is meant to be **safe**, and software everywhere assumes it is. A browser may **prefetch** links on a page to make them load faster, a search engine's crawler or a link-checking tool may follow every link it finds, and a link might be clicked from an email or opened again from the browser history — each of which would delete homework without anyone intending it. Also, the action ends up in browser histories and server logs as a plain link that anyone could visit again. Deletion should use `DELETE` (or `POST` from a form), and the server should check the teacher's session and permissions.

(b) `POST` is not idempotent: if the first request *did* reach the server and only the response was lost, sending it again orders a second lunch. One design is for the app to create a unique **order identifier** first and send it with the order (for example `PUT /api/orders/<id>`, or a `POST` carrying an "idempotency key" header). The server stores the identifier with each order; if a request with the same identifier arrives again, it returns the result of the original order instead of creating a new one. Then the app can retry as often as necessary.
:::
:::
