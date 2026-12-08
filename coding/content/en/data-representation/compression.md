In the last two chapters we worked out some large numbers. One full-HD image is about 6 MB of pixels. A three-minute song on a CD is about 32 MB of samples. Put those together into a film — 25 full-HD images every second, plus sound — and two hours of video would need over a terabyte. Yet a film streams to a phone over an ordinary connection, and a phone holds thousands of photos and songs. How?

The answer is **compression**: storing the same data, or nearly the same data, in fewer bits. You met the idea in [[binary-and-data/squashing-data]]. In this chapter we look at why compression is needed, at two families of methods — **lossless**, which gives back every bit, and **lossy**, which throws some detail away for good — and at how to choose between them. We will write a run-length encoder in Python, see how giving common symbols short codes saves space, and find out when compression makes a file *bigger*.

## Why compress? {#sec-why}

::: definition Compression {#def-compression}
**Compression** is changing the way data is stored so that it takes fewer bits. **Decompression** turns the compressed data back into a form that can be used. The **compression ratio** is

$$
\text{compression ratio} = \frac{\text{original size}}{\text{compressed size}}.
$$

A ratio of 10 (often written 10:1) means the compressed file is a tenth of the size.
:::

Smaller files have three advantages:

- **Storage:** more photos, songs and videos fit on a phone, a memory card or a server.
- **Transfer time:** a file a tenth of the size downloads or uploads ten times as fast ([[data-representation/units-of-storage#eq-time]]), so web pages load quickly and video can stream without stopping.
- **Cost and energy:** less data sent over mobile networks means smaller bills and less energy used by networks and data centres.

The price is work: the computer must compress the data before storing or sending it and decompress it before using it. Modern devices have fast processors, often with special circuits for video, so this is usually a good trade.

How can data be made smaller at all? Real data is full of **patterns and repetition**: a picture with large areas of the same colour, a text in which some letters and words are far more common than others, a video in which each frame is nearly the same as the one before. Compression finds such patterns and stores them more briefly.

## Lossless compression {#sec-lossless}

::: definition Lossless compression {#def-lossless}
**Lossless** compression makes a file smaller in such a way that decompressing it gives back **exactly** the original data, bit for bit. Nothing is lost.
:::

Lossless compression is essential whenever every bit matters: a program with one changed bit may crash, a document with one changed letter may say something different, and a spreadsheet with one changed digit gives wrong totals. ZIP files, PNG and GIF images, and FLAC music files all use lossless compression.

### Run-length encoding

The simplest lossless method replaces a run of identical values by the value and the length of the run.

::: algorithm Run-length encoding (RLE) {#alg-rle}
```text
start at the first value, with count ← 1
for each value after the first:
    if it is the same as the value before it:
        count ← count + 1
    otherwise:
        output the pair (count, previous value)
        count ← 1
output the pair (count, last value)          (do not forget the last run)
```
To decode, write out each value as many times as its count.
:::

::: example Encoding a row of pixels {#ex-rle}
A row of 16 pixels is white (W) and black (B): `WWWWWBBBWWWWWWWW`. Encode it with RLE, and decode the result to check it.
::: solution
By eye: 5 whites, 3 blacks, 8 whites, so the runs are 5W 3B 8W. In Python:

```python
row = "WWWWWBBBWWWWWWWW"
runs = []
count = 1
for i in range(1, len(row)):
    if row[i] == row[i - 1]:
        count = count + 1
    else:
        runs.append((count, row[i - 1]))
        count = 1
runs.append((count, row[-1]))
print(runs)
```

Output:

```text
[(5, 'W'), (3, 'B'), (8, 'W')]
```

Each pair, such as `(5, 'W')`, is a **tuple**: two values kept together. The loop compares each pixel with the one before it; when the colour changes, the run that has just ended is stored. The line after the loop stores the final run, which never meets a change of colour.

Decoding repeats each colour by its count:

```python
runs = [(5, "W"), (3, "B"), (8, "W")]
row = ""
for count, colour in runs:
    row = row + colour * count
print(row, len(row))
```

Output:

```text
WWWWWBBBWWWWWWWW 16
```

We get back exactly the row we started with, so RLE is lossless. If each pixel took one byte, the row took 16 bytes; the encoded row is 3 pairs of 2 bytes (a count and a colour), 6 bytes, a compression ratio of $16 / 6 \approx 2.7$.
:::
:::

::: widget pixels
image: 000000000000; 000011110000; 000111111000; 001111111100; 000111111000; 000011110000; 000000000000; 222222222222
palette: white; red; blue
view: runs
caption: Each row is written as runs: 4×0 4×1 4×0 means four white, four red, four white. Large areas of one colour give few, long runs, and RLE works well. Now click pixels to make a chequered row (alternating colours): how many runs does it have, and is the RLE version still shorter than the row itself?
:::

RLE works well for images with big flat areas — icons, diagrams, cartoons, scanned pages of text — and was used in early image formats and fax machines. But it only helps when there are long runs.

::: warning Compression can make a file bigger
RLE stores *two* things for every run. If the data has no repetition, every run has length 1, and the "compressed" data is twice the size of the original: `ABABABAB` (8 characters) becomes `1A1B1A1B1A1B1A1B` (16 characters). This is not a fault of RLE alone: **no** lossless method can make every file smaller. If one could, we could compress its output again and again until every file was one bit — but there are only two one-bit files, so they could not decode to all the different originals. Data that has already been compressed, such as a JPEG photo or a ZIP file, has had its patterns removed and usually does not shrink if you compress it again.
:::

### Giving common symbols short codes

ASCII uses 8 bits (or 7) for every character, whether it is the common `e` or the rare `z`. A cleverer code gives **frequent symbols short codes and rare symbols long codes**, just as Morse code gives the common letter E a single dot.

::: example Encoding BANANA {#ex-huffman}
In the word `BANANA`, A appears three times, N twice and B once. Use the codes A = `0`, N = `10`, B = `11`, and compare the size with 8-bit ASCII.
::: solution
```python
codes = {"A": "0", "N": "10", "B": "11"}
word = "BANANA"
bits = ""
for ch in word:
    bits = bits + codes[ch]
print(bits, len(bits), "bits instead of", len(word) * 8)
```

Output:

```text
110100100 9 bits instead of 48
```

`codes` is a dictionary that looks up the code for each letter. The word takes 9 bits instead of 48. The code also has to be stored or agreed in advance, which matters for a short word but hardly at all for a long text.

Why can the bits `110100100` be decoded without spaces between the codes? Because **no code is the start of another**: `0` is not the start of `10` or `11`. Reading from the left, `11` can only be B; then `0` must be A; then `10` is N; and so on, giving back BANANA. Such a code is called a **prefix code**.
:::
:::

In 1952 David Huffman found a method, now called **Huffman coding**, that builds the best possible prefix code for any set of symbol frequencies. It is used inside ZIP files and PNG images, and as the last step of JPEG and MP3. Another family of lossless methods, **dictionary** methods, replaces repeated *words* or longer patterns by short references to an earlier copy ("the same 12 characters as 40 characters ago"). Real tools combine both ideas. Python comes with one of them, `zlib`, which is what ZIP and PNG use:

```python
import zlib
for text in ["ha" * 1000, "The quick brown fox jumps over the lazy dog. "]:
    data = text.encode("utf-8")
    packed = zlib.compress(data)
    print(len(data), "bytes ->", len(packed), "bytes")
    print(zlib.decompress(packed) == data)
```

Output:

```text
2000 bytes -> 24 bytes
True
45 bytes -> 52 bytes
True
```

(The exact compressed sizes can differ slightly between versions of Python.) The very repetitive text shrinks to almost nothing, a ratio of over 80. The short sentence has little repetition, and the extra information that `zlib` stores makes it *bigger*. In both cases `decompress` gives back exactly the original bytes: lossless.

::: quiz
Which of these must be compressed losslessly?
- [x] a Python program
- [ ] a photo for a social media post
- [x] a spreadsheet of exam marks
- [ ] a song for a music streaming app
::: solution
A program or a spreadsheet must come back exactly: a single changed character could stop the program working or change a mark. Photos and songs are normally compressed lossily, because the small changes cannot be noticed and the files become much smaller.
:::
:::

## Lossy compression {#sec-lossy}

::: definition Lossy compression {#def-lossy}
**Lossy** compression makes a file smaller by **permanently removing** some of the data — chosen so that people are unlikely to notice. Decompressing gives back an approximation of the original, not an exact copy.
:::

Lossy compression only makes sense for data that is meant for human eyes and ears, because it relies on the limits of our senses:

- **Photos (JPEG).** Our eyes notice changes in brightness much more than small changes in colour, and notice fine detail less than broad areas. JPEG divides the image into small blocks, stores colour in less detail than brightness, and rounds away fine detail within each block. A photo that would be 36 MB uncompressed is typically saved as about 3 MB ([[data-representation/images]]). Turn the quality setting down far enough and the blocks become visible.
- **Music (MP3, AAC).** Our ears cannot hear sounds above about 20,000 Hz, and a loud sound hides quieter sounds at nearby pitches. These formats leave out the parts of the sound we would not hear anyway, making a song roughly ten times smaller than CD audio ([[data-representation/sound]]).
- **Video (such as H.264).** Each frame is compressed like a photo, and, more importantly, most frames are not stored whole: the file records only what has *changed* since the previous frame — the moving ball, not the still background.

::: example How much must video be squeezed? {#ex-video}
A full-HD video shows 25 frames a second, each 1920 × 1080 pixels with 24-bit colour. A streaming service sends it at 5 Mbps (5,000,000 bits per second). Ignoring the sound, what compression ratio is needed?
::: solution
One frame is $1920 \times 1080 \times 24 = 49{,}766{,}400$ bits ([[data-representation/images#ex-full-hd]]). At 25 frames a second the uncompressed video needs

$$
49{,}766{,}400 \times 25 = 1{,}244{,}160{,}000 \text{ bits per second},
$$

about 1244 Mbps — far more than most home connections can carry. To fit into 5 Mbps the ratio must be about $1{,}244{,}160{,}000 \div 5{,}000{,}000 \approx 249$. No lossless method comes close to that for real video; only lossy compression, which keeps mainly the *changes* between frames, makes streaming possible. A two-hour film uncompressed would be about 1.1 TB.
:::
:::

::: example Choosing a method {#ex-choose}
For each file, choose lossless or lossy compression and give a reason: (a) a school essay; (b) holiday photos to send to a friend; (c) an X-ray image for a hospital; (d) a podcast to stream.
::: solution
(a) **Lossless.** Every letter matters; lossy compression could change the text.

(b) **Lossy.** Small changes are not noticeable, and the files become many times smaller, so they send quickly.

(c) **Lossless.** A doctor needs to see fine detail exactly as it was recorded; a missing detail could affect a diagnosis. Medical images are normally stored without lossy compression.

(d) **Lossy.** Speech is still clear with much of the data removed, and smaller files stream smoothly, even over a slow connection.
:::
:::

::: theorem Lossy compression cannot be undone {#thm-lossy}
Once data has been compressed lossily, the original cannot be recovered from the compressed file.
:::

::: proof
Lossy compression maps many different originals to the same compressed file — for example, two photos that differ only in detail the method throws away. Given the compressed file, there is no way to tell which of those originals it came from, so no decompressor can give back the original in every case. (This is the opposite of the lossless case, where different originals must always give different compressed files.)
:::

This has practical consequences. Editing a JPEG and saving it again compresses it again, losing a little more each time, so photographers keep an original and edit copies. And it explains why a blurry photo cannot be made sharp again by "enhancing" it: the detail is gone. An app can only guess what might have been there.

::: quiz
A photo is 4,500 KB before compression and 300 KB after. What is the compression ratio?
- [ ] 1.5
- [ ] 4.2
- [x] 15
- [ ] 4200
::: solution
$4500 \div 300 = 15$, so the ratio is 15:1. The compressed photo is one fifteenth of the original size.
:::
:::

## Lossless or lossy? {#sec-compare}

| | lossless | lossy |
|---|---|---|
| can the original be recovered exactly? | yes | no |
| typical compression ratio | about 2:1 (varies a lot) | 10:1 or more |
| works on | any data | images, sound and video |
| examples | ZIP, PNG, GIF, FLAC, RLE, Huffman coding | JPEG, MP3, AAC, most video formats |
| use it for | programs, text, spreadsheets, medical images, master copies | photos, music and video to share or stream |

Many systems use both: a video format throws away detail lossily and then packs the remaining numbers losslessly with a Huffman-style code.

::: history
In 1952 David Huffman, then a graduate student at the Massachusetts Institute of Technology, was given a choice by his professor, Robert Fano: sit the final exam, or write a paper finding the most efficient binary code. He nearly gave up before discovering the method that bears his name, which turned out to be better than the one his professor had worked on. Forty years later, in 1992, the Joint Photographic Experts Group's standard for compressing photographs was approved. JPEG made photos small enough to put on web pages and send by email, and it is still one of the most common image formats in the world.
:::

## Where this leads

Compression appears wherever data is stored or sent: [[how-the-internet-works]] relies on it to stream video, and [[networks-advanced]] looks at how networks cope with large amounts of data. Huffman coding is a classic example of a **greedy algorithm** and is built from a tree, a data structure you will meet in [[data-structures]] and [[algorithms-2]].

::: summary
- **Compression** stores data in fewer bits, saving storage and transfer time; **compression ratio** = original size ÷ compressed size.
- **Lossless** compression gives back the original exactly (ZIP, PNG, FLAC). It is essential for programs, text and any data where every bit matters.
- **Run-length encoding** stores each run as (count, value); it works well with long runs but can make data with no runs bigger. No lossless method shrinks every file.
- Giving **frequent symbols short codes** (Huffman coding) and replacing repeats by references (dictionary methods) are the basis of real lossless tools.
- **Lossy** compression permanently removes detail that people hardly notice (JPEG, MP3, video), achieving much higher ratios; it cannot be undone and is only for images, sound and video.
:::

## Exercises

::: exercise Encode a row {level=1}
Encode `AAAABBBCCD` with run-length encoding.
::: solution
`4A 3B 2C 1D`: four A's, three B's, two C's and one D. The pairs take 8 characters instead of 10.
:::
:::

::: exercise Decode a row {level=1 check="9"}
The RLE data `3W 2B 4W` describes a row of pixels. Write out the row. How many pixels long is it? (Enter the number.)
::: solution
`WWWBBWWWW`, which is $3 + 2 + 4 = 9$ pixels.
:::
:::

::: exercise Lossless or lossy? {level=1}
Say whether each should be compressed losslessly or lossily: (a) a computer game's program files; (b) a film on a streaming service; (c) a text message; (d) a song on a music app.
::: solution
(a) Lossless — a changed bit could break the program. (b) Lossy — video is huge, and small changes are not noticed. (c) Lossless — the words must arrive exactly. (d) Lossy — usually; MP3 and AAC are lossy, though some apps also offer lossless versions for listeners who want them.
:::
:::

::: exercise Compression ratio {level=2 check="12"}
An uncompressed photo of 36 MB is saved as a JPEG of 3 MB. What is the compression ratio? (Enter the number.)
::: solution
$36 \div 3 = 12$, a ratio of 12:1.
:::
:::

::: exercise When RLE backfires {level=2 check="16"}
The string `ABABABAB` is encoded with RLE, writing each run as a count digit followed by the letter. How many characters long is the encoded version? (Enter the number.)
::: solution
Every run has length 1, so there are 8 runs, each written as 2 characters (`1A`, `1B`, …): 16 characters, twice the original 8.
:::
:::

::: exercise Find the bug {level=2}
Zoe's RLE encoder prints `[(5, 'W'), (3, 'B')]` for the row `WWWWWBBBWWWWWWWW`. What is wrong, and how can it be fixed?

```python
row = "WWWWWBBBWWWWWWWW"
runs = []
count = 1
for i in range(1, len(row)):
    if row[i] == row[i - 1]:
        count = count + 1
    else:
        runs.append((count, row[i - 1]))
        count = 1
print(runs)
```
::: solution
A run is only stored when the colour *changes*, and the last run (8 whites) never meets a change, so it is never stored. Decoding the output would give a row of only 8 pixels. The fix is to store the final run after the loop:

```python
runs.append((count, row[-1]))
```

Then the program prints `[(5, 'W'), (3, 'B'), (8, 'W')]`. Forgetting the last item is a very common bug in loops that act "when something changes".
:::
:::

::: exercise Decoding a prefix code {level=3}
Using the code A = `0`, N = `10`, B = `11` from [[#ex-huffman]], decode `100110`. Then explain what would go wrong if the codes were A = `1`, N = `10`, B = `11`.
::: solution
Reading from the left: `10` is N (it cannot be A, which is `0`); `0` is A; `11` is B; `0` is A. The word is `NABA`.

With A = `1`, the code for A is the start of the codes for N and B. Then `11` could mean B, or A followed by A; and `1110` could be read as `1`, `1`, `10` (AAN) or as `11`, `10` (BN). The decoder cannot tell where one code ends and the next begins, so the same bits could mean different words. That is why a variable-length code must be a prefix code.
:::
:::

::: exercise Is RLE worth it for the face? {level=3}
The 8 × 8 face of [[data-representation/images#ex-draw]] takes 64 bits as a 1-bit bitmap. (a) Write a program that counts the runs in each row and in the whole image. (b) If each run is stored as a 3-bit count (runs of 1 to 8 pixels, stored as 0 to 7) and a 1-bit colour, how many bits does the RLE version take? Is it worth it?
::: solution
(a)

```python
image = ["00111100", "01000010", "10100101", "10000001",
         "10100101", "10011001", "01000010", "00111100"]
total_runs = 0
for row in image:
    runs = 1
    for i in range(1, len(row)):
        if row[i] != row[i - 1]:
            runs = runs + 1
    print(row, runs)
    total_runs = total_runs + runs
print("runs:", total_runs)
```

Output:

```text
00111100 3
01000010 5
10100101 7
10000001 3
10100101 7
10011001 5
01000010 5
00111100 3
runs: 38
```

Each row starts with one run, and every change of colour starts another.

(b) $38 \times (3 + 1) = 152$ bits, more than twice the 64 bits of the plain bitmap. RLE is not worth it here: the face is small and full of short runs, so the bitmap is already the compact form. RLE pays off for larger images with long stretches of one colour.
:::
:::
