Kofi's bike lock has three little dials, each with the digits 0 to 9. To open it, you have to turn the dials to the right code. His sister once tried to guess it. She started at 000, then 001, then 002… and gave up at 087, bored. Kofi's bike was safe.

But suppose Kofi had chosen 123 as his code, or 111, or the house number. His sister would have tried those first and opened the lock in seconds. A lock is only as good as the secret that opens it.

Online accounts have locks too: **passwords**. In this chapter we find out what passwords protect, what makes a password hard to guess, and a clever way to make one that is strong *and* easy to remember. We will count how many possible passwords there are, and see why adding just a little length makes a guesser's job enormously harder. And we will meet the extra checks, such as a code sent to a phone, that protect an account even if a password gets out.

## What passwords protect {#sec-protect}

When you sign in to a game, a school learning website or an email account, the computer needs to know that you really are you. Anyone could type your username, because usernames are not secret. The password is the part that only you know.

::: definition Password {#def-password}
A **password** is a secret word, phrase or set of characters that you type to prove that an account is yours. A short password made only of digits is often called a **PIN** (personal identification number), like the four digits that unlock a tablet.
:::

Behind the password is everything in the account: your messages, your photos, your saved games, your school work, and the ability to post and send messages **as you**. Someone who knows your password could read your private messages, delete your work, or send unkind messages that look as if they came from you. That is why, as we learned in [[safe-online/private-information]], a password is private information, and why it deserves a good lock.

The people who try to guess passwords are not usually people you know. Mostly they are **computer programs** that try passwords automatically, very fast, against thousands of accounts. A program like that does not care who you are. It simply tries the passwords most likely to work, starting with the most common ones. So a strong password is not about hiding from someone in particular; it is about not being an easy guess.

## Counting the possibilities {#sec-counting}

How hard is a password to guess? A good way to measure it is to count **how many different passwords** of that kind there could be. A guesser who knows nothing else would have to try them, one after another.

Let us start with the simplest kind of lock: a row of switches, each of which can be **off** or **on**.

- With **1** switch there are **2** possibilities: off or on.
- With **2** switches there are **4**: off-off, off-on, on-off, on-on.
- With **3** switches, each of those 4 can have the third switch off or on: **8**.

Every extra switch **doubles** the number of possibilities.

::: widget binary
bits: 4
value: 0
hex: false
caption: Four switches, each off (0) or on (1). Think of each pattern as a different secret code. Press +1 again and again and count how many different patterns you see before the switches go back to 0000. You should count 16, which is 2 × 2 × 2 × 2. Now imagine adding a fifth switch: every one of the 16 patterns could have it off or on. How many patterns would there be then?
:::

Kofi's bike lock works the same way, except that each dial has **10** positions instead of 2. So each extra dial multiplies the number of codes by **10**.

::: example Counting bike-lock codes {#ex-bike-lock}
How many different codes can Kofi's three-dial bike lock have? If his sister tried one code every two seconds, how long could it take her to try them all?

::: solution
The first dial can be any of 10 digits. For each of those, the second dial can be any of 10, which makes $10 \times 10 = 100$ codes for two dials (000 to 099). For each of those, the third dial can be any of 10:

$$10 \times 10 \times 10 = 1000$$

So there are **1,000** codes, from 000 to 999. At one code every two seconds, trying them all takes $1000 \times 2 = 2000$ seconds, which is about **33 minutes**. That's boring for a person, but a computer trying a 3-digit code typed into a website could try all 1,000 in a moment. This is why a short code isn't safe if someone can try codes for long, and why, as we will see, online accounts stop people trying too many guesses.
:::
:::

The same counting works for any password. If each character can be one of a certain number of symbols, we multiply that number by itself once for every character.

::: theorem More length, many more possibilities {#thm-length}
If each character of a password can be any of $N$ symbols, and the password has $L$ characters, then the number of possible passwords is

$$\underbrace{N \times N \times \cdots \times N}_{L \text{ times}} = N^L.$$

Adding **one more character** multiplies the number of possibilities by $N$.
:::

::: proof
The first character can be any of the $N$ symbols. For each choice of the first character, the second can be any of the $N$, so two characters give $N \times N$ possibilities. Each further character can be any of the $N$ symbols whatever came before, so it multiplies the count by $N$ again. After $L$ characters we have multiplied $L$ times.
:::

Here are some real counts, worked out by a computer:

| kind of password | symbols $N$ | length $L$ | possibilities |
|---|---|---|---|
| a 4-digit PIN | 10 | 4 | 10,000 |
| a 6-digit PIN | 10 | 6 | 1,000,000 |
| 3 lowercase letters | 26 | 3 | 17,576 |
| 6 lowercase letters | 26 | 6 | 308,915,776 |
| 8 lowercase letters | 26 | 8 | 208,827,064,576 |

Look at the jump from 6 to 8 letters. Two more letters, and the count is $26 \times 26 = 676$ times bigger. Length is the most powerful thing you can add to a password.

::: widget plot
f: 10^x/1000; 26^x/1000
x: 0, 6
y: 0, 1000
points: 1,0.01; 2,0.1; 3,1; 4,10; 5,100; 6,1000
labels: \text{only digits}; \text{only lowercase letters}
caption: The number of possible passwords in thousands (up the side) for each length $L$ (along the bottom), so 1000 at the top means a million. The marked points are PINs of 1 to 6 digits: at 4 digits there are 10 thousand, which is so small next to a million that it hardly leaves the bottom. The letters curve shoots off the top of the picture before $L = 5$. Hover over the curves at $L = 3$ and $L = 4$: one more character makes the count 10 times bigger for digits and 26 times bigger for letters.
:::

::: quiz
A website lets you choose a password using only the 26 lowercase letters. How many times more possibilities does a 5-letter password have than a 4-letter one?
- [ ] 2 times
- [ ] 5 times
- [x] 26 times
- [ ] 100 times
::: solution
Each extra letter can be any of 26 letters, whatever came before, so it multiplies the number of possibilities by **26**. (There are 456,976 four-letter passwords and 11,881,376 five-letter ones.)
:::
:::

## What makes a password strong {#sec-strong}

Counting tells us how many passwords a guesser would have to try *if they tried them all in order*. But real guessers are cleverer than that. They try the **likely** passwords first: the most common passwords people use, ordinary words, names, birthdays, football teams and keyboard patterns. A password that is ten characters long but is also one of the most common passwords in the world is found almost at once.

::: definition Strong password {#def-strong}
A **strong password** is one that is hard to guess, both for people who know you and for computer programs that try millions of guesses. It is:

- **long**: more characters means many more possibilities;
- **not common**: not a password lots of other people use, such as `123456` or `password`;
- **not personal**: not your name, a pet's name, a birthday, a team or anything people could find out about you;
- **unique**: used for one account only.
:::

::: example Strong or weak? {#ex-rank}
Lily is choosing a password for her new school learning account. Which of these is the best choice, and what is wrong with the others?

1. `lily2016`
2. `password1`
3. `Tq7!`
4. `biscuit`
5. `jellyfish lantern bicycle`

::: solution
1. `lily2016`: **weak**. It is her name and (probably) the year she was born. Anyone who knows her could guess it, and guessing programs try names followed by years.
2. `password1`: **very weak**. It is one of the most common passwords in the world, so it is among the first few guesses of every guessing program.
3. `Tq7!`: **weak**, even though it looks complicated. It has only 4 characters, so there are not many possibilities, and it is hard to remember, so Lily might write it on a sticky note.
4. `biscuit`: **weak**. A single dictionary word is one of a few tens of thousands of words, and guessing programs try every one.
5. `jellyfish lantern bicycle`: **strong**. It is long, the three words have nothing to do with each other or with Lily, and she can picture a jellyfish riding a bicycle with a lantern, so it is easy to remember.

The best choice is **5**.
:::
:::

That fifth password was made with a method that many security experts recommend.

::: algorithm Three random words {#alg-three-words}
1. Choose **three words at random** that have nothing to do with each other or with you. A good way: open a book at three random pages and pick a word from each, or roll dice to choose from a list of words.
2. Put them together: `jellyfish lantern bicycle`, or `JellyfishLanternBicycle`. If a website asks for a number or a symbol, add one: `JellyfishLanternBicycle7!`.
3. Make up a silly picture or story that links the words, so that you can remember them.
4. Check the rules: it must not be a phrase people know (a song line, a film title), and it must not be about you.
:::

Why does this work? Suppose the guesser knows *exactly* how you made your password: three words, each chosen at random from a list of 5,000 common words. Then the number of possibilities is

$$5000 \times 5000 \times 5000 = 125{,}000{,}000{,}000,$$

which is 125 thousand million. That is more than 400 times as many as six random lowercase letters (308,915,776), and much easier to remember. And each extra word multiplies the count by another 5,000.

::: warning A password that *looks* complicated is not always strong
Changing `monkey` to `M0nk3y!` looks clever, but guessing programs know all these tricks: they try capital first letters, 0 for o, 3 for e and ! at the end, because millions of people do exactly that. The changes add very little. **Length and randomness** matter much more than odd symbols. Three random words beat one word with symbols sprinkled in.

And the **words must be random**. "I love my dog" or "fish and chips" are phrases that people use, so guessing programs try them. Words *you* choose because they feel random usually aren't: let a book or dice choose for you.
:::

## Keep it secret, keep it separate {#sec-secret}

A strong password only helps if it stays secret. Two habits matter as much as the password itself.

::: theorem Two password rules {#thm-rules}
1. **Don't share your password** with anyone, even a best friend, except the parent or carer who helps look after your accounts.
2. **Don't reuse a password**: use a different password for each important account.
:::

::: proof
1. A password proves who you are. If someone else knows it, the account no longer knows whether it is you or them, and they can do anything you can. Friends fall out, and friendships change; a secret told to one friend can easily be passed on. A trusted adult who helps look after your accounts is different: they are there to keep you safe, and they can help if something goes wrong.
2. Sometimes a website is broken into and its passwords are stolen. If you use the same password everywhere, that one stolen password opens **every** account you have. If each account has its own password, the damage stops at one account. It is like having one key that opens your house, your school locker and your bike lock: lose it, and everything is open.
:::

::: example One password everywhere {#ex-reuse}
Leo uses the password `dragonfire` for his game account, his school email and his music app. One day the company that runs the game announces that its computers were broken into and passwords were stolen. What could happen, and what should Leo do?

::: solution
Whoever stole the passwords now knows that Leo's game password is `dragonfire`. Guessing programs automatically try stolen passwords on other websites, so they may try it on email and music accounts too. Because Leo used the same password, his **school email and music app** are at risk as well, even though nothing happened to those companies.

Leo should **tell a trusted adult straight away**: he is not in trouble, and they can help. Together they should change the password on all three accounts, starting with email (email is often used to reset other passwords, so it is the most important). Each account should get its own new password, made with three random words, and they should turn on the extra checks described below where they can.
:::
:::

Remembering lots of different passwords is hard, even for grown-ups. Many families use a **password manager**: a program, often built into phones and web browsers, that creates strong passwords, stores them safely behind one master password, and fills them in for you. This is something to set up **with** a grown-up.

## Extra locks {#sec-extra}

What if a password is stolen anyway? Many accounts can have a second lock as well.

::: definition Two-step check {#def-two-step}
A **two-step check** (often called **two-factor authentication** or **2FA**) asks for something **as well as** your password before letting anyone sign in: usually a short code sent to a phone, or shown in an app, which changes every time. Someone who has stolen your password but doesn't have the phone still can't get in.
:::

The code is like a second key, so the same rule applies: **never tell anyone a code that was sent to you**, even if they say they are from the game or the website. A real company never needs to ask you for it.

Websites and devices also protect passwords by **limiting guesses**. After a few wrong tries, the account or device locks for a while. A guessing program that could try a million passwords a second is slowed to a handful an hour.

::: widget fsm
states: T1=try 1; T2=try 2; T3=try 3; Open=unlocked; Wait=waiting
start: T1
accept: Open
transitions: T1,right,Open; T1,wrong,T2; T2,right,Open; T2,wrong,T3; T3,right,Open; T3,wrong,Wait; Wait,right,Wait; Wait,wrong,Wait; Wait,timer,T1
caption: A tablet's lock screen as a state machine. Press "right" or "wrong" to type a code. The right code opens the tablet on the first, second or third try, but a third wrong code moves to "waiting", where the tablet waits for 1 minute, and then even the right code does nothing until the timer runs out. Try wrong, wrong, wrong, right: the tablet stays locked. Real devices usually make each wait longer than the one before, so a guesser soon gets only a few tries an hour.
:::

::: example Three tries at a PIN {#ex-three-tries}
Sam's tablet has a 4-digit PIN chosen at random, and it allows 3 tries before locking. Someone who doesn't know the PIN picks up the tablet and makes 3 different guesses. What is their chance of getting in?

::: solution
There are 10,000 possible PINs (from 0000 to 9999), and Sam's is equally likely to be any of them. Three different guesses cover 3 of the 10,000, so the chance is

$$\frac{3}{10000},$$

**3 chances in 10,000**. That is why a short PIN can still protect a device, **as long as** it is chosen at random. If Sam had chosen 1234 or 0000, the guesser would try those first, and their chance would be far higher.
:::
:::

::: history
Passwords on computers began with the **Compatible Time-Sharing System** (CTSS) at the Massachusetts Institute of Technology in **1961**, led by **Fernando Corbató**. CTSS let many people use one large computer at the same time, each from their own terminal, and each person had their own files. To keep everyone's files private, each user was given a password. Corbató said much later that passwords had become a kind of nightmare, because people now have so many to remember. That problem is exactly what passphrases, password managers and two-step checks are trying to solve.
:::

## Try it yourself

**Make a passphrase together.** With a grown-up, open a book at three random pages and pick the first long word on each page. Make up a silly picture that links them. Could you remember it tomorrow? (Don't use this one for a real account: now that you've practised, make a fresh one in private when you need it.)

**Count the locks.** Find locks at home and at school: a bike lock, a suitcase lock, a PIN pad. Count the dials or digits and work out how many codes each has.

**Password detective.** A grown-up writes ten made-up passwords on cards. Sort them into strong and weak, and give a reason for each.

## Where this leads

Strong passwords protect your accounts. In [[digital-citizenship/spotting-scams]] we meet the tricks people use to get passwords *without* guessing, by asking for them. When you are older, [[networks-and-security/threats]] and [[networks-and-security/defences]] explain how guessing programs work, how websites store passwords safely, and how password managers and two-factor authentication protect accounts. The counting rule $N^L$ is the same multiplication principle you will meet in mathematics.

::: summary
- A **password** proves that an account is yours; behind it are your messages, photos and work.
- Most guessing is done by **computer programs** that try common passwords first.
- If each character can be any of $N$ symbols, a password of length $L$ has $N^L$ possibilities: **one more character multiplies** the count by $N$. Length matters most.
- A **strong password** is long, not common, not personal and unique.
- **Three random words** make a password that is strong and easy to remember.
- **Don't share** passwords (except with the parent or carer who helps with your accounts) and **don't reuse** them.
- **Two-step checks** and **limits on guesses** protect an account even if the password is known or guessed. Never share a code sent to you.
- If you think someone knows your password, tell a trusted adult and change it.
:::

## Exercises

::: exercise Who may know? {level=1}
Which of these people may know your password?

1. your best friend;
2. a parent or carer who helps you look after your accounts;
3. someone who messages you saying they work for the game;
4. your older cousin.

::: solution
Only **2**, the parent or carer who helps look after your accounts. Not your best friend or your cousin, however much you trust them, because once a password is shared you can't control who else hears it. And never someone who messages you saying they are from the game: real companies don't ask for passwords.
:::
:::

::: exercise A two-dial lock {level=1 check="100"}
A small padlock has 2 dials, each with the digits 0 to 9. How many different codes are there? (Enter the number.)

::: solution
$10 \times 10 = $ **100** codes, from 00 to 99.
:::
:::

::: exercise Pick the strongest {level=1}
Which is the strongest password? `football`, `Football1`, `teapot volcano ribbon`, `qwerty`.

::: solution
`teapot volcano ribbon`: three random words, long and not about anyone. `football` is a single common word, `Football1` is the same word with the usual tricks (a capital and a 1 at the end), and `qwerty` is a keyboard pattern that is one of the most common passwords of all.
:::
:::

::: exercise Five switches {level=2 check="32"}
A secret code is made from 5 switches, each off or on. How many different codes are there? (Enter the number.)

::: solution
Each switch doubles the number of codes: $2 \times 2 \times 2 \times 2 \times 2 = $ **32**. (With 4 switches there were 16; the fifth switch can be off or on for each of them.)
:::
:::

::: exercise Ella's password {level=2}
Ella's password is `Biscuit2019`, the name of her dog and the year she got him. Explain why it is weak, and describe how she could make a better one.

::: solution
It is **personal**: her friends know her dog's name, and it may be in photos she has posted, so it could be guessed by people who know her. Guessing programs also try names and words followed by years, and adding a capital letter at the start is one of the first tricks they try.

A better password uses **three random words** that have nothing to do with Ella, chosen by opening a book at random pages, for example `marble kettle parrot`, with a silly picture to help her remember it. She should use it for one account only.
:::
:::

::: exercise A friend asks {level=2}
Ben's friend says, "Tell me your password and I'll get you to the next level in the game while you're at football." What should Ben say, and why?

::: solution
Ben should say **no**, kindly: "Thanks, but I don't share my password with anyone." Even if his friend means well, once someone knows the password they can do anything in the account, and they might tell someone else. If the friend keeps asking, or if Ben has already told them, he should tell a trusted adult and change his password.
:::
:::

::: exercise Two more digits {level=3 check="100"}
A 4-digit PIN has 10,000 possibilities. How many times more possibilities does a 6-digit PIN have? (Enter the number.)

::: solution
A 6-digit PIN has $10^6 = 1{,}000{,}000$ possibilities. That is $1{,}000{,}000 \div 10{,}000 = $ **100** times as many. Each of the two extra digits multiplies the count by 10, and $10 \times 10 = 100$.
:::
:::

::: exercise When the guesser knows the method {level=3 check="8000000000"}
Amira makes her password by choosing three words at random from a list of 2,000 words. A guesser knows that she used this list, but not which words. How many different passwords could she have made? (Enter the number.) Would adding a fourth word help? By how much?

::: solution
Each word can be any of 2,000, whatever the others are, so there are

$$2000 \times 2000 \times 2000 = 8{,}000{,}000{,}000$$

possibilities: **8,000,000,000** (eight thousand million), even though the guesser knows exactly how she did it.

A fourth word multiplies the count by another **2,000**, giving 16,000,000,000,000. This is the same rule as for letters and digits: every extra piece multiplies the possibilities by the number of choices for that piece. With words, there are thousands of choices for each piece, which is why a few random words go a long way.
:::
:::

::: exercise The thief and the code {level=3}
Someone has found out Leo's password. Leo has turned on a two-step check that sends a code to his mum's phone. Then a message arrives: "This is the game's support team. We sent you a code by mistake. Please tell us the code so we can fix your account." Explain what is going on and what Leo should do.

::: solution
The person who knows Leo's password is trying to sign in, but the two-step check has stopped them, because they don't have the phone. The code was sent because **they** tried to sign in. Now they are pretending to be the support team to get the code, which is the only thing they are missing.

Leo should **not** share the code (real companies never ask for one), should **not** reply, and should **tell his mum or another trusted adult** straight away. Together they should change his password, because someone clearly knows it, and report the message to the game. The two-step check did its job: the password alone wasn't enough.
:::
:::
