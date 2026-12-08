Jamie, a Year 8 student, gets this email on a Sunday evening:

> **From:** Northbridge Bank Security <alerts@northbridgebank.example.account-check.example>
> **Subject:** URGENT: your account will be closed in 24 hours
>
> Dear customer, we have detected unusual activity on you're account. To avoid it being closed, confirm your details within 24 hours at the link below.

Jamie does have a young saver's account at Northbridge Bank (a made-up bank for this chapter). The message has the bank's logo and looks official. Should Jamie click?

No — and by the end of this chapter you will be able to explain exactly why, from four separate clues. This chapter is about **threats**: the ways in which data, devices and people can be harmed through a network. Networks are useful because they connect everyone, and that is also what makes them a target. We look at **malware**, **phishing**, **social engineering**, **weak passwords** and **interception** — for each one, what it is, *why* it works, and how to recognise it. The aim is the same as learning how a disease spreads: not to spread it, but to protect yourself and others. For each threat we name the main defences; [[networks-and-security/defences]] then explains them properly.

::: warning Only ever test what you own
Everything in this chapter is about **recognising** threats and **defending** against them. Trying to get into, test or interfere with any account, device or network that you do not own, without permission, is against the rules of every school and is a crime in most countries, even "just to see if it works". The programs here only run on made-up data on your own computer. If you ever find a security problem in a website or app, or something online worries you, tell a trusted adult — a parent, carer or teacher.
:::

## What makes something a threat? {#sec-threat}

::: definition Cyber security {#def-cyber-security}
**Cyber security** is protecting computers, networks, programs and data from being accessed, changed, damaged or made unavailable by people who should not be able to. A **threat** is anything that could cause that harm; a **vulnerability** is a weakness — in software, in a system's set-up or in people's habits — that a threat could make use of.
:::

Security people usually think of three things worth protecting about data: keeping it **private** (only the right people can read it), keeping it **correct** (nobody can secretly change it) and keeping it **available** (it is there when the right people need it). Every threat in this chapter attacks at least one of these.

One fact shapes the whole subject: **most successful attacks trick a person rather than break a computer.** Modern systems are well protected, so it is often easier to persuade someone to open the door than to break it down. That is good news, because it means that what *you* know and do makes a real difference.

## Malware {#sec-malware}

::: definition Malware {#def-malware}
**Malware** (short for *malicious software*) is any program written to harm a computer, its data or its user, or to use them without permission.
:::

Malware is usually described by how it spreads and what it does:

| kind | how it spreads or what it does |
|---|---|
| **virus** | attaches itself to another program or file, and spreads when that file is copied and opened |
| **worm** | spreads **by itself** across a network, from computer to computer, through a weakness in software that has not been updated |
| **Trojan** (Trojan horse) | pretends to be something useful — a free game, a "cheat", a document — but carries hidden harmful code |
| **ransomware** | scrambles (encrypts) the files on a computer and demands payment to unscramble them |
| **spyware** | secretly records what the user does — the websites visited, or the keys pressed — and sends it to someone else |
| **adware** | fills the screen with unwanted adverts, often installed alongside free software |

**Why it works.** Malware needs a way in, and there are only a few: a person **runs** something they should not (an email attachment, a download from an unofficial site, a file on a found USB stick), or a program has a **vulnerability** that has not yet been fixed. Most malware that reaches computers relies on one of these two.

**Main defences.** Keep the operating system and apps **updated**, so known vulnerabilities are fixed; use **anti-malware** software; install apps only from **official** stores and websites; do not open unexpected attachments; and keep **backups**, so that even ransomware cannot take your work away.

### How a worm spreads — and how updates stop it

A worm is the most "network" of the threats: it moves from a computer to the computers it is connected to, using a weakness they share. A computer that has installed the **update** fixing that weakness, which we call **patched**, cannot be infected. We can model this with the same dictionary of links we used in [[networks-and-security/types-of-network#ex-reach]], spreading in **rounds**: in each round, every newly infected computer passes the worm to its unpatched neighbours.

::: example A worm in a small network {#ex-worm}
Six computers A–F are linked as in the figure below. A is infected. Computer C has installed the update; the others have not. Which computers are infected, and after how many rounds? What changes if B has been updated as well?
::: solution
```python
links = {"A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "F"],
         "D": ["B"], "E": ["B", "F"], "F": ["C", "E"]}
patched = ["C"]
infected = ["A"]
round_number = 0
new = ["A"]
while len(new) > 0:
    round_number = round_number + 1
    next_new = []
    for computer in new:
        for neighbour in links[computer]:
            if neighbour not in infected and neighbour not in patched:
                infected.append(neighbour)
                next_new.append(neighbour)
    new = next_new
    print("round", round_number, "infected:", infected)
```

Output:

```text
round 1 infected: ['A', 'B']
round 2 infected: ['A', 'B', 'D', 'E']
round 3 infected: ['A', 'B', 'D', 'E', 'F']
round 4 infected: ['A', 'B', 'D', 'E', 'F']
```

The list `new` holds the computers infected in the last round; only they can pass the worm on. C blocks the route A → C → F, but the worm reaches F anyway, the long way round through B and E. In round 4 nothing new is infected, `new` becomes empty and the loop stops: five computers are infected after three rounds.

Now change one line to `patched = ["B", "C"]`:

```text
round 1 infected: ['A']
```

Both of A's neighbours are patched, so the worm cannot leave A at all, and D, E and F are protected **even though they never installed the update themselves**. Every unpatched computer is a way in for the others, and updating your own device helps protect everyone on your network.
:::
:::

::: widget graph
nodes: A@0,1; B@1,2; C@1,0; D@2,3; E@2,1.5; F@2.5,0
edges: A-B; A-C; B-D; B-E; C-F; E-F
algorithm: bfs
start: A
title: The network of the worm example
caption: Step through a breadth-first search from A: the order in which computers are reached is the order in which a worm with no patched computers would infect them, level by level. Now imagine C is patched and remove it in your head: F is still reached through E. Which computers would you patch first to protect the most others?
:::

::: quiz
A message from a friend's account says "LOL is this you in this video??" with a link to download a file called `video.mp4.exe`. Which kind of malware is this most likely to be?
- [ ] A worm, because it spreads through a software weakness
- [x] A Trojan, because it pretends to be something harmless so that you run it
- [ ] Adware, because it shows a video
- [ ] It cannot be malware, because it came from a friend
::: solution
It is most likely a **Trojan**: the name pretends it is a video, but the real ending `.exe` means it is a program, which would run on your computer. Messages like this are often sent automatically from accounts that have already been taken over, so a friend's name is no guarantee. Don't open it; tell the friend by another route (in person, or a phone call) that their account may have been taken over, and tell an adult.
:::
:::

## Phishing {#sec-phishing}

::: definition Phishing {#def-phishing}
**Phishing** is sending messages — emails, texts, social-media messages — that pretend to come from a trusted organisation or person, to trick people into revealing passwords, card numbers or other personal information, or into opening malware. The name is a play on "fishing": many messages are sent out as bait in the hope that a few people will bite.
:::

**Why it works.** Phishing works on feelings, not on computers. Messages create **urgency** ("within 24 hours"), **fear** ("your account will be closed"), **excitement** ("you have won") or **curiosity** ("is this you?"), so that people act before they think. They copy logos and the style of real messages, which costs nothing.

The warning signs, all of which appear in Jamie's email:

1. **Urgency or threats**: "URGENT", "within 24 hours", "will be closed".
2. **A request for passwords or personal details**: real banks and schools never ask you to confirm your password by email.
3. **A generic greeting**: "Dear customer", although your bank knows your name.
4. **Spelling and grammar mistakes**: "you're account".
5. **A sender address or link that is not quite right.** This one needs a closer look.

### Reading a domain name properly

In [[networks-and-security/ip-and-dns]] we learnt that a domain name is read from **right to left**. The part that matters is the end: whoever owns the last two parts (`northbridgebank.example`) controls everything in front of them (`www.northbridgebank.example`, `help.northbridgebank.example`). But anyone can register a different domain and put the bank's name at the **front** of it.

::: example Does this link really belong to the bank? {#ex-domain}
Write a function that takes a link and the bank's real domain, `northbridgebank.example`, and decides whether the link's host belongs to that domain. Test it on four links, including the one in Jamie's email.
::: solution
In a link such as `https://www.northbridgebank.example/login`, the host is between the second and third `/`, so `link.split("/")` puts it at index 2. The host belongs to the bank if it **is** the domain, or **ends with** a dot followed by the domain.

```python
def host_of(link):
    return link.split("/")[2]

def belongs_to(link, domain):
    host = host_of(link)
    return host == domain or host.endswith("." + domain)

real = "northbridgebank.example"
for link in ["https://www.northbridgebank.example/login",
             "https://northbridgebank.example.account-check.example/login",
             "https://www.n0rthbridgebank.example/login",
             "https://help.northbridgebank.example/contact"]:
    print(host_of(link), belongs_to(link, real))
```

Output:

```text
www.northbridgebank.example True
northbridgebank.example.account-check.example False
www.n0rthbridgebank.example False
help.northbridgebank.example True
```

The second link is the one from Jamie's email. It *starts* with the bank's name, but reading from the right, it belongs to `account-check.example`, which could be anyone. The third replaces the letter `o` with the digit `0` — a **lookalike** name that is easy to miss when reading quickly. The first and fourth really are the bank's.

Browsers and email services run much more thorough checks than this, but the idea is the one you should use with your own eyes: **read the domain from the right**.
:::
:::

So Jamie's four clues are: the urgent threat, the request to "confirm your details", the generic greeting and spelling mistake, and — most certainly — a sender and link on a domain that is not the bank's. The right thing to do is not to click, not to reply, and to check by going to the bank's real website or app **directly** (typed in or from a bookmark, not from the email), or by asking a parent or carer to phone the bank on the number on the back of the card. Then report the message as phishing and delete it.

::: warning "It looked exactly like the real thing"
Logos, colours, the layout of real emails and even the sender's *name* ("Northbridge Bank Security") cost nothing to copy, so how a message looks proves nothing about who sent it. Only things that are hard to fake count: the **real domain** of the link and sender, and a check made through a route you chose yourself. The same goes for messages that seem to come from a friend: their account may have been taken over.
:::

## Social engineering {#sec-social}

Phishing is one kind of a wider family of tricks.

::: definition Social engineering {#def-social}
**Social engineering** means manipulating people into giving away information or access, or doing something that weakens security, by exploiting trust, helpfulness, fear or curiosity rather than technical weaknesses.
:::

It can happen face to face, by phone or online:

- **Pretexting**: inventing a believable story. "Hi, it's Dan from IT. We're fixing the email system and need your password to move your account."
- **Shoulder surfing**: watching someone type a password or PIN.
- **Tailgating**: following someone through a door that needs a pass, relying on politeness to hold it open.
- **Baiting**: leaving something tempting — a USB stick labelled "Exam answers" — for someone to plug in.

**Why it works.** People are helpful, trust uniforms and confident voices, and do not like to seem rude. Attackers rely on that. **Defences** are simple rules that everyone agrees in advance, so nobody has to feel rude: **no real IT department ever needs your password**; check a caller's story by contacting the organisation through a number or address you already know; cover the keypad; don't let people you don't know follow you through a secure door; never plug in a found USB stick — hand it in.

::: example Spot the trick {#ex-social}
For each situation, name the technique and say what the person should do.

1. Priya gets a message: "Hey, it's your cousin, I've got a new number. Can you send me the code that just arrived on your phone? I sent it to you by mistake."
2. A man in a high-visibility jacket at the school's side gate says he is from the internet company and asks a student to let him in to "check the cables".
3. Leo finds a USB stick in the car park labelled "Staff salaries".
::: solution
1. **Pretexting** (with phishing). The "code" is almost certainly a **one-time login code** for one of Priya's own accounts: someone is trying to sign in as her, and needs the code sent to her phone. She should never share it, should contact her cousin on the old number or in person, and tell a parent.
2. **Pretexting and tailgating.** A real engineer would have an appointment and would sign in at reception. The student should politely send him to reception and tell a member of staff.
3. **Baiting.** The label is designed to make someone curious enough to plug it in; it may carry malware. Leo should not plug it in anywhere, and should hand it to a teacher.
:::
:::

## Weak passwords {#sec-passwords}

A password is only as good as how hard it is to guess. There are three ways passwords commonly fail.

1. **Common passwords.** Millions of people choose the same few: `123456`, `password`, `qwerty`, a pet's name, a football team followed by a year. Automated programs try these first, so they fall in seconds.
2. **Short passwords.** A short password has few possible combinations, so a computer can try every one.
3. **Reused passwords.** When one website is broken into and its password list stolen, attackers try the same email and password on hundreds of other sites. If you used the same password everywhere, one leak unlocks everything.

How many combinations are there? If a password has $L$ characters, each chosen from $N$ possible symbols, the number of different passwords is $N \times N \times \dots \times N$ ($L$ times).

::: theorem Counting passwords {#thm-keyspace}
A password of length $L$, each character chosen from $N$ symbols, can be any one of
$$
N^L
$$ {#eq-keyspace}
different passwords. Making it one character longer multiplies the number by $N$.
:::

::: proof
There are $N$ choices for the first character. For each of them there are $N$ choices for the second, giving $N \times N = N^2$ pairs; for each pair, $N$ choices for the third, giving $N^3$; and so on. After $L$ characters there are $N^L$ possibilities. Adding one more character multiplies the count by $N$ once more.
:::

::: example How long to try them all? {#ex-keyspace}
If a password is chosen completely **at random**, someone who has stolen a copy of a website's password file might test it with a fast computer making about a billion guesses a second. How many possible passwords are there, and how many days would trying every one take, for a 4-digit PIN, 6 small letters, 8 letters and digits, and 12 letters and digits? (Letters and digits: 26 small + 26 capital + 10 digits = 62 symbols.)
::: solution
```python
guesses_per_second = 1_000_000_000
options = [("4-digit PIN", 10, 4), ("6 small letters", 26, 6),
           ("8 letters and digits", 62, 8), ("12 letters and digits", 62, 12)]
for name, symbols, length in options:
    total = symbols ** length
    days = total / guesses_per_second / 86400
    print(f"{name:<22}{total:>30,}{days:>15,.2f} days")
```

Output:

```text
4-digit PIN                                   10,000           0.00 days
6 small letters                          308,915,776           0.00 days
8 letters and digits             218,340,105,584,896           2.53 days
12 letters and digits  3,226,266,762,397,899,821,056  37,341,050.49 days
```

(In Python, `1_000_000_000` is a billion — the underscores just make it readable — and `:,` in an f-string puts commas in big numbers. A day has $60 \times 60 \times 24 = 86{,}400$ seconds.)

A 4-digit PIN or 6 small letters can be tried in well under a second; 8 letters and digits in about two and a half days; but 12 letters and digits would take over 37 million days — more than 100,000 years. Each extra character multiplies the work by 62, so **length is the most powerful thing you can add**. But all of this assumes the password was chosen at random. `Tulip2012` has 9 letters and digits, but it is a word plus a year, so it would be among the first guesses.

A bank card PIN is only safe because the bank **locks** the card after three wrong guesses, so nobody gets to try 10,000. You will see this defence in [[networks-and-security/defences]].
:::
:::

::: widget tracer
code: options = [("PIN", 10, 4), ("6 letters", 26, 6), ("8 mixed", 62, 8)] | for name, symbols, length in options: |     total = symbols ** length |     print(name, total)
vars: name; symbols; length; total
caption: The counting rule $N^L$ in three steps. Watch how much bigger `total` gets each time: from 10 thousand to about 309 million to about 218 million million. What would one more character do to the last number?
:::

**Main defences:** long passphrases or random passwords from a password manager, a **different** password for every important account, two-factor authentication, and websites that lock or slow down repeated guesses.

## Interception {#sec-interception}

The last threat comes straight from how networks work. In [[networks-and-security/protocols-and-layers]] we saw that your data crosses many links and routers, and in [[networks-and-security/wired-and-wireless]] that Wi-Fi signals can be received by anyone in range.

::: definition Interception {#def-interception}
**Interception** is capturing data while it travels across a network, so that someone other than the sender and receiver can read it — and possibly change it — on the way. When someone secretly places themselves between two parties and passes messages on, reading or altering them, it is called a **man-in-the-middle** attack.
:::

::: widget packets
message: MEET AT THE LIBRARY AT 4
size: 5
seed: 7
title: Who handles your packets?
caption: A message crossing a small network of routers. Every router on a packet's route handles the packet and could, in principle, read it. If the message is not encrypted, anyone who controls a router, or who receives the Wi-Fi signal at the start, can read it as easily as the receiver can. Encryption does not stop the packets being carried this way; it makes their contents unreadable to everyone except the receiver.
:::

**Why it works.** The internet was designed in the 1970s for a small group of researchers who trusted each other, so its basic protocols do not hide the contents of packets. On an unencrypted connection — a website using `http://` rather than `https://`, or an open Wi-Fi network — the data is readable by anyone able to receive it. A **fake hotspot**, a Wi-Fi network with a friendly name like "Free Station WiFi" set up by an attacker, puts the attacker in the middle of everything its users send.

**Main defences:** **encryption** — HTTPS for websites, WPA2/WPA3 for Wi-Fi, encrypted messaging apps — which means that even captured data cannot be read or changed unnoticed. Using only networks you know, and mobile data rather than unknown open Wi-Fi for anything important, helps too. How encryption works is the subject of [[networks-and-security/encryption-basics]].

::: quiz
Which **two** of these show that security is "about people as much as technology"?
- [x] A phishing email that copies a bank's logo and creates panic
- [ ] Encrypting data before it is sent over Wi-Fi
- [x] A caller pretending to be from IT and asking for a password
- [ ] A software update that fixes a vulnerability
::: solution
Phishing and pretexting both work by tricking a **person** — panic in one case, trust in a confident caller in the other — and no amount of technology helps if the person hands over their password. Encryption and updates are technical **defences**.
:::
:::

::: history
On 2 November 1988 a self-copying program was released onto the internet, which then connected about sixty thousand computers, mostly at universities and research labs. It spread through weaknesses in common software and by guessing weak passwords, and because a bug made it copy itself far more often than intended, it slowed or stopped thousands of computers within a day. This **Morris worm** was one of the first programs to spread across the internet by itself. It showed how much the internet relied on trust, and led directly to the creation of the first **Computer Emergency Response Team** (CERT), at Carnegie Mellon University, to coordinate responses to security problems — teams like it now exist in almost every country.
:::

## Where this leads {#sec-leads}

This chapter has described threats; the next, [[networks-and-security/defences]], is about stopping them: strong passwords and password managers, two-factor authentication, updates, anti-malware, firewalls and backups. [[networks-and-security/encryption-basics]] explains the idea behind the encryption that defeats interception. Later, in [[networks-advanced/network-security]], you will look at threats from the side of the people who run networks and write networked software — spoofing, denial of service and injection attacks — and at how they defend against them. [[digital-citizenship]] covers the personal side of staying safe online.

::: summary
- **Cyber security** protects systems and data from unauthorised access, change or damage. A **threat** can cause harm; a **vulnerability** is a weakness it could use. Most successful attacks trick a **person**.
- **Malware** — viruses, worms, Trojans, ransomware, spyware, adware — gets in when someone runs something they shouldn't, or through unfixed vulnerabilities. Defences: updates, anti-malware, official app stores, backups.
- **Phishing** messages pretend to come from someone trusted and use urgency and fear. Check the **real domain**, read from the right; check through a route you choose yourself.
- **Social engineering** exploits trust and politeness: pretexting, shoulder surfing, tailgating, baiting. No real IT department needs your password.
- **Weak passwords** fail because they are common, short or reused; a random password of length $L$ from $N$ symbols has $N^L$ possibilities, so length matters most.
- **Interception** captures data in transit, especially on unencrypted connections and open or fake Wi-Fi. Defence: encryption (HTTPS, WPA2/WPA3).
- Never test security on anything you do not own; if something worries you, tell a trusted adult.
:::

## Exercises

::: exercise Name the malware {level=1}
Which kind of malware is described?

1. All the photos on a family laptop suddenly have strange names and cannot be opened, and a message asks for payment to get them back.
2. A free "game booster" app turns out to send the user's messages to a stranger.
3. A program spreads from computer to computer across a school network with nobody opening anything, through a weakness in software that had not been updated.
::: solution
1. **Ransomware**. (Backups mean the family can restore the photos without paying.)
2. A **Trojan** that installs **spyware**: it pretended to be useful, and secretly sends the user's data away.
3. A **worm**. Installing updates would have closed the weakness it used.
:::
:::

::: exercise Spot the signs {level=1}
A text message says: "Congratulations!! You have won a free games console. Claim within 1 hour at prizes-claim.example — just enter your name, address and date of birth." List four warning signs.
::: solution
Any four of: it is **too good to be true** (a prize from a competition you never entered); **urgency** ("within 1 hour"); it asks for **personal information** (name, address, date of birth, which can be used to pretend to be you); the **domain** is not that of any company you know; the excited tone with "!!". Don't reply or follow the link; delete it and tell an adult if you are unsure.
:::
:::

::: exercise What should Mia do? {level=1}
Mia is logged in at a school computer when the phone rings: "This is the IT department. We're moving your account to a new server and need your password to do it." What should Mia do, and why?
::: solution
Mia should **not** give her password, say politely that she will contact IT herself, and tell a teacher. A real IT department can do its work **without** knowing anyone's password — the people running a system can reset or move accounts directly — so a request for a password is a sure sign of **social engineering** (pretexting). If in doubt, she can contact IT through the school's usual route, not a number the caller gives.
:::
:::

::: exercise PIN combinations {level=2 check="10000"}
How many different 4-digit PINs are there (each digit 0–9)? Why is a bank card still reasonably safe with such a short PIN? (Enter the number of PINs.)
::: solution
$10^4 = $ **10,000** PINs, from 0000 to 9999. A computer could try them all instantly — but nobody is allowed to: the card is **locked after three wrong attempts**, so a guesser has 3 chances in 10,000. The limit on guesses does the protecting, not the length of the PIN. (This is also why you should never choose a PIN such as 1234 or your birthday, which would be among the three guesses.)
:::
:::

::: exercise Whose link is it? {level=2}
Predict what `belongs_to(link, "northbridgebank.example")` from [[#ex-domain]] returns for each link, then check by running it.

1. `https://northbridgebank.example/offers`
2. `https://shop.northbridgebank.example.prizes.example/win`
3. `https://northbridgebank.examp1e/login`
4. `https://mynorthbridgebank.example/login`
::: solution
1. `True` — the host **is** the domain.
2. `False` — reading from the right, it belongs to `prizes.example`.
3. `False` — `examp1e` (with the digit 1) is a different top-level name altogether, a lookalike.
4. `False` — `mynorthbridgebank.example` is a completely different domain that happens to *contain* the bank's name. It does not end with `.northbridgebank.example` (with the dot), so the test correctly rejects it.
:::
:::

::: exercise Find the bug in the checker {level=2}
A student writes this shorter version of `belongs_to`. Run it on the link from Jamie's email and explain why it is dangerous. Then fix it.

```python
def belongs_to(link, domain):
    host = link.split("/")[2]
    return domain in host

real = "northbridgebank.example"
print(belongs_to("https://northbridgebank.example.account-check.example/login", real))
print(belongs_to("https://www.northbridgebank.example/login", real))
```
::: solution
Output:

```text
True
True
```

`domain in host` is true if the bank's domain appears **anywhere** in the host. That is exactly the trick the phishing link uses: it puts the real name at the front of a different domain. A checker like this would give a false sense of safety, which is worse than no checker. The test must look at the **end** of the host:

```python
def belongs_to(link, domain):
    host = link.split("/")[2]
    return host == domain or host.endswith("." + domain)
```

Now the first line prints `False` and the second `True`.
:::
:::

::: exercise Stopping the worm {level=3 check="2"}
Six computers P–U are linked: P–Q, P–R, Q–S, R–S, R–T, S–U, T–U. P is infected; R and S are patched. Change the program in [[#ex-worm]] to find out which computers are infected in the end. Explain why patching just two computers protects so many. (Enter the number of infected computers, including P.)
::: solution
```python
links = {"P": ["Q", "R"], "Q": ["P", "S"], "R": ["P", "S", "T"],
         "S": ["Q", "R", "U"], "T": ["R", "U"], "U": ["S", "T"]}
patched = ["R", "S"]
infected = ["P"]
new = ["P"]
while len(new) > 0:
    next_new = []
    for computer in new:
        for neighbour in links[computer]:
            if neighbour not in infected and neighbour not in patched:
                infected.append(neighbour)
                next_new.append(neighbour)
    new = next_new
print(infected, len(infected))
```

```text
['P', 'Q'] 2
```

Only **2** computers are infected: P and Q. Every route from P or Q to T and U passes through R or S, and those are patched, so the worm is walled in. Patching the computers that join parts of a network together protects everything behind them — but the safest network is one where *every* computer is updated, because the worm could also arrive somewhere else.
:::
:::

::: exercise Passphrase or password? {level=3 check="77"}
Compare a passphrase of 4 words chosen **at random** from a list of 2,000 words with a password of 8 letters chosen at random from the 26 small letters. Which has more possibilities, and about how many times more? Use Python. (Enter the ratio, rounded to the nearest whole number.)
::: solution
The passphrase is like a "password" of length 4 whose "symbols" are words: $2000^4$ possibilities. The password has $26^8$.

```python
phrase = 2000 ** 4
word = 26 ** 8
print(phrase, word, round(phrase / word))
```

```text
16000000000000 208827064576 77
```

The passphrase has 16 million million possibilities, about **77** times more than the 8-letter password — and four random words such as "lamp orbit pencil river" are much easier to remember than eight random letters. The important word is *random*: a well-known phrase or song lyric would be guessed far sooner. Adding a fifth word would multiply the possibilities by another 2,000.
:::
:::
