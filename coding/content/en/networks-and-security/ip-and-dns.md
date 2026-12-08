To send a letter you write an address on the envelope: a house number, a street, a town, a postcode. Every house has one, and the postal service can find any of them. The internet needs the same thing for computers — and it needs it for billions of devices, many of which move around all day. But computers are happiest with numbers, while people remember names: you would much rather type `www.example.org` than `203.0.113.5`. So the internet has two systems working together: **IP addresses**, the numbers that routers use to deliver packets, and the **Domain Name System**, which turns names into those numbers.

In [[how-the-internet-works/addresses-and-routers]] you met IP addresses as the "address on the packet", and in [[networks-and-security/network-hardware]] you met the second kind of address, the MAC address built into every network interface. In this chapter we look at what an IP address is made of, why the internet is running out of them, how IP and MAC addresses differ and why we need both, and how DNS finds the address for a name. We finish by putting everything from the course so far together, following what happens between typing a web address and seeing the page.

## IP addresses {#sec-ip}

::: definition IP address {#def-ip}
An **IP address** is a number that identifies a device's connection to a network that uses the Internet Protocol. Every packet carries a **source** IP address (where it came from) and a **destination** IP address (where it is going), and routers use the destination address to decide where to send it next.
:::

The version of IP used since the early internet, **IPv4**, uses addresses of **32 bits**. Long binary numbers are hard for people to read, so an IPv4 address is written as four numbers separated by dots, each standing for 8 bits (one byte). This is called **dotted decimal**.

::: definition IPv4 address in dotted decimal {#def-ipv4}
An **IPv4 address** is 32 bits long. It is written as **four numbers from 0 to 255** separated by dots, such as `192.168.1.20`. Each number is the denary value of one of the four bytes.
:::

Each number is at most 255 because that is the largest number that fits in 8 bits: $11111111_2 = 255$. (If binary is new to you, [[data-representation/binary-and-denary]] explains it.)

::: example From dotted decimal to binary {#ex-to-binary}
Write the address `192.168.1.20` as 32 bits.
::: solution
We convert each of the four numbers to 8 bits and join them. `format(n, "08b")` writes `n` in binary using exactly 8 digits.

```python
address = "192.168.1.20"
bits = ""
for part in address.split("."):
    byte = format(int(part), "08b")
    print(part, "->", byte)
    bits = bits + byte
print(bits, len(bits), "bits")
```

Output:

```text
192 -> 11000000
168 -> 10101000
1 -> 00000001
20 -> 00010100
11000000101010000000000100010100 32 bits
```

By hand: $192 = 128 + 64$, so `11000000`; $168 = 128 + 32 + 8$, so `10101000`; $1$ is `00000001`; $20 = 16 + 4$, so `00010100`. Notice that the leading zeros matter: each part must fill all 8 bits, or the 32 would not line up.
:::
:::

Because each part must be a whole number from 0 to 255, and there must be exactly four parts, it is easy to check whether a piece of text could be an IPv4 address.

::: example Checking an IPv4 address {#ex-valid}
Write a function `valid_ipv4` that returns `True` if a string is four whole numbers from 0 to 255 separated by dots, and `False` otherwise. Test it on `192.168.1.20`, `256.1.1.1`, `10.0.0`, `172.16.300.1`, `a.b.c.d` and `203.0.113.255`.
::: solution
```python
def valid_ipv4(text):
    parts = text.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        if not part.isdigit():
            return False
        if int(part) > 255:
            return False
    return True

for a in ["192.168.1.20", "256.1.1.1", "10.0.0", "172.16.300.1", "a.b.c.d", "203.0.113.255"]:
    print(a, valid_ipv4(a))
```

Output:

```text
192.168.1.20 True
256.1.1.1 False
10.0.0 False
172.16.300.1 False
a.b.c.d False
203.0.113.255 True
```

`256` and `300` are too big for one byte, `10.0.0` has only three parts, and `a` is not a number. The test `isdigit()` comes *before* `int(part)`: calling `int("a")` would stop the program with a `ValueError`, so we must check first. Each `return False` ends the function the moment a problem is found; we only reach `return True` if every test has passed.
:::
:::

### Running out of addresses

How many IPv4 addresses are there? Each of the 32 bits can be 0 or 1, so there are $2^{32}$ different addresses:
$$
2^{32} = 4\,294\,967\,296,
$$
about 4.3 billion. That seemed enormous when IPv4 was designed in the 1970s, for a network of a few hundred computers. Today there are about 8 billion people, many with a phone, a laptop and a games console each, plus billions of servers, cameras and smart devices. There are not enough IPv4 addresses for everyone.

The internet has dealt with this in two ways. The first is to share: millions of homes and schools use the **same private addresses** — such as those beginning `192.168.` or `10.` — inside their own LAN, and only the router has a **public** address on the internet; the router keeps track of which conversation belongs to which device. ([[networks-advanced/routing]] explains how.) The second is a new version of IP.

::: definition IPv6 address {#def-ipv6}
An **IPv6 address** is **128 bits** long. It is written as eight groups of four hexadecimal digits separated by colons, for example `2001:0db8:0000:0000:0000:ff00:0042:8329`; leading zeros in a group may be left out, and one run of groups that are all zero may be written as `::`, giving `2001:db8::ff00:42:8329`.
:::

$2^{128}$ is about $3.4 \times 10^{38}$, a number with 39 digits — enough to give every grain of sand on Earth many addresses of its own. Most phones and home routers already use IPv6 alongside IPv4, and you rarely notice which one is being used.

::: warning "My IP address is unique in the world"
If your laptop shows its address as `192.168.1.20`, that address is **not** unique: thousands of laptops in other homes have exactly the same one at this moment. Addresses beginning `192.168.`, `10.` and `172.16.` to `172.31.` are **private** addresses, used only inside a LAN, and routers on the internet do not deliver packets to them. Your home is seen by the rest of the internet through the router's **public** address, which is shared by every device in the house. Also, an IP address is usually not fixed: your device is normally given one automatically when it joins a network (by a protocol called DHCP), and may get a different one next time — and a different one again at school.
:::

## IP addresses and MAC addresses {#sec-ip-mac}

Every network interface now has two addresses: the MAC address burnt in by its manufacturer, and an IP address given to it by the network it joins. Why both?

Think of a person. Their **name** stays the same wherever they go, but their **postal address** changes when they move house, and the address is what tells the postal service which town, street and door to go to. The MAC address is like the name: it identifies *which* interface, but says nothing about *where* it is. The IP address is like the postal address: its first part says which **network** the device is on, which is exactly what a router needs to know to send a packet the right way.

| | MAC address | IP address |
|---|---|---|
| size | 48 bits, written as 12 hex digits | 32 bits (IPv4) or 128 bits (IPv6) |
| example | `00:1A:2B:3C:4D:5E` | `192.168.1.20` |
| given by | the manufacturer, built into the interface | the network the device joins (often automatically) |
| changes when the device moves? | no | yes: a new network gives a new address |
| used by | switches, to deliver **within** one LAN | routers, to deliver **between** networks |
| how far it travels | only across one link; replaced at every router | from source to destination, unchanged |

::: example A laptop goes to school {#ex-moves}
Ada's laptop has the MAC address `00:1A:2B:3C:4D:5E`. At home it is given the IP address `192.168.1.20`; at school it is given `10.0.5.12`. A packet goes from the laptop at school to a web server. Which addresses are on it, and which change on the journey?
::: solution
The **MAC address** is the same at home and at school, because it belongs to the laptop's wireless interface. The **IP address** is different, because it belongs to the laptop's place in a network: the school's network gives out addresses beginning `10.0.5.`.

On the packet to the web server, the IP part carries source `10.0.5.12` (in fact the school router replaces this with the school's public address on the way out, but the idea is the same) and the server's IP address as the destination; these stay the same across the internet. The frame around it carries the laptop's MAC address as source and the school router's MAC address as destination — only for the first hop. At the router a new frame is made for the next link, with new MAC addresses.
:::
:::

::: quiz
Which statement about MAC and IP addresses is true?
- [ ] A router uses the MAC address to decide which network to send a packet to
- [x] A device keeps its MAC address when it moves to another network, but usually gets a new IP address
- [ ] An IPv4 address has 48 bits
- [ ] The MAC address of the destination server stays on the packet all the way across the internet
::: solution
The MAC address is fixed in the interface; the IP address comes from the network the device joins, so it changes when the device moves. Routers use **IP** addresses (MAC addresses say nothing about which network a device is on), IPv4 addresses have **32** bits (MAC addresses have 48), and MAC addresses are only used across one link: they are replaced at every router.
:::
:::

## Domain names and DNS {#sec-dns}

Nobody wants to remember `203.0.113.5`. Websites, mail servers and other services are given names instead.

::: definition Domain name {#def-domain}
A **domain name** is a name for a computer or service on the internet, such as `www.example.org`. It is made of parts separated by dots, read from **right to left** from the most general to the most specific: `org` is the **top-level domain**, `example.org` is a domain registered by one organisation, and `www` names one computer or service inside it.
:::

Top-level domains include generic ones such as `.com`, `.org` and `.net`, and country codes such as `.uk`, `.cn`, `.fr` and `.de`. Inside a country code there are often more levels: in `www.example.co.uk`, `uk` is the top level, `co.uk` is for companies in the United Kingdom, and `example.co.uk` is one organisation.

::: definition Domain Name System (DNS) {#def-dns}
The **Domain Name System** (**DNS**) is the internet's directory: a system of servers around the world that, given a domain name, replies with its IP address. Looking up an address is called **resolving** the name.
:::

No single server could hold every name on the internet and answer every question from every device. So DNS is spread out as a **hierarchy**, following the parts of the name. The **root** servers know where the servers for each top-level domain are; the `.org` servers know where the servers for each `.org` domain are; and the organisation's own DNS server knows the addresses of its computers.

::: widget graph
nodes: root@3.5,3; org@1.5,2; uk@3.5,2; com@5.5,2; example.org@0.8,1; school.org@2.4,1; co.uk@3.5,1; example.com@5.5,1; www.example.org@0,0; mail.example.org@1.7,0; example.co.uk@3.5,0
edges: root-org; root-uk; root-com; org-example.org; org-school.org; uk-co.uk; com-example.com; example.org-www.example.org; example.org-mail.example.org; co.uk-example.co.uk
algorithm: dfs
start: root
title: Part of the DNS tree
caption: Domain names form a tree, read from the root down — the opposite of the order we write them in. Step through from the root and follow the path to `www.example.org`: root, then `org`, then `example.org`, then `www.example.org`. Each level is looked after by different servers, so no single server has to know every name.
:::

In practice, your device does not walk down the tree itself. It asks a **DNS resolver** — usually run by your internet provider or your school — and the resolver does the work, asking the root, the top-level domain servers and the organisation's server in turn ([[networks-advanced/the-web-and-http]] follows those steps in detail). Answers are remembered, so the second time anyone asks, the reply is instant.

::: definition Cache {#def-cache}
A **cache** is a store of answers that were looked up recently, kept so that the same question can be answered again quickly without repeating the work. In DNS, your device, your router and the resolver all keep caches of names they have resolved, each answer for a limited time.
:::

::: algorithm Resolving a domain name {#alg-resolve}
```text
FUNCTION lookup(name)
    IF name is in the cache THEN
        RETURN the address stored in the cache
    ENDIF
    ask the DNS resolver for the address of name
    IF the resolver found an address THEN
        store name → address in the cache
    ENDIF
    RETURN the address (or "no such name")
ENDFUNCTION
```
:::

::: example A DNS lookup with a cache {#ex-dns}
Simulate [[#alg-resolve]] in Python. The DNS server's knowledge is a dictionary from names to addresses; the cache starts empty. Look up `www.example.org`, `mail.example.org`, `www.example.org` again, and the mistyped `www.exmaple.org`.
::: solution
```python
server = {"www.example.org": "203.0.113.5", "mail.example.org": "203.0.113.9",
          "www.example.com": "198.51.100.20"}
cache = {}

def lookup(name):
    if name in cache:
        print(name, "found in cache")
        return cache[name]
    print(name, "not in cache: asking the DNS server")
    address = server.get(name)
    if address is not None:
        cache[name] = address
    return address

for name in ["www.example.org", "mail.example.org", "www.example.org", "www.exmaple.org"]:
    print("  ->", lookup(name))
```

Output:

```text
www.example.org not in cache: asking the DNS server
  -> 203.0.113.5
mail.example.org not in cache: asking the DNS server
  -> 203.0.113.9
www.example.org found in cache
  -> 203.0.113.5
www.exmaple.org not in cache: asking the DNS server
  -> None
```

`server.get(name)` returns the address, or `None` if the name is not in the dictionary — the program's way of saying "no such name". The second request for `www.example.org` is answered from the cache, without asking the server. The typo is not a known name, so the result is `None`, which a browser would show as an error page saying the site cannot be found.

In real DNS, the "server" is millions of servers and each step of asking can take a few hundredths of a second, so the cache saves a lot of time: popular names such as a search engine's are almost always in the resolver's cache already.
:::
:::

::: widget tracer
code: server = {"www.example.org": "203.0.113.5", "mail.example.org": "203.0.113.9"} | cache = {} | def lookup(name): |     if name in cache: |         return cache[name] |     address = server.get(name) |     if address is not None: |         cache[name] = address |     return address | for name in ["www.example.org", "mail.example.org", "www.example.org"]: |     print(name, lookup(name))
vars: name; address; cache
caption: A shorter version of the DNS lookup. Step through and watch `cache` fill up. On the third lookup the `if name in cache` test is True and the function returns straight away, without ever reaching the line that asks the server.
:::

## From typing an address to seeing the page {#sec-journey}

We now have every piece needed to explain what happens when you type a web address and press Enter.

::: algorithm Loading a web page, in outline {#alg-load}
1. The browser takes the address apart: the protocol (`https`), the domain name (`www.example.org`) and the page wanted (`/timetable.html`).
2. It **resolves** the domain name with **DNS**, using a cache if it can, and gets the server's IP address.
3. It opens a **TCP** connection to that IP address. For HTTPS, the browser and server then agree how to **encrypt** everything they send.
4. The browser sends an **HTTP request** for the page.
5. The request travels down the layers into packets and frames, across **switches** and **routers**, to the server, which sends back an **HTTP response** containing the page.
6. The browser reads the page, finds that it also needs pictures, stylesheets and scripts, requests each of them (steps 2–5 again), and draws the page on screen.
:::

::: example Following a request {#ex-follow}
Ada, at school, types `https://www.example.org/timetable.html`. Her laptop has just been switched on, so its DNS cache is empty. Describe what happens, naming the protocols, addresses and hardware involved.
::: solution
1. The browser splits the address: protocol **HTTPS**, name `www.example.org`, page `/timetable.html`.
2. The laptop's cache is empty, so it sends a **DNS** request to the school's resolver. The resolver may have the answer cached already (someone else at school probably visited recently); if not, it asks the root, `.org` and `example.org` servers in turn. The answer, say `203.0.113.5`, comes back and is cached on the laptop.
3. The laptop sees that `203.0.113.5` is not on its own network, so it sends packets to its **default gateway**, the school router. It opens a **TCP** connection to `203.0.113.5`, and the two ends set up encryption.
4. The browser sends an **HTTP** request: "GET /timetable.html".
5. On the way, the request goes down the layers: HTTP data inside a TCP segment inside an **IP** packet (source: the laptop, destination: `203.0.113.5`) inside a **Wi-Fi** frame to the **access point**, then **Ethernet** frames through the school's **switches** to the **router**, and across many **routers** of the internet to the server's network. The server replies with the page, and the reply makes the same journey back.
6. The page mentions a logo and a stylesheet, so the browser asks for those too — the name is now in the cache, so step 2 is instant.
:::
:::

::: quiz
You visit a website for the first time and it takes a moment to start loading; when you visit it again a minute later, it starts almost instantly. Which of these is one reason?
- [ ] The website's IP address got shorter
- [x] The name's IP address is now in a DNS cache
- [ ] The second time, the browser does not need an IP address
- [ ] The router learnt the website's MAC address
::: solution
The first visit needed a full DNS lookup; the answer was then stored in caches on your device and at the resolver, so the second visit skips that step. The browser always needs the IP address to send packets. (Browsers also cache pictures and other files, which speeds up the second visit even more.) The router never learns the web server's MAC address, which is only used on the server's own LAN.
:::
:::

::: history
In the early ARPANET there were so few computers that their names and addresses fitted in one file, `HOSTS.TXT`, kept at the Stanford Research Institute; every computer on the network regularly downloaded a fresh copy. By the early 1980s the network was growing so fast that the file could not keep up. In 1983 Paul Mockapetris described the **Domain Name System**, which splits the job into a hierarchy so that each organisation looks after its own names, and it is still how names are resolved today. IPv4 addresses lasted longer, but not for ever: in February 2011 the organisation that hands out the internet's address blocks gave out the last of its free IPv4 blocks, and the move to IPv6 became urgent.
:::

## Where this leads {#sec-leads}

The next chapter, [[networks-and-security/wired-and-wireless]], looks at the link layer: the cables and radio links that carry the frames. DNS appears again in [[networks-and-security/threats]], because tricking people with names that look almost right is a common trick. In [[networks-advanced/routing]] you will see how a router uses the network part of an IP address to choose a route, how a subnet mask marks where the network part ends, and how network address translation lets a whole home share one public address. [[networks-advanced/the-web-and-http]] follows a DNS lookup through the hierarchy step by step and reads the HTTP messages themselves.

::: summary
- An **IP address** identifies a device's connection to a network; routers use the destination IP address to deliver packets across networks.
- An **IPv4** address has **32 bits**, written as four numbers 0–255 in dotted decimal; there are $2^{32} \approx 4.3$ billion of them, too few, so private addresses are shared and **IPv6** uses **128 bits**.
- A **MAC address** is fixed in the interface and used within one LAN; an IP address comes from the network and changes when the device moves.
- A **domain name** is read right to left from the top-level domain; **DNS** is a worldwide, hierarchical directory that resolves names to IP addresses.
- **Caches** on devices and resolvers remember recent answers, so most lookups are instant.
- Loading a page: resolve the name with DNS, open a TCP connection (and encryption for HTTPS), send an HTTP request, receive the response, then fetch the extra files the page needs.
:::

## Exercises

::: exercise Valid or not? {level=1}
Which of these could be IPv4 addresses? Give a reason for each one that cannot: `10.0.0.1`, `192.168.1.256`, `172.16.5`, `8.8.8.8.8`, `203.0.113.0`.
::: solution
- `10.0.0.1` — valid.
- `192.168.1.256` — **not** valid: 256 does not fit in one byte (the largest is 255).
- `172.16.5` — **not** valid: only three numbers.
- `8.8.8.8.8` — **not** valid: five numbers.
- `203.0.113.0` — valid: four numbers, each from 0 to 255.
:::
:::

::: exercise Bits in an address {level=1 check="32"}
How many bits are there in an IPv4 address? (Enter the number of bits.)
::: solution
**32** bits: four numbers, each one byte of 8 bits. (A MAC address has 48 bits and an IPv6 address 128.)
:::
:::

::: exercise Reading a domain name {level=1}
In `www.library.example.ac.uk`, what is the top-level domain? Which organisation has registered the domain, and what does `www` name?
::: solution
Read from the right. The top-level domain is `uk`; `ac.uk` is the area for universities and colleges in the United Kingdom; `example.ac.uk` is the domain registered by one organisation (here a fictional college); `library.example.ac.uk` is a part of it, probably for the library; and `www` names its web server.
:::
:::

::: exercise By hand, then by program {level=2}
Write `10.0.5.12` and `172.16.254.1` as 32 bits, first by hand and then with the program of [[#ex-to-binary]].
::: solution
`10.0.5.12`: $10 = 8 + 2$ gives `00001010`; $0$ gives `00000000`; $5 = 4 + 1$ gives `00000101`; $12 = 8 + 4$ gives `00001100`. Joined: `00001010000000000000010100001100`.

`172.16.254.1`: $172 = 128 + 32 + 8 + 4$ gives `10101100`; $16$ gives `00010000`; $254 = 255 - 1$ gives `11111110`; $1$ gives `00000001`. Joined: `10101100000100001111111000000001`.

The program prints the same bytes, for example for the second address:

```text
172 -> 10101100
16 -> 00010000
254 -> 11111110
1 -> 00000001
```
:::
:::

::: exercise Count the questions {level=2 check="4"}
A version of the DNS program counts how many times the server is asked. Predict how many, then explain why `shop.example.org` is asked about twice. (Enter the number of times the server is asked.)

```python
server = {"www.example.org": "203.0.113.5", "mail.example.org": "203.0.113.9",
          "www.example.com": "198.51.100.20"}
cache = {}
asked = 0

def lookup(name):
    global asked
    if name in cache:
        return cache[name]
    asked = asked + 1
    address = server.get(name)
    if address is not None:
        cache[name] = address
    return address

for name in ["www.example.com", "www.example.org", "www.example.com",
             "shop.example.org", "www.example.org", "shop.example.org"]:
    print(name, lookup(name))
print("server asked", asked, "times")
```
::: solution
```text
www.example.com 198.51.100.20
www.example.org 203.0.113.5
www.example.com 198.51.100.20
shop.example.org None
www.example.org 203.0.113.5
shop.example.org None
server asked 4 times
```

The server is asked about `www.example.com` and `www.example.org` once each (the repeats come from the cache), and about `shop.example.org` **twice**: it is not a known name, so `address` is `None` and nothing is stored in the cache, and the second request has to ask again. That makes **4**. (Real DNS also caches "no such name" answers for a short time, to avoid exactly this repeated work.) The line `global asked` is needed because the function changes a variable that belongs to the main program.
:::
:::

::: exercise Fix the checker {level=2}
This version of `valid_ipv4` says `10.256.0.1` is valid. Find the bug and fix it.

```python
def valid_ipv4(text):
    parts = text.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        if not part.isdigit():
            return False
        if int(part) > 256:
            return False
    return True
```
::: solution
`int(part) > 256` rejects only numbers bigger than 256, so 256 itself slips through. The largest number that fits in a byte is **255**, so the test must be

```python
        if int(part) > 255:
            return False
```

With the fix, `valid_ipv4("10.256.0.1")` is `False` and `valid_ipv4("10.255.0.1")` is still `True`. This is an **off-by-one** error, one of the most common kinds of bug; testing the values right at the edge (255 and 256) is the way to catch it.
:::
:::

::: exercise How many times more? {level=3 check="2^96"}
How many times more IPv6 addresses are there than IPv4 addresses? Give your answer as a power of 2, and use Python to find how many digits it has. (Enter the power of 2, for example as `2^50`.)
::: solution
There are $2^{128}$ IPv6 and $2^{32}$ IPv4 addresses, so there are
$$
\frac{2^{128}}{2^{32}} = 2^{128 - 32} = 2^{96}
$$
times as many — **$2^{96}$**. In other words, for *every single* IPv4 address there are $2^{96}$ IPv6 addresses.

```python
print(2 ** 96, len(str(2 ** 96)))
```

```text
79228162514264337593543950336 29
```

That is a 29-digit number, about $7.9 \times 10^{28}$.
:::
:::

::: exercise From bits to dotted decimal {level=3}
Write a program that turns a 32-bit string into dotted decimal, and use it on `00001010000000000000010100001100`.
::: solution
Take the bits 8 at a time with a slice, convert each byte with `int(byte, 2)` (which reads a string in base 2), and join the four numbers with dots.

```python
bits = "00001010000000000000010100001100"
parts = []
for start in range(0, 32, 8):
    byte = bits[start:start + 8]
    parts.append(str(int(byte, 2)))
print(".".join(parts))
```

```text
10.0.5.12
```

`range(0, 32, 8)` gives the start positions 0, 8, 16 and 24 of the four bytes. The numbers must be turned into strings with `str` before `join`, which only joins strings. This is the reverse of [[#ex-to-binary]], and the answer matches the first address in the "By hand, then by program" exercise.
:::
:::
