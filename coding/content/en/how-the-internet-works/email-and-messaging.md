You write an email to your aunt on Saturday evening and press Send. Your aunt's laptop is switched off; she is asleep on the other side of the world. On Sunday morning she opens her laptop, and there is your email, waiting for her. Where was it all night? Not on your tablet, which had already sent it. Not on her laptop, which was off. It must have been somewhere in between.

In this chapter we follow an email and a chat message on their journeys. We find out what an email address means, what the computers called **mail servers** do, how messaging apps are different, and why a message, once sent, is very hard to take back.

You need: paper, envelopes or folded paper, a pencil, and some friends to be servers.

## Email addresses {#sec-address}

To send a letter, you need a postal address. To send an email, you need an **email address**, such as `amira@mail.example.com`.

::: definition Email address {#def-email-address}
An **email address** has two parts joined by the **@** sign (said "at"). Before the @ is the **user name**, which picks out one person's mailbox. After the @ is the **domain name** of the mail service that looks after that mailbox.
:::

So `amira@mail.example.com` means "the mailbox called **amira**, at the mail service **mail.example.com**". Two people can both be called amira, as long as they use different mail services: `amira@mail.example.com` and `amira@post.example.org` are different addresses.

An email address must be exactly right. A computer does not guess what you meant: if one letter is wrong, the email goes to a different mailbox, or to no mailbox at all.

::: example Is it an email address? {#ex-addresses}
Which of these are written correctly as email addresses?

1. `dan@post.example.org`
2. `dan.post.example.org`
3. `dan smith@post.example.org`
4. `dan@@post.example.org`
5. `class4b@school.example.net`

::: solution
1. **Yes.** User name `dan`, domain `post.example.org`.
2. **No.** There is no @, so nobody can tell which part is the user name and which is the mail service.
3. **No.** Email addresses cannot contain spaces. (A user name like `dan.smith` or `dan_smith` is fine.)
4. **No.** There must be exactly one @.
5. **Yes.** User names can contain numbers. This one might be a shared mailbox for a whole class.
:::
:::

## Mail servers {#sec-servers}

Email works rather like the post. You do not carry your letter to your aunt's house; you put it in a postbox, and the post office keeps it, moves it and delivers it to her letterbox, where it waits until she opens it.

::: definition Mail server {#def-mail-server}
A **mail server** is a computer that sends, receives and **stores** email for the people who use its mail service. Each person's emails wait in their **mailbox** on the server until they collect them.
:::

::: algorithm How an email is delivered {#alg-email}
1. You write the email in an email app and press Send.
2. Your device sends the email to **your mail server**.
3. Your mail server reads the domain name after the @ in the address, and uses **DNS** to find the address of the **recipient's mail server** (see [[how-the-internet-works/addresses-and-routers]]).
4. Your mail server sends the email across the internet, in **packets**, to the recipient's mail server.
5. The recipient's mail server puts the email in the **mailbox** for the user name before the @. There it waits, even if the recipient's device is switched off.
6. When the recipient opens their email app, it **collects** the new emails from their mail server.
:::

Notice that the two people do not need to be online at the same time. The mail servers are switched on all the time, and they keep the email until it is collected. This way of working — take the message, keep it, pass it on when the next step is ready — is called **store and forward**.

::: example Following an email {#ex-follow}
Amira (`amira@mail.example.com`) emails her friend Dan (`dan@post.example.org`). Dan's tablet is switched off until the next morning. Follow the email.

::: solution
| step | where the email is | what happens |
|---|---|---|
| 1 | Amira's tablet | Amira presses Send. |
| 2 | the **mail.example.com** server | Her mail server receives it, reads `post.example.org` after the @, and looks up that mail server's address. |
| 3 | crossing the internet | The email travels in packets, from router to router. |
| 4 | the **post.example.org** server | Dan's mail server puts it in the mailbox called `dan`. It waits there all night. |
| 5 | Dan's tablet | In the morning Dan opens his email app, which collects the email from his mail server. |

The email passes through **two mail servers**: Amira's and Dan's. It waits on Dan's server, not on either tablet.
:::
:::

::: example A spelling mistake {#ex-bounce}
Amira types Dan's address as `dan@post.exmaple.org` (two letters swapped). What happens?

::: solution
Amira's mail server tries to look up `post.exmaple.org` and finds that there is no mail server with that name. It cannot deliver the email, so it sends Amira an automatic email back saying that her message **could not be delivered**. People say the email **bounced**.

If instead she had made a mistake in the user name, say `dna@post.example.org`, the email would reach Dan's mail server, which would find there is no mailbox called `dna` and bounce it. Worse, if a mailbox with the wrong name *did* exist, the email would be delivered to a stranger. That is why it is worth checking the address before you press Send.
:::
:::

The flowchart puts together everything a mail server decides when an email arrives.

::: widget flowchart
nodes: s,start,An email arrives; a,process,Read the domain name after the @; d,decision,Is it my own domain?; m,decision,Is there a mailbox with this user name?; p,process,Put the email in that mailbox; l,process,Look up their mail server with DNS; f,decision,Was a mail server found?; t,process,Send the email to that mail server; b,process,Bounce it back to the sender; e,stop,Done
edges: s>a>d; d>m,Yes; d>l,No; m>p,Yes; m>b,No; l>f; f>t,Yes; f>b,No; p>e; t>e; b>e
caption: What a mail server does with each email. Follow the arrows for Amira's email arriving at her own server (the domain is not its own), then at Dan's server. Then follow the email with post.exmaple.org, and one for a mailbox that does not exist. Which arrows lead to a bounce?
:::

When you send an email to several people, you can put all their addresses in the "To" box. You can also put addresses in a box marked **Cc** (an old phrase, "carbon copy"), which means "for your information". Every person gets their own copy in their own mailbox.

## Chat messages {#sec-chat}

Many people send more chat messages than emails. A **messaging app** (or **chat app**) lets you send short messages, photos, voice notes and videos that usually arrive in a second or two.

::: definition Messaging app {#def-messaging}
A **messaging app** sends short messages between people who use the same app. Each message goes from your device to the **app company's server**, which passes it on to the other person's device, keeping it until that device is online.
:::

So chat messages also use **store and forward**: the app's server keeps the message if your friend's phone is off, and delivers it when it comes back online. But messaging is different from email in some ways:

| | email | messaging app |
|---|---|---|
| address | an email address, such as `dan@post.example.org` | a phone number or a user name in the app |
| who can you reach | anyone with an email address, using any mail service | usually only people who use the **same** app |
| servers on the way | your mail server and theirs (they may belong to different companies) | the app company's servers |
| typical use | longer messages, school and work, attachments | quick chats, groups, photos |

Many messaging apps show what has happened to a message you sent, with little ticks or words such as *Sent*, *Delivered* and *Read*. You can explore the stages in the figure. Each circle is a stage the message can be in, and each button is something that happens.

::: widget fsm
states: Writing; Sending; On server; Delivered; Read
start: Writing
transitions: Writing,send,Sending; Sending,wait,Sending; Sending,upload,On server; On server,wait,On server; On server,arrive,Delivered; Delivered,open,Read
caption: The stages of a chat message. Press send, upload, arrive and open in that order. Press wait while the message is Sending (your phone has no signal, so it keeps trying) or On server (your friend's phone is off, so the server keeps it safe). What happens if you press open while the message is still on the server? Press Reset to start again.
:::

::: example A group chat {#ex-group}
A class group chat has 6 members. Ravi sends one photo to the group. How many copies of the photo does the app's server deliver?

::: solution
Ravi's phone sends the photo **once**, to the app's server. The server delivers a copy to every **other** member of the group: 6 − 1 = **5** copies. Ravi already has the photo on his own phone.

In a group of 30, one photo becomes 29 copies on 29 phones. This is worth remembering: a message in a group chat is not a private conversation with one person. It is a copy in everyone's pocket.
:::
:::

::: quiz
Your friend's phone is switched off when you send them a message. What happens to the message?
- [ ] It is lost, and you need to send it again later.
- [ ] It waits on your phone until your friend's phone is switched on.
- [x] It waits on a server, which delivers it when your friend's phone comes back online.
- [ ] It goes round and round the internet until it finds the phone.
::: solution
Both email and messaging apps use servers that are always on. The server stores the message and forwards it when your friend's device is ready. Routers do not keep messages for later: each one passes a packet on within moments, so the waiting happens on the server.
:::
:::

## Hard to take back {#sec-take-back}

Once you have pressed Send, your message is no longer only on your device. Look back at the journeys: copies are made on the way.

- An **email** sits on your mail server (in your Sent folder), on the recipient's mail server, and on every device where they read it.
- A **chat message** passes through the app's server and lands on every phone in the conversation.
- Anyone who receives it can **forward** it to other people, or take a **screenshot**, a picture of their screen.

Some apps let you "unsend" or "delete for everyone". That can remove the message from the app on other phones — but not if someone has already read it, forwarded it or taken a screenshot.

::: example How far can a message spread? {#ex-spread}
You send a message to one friend. Your friend forwards it to 3 people, and each of them forwards it to 3 more. How many people now have your message, not counting you?

::: solution
| step | new people who have it | total so far |
|---|---|---|
| you send it to your friend | 1 | 1 |
| your friend forwards it to 3 | 3 | 4 |
| each of those forwards it to 3 | 3 × 3 = 9 | 13 |

**13 people** have it, and most of them you have never spoken to. If each of the 9 forwarded it to 3 more, another 27 would get it, making 40. This kind of growth — multiplying at each step — is why things can spread across the internet so quickly.
:::
:::

::: warning "I deleted it, so it's gone"
Deleting a message on **your** device only removes **your** copy. Other copies may still be on servers and on other people's devices, and someone may have forwarded it or taken a screenshot. So the safest time to think about a message is **before** you send it. Ask yourself: *Would I be happy for anyone to see this — my teacher, my family, the person it is about? Is it kind? Is it true?* If the answer is no, don't send it.
:::

::: application Messages from strangers and tricksters
Because anyone can send an email or a message, some messages come from people you do not know, or pretend to come from someone you do. A message that says you have **won a prize**, that something is **urgent**, or that asks for a **password** or your **address** is a warning sign. Do not reply, do not click its links, and **tell a trusted adult**. Never send passwords or personal information in a message. You will learn more about spotting tricks like these in [[digital-citizenship/spotting-scams]].
:::

::: history
People on the same large computer could already leave each other messages in the 1960s. In **1971** **Ray Tomlinson**, an engineer working on the ARPANET, sent email between two different computers for the first time — they stood side by side in the same room, joined only through the network. He needed a way to say *which person on which computer*, and chose the **@** sign, because it was on the keyboard, was hardly used for anything else, and reads nicely as "user **at** computer". We still write email addresses that way. Text messages between mobile phones came much later: one of the first was sent in December **1992**, from a computer to a phone, and it said "Merry Christmas".
:::

## Try it yourself {#sec-try}

**The email game.** You need two "mail servers" (two people sitting at desks, each with a box or tray), a few senders, and a couple of routers in between.

1. Mail server 1 looks after addresses ending `@red.example`, and Mail server 2 looks after `@blue.example`. Each person gets an address, such as `sam@red.example`, written on a badge.
2. Write a short, kind message on paper, put the full address of the person it is for on the outside, and give it to **your own** mail server.
3. The mail server reads the part after the @. If it is its own, it puts the message in a pile for that person. If not, it sends it, through the routers, to the other mail server.
4. People collect their messages by going to their own mail server and asking: "Anything for me?"

Now try: a message with a spelling mistake in the address. What should the server do? A message for someone who is "asleep" (head on the desk)? Where does it wait?

**Copy count.** Draw yourself in the middle of a page. Draw arrows to 3 friends, and from each of them to 3 more. Count everyone who has the message. Then talk about it: what kinds of message would you be happy for all those people to see?

## Where this leads {#sec-leads}

Email and messages travel as packets, through routers and servers, just like web pages. In [[how-the-internet-works/judging-websites]] we think about whether to trust what we read, which applies to messages too. [[digital-citizenship]] looks at being kind online, your digital footprint and spotting scams. When you are older, [[networks-and-security/protocols-and-layers]] names the rules that mail servers follow, and [[networks-and-security/encryption-basics]] explains how messages can be scrambled so that only the right person can read them.

::: summary
- An **email address** is a **user name**, the **@** sign, and the **domain name** of a mail service: `amira@mail.example.com`. It must be exactly right.
- A **mail server** sends, receives and stores email. An email goes from your device to **your mail server**, across the internet to the **recipient's mail server**, and waits in their **mailbox** until they collect it.
- This is **store and forward**: the two people do not need to be online at the same time.
- A wrong address makes an email **bounce** back — or reach the wrong person.
- **Messaging apps** send messages through the app company's server, usually only between people with the same app. In a **group**, every member gets a copy.
- Sent messages are **copied** on servers and devices and can be forwarded or screenshotted, so they are **hard to take back**. Think before you send.
:::

## Exercises

::: exercise Parts of an address {level=1}
In `class4b@school.example.net`, what is the user name and what is the domain name?

::: solution
User name: `class4b`. Domain name: `school.example.net`.
:::
:::

::: exercise Spot the mistakes {level=1}
What is wrong with each of these email addresses? (a) `mia smith@mail.example.com` (b) `mia.mail.example.com` (c) `mia@@mail.example.com`

::: solution
(a) It has a **space**, which is not allowed. (b) There is **no @**. (c) There are **two @ signs**; there must be exactly one.
:::
:::

::: exercise Where does it wait? {level=1}
You email a friend whose computer is switched off. Where does the email wait until they switch it on?

::: solution
In your friend's **mailbox on their mail server**. Mail servers are always on, so the email waits there until your friend's email app collects it.
:::
:::

::: exercise A big group {level=2 check="23"}
A football club's group chat has 24 members. The coach sends one message. How many copies does the server deliver to other people's phones? (Enter the number of copies.)

::: solution
Everyone except the coach gets a copy: 24 − 1 = **23**.
:::
:::

::: exercise Email or chat? {level=2}
Give one way email and messaging apps are the **same**, and two ways they are **different**.

::: solution
**Same:** both use servers that **store and forward** messages, so the other person does not need to be online; both travel across the internet in packets.

**Different** (any two): email can reach anyone with an email address on any mail service, while messaging apps usually only reach people using the same app; email uses email addresses, chat uses phone numbers or user names; email usually goes through two mail servers that may belong to different companies, chat goes through one company's servers; chat messages are usually shorter and quicker.
:::
:::

::: exercise The bounce {level=2}
Leo emails `ana@post.exampel.org` by mistake (he meant `post.example.org`). Explain, step by step, what happens.

::: solution
Leo's device sends the email to **his mail server**. His mail server reads the domain `post.exampel.org` and tries to look it up with DNS, but there is no mail server with that name. It cannot deliver the email, so it **sends Leo an automatic message** saying the email could not be delivered (it **bounced**). Leo should check the address and send it again.
:::
:::

::: exercise Spreading {level=3 check="39"}
Asha sends a funny picture to 3 friends. Each of them forwards it to 3 more people, and each of those forwards it to 3 more. How many people, not counting Asha, end up with the picture (assuming nobody gets it twice)? (Enter the number of people.)

::: solution
| step | new people | total |
|---|---|---|
| Asha sends to 3 | 3 | 3 |
| each forwards to 3 | 3 × 3 = 9 | 12 |
| each of those forwards to 3 | 9 × 3 = 27 | 39 |

**39** people, after only three steps. One more step would add 81 more, making 120.
:::
:::

::: exercise Unsend {level=3}
Maya sent a message in a group chat that she wishes she had not sent. She uses "delete for everyone" after ten minutes. Explain why the message might not really be gone. What could Maya do next, and what could she do differently next time?

::: solution
"Delete for everyone" can remove the message from the app on other phones, but in ten minutes people may already have **read** it, taken a **screenshot**, or **forwarded** it to other chats — and those copies are not deleted. So it might not really be gone.

Next: if the message was unkind or wrong, Maya can **say sorry** to the people involved, and if she is worried, **talk to a trusted adult**. Next time: **pause before sending**, especially when upset, and ask "Would I be happy for anyone to see this?"
:::
:::
