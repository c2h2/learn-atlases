Ada and Sam live in houses opposite each other, and their bedroom windows face each other across the street. They make a plan: at eight o'clock, Ada will switch her lamp **on** if she is allowed to come to the park tomorrow and leave it **off** if she is not. One lamp, two possible messages: "yes" or "no".

Then Sam has an idea. "What if you used **two** lamps, the big light and the desk lamp? Then you could tell me more." How many different messages can two lamps send? And three lamps? And what has this got to do with the **gigabytes** on a phone or a tablet? In this chapter we find out.

## The bit {#sec-bit}

Each card in the last chapter was face up or face down. Each of Ada's lamps is on or off. Each tiny switch inside a computer is on or off. All of these hold the smallest possible piece of information: one choice between **two** things. That piece has a name.

::: definition Bit {#def-bit}
A **bit** is one **b**inary dig**it**: a single 0 or 1. It is the smallest piece of information a computer can store.
:::

A bit on its own can answer one yes-or-no question. Is the lamp on? Is the door shut? Is the answer true? Did the player press the button? We decide what the 1 and the 0 stand for, and then everybody must agree on it. If Ada thinks "on means yes" and Sam thinks "on means no", the message goes wrong, even though the lamp did exactly the right thing.

Inside a computer, a bit is stored in many different ways: a tiny electric charge that is there or not there, a spot on a disc that is magnetised one way or the other, a pit or no pit on a shiny CD, a flash of light or no flash down a glass cable. They are all different, but each one has two states that are easy to tell apart, and we call them 0 and 1.

## How many patterns? {#sec-patterns}

Back to Ada and Sam. With **two** lamps, each lamp can be off (0) or on (1). Here are all the possibilities, written with the big light first:

| big light | desk lamp | bits | message |
|---|---|---|---|
| off | off | 00 | I can't come |
| off | on | 01 | I can come in the morning |
| on | off | 10 | I can come in the afternoon |
| on | on | 11 | I can come all day |

Two lamps give **four** different patterns, so Ada can send four different messages. Notice that 01 and 10 are not the same: in both, one lamp is on, but it is a **different** lamp. The position of each bit matters.

What about three lamps? Let's list every pattern carefully. A good trick is to count in binary from 000, so that we don't miss any or write any twice:

```text
000   001   010   011   100   101   110   111
```

That is **eight** patterns. One bit gave 2, two bits gave 4, three bits gave 8. Do you see the pattern?

::: theorem Each extra bit doubles the number of patterns {#thm-doubling-patterns}
One bit has 2 patterns. Every time we add one more bit, the number of different patterns **doubles**. So 2 bits have 4 patterns, 3 bits have 8, 4 bits have 16, and 8 bits have 256.
:::

::: proof
Take all the patterns of, say, 3 bits. Now add a fourth bit at the front. That new bit can be 0 or 1. If it is 0, we can put any of the old patterns after it; if it is 1, we can put any of the old patterns after it again. So every old pattern turns into **two** new ones, one starting with 0 and one starting with 1, and none of them is repeated. The number of patterns doubles: 8 becomes 16.
:::

Here is the doubling written out in full. Each row multiplies by 2:

| bits | different patterns | biggest number |
|---|---|---|
| 1 | 2 | 1 |
| 2 | 4 | 3 |
| 3 | 8 | 7 |
| 4 | 16 | 15 |
| 5 | 32 | 31 |
| 6 | 64 | 63 |
| 7 | 128 | 127 |
| 8 | 256 | 255 |

Look at the last column. When we use the patterns as binary numbers, the smallest number is 0 (all bits off) and the biggest is all bits on. With 5 bits that is 31, as you found with the dot cards. The biggest number is always **one less** than the number of patterns, because one of the patterns is used up by 0.

::: widget binary
bits: 3
value: 0
hex: false
caption: Three bits. Press +1 again and again and write down every pattern you see, from 000 to 111. How many are there? Now keep pressing +1 after 111. What happens, and why can three bits not go any higher?
:::

::: example Codes for a class {#ex-class-codes}
A teacher wants to give each of the 28 children in her class a different secret code made of bits. All the codes must be the same length. What is the fewest number of bits she can use?

::: solution
We look down the table for the first number of patterns that is **at least 28**.

- 4 bits give 16 patterns. That is not enough: 12 children would have no code.
- 5 bits give 32 patterns. That is enough for 28 children, with 4 codes left over.

So she needs **5 bits**. For example, the first child could be 00000, the second 00001, and so on up to the 28th child, 11011 (which is 27, because we started at 0).
:::
:::

::: example A traffic light {#ex-traffic-light}
A traffic light can show red, red and amber together, green, or amber. A computer controlling it must store which of these it is showing. How many bits does it need?

::: solution
There are **4** different states. One bit gives only 2 patterns, which is not enough. Two bits give 4 patterns, which is exactly right. For example:

| bits | light |
|---|---|
| 00 | red |
| 01 | red and amber |
| 10 | green |
| 11 | amber |

So the computer needs **2 bits**. Any other way of matching the patterns to the lights would work too, as long as everyone agrees on it.
:::
:::

::: quiz
How many different patterns can 4 bits make?
- [ ] 4
- [ ] 8
- [x] 16
- [ ] 15
::: solution
Start with 2 for one bit and double for every extra bit: 2, 4, 8, **16**. (15 is the biggest **number** that 4 bits can show, from 0000 up to 1111, but counting 0 too there are 16 patterns.)
:::
:::

## The byte {#sec-byte}

One bit holds very little, so computers almost never work with bits one at a time. They work with groups of bits, and the most important group has **eight** bits.

::: definition Byte {#def-byte}
A **byte** is a group of **8 bits**. One byte can make 256 different patterns, so it can store any whole number from 0 to 255.
:::

So 01000001 is one byte, and so is 11111111. A group of four bits, half a byte, is sometimes jokingly called a **nibble** (a small bite!).

Why eight? Partly because 256 patterns turned out to be very handy: there are enough of them to give a number to every letter, digit and punctuation mark on a keyboard, as we will see in the next chapter. Many early computers used other sizes, but eight bits won, and today almost every computer stores data in bytes.

::: example Counting bits in bytes {#ex-bits-in-bytes}
A short message is 5 bytes long. How many bits is that?

::: solution
Each byte has 8 bits, so 5 bytes have 5 × 8 = **40 bits**. Written out, it is a row of 40 zeros and ones. (In the next chapter you will see that 5 bytes is just enough for one five-letter word, such as HELLO.)
:::
:::

::: warning A bit is not a byte
"Bit" and "byte" sound alike, but a byte is **eight times** bigger than a bit. When sizes are written in short, a small **b** means bits and a capital **B** means bytes. So 8 b is one byte, and 8 B is 64 bits. Internet speeds are often given in bits per second (Mb/s), while file sizes are given in bytes (MB). Mixing them up makes a download look eight times faster than it really is!

And remember: a byte has **256** patterns, but the biggest number it can hold is **255**, because 0 is one of the patterns.
:::

What happens if a computer stores a number in one byte and keeps adding 1? It counts up to 255, which is 11111111. One more, and all eight bits flip to 0, with the carry falling off the end because there is no ninth bit to put it in. The byte goes back to **0**, just like a car's trip counter rolling over from 999 to 000. Some old video games show this: a score or a level number that goes over 255 suddenly jumps back to 0.

::: widget binary
bits: 8
value: 250
hex: false
caption: One byte: eight bits with place values 128 down to 1. It starts at 250. Press +1 slowly and watch the number climb to 255, then press it once more. What does the byte show now? This is called overflow. Then switch the bits on and off to make the number of days in a year: does it fit in one byte?
:::

## Kilobytes, megabytes and gigabytes {#sec-sizes}

Real files are made of many thousands, millions or even billions of bytes. Writing "4,000,000 bytes" is long, so we use bigger units, in the same way as we say "3 kilometres" instead of "3,000 metres".

::: definition Units of storage {#def-units}
- A **kilobyte** (KB) is 1,000 bytes.
- A **megabyte** (MB) is 1,000 kilobytes: about a million bytes.
- A **gigabyte** (GB) is 1,000 megabytes: about a thousand million bytes.
- A **terabyte** (TB) is 1,000 gigabytes.
:::

*Kilo* means a thousand, as in kilogram and kilometre. Some computers count in steps of 1,024 instead of 1,000 (because 1,024 is a doubling number: 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2), so you may see slightly different numbers on different devices. You will learn about this when you are older, in [[data-representation/units-of-storage]]. For now, "about a thousand" each time is all you need.

How big are things? Here are some rough sizes (as of 2026; they vary a lot):

| thing | rough size |
|---|---|
| one letter of text | 1 byte |
| a page of typed text | a few kilobytes |
| a photo from a phone | a few megabytes |
| a song | a few megabytes |
| a film | a few gigabytes |
| a big computer game | tens of gigabytes |
| the storage in a laptop | hundreds of gigabytes to a few terabytes |

::: example How many photos? {#ex-photos}
A memory card holds 8 GB. Each photo is 4 MB. About how many photos fit on the card?

::: solution
First change the gigabytes to megabytes, so that both sizes use the same unit: 8 GB = 8 × 1,000 MB = 8,000 MB.

Each photo is 4 MB, so the number of photos is 8,000 ÷ 4 = **2,000 photos**.

The answer is "about" 2,000 because the card also needs a little space for its own records, and some photos are bigger than others.
:::
:::

::: example A story in bytes {#ex-story}
Mia types a story with 3,000 letters, spaces and full stops. Each one takes one byte. How many kilobytes is the story? How many bits?

::: solution
3,000 characters at one byte each is 3,000 bytes. Since 1 KB is 1,000 bytes, that is **3 KB**.

In bits it is 3,000 × 8 = **24,000 bits**. A single phone photo is about a thousand times bigger than Mia's story. Pictures need far more bytes than words, and we will see why in [[binary-and-data/pixel-pictures]].
:::
:::

::: quiz
How many bits are there in 3 bytes?
- [ ] 3
- [ ] 11
- [x] 24
- [ ] 300
::: solution
Every byte has 8 bits, so 3 bytes have 3 × 8 = **24** bits.
:::
:::

::: history
In **1948** the American engineer **Claude Shannon** wrote a famous paper called *A Mathematical Theory of Communication*. He showed how to measure information: how much a message tells you, and how much of it can be sent down a telephone wire or over the radio. His unit of information was the **binary digit**, and he called it a **bit**, a word he said had been suggested by his colleague **John Tukey**. Shannon's ideas are inside every phone, every computer and every internet connection today.
:::

## Try it yourself

**Lamp signals.** With a grown-up, agree on a code for two torches or two lamps, like Ada and Sam: four patterns, four messages. Write the code down so that both of you have the same copy. Then try three torches. How many messages can you send now? Make up a code for all of them.

**A byte bracelet.** Thread eight beads of two colours onto a string, say blue for 0 and white for 1. Use the bracelet to store your age as a byte: 9, for example, is 00001001. Can a friend read your age from your bracelet?

**Size detective.** With a grown-up, look at the sizes of a few files on a computer or tablet: a photo, a short video, a document. Which is biggest? Which is smallest? Are they in KB, MB or GB?

## Where this leads

Now that we have bytes, we can store things in them. In [[binary-and-data/letters-as-numbers]] each letter gets a number that fits in one byte, in [[binary-and-data/pixel-pictures]] each dot of a picture gets one or more bits, and in [[binary-and-data/colour-codes]] each colour gets three bytes. Later, [[data-representation/units-of-storage]] explains the two ways of counting kilobytes (1,000 or 1,024 bytes) and how to estimate how much storage you need, and [[data-representation/binary-and-denary]] shows why $n$ bits make exactly $2^n$ patterns.

::: summary
- A **bit** is a single 0 or 1, the smallest piece of information. We decide what 0 and 1 stand for, and everyone must agree.
- Every extra bit **doubles** the number of patterns: 1 bit has 2, 2 bits have 4, 3 bits have 8, 8 bits have 256.
- To find how many bits you need for some things, find the first number of patterns that is at least as big as the number of things.
- A **byte** is 8 bits. It can store any whole number from 0 to 255.
- Adding 1 to 255 in one byte gives 0: there is no room for a ninth bit. This is **overflow**.
- A kilobyte is about a thousand bytes, a megabyte about a million and a gigabyte about a thousand million.
- Small **b** means bits and capital **B** means bytes.
:::

## Exercises

::: exercise Bits in bytes {level=1 check="40"}
How many bits are there in 5 bytes? (Enter the number.)

::: solution
5 × 8 = **40** bits.
:::
:::

::: exercise All the patterns {level=1}
Write down every pattern of 2 bits. How many are there?

::: solution
Counting in binary: 00, 01, 10, 11. There are **4** patterns.
:::
:::

::: exercise Which is bigger? {level=1}
Put these in order from smallest to biggest: 1 KB, 1 bit, 1 GB, 1 byte, 1 MB.

::: solution
**1 bit, 1 byte, 1 KB, 1 MB, 1 GB.** A byte is 8 bits, a kilobyte is a thousand bytes, a megabyte a thousand kilobytes and a gigabyte a thousand megabytes.
:::
:::

::: exercise Six lamps {level=2 check="64"}
How many different patterns can six lamps make, if each lamp is on or off? (Enter the number.)

::: solution
Double for each lamp: 2, 4, 8, 16, 32, **64**.
:::
:::

::: exercise A big club {level=2 check="6"}
A chess club has 50 members. Each member needs a different code made of bits, all codes the same length. What is the fewest number of bits? (Enter the number of bits.)

::: solution
5 bits give 32 patterns, which is too few for 50 members. 6 bits give 64 patterns, which is enough. So the club needs **6** bits, and 14 codes are left over for new members.
:::
:::

::: exercise Songs on a card {level=2 check="250"}
A song takes about 4 MB. About how many songs fit into 1 GB? (Enter the number.)

::: solution
1 GB = 1,000 MB. 1,000 ÷ 4 = **250** songs.
:::
:::

::: exercise Days of the week {level=3}
A diary app stores the day of the week (Monday to Sunday) as a pattern of bits. How many bits does it need? How many patterns are left over, unused?

::: solution
There are 7 days. 2 bits give only 4 patterns, which is not enough. 3 bits give 8 patterns, which is enough. So the app needs **3 bits**, and 8 − 7 = **1** pattern is left over. For example, Monday could be 000, Tuesday 001, … Sunday 110, and 111 is not used.
:::
:::

::: exercise The game that wrapped round {level=3 check="255"}
An old game stores the player's level in one byte. What is the highest level it can store? What happens if the player finishes that level and the game adds 1? (Enter the highest level.)

::: solution
The highest number one byte can hold is 11111111, which is **255**.

Adding 1 to 11111111 turns every bit into 0 and makes a carry, but there is no ninth bit to hold it. The carry is lost, and the byte becomes 00000000. So the level goes back to **0**, which can make the game behave very strangely. This is called **overflow**. Programmers avoid it by using more bytes for numbers that can grow large.
:::
:::

::: exercise Two bytes {level=3 check="65536"}
Some computers store numbers in two bytes, 16 bits. How many different patterns can 16 bits make? (Enter the number.)

::: solution
8 bits make 256 patterns. Each of the 8 extra bits doubles that:

256 → 512 → 1,024 → 2,048 → 4,096 → 8,192 → 16,384 → 32,768 → **65,536**.

Another way: for each of the 256 patterns of the first byte, the second byte can be any of its 256 patterns, so there are 256 × 256 = 65,536 patterns. Two bytes can hold any whole number from 0 to 65,535.
:::
:::
