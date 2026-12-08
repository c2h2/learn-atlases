Here is an experiment to do with a grown-up. Put a drop of water on the screen of a phone or tablet that is showing a white page, and look at it very closely, or look through a magnifying glass. The white is not white at all! Up close you can see tiny stripes or dots of just three colours: **red**, **green** and **blue**, all glowing brightly. Now look at a yellow part of the screen: only the red and green dots are lit. And where the screen is black, all of them are dark.

Every colour on a screen, from the blue of the sky in a photo to the orange of a cartoon fish, is made by mixing just these three colours of light. In the last chapter each pixel was black or white, or one of a few colours. In this chapter we see how a computer stores **millions** of colours, with three numbers for every pixel.

## Mixing light {#sec-mixing}

Each pixel on a screen is really three tiny lights, a red one, a green one and a blue one, so close together that our eyes see them as one dot of colour. Each light can be off, fully on, or anywhere in between. By turning them up and down, the screen can make almost any colour.

::: definition RGB colour {#def-rgb}
An **RGB colour** is a colour made by mixing **r**ed, **g**reen and **b**lue light. We describe it with three numbers, one for each light, from **0** (that light is off) to **255** (that light is fully on). We always write them in the order red, green, blue.
:::

Why 0 to 255? Because each number is stored in one **byte**, and as we saw in [[binary-and-data/bits-and-bytes]], a byte holds any whole number from 0 to 255. So every colour takes three bytes: one for red, one for green, one for blue.

Mixing **light** is not like mixing **paint**. With paint, the more colours you mix, the darker and muddier it gets. With light, every colour you add makes it **brighter**, and all three together make **white**.

::: theorem Mixing red, green and blue light {#thm-mixing}
When red, green and blue light are mixed at full brightness:

| red | green | blue | colour we see |
|---|---|---|---|
| 0 | 0 | 0 | black |
| 255 | 0 | 0 | red |
| 0 | 255 | 0 | green |
| 0 | 0 | 255 | blue |
| 255 | 255 | 0 | yellow |
| 255 | 0 | 255 | magenta (a bright pinky purple) |
| 0 | 255 | 255 | cyan (a bright sky blue) |
| 255 | 255 | 255 | white |
:::

::: proof
This is a fact about our eyes rather than about computers. The back of the eye has three kinds of colour-sensing cells: one kind reacts most strongly to red light, one to green and one to blue. Our brain works out every colour from how strongly each kind is reacting. Red and green light together make the red-sensing and green-sensing cells react, just as yellow light would, so we see yellow. All three at full strength make all three kinds react, which is what white light (such as sunlight) does, so we see white. With no light at all, no cells react, and we see black.
:::

The figure shows these eight colours side by side, each stored with its RGB numbers.

::: widget pixels
image: 01234567; 01234567; 01234567; 01234567
palette: #000000; #ff0000; #00ff00; #0000ff; #ffff00; #ff00ff; #00ffff; #ffffff
view: none
edit: false
caption: The eight colours from the table, from left to right: black (0, 0, 0), red, green, blue, yellow (255, 255, 0), magenta (255, 0, 255), cyan (0, 255, 255) and white (255, 255, 255). Find each one in the table. Which three colours are made from two lights each?
:::

::: warning Light is not paint
At school you may have learnt that the primary colours are red, yellow and blue, and that mixing red and green paint gives a muddy brown. That is true for **paint**, which works by soaking up light. A screen **gives out** light, so the rules are different: its three colours are **red, green and blue**, and red and green light make **yellow**. Don't mix the two sets of rules up. (Printers use paint-like inks, so they use a different set of colours from screens: usually cyan, magenta, yellow and black.)
:::

## Brighter and darker {#sec-shades}

The numbers don't have to be 0 or 255. Anything in between turns a light partly on. A smaller number means a dimmer light, so the colour is **darker**.

::: example Shades of red {#ex-red-shades}
Describe these colours: (255, 0, 0), (128, 0, 0) and (50, 0, 0).

::: solution
All three have green and blue switched off, so they are all **red**, but with the red light at different strengths:

- (255, 0, 0): red light fully on. **Bright red**.
- (128, 0, 0): red light about half on. A **dark red**, like a cherry.
- (50, 0, 0): red light only a little on. A **very dark red**, almost black.

The lower the number, the closer the colour is to black, which is (0, 0, 0).
:::
:::

::: widget pixels
image: 01234; 01234; 01234
palette: #000000; #400000; #800000; #c00000; #ff0000
view: none
edit: false
caption: Five reds, from (0, 0, 0) on the left through (64, 0, 0), (128, 0, 0) and (192, 0, 0) to (255, 0, 0) on the right. Only the red number changes. Each step turns the red light up a little more.
:::

When all three numbers are the **same**, the light has no more red than green or blue, so we see no colour at all, only a shade between black and white: **grey**. (128, 128, 128) is a middle grey, (200, 200, 200) is a light grey and (40, 40, 40) is a very dark grey.

::: example Naming colours from numbers {#ex-name-colours}
What colour do you think each of these makes? (a) (255, 255, 0) (b) (128, 128, 128) (c) (0, 0, 128) (d) (255, 128, 0)

::: solution
(a) Red and green fully on, blue off: **yellow**.

(b) All three the same, about half on: **grey**.

(c) Only blue, about half on: **dark blue** (often called navy).

(d) Red fully on and green half on: this is between red (255, 0, 0) and yellow (255, 255, 0), so it is **orange**.
:::
:::

::: quiz
Which RGB numbers make white?
- [ ] (0, 0, 0)
- [x] (255, 255, 255)
- [ ] (100, 100, 100)
- [ ] (255, 0, 0)
::: solution
White needs all three lights fully on: **(255, 255, 255)**. (0, 0, 0) is black, (100, 100, 100) is a dark grey and (255, 0, 0) is red.
:::
:::

## How many colours? {#sec-how-many}

Each of the three numbers can be any of 256 values (0 to 255). How many different colours does that make?

::: theorem The number of RGB colours {#thm-count}
With one byte each for red, green and blue, there are 256 × 256 × 256 = **16,777,216** different colours: more than sixteen million.
:::

::: proof
For red there are 256 choices. For **each** of those, green has 256 choices, so red and green together have 256 × 256 = 65,536 choices. For **each** of those, blue has 256 choices, which gives 65,536 × 256 = 16,777,216. Another way to see it: the three bytes are 24 bits, and every extra bit doubles the number of patterns, so it is 2 doubled 24 times.
:::

Sixteen million is more colours than most people can tell apart. That is why photos on a screen look so real: the screen can almost always find a colour that is as close to the real one as our eyes can notice.

::: example How big is a colour picture? {#ex-colour-size}
A picture is 10 pixels wide and 10 pixels tall, and every pixel is an RGB colour. How many bytes does it need? How about a picture 100 pixels by 100 pixels?

::: solution
The 10 by 10 picture has 10 × 10 = 100 pixels. Each pixel needs 3 bytes (one each for red, green and blue). So the picture needs 100 × 3 = **300 bytes**.

The 100 by 100 picture has 100 × 100 = 10,000 pixels, so it needs 10,000 × 3 = **30,000 bytes**, which is 30 KB. In black and white (1 bit per pixel) it would need only 10,000 bits, 1,250 bytes. Colour costs 24 times as many bits.
:::
:::

## Colour codes on web pages {#sec-hex}

When people write web pages and make games, they often write a colour in a special short way: a **#** followed by **six** characters, such as `#FF0000`. These are called **colour codes**.

The six characters are three pairs: the first pair is the red number, the second pair green, the third pair blue. Each pair is a number from 0 to 255, written in a way that uses the digits 0 to 9 and the letters **A to F** as extra digits. You will learn exactly how this works, and why programmers like it, when you meet **hexadecimal** in [[data-representation/hexadecimal]]. For now, you only need to recognise three pairs:

| pair | number |
|---|---|
| `00` | 0 (off) |
| `80` | 128 (about half) |
| `FF` | 255 (fully on) |

So `#FF0000` means red 255, green 0, blue 0: **red**. And `#FFFFFF` is all three at 255: **white**.

::: example Reading colour codes {#ex-codes}
What colours are `#00FF00`, `#FFFF00`, `#000000` and `#808080`?

::: solution
Split each code into three pairs: red, green, blue.

- `#00FF00`: red 00 (0), green FF (255), blue 00 (0). **Green**.
- `#FFFF00`: red 255, green 255, blue 0. **Yellow**.
- `#000000`: all 0. **Black**.
- `#808080`: all 128. **Grey**.
:::
:::

The figure shows a byte as eight switches, with its number written in the usual way and in this colour-code way. FF is just another way of writing 255, the byte with every switch on.

::: widget binary
bits: 8
value: 255
hex: true
caption: All eight switches are on: 255, which colour codes write as FF. Switch off the left-hand switch to get 127, then press +1 to get 128: it is written 80, as in #808080 for grey. Finally make 0, written 00.
:::

::: history
In **1861**, the Scottish scientist **James Clerk Maxwell** showed how to make a colour photograph from just three colours. A photographer, **Thomas Sutton**, took three black-and-white photos of a tartan ribbon: one through a red filter, one through a green filter and one through a blue filter. Then they shone the three pictures onto a screen, each through its own coloured filter, one on top of another. The colours of the ribbon appeared! Every colour screen today uses Maxwell's idea: mix red, green and blue light to make the colours we see.
:::

## Try it yourself

**Torches and tissue paper.** In a dark room, cover three torches with red, green and blue see-through paper (cellophane or sweet wrappers work). Shine them onto a white wall so that the circles of light overlap. Where red and green overlap, what colour do you see? What about all three? (It works best with bright torches and strong colours, and it may not be perfect, so don't worry if your "white" looks a bit pink.)

**Colour guessing game.** With a grown-up, open any drawing program or website that has a colour picker that shows red, green and blue numbers. One player secretly makes a colour and reads out its three numbers; the other guesses what colour it is before looking.

**Your favourite colour.** Find your favourite colour in a colour picker and write down its RGB numbers. Is the red, green or blue number the biggest? Does that surprise you?

## Where this leads

Pictures with three bytes per pixel get big quickly, so in [[binary-and-data/squashing-data]] we learn ways to make them smaller. In [[web-pages]] you will use colour codes such as `#FF0000` to colour your own web pages. Later, [[data-representation/hexadecimal]] explains the letters A to F in colour codes, and [[data-representation/images]] uses RGB and colour depth to work out the size of real image files.

::: summary
- Every colour on a screen is a mix of **red, green and blue** light: an **RGB** colour.
- Each of the three is a number from **0** (off) to **255** (fully on), stored in one byte. A colour takes 3 bytes, 24 bits.
- Mixing light is not like mixing paint: red and green light make **yellow**, and all three make **white**. (0, 0, 0) is black.
- Smaller numbers make darker colours. Three equal numbers make a **grey**.
- There are 256 × 256 × 256 = **16,777,216** RGB colours.
- A colour picture needs 3 bytes for every pixel.
- Colour codes such as `#FF0000` write the three numbers as pairs: `00` is 0, `80` is 128 and `FF` is 255.
:::

## Exercises

::: exercise Name the colour {level=1}
What colour is (0, 0, 255)?

::: solution
Red off, green off, blue fully on: **blue**.
:::
:::

::: exercise Black and white {level=1}
Write the RGB numbers for black and for white.

::: solution
Black is all lights off: **(0, 0, 0)**. White is all lights fully on: **(255, 255, 255)**.
:::
:::

::: exercise How many numbers? {level=1 check="3"}
How many numbers does a computer store for the colour of one pixel in an RGB picture? (Enter the number.)

::: solution
**3**: one for red, one for green and one for blue.
:::
:::

::: exercise Red and blue {level=2}
What colour is (255, 0, 255)? And what about (128, 0, 128)?

::: solution
(255, 0, 255) is red and blue light fully on with no green: **magenta**, a bright pinky purple. (128, 0, 128) has the same mix at about half brightness, so it is a darker version of the same colour: **purple**.
:::
:::

::: exercise A small icon {level=2 check="300"}
An icon is 10 pixels by 10 pixels, with each pixel an RGB colour of 3 bytes. How many bytes does it need? (Enter the number.)

::: solution
10 × 10 = 100 pixels, and 100 × 3 = **300 bytes**.
:::
:::

::: exercise Which is darker? {level=2}
Which of these greys is darker: (50, 50, 50) or (200, 200, 200)? Explain.

::: solution
**(50, 50, 50)** is darker. Both are greys because the three numbers are equal, but in (50, 50, 50) every light is only a little on, so less light comes out of the pixel and it is closer to black (0, 0, 0). (200, 200, 200) is a light grey, closer to white.
:::
:::

::: exercise Sixteen million {level=3 check="16777216"}
Each of red, green and blue can be any whole number from 0 to 255. How many different colours is that? (Enter the number.)

::: solution
There are 256 choices for each of the three, so 256 × 256 × 256 = 65,536 × 256 = **16,777,216** colours.
:::
:::

::: exercise Colour codes {level=3}
What colours are `#00FFFF` and `#800000`?

::: solution
`#00FFFF`: red 00 (0), green FF (255), blue FF (255). Green and blue light together make **cyan**, a bright sky blue.

`#800000`: red 80 (128), green 0, blue 0. Red light at about half strength: a **dark red** (it is often called maroon).
:::
:::

::: exercise Bits in a picture {level=3 check="384"}
A picture is 4 pixels by 4 pixels and uses RGB colour. How many **bits** does it need? (Enter the number.)

::: solution
There are 4 × 4 = 16 pixels. Each pixel takes 3 bytes, which is 3 × 8 = 24 bits. So the picture needs 16 × 24 = **384 bits** (48 bytes). In black and white it would need only 16 bits.
:::
:::
