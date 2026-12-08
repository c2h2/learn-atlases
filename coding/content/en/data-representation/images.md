Take a photo on a phone and keep zooming in. At first you see more detail — a face, then an eye, then an eyelash. But eventually the picture stops getting sharper and turns into a grid of small, flat-coloured squares. Those squares are **pixels**, and they are the whole secret of how a computer stores a picture: a photo is nothing but a very long list of numbers, one or more for each square.

In [[binary-and-data/pixel-pictures]] you coloured in pixel pictures with 0s and 1s, and in [[binary-and-data/colour-codes]] you mixed colours from red, green and blue. This chapter puts these ideas together precisely. We will define resolution and colour depth, see how they decide both the quality of an image and the size of its file, read and write RGB colour codes in hexadecimal, look at the extra information — **metadata** — that an image file carries, and calculate how much storage an image needs.

## Bitmaps and pixels {#sec-bitmaps}

::: definition Bitmap, pixel and resolution {#def-bitmap}
A **bitmap image** is a picture made of a rectangular grid of tiny squares called **pixels** (short for *picture elements*). Each pixel has a single colour, stored as a binary number. The **resolution** of a bitmap is the number of pixels it contains, usually given as width × height: an image 1920 pixels wide and 1080 pixels high has a resolution of 1920 × 1080.
:::

The computer stores the colour of every pixel in order, usually row by row from the top-left corner, like reading a page. When the image is displayed, the screen lights up its own pixels in the same colours.

The simplest bitmap has only two colours, black and white. Each pixel is then one bit: 1 for black and 0 for white, say. A small picture can be written out as rows of bits.

::: example Drawing a picture from bits {#ex-draw}
An 8 × 8 black-and-white image is stored as the eight rows below. Draw it, and find how many bits it takes.

```text
00111100
01000010
10100101
10000001
10100101
10011001
01000010
00111100
```
::: solution
A program can draw it for us, printing `#` for each 1 and `.` for each 0:

```python
image = ["00111100",
         "01000010",
         "10100101",
         "10000001",
         "10100101",
         "10011001",
         "01000010",
         "00111100"]
for row in image:
    line = ""
    for bit in row:
        if bit == "1":
            line = line + "#"
        else:
            line = line + "."
    print(line)
print(len(image) * len(image[0]), "bits")
```

Output:

```text
..####..
.#....#.
#.#..#.#
#......#
#.#..#.#
#..##..#
.#....#.
..####..
64 bits
```

It is a face. There are 8 rows of 8 pixels at 1 bit each, so $8 \times 8 \times 1 = 64$ bits, which is 8 bytes. `len(image)` is the number of rows and `len(image[0])` is the length of the first row.
:::
:::

::: widget pixels
image: 00111100; 01000010; 10100101; 10000001; 10100101; 10011001; 01000010; 00111100
view: bits
caption: The same face as in the example, with each row's bits written beside it. Click pixels to change them and watch the bits change. Can you make the face frown? How many bits does the image take, and does that number change when you draw a different picture?
:::

## Resolution and quality {#sec-resolution}

More pixels means smaller squares, so finer detail: a 1920 × 1080 image of a face can show individual hairs, while a 16 × 16 image of the same face is a blocky icon. When a low-resolution image is stretched to fill a large screen, each pixel is drawn as a big block and the picture looks **pixelated**.

Resolution is sometimes given as a single number for cameras: a 12-**megapixel** camera takes photos of about 12 million pixels, such as 4000 × 3000. For screens and printers you may also see **pixels per inch** (ppi or dpi): how many pixels fit along one inch. The same 4000 × 3000 photo printed at 300 pixels per inch is about $4000 \div 300 \approx 13$ inches wide.

## Colour depth {#sec-colour-depth}

With one bit per pixel we can only have two colours. To have more, we use more bits for each pixel.

::: definition Colour depth {#def-colour-depth}
The **colour depth** (or **bit depth**) of an image is the number of bits used to store the colour of each pixel. An image with colour depth $d$ can use $2^d$ different colours.
:::

```python
for depth in [1, 2, 4, 8, 16, 24]:
    print(depth, "bits per pixel:", 2 ** depth, "colours")
```

Output:

```text
1 bits per pixel: 2 colours
2 bits per pixel: 4 colours
4 bits per pixel: 16 colours
8 bits per pixel: 256 colours
16 bits per pixel: 65536 colours
24 bits per pixel: 16777216 colours
```

This is [[data-representation/binary-and-denary#thm-values]] again: $d$ bits give $2^d$ patterns, and each pattern stands for one colour. With 2 bits per pixel we might use `00` for white, `01` for green, `10` for brown and `11` for grey. The list that says which code means which colour is the image's **palette**.

::: widget pixels
image: 00011000; 00111100; 01111110; 11111111; 00022000; 00022000; 33333333; 33333333
palette: white; green; brown; grey
view: bits
caption: A 4-colour image of a tree: each pixel now needs 2 bits, so each row of 8 pixels is 16 bits. Click a pixel to cycle through the four colours. Compare the total size shown below with the 1-bit face above. What would happen to the size if the palette had 5 colours?
:::

Going from 1 bit to 2 bits per pixel doubles the size of the image but gives twice as many colours. Photographs need many more: with 8 bits per pixel (256 colours) a sunset shows visible stripes where the colours should blend smoothly, an effect called **banding**. Most photos and screens use 24 bits per pixel, which gives over 16 million colours — more than the human eye can tell apart.

::: example How many bits per pixel? {#ex-depth}
A designer wants an image that can use 50 different colours. What is the smallest colour depth that will do?
::: solution
We need $2^d \ge 50$. $2^5 = 32$ is too few and $2^6 = 64$ is enough, so the colour depth must be 6 bits. (In practice the designer would probably use 8, because a whole byte per pixel is simpler for the computer to handle.)
:::
:::

## RGB colour {#sec-rgb}

How does a 24-bit number describe a colour? Screens make every colour by mixing **red**, **green** and **blue** light. A 24-bit colour is three bytes, one for each: the first byte says how bright the red light is (0 to 255), the second the green, and the third the blue.

::: definition RGB colour code {#def-rgb}
In **24-bit RGB colour**, a colour is stored as three bytes giving the brightness of red, green and blue light, each from 0 (off) to 255 (full). It is often written as a **hex colour code**: `#` followed by six hexadecimal digits, two each for red, green and blue: `#RRGGBB`.
:::

| colour | red | green | blue | hex code |
|---|---|---|---|---|
| black | 0 | 0 | 0 | `#000000` |
| white | 255 | 255 | 255 | `#FFFFFF` |
| red | 255 | 0 | 0 | `#FF0000` |
| yellow (red + green light) | 255 | 255 | 0 | `#FFFF00` |
| mid grey | 128 | 128 | 128 | `#808080` |
| orange | 255 | 165 | 0 | `#FFA500` |

Mixing light is different from mixing paint: red and green light together make yellow, and all three at full make white. Whenever red, green and blue are equal the result is a grey, from black (all 0) to white (all 255). There are $256 \times 256 \times 256 = 2^{24} = 16{,}777{,}216$ possible colours.

::: example Turning a colour grey {#ex-grey}
A simple way to turn a colour photo into black-and-white is to replace each pixel by a grey whose brightness is the average of its red, green and blue. What grey does the pixel `#1E90FF` (red 30, green 144, blue 255) become?
::: solution
```python
red, green, blue = 30, 144, 255
grey = (red + green + blue) // 3
code = format(grey, "02X")
print(grey, "#" + code + code + code)
```

Output:

```text
143 #8F8F8F
```

The average is $(30 + 144 + 255) \div 3 = 143$ (rounded down by `//`), which is $8F$ in hex, so the grey is `#8F8F8F`. A photo-editing app does this for every one of the millions of pixels in a photo. (Real apps weight the colours differently, because our eyes see green as brighter than blue, but the idea is the same.)
:::
:::

::: quiz
What colour is `#00FFFF`?
- [ ] black
- [ ] green
- [x] cyan (green and blue light together)
- [ ] white
::: solution
Red is `00` (off), and green and blue are both `FF` (full). Green and blue light together make a bright blue-green called cyan.
:::
:::

## Calculating the size of an image {#sec-size}

Each pixel takes as many bits as the colour depth, and there are width × height pixels, so the size of the pixel data follows straight away.

::: theorem Size of a bitmap {#thm-image-size}
The pixel data of a bitmap image takes

$$
\text{size in bits} = \text{width} \times \text{height} \times \text{colour depth}.
$$

Divide by 8 to get bytes, then by 1000 (or 1024) as many times as needed for KB, MB (or KiB, MiB).
:::

::: proof
There are width × height pixels, and each one is stored in colour-depth bits, so altogether the pixels take width × height × colour depth bits ([[data-representation/units-of-storage]] for the conversions).
:::

::: example A full HD image {#ex-full-hd}
How big is the pixel data of a 1920 × 1080 image with 24-bit colour? Give the answer in bytes, MB and MiB.
::: solution
```python
width = 1920
height = 1080
depth = 24                      # bits per pixel
bits = width * height * depth
size_bytes = bits // 8
print(bits, "bits")
print(size_bytes, "bytes")
print(size_bytes / 1000 ** 2, "MB")
print(round(size_bytes / 1024 ** 2, 2), "MiB")
```

Output:

```text
49766400 bits
6220800 bytes
6.2208 MB
5.93 MiB
```

By hand: $1920 \times 1080 = 2{,}073{,}600$ pixels; at 3 bytes per pixel that is $6{,}220{,}800$ bytes, about 6.2 MB or 5.93 MiB. One screenful of pixels is over 6 megabytes. A video plays 25 or more such frames every second, which is why video must be compressed ([[data-representation/compression]]).
:::
:::

::: example Working backwards {#ex-backwards}
The pixel data of a black-and-white image (1 bit per pixel) takes 4800 bytes. The image is 320 pixels wide. How high is it?
::: solution
Turn the size into bits: $4800 \times 8 = 38{,}400$ bits. Each pixel is 1 bit, so there are 38,400 pixels. Each row has 320 of them, so the number of rows is $38{,}400 \div 320 = 120$. The image is 320 × 120 pixels. Rearranging the formula like this is a common exam question: write down what you know, put everything in bits, and divide.
:::
:::

The formula shows how quality and size trade off. **Doubling the width and the height** gives four times as many pixels, so four times the size. **Going from 8-bit to 24-bit colour** triples the size. A better picture always costs more storage — unless it is compressed.

::: warning Bits, bytes and the factor of 8
The formula width × height × colour depth gives **bits**, not bytes. Forgetting to divide by 8 makes every answer eight times too big; dividing by 8 twice, or dividing a number that is already in bytes, makes it eight times too small. Write the unit after every number in your working ("2,073,600 pixels × 24 bits = 49,766,400 bits") and the mistake becomes hard to make. Also remember that colour depth is the number of *bits*, not the number of colours: a 256-colour image has a colour depth of 8, not 256.
:::

::: quiz
An image's width and height are both doubled, and its colour depth is changed from 8 bits to 16 bits. How many times bigger is its pixel data?
- [ ] 2
- [ ] 4
- [x] 8
- [ ] 16
::: solution
Doubling both width and height multiplies the number of pixels by $2 \times 2 = 4$. Doubling the colour depth doubles the bits per pixel. Altogether the size is multiplied by $4 \times 2 = 8$.
:::
:::

## Metadata {#sec-metadata}

An image file contains more than its pixels. To display the pixels correctly, a program must know at least how wide the image is (otherwise it cannot tell where one row ends and the next begins), how high it is, and how many bits each pixel uses.

::: definition Metadata {#def-metadata}
**Metadata** is data about data. The metadata of an image file is stored alongside the pixel data and describes it: for example its width, height, colour depth and file format, and often the date and time it was taken, the camera or phone used, its settings, and sometimes the location.
:::

Why does the width matter so much? Here are the 64 bits of the face from [[#ex-draw]], read by a program that wrongly thinks the image is 16 pixels wide:

```python
bits = "0011110001000010101001011000000110100101100110010100001000111100"
width = 16
for start in range(0, len(bits), width):
    row = bits[start:start + width]
    print(row.replace("1", "#").replace("0", "."))
```

Output:

```text
..####...#....#.
#.#..#.##......#
#.#..#.##..##..#
.#....#...####..
```

Every bit is the same, but the rows are cut in the wrong places, so the face is sliced in half and the halves sit side by side. Without the metadata, a list of bits could be an 8 × 8 face, a 16 × 4 jumble, or a 4-colour image of 32 pixels: the numbers only mean something together with the information that says how to read them.

So the real size of an image file is a little more than width × height × colour depth: the metadata adds some bytes (usually a few kilobytes at most). In exam questions you are normally told to ignore it.

Metadata is useful — it lets a photo app sort pictures by date or show them on a map — but it can also reveal more than you mean to. A photo taken on a phone with location turned on may record exactly where it was taken, such as your home or school. Many apps and websites remove location data when you share a photo, but not all do. It is sensible to check your phone's camera settings, to switch off location tagging for photos you plan to share publicly, and to ask a trusted adult if you are unsure what a photo might reveal ([[digital-citizenship]]).

::: history
In 1957 Russell Kirsch and his colleagues at the US National Bureau of Standards connected a drum scanner to SEAC, one of the first stored-program computers, and scanned a photograph of Kirsch's three-month-old son. The result, about 176 × 176 pixels with one bit per pixel, is often described as the first digital photograph. Today a phone camera records photos of tens of millions of pixels with 24-bit colour, but they are stored in exactly the same way: as a grid of numbers.
:::

## Where this leads

The calculations in this chapter show why images are almost always compressed: [[data-representation/compression]] shows how, from simple run-length encoding to JPEG photos. Colour codes are used to style pages in [[web-pages]], and pixels and coordinates are the basis of every game in [[animations-and-games]].

::: summary
- A **bitmap** is a grid of **pixels**, each with one colour stored as a binary number. **Resolution** is width × height in pixels; more pixels show finer detail.
- **Colour depth** is the number of bits per pixel; $d$ bits give $2^d$ colours. 1 bit gives black and white; 24 bits give over 16 million colours.
- **24-bit RGB** stores red, green and blue brightness, each 0–255 (one byte); it is written as a hex code `#RRGGBB`.
- **Size of the pixel data in bits = width × height × colour depth**; divide by 8 for bytes.
- Doubling width and height quadruples the size; better quality always costs more storage unless the image is compressed.
- **Metadata** (width, height, colour depth, date, camera, sometimes location) is stored with the pixels. Check what a photo reveals before sharing it.
:::

## Exercises

::: exercise A tiny icon {level=1 check="100"}
A black-and-white icon is 10 pixels wide and 10 pixels high, with 1 bit per pixel. How many bits does its pixel data take? (Enter the number.)
::: solution
$10 \times 10 \times 1 = 100$ bits.
:::
:::

::: exercise Number of colours {level=1 check="16"}
How many different colours can an image with a colour depth of 4 bits use? (Enter the number.)
::: solution
$2^4 = 16$ colours.
:::
:::

::: exercise An 8-bit image {level=1 check="307200"}
How many bytes does the pixel data of a 640 × 480 image with 8-bit colour depth take? (Enter the number.)
::: solution
$640 \times 480 \times 8 = 2{,}457{,}600$ bits, and dividing by 8 gives $307{,}200$ bytes. (With 8-bit colour each pixel is exactly one byte, so the answer is simply the number of pixels.)
:::
:::

::: exercise How many bits for the colours? {level=2 check="6"}
A game uses 40 different colours. What is the smallest colour depth, in bits, that can store them? (Enter the number of bits.)
::: solution
$2^5 = 32$ is fewer than 40, and $2^6 = 64$ is enough. So 6 bits.
:::
:::

::: exercise Find the bug {level=2}
This program is meant to print the size of a 3000 × 2000 image with 24-bit colour in megabytes. It prints `144.0 MB`. What is wrong, and what is the correct answer?

```python
width = 3000
height = 2000
depth = 24
size = width * height * depth
print(size / 1000 ** 2, "MB")
```
::: solution
`width * height * depth` is the size in **bits**, but the program divides by $1000^2$ as if it were in bytes. It must first divide by 8:

```python
size = width * height * depth / 8
```

Then it prints `18.0 MB`: $3000 \times 2000 = 6{,}000{,}000$ pixels, at 3 bytes each, is $18{,}000{,}000$ bytes.
:::
:::

::: exercise Bigger and better {level=2 check="12"}
An image is changed from 800 × 600 with 8-bit colour to 1600 × 1200 with 24-bit colour. How many times bigger is its pixel data? (Enter the number.)
::: solution
The width and height are both doubled, so there are $2 \times 2 = 4$ times as many pixels. The colour depth goes from 8 to 24 bits, 3 times as many bits per pixel. Altogether $4 \times 3 = 12$ times bigger. (Check: $800 \times 600 \times 8 / 8 = 480{,}000$ bytes, and $1600 \times 1200 \times 24 / 8 = 5{,}760{,}000$ bytes, which is 12 times as much.)
:::
:::

::: exercise A four-colour picture {level=3}
A 4-colour image uses the codes `00` = white, `01` = green, `10` = brown and `11` = grey. Its first row, 8 pixels wide, is: white, white, white, green, green, white, white, white. (a) Write the row as bits. (b) How many bits does the whole 8 × 8 image take, and how many bytes? (c) The designer wants to add a fifth colour, blue. What happens to the size, and why?
::: solution
(a) Each pixel takes 2 bits: `00 00 00 01 01 00 00 00`, so the row is `0000000101000000` (16 bits).

(b) $8 \times 8 \times 2 = 128$ bits, which is $128 \div 8 = 16$ bytes.

(c) Five colours do not fit in 2 bits ($2^2 = 4$), so the colour depth must become 3 bits ($2^3 = 8$ colours, three of them unused). The image becomes $8 \times 8 \times 3 = 192$ bits, 24 bytes — half as big again, for one extra colour.
:::
:::

::: exercise Photos on a phone {level=3}
A phone camera takes photos of 4000 × 3000 pixels with 24-bit colour. (a) How many MB would one photo take without compression? (b) How many such uncompressed photos would fit in 64 GB of free space? (c) In fact each photo is saved as a JPEG of about 3 MB. How many times smaller is that than the uncompressed size? Use decimal units.
::: solution
(a) $4000 \times 3000 = 12{,}000{,}000$ pixels, at 3 bytes each, is $36{,}000{,}000$ bytes = 36 MB.

(b) 64 GB = 64,000 MB, and $64{,}000 \div 36 \approx 1777.8$, so 1777 whole photos.

(c) $36 \div 3 = 12$: the JPEG is about 12 times smaller, so the same space holds about 21,000 photos instead of 1777. How JPEG achieves this — by throwing away detail the eye hardly notices — is explained in [[data-representation/compression]].
:::
:::
