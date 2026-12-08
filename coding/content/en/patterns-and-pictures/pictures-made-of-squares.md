Ask a grown-up to show you a photo on a phone or a tablet. Now zoom in, with two fingers spreading apart. Keep zooming, more and more, as far as it will go.

What happens? At first you see more and more of the picture: a face, then an eye, then an eyelash. But at the end the picture goes **blocky**. It is made of tiny **squares**, all lined up in rows, and each square is just **one colour**.

Every picture on every screen is made like this: the photos, the cartoons, the games, even the letters you are reading now. In this lesson we find out about these tiny squares, and we make our own pictures from squares of colour.

## Tiny squares called pixels {#sec-pixels}

::: definition Pixel {#def-pixel}
A **pixel** is one tiny square of colour on a screen. A picture on a screen is made of lots and lots of pixels, side by side.
:::

The word "pixel" comes from "**pic**ture **el**ement": one small piece of a picture. A screen has so many pixels, and they are so small, that we do not see the squares. Our eyes mix them together into a smooth picture. Only when we zoom in do we see them.

Pixels sit in straight lines, like the squares on squared paper.

::: definition Grid, row and column {#def-grid}
A **grid** is a pattern of squares in straight lines, like squared paper. A **row** is a line of squares going **across**, from left to right. A **column** is a line of squares going **down**, from top to bottom.
:::

To make a picture from squares, we colour some squares of a grid and leave others white. Here is one to try. Choose a colour, and then click any square to paint it.

::: widget pixels
width: 7
height: 6
palette: white; red; pink; black
image: 0110110; 1111111; 1111111; 0111110; 0011100; 0001000
view: none
caption: A heart made of 42 squares: 7 in each row and 6 rows. Choose pink and click some squares to give the heart a shine. Then try black. What happens if you paint one square in the wrong place? A picture made of squares is only as good as each single square.
:::

## Pictures written as rows of colours {#sec-rows}

How can we tell someone how to draw a picture without showing it to them? We can **say** the colour of every square. To make sure that nobody gets lost, we always go in the same order, the same way you read a book:

- start with the **top** row,
- go along each row from **left to right**,
- then move **down** to the next row.

For each colour we write one letter. In this lesson **W** is white, **R** is red, **B** is blue, **Y** is yellow and **K** is black. (K is the last letter of blac**k**. We cannot use B, because B is already blue!)

::: definition Picture code {#def-code}
A **picture code** is a picture written as rows of colours, one letter for each square. The top row is written first, and each row is written from left to right.
:::

::: algorithm Drawing a picture from its code {#alg-draw}
1. Take squared paper. Find the top-left square.
2. Read the first letter of the top row and colour that square.
3. Move one square to the right and read the next letter. Keep going to the end of the row.
4. Go down to the next row, back at the left, and do the same.
5. When every row is done, look at your picture!
:::

::: example What is the picture? {#ex-plus}
Draw this picture code on squared paper. What shape is it?

```text
W R W
R R R
W R W
```

::: solution
The grid has 3 rows and 3 squares in each row. We follow [[#alg-draw]].

- Top row: white, red, white. Only the middle square is red.
- Middle row: red, red, red. The whole row is red.
- Bottom row: white, red, white. Only the middle square is red.

The red squares make a **plus sign** (+), or a cross. It has 5 red squares and 4 white ones.
:::
:::

::: example The heart, written down {#ex-heart}
Write the picture code for the red heart in the picture above. Then count: how many red squares are there?

::: solution
We go row by row from the top, and along each row from the left.

```text
W R R W R R W
R R R R R R R
R R R R R R R
W R R R R R W
W W R R R W W
W W W R W W W
```

Now we count the R's in each row: 4, 7, 7, 5, 3 and 1. Altogether that is $4 + 7 + 7 + 5 + 3 + 1 = 27$ red squares. The other 15 squares are white, and $27 + 15 = 42$, which is all the squares: 7 in a row, 6 rows.
:::
:::

Now the other way round: from a picture to its code.

::: example A boat {#ex-boat}
Here is a boat on the sea. Write its picture code. Use W for white, B for blue, Y for yellow and R for red.

::: widget pixels
width: 6
height: 7
palette: white; blue; yellow; red
image: 000300; 003300; 033300; 000200; 222222; 022220; 111111
view: none
edit: false
caption: A boat made of squares: a red sail, a yellow mast and boat, and a blue sea. It has 7 rows with 6 squares in each.
:::

::: solution
Top row first, left to right. Put your finger on each square as you say its colour.

```text
W W W R W W
W W R R W W
W R R R W W
W W W Y W W
Y Y Y Y Y Y
W Y Y Y Y W
B B B B B B
```

Check: there are 7 rows, and every row has 6 letters. Anyone who draws this code on squared paper gets the same boat.
:::
:::

This is how a computer remembers a picture. It does not remember "a boat". It remembers the colour of every square, in order.

::: theorem Same code, same picture {#thm-same}
If two people draw the same picture code, in the same order (top row first, left to right), they make exactly the same picture.
:::

::: proof
The code says the colour of every single square, and the order says which square each colour belongs to. Nothing is left for anyone to guess, so both people colour every square the same.
:::

That is why you can send a photo to someone far away. Your phone sends the colours of the squares, in order, and their phone colours its squares in the same order.

::: warning Start in the right corner
Look at this picture code for an arrow:

```text
W W K W W
W K K K W
K W K W K
W W K W W
W W K W W
```

If someone starts at the **bottom** row instead of the top, they draw the bottom row first, at the top of their paper. Their arrow points **down** instead of up! If they read each row from right to left, a picture of a boat sailing to the right would sail to the left.

The code is the same, but the picture is wrong, because they did not use the same order. The person who writes the code and the person who reads it must agree on the order. Computers always agree: top row first, left to right.
:::

::: quiz
A picture code has 4 rows, and each row has 5 letters. How many squares does the picture have?
- [ ] 9
- [x] 20
- [ ] 5
::: solution
There are 4 rows of 5 squares: 5, 10, 15, 20. So the picture has **20** squares. Adding $4 + 5 = 9$ is a common slip: that counts only the rows and the squares in one row, not all the squares.
:::
:::

## A shorter way to say a row {#sec-short}

Some rows have lots of the same colour in a line, such as the sea under the boat: B B B B B B. Saying "blue" six times takes a long time. We can say it in a shorter way: "**6 blue**".

::: example Saying rows in a short way {#ex-runs}
Say these rows of the boat in the short way: `W W W R W W`, `Y Y Y Y Y Y` and `W Y Y Y Y W`.

::: solution
We count how many squares of the same colour come next to each other.

- `W W W R W W`: **3 white, 1 red, 2 white**.
- `Y Y Y Y Y Y`: **6 yellow**.
- `W Y Y Y Y W`: **1 white, 4 yellow, 1 white**.

Check each row: $3 + 1 + 2 = 6$, $6$, and $1 + 4 + 1 = 6$. Each row still has 6 squares.
:::
:::

Computers use tricks like this to make pictures take up less space. You will see how in [[binary-and-data/squashing-data]].

Now make a picture of your own.

::: widget pixels
width: 8
height: 8
palette: white; black; red; orange; yellow; green; blue; purple
image: 00000000; 00000000; 00000000; 00000000; 00000000; 00000000; 00000000; 00000000
view: none
caption: An empty 8 by 8 grid. Choose a colour and click squares to make your own picture: a face, a flower, a rocket, a letter of your name. Then say its rows out loud, from the top, while a grown-up writes the code down.
:::

::: intuition For the grown-up
Every digital image (a photo, a game, the screen you are reading) is a grid of pixels, and the computer stores it as a list of colours in an agreed order, exactly like the picture codes here. A modern phone screen has millions of pixels. In [[binary-and-data/pixel-pictures]] each colour becomes a number, and black-and-white pictures become rows of 0s and 1s; this lesson is the first step. The well-known *Computer Science Unplugged* "colour by numbers" activity is a good follow-up. When your child draws from a code, encourage them to point at each square: losing their place is the most common slip, and finding where it went wrong is real debugging.
:::

::: history
In **1957** the American scientist **Russell Kirsch** and his team put a photograph into a computer for one of the first times. It was a photo of his baby son. A machine scanned it as a grid of tiny squares, each one black or white. The picture was very small and blocky, but it was one of the first pictures made of what we now call pixels.
:::

## Try it yourself

**Squared-paper pictures.** Draw a picture on squared paper: a cat, a car, your initial. Write its picture code. Give only the code to a grown-up and ask them to draw it without looking at yours. Are the two pictures the same?

**Bead pictures.** Ironing beads, plastic bricks on a flat board and cross-stitch all make pictures from squares (or circles) in a grid. Make one, then say its rows.

**Zoom and look.** With a grown-up, zoom right into a photo on a screen. Can you see the squares? Choose one square: what colour is it?

## Where this leads

Next, in [[patterns-and-pictures/pictograms-and-counts]], we use pictures and squares to show how many. In [[binary-and-data/pixel-pictures]] the colours of pixels become numbers, which is how a computer really stores them, and [[binary-and-data/colour-codes]] shows how a screen mixes every colour from red, green and blue light.

::: summary
- Pictures on screens are made of tiny squares of colour called **pixels**.
- Pixels sit in a **grid** of **rows** (across) and **columns** (down).
- A **picture code** gives the colour of every square, one row at a time.
- Always read and write in the same order: top row first, each row from left to right.
- The same code in the same order always makes the same picture.
- A row with lots of one colour can be said in a short way: "6 blue".
:::

## Exercises

::: exercise Counting squares {level=1 check="20"}
A grid has 5 squares in each row and 4 rows. How many squares is that? (Enter the number.)

::: solution
Count the rows of 5: 5, 10, 15, **20**. The grid has 20 squares, so a picture on it has 20 pixels.
:::
:::

::: exercise Where to start {level=1}
When you draw a picture from its code, which square do you colour first?

::: solution
The square in the **top-left** corner: the first letter of the top row.
:::
:::

::: exercise Draw a letter {level=1}
Draw this picture code on squared paper (K is black). What letter is it?

```text
K K K K K
W W K W W
W W K W W
W W K W W
W W K W W
```

::: solution
The whole top row is black and there is a black line down the middle: it is a capital letter **T**. It has $5 + 1 + 1 + 1 + 1 = 9$ black squares.
:::
:::

::: exercise Write the code {level=2}
Write the picture code for a 3 by 3 grid where the **corners** are blue and every other square is white.

::: solution
```text
B W B
W W W
B W B
```

The corners are the first and last squares of the top row and of the bottom row.
:::
:::

::: exercise Red in the heart {level=2 check="27"}
How many red squares are in the heart in [[#ex-heart]]? Count them row by row. (Enter the number.)

::: solution
The rows have 4, 7, 7, 5, 3 and 1 red squares: $4 + 7 + 7 + 5 + 3 + 1 = 27$. The answer is **27**.
:::
:::

::: exercise The short way {level=2}
Say the row `W W R R R R W` in the short way. Then turn "3 white, 4 red" back into letters.

::: solution
`W W R R R R W` is **2 white, 4 red, 1 white** (check: $2 + 4 + 1 = 7$ squares).

"3 white, 4 red" is `W W W R R R R`.
:::
:::

::: exercise Upside down {level=3}
Tom draws the arrow from the warning box, but he starts with the **bottom** row of the code and draws it at the top of his paper, then works upwards through the code. Which way does his arrow point? Write down the code Tom has really drawn, from the top of his paper.

::: solution
His arrow points **down**. Reading the rows from the bottom of the code, Tom draws:

```text
W W K W W
W W K W W
K W K W K
W K K K W
W W K W W
```

The tip of the arrow is now at the bottom. Every single row is right, but they are in the wrong order. The order matters as much as the colours.
:::
:::

::: exercise Picture by phone {level=3}
Away from the screen. Draw a picture on a 6 by 6 grid. Then sit back to back with a grown-up. Read your picture code out loud, row by row, while they draw it on their own grid. Turn round and compare. Are they the same? If not, find the first square that is different.

::: solution
For the grown-up: if the pictures differ, go through the rows together from the top and find the first square that does not match. Usually the reader skipped a letter, said a row twice, or the listener started a row in the wrong place. This is exactly how computers check pictures sent over a network, and why they agree on the order before they start. Saying rows the short way ("3 white, 2 red, 1 white") makes this game quicker.
:::
:::
