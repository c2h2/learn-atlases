Ask a grown-up to find a photo on a phone or tablet, and then zoom in. Keep zooming, as far as it will go. At first you see more detail: a face, an eye, an eyelash. But then something strange happens. The picture goes blocky, and you can see that it is made of tiny **squares**, each one a single colour, lined up in rows like the squares on a sheet of squared paper.

Every picture on every screen is made like this. A screen has no idea what a face or a tree is. All it knows is a grid of squares and a colour for each one. And since a computer stores everything as numbers, each square's colour must be a number too. In this chapter we turn pictures into rows of 0s and 1s, and rows of 0s and 1s back into pictures, using nothing but a pencil and squared paper.

## Pixels {#sec-pixels}

The tiny squares have a name.

::: definition Pixel {#def-pixel}
A **pixel** is one tiny square of a picture on a screen. Each pixel is one colour. A picture stored as a grid of pixels is called a **bitmap**.
:::

The word "pixel" is short for **pic**ture **el**ement, an element being one small part of something bigger. You may already have coloured in pictures made of squares in [[patterns-and-pictures/pictures-made-of-squares]]. Now we will see how the computer remembers them.

Let's start with pictures that use only two colours, **white** and **black**. Each pixel is then one of two things, so we can store it with one bit, just like a card that is face up or face down:

- **0** means a **white** pixel,
- **1** means a **black** pixel.

We write the picture one **row** at a time, starting at the **top**, and each row from **left to right**, the same way you read a page of a book.

::: example Drawing from numbers {#ex-tree}
A picture 5 pixels wide and 5 pixels tall is stored as these rows:

```text
00100
01110
11111
00100
00100
```

Draw it on squared paper. What is it?

::: solution
Take a 5 by 5 square of squared paper. For each row, colour the squares that have a 1 and leave the squares with a 0 white. Here ■ is a black pixel and □ is a white one:

```text
□ □ ■ □ □
□ ■ ■ ■ □
■ ■ ■ ■ ■
□ □ ■ □ □
□ □ ■ □ □
```

It looks like a little **tree** (or an arrow pointing up): a triangle of leaves on top of a trunk.
:::
:::

Now the other way round: from a picture to numbers.

::: example Turning a picture into numbers {#ex-house}
Here is a small picture, 6 pixels wide and 5 pixels tall. Write it as rows of 0s and 1s.

```text
□ □ ■ ■ □ □
□ ■ ■ ■ ■ □
■ ■ ■ ■ ■ ■
□ ■ □ □ ■ □
□ ■ □ □ ■ □
```

::: solution
Go along each row from left to right, writing 1 for every black square and 0 for every white one:

```text
001100
011110
111111
010010
010010
```

It is a small house, or perhaps a tent. Check one row by reading it back: the fourth row 010010 has black squares in places 2 and 5, which are the two walls.
:::
:::

In the figure below you can draw your own picture. Click a pixel to change it from white to black or back again. Next to each row you can see the bits that store it.

::: widget pixels
image: 00111100; 01000010; 10100101; 10000001; 10100101; 10011001; 01000010; 00111100
view: bits
caption: A smiley face, 8 pixels by 8. Each row of bits beside the grid stores one row of pixels: 1 for black, 0 for white. Click some pixels to give the face a frown, and watch the bits change. How many bits does the whole picture use? Look below the grid to check.
:::

::: warning Rows go across, and everyone must agree
A row of bits only makes sense if we know the rules: which colour 1 stands for, how many pixels are in each row, and that we start at the top left. Change any rule and the same bits make a different picture.

Here are the same 12 bits, 011001100110, cut into rows of 4 and into rows of 6:

```text
rows of 4:      rows of 6:
□ ■ ■ □         □ ■ ■ □ □ ■
□ ■ ■ □         ■ □ □ ■ ■ □
□ ■ ■ □
```

The first is a neat stripe, the second a jumble. That is why a picture file always stores the **width** and **height** as well as the pixels.
:::

## How many bits does a picture need? {#sec-size}

In a black-and-white picture, every pixel needs exactly one bit. So the number of bits is the same as the number of pixels, and we find that by counting the squares in the grid.

::: theorem Size of a black-and-white picture {#thm-bw-size}
A black-and-white picture that is **width** pixels across and **height** pixels down has width × height pixels, and needs **width × height bits**. To get bytes, divide by 8.
:::

::: proof
The grid has *height* rows, and each row has *width* pixels, so there are width × height pixels altogether, just like counting the squares on a chessboard by multiplying 8 rows by 8 columns. Each pixel is white or black, which is one bit. So we need one bit per pixel, width × height bits in all.
:::

::: example The smiley face {#ex-smiley-size}
How many bits does the 8 by 8 smiley face in the figure need? How many bytes is that?

::: solution
8 × 8 = **64** pixels, so 64 bits. Since 8 bits make a byte, that is 64 ÷ 8 = **8 bytes**.

Notice that each row has exactly 8 pixels, so each row is exactly one byte. We could write the whole face as eight numbers, one per row. The first row, 00111100, is 32 + 16 + 8 + 4 = 60. Doing every row the same way gives:

```text
60  66  165  129  165  153  66  60
```

Those eight numbers are the whole smiley face! Notice that the picture is the same top and bottom in places, and the numbers show it: the first and last rows are both 60, and rows 2 and 7 are both 66.
:::
:::

::: quiz
A black-and-white picture is 10 pixels wide and 6 pixels tall. How many bits does it need?
- [ ] 16
- [x] 60
- [ ] 10
- [ ] 480
::: solution
10 × 6 = **60** pixels, and each one needs one bit, so 60 bits. (16 is what you get by adding instead of multiplying, and 480 would be the answer if each pixel took a whole byte.)
:::
:::

## More pixels, sharper pictures {#sec-resolution}

How many pixels a picture has is called its **resolution**. A picture with few pixels looks blocky, because each pixel is a big square and every curve turns into a staircase. With more pixels, each square is smaller, and curves look smooth.

Here is a circle drawn with only 6 by 6 pixels. It looks more like a chunky plus sign than a circle.

::: widget pixels
image: 001100; 011110; 111111; 111111; 011110; 001100
view: none
caption: A circle with 6 × 6 = 36 pixels. Can you change a few pixels to make it look rounder? It is hard: there just aren't enough squares.
:::

And here is a circle drawn with 16 by 16 pixels:

::: widget pixels
image: 0000001111000000; 0000111111110000; 0001111111111000; 0011111111111100; 0111111111111110; 0111111111111110; 1111111111111111; 1111111111111111; 1111111111111111; 1111111111111111; 0111111111111110; 0111111111111110; 0011111111111100; 0001111111111000; 0000111111110000; 0000001111000000
view: none
caption: The same circle with 16 × 16 = 256 pixels. It is much rounder, but look closely at the edge and you can still see the steps. The cost: this picture needs 256 bits, more than seven times as many as the 6 × 6 one.
:::

::: theorem More pixels: sharper, but bigger {#thm-resolution}
A picture with **more pixels** shows more detail and looks sharper, but it needs **more bits** to store.
:::

::: proof
More pixels in the same space means each pixel is smaller, so smaller details and smoother curves can be drawn. But every pixel needs at least one bit, so more pixels always means more bits: doubling the width and the height gives four times as many pixels, and so four times as many bits.
:::

Today's screens have a lot of pixels. A screen described as "1920 by 1080", a common size for computer screens and televisions, has 1920 pixels across and 1080 down. That is 1920 × 1080 = **2,073,600** pixels, about two million. They are so small that you cannot see them one by one without a magnifying glass.

## More than two colours {#sec-colours}

Black and white is fine for a smiley, but most pictures need colours. If one bit can only tell two colours apart, how many bits do we need for more?

This is the question we answered in [[binary-and-data/bits-and-bytes]]: **2 bits** give 4 patterns, so with 2 bits per pixel we can have **4 colours**. For example:

| bits | colour |
|---|---|
| 00 | white |
| 01 | green |
| 10 | red |
| 11 | yellow |

With 3 bits per pixel we could have 8 colours, and with 8 bits (a byte) per pixel, 256 colours. More colours look better, but every pixel needs more bits.

::: example A row with four colours {#ex-four-colours}
Using the table above, store this row of four pixels: white, red, red, white. Then work out how many bits a 4 by 4 picture with four colours needs.

::: solution
White is 00, red is 10, red is 10 and white is 00. So the row is **00 10 10 00**, 8 bits for 4 pixels.

A 4 by 4 picture has 4 × 4 = 16 pixels. With 2 bits each, that is 16 × 2 = **32 bits**. The same picture in black and white would need only 16 bits: twice as many colours to choose from per bit, but twice the size.
:::
:::

::: widget pixels
image: 00022000; 00233200; 00022000; 00010000; 01010100; 00111000; 00010000; 11111111
palette: white; green; red; yellow
view: bits
caption: A flower with four colours: 0 white, 1 green, 2 red, 3 yellow. Now every pixel needs 2 bits, so each row of 8 pixels needs 16 bits. Click a pixel to change its colour and watch its two bits change. Compare the size shown below the grid with the smiley face.
:::

::: history
In **1957**, **Russell Kirsch** and his team at the US National Bureau of Standards made one of the very first digital pictures. They put a photo of Kirsch's baby son, Walden, into a scanner attached to their computer, called SEAC. The scanner turned the photo into a grid of **176 by 176** pixels, each one black or white. It was tiny and blocky, but it showed that a computer could store a picture as numbers. Almost every picture you see on a screen today is stored the same way, only with far more pixels and colours.
:::

## Try it yourself

**Pixel post.** On squared paper, draw an 8 by 8 picture using black and white squares: an animal, a letter, a rocket. Write it out as eight rows of 0s and 1s. Give only the 0s and 1s to a friend or a grown-up (and tell them it is 8 wide!) and see if they can draw your picture.

**Rows as numbers.** Turn each row of your picture into a number using the dot cards from [[binary-and-data/counting-in-binary]], like the smiley face's 60 66 165 129 165 153 66 60. Now your picture is just eight numbers. Can your friend draw it from those?

**Pixel hunt.** With a grown-up, look at a screen through a magnifying glass, or zoom right in on a photo. Can you see the pixels? Are they all exactly the same colour inside?

## Where this leads

Each pixel in a real photo can be one of millions of colours. In [[binary-and-data/colour-codes]] we find out how a screen mixes them from red, green and blue light. Pictures take a lot of bits, so in [[binary-and-data/squashing-data]] we find clever ways to store them in fewer. Later, [[data-representation/images]] calculates the size of real image files from their resolution and colour depth.

::: summary
- A **pixel** is one tiny square of a picture; each pixel is one colour. A picture made of a grid of pixels is a **bitmap**.
- In a black-and-white picture, each pixel is one bit: **1 for black, 0 for white** (or whatever we agree).
- We store a picture **row by row** from the top, each row from left to right. We must also know the **width**.
- A black-and-white picture needs **width × height bits**. An 8 by 8 picture needs 64 bits, 8 bytes.
- More pixels give a sharper picture but need more bits.
- With 2 bits per pixel we can have 4 colours; with more bits per pixel, more colours, and a bigger picture.
:::

## Exercises

::: exercise Draw it {level=1}
Draw this 5 by 5 black-and-white picture (1 is black) on squared paper. What letter is it?

```text
11111
00100
00100
00100
00100
```

::: solution
```text
■ ■ ■ ■ ■
□ □ ■ □ □
□ □ ■ □ □
□ □ ■ □ □
□ □ ■ □ □
```

A full row of black on top, and a single column of black down the middle: it is the letter **T**.
:::
:::

::: exercise Count the pixels {level=1 check="24"}
A picture is 6 pixels wide and 4 pixels tall. How many pixels does it have? (Enter the number.)

::: solution
6 × 4 = **24** pixels.
:::
:::

::: exercise Picture to numbers {level=1}
Write this 4 by 5 picture as rows of 0s and 1s (1 for black).

```text
■ □ □ □
■ □ □ □
■ □ □ □
■ □ □ □
■ ■ ■ ■
```

::: solution
```text
1000
1000
1000
1000
1111
```

It is the letter **L**.
:::
:::

::: exercise A bigger picture {level=2 check="256"}
A black-and-white icon is 16 pixels wide and 16 pixels tall. How many bits does it need? How many bytes is that? (Enter the number of bits.)

::: solution
16 × 16 = **256** pixels, so 256 bits. 256 ÷ 8 = **32 bytes**.
:::
:::

::: exercise One row as a number {level=2 check="153"}
A row of an 8 by 8 picture is 10011001. If we read it as a binary number, what number is it? (Enter the number.)

::: solution
| place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| bit | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |

128 + 16 + 8 + 1 = **153**. It is the smiley face's mouth.
:::
:::

::: exercise A picture in eight numbers {level=2}
An 8 by 8 black-and-white picture is stored as eight numbers, one per row: **24, 60, 126, 255, 24, 24, 24, 24**. Turn each number into 8 bits and draw the picture. What is it?

::: solution
Using the cards 128, 64, 32, 16, 8, 4, 2, 1:

| number | bits | picture |
|---|---|---|
| 24 | 00011000 | □ □ □ ■ ■ □ □ □ |
| 60 | 00111100 | □ □ ■ ■ ■ ■ □ □ |
| 126 | 01111110 | □ ■ ■ ■ ■ ■ ■ □ |
| 255 | 11111111 | ■ ■ ■ ■ ■ ■ ■ ■ |
| 24 | 00011000 | □ □ □ ■ ■ □ □ □ |
| 24 | 00011000 | □ □ □ ■ ■ □ □ □ |
| 24 | 00011000 | □ □ □ ■ ■ □ □ □ |
| 24 | 00011000 | □ □ □ ■ ■ □ □ □ |

It is an **arrow pointing up**.
:::
:::

::: exercise Four colours {level=3 check="200"}
A picture is 10 pixels wide and 10 pixels tall, and it uses 4 colours. How many bits does it need? (Enter the number.)

::: solution
There are 10 × 10 = 100 pixels. Four colours need 2 bits per pixel (2 bits give 4 patterns). So the picture needs 100 × 2 = **200 bits**, which is 25 bytes.
:::
:::

::: exercise Pixels on a screen {level=3 check="2073600"}
A television screen is 1920 pixels wide and 1080 pixels tall. How many pixels does it have? (Enter the number.)

::: solution
1920 × 1080 = **2,073,600** pixels. One way to work it out: 2000 × 1080 = 2,160,000, and that is 80 × 1080 = 86,400 too many, so 2,160,000 − 86,400 = 2,073,600. That is over two million tiny squares, each one changing colour many times a second when a film is playing.
:::
:::

::: exercise The wrong width {level=3}
Twelve bits, **011001100110**, store a black-and-white picture. Draw the picture if it is 3 pixels wide, and again if it is 4 pixels wide. Which width do you think was meant, and why?

::: solution
3 pixels wide (4 rows):

```text
□ ■ ■
□ □ ■
■ □ □
■ ■ □
```

4 pixels wide (3 rows):

```text
□ ■ ■ □
□ ■ ■ □
□ ■ ■ □
```

The 4-wide picture is a neat thick stripe down the middle, so **4** was probably meant; the 3-wide version is a jumble. But we cannot be certain from the bits alone, which is exactly why a picture file must store its width.
:::
:::
