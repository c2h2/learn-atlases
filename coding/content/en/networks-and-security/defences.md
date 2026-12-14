Think about how a house is kept safe. There is a lock on the front door, but that is not all: the windows close, there is a fence round the garden, perhaps an alarm, and the family keeps copies of important papers somewhere else in case of a fire. No single one of these is perfect. A lock can be picked, a window left open, an alarm ignored. But a burglar would have to get past *all* of them, and each one makes the job harder. Security people call this **defence in depth**: several layers of protection, so that when one fails, the next one still holds.

In [[networks-and-security/threats]] we met the threats: malware, phishing, social engineering, weak passwords and interception. This chapter is about the layers that stop them. Some are things *you* do — choosing passwords well, turning on two-factor authentication, installing updates, thinking before you click. Some are things that systems do for you — locking accounts after too many wrong guesses, scanning for malware, filtering traffic with a firewall. And one, **backups**, is what saves you when everything else has failed. For each defence we ask which threats it stops, and we write small Python programs to see how several of them work inside.

## Passwords done well {#sec-passwords}

Passwords are still the most common way of proving who you are, so they are the first layer. In [[networks-and-security/threats#thm-keyspace]] we saw that a random password of length $L$ from $N$ symbols has $N^L$ possibilities, so length matters most — and that passwords fail when they are common, short or reused.

::: definition Strong password {#def-strong-password}
A **strong password** is one that is hard to guess, both for people who know you and for computers trying millions of guesses. It is **long** (at least 12 characters, more for important accounts), **not common** and **not based on personal information** (names, birthdays, pets, teams), and **unique**: used for one account only.
:::

One good way to make a long password you can remember is a **passphrase**: three or four random, unconnected words, such as `lamp orbit pencil river`. It is long, so the count of possibilities is huge; it is not a phrase anyone else uses; and it is easier to remember than `T7#qv!2x`. The words must be chosen at random — a line from a famous song is easy to guess.

::: example A password checker {#ex-checker}
Many websites check a new password before accepting it. Write a function that returns a list of problems with a password: shorter than 12 characters, on a list of common passwords, or containing the username. Test it with the username `ada`.
::: solution
```python
common = ["123456", "password", "qwerty", "iloveyou", "football2012"]

def check_password(password, username):
    problems = []
    if len(password) < 12:
        problems.append("shorter than 12 characters")
    if password.lower() in common:
        problems.append("a very common password")
    if username.lower() in password.lower():
        problems.append("contains your username")
    return problems

for pw in ["qwerty", "ada2012", "adalovelace-rocks!", "lamp orbit pencil river"]:
    problems = check_password(pw, "ada")
    if len(problems) == 0:
        print(pw, "-> OK")
    else:
        print(pw, "->", "; ".join(problems))
```

Output:

```text
qwerty -> shorter than 12 characters; a very common password
ada2012 -> shorter than 12 characters; contains your username
adalovelace-rocks! -> contains your username
lamp orbit pencil river -> OK
```

Using `.lower()` on both sides means `Password` and `PASSWORD` are caught as well as `password`. Reporting *every* problem, not just the first, helps the user choose a better password. Real websites check against lists of millions of passwords that have appeared in leaks, rather than our five.
:::
:::

But a person with forty accounts cannot remember forty different long passwords. That is what a password manager is for.

::: definition Password manager {#def-password-manager}
A **password manager** is a program that creates long random passwords, stores them in an encrypted vault, and fills them in on the right websites. The user remembers **one** strong master password (or uses their device's lock) to open the vault.
:::

A password manager also helps against phishing: it fills in the bank's password only on the bank's real domain, so on a lookalike site it stays silent — a useful warning sign. Most browsers and phones now include one. For younger students, the most important habits are simpler: never share a password with friends, use a different password for your school account, your email and your games, and ask an adult to help set up a password manager.

## Two-factor authentication {#sec-2fa}

What if a password is stolen anyway — by phishing, or from a website that was broken into? The second layer makes a stolen password not enough on its own.

::: definition Authentication and factors {#def-factors}
**Authentication** is proving who you are to a system. The proofs are called **factors**, and there are three kinds:

- something you **know**: a password, a PIN;
- something you **have**: your phone, a bank card, a security key;
- something you **are**: a fingerprint, your face.

**Two-factor authentication** (**2FA**) requires two factors **of different kinds**, such as a password *and* a code from your phone.
:::

The usual second factor is a **one-time code**: six digits sent to your phone, or shown by an authenticator app, that change every 30 seconds or so and work only once. Someone who has stolen your password but does not have your phone cannot sign in. That is why the message to Priya in [[networks-and-security/threats#ex-social]] asked for "the code that just arrived": the attacker had her password and needed the second factor. **Never share a one-time code with anyone**; no genuine company will ask you for it.

::: example Which factors? {#ex-factors}
Which of these are real two-factor authentication?

1. A password and a PIN.
2. A bank card and its PIN, at a cash machine.
3. A fingerprint to unlock a phone, then a password for the banking app.
4. A password and the answer to "What was your first pet's name?"
::: solution
1. **No.** Both are something you *know*; anyone who has watched or phished one could have both.
2. **Yes.** The card is something you *have* and the PIN something you *know*. A stolen card is useless without the PIN, and a seen PIN is useless without the card.
3. **Yes.** Something you *are* and something you *know*.
4. **No.** Both are things you know, and a pet's name is often easy to find on social media.
:::
:::

## Limiting guesses {#sec-lockout}

The third layer is something systems do. A computer could try millions of passwords a second — *if it were allowed to*. Websites and devices therefore limit how many wrong guesses they accept: after a few failures they **lock** the account for a while, or make each new attempt wait longer. This is what makes a 4-digit PIN safe on a bank card.

::: widget fsm
states: S0=No wrong tries; S1=1 wrong; S2=2 wrong; Locked=Locked; In=Signed in
start: S0
accept: In
transitions: S0,wrong,S1; S1,wrong,S2; S2,wrong,Locked; S0,right,In; S1,right,In; S2,right,In; Locked,wrong,Locked; Locked,right,Locked
title: Three tries and you're locked out
caption: Press "wrong" and "right" to try to sign in. The right password works after none, one or two wrong tries, but the third wrong try moves to Locked — and once locked, even the right password is refused until the lock times out. Someone guessing at random gets just three tries out of thousands or millions of possibilities.
:::

::: theorem Guessing with a limit {#thm-lockout}
If a secret is chosen at random from $P$ equally likely possibilities and a system allows only $k$ guesses, someone guessing has a chance of at most
$$
\frac{k}{P}
$$
of getting it right.
:::

::: proof
Each guess rules out at most one possibility. With $k$ different guesses, at most $k$ of the $P$ possibilities are tried, and the secret is equally likely to be any of the $P$, so the chance that it is among those tried is at most $k/P$.
:::

For a 4-digit PIN with 3 tries this is $3/10000 = 0.0003$: three chances in ten thousand. (The rule assumes the PIN was chosen at random; `1234` or a birthday would be among the first guesses, which is why those are such bad choices.)

::: example A lockout in Python {#ex-lockout}
Write a program that checks a list of sign-in attempts against the correct password and locks the account after three wrong ones.
::: solution
```python
correct = "lamp orbit pencil river"
attempts = ["lamp", "orbit lamp", "Lamp orbit pencil river", "lamp orbit pencil river"]
failures = 0
for guess in attempts:
    if failures >= 3:
        print(guess, "-> account locked: try again in 15 minutes")
    elif guess == correct:
        print(guess, "-> signed in")
        failures = 0
    else:
        failures = failures + 1
        print(guess, "-> wrong password", failures, "of 3")
```

Output:

```text
lamp -> wrong password 1 of 3
orbit lamp -> wrong password 2 of 3
Lamp orbit pencil river -> wrong password 3 of 3
lamp orbit pencil river -> account locked: try again in 15 minutes
```

Notice two details. The third attempt fails because of a single capital letter: passwords are compared exactly. And the fourth attempt is the **right** password, but the account is already locked, so it is refused: the lock is checked **first**. That is what stops a guesser — the system never reveals whether a guess after the lock would have been correct. The variable `failures` goes back to 0 after a successful sign-in, so a user who makes the odd typing mistake is not locked out a week later.
:::
:::

## Updates and anti-malware {#sec-updates}

Malware gets in either because someone runs it, or through a **vulnerability** in software. Two defences deal with these.

::: definition Software update (patch) {#def-patch}
A **software update**, or **patch**, is a change to a program or operating system issued by its makers, often to fix a **vulnerability** that has been discovered. Installing it promptly closes that way in.
:::

Once a vulnerability is announced, criminals know about it too, and the time before people install the fix is when it is most dangerous. In [[networks-and-security/threats#ex-worm]] we saw that each updated computer also protects the computers behind it. So: **turn on automatic updates** for the operating system, browser and apps, and restart when asked. A device that no longer receives updates from its maker — an old phone, an old version of an operating system — should not be used for anything important.

**Anti-malware** software (often still called "antivirus") checks files and programs for malware. One of its main methods is a list of **signatures**: short patterns of bytes known to appear in particular pieces of malware. Every file is compared with the list.

::: example Scanning for signatures {#ex-scan}
A toy scanner has two signatures. Scan four made-up "files" (each stored as a string) and report which match.
::: solution
```python
signatures = {"XQ7LOOPXQ7": "Worm.Demo.A", "ZZ-COPYME-ZZ": "Virus.Demo.B"}
files = {"homework.docx": "My essay about the water cycle...",
         "free_game.exe": "intro...XQ7LOOPXQ7...start game",
         "notes.txt": "Remember: ZZ-COPY ME later",
         "photo.jpg": "......"}
for name, content in files.items():
    found = "clean"
    for pattern, malware in signatures.items():
        if pattern in content:
            found = "INFECTED with " + malware
    print(name, "->", found)
```

Output:

```text
homework.docx -> clean
free_game.exe -> INFECTED with Worm.Demo.A
notes.txt -> clean
photo.jpg -> clean
```

The scanner is a **search** for each pattern inside each file, using `in`. `notes.txt` is not flagged, because `ZZ-COPY ME` is not exactly the pattern `ZZ-COPYME-ZZ`. That shows the weakness of signatures: a slightly changed or brand-new piece of malware has no signature yet, and passes. So real anti-malware **updates its list many times a day**, and also watches what programs *do* — for example, a program that suddenly starts renaming hundreds of files behaves like ransomware, whatever its bytes look like.
:::
:::

::: warning "I have antivirus, so I can click anything"
Anti-malware is one layer, not a force field. It cannot recognise malware too new to have a signature, it does nothing about phishing pages that simply ask you to type your password, and it cannot stop you from handing over information to a social engineer. Defence in depth means *all* the layers together: updates, anti-malware, strong unique passwords, 2FA, backups — and thinking before you click.
:::

## Firewalls {#sec-firewall}

::: definition Firewall {#def-firewall}
A **firewall** is hardware or software that checks network traffic going into or out of a device or network, and **allows or blocks** it according to a set of **rules** — for example, "allow web traffic that this computer asked for; block any outsider trying to connect to this computer".
:::

Every home router has a firewall that, by default, blocks connections that start from the internet and try to reach devices inside the home, while letting through the replies to requests that devices inside made themselves. Your laptop and phone have their own firewalls too, which matter most on networks you don't control, such as public Wi-Fi. A school adds more layers: a firewall at the edge of its network, and **filtering** that blocks harmful or unsuitable websites. Firewalls stop many worms from reaching a computer in the first place, because the connection the worm needs is simply not allowed. In [[networks-advanced/network-security]] you will write a small firewall's rule checker of your own.

::: quiz
Which defence best protects against each threat? A stolen password is used to sign in from another country — and a worm tries to connect to every computer it can find on the internet.
- [ ] Anti-malware for the first, backups for the second
- [x] Two-factor authentication for the first, a firewall (and updates) for the second
- [ ] A longer password for the first, a password manager for the second
- [ ] Backups for both
::: solution
With **2FA**, the stolen password is not enough: the attacker also needs the code from your phone. A **firewall** blocks unrequested incoming connections, so the worm cannot reach the computer, and **updates** remove the vulnerability it needs even if it does. A longer password does not help once the password itself has been stolen, and backups recover from damage but do not prevent it.
:::
:::

## Backups {#sec-backups}

Every defence so far tries to stop something bad happening. Backups accept that, one day, something will — ransomware, a lost phone, a dropped laptop, a spilt drink, a fire — and make sure it is not a disaster.

::: definition Backup {#def-backup}
A **backup** is a copy of data kept separately from the original, so that the data can be **restored** if the original is lost, damaged or encrypted by ransomware. A **full backup** copies everything; an **incremental backup** copies only what has changed since the last backup.
:::

A widely used rule of thumb is the **3-2-1 rule**: keep **3** copies of anything important (the original and two backups), on **2** different kinds of storage (say, the laptop and an external drive), with **1** copy somewhere else (another building, or cloud storage), so that a fire or theft cannot take all of them. A backup is only useful if it works, so test now and then that you can restore a file from it — and keep at least one backup disconnected, so that ransomware on the computer cannot reach it.

::: example An incremental backup {#ex-backup}
The last backup was made on day 10. Each file's last-modified day is stored in a dictionary. Which files does an incremental backup copy?
::: solution
```python
last_backup = 10
modified = {"essay.docx": 12, "photo.jpg": 3, "notes.txt": 10, "project.py": 11}
copied = []
for name, day in modified.items():
    if day > last_backup:
        copied.append(name)
print("Copy:", copied)
print("Skip:", len(modified) - len(copied), "unchanged files")
```

Output:

```text
Copy: ['essay.docx', 'project.py']
Skip: 2 unchanged files
```

Only the two files changed since day 10 are copied. On a real computer with thousands of photos, an incremental backup takes seconds where a full one might take an hour, which is why backup programs copy everything once and then only the changes. To restore, you need the last full backup plus every incremental backup since.
:::
:::

::: widget tracer
code: last_backup = 10 | modified = {"essay.docx": 12, "photo.jpg": 3, "notes.txt": 10, "project.py": 11} | copied = [] | for name, day in modified.items(): |     if day > last_backup: |         copied.append(name) | print("Copy:", copied)
vars: name; day; copied
caption: The incremental backup one step at a time. Look at `notes.txt`: it was modified on day 10, the same day as the last backup, so `10 > 10` is False and it is skipped. Would you change `>` to `>=` to be safe? (If the file might have changed *after* the backup on day 10, yes — real backup programs compare exact times, not days.)
:::

## Putting the layers together {#sec-together}

Here is the whole picture: each threat from [[networks-and-security/threats]] and the defences that stop it.

| threat | defences |
|---|---|
| malware | updates, anti-malware, firewall, installing only from official stores, not opening unexpected files, backups |
| phishing | checking the real domain, going to websites directly, password manager, 2FA, reporting |
| social engineering | clear rules (nobody needs your password or code), checking through a route you choose, telling an adult |
| weak or reused passwords | long passphrases, a password manager, a different password everywhere, 2FA, lockouts |
| interception | encryption: HTTPS, WPA2/WPA3 Wi-Fi; avoiding unknown open Wi-Fi for important things |
| loss of data from any cause | backups (3-2-1), with one copy kept apart |

Organisations add one more principle, **least privilege**: every account gets only the access it needs. A student's account can open the student's own files but not the staff's, and only technicians can install software. Then, if one account is taken over, the damage is limited.

::: example A plan for a family {#ex-plan}
A family has two laptops, three phones and a games console, all on home Wi-Fi. One parent uses the same password for everything; the older child downloads game "mods" from random websites; nobody has ever backed up the family photos on one laptop. Suggest a plan, explaining which threat each step defends against.
::: solution
1. **Password manager and unique passwords** for the parent, starting with email and banking: one leaked password no longer unlocks everything (*reused passwords*).
2. **2FA** on email, banking and the game accounts: a stolen password alone is not enough (*phishing, weak passwords*).
3. **Automatic updates** on every device, including the console and the router: known vulnerabilities are closed (*malware, worms*).
4. **Mods only from the game's official store or site**, and anti-malware switched on: far less chance of a Trojan (*malware*).
5. **3-2-1 backups of the photos**: an external drive kept unplugged plus a cloud copy (*ransomware, hardware failure, theft*).
6. **WPA3 (or WPA2) on the Wi-Fi with a strong password**, and the router's admin password changed from the factory default (*interception, outsiders on the network*).
7. **A family rule**: anyone who gets a worrying message, or who thinks they clicked something they shouldn't have, says so straight away — nobody will be in trouble for asking. Acting quickly limits the damage.
:::
:::

::: history
Passwords on computers go back to the early 1960s, when the Compatible Time-Sharing System at the Massachusetts Institute of Technology, led by Fernando Corbató, let many people use one large computer at once from separate terminals. Each user needed a private area for their files, so each was given a password. It was soon clear that passwords had weaknesses — a stored list of them could be printed by someone who should not see it — and the rest of the history of computer security has been about adding layers: storing passwords in a scrambled form, locking accounts after wrong guesses, firewalls (from the late 1980s), and, since the 2000s, two-factor authentication for ordinary users.
:::

## Where this leads {#sec-leads}

Encryption was the answer to interception in the table above. [[networks-and-security/encryption-basics]] explains what it is, starting with ciphers you can work by hand and ending with the idea that protects every HTTPS connection. In [[networks-advanced/network-security]] you will look at defences from the side of the people who build and run systems: how websites should store passwords so that even a stolen password file is of little use, how firewalls and proxies apply their rules, and how to write programs that cannot be tricked by their input. [[digital-citizenship]] covers the personal side: privacy settings, sharing safely and getting help.

::: summary
- **Defence in depth**: several layers of protection, so that one failure is not a disaster.
- **Strong passwords** are long, uncommon, not personal and **unique**; passphrases of random words help, and a **password manager** remembers a different random password for every account.
- **Two-factor authentication** needs two *different kinds* of factor (know, have, are); a stolen password alone is then not enough. Never share a one-time code.
- **Lockouts** limit guesses: with $k$ tries at a secret from $P$ possibilities, the chance is at most $k/P$.
- **Updates** close vulnerabilities; **anti-malware** matches signatures and watches behaviour; a **firewall** allows or blocks traffic by rules.
- **Backups** (3-2-1: three copies, two kinds of storage, one elsewhere) let you recover from ransomware, loss and damage; incremental backups copy only what changed.
- **Least privilege** limits what any one account can do. People are part of every defence: check, think before clicking, and tell an adult.
:::

## Exercises

::: exercise Know, have or are? {level=1}
Say which kind of factor each one is: (a) a fingerprint; (b) a code from an authenticator app on your phone; (c) a PIN; (d) a school ID card that opens doors; (e) your face, seen by a phone's camera.
::: solution
(a) **are**; (b) **have** — the code proves you have the phone; (c) **know**; (d) **have**; (e) **are**.
:::
:::

::: exercise Rank the passwords {level=1}
Put these in order from weakest to strongest, with a reason: `Rover2015`, `cobalt ferry maple thunder`, `qwerty`, `Gx7!`.
::: solution
Weakest first: `qwerty` (one of the most common passwords; guessed instantly), `Gx7!` (random but only 4 characters, so there are few possibilities), `Rover2015` (a pet's name and a year: personal and predictable), `cobalt ferry maple thunder` (four random words: long, uncommon and memorable). `Gx7!` and `Rover2015` could be argued either way — both would fall quickly — but the passphrase is clearly strongest.
:::
:::

::: exercise Does it follow 3-2-1? {level=1}
Tom keeps his music project on his laptop and copies it every week to a USB stick, which he keeps in the laptop bag. Does this follow the 3-2-1 rule? What should he change?
::: solution
No. He has **2** copies, not 3, on 2 kinds of storage, but **none** is kept somewhere else: if the bag is stolen or left on a bus, both copies go together. He should add a third copy kept in a different place — for example in cloud storage, or on a drive left at home — and keep the USB stick out of the laptop bag.
:::
:::

::: exercise Predict the checker {level=2}
What does `check_password` from [[#ex-checker]] return for each of these passwords, with the username `SamJones`: `Password`, `football2012`, `SamJones-quiz-night`, `cobalt-ferry-maple-9`?
::: solution
```text
Password ['shorter than 12 characters', 'a very common password']
football2012 ['a very common password']
SamJones-quiz-night ['contains your username']
cobalt-ferry-maple-9 []
```

`Password` lower-cased is `password`, which is on the list. `football2012` has exactly 12 characters, so it passes the length test, but it is on the list. `SamJones-quiz-night` contains the username (the test lower-cases both, so `samjones` is found). The last password passes all three tests, so the list of problems is empty.
:::
:::

::: exercise The chance of guessing {level=2 check="0.0003"}
A phone is locked with a 4-digit PIN chosen at random, and it allows 3 wrong tries before it locks. What is the greatest chance that someone guessing gets in? (Enter it as a decimal.)
::: solution
By [[#thm-lockout]], the chance is at most $\frac{3}{10\,000} = $ **0.0003**. (Many phones then wait longer and longer between further tries, and can be set to erase their data after many failures, so the real chance is smaller still.)
:::
:::

::: exercise The lock that never locks {level=2}
This program is meant to lock the account after 3 wrong attempts, but it never does. Run it, find the bug and fix it.

```python
correct = "lamp orbit pencil river"
attempts = ["a", "b", "c", "d", "e"]
for guess in attempts:
    failures = 0
    if failures >= 3:
        print(guess, "-> locked")
    elif guess == correct:
        print(guess, "-> signed in")
    else:
        failures = failures + 1
        print(guess, "-> wrong", failures)
```
::: solution
Output:

```text
a -> wrong 1
b -> wrong 1
c -> wrong 1
d -> wrong 1
e -> wrong 1
```

`failures = 0` is **inside** the loop, so the count is reset to 0 before every attempt and never gets past 1. The counter must be set to 0 once, **before** the loop:

```python
correct = "lamp orbit pencil river"
attempts = ["a", "b", "c", "d", "e"]
failures = 0
for guess in attempts:
    if failures >= 3:
        print(guess, "-> locked")
    elif guess == correct:
        print(guess, "-> signed in")
    else:
        failures = failures + 1
        print(guess, "-> wrong", failures)
```

Now `d` and `e` print `-> locked`. A security check that silently does nothing is one of the most dangerous kinds of bug, because everything *seems* fine — which is why security code needs tests that try the failing cases too.
:::
:::

::: exercise A week of backups {level=3 check="7"}
A student has 5 files. A full backup was made on day 0. On the next five days these files change: day 1 `essay.docx` and `notes.txt`; day 2 nothing; day 3 `essay.docx`; day 4 `photo.jpg`, `project.py` and `notes.txt`; day 5 `essay.docx`. An incremental backup runs each night. Write a program to count the file copies made over the five nights, and compare with a full backup every night. (Enter the number of copies for the incremental backups.)
::: solution
```python
changes = {1: ["essay.docx", "notes.txt"], 2: [], 3: ["essay.docx"],
           4: ["photo.jpg", "project.py", "notes.txt"], 5: ["essay.docx"]}
total = 0
for day in range(1, 6):
    copied = len(changes[day])
    total = total + copied
    print("day", day, "copied", copied)
print("total", total)
```

```text
day 1 copied 2
day 2 copied 0
day 3 copied 1
day 4 copied 3
day 5 copied 1
total 7
```

Incremental backups make **7** copies; a full backup every night would make $5 \times 5 = 25$. The saving grows with the number of files that do *not* change, which on a real computer is almost all of them.
:::
:::

::: exercise A plan for a coding club {level=3}
A school coding club has a shared laptop, a club email account used by the three club leaders, and a folder of members' projects. Last term someone's project was deleted by mistake, and the club email received a message "from the head teacher" asking for the email password. Write a security plan of at least five steps, saying for each one which threat it defends against.
::: solution
A good plan might include:

1. **A strong, unique passphrase** for the club email, kept in a **password manager** that the three leaders share, instead of a password on a sticky note (*weak passwords*).
2. **2FA** on the club email (*phishing* — the password alone would not be enough).
3. **A rule, agreed in advance**: nobody — not even the head teacher — ever needs the password; any such request is reported to a teacher, and checked in person (*social engineering*).
4. **Separate accounts** on the laptop for leaders and members, with members unable to delete others' projects (**least privilege**; *accidental or deliberate deletion*).
5. **Backups** of the projects folder following 3-2-1, for example the laptop, the school's cloud storage and a drive kept by the teacher; check once a term that a project can be restored (*deletion, ransomware, a lost laptop*).
6. **Automatic updates** and **anti-malware** on the laptop, and installing tools only from official sites (*malware*).

Any five well-explained steps that match defences to threats are a good answer.
:::
:::
