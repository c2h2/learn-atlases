Your class is building a quiz app for revision. Everyone plays on their own phone, answers appear on everyone's screen, and there is a scoreboard. Where should the scoreboard live? One design puts it on a single computer — a **server** — that every phone connects to: phones send answers to the server, the server updates the scores and sends them back out. Another design has no central computer at all: the phones connect to each other and pass the answers around, each keeping its own copy of the scoreboard. Both can work. They behave very differently when thirty people join, when the teacher's laptop crashes, or when someone tries to cheat.

These two designs are the **client–server** and **peer-to-peer** models, and almost every networked program is built on one of them or a mixture. This chapter compares them, with real examples and a calculation that shows when each one scales better. Then we write networked programs ourselves: a client and a server in Python that talk over TCP using **sockets**, the programming interface to the transport layer from [[networks-advanced/tcp-ip-stack]], and a small protocol of our own with requests, replies and errors. Everything runs on your own computer, talking to itself through the address `127.0.0.1`.

## Two ways to organise a networked program

::: definition Client–server model {#def-client-server}
In the **client–server model**, one program, the **server**, runs continuously at a known address and port, waiting for requests; it provides a service and usually holds the shared data. Other programs, the **clients**, start the conversation: each connects to the server, sends **requests** and receives **responses**. Clients do not talk to each other directly. "Server" and "client" are **roles** of programs; the computer that runs a server program is also called a server.
:::

::: definition Peer-to-peer model {#def-p2p}
In the **peer-to-peer** (P2P) model, every participant, a **peer**, is both a client and a server: it requests resources from other peers and provides resources to them. There is no central computer that every request must pass through; the peers together form an **overlay network**, a network of connections between programs running on top of the internet.
:::

The web, email, online banking, school management systems, cloud storage and most online games are client–server. File-sharing systems such as BitTorrent, the networks behind cryptocurrencies, and the direct audio and video streams in many video-call apps are peer-to-peer. Many real systems are **hybrids**: a chat or call app might use a central server to sign you in and to find your friend's current address, then send the call's audio directly between the two devices.

| | client–server | peer-to-peer |
|---|---|---|
| where data is kept | centrally, on the server | spread across the peers |
| control and security | one place to manage access, back up data and apply updates | each peer manages itself; harder to control what is shared or to check who is honest |
| single point of failure | yes: if the server fails, nobody is served (unless it is replicated) | no: peers leaving or failing do not stop the others |
| cost | the provider pays for servers and bandwidth, which grow with the number of users | the users' own devices and connections provide the capacity |
| scaling | the server's capacity must grow with demand | each new peer adds capacity as well as demand |
| finding things | ask the server | must be searched for or looked up across the peers |
| typical uses | web, email, banking, school systems, multiplayer games | large file distribution, some video calls, blockchains |

A school network is a good example of why client–server is the usual choice for organisations: the network manager can control accounts and permissions on one server, back up everyone's work in one place, and install updates once. A peer-to-peer network of school laptops sharing each other's folders would be cheaper to set up, but every machine would need managing, nobody could be sure which copy of a file was the latest, and work would vanish when its laptop was switched off.

::: warning "Peer-to-peer means there are no servers"
Most peer-to-peer systems still use some servers: to help a new peer find others when it first starts, to sign users in, or (in BitTorrent) a **tracker** that lists which peers have a file. What makes a system peer-to-peer is that the main work — here, transferring the file — happens directly between peers. The opposite mistake is to think a "server" must be a special, powerful machine: a server is a role. Your laptop can run a server program, as it will later in this chapter.
:::

## Which scales better?

Suppose a game company releases a $1$ GB update, which $N$ players all want at once. How long does it take before everyone has it? Let us measure sizes in megabits: $F = 8000$ Mb (since $1$ GB $= 8000$ Mb). The company's server can upload at $u_s = 1000$ megabits per second; each player can download at $d = 100$ Mb/s and upload at $u = 20$ Mb/s.

::: theorem Minimum distribution time {#thm-distribution-time}
For a file of size $F$ sent to $N$ receivers, with server upload rate $u_s$ and receivers that each download at rate $d$ and upload at rate $u$:

- with **client–server** distribution, the time is at least
$$
T_{cs} = \max\!\left(\frac{NF}{u_s},\ \frac{F}{d}\right);
$$ {#eq-t-cs}
- with **peer-to-peer** distribution, the time is at least
$$
T_{p2p} = \max\!\left(\frac{F}{u_s},\ \frac{F}{d},\ \frac{NF}{u_s + Nu}\right).
$$ {#eq-t-p2p}
:::

::: proof
**Client–server.** The server must upload $N$ complete copies, $NF$ bits, at no more than $u_s$ bits per second, which takes at least $NF / u_s$ seconds. Also, each client must download $F$ bits at no more than $d$, which takes at least $F/d$. The time is at least the larger of the two.

**Peer-to-peer.** The file starts only on the server, so at least one complete copy must leave the server: at least $F/u_s$. Each peer must still download $F$ bits: at least $F/d$. Finally, in total $NF$ bits must be *received*, and every bit received was uploaded by someone — the server or a peer — so they share a total upload rate of $u_s + Nu$; that takes at least $NF / (u_s + Nu)$. The time is at least the largest of the three. (With a good scheme of passing pieces from peer to peer, the time comes close to this bound.)
:::

The difference is in the last term. In client–server the server's work grows in proportion to $N$, so the time does too. In peer-to-peer, every new peer brings $u$ more upload capacity with it, and $NF/(u_s + Nu)$ never exceeds $F/u$, however large $N$ becomes.

```python
F = 8000          # file size in megabits (1 GB)
us = 1000         # server upload speed, megabits per second
u = 20            # each peer's upload speed
d = 100           # each peer's download speed

print("     N   client-server (s)   peer-to-peer (s)")
for N in [10, 100, 1000, 10000]:
    t_cs = max(N * F / us, F / d)
    t_p2p = max(F / us, F / d, N * F / (us + N * u))
    print(f"{N:6} {t_cs:18.0f} {t_p2p:18.0f}")
```

Output:

```text
     N   client-server (s)   peer-to-peer (s)
    10                 80                 80
   100                800                267
  1000               8000                381
 10000              80000                398
```

With $10$ players both designs are limited by the players' own download speed ($8000/100 = 80$ seconds). With $10\,000$ players the server alone would need $80\,000$ seconds — over $22$ hours — while peer-to-peer stays under $F/u = 400$ seconds, less than seven minutes.

::: widget plot
f: max(8x, 80); max(8000x/(1000 + u x), 80, 8)
x: 1, 1000
y: 0, 2000
sliders: u=20:5:100:5
labels: client–server; peer-to-peer
title: Time for every player to get a 1 GB file (seconds)
caption: The horizontal axis is the number of players $N$; the vertical axis is the minimum time in seconds from [[#eq-t-cs]] and [[#eq-t-p2p]], with $u_s = 1000$ and $d = 100$ Mb/s. The client–server line rises without limit; the peer-to-peer curve levels off below $8000/u$. Drag the slider $u$ (each peer's upload speed): what happens to the peer-to-peer curve when players have faster uploads, and why does the client–server line not change?
:::

This is why game companies and Linux distributions have used peer-to-peer to deliver very large files, and why the biggest client–server services do not really run on one server: they spread copies of their content over thousands of servers around the world (a **content delivery network**), adding server capacity where peer-to-peer would add peers.

::: example Choosing a model {#ex-choose-model}
Recommend a model, with reasons, for: (a) a school's system for storing coursework; (b) sending a $4$ GB video from a film club to $300$ members as quickly and cheaply as possible; (c) a video call between two friends.
::: solution
(a) **Client–server.** Coursework must be backed up, protected by passwords and permissions, and available even when the student's own computer is off. A central server makes all of this manageable in one place, and teachers can find work in a known location.

(b) **Peer-to-peer** (or a hybrid). Sending $300$ copies from one server needs $300 \times 4$ GB $= 1.2$ TB of upload from the club, which is slow and costly; with peer-to-peer, members who already have pieces pass them on, sharing the load. A server is still useful to list who is taking part — and the club should make sure it has the right to share the video.

(c) A **hybrid**. A server signs the friends in and helps them find each other's addresses (which may be hidden behind NAT); the audio and video then go directly between the two devices where possible, which reduces delay and the provider's costs. If a direct path cannot be made, the app falls back to relaying through a server.
:::
:::

## Programming with sockets

A program reaches the transport layer through **sockets** ([[networks-advanced/tcp-ip-stack#def-port]]). The steps are the same in almost every language, because they come from the same design: the "Berkeley sockets" interface of the early 1980s.

::: algorithm TCP server and client with sockets {#alg-sockets}
```text
SERVER                                    CLIENT
s ← new TCP socket
bind s to (address, port)
listen on s
LOOP
    conn ← accept a connection on s       c ← new TCP socket
        // waits until a client connects  connect c to (server address, port)
    data ← receive from conn              send request on c
    send reply on conn                    reply ← receive from c
    close conn                            close c
ENDLOOP
```
`accept` and `receive` **block**: the program waits at that line until something happens. `accept` returns a **new** socket for each client, so the listening socket stays free for the next one.
:::

Here is a complete server that receives a message, replies with the same text in capital letters, and stops after serving two clients. It listens on `127.0.0.1`, the **loopback** address, which means "this computer": nothing leaves your machine, and other computers cannot connect. Port $50007$ is just a free high number.

```python
import socket

HOST, PORT = "127.0.0.1", 50007       # this computer only; a port nobody else is using

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as listener:
    listener.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    listener.bind((HOST, PORT))
    listener.listen()
    print("Server listening on port", PORT)
    for _ in range(2):                         # serve two clients, then stop
        conn, (client_ip, client_port) = listener.accept()
        with conn:
            print("Connection from", client_ip)
            data = conn.recv(1024)             # wait for up to 1024 bytes
            print("Received:", data)
            conn.sendall(data.upper())         # reply: the same text in capitals
    print("Server finished")
```

`AF_INET` means IPv4 and `SOCK_STREAM` means TCP (a UDP socket would be `SOCK_DGRAM`). The `setsockopt` line lets you restart the server straight away on the same port. And here is the client:

```python
import socket

with socket.create_connection(("127.0.0.1", 50007)) as sock:
    sock.sendall("meet me at the park".encode("utf-8"))   # str -> bytes
    reply = sock.recv(1024)
    print("Reply:", reply.decode("utf-8"))                 # bytes -> str
```

Save them as `server.py` and `client.py`. Start the server in one terminal window, then run the client twice in another.

```console
$ python3 client.py
Reply: MEET ME AT THE PARK
$ python3 client.py
Reply: MEET ME AT THE PARK
```

Meanwhile the server's window shows:

```text
Server listening on port 50007
Connection from 127.0.0.1
Received: b'meet me at the park'
Connection from 127.0.0.1
Received: b'meet me at the park'
Server finished
```

If you run the client when the server is not running, `create_connection` fails with `ConnectionRefusedError: [Errno 111] Connection refused` (the error number may differ on Windows or macOS): the operating system answered the client's `SYN` with a reset, because nothing was listening on that port.

::: example Bytes, not strings {#ex-bytes}
Why does the client call `.encode("utf-8")` before sending, and why does the server print `b'meet me at the park'` with a `b` in front?
::: solution
A network carries **bytes**, not Python strings: TCP delivers a stream of 8-bit values and knows nothing about characters. So a string must be **encoded** into bytes before sending — UTF-8 is the standard encoding ([[data-representation/characters-and-unicode]]) — and bytes must be **decoded** back into a string after receiving. The server never decodes, so `data` is a `bytes` object, which Python prints as `b'…'`. The `bytes` type has its own `upper` method, which is why `data.upper()` works without decoding. If the client tried `sock.sendall("hello")` with a string, Python would stop with

```text
TypeError: a bytes-like object is required, not 'str'
```
:::
:::

::: warning One `recv` is not one message
TCP is a **stream** of bytes, not a sequence of messages. A single `send` of $5000$ bytes might arrive as several pieces, and two quick sends might arrive together in one `recv`. Our first server gets away with a single `recv(1024)` because its messages are tiny and the connection is local, but a real program must decide **where each message ends**: by ending every message with a newline, by sending its length first, or by closing the connection after it. The next program uses newlines.
:::

## Designing a protocol

Two programs can only talk if they agree on the **format and meaning** of their messages — they need an application-layer protocol. Let us design one for a canteen menu service.

- The client sends one **request** per line: `MENU <day>` to ask for a day's menu, or `BYE` to finish.
- The server answers each request with one line: `OK <text>` on success, or `ERR <reason>` if it cannot.

Status words like `OK` and `ERR` at the start make replies easy for programs to check; the rest of the line is for humans. Real protocols such as SMTP and HTTP ([[networks-advanced/the-web-and-http]]) are built in exactly this way, with numbers instead of words.

Python's `socketserver` module handles the listening and accepting for us. A **threading** server runs each client's conversation in its own thread, so a slow client does not hold up the others.

```python
import socketserver

MENU = {"monday": "pasta bake", "tuesday": "vegetable curry", "wednesday": "fish and chips"}

class MenuHandler(socketserver.StreamRequestHandler):
    def handle(self):                                  # runs once per connected client
        for line in self.rfile:                        # one request per line
            words = line.decode("utf-8").split()
            if words == ["BYE"]:
                self.wfile.write(b"OK goodbye\n")
                break
            elif len(words) == 2 and words[0] == "MENU" and words[1] in MENU:
                reply = "OK " + MENU[words[1]]
            elif len(words) == 2 and words[0] == "MENU":
                reply = "ERR no menu for " + words[1]
            else:
                reply = "ERR unknown request"
            self.wfile.write((reply + "\n").encode("utf-8"))

with socketserver.ThreadingTCPServer(("127.0.0.1", 50008), MenuHandler) as server:
    server.serve_forever()                             # stop it with Ctrl+C
```

The client sends four requests over one connection and reads each reply line:

```python
import socket

requests = ["MENU tuesday", "MENU saturday", "LUNCH please", "BYE"]

with socket.create_connection(("127.0.0.1", 50008)) as sock:
    replies = sock.makefile("r", encoding="utf-8")     # read the replies line by line
    for request in requests:
        sock.sendall((request + "\n").encode("utf-8"))
        print(request, "->", replies.readline().strip())
```

Output of the client, with the server running:

```text
MENU tuesday -> OK vegetable curry
MENU saturday -> ERR no menu for saturday
LUNCH please -> ERR unknown request
BYE -> OK goodbye
```

::: example Why the server checks everything {#ex-protocol-checks}
The server checks the number of words and the command before using them. What would go wrong with this shorter version of the main branch, and which requests would trigger it?

```python
reply = "OK " + MENU[words[1]]
```
::: solution
A client can send anything, so the server must treat every request as untrusted. With the shorter version:

- `MENU saturday` raises `KeyError: 'saturday'`, because there is no such key.
- `BYE now` or `HELLO` (one word, or a wrong command) would be treated as a menu request; `HELLO` alone raises `IndexError`, because `words[1]` does not exist.
- An empty line gives `words == []`, and `words[1]` raises `IndexError` again.

In each case the exception ends the handler: that client's connection is dropped with no explanation. (The threading server keeps running for other clients, but a simpler server could crash completely, taking the service down for everyone.) Checking the request first and replying `ERR …` keeps the conversation going and tells the client what was wrong. Validating every input that arrives over a network is also a central security rule, as we will see in [[networks-advanced/network-security]].
:::
:::

::: quiz
In the socket server, which call waits until a new client connects and returns a new socket for talking to it?
- [ ] `bind`
- [ ] `listen`
- [x] `accept`
- [ ] `recv`
::: solution
`bind` attaches the socket to an address and port; `listen` marks it as willing to accept connections (the operating system then completes handshakes and queues them); `accept` takes the next connection from the queue — waiting if there is none — and returns a new socket for that client. `recv` waits for data on a connection that already exists.
:::
:::

## How peer-to-peer systems work

A peer-to-peer system has to solve two problems that a client–server system gets for free: **finding** which peer has what, and **trusting** data that arrives from strangers.

### Finding things

Early file-sharing systems used three approaches, and modern ones combine them.

- **A central index.** A server keeps a list of which peers have which files; the files themselves move directly between peers. This is simple and fast, but the index is a single point of failure.
- **Flooding.** A peer asks its neighbours, which ask their neighbours, and so on — a breadth-first search ([[algorithms-2/graph-search]]) of the overlay network. A **hop limit**, like IP's TTL, stops the query spreading across the whole network; the price is that a file held only by a distant peer may not be found.
- **Distributed hash tables.** Every file and every peer is given a number by a hash function, and each peer is responsible for the files whose numbers are close to its own. A peer can find who is responsible for a file in a small number of steps — about $\log_2 N$ for $N$ peers — by asking peers whose numbers are ever closer to the target. Modern BitTorrent clients use one to find peers without a tracker.

::: widget graph
nodes: You@0,1; A@1,2; B@1,0; C@2,2; D@2,0.6; E@2,-0.6; F@3,1.5; G@3,0; H@4,1
edges: You-A; You-B; A-C; A-D; B-D; B-E; C-F; D-F; D-G; E-G; F-H; G-H
algorithm: bfs
start: You
caption: A small peer-to-peer overlay. A flooded search from "You" spreads exactly like breadth-first search: your neighbours first (distance $1$), then theirs (distance $2$), and so on. Step through and note each peer's distance $d$. If the query carries a hop limit of $2$, which peers are never asked? If only peer H has the file you want, what is the smallest hop limit that finds it?
:::

### Sharing big files: BitTorrent

BitTorrent, the best-known peer-to-peer protocol, splits a file into many small **pieces** (commonly a few hundred kilobytes each). A small metadata file lists the pieces with a **hash** of each one ([[networks-advanced/encryption-and-keys]]). A peer downloads different pieces from different peers at the same time and, as soon as it has a piece, offers it to others — so even peers that are still downloading are uploading. Two rules make the swarm efficient: peers ask first for the **rarest** pieces, so that no piece is in danger of disappearing, and a peer gives most upload capacity to the peers that give most back to it ("tit for tat"), which rewards sharing.

The hashes solve the trust problem. A piece from a stranger might be damaged, or deliberately replaced by something else; the receiving peer computes the piece's hash and compares it with the one in the metadata file, throwing the piece away if they differ. As long as the metadata came from a trustworthy source, every piece can be checked, whoever sent it.

::: example Hops to the file {#ex-flood}
In the overlay of the figure, you flood a query with a hop limit of $3$. The file is held by peers F and H. Which of them receive the query, and how many peers receive it in total (not counting you)?
::: solution
Breadth-first distances from You: A and B at $1$; C, D and E at $2$; F and G at $3$; H at $4$. A hop limit of $3$ reaches everyone at distance $1$, $2$ or $3$: A, B, C, D, E, F, G — $7$ peers. F receives the query and replies; H, at distance $4$, does not. Raising the limit to $4$ would reach H too, at the cost of more messages — in a large overlay, each extra hop can multiply the number of messages.
:::
:::

::: application Peer-to-peer is a technology, not a crime
Peer-to-peer file sharing became famous through the sharing of music and films without the copyright holders' permission, which is illegal in the UK, China and most other countries. But the technology itself is lawful and widely used for legitimate purposes: distributing free software and open data, games updates, and research datasets. The question to ask, as with any tool, is whether you have the right to share what you are sharing — and, because files from unknown peers can carry malware, whether the source is trustworthy.
:::

::: history
In the 1960s and 1970s, people used **terminals** connected to a single central computer, which did all the work. As cheaper computers spread through offices in the 1980s, work was split: desktop computers ran the interface and powerful shared machines ran the database — the arrangement that came to be called client–server. Programs could talk across networks through the **Berkeley sockets** interface, released with the 4.2BSD version of Unix in 1983 and copied by almost every operating system since; the Python programs in this chapter use the same calls. Peer-to-peer burst into public view in 1999 with Napster, written by the student Shawn Fanning, which kept a central index of the music files on its users' computers; legal action over copyright closed the original service in 2001. In the same year Bram Cohen designed BitTorrent, whose piece-by-piece swarming made it practical to distribute very large files from ordinary home connections.
:::

## Where this leads

The most important client–server system of all is the World Wide Web. In [[networks-advanced/the-web-and-http]] the client is a browser, the server is a web server, and the protocol — HTTP — is a text protocol of requests and status-coded replies, built just like our menu protocol. Every server we write is also something that strangers can send data to, which is why [[networks-advanced/network-security]] spends time on validating input. And [[networks-advanced/cloud-computing]] looks at where the world's servers now run. The university treatment of sockets is in [Computer Science Atlas: sockets](/a/cs/lesson.php?c=networks&l=sockets), and of systems built from many cooperating computers in [Computer Science Atlas: distributed systems](/a/cs/lesson.php?c=distributed-systems&l=system-models).

::: summary
- In the **client–server** model a server waits at a known address and port and clients send it requests; data and control are central, but the server is a single point of failure and its load grows with the number of clients.
- In the **peer-to-peer** model each peer is both client and server; capacity grows with the number of peers and there is no single point of failure, but finding data, controlling access and trusting peers are harder. Many systems are hybrids.
- Distributing a file to $N$ receivers takes at least $NF/u_s$ client–server but at most about $F/u$ peer-to-peer for large $N$ ([[#thm-distribution-time]]).
- A TCP **server** creates a socket, binds it to an address and port, listens and accepts connections; a **client** connects, sends and receives. Data on the network is **bytes**: encode strings before sending and decode after receiving.
- TCP is a byte stream: an application protocol must mark where messages end (for example with newlines) and must check every request it receives.
- Peer-to-peer systems find data with a central index, flooding (a BFS with a hop limit) or distributed hash tables; BitTorrent swaps pieces between peers and checks each piece's hash.
:::

## Exercises

::: exercise Which model? {level=1}
Say whether each system is client–server, peer-to-peer or a hybrid, with a reason: (a) reading email in a web browser; (b) BitTorrent; (c) a multiplayer game where players join a match hosted by the game company; (d) a messaging app where a server signs you in but calls go directly between phones.
::: solution
(a) Client–server: the browser (client) requests messages from the email provider's servers, which store them. (b) Peer-to-peer: peers download pieces from each other and upload pieces to each other (with a tracker or DHT only to find peers). (c) Client–server: every player's game sends its moves to the company's match server, which decides what happens and sends the state back. (d) Hybrid: the sign-in and finding the other person use a server, the call itself is peer-to-peer.
:::
:::

::: exercise Connections in a full mesh {level=1 check="45"}
In a small peer-to-peer game, every one of $10$ players opens a direct connection to every other player. How many connections are there in total? (Enter the number.)
::: solution
Each of the $10$ players connects to $9$ others, giving $10 \times 9 = 90$ ends of connections; each connection has two ends, so there are $90 / 2 = 45$ connections. In general $n$ peers need $n(n-1)/2$ connections, which grows like $n^2$ — one reason large P2P systems connect each peer to only a few others, and why a client–server game with $n$ players needs only $n$ connections.
:::
:::

::: exercise Order the calls {level=1}
Put these server steps in the right order and say which one makes the program wait for a client: `listen`, `recv`, create the socket, `accept`, `bind`, `sendall`, `close`.
::: solution
Create the socket → `bind` → `listen` → `accept` → `recv` → `sendall` → `close`. `accept` waits until a client connects (and `recv` then waits until that client sends data).
:::
:::

::: exercise Distribution time {level=2 check="2000"}
A school wants to send a $500$ MB video ($F = 4000$ megabits) to $500$ laptops. The school server uploads at $u_s = 1000$ Mb/s; each laptop downloads at $d = 200$ Mb/s and uploads at $u = 10$ Mb/s. Find the minimum time in seconds using client–server distribution, and the peer-to-peer lower bound. (Enter the client–server time in seconds.)
::: solution
Client–server: $\max(NF/u_s, F/d) = \max(500 \times 4000 / 1000,\ 4000/200) = \max(2000, 20) = 2000$ seconds — over half an hour.

Peer-to-peer: $\max(F/u_s, F/d, NF/(u_s + Nu)) = \max(4,\ 20,\ 2\,000\,000/(1000 + 5000)) = \max(4, 20, 333.3) \approx 333$ seconds, about $5.5$ minutes. (On a school network the real limit may well be the network's switches, not these numbers.)
:::
:::

::: exercise Find the bug {level=2}
A student's client is meant to send `hello` to the uppercase server and print the reply, but it stops with an error:

```python
import socket

with socket.create_connection(("127.0.0.1", 50007)) as sock:
    sock.sendall("hello")
    print("Reply:", sock.recv(1024))
```

(a) What error does it give and why? (b) Fix it so that it prints `Reply: HELLO` (without `b'…'`).
::: solution
(a) `TypeError: a bytes-like object is required, not 'str'`. A socket sends bytes, and `"hello"` is a string.

(b)

```python
import socket

with socket.create_connection(("127.0.0.1", 50007)) as sock:
    sock.sendall("hello".encode("utf-8"))
    print("Reply:", sock.recv(1024).decode("utf-8"))
```

With the server running this prints `Reply: HELLO`. (Writing `b"hello"` also works for text that is pure ASCII.)
:::
:::

::: exercise Predict the replies {level=2}
With the menu server running, a client sends these lines in order over one connection. Predict each reply: `MENU monday`, `MENU Monday`, `menu monday`, `MENU`, `BYE`, `MENU tuesday`.
::: solution
| request | reply | reason |
|---|---|---|
| `MENU monday` | `OK pasta bake` | valid request |
| `MENU Monday` | `ERR no menu for Monday` | the keys are lower case, so `Monday` is not found |
| `menu monday` | `ERR unknown request` | the command must be `MENU` in capitals |
| `MENU` | `ERR unknown request` | only one word, so the `len(words) == 2` tests fail |
| `BYE` | `OK goodbye` | the handler then leaves its loop and the connection closes |
| `MENU tuesday` | no reply | the server has closed this connection; the client's `readline` returns an empty string (or sending raises an error) |

A friendlier protocol might accept `monday` in any case by using `words[1].lower()`. Protocols that will be used by many different programs are usually strict about the command words but say exactly what is allowed in a written specification.
:::
:::

::: exercise Counting visitors {level=3}
Extend the menu server with a request `COUNT` that replies `OK <n>`, where $n$ is the number of `MENU` requests (successful or not) the server has answered so far from **all** clients. Explain why the threading server needs care here, and how to provide it.
::: hint
A variable shared by all handlers can be kept at module level or as a class attribute. Look up `threading.Lock`.
:::
::: solution
Each client is served in its own thread, so two threads might update the shared counter at the same moment. `count = count + 1` is really three steps — read, add, write — and if two threads interleave them, both may read $7$ and both write $8$, losing one request. A **lock** makes the update happen one thread at a time.

```python
import socketserver, threading

MENU = {"monday": "pasta bake", "tuesday": "vegetable curry", "wednesday": "fish and chips"}
menu_requests = 0
lock = threading.Lock()

class MenuHandler(socketserver.StreamRequestHandler):
    def handle(self):
        global menu_requests
        for line in self.rfile:
            words = line.decode("utf-8").split()
            if words == ["BYE"]:
                self.wfile.write(b"OK goodbye\n")
                break
            elif words == ["COUNT"]:
                with lock:
                    reply = "OK " + str(menu_requests)
            elif len(words) == 2 and words[0] == "MENU":
                with lock:
                    menu_requests += 1
                if words[1] in MENU:
                    reply = "OK " + MENU[words[1]]
                else:
                    reply = "ERR no menu for " + words[1]
            else:
                reply = "ERR unknown request"
            self.wfile.write((reply + "\n").encode("utf-8"))

with socketserver.ThreadingTCPServer(("127.0.0.1", 50008), MenuHandler) as server:
    server.serve_forever()
```

A client sending `MENU monday`, `MENU sunday`, `COUNT`, `BYE` to a freshly started server receives:

```text
MENU monday -> OK pasta bake
MENU sunday -> ERR no menu for sunday
COUNT -> OK 2
BYE -> OK goodbye
```

A second client that then sends `COUNT` receives `OK 2` too, because the counter belongs to the server, not to one connection.
:::
:::

::: exercise Where the bound comes from {level=3}
(a) Using [[#eq-t-p2p]], show that for any number of peers $N$, the peer-to-peer distribution time bound is less than $\max(F/u_s, F/d, F/u)$. (b) For the game update in this chapter ($F = 8000$, $u_s = 1000$, $d = 100$, $u = 20$), find the smallest $N$ for which client–server distribution takes longer than $400$ seconds. (c) The bound assumes every peer keeps uploading until everyone has finished. Give one reason why this is not true in practice, and how BitTorrent's design reduces its effect.
::: solution
(a) Since $u_s > 0$, we have $u_s + Nu > Nu$, so $\dfrac{NF}{u_s + Nu} < \dfrac{NF}{Nu} = \dfrac{F}{u}$. The other two terms do not depend on $N$. So the maximum of the three terms is less than (or equal to, if another term is the largest) $\max(F/u_s, F/d, F/u)$ for every $N$: the time stays bounded however many peers join.

(b) Client–server time is $\max(8000N/1000, 80) = \max(8N, 80)$. $8N > 400$ when $N > 50$, so the smallest such $N$ is $51$ (taking $408$ seconds).

(c) Many peers stop uploading as soon as they have the whole file ("leeching" then leaving), so the total upload capacity is less than $u_s + Nu$. BitTorrent's tit-for-tat rule gives the best download speeds to peers that upload while they download, so most of the swarm's capacity is used while peers are still collecting pieces; and choosing the rarest pieces first means a departing peer is less likely to take the only copy of some piece with it.
:::
:::
