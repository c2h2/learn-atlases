Imagine you want to send your friend a whole story, but the only thing the postal service will carry is postcards. A postcard has room for just a few words. What would you do?

You would probably cut the story into pieces, write each piece on its own postcard, and post them all. But then there is a problem: the postcards might not arrive together. Some might go on a fast van, some on a slow one. Your friend could get card 4 before card 1. So you would also **number** the cards — "1 of 5", "2 of 5" — so that your friend can lay them out in the right order and check that none is missing.

That is almost exactly how the internet sends every photo, video, message and web page. In this chapter we find out why the internet chops everything into small pieces called **packets**, what each packet carries, and how the pieces are put back together at the other end.

You need: paper, scissors, envelopes (or folded paper), a pencil, and some friends to be the network.

## Cutting a message into packets {#sec-packets}

In [[how-the-internet-works/networks-connect-computers]] we saw that information travels across the internet along many links, passing through routers on the way. But it does not travel in one big lump. Before it sets off, it is cut up.

::: definition Packet {#def-packet}
A **packet** is a small piece of a message, sent across a network on its own. Besides its piece of the message, each packet carries a **label** saying where it is going, where it came from, and its **number**.
:::

Think of a packet as an envelope with a small piece of the message inside, and writing on the outside:

| on the outside (the label) | inside (the data) |
|---|---|
| **To:** the address of the computer it is going to | a small piece of the message |
| **From:** the address of the computer that sent it | |
| **Number:** which piece this is, and how many there are, such as "3 of 5" | |

Computer scientists call the label the **header** and the piece of message the **data**. Real packets carry a few more things in the header too, such as a **check** that lets the receiver spot a packet that was damaged on the way — a trick like the one in [[everyday-algorithms/error-detection-magic]].

How big is a packet? On the internet, one packet usually holds at most about 1,500 **bytes** of data — roughly 1,500 letters of text. That sounds like a lot, but a single photo from a phone can need thousands of packets, and a film needs millions.

::: algorithm Sending a message as packets {#alg-send}
1. Cut the message into pieces of the same size. (The last piece may be shorter.)
2. Count the pieces.
3. Put each piece in its own packet, and write on the label: the **to** address, the **from** address, and the **number** of the piece ("1 of 5", "2 of 5" …).
4. Send every packet off into the network.
:::

::: example Packing a short message {#ex-pack}
Mia sends the message `MEET ME AT THE PARK` to Leo. Each packet can hold 4 characters. (Spaces count as characters, because they have to arrive too.) Which packets are sent?

::: solution
Count the characters: `MEET ME AT THE PARK` has 19, including the 3 spaces. Cut it every 4 characters. We show the spaces as ␣ so you can see them:

| packet | to | from | data |
|---|---|---|---|
| 1 of 5 | Leo | Mia | `MEET` |
| 2 of 5 | Leo | Mia | `␣ME␣` |
| 3 of 5 | Leo | Mia | `AT␣T` |
| 4 of 5 | Leo | Mia | `HE␣P` |
| 5 of 5 | Leo | Mia | `ARK` |

Four packets of 4 characters make 16, so the last packet holds the remaining 3. That makes **5 packets**. Notice that the pieces do not care about words: "THE" is split between packets 3 and 4. The computer does not need the pieces to make sense on their own, only to fit back together.
:::
:::

::: example How many packets? {#ex-how-many}
A message has 250 characters, and each packet holds 100 characters. How many packets are needed, and how full is the last one?

::: solution
Two packets hold 2 × 100 = 200 characters. That leaves 250 − 200 = 50 characters, which need a **third** packet. So **3 packets**: two full ones with 100 characters each, and a last one with 50.

A common slip is to say "250 ÷ 100 = 2.5, so 2 packets". But you cannot send half a packet, and you cannot leave 50 characters behind. When there is anything left over, you need one more packet.
:::
:::

## Why chop messages up? {#sec-why}

It might seem simpler to send each message in one piece. Here are three good reasons not to.

**1. Sharing the links fairly.** Many people use the same links at the same time. If one person sends a huge video in one piece, everyone else has to wait until it has finished — like one enormously long train holding up the traffic at a level crossing. When the video is cut into packets, the links can take turns: a packet from the video, a packet from someone's message, another from the video, and so on. Nobody waits long.

**2. Fixing mistakes cheaply.** Now and then a packet is lost or damaged on the way. If the whole film had been sent in one lump, the whole film would have to be sent again. With packets, only the missing packet is sent again.

**3. Going round problems.** Each packet finds its own way. If one link is busy or broken, the next packets can go a different way. We look at how they choose in [[how-the-internet-works/addresses-and-routers]].

::: example Taking turns {#ex-turns}
Ali is sending a photo that needs 6 packets, and Bea is sending a short message that needs 2 packets. They share one link, which carries one packet each second. How long does Bea wait for her message to be sent (a) if Ali's photo has to go first in one piece, (b) if the link takes turns, one packet from each?

::: solution
(a) **In one piece.** Ali's 6 packets go in seconds 1 to 6, then Bea's 2 packets go in seconds 7 and 8. Bea's message is finished after **8 seconds**.

(b) **Taking turns.** The link sends A1, B1, A2, B2, and then Bea has nothing left, so A3, A4, A5, A6.

| second | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| packet | A1 | B1 | A2 | B2 | A3 | A4 | A5 | A6 |

Bea's message is finished after **4 seconds**, twice as fast. Ali's photo now finishes after 8 seconds instead of 6, so it is a little slower — but the short message no longer waits behind the long one. On the real internet thousands of people share each link, and taking turns keeps everyone's messages moving.
:::
:::

## Different routes, any order {#sec-order}

Here is the surprising part. The packets of one message do not travel in a line, one behind the other. Each one is passed from router to router on its own, and two packets from the same message can take **different ways** through the network. Some ways are quicker than others, so the packets can **arrive in a different order** from the one in which they were sent.

That is why every packet carries its number. The receiver uses the numbers to put the message back together.

::: algorithm Putting the packets back together {#alg-reassemble}
1. As each packet arrives, read its number and put its data in that place.
2. When there is a packet for every number from 1 to the last, join the data in number order: that is the message.
3. If a number is still missing after a while, ask the sender to send that packet again.
:::

::: widget packets
message: MEET ME AT THE PARK
size: 4
seed: 1
caption: Mia's five packets crossing a small network of routers A to E. The number on each link is how long it takes to cross. Step through it slowly. Which packet arrives first? Watch the "put back in order" line fill in with gaps, until the last packet completes the message. Then change nothing and press play again: the same seed always gives the same routes.
:::

Look closely at the figure. Packet 1 leaves first, but it takes a long way round through routers A, E and D. Packet 3 goes through A and C, which is quicker, and packet 5, which leaves last of all, goes through B and D. So the receiver gets the packets in the order **3, 5, 1, 2, 4**.

::: example Putting Mia's message back together {#ex-reassemble}
Leo receives Mia's packets in the order 3, 5, 1, 2, 4. Show how the message is rebuilt after each packet arrives.

::: solution
Leo has five empty places, one for each packet number. After each arrival we fill in that place (␣ is a space, and dots are gaps):

| arrived | place 1 | place 2 | place 3 | place 4 | place 5 |
|---|---|---|---|---|---|
| packet 3 | .... | .... | `AT␣T` | .... | ... |
| packet 5 | .... | .... | `AT␣T` | .... | `ARK` |
| packet 1 | `MEET` | .... | `AT␣T` | .... | `ARK` |
| packet 2 | `MEET` | `␣ME␣` | `AT␣T` | .... | `ARK` |
| packet 4 | `MEET` | `␣ME␣` | `AT␣T` | `HE␣P` | `ARK` |

Now every place from 1 to 5 is full, so Leo's computer joins them: `MEET ME AT THE PARK`. Leo's app only shows the message once it is complete, so he never sees the jumbled version.
:::
:::

::: example Why the numbers matter {#ex-numbers}
Suppose packets had no numbers. A message is sent in three packets, one word each: `DOG`, `BITES`, `MAN`. They arrive in the order `MAN`, `BITES`, `DOG`. What does the receiver read?

::: solution
Without numbers, the only thing the receiver can do is join the packets in the order they arrived: `MAN BITES DOG` — a completely different story! With numbers (`DOG` is 1 of 3, `BITES` is 2 of 3, `MAN` is 3 of 3), the receiver puts them in the right places whatever order they arrive in.
:::
:::

::: quiz
Two packets from the same message leave one second apart. Which one arrives first?
- [ ] Always the one that left first.
- [ ] Always the smaller one.
- [x] It depends on the way each one takes through the network: the second can overtake the first.
- [ ] They always arrive at exactly the same time.
::: solution
Each packet is passed along on its own, so two packets can take different routes, and one route can be quicker or less busy than another. That is why the receiver must use the packet numbers, not the order of arrival.
:::
:::

::: warning A message is not sent in one piece down one wire
It is easy to imagine a message zooming along a single wire from your tablet to your friend's, like water through a pipe. That picture is wrong in two ways. The message is cut into **many packets**, and those packets do **not** have to follow each other: each is passed from router to router on its own, can take a different way, and can arrive in a different order. Lots of other people's packets travel along the same links in between. Your friend's device collects the pieces and puts them back together.
:::

## When a packet goes missing {#sec-lost}

The internet is very reliable, but not perfect. A router can get so busy that it has no room for one more packet and drops it, or a packet can be damaged on the way so that its check no longer matches. Either way, that packet never arrives.

The receiver notices because a number is missing. It tells the sender which packets it has received, and the sender sends the missing one **again**. Only that one packet has to be sent again, not the whole message.

::: widget packets
message: BRING YOUR WELLIES TOMORROW
size: 3
lose: 4
seed: 1
caption: Nine packets, three characters each. Packet 4 is lost on the way (watch for the cross). The others arrive in a jumbled order, leaving a gap. Keep stepping: after a while the receiver asks again, and a fresh copy of packet 4 is sent by the quickest way to fill the gap.
:::

::: example Spotting the gap {#ex-gap}
A message was sent in 6 packets. The receiver has packets 1, 2, 3, 5 and 6. What should happen next?

::: solution
Number 4 is missing. The receiver waits a little (it might just be slow), and then lets the sender know that it has 1, 2, 3, 5 and 6 but not 4. The sender sends **packet 4 again**. When it arrives, all six numbers are there and the message can be put together. The other five packets are not sent again.
:::
:::

::: history
In the early 1960s, telephone calls worked by keeping one line open from one end to the other for the whole call, even during the silences. An engineer called **Paul Baran**, working in the United States, suggested something different for computers: cut messages into small blocks and let each block find its own way across a network with many connections, so that the network would keep working even if parts of it were damaged. In **1965**, **Donald Davies**, at the National Physical Laboratory in London, came up with the same idea on his own and gave the small blocks the name we still use: **packets**. The ARPANET, the network that grew into the internet, was built to send packets.
:::

## Try it yourself {#sec-try}

**The packet game.** This works with about eight people.

1. Choose one **sender** and one **receiver**, and put them at opposite ends of the room. Everyone else is a **router**: sit at desks spread between them, so that each router can reach two or three others.
2. The sender writes a sentence of about 20 letters and cuts it into pieces of 4 letters. Each piece goes in its own envelope (or folded paper), with the label: **To** (the receiver's name), **From** (the sender's name) and the **number**, such as "3 of 5".
3. The sender hands all the envelopes to nearby routers at once.
4. A router that gets an envelope rolls a dice (or flips a coin) to choose which neighbour to pass it to — but always a neighbour nearer the receiver. Count slowly to five before passing it on, as if the router were busy.
5. The receiver opens the envelopes as they arrive and lays the pieces out by number.

Afterwards, talk about it. Did the envelopes arrive in order? How did the receiver know where each piece went? Now play again, but one router secretly keeps one envelope in their pocket. How does the receiver find out, and what should happen?

**Count the packets.** Write your full name and address on paper. Count the characters, spaces included. If each packet holds 8 characters, how many packets would it need? (Keep this paper private, or use a made-up address — it is your own information!)

## Where this leads {#sec-leads}

Each packet has a "to" address on it — but what does an address on the internet look like, and how do the routers decide which way to pass each packet? That is the next chapter, [[how-the-internet-works/addresses-and-routers]]. When you are older, [[networks-and-security/protocols-and-layers]] shows the actual rules (called TCP and IP) that number the packets, check them and send lost ones again.

::: summary
- Messages on the internet are cut into small pieces called **packets**. Each packet carries some **data** and a **label** (header): **to**, **from**, and its **number**.
- To count packets, divide the length of the message by the packet size, and add **one more** packet for anything left over.
- Packets let many people **share** the links by taking turns, mean that a **lost** piece is the only thing sent again, and can go **round** busy or broken links.
- Packets of one message can take **different routes** and **arrive in any order**.
- The receiver uses the **numbers** to put the data back in order, and asks for any **missing** packet to be sent again.
:::

## Exercises

::: exercise What is on the label? {level=1}
Name the three things written on the label of a packet in this chapter, and say why each one is needed.

::: solution
**To** — so the network knows where to deliver it. **From** — so the receiver knows who sent it, and where to ask for a missing packet. **Number** (such as "2 of 6") — so the receiver can put the packets back in order and notice if one is missing.
:::
:::

::: exercise Cut it up {level=1 check="6"}
The message `THE CAT SAT ON THE MAT` is sent in packets of 4 characters (spaces count). Write out the data in each packet. How many packets are there? (Enter the number of packets.)

::: solution
The message has 22 characters. Cutting every 4 (␣ is a space): `THE␣`, `CAT␣`, `SAT␣`, `ON␣T`, `HE␣M`, `AT`. That is **6** packets; the last one holds only 2 characters.
:::
:::

::: exercise Back in order {level=1}
These packets arrive, in this order: 3 of 4 `␣AT␣`, 1 of 4 `LUNC`, 4 of 4 `ONE`, 2 of 4 `H␣IS`. What is the message?

::: solution
Put them in number order: `LUNC` + `H␣IS` + `␣AT␣` + `ONE` = `LUNCH IS AT ONE`.
:::
:::

::: exercise A photo in packets {level=2 check="5"}
A small picture is 4,500 bytes. Each packet can carry 1,000 bytes of data. How many packets are needed? How many bytes are in the last one? (Enter the number of packets.)

::: solution
Four packets carry 4 × 1,000 = 4,000 bytes. That leaves 500 bytes, which need one more packet. So **5** packets, and the last one carries **500 bytes**.
:::
:::

::: exercise Something missing {level=2}
A message was sent in 8 packets. The receiver has packets 1, 2, 3, 4, 6, 7 and 8. What does the receiver do? Does the sender need to send the whole message again?

::: solution
Packet **5** is missing. The receiver waits a short time in case it is only slow, then tells the sender which packets have arrived. The sender sends **only packet 5** again, not the whole message. When it arrives, the receiver puts all eight in order.
:::
:::

::: exercise Overtaking {level=2}
In the first packet figure, packet 1 leaves before packet 5 but arrives after it. Explain how that can happen. Use the routes and the numbers on the links.

::: solution
The two packets take different routes. Packet 1 goes Sender → A → E → D → Receiver, and the link times along that way are 2 + 3 + 3 + 3 = 11, so it leaves at time 0 and arrives at time 11. Packet 5 leaves at time 4 but goes Sender → B → D → Receiver, which takes 1 + 1 + 3 = 5, so it arrives at time 9. A later packet on a quicker route can overtake an earlier packet on a slower one.
:::
:::

::: exercise Three people sharing {level=3 check="5"}
Ali (6 packets), Bea (2 packets) and Cal (1 packet) share a link that carries one packet per second. The link takes turns: one from Ali, one from Bea, one from Cal, then back to Ali, skipping anyone who has finished. After how many seconds is Bea's message completely sent? When are Cal's and Ali's finished? (Enter Bea's time in seconds.)

::: solution
The order is A1, B1, C1, A2, B2, A3, A4, A5, A6.

| second | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| packet | A1 | B1 | C1 | A2 | B2 | A3 | A4 | A5 | A6 |

Cal is finished after **3** seconds, Bea after **5** seconds, Ali after **9** seconds. If instead they went one after another (Ali, then Bea, then Cal), Ali would finish after 6, Bea after 8 and Cal after 9. Taking turns makes the short messages much quicker and the long one only a little slower.
:::
:::

::: exercise How big should a packet be? {level=3 check="600"}
Suppose every packet's label takes 20 characters, whatever the size of its data. You want to send 200 characters of data. How many characters are sent altogether, labels included, if each packet holds 10 characters of data? What if each holds 100? Why not just send one enormous packet? (Enter the total for 10-character packets.)

::: solution
With 10 characters per packet: 200 ÷ 10 = 20 packets, so 20 labels of 20 characters = 400 characters of labels, plus the 200 characters of data = **600** characters in all. Two-thirds of what is sent is labels!

With 100 characters per packet: 2 packets, 2 × 20 = 40 characters of labels, plus 200 of data = **240** characters.

So bigger packets waste less on labels. But one enormous packet brings back the problems from the start of the chapter: it would hog the link while others wait, and if it were lost or damaged, everything would have to be sent again. Real networks choose a middle size — up to about 1,500 bytes of data — so the labels are small compared with the data, but no packet is too big.
:::
:::
