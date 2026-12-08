Mei buys a new external drive. The box says **1 TB** in large letters. She plugs it into her laptop, opens the drive's properties — and the computer says the drive holds **931 GB**. Has she been cheated out of 69 gigabytes?

She has not. The drive holds exactly the number of bytes printed in the small print on the box. The difference comes from two different meanings of words like "kilo", "mega" and "giga": one based on 1000 and one based on 1024. In this chapter we sort that out once and for all. We will name the units of storage from a single bit up to terabytes, convert between them, learn the difference between a **kilobyte** and a **kibibyte**, and practise estimating how much storage a collection of files needs and how long it takes to download.

You will need the idea of a bit and the powers of two from [[data-representation/binary-and-denary]].

## Bits, nibbles and bytes {#sec-small}

The smallest unit of data is a single bit, a 0 or a 1. Bits are almost always grouped together, and the groups have names.

::: definition Bit, nibble and byte {#def-byte}
A **bit** (symbol **b**) is one binary digit, 0 or 1. A **nibble** is a group of 4 bits — one hexadecimal digit. A **byte** (symbol **B**) is a group of 8 bits. The byte is the basic unit for measuring storage: memory and files are measured in bytes and in multiples of bytes.
:::

A byte can hold $2^8 = 256$ different values, enough for one small number from 0 to 255, or one English letter, or the brightness of one colour in one pixel. Note the symbols carefully: a lower-case **b** means bits and a capital **B** means bytes, so 8 b = 1 B. The difference matters, as we will see with internet speeds.

To change bytes into bits, multiply by 8; to change bits into bytes, divide by 8. So a 5-byte message is $5 \times 8 = 40$ bits, and 96 bits are $96 \div 8 = 12$ bytes.

## Bigger units: kilo, mega, giga, tera {#sec-decimal}

A single photo is millions of bytes, and a laptop holds hundreds of billions, so we need bigger units. In science, the prefix *kilo* means a thousand (a kilometre is 1000 metres), *mega* means a million, *giga* a billion (a thousand million) and *tera* a million million. The same prefixes are used for bytes.

::: definition Decimal units of storage {#def-decimal-units}
The **decimal** (SI) units of storage go up in steps of 1000:

| unit | symbol | number of bytes | as a power of 10 |
|---|---|---|---|
| kilobyte | KB | 1000 | $10^3$ |
| megabyte | MB | 1000 KB = 1,000,000 | $10^6$ |
| gigabyte | GB | 1000 MB = 1,000,000,000 | $10^9$ |
| terabyte | TB | 1000 GB = 1,000,000,000,000 | $10^{12}$ |
| petabyte | PB | 1000 TB | $10^{15}$ |
:::

Strictly, the SI symbol for kilo is a small k, so you will also see **kB**; it means the same as KB here.

To get a feel for the sizes (all rough, and varying a lot from file to file, as of 2026): a page of plain text is a few kilobytes; a photo from a phone is a few megabytes; a three-minute song as an MP3 is about 3–4 MB; an hour of high-definition video is one or more gigabytes; a laptop's storage is a few hundred gigabytes to a few terabytes; and a large data centre stores many petabytes.

## The binary units: kibi, mebi, gibi, tebi {#sec-binary-units}

Now the complication. Computer memory is built in sizes that are powers of two, because an address of $n$ bits can pick out exactly $2^n$ different bytes. And $2^{10} = 1024$ is very close to 1000. So from the early days of computing, people used "kilobyte" to mean 1024 bytes, "megabyte" to mean $1024 \times 1024$ bytes, and so on — the same words with a slightly different meaning. For small sizes the difference hardly mattered. As sizes grew, it did, and in 1998 the International Electrotechnical Commission introduced new names for the powers of 1024, so that each word would have only one meaning.

::: definition Binary units of storage {#def-binary-units}
The **binary** (IEC) units of storage go up in steps of $1024 = 2^{10}$:

| unit | symbol | number of bytes | as a power of 2 |
|---|---|---|---|
| kibibyte | KiB | 1024 | $2^{10}$ |
| mebibyte | MiB | 1024 KiB = 1,048,576 | $2^{20}$ |
| gibibyte | GiB | 1024 MiB = 1,073,741,824 | $2^{30}$ |
| tebibyte | TiB | 1024 GiB = 1,099,511,627,776 | $2^{40}$ |

The names are made from the first two letters of the decimal prefix plus "bi" for binary: **ki**lo-**bi**nary, **me**ga-**bi**nary, and so on. The symbols have an extra **i**.
:::

So:

- **1 KB = 1000 bytes**, but **1 KiB = 1024 bytes**.
- **1 MB = 1,000,000 bytes**, but **1 MiB = 1,048,576 bytes**.
- **1 GB = 1,000,000,000 bytes**, but **1 GiB = 1,073,741,824 bytes**.

::: theorem The gap between decimal and binary units grows {#thm-gap}
A binary unit is bigger than the decimal unit with the same prefix by a factor of $1.024^n$, where $n$ is 1 for kilo/kibi, 2 for mega/mebi, 3 for giga/gibi and 4 for tera/tebi. So a KiB is 2.4% bigger than a KB, a MiB about 4.9% bigger than a MB, a GiB about 7.4% bigger than a GB, and a TiB about 10% bigger than a TB.
:::

::: proof
The $n$th binary unit is $1024^n$ bytes and the $n$th decimal unit is $1000^n$ bytes. Their ratio is
$$
\frac{1024^n}{1000^n} = \left(\frac{1024}{1000}\right)^n = 1.024^n.
$$
Each step multiplies the ratio by another 1.024, so the gap grows: $1.024^1 = 1.024$, $1.024^2 \approx 1.049$, $1.024^3 \approx 1.074$, $1.024^4 \approx 1.100$.
:::

We can check the percentages with Python:

```python
for n in range(1, 6):
    decimal = 1000 ** n
    binary = 1024 ** n
    extra = (binary - decimal) / decimal * 100
    print(n, decimal, binary, round(extra, 1), "%")
```

Output:

```text
1 1000 1024 2.4 %
2 1000000 1048576 4.9 %
3 1000000000 1073741824 7.4 %
4 1000000000000 1099511627776 10.0 %
5 1000000000000000 1125899906842624 12.6 %
```

::: widget plot
f: 100*(1.024^x - 1)
x: 0, 5
y: 0, 14
points: 1,2.4; 2,4.9; 3,7.4; 4,10.0; 5,12.6
labels: \text{how much bigger the binary unit is (\%)}
caption: How much bigger each binary unit is than the decimal unit with the same prefix: 1 = kibi/kilo, 2 = mebi/mega, 3 = gibi/giga, 4 = tebi/tera, 5 = pebi/peta. Only the marked whole-number points are real units; the curve joins them to show the trend. Notice that the gap is small for kilobytes but reaches 10% for terabytes — that is Mei's missing 69 GB.
:::

### Who uses which?

Both systems are in use, and you need to know which one you are looking at:

- **Storage makers** (hard drives, SSDs, memory cards and USB sticks) use **decimal** units: a "1 TB" drive holds $10^{12}$ bytes.
- **Network speeds** are given in decimal units of **bits** per second: 100 Mbps means 100,000,000 bits per second.
- **Memory (RAM)** comes in powers of two, so "16 GB of RAM" really means 16 GiB.
- **Operating systems** differ. Windows (as of 2026) measures file and drive sizes in binary units but labels them "KB", "MB" and "GB"; macOS and many Linux tools use decimal units.
- **School syllabuses** differ too: some exam boards use 1 KB = 1000 bytes, some use 1024, and some accept either. Use the convention your course uses, and *always say which one you are using* — writing KB or KiB correctly does that for you. In this course, KB always means 1000 bytes and KiB always means 1024.

::: example Mei's missing gigabytes {#ex-mei}
Mei's drive holds $10^{12}$ bytes. Her computer divides by $1024^3$ but writes "GB". What number does it show, and how big is the drive in TiB?
::: solution
```python
size = 1_000_000_000_000     # a "1 TB" drive, in bytes
print(size / 1000 ** 4, "TB")
print(size / 1024 ** 3, "GiB")
print(round(size / 1024 ** 4, 2), "TiB")
```

Output:

```text
1.0 TB
931.3225746154785 GiB
0.91 TiB
```

(Python lets us write `1_000_000_000_000` with underscores to make long numbers readable; they are ignored.) The drive is exactly 1 TB, which is about 931.3 GiB — so the computer shows "931 GB" when it means 931 GiB. Nothing is missing: the same number of bytes is being measured in a bigger unit. In tebibytes the drive is about 0.91 TiB, which is the 10% gap of [[#thm-gap]].
:::
:::

::: quiz
Which of these is the largest amount of storage?
- [ ] 1 GB
- [ ] 900 MB
- [x] 1 GiB
- [ ] 1,050,000 KB
::: solution
Change everything to bytes. 1 GB is 1,000,000,000; 900 MB is 900,000,000; 1,050,000 KB is 1,050,000,000; and 1 GiB is $2^{30}$ = 1,073,741,824. So 1 GiB is the largest, and the order from smallest is 900 MB, 1 GB, 1,050,000 KB, 1 GiB.
:::
:::

## Converting between units {#sec-converting}

Converting between units is like converting between metres and kilometres: moving to a **smaller** unit gives a **bigger** number, so you multiply; moving to a **bigger** unit gives a **smaller** number, so you divide.

::: algorithm Converting a storage size {#alg-convert}
```text
choose the system: decimal (step 1000) or binary (step 1024)
the ladder is:  bit  ×8→  byte  →  K  →  M  →  G  →  T
to go DOWN the ladder (to a smaller unit): multiply by the step, once per rung
to go UP the ladder (to a bigger unit):    divide by the step, once per rung
(between bits and bytes the step is always 8)
```
:::

::: example Some conversions {#ex-convert}
(a) How many KB are 3 MB? (b) How many bits are 2 KB? (c) How many KiB are 5 MiB? (d) How many MB are 2,500,000 bytes?
::: solution
(a) MB to KB is one rung down, so multiply by 1000: $3 \times 1000 = 3000$ KB.

(b) KB to bytes is one rung down, then bytes to bits: $2 \times 1000 \times 8 = 16{,}000$ bits.

(c) Binary units, one rung down: $5 \times 1024 = 5120$ KiB.

(d) Bytes to MB is two rungs up, so divide by 1000 twice: $2{,}500{,}000 \div 1000 \div 1000 = 2.5$ MB.
:::
:::

A program can choose the most sensible unit for a size automatically, by dividing by 1000 for as long as the number is at least 1000:

```python
size = 5_400_000          # bytes
units = ["B", "KB", "MB", "GB", "TB"]
i = 0
while size >= 1000 and i < len(units) - 1:
    size = size / 1000
    i = i + 1
print(size, units[i])
```

Output:

```text
5.4 MB
```

The variable `i` keeps track of which unit we have reached. The second half of the condition, `i < len(units) - 1`, stops the loop at TB, so that a huge number does not run off the end of the list.

::: warning Mixing up b and B, and KB and KiB
Two slips cause most wrong answers in this topic. The first is confusing **bits and bytes**: internet speeds are in megabits per second (Mbps, small b), but file sizes are in megabytes (MB, capital B), and one byte is 8 bits. Forgetting the factor of 8 makes a download look eight times faster than it really is. The second is mixing **1000 and 1024** in the same calculation, for example multiplying by 1024 to get from MB to KB. Decide which system the question uses before you start, and stick to it. If a question does not say, state your choice ("taking 1 KB = 1000 bytes").
:::

## Estimating storage and download times {#sec-estimating}

Often we do not need an exact answer, but a good estimate: *will my photos fit on this memory card? How long will this game take to download?* The method is always the same: estimate the size of one item, multiply by the number of items, add up, and convert to a convenient unit.

::: example Will it fit? {#ex-fit}
Ali wants to copy 2000 photos (about 3 MB each), 500 songs (about 4 MB each) and 10 films (about 1.5 GB each) onto a 32 GB memory stick. Will they fit?
::: solution
Put everything into the same unit, MB, using 1.5 GB = 1500 MB.

```python
photos = 2000 * 3          # MB
songs = 500 * 4            # MB
videos = 10 * 1500         # MB
total = photos + songs + videos
print(total, "MB")
print(total / 1000, "GB")
```

Output:

```text
23000 MB
23.0 GB
```

About 23 GB, so they fit on a 32 GB stick with about 9 GB to spare. Notice that the films take up 15 of the 23 GB: when estimating, the largest items matter most, and getting the number of small text files exactly right makes almost no difference. (A real stick also keeps a little space for its own file system, so the usable space is slightly less than 32 GB.)
:::
:::

::: example A library of books {#ex-books}
A novel has about 100,000 words. Estimate how much storage it needs as plain text, and how many such novels would fit in 1 GB.
::: solution
In plain English text each character — letter, space or punctuation mark — takes one byte ([[data-representation/characters-and-unicode]]). English words average about 5 letters, plus a space or punctuation mark after each, so call it 6 characters per word:

$$
100{,}000 \text{ words} \times 6 \text{ bytes per word} = 600{,}000 \text{ bytes} = 600 \text{ KB}.
$$

1 GB is 1,000,000 KB, so it holds about $1{,}000{,}000 \div 600 \approx 1700$ novels. The answer is only an estimate — a different average word length would change it a little — but it shows something surprising: text is tiny. A single phone video can take more space than a whole shelf of books. Pictures and sound need far more bytes than text, as the chapters on [[data-representation/images|images]] and [[data-representation/sound|sound]] will show.
:::
:::

For downloads we need the speed of the connection, which is measured in **bits per second**. To find the time, change the file size to bits and divide by the speed.

$$
\text{time in seconds} = \frac{\text{file size in bits}}{\text{speed in bits per second}}
$$ {#eq-time}

::: example How long will it take? {#ex-download}
How long does a 200 MB file take to download over a 50 Mbps connection?
::: solution
200 MB is $200 \times 8 = 1600$ megabits. At 50 megabits per second, [[#eq-time]] gives $1600 \div 50 = 32$ seconds.

```python
file_mb = 200              # file size in megabytes
speed_mbps = 50            # connection speed in megabits per second
seconds = file_mb * 8 / speed_mbps
print(seconds, "seconds")
```

Output:

```text
32.0 seconds
```

Forgetting the `* 8` gives 4 seconds — eight times too fast. In real life the download will take a little longer still, because some of the connection's capacity carries addresses and checks rather than the file itself ([[how-the-internet-works]]).
:::
:::

::: quiz
A game is 1.5 GB. Roughly how long does it take to download at 100 Mbps?
- [ ] 15 seconds
- [ ] 1.5 minutes
- [x] 2 minutes
- [ ] 15 minutes
::: solution
1.5 GB is 1500 MB, which is $1500 \times 8 = 12{,}000$ megabits. At 100 megabits per second that takes $12{,}000 \div 100 = 120$ seconds, which is 2 minutes. The answer 15 seconds comes from forgetting to multiply by 8.
:::
:::

::: history
The word **bit**, short for *binary digit*, appeared in print in Claude Shannon's 1948 paper "A Mathematical Theory of Communication", which showed how to measure information; Shannon credited the word to his colleague John Tukey. The word **byte** was coined at IBM in the 1950s for a group of bits handled together, and the 8-bit byte became standard after the IBM System/360 of 1964. For decades "kilobyte" was used loosely for both 1000 and 1024 bytes, until in 1998 the International Electrotechnical Commission introduced the binary prefixes kibi, mebi, gibi and tebi, so that kilo, mega, giga and tera could keep their ordinary meanings.
:::

## Where this leads

The size calculations of this chapter come back in [[data-representation/images]] and [[data-representation/sound]], where you will work out the size of a picture from its width, height and colour depth, and of a recording from its sample rate, bit depth and length. [[data-representation/compression]] then shows how those files are made smaller. The difference between memory and storage, and why memory is measured in powers of two, is explained in [[computer-hardware]].

::: summary
- A **bit** (b) is one binary digit; a **nibble** is 4 bits; a **byte** (B) is 8 bits. Multiply bytes by 8 to get bits.
- **Decimal units** go up in thousands: 1 KB = 1000 B, 1 MB = 1000 KB, 1 GB = 1000 MB, 1 TB = 1000 GB.
- **Binary units** go up in 1024s: 1 KiB = 1024 B, 1 MiB = 1024 KiB, 1 GiB = 1024 MiB, 1 TiB = 1024 GiB.
- The gap grows with size: a TiB is about 10% bigger than a TB, which is why a "1 TB" drive shows as about 931 "GB" (really GiB).
- Convert by multiplying when going to a smaller unit and dividing when going to a bigger one; never mix 1000 and 1024 in one calculation, and say which you are using.
- Download time = size in **bits** ÷ speed in bits per second.
:::

## Exercises

::: exercise Bytes to bits {level=1 check="40"}
How many bits are there in 5 bytes? (Enter the number.)
::: solution
$5 \times 8 = 40$ bits.
:::
:::

::: exercise Megabytes to kilobytes {level=1 check="3500"}
How many kilobytes are 3.5 MB? Use 1 MB = 1000 KB. (Enter the number.)
::: solution
One rung down the ladder, so multiply by 1000: $3.5 \times 1000 = 3500$ KB.
:::
:::

::: exercise Kibibytes {level=1 check="2048"}
How many bytes are 2 KiB? (Enter the number.)
::: solution
$2 \times 1024 = 2048$ bytes.
:::
:::

::: exercise A music collection {level=2 check="8000"}
About how many 4 MB songs fit on a 32 GB phone, ignoring the space taken by everything else? Use decimal units. (Enter the number of songs.)
::: solution
32 GB = 32,000 MB, and $32{,}000 \div 4 = 8000$ songs.
:::
:::

::: exercise Find the bug {level=2}
This program should work out how long a 200 MB file takes to download at 50 Mbps. It prints `4.0 seconds`. What is wrong, and what should it print?

```python
file_mb = 200
speed_mbps = 50
seconds = file_mb / speed_mbps
print(seconds, "seconds")
```
::: solution
The file size is in mega**bytes** but the speed is in mega**bits** per second, and the program divides one by the other without converting. 200 MB is $200 \times 8 = 1600$ megabits, so the line should be `seconds = file_mb * 8 / speed_mbps`, which prints `32.0 seconds`. The bug makes the download look 8 times faster than it is.
:::
:::

::: exercise The 1 TB drive {level=2 check="931"}
How many GiB does a drive of exactly 1 TB hold? Give your answer to the nearest whole number. (Enter the number.)
::: solution
$10^{12} \div 2^{30} = 10^{12} \div 1{,}073{,}741{,}824 \approx 931.32$, so 931 GiB to the nearest whole number.
:::
:::

::: exercise A difference of a megabyte {level=3 check="48576"}
How many bytes bigger is 1 MiB than 1 MB? (Enter the number.)
::: solution
$1 \text{ MiB} - 1 \text{ MB} = 1{,}048{,}576 - 1{,}000{,}000 = 48{,}576$ bytes. That is about 4.9% of a megabyte, as in [[#thm-gap]].
:::
:::

::: exercise Binary units in a program {level=3}
Change the unit-choosing program from this chapter so that it uses binary units (B, KiB, MiB, GiB, TiB) and rounds the answer to 2 decimal places. Show its output for 800, 2048, 3,500,000 and 1,000,000,000,000 bytes.
::: solution
```python
size = 3_500_000          # bytes
units = ["B", "KiB", "MiB", "GiB", "TiB"]
i = 0
while size >= 1024 and i < len(units) - 1:
    size = size / 1024
    i = i + 1
print(round(size, 2), units[i])
```

Output for 3,500,000:

```text
3.34 MiB
```

With the first line changed to the other sizes the program prints `800 B`, `2.0 KiB` and `931.32 GiB`. Two things had to change: the list of unit names and both uses of 1000, in the condition *and* in the division — changing only one of them would mix the two systems. Notice that 1,000,000,000,000 bytes stops at GiB, because 931.32 is less than 1024.
:::
:::
