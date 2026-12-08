Imagine you are on the phone to a friend, and you want them to draw the arrow picture from [[binary-and-data/pixel-pictures]] on their squared paper. You could read out every pixel: "white, white, white, black, black, white, white, white, white, white, black, black, black, black, white, white…" Your friend would be asleep before you got to the end. Sixty-four colours is a lot to listen to.

So you try something smarter: "First row: three white, two black, three white. Second row: two white, four black, two white." Much quicker! You have said exactly the same picture with far fewer words. That is the idea behind **compression**, which is what computers do to make files smaller so that they take less space and travel faster over the internet. In this chapter we squash pictures and text, and find out when squashing loses something on the way.

## Why squash? {#sec-why}

In the last few chapters we saw that data can get big fast. A colour photo needs 3 bytes for every pixel, and a phone camera has millions of pixels. A song is tens of thousands of samples every second. Storage costs money, and sending big files takes time. So computers look for ways to store the same thing in fewer bits.

::: definition Compression {#def-compression}
**Compression** means storing data in **fewer bits** than before. A compressed file must be **decompressed** (turned back into the normal form) before it can be used.
:::

Compression works because most data has **patterns**: long stretches of the same colour, words that come up again and again, sounds that we can't hear anyway. A clever method finds the pattern and describes it in a short way, just as you did on the phone.

## Counting runs {#sec-rle}

Look at one row of a black-and-white picture, 16 pixels long:

```text
0000001111000000
```

It starts with six white pixels (0), then four black (1), then six white. A stretch of the same colour is called a **run**. Instead of writing every pixel, we write the length of each run and its colour: **6W 4B 6W**. Sixteen pixels have become just six characters.

::: algorithm Run-length encoding {#alg-rle}
To **encode** a row:

1. Start at the left. Look at the colour of the first pixel.
2. Count how many pixels in a row have that same colour. This is a **run**.
3. Write down the count and the colour (for example 6W for six white pixels).
4. Move on to the first pixel of the next colour and repeat from step 2, until the end of the row.

To **decode**, read each count and colour and write that many pixels of that colour.
:::

This method is called **run-length encoding**, or **RLE** for short. It is one of the simplest ways to compress data, and fax machines and some early picture files used it.

::: example Encoding the arrow {#ex-arrow}
Here is the arrow from the pixel pictures chapter. Write every row with run-length encoding. How many characters do the runs use altogether, compared with 64 pixels?

```text
00011000
00111100
01111110
11111111
00011000
00011000
00011000
00011000
```

::: solution
| row | runs | characters |
|---|---|---|
| 00011000 | 3W 2B 3W | 6 |
| 00111100 | 2W 4B 2W | 6 |
| 01111110 | 1W 6B 1W | 6 |
| 11111111 | 8B | 2 |
| 00011000 | 3W 2B 3W | 6 |
| 00011000 | 3W 2B 3W | 6 |
| 00011000 | 3W 2B 3W | 6 |
| 00011000 | 3W 2B 3W | 6 |

Adding up the last column: 6 + 6 + 6 + 2 + 6 + 6 + 6 + 6 = **44 characters**, instead of 64 pixels. The full row of black is the biggest saving: 8 pixels become just 2 characters.
:::
:::

::: example Decoding runs {#ex-decode}
A row is stored as **2W 4B 2W**. Write out the pixels.

::: solution
Two white, then four black, then two white:

```text
00111100
□ □ ■ ■ ■ ■ □ □
```

That is 8 pixels altogether (2 + 4 + 2), and we get back **exactly** the row that was encoded, with nothing missing.
:::
:::

The figure shows a picture with its runs written beside each row. It writes a run as "6×0" (six of colour 0) instead of 6W, but it means the same.

::: widget pixels
image: 0000000000000000; 0000001111000000; 0000111111110000; 0001111111111000; 0001111111111000; 0000111111110000; 0000001111000000; 0000000000000000
view: runs
caption: A blob on a white background, 16 pixels wide. Every row has at most three runs, so RLE squashes it well. Click pixels to sprinkle black dots across the white areas. What happens to the runs in those rows? Does RLE still save space?
:::

::: quiz
What are the runs in the row **0000011100**?
- [ ] 5W 3B 1W
- [x] 5W 3B 2W
- [ ] 4W 3B 2W
- [ ] 5B 3W 2B
::: solution
Count carefully: five 0s, three 1s, two 0s. So it is **5W 3B 2W**. Check: 5 + 3 + 2 = 10, the length of the row.
:::
:::

::: warning Squashing can make things bigger
RLE only helps when there are **long** runs. Look at this chequered row:

```text
01010101
```

Every run has length 1, so the runs are 1W 1B 1W 1B 1W 1B 1W 1B: **16** characters for **8** pixels. The "squashed" version is twice as big as the original! No method of compression makes every file smaller. Each one is good at finding some kinds of pattern, and if a file doesn't have that pattern, it doesn't shrink, or it even grows. Pictures with big areas of one colour, like cartoons, icons and diagrams, suit RLE. Photos, where almost every pixel is a slightly different colour from its neighbour, do not.
:::

::: widget pixels
image: 01010101; 10101010; 01010101; 10101010; 00000000; 00000000; 11111111; 11111111
view: runs
caption: The top four rows are chequered, so every run has length 1 and each row needs eight runs. The bottom four rows are a single run each. Which half of the picture does RLE squash well? Try turning the chequered rows into stripes by clicking pixels, and watch the number of runs fall.
:::

## Squashing words {#sec-text}

Text has patterns too. Words and phrases come up again and again: think of the chorus of a song, or "the" in this sentence. A computer can store a repeated piece of text **once**, give it a short name, and use the name every time the piece appears.

::: example A repeating rhyme {#ex-rhyme}
Squash this rhyme by giving its repeated part a short name:

```text
the cat sat on the mat and the cat sat on the hat
```

::: solution
The rhyme has 49 characters (counting the spaces). The part **the cat sat on the** appears twice. Let's call it #, and write down what # means:

```text
#=the cat sat on the
# mat and # hat
```

The first line, the **key**, has 20 characters. The squashed rhyme has 15. Together that is 35 characters instead of 49, so we have saved 14. And the person decoding it can get back every single character: wherever they see #, they write "the cat sat on the".

The more often a piece repeats, the more we save, because the key only has to be written **once**. A long song with the same chorus ten times would shrink a lot.
:::
:::

Real compression programs, like the ones that make **zip** files, use the same trick in a more careful way: they look back through the text for pieces they have already seen, and replace a repeat with a short note that says "go back this far and copy this many letters".

## Lossless and lossy {#sec-lossy}

Everything we have done so far gives back **exactly** the original: every pixel, every letter. That is not the only kind of compression.

::: definition Lossless and lossy compression {#def-lossless}
**Lossless** compression gives back **exactly** the original data when it is decompressed. **Lossy** compression throws some detail away for ever to make the file much smaller, so what comes back is **close to** the original, but not quite the same.
:::

Why would anyone want to lose data? Because our eyes and ears don't notice everything. In a photo of the sky, there might be a thousand slightly different blues that look the same to us. A lossy method can store them all as one blue. In a song, a quiet sound straight after a loud one is hard to hear at all, so a lossy method can leave it out. The file becomes **much** smaller, often ten times smaller, and most people can't tell the difference.

Photos are usually stored as **JPEG** files and music as **MP3** or similar files: both use lossy compression. Text, programs and many diagrams are stored with lossless compression.

::: example A lossy squash of a picture {#ex-lossy}
Here is a tiny 4 by 4 picture (1 is black). To squash it, we cut it into four 2 by 2 blocks and store just **one** pixel for each block: the colour used most in that block. How many bits do we save? What does the picture look like when we turn each stored pixel back into a 2 by 2 block?

```text
1100
1100
0011
0111
```

::: solution
The four blocks are:

- top left (11, 11): all black, so we store **1**;
- top right (00, 00): all white, so **0**;
- bottom left (00, 01): three white and one black, so **0**;
- bottom right (11, 11): all black, so **1**.

We store **10** and **01**: 4 bits instead of 16, a saving of 12 bits.

To turn it back, each stored pixel becomes a 2 by 2 block:

```text
1100
1100
0011
0011
```

Compare with the original. The single black pixel in the bottom row, second from the left, has **gone**. Nothing in the 4 stored bits remembers it, so no program can ever bring it back. That is what "lossy" means. Real lossy methods are far cleverer about what to throw away, but they all lose something.
:::
:::

::: theorem Lossy compression cannot be undone {#thm-lossy}
Once lossy compression has thrown detail away, the original **cannot** be got back exactly. Lossless compression can always be undone.
:::

::: proof
In the lossy example, two different pictures (our original, and the same picture without the lonely black pixel) both squash to the same 4 bits, 10 and 01. When we decompress those 4 bits, we have to pick one picture, and there is no way to know which one we started with. So we can't always get the original back. Lossless methods are designed so that two different originals never squash to the same thing, and that is why each one can be undone exactly.
:::

::: example Which kind of compression? {#ex-choose}
For each file, should we use lossless or lossy compression? (a) a school report (b) a holiday photo to share with family (c) a computer game's program (d) a song to listen to on the bus

::: solution
(a) **Lossless.** If even one letter changed, a word could change: "not" could become "now". Text must come back exactly.

(b) **Lossy** is fine. A slightly different shade of blue in the sky won't spoil the photo, and the file will be much smaller to send.

(c) **Lossless.** A program is a list of exact instructions. Change a single bit and it might not run at all.

(d) **Lossy** is fine. Sounds that we can hardly hear can be left out, and many more songs fit on the phone.

A good rule: if every bit matters, use lossless; if it is a picture or a sound for people to enjoy, lossy is usually fine.
:::
:::

::: history
Long before computers, **Morse code** (used on the telegraph from the **1840s**) gave the most common letters the shortest signals: **E** is a single dot and **T** a single dash, while rare letters such as Q and Z need four signals each. That makes messages quicker to send, which is a kind of compression. In **1952**, **David Huffman**, a student at MIT, found the best possible way to give common symbols short codes and rare symbols long ones, using bits instead of dots and dashes. His idea, **Huffman coding**, is still part of the zip files, JPEG photos and MP3 songs we use today.
:::

## Try it yourself

**Phone picture.** Draw an 8 by 8 picture on squared paper. Read it to a friend or grown-up using runs ("three white, two black, three white…") while they draw it on their own paper without looking at yours. Then compare. Was anything wrong? Now try with a chequered picture: how long does it take?

**Squash a song.** Choose a song or rhyme with a chorus that repeats. Write it out, then squash it by giving the chorus a short name. Count the letters before and after. How many did you save?

**Spot the loss.** With a grown-up, find a photo that has been sent many times through chat apps, or saved as a very small file. Zoom in. Can you see blocky squares or smudges, especially around edges and writing? That is lossy compression showing.

## Where this leads

Compression is everywhere: in photos, music, video calls, web pages and game downloads. When you are older, [[data-representation/compression]] writes a run-length encoder in Python, looks at how giving common letters short codes saves space, and explains more about how lossy compression decides what to throw away. Sending data over a network is the subject of [[how-the-internet-works]], where smaller files really pay off.

::: summary
- **Compression** stores data in fewer bits. It works by finding **patterns** and describing them in a short way.
- **Run-length encoding** (RLE) writes each run of the same colour as a count and a colour: 0000001111000000 becomes 6W 4B 6W.
- RLE is good for pictures with big areas of one colour, but it makes chequered or very busy data **bigger**.
- Text can be squashed by storing a repeated piece once with a short name and using the name for every repeat.
- **Lossless** compression gives back exactly the original; we need it for text and programs.
- **Lossy** compression throws away detail we probably won't notice, making files much smaller. It cannot be undone. Photos (JPEG) and music (MP3) use it.
:::

## Exercises

::: exercise Count the runs {level=1}
Write this row with run-length encoding: **0001111000**.

::: solution
Three white, four black, three white: **3W 4B 3W**. Check: 3 + 4 + 3 = 10 pixels.
:::
:::

::: exercise Draw the runs {level=1}
A row is stored as **2W 3B 1W**. Write out the pixels as 0s and 1s.

::: solution
**001110**: two 0s, three 1s, one 0.
:::
:::

::: exercise Lossless or lossy? {level=1}
Finish each sentence with "lossless" or "lossy".

1. Compression that gives back exactly the original is …
2. Compression that throws away some detail for ever is …
3. RLE is …

::: solution
1. **lossless**
2. **lossy**
3. **lossless**: decoding the runs gives back every pixel exactly.
:::
:::

::: exercise Half black {level=2 check="4"}
A row of 16 pixels has eight white pixels followed by eight black pixels. How many characters does its run-length encoding use? (Enter the number.)

::: solution
The runs are **8W 8B**, which is **4** characters, instead of 16 pixels.
:::
:::

::: exercise Squash the tree {level=2}
Write each row of this 5 by 5 tree with run-length encoding.

```text
00100
01110
11111
00100
00100
```

::: solution
| row | runs |
|---|---|
| 00100 | 2W 1B 2W |
| 01110 | 1W 3B 1W |
| 11111 | 5B |
| 00100 | 2W 1B 2W |
| 00100 | 2W 1B 2W |

Notice that the picture is so small that RLE hardly saves anything: most rows go from 5 pixels to 6 characters. RLE pays off on bigger pictures with long runs.
:::
:::

::: exercise Choose the squash {level=2}
Should each of these be compressed with a lossless or a lossy method? (a) a list of everyone's phone numbers (b) a video of a football match (c) a maths homework sheet saved as text

::: solution
(a) **Lossless**: a single wrong digit gives the wrong phone number.
(b) **Lossy** is fine: tiny changes in the colours or sound will not be noticed, and videos are huge, so the saving is very big. (Almost all video is stored with lossy compression.)
(c) **Lossless**: text must come back exactly, and a changed digit in maths changes the answer.
:::
:::

::: exercise The chequered row {level=3 check="16"}
How many characters does the run-length encoding of **01010101** use? Is it smaller or bigger than the row itself? (Enter the number of characters.)

::: solution
Every run has length 1: **1W 1B 1W 1B 1W 1B 1W 1B**. That is 8 runs of 2 characters each, **16** characters, for a row of only 8 pixels. RLE has made it **twice as big**. For data like this, it is better not to compress at all.
:::
:::

::: exercise Thirty white pixels {level=3}
A row of a wide picture is 30 white pixels. Write its run-length encoding. How many characters does it use? What does this tell you about the kind of picture where RLE works best?

::: solution
The whole row is one run: **30W**, which is just **3** characters for 30 pixels. RLE works best for pictures with **long runs** of the same colour, such as a big white background, a sky in a cartoon or a page of a scanned book that is mostly white paper. The longer the runs, the bigger the saving.
:::
:::

::: exercise Make your own key {level=3 check="7"}
Squash this line by giving the word **scream** the short name #. Count how many characters you save. Remember to count the key `#=scream` too, and to count every space and comma. (Enter the number of characters saved.)

```text
I scream, you scream, we all scream for ice cream
```

Can you think of a line of words that would squash even better? What would make it squash better?

::: solution
The line has 49 characters. Squashed, it is

```text
I #, you #, we all # for ice cream
```

which has 34 characters. The key `#=scream` has 8. Together that is 34 + 8 = 42 characters, so we save 49 − 42 = **7**. (The word "cream" at the end is not "scream", so it stays as it is.)

A line squashes better if the repeated part is **longer** and appears **more times**: each repeat saves the length of the piece minus one, but the key costs the length of the piece plus two. "Scream" is only 6 letters and appears 3 times, so the saving is small. A whole chorus repeated ten times would squash a lot. And a key whose name and meaning take more space than the repeats save is not worth using at all.
:::
:::
