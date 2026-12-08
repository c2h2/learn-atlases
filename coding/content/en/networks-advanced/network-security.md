Here is a week in the life of a school's network manager. On Monday, a teacher reports that the Wi-Fi network called "School-Guest-Free" in the car park is not one of the school's. On Tuesday, the school website slows to a crawl for an hour while millions of requests arrive from computers all over the world. On Wednesday, a parent receives an email that appears to come from the head teacher's address, asking for a payment to a new bank account. On Thursday, the new homework app crashes whenever a student called O'Brien searches for his own name. On Friday, a software company announces a serious flaw in the program that runs the school's email server, and a fix.

None of these is exotic; every organisation meets them. This chapter takes the main threats to networks — **interception**, **spoofing**, **denial of service** and **injection** — and for each one explains the idea and, above all, the **defences**: encryption, authentication, firewalls, proxies, rate limiting, input validation, careful password storage and keeping software up to date. In [[networks-and-security/threats]] and [[networks-and-security/defences]] you met these from the point of view of a user; here we look from the point of view of the people who design and run networks and write networked software. Everything technical in this chapter runs on your own computer, in toy programs.

::: warning Only test what you own
Trying to get into, scan, overload or test any computer, account or network without the owner's permission is a crime in the UK under the Computer Misuse Act 1990, in China under the Cybersecurity Law and other laws, and in almost every other country — even "just to see", even at school. Security professionals who test systems (**penetration testers**) do so only with written permission and agreed limits. If you find a security problem by accident, tell the owner or a trusted adult (many organisations publish a way to report problems), and do not explore further.
:::

## Thinking like a defender

::: definition The CIA triad {#def-cia}
Security protects three properties of information and systems:

- **Confidentiality** — only authorised people can read the information.
- **Integrity** — the information is accurate and cannot be changed without authorisation or without the change being detected.
- **Availability** — the information and services are there when authorised people need them.

Two further properties support these: **authentication** (being sure who someone or something is) and **authorisation** (deciding what an authenticated person may do).
:::

A **vulnerability** is a weakness, such as a bug in a program or a password that is easy to guess. A **threat** is something or someone that could exploit it. **Risk** combines how likely that is with how much harm it would do. Since no single defence is perfect, defenders follow one overriding principle.

::: theorem Defence in depth {#thm-defence-in-depth}
Use several **independent layers** of defence, so that an attack must defeat all of them to succeed. If the layers fail independently, with probabilities $p_1, p_2, \dots, p_k$ of being defeated, the probability that an attack gets through all of them is the product $p_1 p_2 \cdots p_k$.
:::

::: proof
If the layers fail independently, the probability that all of them fail together is the product of their separate probabilities, by the multiplication rule for independent events. Each $p_i$ is less than $1$, so each extra layer makes the product smaller. The assumption of independence is important in practice: two layers that share a weakness — for example, two firewalls with the same faulty software, or two passwords that are the same — fail together, and add much less than the product suggests.
:::

For example, if $1$ in $10$ phishing emails gets past the email filter, $1$ in $5$ that arrive are opened and acted on by a busy user, and two-factor authentication stops all but $1$ in $50$ of the stolen passwords, then $\frac{1}{10} \times \frac{1}{5} \times \frac{1}{50} = \frac{1}{2500}$ of phishing attempts lead to a stolen account. Two more principles appear throughout this chapter: **least privilege** (each person and program has only the access it needs) and **secure by default** (if in doubt, deny).

## Interception and tampering

Data crosses many networks, and anyone who controls a link or a router on the path, or who is on the same Wi-Fi, can try to **read** it (eavesdropping, also called **sniffing**) or **change** it. The car-park hotspot from Monday is a classic **evil twin**: a Wi-Fi network that imitates a real one, so that people connect to it and send all their traffic through its owner's computer.

**Defences.**

- **Encrypt in transit.** TLS ([[networks-advanced/encryption-and-keys]]) protects web traffic (HTTPS), email and most apps end to end; an evil twin sees only encrypted data, and certificate checks stop it impersonating a real website. Websites can send a header (HSTS) telling browsers to use HTTPS **only**, so a browser cannot be tricked into an unencrypted connection.
- **Encrypt the Wi-Fi.** WPA2 and WPA3 encrypt the radio link, so other people nearby cannot read the traffic. On an organisation's network, each user signs in with their own account, which also identifies them.
- **VPNs.** A **virtual private network** wraps all of a device's traffic in an encrypted tunnel to a trusted server (the school's or a company's), which is useful on untrusted networks. It moves trust to the VPN provider rather than removing the need for it.
- **People.** Teach users to connect only to known networks and never to click through a browser's certificate warning.

::: example What HTTPS protects on a fake hotspot {#ex-evil-twin}
A student connects to the fake hotspot and (a) visits her school's homework site over HTTPS, (b) visits an old club website that still uses plain HTTP and signs in. What can the hotspot's owner do in each case?
::: solution
(a) The owner sees the encrypted TLS connection and the site's name, but not the pages, the password or the cookies. If he tried to put himself in the middle with his own certificate, the browser would show a full-page certificate warning. The danger is only if the student clicks through it.

(b) Everything is readable: the pages, the username and password as they are submitted, and the session cookie afterwards. He could also change the pages, for instance to add a fake form. The password must be treated as stolen; if the student uses it anywhere else, she must change it there too. This is why sites should use HTTPS everywhere, and why reusing passwords is dangerous.
:::
:::

## Spoofing

**Spoofing** means faking an identity: a sender address, a network address, a name. Because most internet protocols were designed for a small community that trusted itself, many fields in packets and messages are simply whatever the sender writes.

- **Email spoofing.** The "From" line of an email is not checked by the basic email protocol, which is how Wednesday's fake email from the head teacher was possible. *Defences:* domains publish lists of the servers allowed to send their mail (SPF) and sign their outgoing mail (DKIM), and a policy (DMARC) tells receivers to reject mail that fails these checks; staff are trained to verify any request for money by a second channel, such as a phone call to a known number.
- **IP address spoofing.** A packet's source address can be forged. It is mostly used in denial-of-service attacks, because replies go to the forged address. *Defences:* providers drop packets leaving their networks with source addresses that do not belong there (**ingress filtering**), and protocols such as TCP's handshake make it hard to hold a two-way conversation from a forged address.
- **DNS spoofing.** A forged DNS answer sends users to the wrong server. *Defences:* random port and query numbers in DNS make forged answers hard to time; DNSSEC adds digital signatures to DNS records; and TLS certificates mean that even if a user is sent to the wrong server, the browser will refuse to accept it as the real site.
- **ARP spoofing** on a local network, where a device claims another device's IP address so that frames are sent to it. *Defences:* managed switches that check ARP messages, and encryption at higher layers.

The common lesson is that **identity must be proven, not asserted**, which in practice means cryptographic signatures and certificates, and for people, **multi-factor authentication**: something you know (a password) plus something you have (a phone app or security key) or are (a fingerprint).

## Denial of service

A **denial-of-service** (DoS) attack attacks **availability**: it tries to make a service unusable by exhausting some resource — bandwidth, connections, memory or processing time — with junk. A **distributed** denial-of-service (DDoS) attack, like Tuesday's, comes from thousands of devices at once, typically home routers, cameras and computers that have been infected with malware without their owners knowing and are controlled together as a **botnet**. Because the traffic comes from so many places, blocking one address does nothing.

**Defences.**

- **Spare capacity and distribution.** Large services spread their content over many servers in many places (a content delivery network), so that no single link or server can be flooded.
- **Filtering upstream.** Internet providers and specialist services can recognise attack traffic and drop it before it reaches the target's own connection.
- **Rate limiting.** A server limits how many requests each client may make in a given time and rejects the rest, often with `429 Too Many Requests` ([[networks-advanced/the-web-and-http]]). This protects against a single heavy user or a guessing attack, though not against a flood that fills the network link itself.
- **Securing devices.** Botnets exist because devices are left with default passwords and old software. Changing default passwords and updating devices removes the attacker's army.

A common way to rate-limit is a **token bucket**.

::: algorithm Token bucket rate limiter {#alg-token-bucket}
```text
// Each client has a bucket holding up to CAPACITY tokens, refilled at RATE tokens per second.
WHEN a request arrives at time t
    tokens ← min(CAPACITY, tokens + (t − last) × RATE)    // refill for the time that has passed
    last ← t
    IF tokens ≥ 1 THEN
        tokens ← tokens − 1
        accept the request
    ELSE
        reject the request (429 Too Many Requests)
    ENDIF
```
A full bucket allows a short **burst** of up to CAPACITY requests; over a long time, no more than RATE requests per second get through.
:::

```python
# Token bucket: a client may make bursts of up to 3 requests, refilled at 1 request per second.
CAPACITY, RATE = 3, 1.0

tokens, last = CAPACITY, 0.0
arrivals = [0.0, 0.1, 0.2, 0.3, 0.4, 1.5, 1.6, 4.0, 4.1, 4.2, 4.3]   # times of requests, in seconds

for t in arrivals:
    tokens = min(CAPACITY, tokens + (t - last) * RATE)     # refill for the time that has passed
    last = t
    if tokens >= 1:
        tokens -= 1
        print(f"t={t:.1f}s  accepted   (tokens left {tokens:.1f})")
    else:
        print(f"t={t:.1f}s  rejected: 429 Too Many Requests")
```

Output:

```text
t=0.0s  accepted   (tokens left 2.0)
t=0.1s  accepted   (tokens left 1.1)
t=0.2s  accepted   (tokens left 0.2)
t=0.3s  rejected: 429 Too Many Requests
t=0.4s  rejected: 429 Too Many Requests
t=1.5s  accepted   (tokens left 0.5)
t=1.6s  rejected: 429 Too Many Requests
t=4.0s  accepted   (tokens left 2.0)
t=4.1s  accepted   (tokens left 1.1)
t=4.2s  accepted   (tokens left 0.2)
t=4.3s  rejected: 429 Too Many Requests
```

::: example Reading the token bucket {#ex-token-bucket}
Explain why the request at $t = 1.5$ is accepted but the one at $t = 1.6$ is rejected, and why the bucket is full again at $t = 4.0$.
::: solution
After the request at $0.2$ the bucket holds $0.2$ tokens. The rejected requests at $0.3$ and $0.4$ use nothing, but each refill adds $0.1$, so at $0.4$ it holds $0.4$. By $1.5$, another $1.1$ seconds have passed, adding $1.1$ tokens: $1.5$ in total, enough for one request, leaving $0.5$. At $1.6$ there are $0.5 + 0.1 = 0.6$ tokens, less than $1$, so the request is rejected. Between $1.6$ and $4.0$ the bucket gains $2.4$ tokens, which would make $3.0$ — exactly the capacity — so a new burst of three is allowed. A client that keeps to one request per second is never rejected.
:::
:::

::: widget tracer
code: tokens = 3 | last = 0 | for t in [0, 0, 0, 0, 2, 2, 2, 6]: |     tokens = min(3, tokens + (t - last)) |     last = t |     if tokens >= 1: |         tokens = tokens - 1 |         print(t, "accepted") |     else: |         print(t, "rejected")
vars: t; tokens; last
title: A token bucket, step by step
caption: The same algorithm with whole-second arrival times, capacity $3$ and one new token per second. Step through and watch `tokens`: a burst of four requests at time $0$ empties the bucket, so the fourth is rejected; two seconds later there are two tokens, so two of the next three requests get through. Predict the result for the request at time $6$ before you reach it.
:::

The same idea protects sign-in pages from password guessing: after a few failures, an account is locked for a while, or each further attempt must wait longer.

::: widget fsm
states: S0=No failures; S1=1 failure; S2=2 failures; L=Locked
start: S0
accept: S0
transitions: S0,fail,S1; S1,fail,S2; S2,fail,L; S0,ok,S0; S1,ok,S0; S2,ok,S0; L,fail,L; L,ok,L; L,wait,S0
input: fail fail ok fail fail fail ok wait ok
title: Locking an account after three failed sign-ins
caption: Each input is a sign-in attempt (`ok` = right password, `fail` = wrong) or `wait` (fifteen minutes pass). Step through: a correct password resets the count, three failures in a row lock the account, and while it is locked even the right password is refused. Then use the buttons: how many guesses per hour can an attacker make against this account? What is the drawback for the real owner, and how could an attacker misuse it?
:::

## Firewalls and proxies

::: definition Firewall {#def-firewall}
A **firewall** is hardware or software that inspects network traffic and allows or blocks it according to a set of **rules**. A **packet-filtering** firewall decides for each packet from its headers: source and destination IP address, protocol and port. A **stateful** firewall also remembers connections: it allows replies to connections that started inside, and blocks unrequested packets arriving from outside. An **application-level** firewall understands a protocol such as HTTP and can inspect requests themselves.
:::

Rules are usually checked **in order**, and the first matching rule decides. The last rule is a **default deny**: anything not explicitly allowed is blocked, following the secure-by-default principle. Here is a packet filter for a school web server:

```python
import ipaddress

# Rules are checked in order; the first rule that matches decides. (action, source, protocol, port)
rules = [
    ("allow", "0.0.0.0/0",    "tcp", 443),    # anyone may reach the web server over HTTPS
    ("allow", "0.0.0.0/0",    "tcp", 80),     # ... and over HTTP (which redirects to HTTPS)
    ("allow", "10.0.5.0/24",  "tcp", 22),     # remote login only from the IT office subnet
    ("deny",  "0.0.0.0/0",    "any", None),   # everything else is blocked
]

def decide(source, protocol, port):
    for number, (action, network, proto, rule_port) in enumerate(rules, start=1):
        if (ipaddress.ip_address(source) in ipaddress.ip_network(network)
                and proto in ("any", protocol)
                and rule_port in (None, port)):
            return action, number
    return "deny", None                        # nothing matched: deny by default

for packet in [("198.51.100.7", "tcp", 443), ("198.51.100.7", "tcp", 22),
               ("10.0.5.12", "tcp", 22), ("10.0.5.12", "udp", 53)]:
    action, rule = decide(*packet)
    print(packet, "->", action, "(rule", str(rule) + ")")
```

Output:

```text
('198.51.100.7', 'tcp', 443) -> allow (rule 1)
('198.51.100.7', 'tcp', 22) -> deny (rule 4)
('10.0.5.12', 'tcp', 22) -> allow (rule 3)
('10.0.5.12', 'udp', 53) -> deny (rule 4)
```

::: example Rule order matters {#ex-rule-order}
A technician moves the last rule (`deny` everything) to the top of the list. What happens? And what if, instead, rule 3 is changed to allow port $22$ from `0.0.0.0/0`?
::: solution
With `deny 0.0.0.0/0 any` first, it matches **every** packet, so every packet is denied and the later `allow` rules are never reached: the web server becomes unreachable. In a first-match list, specific exceptions must come **before** the general rule.

Allowing port $22$ from `0.0.0.0/0` would let anyone on the internet try to log in remotely to the server — automated programs constantly try common usernames and passwords against open login ports. Following least privilege, remote administration should be reachable only from the IT office (or through a VPN), and should use keys rather than passwords.
:::
:::

Organisations usually place servers that the public must reach — the website, the email server — in a separate network segment called a **DMZ** (demilitarised zone), with firewalls on both sides: the internet may reach the DMZ only on the services' ports, and the DMZ may reach the internal network hardly at all. If a public server is broken into, the attacker is still outside the internal network.

A **proxy server** is an intermediary that makes requests on behalf of others.

- A **forward proxy** sits in front of users. A school's web filter is one: students' browsers send their requests to it, and it fetches allowed pages, blocks harmful categories of site, scans downloads for malware and keeps a log. It can also **cache** popular pages, saving bandwidth.
- A **reverse proxy** sits in front of servers. Requests from the internet arrive at it, and it passes them to the real servers, which are never exposed directly. It can spread the load across several servers, handle TLS, filter malicious requests and absorb some denial-of-service traffic.

::: warning A firewall is not the whole answer
"We have a firewall, so we are safe" is a common and dangerous belief. A firewall must allow traffic to the services that are meant to be public — the website on port $443$ — and attacks **through** those services, such as injection, pass straight through it. It cannot stop a user who opens a malicious attachment or types a password into a phishing page, and it does nothing about a laptop that is infected elsewhere and then brought inside. Equally, NAT on a home router ([[networks-advanced/routing#def-nat]]) hides devices but is not a firewall. Firewalls are one layer of defence in depth, not a replacement for the others.
:::

## Injection: never trust input

Thursday's bug — the app that crashed for O'Brien — was a warning sign of a serious class of vulnerability. **Injection** happens when a program builds a command for another system (a database, a web page, the operating system) by **gluing user input into the command text**. Then a cleverly chosen input can change the meaning of the command itself.

Here is the mistake, in a toy program with its own small database in memory:

```python
import sqlite3

db = sqlite3.connect(":memory:")               # a throwaway database in memory
db.execute("CREATE TABLE students (name TEXT, form TEXT)")
db.executemany("INSERT INTO students VALUES (?, ?)",
               [("Ava Shah", "10B"), ("Liam O'Brien", "10C"), ("Mei Chen", "10B")])

def find_form_unsafe(name):
    query = "SELECT form FROM students WHERE name = '" + name + "'"   # DON'T: text glued into SQL
    print("SQL:", query)
    return db.execute(query).fetchall()

print(find_form_unsafe("Mei Chen"))
print(find_form_unsafe("Liam O'Brien"))
```

Output (ending with an error):

```text
SQL: SELECT form FROM students WHERE name = 'Mei Chen'
[('10B',)]
SQL: SELECT form FROM students WHERE name = 'Liam O'Brien'
Traceback (most recent call last):
  ...
sqlite3.OperationalError: near "Brien": syntax error
```

The apostrophe in O'Brien **ended the string** early, so the database tried to read `Brien'` as SQL. An innocent name caused a crash. A deliberately crafted input could do worse: by closing the string and adding SQL of its own, it could change the condition of the query — so that it matched every row, revealing other people's data — or add further commands. This is **SQL injection**, and for many years it was one of the most common ways that websites' databases were stolen.

::: definition Parameterised query {#def-parameterised}
A **parameterised query** (prepared statement) sends the SQL command with **placeholders** (`?`) and sends the values separately. The database fixes the structure of the command before it sees the values, so a value is always treated as data, whatever characters it contains, and can never change the command.
:::

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE students (name TEXT, form TEXT)")
db.executemany("INSERT INTO students VALUES (?, ?)",
               [("Ava Shah", "10B"), ("Liam O'Brien", "10C"), ("Mei Chen", "10B")])

def find_form(name):
    # The ? is a placeholder: the database receives the query and the value separately,
    # so the value is only ever treated as data, never as part of the SQL.
    return db.execute("SELECT form FROM students WHERE name = ?", (name,)).fetchall()

print(find_form("Mei Chen"))
print(find_form("Liam O'Brien"))
print(find_form("nobody' or something"))
```

Output:

```text
[('10B',)]
[('10C',)]
[]
```

O'Brien is found, and an input full of quotes and SQL words simply matches no student's name. The fix is not to try to spot "dangerous" characters — attackers are very good at finding ones you forgot — but to keep code and data apart.

The same pattern appears elsewhere. **Cross-site scripting** (XSS) is injection into web pages: if a site shows a comment exactly as typed, a comment containing HTML or JavaScript becomes part of the page and runs in other visitors' browsers. The defence is to **escape** text before putting it into HTML, so that special characters are shown rather than obeyed — `html.escape('<b>Hi</b> & "bye"')` gives `&lt;b&gt;Hi&lt;/b&gt; &amp; &quot;bye&quot;`, which a browser displays as the original characters — plus a policy header (CSP) that tells the browser which scripts it may run. More generally:

- **Validate** input against what is expected — an allow-list: a year group is a whole number from $7$ to $13$; a form name matches a pattern such as two digits and a letter. Reject anything else, on the **server** (checks in the browser help users but can be bypassed).
- **Keep code and data separate** — parameterised queries, escaping for HTML, never building shell commands from input.
- **Least privilege** — the web application's database account can read and write only the tables it needs, so even a successful injection is limited.

::: example Validating with an allow-list {#ex-allow-list}
A form on the homework app asks for a student's form group, such as `10B`. Write a check that accepts only a year from $7$ to $13$ followed by one capital letter, and explain why an allow-list is better than a list of forbidden characters.
::: solution
A regular expression describes exactly what is allowed; `re.fullmatch` requires the **whole** input to match, and the year is then checked as a number.

```python
import re

def valid_form(text):
    """A form is a year from 7 to 13 followed by one capital letter, e.g. 10B."""
    match = re.fullmatch(r"(\d{1,2})([A-Z])", text)
    return match is not None and 7 <= int(match.group(1)) <= 13

for text in ["10B", "7A", "14C", "10b", "10B 11C", ""]:
    print(repr(text), "->", "ok" if valid_form(text) else "rejected")
```

Output:

```text
'10B' -> ok
'7A' -> ok
'14C' -> rejected
'10b' -> rejected
'10B 11C' -> rejected
'' -> rejected
```

An allow-list states what valid input looks like and rejects **everything else**, including inputs nobody thought of. A block-list of "dangerous" characters must anticipate every trick — other quote characters, encodings, unusual Unicode — and one omission is enough for an attacker. Validation is still not a replacement for parameterised queries: a name field must accept apostrophes, so it cannot be made "safe" by validation alone. The two defences work together.
:::
:::

::: quiz
Which is the most effective defence against SQL injection?
- [ ] Removing every apostrophe from user input
- [ ] A firewall in front of the web server
- [x] Parameterised queries
- [ ] Hiding the database's table names
::: solution
Parameterised queries keep the input out of the command's structure, so no input can change the command. Removing apostrophes breaks genuine names like O'Brien and misses other tricks; the firewall must allow web requests through, and the injection arrives inside an ordinary web request; and hiding names is "security through obscurity" — attackers can often discover them, and the flaw remains.
:::
:::

## Passwords, updates and people

### Storing passwords

A website must check passwords without being able to reveal them. It stores, for each user, a **salt** — a random value, different for every user — and a **slow hash** of the salt and password together ([[networks-advanced/encryption-and-keys#def-hash]]).

```python
import hashlib, hmac, os

def hash_password(password):
    salt = os.urandom(16)                                   # 16 random bytes, different for every user
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 600_000)
    return salt, digest                                     # store both; never store the password

def check_password(password, salt, stored):
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 600_000)
    return hmac.compare_digest(digest, stored)              # compare in constant time

salt1, stored1 = hash_password("correct horse battery")
salt2, stored2 = hash_password("correct horse battery")    # a second user, same password
print("same stored hash for both users?", stored1 == stored2)
print("right password accepted:", check_password("correct horse battery", salt1, stored1))
print("wrong password accepted:", check_password("correct horse battery!", salt1, stored1))
```

Output:

```text
same stored hash for both users? False
right password accepted: True
wrong password accepted: False
```

The **salt** means two users with the same password have different stored hashes, so an attacker who steals the database cannot spot shared passwords or use a precomputed table of hashes of common passwords; each guess must be tried for each user separately. The **slowness** — here $600\,000$ rounds of SHA-256, taking a noticeable fraction of a second — makes no difference to a user signing in once, but makes guessing millions of passwords very expensive. Real systems use a well-tested library function such as this one (or scrypt, bcrypt or Argon2), never a home-made scheme.

### Patching

Friday's announcement is routine. Every large program has bugs, and some of them are security vulnerabilities. When one is found, the maker publishes a fix — a **patch** — and, often, a description of the problem. From that moment, attackers know about the flaw too, and systems that are not updated become easy targets; many successful attacks use vulnerabilities for which a patch had been available for months. A vulnerability that is exploited before a patch exists is a **zero-day**. Defences: install updates promptly (automatically where possible), keep an inventory of what software runs where, replace systems whose makers no longer provide updates, and reduce the **attack surface** by switching off services that nobody uses.

### People

Many attacks target people rather than machines: phishing emails and messages, phone calls pretending to be the IT department, fake invoices. The defences are partly technical — spam filters, multi-factor authentication, warnings on emails from outside the organisation — and partly human: training, a culture where staff feel able to check an odd request and to report a mistake quickly without fear, and procedures such as always confirming payment changes by phone. Organisations also **plan for failure**: regular backups kept separately from the network (so that ransomware cannot encrypt them too), logs that are monitored, and a rehearsed plan for what to do when something goes wrong.

::: history
On 2 November 1988 a self-copying program written by a graduate student, Robert Tappan Morris, spread across the young internet, exploiting known weaknesses in email and other servers. A flaw in its design made it re-infect machines over and over, and it slowed or stopped thousands of computers — a large fraction of the internet at the time. The **Morris worm** was the first internet attack to make headline news; it led directly to the creation of the CERT Coordination Center at Carnegie Mellon University to coordinate responses to security incidents, and Morris became one of the first people convicted under the United States' new computer crime law. In the UK, the Computer Misuse Act 1990 made unauthorised access to computers a criminal offence. The same years saw the first packet-filtering **firewalls**, as organisations realised that connecting to the internet meant connecting to everyone.
:::

## Where this leads

The last chapter of the course, [[networks-advanced/cloud-computing]], asks what changes when an organisation's servers, data and security are run by a cloud provider: who is responsible for which layer of defence, and what new risks appear. Writing secure software is a subject in its own right: [[databases-and-sql/integrity-and-privacy]] returns to protecting the data in databases, and the university treatment of these topics is in [Computer Science Atlas: web security](/a/cs/lesson.php?c=security&l=web-security) and [Computer Science Atlas: network security](/a/cs/lesson.php?c=security&l=network-security). Many universities, companies and governments run legal capture-the-flag competitions and courses where students practise these skills on systems built for the purpose.

::: summary
- Security protects **confidentiality, integrity and availability**, supported by authentication and authorisation. Use **defence in depth**: independent layers multiply the protection ([[#thm-defence-in-depth]]); give **least privilege**; **deny by default**.
- **Interception** (sniffing, evil twins) is defeated by encryption: TLS/HTTPS end to end, WPA2/WPA3 on Wi-Fi, VPNs on untrusted networks, and never ignoring certificate warnings.
- **Spoofing** fakes identities (email, IP, DNS, ARP); defences prove identity cryptographically (signatures, certificates, DKIM, DNSSEC), filter forged traffic, and use multi-factor authentication.
- **Denial of service** attacks availability; defences are spare and distributed capacity, upstream filtering, **rate limiting** (token bucket, account lockout) and securing devices so botnets cannot form.
- **Firewalls** filter by rules, first match wins, default deny; stateful firewalls track connections; **DMZs** separate public servers. **Forward proxies** filter and cache for users; **reverse proxies** protect servers. A firewall is one layer, not a complete defence.
- **Injection** (SQL, XSS) comes from mixing input into commands: use **parameterised queries**, escape output, validate input on the server against an allow-list.
- Store passwords as **salted, slow hashes**; **patch** promptly; train and support people; keep separate backups. Only ever test systems you own or have written permission to test.
:::

## Exercises

::: exercise Threats and defences {level=1}
Match each threat to the best defence and say which part of the CIA triad it protects: (a) someone on café Wi-Fi reading a student's messages; (b) a flood of requests that makes the school website unusable; (c) an email that pretends to be from the head teacher; (d) a website database storing passwords in plain text.
::: solution
(a) Encryption in transit (HTTPS/TLS, or a VPN) — confidentiality. (b) Rate limiting, filtering by the provider and spare or distributed capacity — availability. (c) Email authentication (SPF, DKIM, DMARC) plus staff checking unusual requests by phone — integrity and authentication (the message's origin is not what it claims). (d) Store salted, slow hashes instead of passwords — confidentiality (of the passwords, if the database is stolen).
:::
:::

::: exercise First match {level=1}
Using the firewall rules in this chapter, decide what happens to each packet and which rule decides: (a) from `203.0.113.9`, TCP port $80$; (b) from `10.0.5.200`, TCP port $443$; (c) from `10.0.6.1`, TCP port $22$; (d) from `10.0.5.1`, UDP port $22$.
::: solution
(a) Allowed by rule 2 (anyone, TCP $80$). (b) Allowed by rule 1 — it matches rule 1 before rule 3 is ever considered. (c) Denied by rule 4: `10.0.6.1` is not in `10.0.5.0/24`, so rule 3 does not match. (d) Denied by rule 4: rule 3 is only for TCP.
:::
:::

::: exercise Layers of defence {level=1 check="1/2500"}
Using [[#thm-defence-in-depth]], what fraction of phishing attempts lead to a stolen account if $1$ in $10$ gets past the filter, $1$ in $5$ of those is acted on by a user, and two-factor authentication stops all but $1$ in $50$ stolen passwords? (Enter the fraction.) Why might the true figure be worse?
::: solution
$\frac{1}{10} \times \frac{1}{5} \times \frac{1}{50} = \frac{1}{2500}$. The calculation assumes the layers fail **independently**. A carefully made phishing email that gets past the filter is probably also more convincing to the user, and a fake sign-in page that asks for the two-factor code as well defeats both the user and the second factor at once, so the real chance can be much higher. Phishing-resistant second factors (security keys that check the website's real domain) break this link.
:::
:::

::: exercise Token bucket {level=2 check="5"}
A server uses a token bucket with capacity $2$ and a refill rate of $1$ token per second, starting full at time $0$. Requests arrive at times $0, 0.5, 1.0, 1.2, 3.0, 3.1, 3.2$ seconds. How many are accepted? (Enter the number.)
::: solution
| time | tokens after refill | decision | tokens after |
|---|---|---|---|
| $0$ | $2$ | accept | $1$ |
| $0.5$ | $1.5$ | accept | $0.5$ |
| $1.0$ | $1.0$ | accept | $0$ |
| $1.2$ | $0.2$ | reject | $0.2$ |
| $3.0$ | $\min(2,\ 0.2 + 1.8) = 2$ | accept | $1$ |
| $3.1$ | $1.1$ | accept | $0.1$ |
| $3.2$ | $0.2$ | reject | $0.2$ |

**Five** requests are accepted and two rejected. Running the chapter's program with `CAPACITY, RATE = 2, 1.0` and these arrival times prints the same decisions.
:::
:::

::: exercise Fix the query {level=2}
This function crashes for some names and is open to SQL injection. Explain why and rewrite it safely.

```python
def add_student(db, name, form):
    db.execute("INSERT INTO students VALUES ('" + name + "', '" + form + "')")
```
::: solution
The name and form are glued into the SQL text, so a quote in a name (O'Brien) ends the string early and causes a syntax error, and a crafted value could add SQL of its own and change what the command does. Use placeholders so the values are sent separately as data:

```python
def add_student(db, name, form):
    db.execute("INSERT INTO students VALUES (?, ?)", (name, form))
```

Testing with the chapter's database, `add_student(db, "Niamh O'Neill", "10A")` followed by `db.execute("SELECT * FROM students WHERE form = ?", ("10A",)).fetchall()` gives `[("Niamh O'Neill", '10A')]`. It would also be sensible to **validate** `form` against the expected pattern before inserting it.
:::
:::

::: exercise Salt {level=2}
A website stores unsalted SHA-256 hashes of passwords, and its database is stolen. (a) Explain how an attacker can quickly find many users' passwords, and why users who share a password are especially exposed. (b) Explain how adding a different salt for each user, and making the hash slow, defeats these attacks. (c) What should users of the site do, and why does it matter if they reused the password elsewhere?
::: solution
(a) SHA-256 is fast and the same password always gives the same hash. The attacker can hash millions of common passwords per second — or look them up in a precomputed table — and match the results against the whole database at once. Every user with `password123` has the identical hash, so one successful guess reveals all of them, and the most common hashes show which passwords to attack first.

(b) With a random salt per user, identical passwords have different hashes, precomputed tables are useless (they would be needed for every possible salt), and each guess must be hashed separately for each user. A slow hash (hundreds of thousands of rounds, or a memory-hard function) multiplies the cost of every guess, so trying a large list of passwords against many users becomes impractical, while one sign-in remains quick.

(c) Change their password on the site — and on every other site where they used the same password, because attackers try stolen email-and-password pairs on many other services. Using a password manager to create a different password for each site, and turning on two-factor authentication, limits the damage of any one breach.
:::
:::

::: exercise A firewall policy {level=3}
A school has three network segments: the **internet**, a **DMZ** containing the public web server (`192.168.100.10`, HTTPS only), and the **internal** network `10.0.0.0/16` with staff and students' computers and a records server `10.0.1.5`, which the web server needs to query on database port $5432$. Write a first-match rule list for the firewall that joins the three, with a short reason for each rule. State any assumption about whether the firewall is stateful.
::: solution
Assume a **stateful** firewall: replies to allowed connections are let back in automatically. Rules, in order:

| # | from | to | protocol/port | action | reason |
|---|---|---|---|---|---|
| 1 | internet | `192.168.100.10` | TCP $443$ | allow | the public website |
| 2 | internet | `192.168.100.10` | TCP $80$ | allow | redirect plain HTTP to HTTPS |
| 3 | `192.168.100.10` | `10.0.1.5` | TCP $5432$ | allow | only the web server may reach only the records database, only on its port |
| 4 | `10.0.0.0/16` | `192.168.100.10` | TCP $443$ | allow | staff and students can use the website too |
| 5 | `10.0.0.0/16` | internet | TCP $80$, $443$ via the school's web proxy | allow | browsing, filtered by the proxy |
| 6 | IT office subnet | `192.168.100.10` | TCP $22$ | allow | administration only from IT |
| 7 | any | any | any | deny | default deny: everything else, including internet → internal and DMZ → internal on any other port |

The key ideas are that the internet can reach only the DMZ, only on the website's ports; the DMZ can reach the internal network only through the single connection the application needs (so a broken-into web server cannot be used to explore the school's computers); and everything not listed is denied. In addition, the database account used by the web server should have only the permissions it needs, as a further layer.
:::
:::

::: exercise Evaluating defences {level=3}
A small business's only security measure is a firewall on its internet router. Its staff use the same password for everything, its email server software has not been updated for two years, and its backups are on a drive permanently connected to the office network. Evaluate the business's security using the ideas in this chapter, and recommend the three changes that would reduce its risk most, with reasons.
::: solution
**Evaluation.** The business relies on a single layer, which contradicts defence in depth. The firewall must allow email in, so attacks on the unpatched email server pass through it; two years of missed updates almost certainly include publicly known vulnerabilities that automated attacks look for, so this is a likely way in. Shared passwords mean one phishing success or one breached website gives access to everything, and nothing (such as two-factor authentication) stops a stolen password being used. The always-connected backup drive can be encrypted or deleted by ransomware along with the originals, so a single incident could destroy all the business's data. Availability, confidentiality and integrity are all at serious risk.

**Recommendations.**
1. **Patch** the email server now and turn on automatic updates (or move email to a well-maintained provider): this closes the most likely route in.
2. **Unique passwords with a password manager, plus multi-factor authentication** on email and remote access: a stolen password then no longer opens everything.
3. **Backups that are disconnected or kept off site** (and occasionally tested by restoring): whatever else goes wrong, data can be recovered.

Other good steps — staff training on phishing, least-privilege accounts, monitoring logs — add further layers, but these three remove the largest risks for the least cost.
:::
:::
