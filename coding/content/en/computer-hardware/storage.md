A family has twenty years of photos: about 30 000 of them, plus home videos, school projects and music. Where should they keep it all? On the laptop's own drive? On a USB stick in a drawer? On an external hard disk? "In the cloud"? Each answer has a cost, and each can go wrong in a different way: the laptop can be dropped, the stick can be lost, the disk can fail, the cloud account can be forgotten. To choose well, we need to know how each kind of storage works.

In [[computer-hardware/memory]] we saw that RAM is fast but forgets everything when the power goes off. A computer therefore also needs somewhere to keep files and programs for the long term. This chapter looks at the three technologies used for that — magnetic, solid-state and optical — and at how they compare in capacity, speed, cost, portability and durability. We will calculate how much fits and how long copying takes, practise choosing the right storage for a job, and finish by asking what the cloud really is.

## Why computers need storage {#sec-why}

::: definition Secondary storage {#def-secondary}
**Secondary storage** is non-volatile storage that keeps programs and files when the power is off. The CPU cannot run programs or use data directly from secondary storage: they must first be copied into main memory (RAM). Main memory is sometimes called **primary storage** for this reason.
:::

You met the everyday side of this in [[computers-around-us/saving-and-opening]]: saving copies your work from RAM to storage, and opening copies it back. Storage holds the operating system, every app you have installed, and all your files. It needs to be much bigger than RAM, cheaper per byte and, above all, reliable: losing a file in storage can mean losing it for ever.

To compare kinds of storage, we ask the same questions each time.

::: definition Characteristics of storage {#def-characteristics}
- **Capacity**: how much it can hold, in gigabytes (GB) or terabytes (TB; 1 TB = 1000 GB).
- **Speed**: how quickly data can be read and written, often given in megabytes per second (MB/s).
- **Cost**: usually compared as the price per gigabyte.
- **Portability**: how easily it can be carried about — its size, weight and whether it needs its own power.
- **Durability**: how well it survives knocks, drops, heat, magnets and water.
- **Reliability**: how long it keeps working and keeps data correct, including how many times it can be rewritten.
:::

Size calculations come up all the time. If a file has a fixed size, the number of files that fit is the capacity divided by the size of one file, rounded **down** — half a photo is no use.

::: example Photos on a memory card {#ex-photos}
A camera saves photos of about 4 MB each. How many fit on a 64 GB memory card? (Use 1 GB = 1000 MB, as card makers do.)
::: solution
First put both sizes in the same unit: $64 \text{ GB} = 64 \times 1000 = 64\,000$ MB.

```python
card = 64 * 1000           # 64 GB in MB (1 GB = 1000 MB)
photo = 4                  # MB per photo
print("Photos that fit:", card // photo)
```

Output:

```text
Photos that fit: 16000
```

`//` is whole-number division, which rounds down: exactly what we want for "how many whole photos". In practice a little less fits, because the card's file system uses some space to keep track of the files, and photos vary in size.
:::
:::

::: warning Mixing units
The commonest mistake in storage calculations is dividing gigabytes by megabytes. `64 // 4` gives 16, which would mean only sixteen 4 MB photos on a 64 GB card — clearly wrong. Always convert both numbers to the same unit before dividing. Watch out also for the two meanings of "gigabyte": drive makers use 1 GB = 1000 MB, while some operating systems count 1024 (see [[data-representation/units-of-storage]]); this is why a new "1 TB" drive appears as about 931 GB on some computers.
:::

## Magnetic storage {#sec-magnetic}

::: definition Magnetic storage {#def-magnetic}
**Magnetic storage** records bits as tiny regions of a magnetic surface magnetised in one of two directions. A **hard disk drive** (HDD) has one or more rigid circular **platters** coated in magnetic material, spinning at high speed, and a **read/write head** on a moving arm for each surface. **Magnetic tape** stores bits along a long ribbon wound on a reel.
:::

Inside a hard disk, the platters spin thousands of times a minute — 5400 or 7200 revolutions per minute (rpm) are common. Each surface is divided into rings called **tracks**, and each track into **sectors**. To read a file, the arm swings the head over the right track (this is the **seek**), and then the drive waits for the right sector to come round under the head. The head floats on a cushion of air a tiny fraction of a millimetre above the surface; it never touches it while the disk is working. A knock while the disk is spinning can make the head hit the surface — a **head crash** — and destroy data.

::: example Waiting for the disk to turn {#ex-rpm}
A hard disk spins at 7200 rpm. How long does one rotation take? On average, the sector we want is half a turn away. How long is the average wait?
::: solution
7200 rotations take 60 seconds, so one rotation takes $60 \div 7200$ seconds.

```python
rpm = 7200                       # rotations per minute
rotation = 60 / rpm              # seconds for one rotation
print("One rotation:", round(rotation * 1000, 2), "ms")
print("Average wait (half a rotation):", round(rotation * 1000 / 2, 2), "ms")
```

Output:

```text
One rotation: 8.33 ms
Average wait (half a rotation): 4.17 ms
```

Multiplying by 1000 turns seconds into milliseconds (ms). Four milliseconds sounds tiny, but remember from [[computer-hardware/the-cpu]] that a CPU tick is under half a *nanosecond*: in 4 ms a CPU could go through millions of ticks. Add the time for the arm to move, and every scattered read from a hard disk costs several milliseconds. That is why hard disks are slow at loading many small files.
:::
:::

Hard disks are cheap for their size, and as of 2026 a single drive can hold many terabytes. That makes them the choice for large amounts of data where speed matters less: backups, home media servers, and the huge storage farms of cloud providers. Their weaknesses all come from the moving parts: they are slower, noisier, use more power, and can be damaged by a drop.

**Magnetic tape** is slower still, because it must be wound to the right place, but it is very cheap per terabyte and lasts for years on a shelf. Large organisations still use it, as of 2026, to keep archive copies of data they hope never to need.

## Solid-state storage {#sec-solid}

::: definition Solid-state storage {#def-solid-state}
**Solid-state storage** stores bits as electric charge trapped in millions of tiny cells of **flash memory** chips. It has **no moving parts**. Examples are **solid-state drives** (SSDs), USB memory sticks, SD memory cards and the storage built into phones and tablets.
:::

Each flash cell can hold its charge for years without power. Because nothing moves, any part of an SSD can be reached in microseconds instead of milliseconds, and the whole drive is light, silent, cool and hard to damage by dropping. That is why almost all phones, tablets and laptops now use solid-state storage, and why replacing an old laptop's hard disk with an SSD can make it start up and open apps several times faster.

Flash memory has two weaknesses. It costs more per gigabyte than a hard disk. And each cell can only be rewritten a limited number of times before it wears out — many thousands of times in typical drives — so the drive's controller spreads writes evenly across all the cells (**wear levelling**). For a normal user a modern SSD will last many years; for a server that rewrites data all day, wear is a real design question. Flash can also slowly lose data if a drive is left unpowered for a very long time, so it is not ideal for long-term archives.

::: example Cost per gigabyte {#ex-cost}
Using these example prices, work out the cost in pence per gigabyte of each drive. Which is cheapest for storing lots of data?

| drive | capacity | price |
|---|---|---|
| hard disk | 2000 GB | £50 |
| SSD | 1000 GB | £60 |
| USB stick | 128 GB | £10 |

::: solution
Pence per GB = price in pence ÷ capacity in GB.

```python
drives = [["hard disk", 2000, 50], ["SSD", 1000, 60], ["USB stick", 128, 10]]
for d in drives:
    name = d[0]
    gb = d[1]
    price = d[2]                 # pounds
    pence = price * 100 / gb
    print(name, round(pence, 1), "pence per GB")
```

Output:

```text
hard disk 2.5 pence per GB
SSD 6.0 pence per GB
USB stick 7.8 pence per GB
```

The hard disk is the cheapest per gigabyte, less than half the price of the SSD. The USB stick costs the least to buy, but the most per gigabyte: small cheap devices are often poor value for storing a lot. Prices change every year, but as of 2026 hard disks are still cheaper per gigabyte than SSDs.
:::
:::

## Optical storage {#sec-optical}

::: definition Optical storage {#def-optical}
**Optical storage** stores bits as a spiral track of microscopic marks on a disc, read by a **laser**. On a pressed disc the marks are **pits** and flat **lands**; the laser light reflects differently from them, and changes between pit and land stand for bits. **CDs** hold about 700 MB, single-layer **DVDs** 4.7 GB, and single-layer **Blu-ray** discs 25 GB.
:::

Each new kind of disc uses a laser of shorter wavelength — Blu-ray is named after its blue-violet laser — which can read smaller marks packed more closely, so more fits on a disc of the same size. Discs come as **read-only** (films, music and games sold in shops are pressed in a factory), **recordable** (R: written once by a disc writer, whose laser changes a dye layer), and **rewritable** (RW: can be erased and rewritten).

Optical discs are cheap to make, light and easy to post, and a pressed disc is not harmed by magnets. But they hold little by modern standards, they are slow, they scratch, and many laptops no longer have a disc drive at all. As of 2026 their main uses are films, games and music sold on disc, and some long-term archives.

::: quiz
A video editor needs to move 200 GB of film from a studio to a home computer every week, in a bag, on a bicycle. Which is the best choice?
- [ ] DVDs
- [ ] an internal hard disk taken out of the studio computer
- [x] a portable SSD
- [ ] magnetic tape
::: solution
200 GB would need over 40 single-layer DVDs. A bare internal hard disk has moving parts and could be damaged by the bumps of a bike ride. Tape needs a special drive at each end. A portable SSD has the capacity, is fast to copy to and from, is small and light, and has no moving parts to damage.
:::
:::

## Comparing and choosing {#sec-choosing}

Here is how the three technologies usually compare. The numbers are rough and dated, but the pattern has lasted for many years.

| | hard disk (magnetic) | SSD (solid-state) | optical disc |
|---|---|---|---|
| typical capacity (as of 2026) | 1–20 TB | 256 GB – 4 TB | 0.7–25 GB per disc |
| typical reading speed | about 100–250 MB/s | about 500–7000 MB/s | a few MB/s to tens of MB/s |
| cost per GB | lowest | medium | low per disc, but small capacity |
| portability | heavy-ish, needs care | small, light | very light, but needs a drive |
| durability | moving parts can break if dropped | no moving parts; survives drops | scratches; unharmed by magnets |
| wears out by | mechanical wear | limited number of rewrites | scratches, ageing of dye layers |

::: widget plot
f: 1000*x/150; 1000*x/550; 1000*x/3500
x: 0, 50
y: 0, 400
labels: \text{hard disk, 150 MB/s}; \text{SATA SSD, 550 MB/s}; \text{fast SSD, 3500 MB/s}
caption: Time in seconds (up the side) to read a file of $x$ gigabytes (along the bottom) at three example speeds. Look at $x = 50$: a 50 GB game folder takes over five minutes from the hard disk but under a quarter of a minute from the fast SSD. Notice that every line is straight: double the file, double the time.
:::

Choosing storage is a matter of weighing these characteristics against what the job needs.

::: algorithm Choosing storage for a task {#alg-choose}
```text
1  work out how much data there is, and how much it will grow
2  decide what matters most for this job:
       speed?  carrying it about?  cost?  surviving knocks?
       keeping it safe for many years?
3  rule out every kind of storage that cannot hold the data,
   or fails the most important need
4  from what is left, choose the cheapest that is good enough,
   and plan a second copy for anything you cannot afford to lose
```
:::

::: example Choosing storage {#ex-choose}
Choose suitable storage for each task and give a reason.

1. The main drive of a school laptop that pupils carry between lessons.
2. A nightly backup of a small office's 6 TB of files, kept on site.
3. Selling a new film in a shop.
4. Carrying a 2 GB presentation to a friend's house.

::: solution
1. **SSD**: it survives being knocked while running, is fast so the laptop starts quickly, and uses less power so the battery lasts longer. A few hundred GB is plenty for school work.
2. **Hard disks**: 6 TB is a lot of data, and hard disks are the cheapest per gigabyte; speed matters less because the backup runs overnight, and the disk stays on a desk, so drops are unlikely. (Many offices also keep a second copy away from the building.)
3. **Optical disc** (Blu-ray): cheap to press in large numbers, light to transport, and the customer can play it in a player without a computer. (Today many films are sold as downloads instead.)
4. A **USB stick**: small, cheap, needs no power of its own, and 2 GB is well within its capacity.
:::
:::

When a drive fills up, files stop fitting. The program below models saving videos onto a 16 GB memory card one by one, skipping any that will not fit.

::: example Filling a memory card {#ex-fill}
What does this program print?

```python
capacity = 16                  # GB on the memory card
used = 0
files = [5, 3, 6, 4, 2]        # sizes of videos in GB
for size in files:
    if used + size <= capacity:
        used = used + size
        print("saved", size, "GB, used", used)
    else:
        print("no room for", size, "GB")
print("Free:", capacity - used, "GB")
```

::: solution
Output:

```text
saved 5 GB, used 5
saved 3 GB, used 8
saved 6 GB, used 14
no room for 4 GB
saved 2 GB, used 16
Free: 0 GB
```

After the first three videos, 14 GB is used. The 4 GB video would make 18 GB, more than 16, so it is skipped. The 2 GB video still fits, filling the card exactly. Notice that the program tests *before* saving: a real operating system does the same, and gives a "not enough space" message rather than saving half a file.
:::
:::

::: widget tracer
code: capacity = 16 | used = 0 | files = [5, 3, 6, 4, 2] | for size in files: |     if used + size <= capacity: |         used = used + size |         print("saved", size) |     else: |         print("no room for", size) | print("free", capacity - used)
vars: size; used
caption: The memory-card program, one step at a time. Watch the condition `used + size <= capacity` on each pass: it is false only once. Then imagine the list were `[4, 5, 3, 6, 2]`: which video would now be skipped?
:::

## The cloud {#sec-cloud}

::: definition Cloud storage {#def-cloud}
**Cloud storage** keeps your files on computers owned by a company, in large buildings called **data centres**, reached over the internet. You can open the files from any device that is signed in to your account.
:::

The cloud is not a new kind of storage technology. Inside the data centre, your files are on hard disks and SSDs, like the ones above — usually with several copies on different drives, and often in different buildings, so that one broken drive loses nothing.

Cloud storage has real advantages: files are available everywhere, they survive your own device being lost or broken, they are easy to share, and you do not have to manage the hardware. It also has disadvantages: you need an internet connection, uploading large amounts can take a long time, there is often a monthly fee above a free amount, and you are trusting a company with your data — to keep it safe, to keep it private, and to stay in business. If you forget your password and lose access to your account, the files may be gone for you even though they still exist.

::: warning One copy is not a backup
A file kept in only one place — one laptop, one USB stick, or one cloud account — can be lost in one accident. A **backup** is a second, separate copy, ideally kept somewhere different (for example, one copy on an external drive at home and one in the cloud), and checked now and then to make sure it can actually be opened. Also note that a folder that **syncs** with the cloud copies your deletions and mistakes as well: delete a file on the laptop and it disappears from the cloud too, unless the service keeps old versions.
:::

::: example Uploading a backup {#ex-upload}
The family from the start of the chapter has 150 GB of photos. Their internet connection can upload at about 5 MB per second. Roughly how long will the first cloud backup take?
::: solution
$150 \text{ GB} = 150\,000$ MB, and $150\,000 \div 5 = 30\,000$ seconds. Dividing by 3600 seconds in an hour gives about $8.3$ hours. The first backup is best left running overnight; after that, only new photos need uploading. (Internet speeds are often advertised in megabits per second, Mb/s, rather than megabytes; there are 8 bits in a byte, so 40 Mb/s is 5 MB/s.)
:::
:::

::: quiz
Which of these are true of cloud storage? Choose all that apply.
- [x] The files are kept on hard disks and SSDs in a company's data centres.
- [x] You need an internet connection to reach the files.
- [ ] Files in the cloud can never be lost.
- [ ] Cloud storage is a new kind of storage technology, different from magnetic and solid-state.
::: solution
The cloud is other people's computers, with ordinary drives inside, reached over the internet. Providers keep several copies, so a broken drive rarely loses anything, but files can still be lost: a deletion that syncs from your laptop, a forgotten password, or an account that is closed. That is why a cloud copy should be one backup among others, not the only copy.
:::
:::

::: history
The first hard disk was IBM's 350 disk storage unit, sold with the RAMAC computer from 1956. It held about 5 million characters on fifty spinning disks each about 60 cm across, and was about the size of two large fridges. The compact disc was launched for music in 1982, the result of work by Philips and Sony; the DVD followed in the mid-1990s and Blu-ray in 2006. Flash memory was invented at Toshiba in the early 1980s by a team led by Fujio Masuoka, and USB memory sticks became common around the year 2000. Today a memory card smaller than a fingernail can hold a hundred thousand times as much as the RAMAC's disk, or more.
:::

## Where this leads

[[computer-hardware/operating-systems]] shows how the operating system organises storage into files and folders and keeps track of where everything is. [[data-representation/units-of-storage]] goes further into bytes, kilobytes and kibibytes, and [[data-representation/compression]] shows how files are made smaller so that more fit. At stage 4, [[computer-architecture/operating-systems-in-depth]] looks at file systems in more detail.

:::summary
- **Secondary storage** keeps programs and files without power; programs must be copied into RAM before the CPU can run them.
- Compare storage by **capacity, speed, cost per GB, portability, durability** and **reliability**.
- **Magnetic** hard disks are cheap per GB and very large, but have moving parts: slower, and can be damaged by knocks. Tape is used for cheap long-term archives.
- **Solid-state** storage (SSDs, USB sticks, memory cards) uses flash memory: fast, silent, light and tough, but dearer per GB, and each cell can be rewritten only a limited number of times.
- **Optical** discs (CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB) are read by a laser; cheap and light, but small and slow.
- Number of files that fit = capacity ÷ file size, in the **same units**, rounded down.
- The **cloud** is storage on a company's computers in data centres, reached over the internet. Keep at least one **backup**: a separate copy in a different place.
:::

## Exercises

::: exercise Which technology? {level=1}
Say whether each is magnetic, solid-state or optical: (a) a USB memory stick; (b) a Blu-ray disc; (c) the storage inside a phone; (d) a 7200 rpm hard disk; (e) a backup tape.
::: solution
(a) solid-state; (b) optical; (c) solid-state; (d) magnetic; (e) magnetic.
:::
:::

::: exercise Photos on a phone {level=1 check="6400"}
A phone has 32 GB of free storage. Each photo is 5 MB. How many photos fit? (Use 1 GB = 1000 MB. Enter the number.)
::: solution
$32 \times 1000 = 32\,000$ MB, and $32\,000 \div 5 = 6400$ photos.
:::
:::

::: exercise Good reasons {level=1}
Give one reason why almost all phones use solid-state storage rather than a hard disk, and one reason why cloud companies still buy huge numbers of hard disks.
::: solution
Phones: solid-state storage has no moving parts, so it survives drops; it is also small, light, fast and uses little power. Cloud companies: hard disks are cheaper per gigabyte, and in a data centre they sit still in racks, so their weakness with knocks hardly matters; when you store millions of terabytes, a lower price per gigabyte saves a great deal.
:::
:::

::: exercise A slower disk {level=2 check="11.1"}
How many milliseconds does one rotation of a 5400 rpm hard disk take? Give your answer to 1 decimal place. (Enter the number.)
::: solution
$60 \div 5400 = 0.0111\ldots$ seconds, which is $11.1$ ms (to 1 decimal place). The average wait for the right sector, half a rotation, is about $5.6$ ms: a little slower than the 7200 rpm disk of [[#ex-rpm]].
:::
:::

::: exercise CDs on a Blu-ray {level=2 check="35"}
How many full CDs' worth of data (700 MB each) fit on one single-layer Blu-ray disc of 25 GB? (Use 1 GB = 1000 MB. Enter the number of whole CDs.)
::: solution
$25\,000 \div 700 = 35.7\ldots$, so **35** whole CDs. In Python, `25000 // 700` gives `35`.
:::
:::

::: exercise Find the bug {level=2}
This program should say how many 4 MB songs fit on a 64 GB card. It prints `Songs: 16`. What is wrong? Fix it.

```python
capacity = 64        # GB
song = 4             # MB per song
print("Songs:", capacity // song)
```
::: solution
The program divides gigabytes by megabytes: the units do not match (see the warning in [[#sec-why]]). Convert the capacity to MB first:

```python
capacity = 64 * 1000   # MB
song = 4               # MB per song
print("Songs:", capacity // song)
```

Output:

```text
Songs: 16000
```

A useful habit: after any calculation, ask whether the answer is believable. Sixteen songs on a 64 GB card is far too few.
:::
:::

::: exercise Backing up to the cloud {level=3 check="20000"}
A student has 200 GB of files to back up to the cloud, and can upload at 10 MB per second. How many seconds will it take? About how many hours is that? (Enter the number of seconds.)
::: solution
$200 \text{ GB} = 200\,000$ MB, and $200\,000 \div 10 = 20\,000$ seconds. $20\,000 \div 3600 \approx 5.6$ hours. If the connection is shared with the rest of the family, it may well take longer.
:::
:::

::: exercise A backup plan {level=3}
The family from the start of the chapter keeps 150 GB of photos and videos on one laptop. Design a backup plan for them. Say what storage you would use, where each copy would be kept, and what could still go wrong. Use the characteristics from [[#def-characteristics]] in your reasons.
::: solution
A good answer keeps at least two copies besides the laptop, in different places, for example:

- an **external hard disk** (cheap per GB; 1 or 2 TB leaves room to grow) at home, copied to once a week — fast enough for a weekly copy, and the disk stays on a shelf so knocks are unlikely;
- a **cloud** backup that uploads new photos automatically, so there is a copy away from the house in case of fire, flood or theft. The first upload will take hours ([[#ex-upload]]); after that only new files go up.

What could still go wrong: they may forget to plug the external disk in; the disk may fail without anyone noticing (so open a few files from it now and then); the cloud account may be lost if its password is forgotten or the bills stop being paid; and if photos are deleted by mistake and the deletion is copied to both backups, they are gone — so choose a backup that keeps old versions. DVDs or USB sticks would be poor choices: 150 GB needs dozens of DVDs, and sticks are easily lost and dearer per GB.
:::
:::
