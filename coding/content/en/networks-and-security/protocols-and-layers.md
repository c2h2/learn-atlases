Imagine phoning a friend whose phone has never met yours: a different make, a different country, a different mobile network. You dial, it rings, they answer with "Hello?", you say who you are, you take turns to talk, and at the end you both say goodbye and hang up. Neither of you had to think about any of this, because you both follow the same unwritten rules for a phone call. Now imagine your friend answered by talking at the same moment as you, or in a language you did not know, or hung up after every sentence. The call would fail — not because anything was broken, but because you were not following the same rules.

Computers have the same problem, only worse. A phone made by one company must load a web page from a server built by another, through routers made by a third and cables laid by a fourth, and none of them can guess what the others mean. They can only work together because they follow exactly the same written rules, called **protocols**. In this chapter we look at what a protocol has to say, meet the protocols you will hear about most — HTTP, HTTPS, TCP, IP and a few others — and see why networks organise their protocols in **layers**, each doing one part of the job. In [[how-the-internet-works/packets]] you saw a message cut into packets and put back together; now we can say which protocol does each part of that.

## What is a protocol? {#sec-protocol}

::: definition Protocol {#def-protocol}
A **protocol** is a set of rules that devices follow to communicate. It says:

- the **format** of each message: what parts it has, in what order, and what each part means;
- the **order** of messages: who sends first, and which replies are allowed after each message;
- what to do when **something goes wrong**: a message that is lost, damaged, late or not understood.
:::

Protocols are written down as public documents called **standards**, so that anyone can build a device or a program that follows them. A browser written by one company and a web server written by another work together because both obey the same standard, word for word.

Let us invent a tiny protocol of our own, to see what "format", "order" and "errors" mean in practice.

::: example A toy greeting protocol {#ex-toy}
Our protocol has three commands, written in capital letters: `HELLO`, `NAME` followed by a space and a name, and `BYE`. The server answers every message with a **status code** followed by some text: `200` means "understood", `400` means "I do not understand that message". Write the server's side as a Python function and test it with four messages.
::: solution
```python
def server(request):
    words = request.split(" ", 1)
    command = words[0]
    if command == "HELLO":
        return "200 HELLO, WHO ARE YOU?"
    elif command == "NAME" and len(words) == 2:
        return "200 NICE TO MEET YOU " + words[1]
    elif command == "BYE":
        return "200 GOODBYE"
    else:
        return "400 I DO NOT UNDERSTAND"

for request in ["HELLO", "NAME Ada", "hello", "BYE"]:
    print(request, "->", server(request))
```

Output:

```text
HELLO -> 200 HELLO, WHO ARE YOU?
NAME Ada -> 200 NICE TO MEET YOU Ada
hello -> 400 I DO NOT UNDERSTAND
BYE -> 200 GOODBYE
```

`request.split(" ", 1)` splits the message at the first space only, so `"NAME Ada"` becomes `["NAME", "Ada"]` and a name with spaces in it stays in one piece.

The third message, `hello` in small letters, is rejected. A person would know what was meant, but the rules say capital letters, and a computer follows the rules exactly. Notice also that the protocol says what happens to a message it does not understand: the server does not crash or stay silent, it sends back `400`, so the other side knows something went wrong. Real protocols are built the same way — HTTP, the protocol of the web, uses status codes too, such as `200 OK` and the famous `404 Not Found`.
:::
:::

A protocol also fixes the **order** of messages. A walkie-talkie conversation is a good example: only one person can talk at a time, so the speaker says "over" to hand over their turn and "out" to end the conversation. We can draw those rules as a **state machine**: circles for the states the conversation can be in, and arrows for the messages that move it from one state to another.

::: widget fsm
states: Idle=Not connected; Me=My turn to talk; Them=Their turn to talk; Done=Conversation over
start: Idle
accept: Done
transitions: Idle,call,Me; Me,over,Them; Them,over,Me; Me,out,Done; Them,out,Done
title: The walkie-talkie protocol
caption: Press the buttons to have a conversation: call, then pass the turn back and forth with "over", and finish with "out". Now try to break the rules: press "over" before "call", or anything at all after "out". There is no arrow for that message in that state, so the machine gets stuck — the protocol does not allow it. Real protocols are designed as state machines like this, so that every message in every state has a defined meaning.
:::

## Common protocols {#sec-common}

There are hundreds of network protocols. A handful do most of the work you see every day, and it is worth knowing what each of them is for.

| protocol | stands for | its job |
|---|---|---|
| **HTTP** | HyperText Transfer Protocol | a browser asks a web server for a page, picture or other file, and the server sends it back |
| **HTTPS** | HTTP Secure | HTTP sent over an **encrypted** connection, so nobody between the browser and the server can read or change it |
| **SMTP** | Simple Mail Transfer Protocol | **sends** email from your app to your mail server, and from mail server to mail server |
| **IMAP** and **POP3** | Internet Message Access Protocol, Post Office Protocol | **fetch** email from your mail server to your app (IMAP keeps it on the server so every device sees it; POP3 downloads it) |
| **FTP** | File Transfer Protocol | copies files between computers, for example to upload a website |
| **DNS** | Domain Name System | turns a name such as `www.example.org` into an IP address ([[networks-and-security/ip-and-dns]]) |
| **TCP** | Transmission Control Protocol | splits data into numbered **segments**, checks that every one arrives, asks for missing ones again and puts them back in order |
| **UDP** | User Datagram Protocol | sends data in single packets **without** checking that they arrive — faster, used for live video calls and games |
| **IP** | Internet Protocol | puts the **source and destination IP addresses** on each packet, so that routers can pass it across networks to the right computer |
| **Ethernet**, **Wi-Fi** | | carry the data over one **link**: a cable or a radio channel, between two devices on the same network |

Notice that these protocols do very different *kinds* of job. HTTP knows about web pages but has no idea how a packet finds its way to the server. IP gets packets to the right computer but does not care whether they contain a web page or an email, and does not notice if one goes missing. TCP makes sure nothing is missing but knows nothing about addresses on the other side of the world. That division of labour is the key idea of the next section.

::: warning "The padlock means the website is safe"
When a browser shows `https://` in front of a web address, or a padlock or similar icon beside it, it means one thing: the **connection** between your browser and that website is encrypted, so people on the way — on the same Wi-Fi, at the internet provider, at any router — cannot read or change what is sent. It says **nothing** about whether the website is honest. A fake shop or a page pretending to be your bank can have a padlock too, because anyone can set up HTTPS for a website they own. So the padlock is necessary before you type a password or card number, but it is not enough: you also need to be sure you are on the website you meant to visit ([[networks-and-security/threats]]).
:::

::: example Which protocol? {#ex-which}
Which protocol from the table is most directly responsible for each of these?

1. Your phone's email app shows the same inbox as your laptop, including the messages you have already read on the laptop.
2. A download finishes correctly even though three of its packets were lost on the way.
3. You click a link and the browser asks the server for `/news.html`.
4. A router in another country decides which way to send a packet, by its destination address.
::: solution
1. **IMAP**: it leaves the messages on the server and keeps track of which have been read, so every device sees the same inbox. (With POP3, the laptop would usually have downloaded and removed them.)
2. **TCP**: it notices the missing segments and has them sent again.
3. **HTTP** (or **HTTPS** if the connection is encrypted): the browser sends an HTTP request for that file.
4. **IP**: the packet's IP header holds the destination address that the router reads.
:::
:::

## Why layers? {#sec-layers}

Sending a web page across the world involves dozens of separate problems: what to ask the server for, how to split the reply into pieces, how to number the pieces and notice missing ones, how to address the destination computer, how to find a route through many networks, how to turn bits into electrical pulses, light or radio waves… Writing one giant protocol to solve all of them at once would be impossible to build and impossible to change. Instead, networks split the problems into **layers**.

::: definition Layers {#def-layers}
A network's protocols are organised in **layers**, stacked one on top of another. Each layer does **one part** of the job of communicating, using the service provided by the layer **below** it and providing a service to the layer **above** it. A layer does not need to know how the other layers do their work.
:::

The internet uses four layers, known as the **TCP/IP model**, named after its two most important protocols.

| layer | its job | protocols | the question it answers |
|---|---|---|---|
| 4. **Application** | the program's own conversation: what to ask for, what the reply means | HTTP, HTTPS, SMTP, IMAP, FTP, DNS | *What* do we want to say? |
| 3. **Transport** | split data into numbered segments, check they all arrive, put them in order | TCP, UDP | Has it **all** arrived, in the **right order**? |
| 2. **Internet** (network) | put the IP addresses on each packet and route it across many networks | IP | Which **computer**, and which **way**? |
| 1. **Link** | move the bits across **one** link to the next device | Ethernet, Wi-Fi | How do we get to the **next box**? |

::: theorem Why layering works {#thm-layers}
Because each layer only relies on the **service** of the layer below — not on how that layer does it — one layer's protocol can be **changed or replaced without changing the others**, as long as it still provides the same service.
:::

::: proof
Take any layer. Everything it needs from below is the service: "carry this for me". Everything the layer above needs from it is its own service. If we replace, say, Wi-Fi by Ethernet in the link layer, the internet layer above still hands down packets and still gets packets back, exactly as before; it never knew whether they travelled by radio or by cable. So nothing above the link layer has to change. The same argument works for every layer.
:::

You use this every day. Your laptop loads the same web page whether it is on Wi-Fi at home, an Ethernet cable at school or a phone's mobile data: only the link layer changes. A new app — a game, a chat program — can be written without changing a single router, because routers work at the internet layer and never look inside at the application's data. And the people who make routers, Wi-Fi chips and browsers can each work on their own layer, as long as they follow the standard for it.

### Envelopes inside envelopes

How do the layers pass data to each other? When you send something, it travels **down** the layers on your computer. Each layer takes what the layer above gave it and adds its own extra information, called a **header**, in front — like putting a letter in an envelope, and that envelope inside a bigger one with a different address on it. On the receiving computer the data travels **up** the layers, and each layer removes its own header, reads it, and passes the rest up.

::: example Wrapping a request for a page {#ex-wrap}
A browser sends the HTTP request `GET /timetable.html` to a server with the IP address `203.0.113.5`, over Wi-Fi. Show, with Python strings, what each layer adds. (The real headers are numbers in binary with many more parts; here each one is just a short label.)
::: solution
```python
data = "GET /timetable.html"
segment = "[TCP: part 1 of 1 | " + data + "]"
packet = "[IP: to 203.0.113.5 | " + segment + "]"
frame = "[Wi-Fi: to router | " + packet + "]"
print(data)
print(segment)
print(packet)
print(frame)
```

Output:

```text
GET /timetable.html
[TCP: part 1 of 1 | GET /timetable.html]
[IP: to 203.0.113.5 | [TCP: part 1 of 1 | GET /timetable.html]]
[Wi-Fi: to router | [IP: to 203.0.113.5 | [TCP: part 1 of 1 | GET /timetable.html]]]
```

Read the last line from the outside in. The **link layer** label says only "to the router" — the next box, across one radio link. Inside it, the **internet layer** label holds the address of the final destination, which stays the same all the way across the internet. Inside that, the **transport layer** label numbers the pieces. And inside everything is the **application's** actual message, which only the web server reads.

At each router on the way, the outer link-layer envelope is thrown away and a new one is made for the next link (perhaps an Ethernet cable or a fibre this time), but the IP packet inside travels unchanged. At the server, each layer opens its own envelope and passes the contents up, until HTTP finally receives `GET /timetable.html`.
:::
:::

This wrapping has a name, **encapsulation**, and in [[networks-advanced/tcp-ip-stack]] you will see what is really inside each header, bit by bit.

::: quiz
A school replaces all its Wi-Fi access points with a newer, faster kind of Wi-Fi. Which layers' protocols change?
- [ ] All four layers
- [ ] The application layer, because browsers must be updated
- [x] Only the link layer
- [ ] The internet and transport layers
::: solution
Wi-Fi is a **link layer** protocol: it carries data across one radio link. The internet layer still hands down the same IP packets and gets the same packets back, so IP, TCP and HTTP carry on exactly as before. This is [[#thm-layers]] in action.
:::
:::

## The transport layer at work {#sec-transport}

In [[how-the-internet-works/packets]] you saw that packets can take different routes, arrive in a different order from the one they were sent in, and sometimes get lost. IP does nothing about this — it just tries its best to deliver each packet. Putting things right is the job of **TCP**, in the transport layer. TCP numbers every piece it sends. The receiver uses the numbers to put the pieces back in order, and replies to say what has arrived; anything that is not confirmed is sent again.

::: widget packets
message: MEET ME AT THE PARK
size: 4
lose: 3
seed: 3
title: TCP putting a message back together
caption: The message is cut into numbered pieces, which cross the network by different routes. Press play and watch them arrive out of order; the receiver holds on to them until the gaps are filled. Piece 3 is lost and has to be sent again, so the message cannot be completed until it arrives. Try to predict which piece arrives first before you press play.
:::

::: example Putting the pieces back in order {#ex-reassemble}
These numbered pieces of a message arrived in this order: `(3, "AT T")`, `(1, "MEET")`, `(5, "ARK")`, `(2, " ME ")`, `(4, "HE P")`. Write a program that puts them back together.
::: solution
Each piece is a tuple `(number, text)`. Python sorts a list of tuples by their first item, so `sort()` puts the pieces in number order. Then we join the texts.

```python
received = [(3, "AT T"), (1, "MEET"), (5, "ARK"), (2, " ME "), (4, "HE P")]
received.sort()
message = ""
for number, text in received:
    message = message + text
print(message)
```

Output:

```text
MEET ME AT THE PARK
```

This is exactly why TCP gives every piece a number: without the numbers, the receiver could not tell which order the pieces belong in. (Real TCP numbers each **byte** rather than each piece, and sorts them as they arrive, but the idea is the same.)
:::
:::

::: widget tracer
code: received = [(3, "AT T"), (1, "MEET"), (5, "ARK"), (2, " ME "), (4, "HE P")] | received.sort() | message = "" | for number, text in received: |     message = message + text | print(message)
vars: number; text; message
caption: The reassembly program step by step. After `sort()` the list is in number order; then each step of the loop adds one piece to `message`. What would be printed if the piece numbered 4 had been lost?
:::

Some applications prefer *not* to wait for missing pieces. In a live video call, a piece of picture that arrives half a second late is useless — the moment has passed — so it is better to skip it and show the next frame. Such applications use **UDP** instead of TCP: no numbering for reordering, no checking, no resending, and so less delay. That choice, "reliable but slower" or "fast but may lose bits", is one of the main trade-offs in networking, and you will look at it closely in [[networks-advanced/tcp-ip-stack]].

::: history
In 1974 Vint Cerf and Bob Kahn published a design for connecting different kinds of network into one: every network would only need to carry packets, and the computers at the ends would check that the data arrived complete and in order. Their single protocol was later split into two layers, **TCP** and **IP**, so that applications that did not need TCP's checking could use IP directly. On 1 January 1983 the ARPANET switched every one of its computers over to TCP/IP on a single day, and the same protocols, improved many times, still carry the internet's traffic. Because of this, Cerf and Kahn are often called "fathers of the internet".
:::

## Where this leads {#sec-leads}

The internet layer needs addresses, and people need names that are easier to remember than numbers: [[networks-and-security/ip-and-dns]] explains IP addresses and how DNS turns names into them. The link layer is the subject of [[networks-and-security/wired-and-wireless]]. Later, in [[networks-advanced/tcp-ip-stack]], you will open up every header, meet the ports that let one computer run many conversations at once, and see how TCP opens a connection with its three-way handshake; [[networks-advanced/the-web-and-http]] reads real HTTP messages. You may also meet a **seven-layer** model, called the OSI model, in other books: it splits the same jobs more finely, but the idea of layers is the same.

::: summary
- A **protocol** is a set of rules for communicating: the **format** of messages, their **order**, and what to do when something goes wrong. Protocols are published as standards so that devices from different makers work together.
- **HTTP** fetches web pages; **HTTPS** is HTTP over an encrypted connection; **SMTP** sends email and **IMAP**/**POP3** fetch it; **FTP** copies files; **DNS** turns names into IP addresses.
- **TCP** numbers data, checks it all arrives, resends what is missing and restores the order; **UDP** skips the checking to save time; **IP** addresses and routes each packet; **Ethernet** and **Wi-Fi** carry data across one link.
- Protocols are organised in **layers** — application, transport, internet, link — each using the service of the layer below, so one layer can be changed without changing the others.
- Going down the layers, each adds a **header** (envelopes inside envelopes); going up, each removes its own.
- The HTTPS padlock means the connection is encrypted, not that the website is honest.
:::

## Exercises

::: exercise Name the protocol {level=1}
Which protocol does each job?

1. Sends an email from your mail app to your mail server.
2. Turns `www.example.org` into an IP address.
3. Fetches a web page over an encrypted connection.
4. Puts the destination IP address on each packet.
::: solution
1. **SMTP**.
2. **DNS**.
3. **HTTPS**.
4. **IP**.
:::
:::

::: exercise Which layer? {level=1}
In the four-layer TCP/IP model, which layer does each of these belong to: IP, Wi-Fi, HTTP, TCP, SMTP, Ethernet, UDP?
::: solution
- Application layer: **HTTP**, **SMTP**.
- Transport layer: **TCP**, **UDP**.
- Internet layer: **IP**.
- Link layer: **Wi-Fi**, **Ethernet**.
:::
:::

::: exercise What the padlock tells you {level=1}
Sam sees a padlock next to the address of a website offering trainers at a tenth of the usual price, and says "it's got the padlock, so it's safe to buy". What does the padlock really tell Sam, and what does it not tell him?
::: solution
The padlock tells Sam that the **connection** between his browser and that website is **encrypted** (HTTPS), so no one along the way can read or change his card details while they travel. It does **not** tell him who runs the website or whether they are honest: a fake shop can have a padlock too. A price far below the usual one is a warning sign; he should check reviews of the shop in independent places, and ask an adult before paying.
:::
:::

::: exercise Predict the server's replies {level=2}
Using the `server` function from [[#ex-toy]], what is printed for these requests: `"HELLO"`, `"NAME"`, `"NAME Grace Hopper"`, `"Bye"`? Explain each reply.
::: solution
```text
HELLO -> 200 HELLO, WHO ARE YOU?
NAME -> 400 I DO NOT UNDERSTAND
NAME Grace Hopper -> 200 NICE TO MEET YOU Grace Hopper
Bye -> 400 I DO NOT UNDERSTAND
```

`"NAME"` on its own splits into just `["NAME"]`, so `len(words) == 2` is false and the server rejects it: the protocol says a name must follow. `"NAME Grace Hopper"` is split only at the first space, so the whole name `"Grace Hopper"` is kept together. `"Bye"` is not `"BYE"`: the rule says capitals, so it is not understood.
:::
:::

::: exercise Envelopes {level=2}
A web server sends back a reply. On the way to your laptop it is carried over fibre between routers, then over an Ethernet cable, and finally over Wi-Fi. Which parts of the "envelopes" in [[#ex-wrap]] change along the way, and which stay the same? Why?
::: solution
The **link layer** envelope changes at every router and switch that starts a new kind of link: a fibre frame, then an Ethernet frame, then a Wi-Fi frame, each addressed only to the next device. The **IP packet** inside — with the server's and your laptop's IP addresses — stays the same all the way, and so do the TCP segment and the HTTP reply inside it. Each link only needs to know how to reach the next box; only the ends of the journey need to read the inner layers.
:::
:::

::: exercise Find the sorting bug {level=2}
A student's program stores packet numbers as strings. It prints `MEK!ET ME AT THE PAR` instead of `MEET ME AT THE PARK!`. Explain why and fix it.

```python
received = [("4", "E "), ("10", "K!"), ("1", "ME"), ("7", "HE"), ("2", "ET"),
            ("9", "AR"), ("3", " M"), ("6", " T"), ("5", "AT"), ("8", " P")]
received.sort()
message = ""
for number, text in received:
    message = message + text
print(message)
```
::: solution
Strings are sorted letter by letter, like words in a dictionary, so `"10"` comes after `"1"` and **before** `"2"` (its first character `"1"` is smaller than `"2"`). The sorted order is 1, 10, 2, 3, …, 9, which puts piece 10 (`"K!"`) second. The fix is to store the numbers as numbers:

```python
received = [(4, "E "), (10, "K!"), (1, "ME"), (7, "HE"), (2, "ET"),
            (9, "AR"), (3, " M"), (6, " T"), (5, "AT"), (8, " P")]
received.sort()
message = ""
for number, text in received:
    message = message + text
print(message)
```

```text
MEET ME AT THE PARK!
```

If the numbers arrive as strings, `int(number)` converts them. This is one reason real protocols store numbers in binary, not as text.
:::
:::

::: exercise How many packets? {level=3 check="84"}
A messaging app sends a message of 1,000 characters, putting at most 12 characters in each piece. How many pieces are needed? Write a Python expression that works it out for any message length and piece size. (Enter the number of pieces.)
::: solution
$1000 \div 12 = 83.33\ldots$, so 83 full pieces hold 996 characters and one more piece holds the last 4: **84** pieces. Rounding *up* a division is a common need; one way in Python is

```python
length = 1000
size = 12
pieces = (length + size - 1) // size
print(pieces)
```

```text
84
```

Adding `size - 1` before the whole-number division pushes any remainder up to the next whole number, without changing the answer when the division is exact. (`math.ceil(length / size)` gives the same.)
:::
:::

::: exercise Which pieces are missing? {level=3}
A receiver knows a message was sent in 8 numbered pieces, and has received pieces `[5, 1, 2, 8, 4, 7]`. Write a program that prints which numbers to ask for again. Which protocol does this job on the internet, and why can't IP do it?
::: solution
```python
total = 8
received = [5, 1, 2, 8, 4, 7]
missing = []
for number in range(1, total + 1):
    if number not in received:
        missing.append(number)
print("Please resend:", missing)
```

```text
Please resend: [3, 6]
```

On the internet this is the job of **TCP**, in the transport layer. IP only delivers individual packets as best it can; it has no idea that a packet is one piece of a bigger message, so it cannot know that a piece is missing. TCP at the two ends numbers the data, confirms what has arrived, and resends the rest — and the routers in between never need to know.
:::
:::
