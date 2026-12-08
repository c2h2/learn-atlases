Look at a photo of a dog running along a beach. In a fraction of a second you know it is a dog, roughly what breed, that it is running, that the sea is behind it and that it is probably having a good time. You did not decide to do any of this; it just happened.

Now think about what a computer receives when it "looks" at the same photo: a long list of numbers. A typical phone photo contains about 12 million tiny dots, and each dot is described by three numbers, so the computer is handed about 36 million numbers and nothing else. Somewhere in those numbers is a dog. How can a program find it?

For decades this was one of the hardest problems in computing. Since about 2012 it has become something phones do every day: unlocking with your face, searching your photos for "beach", reading the text on a sign, helping a car see the road. This chapter explains how. We start with how pictures become numbers, try the simplest possible way of recognising a picture (and see it fail), learn how a program spots **edges**, and then see how a learned system builds edges into shapes and shapes into objects — trained, like the classifier in [[ai-basics/training-a-classifier]], on many labelled examples. We end with the strange ways in which computer vision goes wrong.

## Pictures are grids of numbers {#sec-pixels}

::: definition Pixel and bitmap {#def-pixel}
A digital image is a rectangular grid of tiny squares called **pixels** (short for *picture elements*); an image stored this way is a **bitmap**. Each pixel has a single colour, stored as one or more numbers. In a **greyscale** image each pixel is one number for its brightness, usually from 0 (black) to 255 (white). In a **colour** image each pixel is usually three numbers, for the amount of **red**, **green** and **blue** light, each from 0 to 255.
:::

You may have met bitmaps in [[data-representation/images]], where the question was how many bits an image needs. Here the question is different: what can a program *do* with the numbers?

The simplest pictures have just two colours, written 0 for white and 1 for black. Here is a handwritten digit on a grid of 5 by 5 pixels.

::: widget pixels
image: 11110; 00010; 00100; 00100; 01000
palette: white; black
view: bits
caption: A handwritten digit on a 5 × 5 grid. For the computer, the picture *is* these 25 numbers, row by row: `11110`, `00010` and so on. Which digit do you see? Click pixels to turn it into a 1 or a 4, and watch the numbers change. A real digit-recognition system uses bigger grids — a famous collection of handwritten digits uses 28 × 28 = 784 pixels, each with 256 shades of grey.
:::

You see a 7 at once. The computer sees `11110 00010 00100 00100 01000`. Everything a vision system does starts from numbers like these.

::: example A photo as numbers {#ex-photo-numbers}
A small colour photo is 640 pixels wide and 480 pixels high. How many pixels does it have, and how many numbers does a computer store for it?

::: solution
The number of pixels is $640 \times 480 = 307\,200$. Each pixel of a colour image has three numbers (red, green, blue), so the computer stores $307\,200 \times 3 = 921\,600$ numbers.

So even a small photo is nearly a million numbers. If every number is a **feature**, as in [[ai-basics/training-a-classifier]], this one picture has nearly a million features — compared with the two features (speed and loudness) of our songs. That is part of why vision is hard, and why it needs so much data and computing power.
:::
:::

## Comparing pictures pixel by pixel {#sec-compare}

In [[ai-basics/training-a-classifier]] we classified a song by finding the most similar labelled song. We can try the same thing with pictures. Store one labelled example of each digit, and say a mystery picture is whichever stored digit it **differs from in the fewest pixels**.

::: example Nearest neighbour for digits {#ex-digit-nn}
This program stores a 0, a 1 and a 7, and compares each with the mystery digit from the figure above. What does it print, and what does it decide?

```python
zero  = ["01110", "10001", "10001", "10001", "01110"]
one   = ["00100", "01100", "00100", "00100", "01110"]
seven = ["11111", "00010", "00100", "01000", "01000"]
mystery = ["11110", "00010", "00100", "00100", "01000"]
for name, picture in [("0", zero), ("1", one), ("7", seven)]:
    different = 0
    for r in range(5):
        for c in range(5):
            if picture[r][c] != mystery[r][c]:
                different = different + 1
    print("Differences from", name, ":", different)
```

::: solution
Output:

```text
Differences from 0 : 12
Differences from 1 : 8
Differences from 7 : 3
```

The mystery picture is closest to the stored 7 (only 3 pixels differ), so it is classified as **7**.

How to read it: each picture is a **list** of five **strings**, one per row, so `picture[r]` is row number `r` (counting from 0) and `picture[r][c]` is the character in column `c` of that row — a `"0"` or a `"1"`. The two loops `for r in range(5):` and `for c in range(5):` visit all 25 positions, and `!=` means "is not equal to". The count `different` is the distance between the two pictures: the number of pixels that do not match. This is exactly the nearest-neighbour classifier, with "number of different pixels" as the distance.
:::
:::

This works on our tidy example. But try moving the digit. Here is a 1 written one column further to the right than the stored 1:

```text
stored 1    shifted 1
 00100       00010
 01100       00110
 00100       00010
 00100       00010
 01110       00111
```

To you, these are obviously the same digit. Running the same program on the shifted 1 gives

```text
Differences from 0 : 14
Differences from 1 : 10
Differences from 7 : 13
```

It still picks 1 — just — but the shifted 1 now differs from the stored 1 in 10 of its 25 pixels, almost as many as from the 7. Move it once more, make it a little bigger, tilt it or draw it with a thicker pen, and pixel-by-pixel comparison falls apart.

::: warning "The computer sees what I see"
A person sees a *thing*: a 1, a cat, a friend's face. The computer only has numbers, and numbers change completely when the thing moves a little, the light changes or the camera tilts — while the thing itself has not changed at all. A good vision system must give the **same** answer for pictures whose numbers are very **different** (the same cat in sunlight and in shadow), and **different** answers for pictures whose numbers are quite **similar** (a cat and a small fox). Comparing raw pixels does neither well. We need features that describe *shapes*, not individual pixels.
:::

## Finding edges {#sec-edges}

When you look at a drawing, much of what you recognise is in its outlines. An outline in a picture is where the brightness changes suddenly — from a dark object to a light background, say.

::: definition Edge {#def-edge}
An **edge** in an image is a place where the brightness (or colour) changes sharply between neighbouring pixels. Edges usually mark the outlines of objects, the boundaries between surfaces, and the lines and corners inside a shape.
:::

To find edges, a program can compare each pixel with its neighbour. A small difference means "same surface"; a large difference means "edge here".

::: algorithm Finding vertical edges {#alg-edges}
```text
for each row of the image:
    for each pair of neighbouring pixels in the row (left, right):
        change ← the size of (right − left), ignoring any minus sign
        if change > threshold:  mark an edge between them
        otherwise:              mark no edge
```
:::

Comparing pixels across a row finds edges that run *up and down* (vertical edges). Comparing each pixel with the one below it finds edges that run *across*. Together they find outlines in every direction.

::: widget tracer
code: row = [20, 20, 25, 200, 210, 205] | for i in range(len(row) - 1): |     change = abs(row[i + 1] - row[i]) |     print(i, "to", i + 1, ":", change)
vars: i; change
caption: One row of a greyscale photo: three dark pixels (about 20), then three light ones (about 200). Step through: `row[i]` is the pixel at position `i` and `row[i + 1]` is the one to its right; `abs` removes any minus sign. Small changes (0, 5, 10) are just the natural graininess of a photo. The one big change, 175 between positions 2 and 3, is the edge. Where would the edge be if the row were reversed?
:::

::: example An edge map {#ex-edge-map}
This program finds the vertical edges in a small greyscale picture of a light square on a dark background, marking an edge with `|` and no edge with `.`. What does it print?

```python
image = [[10, 10, 10, 10, 10, 10],
         [10, 10, 200, 200, 10, 10],
         [10, 10, 200, 200, 10, 10],
         [10, 10, 200, 200, 10, 10],
         [10, 10, 10, 10, 10, 10]]
for row in image:
    line = ""
    for i in range(len(row) - 1):
        if abs(row[i + 1] - row[i]) > 50:
            line = line + "|"
        else:
            line = line + "."
    print(line)
```

::: solution
Output:

```text
.....
.|.|.
.|.|.
.|.|.
.....
```

The image is a list of five rows, each a list of six brightness values. For each row, the program builds a string `line` one character at a time: `|` where neighbouring pixels differ by more than 50, `.` otherwise. A row of 6 pixels has 5 neighbouring pairs, so each line has 5 characters.

The top and bottom rows are all dark, so no edges. In the middle rows the brightness jumps from 10 to 200 between the 2nd and 3rd pixels (the left side of the square) and drops from 200 to 10 between the 4th and 5th (the right side). The program has found the two vertical sides of the square. To find its top and bottom, it would compare each pixel with the one *below* it instead.
:::
:::

Edges are much better features than raw pixels. If the lights in the room get brighter, every pixel's number goes up, but the *differences* between neighbours — the edges — stay in the same places. And an edge map throws away most of the numbers (all the "nothing happening here" pixels) and keeps the outline, which is what carries the shape.

::: quiz
A row of a greyscale image is `[90, 92, 91, 30, 31, 140]`. Using a threshold of 50, between which positions (counting from 0) are there edges?
- [ ] only between 2 and 3
- [x] between 2 and 3, and between 4 and 5
- [ ] between 0 and 1, and between 1 and 2
- [ ] there are no edges
::: solution
The changes are $|92 - 90| = 2$, $|91 - 92| = 1$, $|30 - 91| = 61$, $|31 - 30| = 1$, $|140 - 31| = 109$. Two are above 50: between positions 2 and 3 (light to dark) and between 4 and 5 (dark to very light). Edges count whether the brightness goes up or down, which is why we ignore the minus sign.
:::
:::

## From edges to objects {#sec-objects}

Edges are only the start. A face is not just edges: it is edges arranged into eyes, a nose and a mouth, in the right places relative to each other. Modern vision systems recognise objects by building up patterns in **layers**:

1. The first layer finds small, simple patterns in every part of the picture: edges in different directions, spots, patches of colour.
2. The next layer combines those into slightly bigger patterns: corners, curves, stripes, textures such as fur or brick.
3. Later layers combine those into parts — an eye, a wheel, a leaf, the letter "A".
4. The last layer combines parts into whole objects and gives a score for each class: "dog 0.91, wolf 0.06, cat 0.02 …".

Each layer is made of many small **detectors**. A detector looks at a small patch of the layer below — for the first layer, a few pixels by a few pixels — and gives a large number when the patch contains its pattern. Our edge finder was a very simple detector, "right pixel minus left pixel". The *same* detector is slid over every position in the image, so a vertical edge is found wherever it is. That is what solves the shifting problem: a 1 moved one column to the right still has the same edges, just in a different place, and later layers can learn not to care exactly where.

The key difference from our edge finder is that **nobody designs the detectors**. The system is a **neural network**: thousands or millions of detectors, each made of adjustable numbers. At first the numbers are random, and so are the answers. During training the network is shown a labelled picture, it gives its answer, and every adjustable number is nudged a tiny amount in the direction that would have made the right answer a little more likely. Repeat for millions of pictures, many times over, and the detectors gradually turn into useful pattern-finders. When researchers look inside trained networks, the first-layer detectors usually turn out to be edge and colour detectors very like the ones people designed by hand — the network discovered them for itself, because they are useful. How the nudging works is explained in [[ai-and-machine-learning/neural-networks]].

::: theorem What a trained image classifier can know {#thm-what-it-knows}
A learned image classifier can only recognise the classes it was trained on, and only in the kinds of picture it was trained with. It picks up **whatever patterns in its training pictures best predict the labels** — whether or not those are the patterns a person would use.
:::

::: proof
Training adjusts the network's numbers to make its answers match the labels of the training pictures, and nothing else. If there is no class "giraffe" among the labels, no output can ever say "giraffe": shown a giraffe, the network will give the best-scoring class it has, perhaps "horse", often with high confidence. And if some pattern — a background, a watermark, the lighting — happens to go with one label in most training pictures, using it lowers the training error just as well as using the object itself, so the network may come to rely on it. Nothing in the training tells it which patterns are the "real" reason.
:::

::: example Training a recogniser {#ex-train-recogniser}
A wildlife charity wants a classifier that recognises five kinds of animal in photos from hidden cameras at night: badger, fox, deer, hedgehog and "empty" (no animal). Describe the training data it needs, and say what could go wrong.

::: solution
**Training data:** many thousands of camera photos, each labelled by a person with one of the five classes. They should be like the photos the system will really see: taken at night by the same kind of camera, with animals at every distance and angle, partly hidden behind leaves, blurred by movement, in rain and in fog. Many photos should be "empty", because most real photos are. A **test set** of photos taken at *different* camera sites should be kept aside.

**What could go wrong:**

- An animal that is not one of the five (a cat, say) will be labelled as one of them, because the classifier has no other choice. Adding an "other animal" class helps.
- If most of the deer photos come from one camera with a particular tree in view, the classifier may learn "this tree means deer" and fail elsewhere — testing at new sites would show this.
- If the hedgehog photos are few, it will recognise hedgehogs badly. Each class needs plenty of examples.
- Labelling is slow, and people make mistakes too: a blurry photo labelled "fox" that is really a badger teaches the classifier the wrong thing.
:::
:::

Real image classifiers are trained on enormous collections. To make them cope with tilted, shifted and differently lit pictures, trainers also make extra examples from each picture: flipped left to right, slightly rotated, zoomed, brightened or darkened — all keeping the same label. A cat flipped in a mirror is still a cat, and the classifier learns that.

## Why seeing is hard, and how it goes wrong {#sec-hard}

Even with all this, computer vision fails in ways that a person would not.

**Shortcuts.** In a well-known experiment, researchers deliberately trained a classifier to tell wolves from husky dogs using photos in which every wolf was standing in snow and every husky was not. It scored well on similar photos — and then a tool that highlights which pixels a classifier relied on showed that it was mostly looking at the snow. It had learned "snow means wolf". The researchers built it on purpose to show the problem, but real systems have made the same kind of mistake by accident: a medical image classifier that learned to spot the marker written on images from one hospital, rather than the illness.

**Unfamiliar situations.** A system trained on photos taken in daylight may fail at dusk; one trained on pictures of objects the right way up may fail on an upside-down one. A self-driving car's vision system must cope with snow on road signs, sun glare, and a person in a costume.

**Tiny changes.** Researchers have shown that changing pixels by amounts too small for a person to notice — carefully chosen — can make a classifier change its answer completely, say from "panda" to "gibbon", with high confidence. A few stickers placed on a stop sign have made experimental systems read it as a different sign. Engineers now test vision systems against such tricks, but it shows that the network is not seeing the way we do.

**Unfairness.** If some groups of people are rare in the training photos, a face system will usually work worse for them. The next chapter, [[ai-basics/ai-mistakes-and-bias]], looks at this in detail.

::: example Spotting a shortcut {#ex-shortcut}
A class trains a classifier to tell apples from oranges, using 50 photos of each. All the apple photos were taken on a wooden table, and all the orange photos on a white plate. It gets 100% of the test photos right. Then someone photographs an apple on a white plate, and it says "orange". Explain what happened, and how to make a better training set.

::: solution
The background (wood or white plate) predicted the label perfectly in the training photos, and it is much easier to detect than the difference between an apple and an orange — a large patch of brown grain or white is very obvious in the numbers. So the classifier learned "white plate means orange". The test photos were taken the same way, so the test did not reveal the shortcut: the test set had the same flaw as the training set.

Better training data: photograph both fruits on the **same** range of backgrounds (tables, plates, hands, grass), in different light, from different angles, so the background no longer predicts the label and the only reliable clue is the fruit itself. Then test with photos taken in **new** places.
:::
:::

::: quiz
An image classifier was trained on 1000 classes of everyday objects, but "giraffe" was not one of them. What happens when it is shown a photo of a giraffe?
- [ ] It says "I don't know".
- [ ] It learns the new class "giraffe" from that one photo.
- [x] It gives whichever of its 1000 classes scores highest, possibly with high confidence.
- [ ] It crashes.
::: solution
A classifier can only answer with the classes it was trained on, so it gives the best-scoring of those — perhaps "horse" or "deer". Unless its designers specially trained it to recognise "none of these", it has no way to say so, and its confidence score can still be high. A classifier's confidence is not the same as being right.
:::
:::

::: history
In 2009 a team led by the computer scientist **Fei-Fei Li** presented **ImageNet**, a collection that grew to more than 14 million photos labelled by people with what they show, in thousands of categories. Labelling was done by thousands of online workers paid per task. From 2010 a yearly competition asked programs to classify ImageNet photos into 1000 categories. In 2012 a neural network built by **Alex Krizhevsky**, **Ilya Sutskever** and **Geoffrey Hinton**, trained for days on graphics chips (made for video games), made far fewer mistakes than any earlier entry. Within a few years almost every vision system used neural networks, and by 2015 the best entries made fewer mistakes on this test than a researcher who had practised labelling the same kind of photos — though, as this chapter shows, doing well on one test is not the same as seeing like a person. Later checks found mistakes and offensive labels among ImageNet's own categories of people, which were removed: a reminder that training data are made by people, with people's errors.
:::

## Where this leads

Learning from labelled pictures has the same strengths and weaknesses as learning from any examples, and [[ai-basics/ai-mistakes-and-bias]] looks at how gaps in the pictures become unfair results. The same "layers of learned detectors" idea is used for sound and, with words instead of pixels, for language: [[ai-basics/chatbots-and-language]] is next. At stage 4, [[ai-and-machine-learning/neural-networks]] builds the artificial neuron and a small network in Python, and explains how the numbers are nudged during training. The pixel grids themselves are covered in [[data-representation/images]].

::: summary
- A digital image is a grid of **pixels**, each stored as numbers: one brightness from 0 to 255 for greyscale, three (red, green, blue) for colour. A photo is millions of numbers.
- Comparing pictures **pixel by pixel** (nearest neighbour) works only for tidy pictures; a small shift changes many pixels while the object stays the same.
- An **edge** is a sharp change in brightness between neighbouring pixels. Edges show outlines and stay put when the lighting changes, so they are better features than raw pixels.
- Modern vision systems are **neural networks** with **layers** of small detectors — edges, then textures and parts, then objects — slid over the whole image. The detectors are **learned** from many labelled pictures, not designed.
- A trained classifier knows only its training **classes** and kinds of picture, and uses **whatever patterns predict the labels**, including shortcuts like backgrounds.
- Vision fails on unfamiliar situations, shortcuts, tiny deliberate changes and groups under-represented in training data. Its confidence is not proof that it is right.
:::

## Exercises

::: exercise Counting numbers {level=1 check="49152"}
A colour picture is 128 pixels wide and 128 pixels high. How many numbers does the computer store for it (three per pixel)? (Enter the number.)

::: solution
Pixels: $128 \times 128 = 16\,384$. Numbers: $16\,384 \times 3 = $ **49 152**.
:::
:::

::: exercise Read the bitmap {level=1}
A 5 × 5 black-and-white image has the rows `00100`, `01010`, `10001`, `11111`, `10001` (1 = black). Draw it on squared paper. Which capital letter is it?

::: solution
```text
..#..
.#.#.
#...#
#####
#...#
```

It is the letter **A**: a point at the top, two sloping sides, and a crossbar in the fourth row.
:::
:::

::: exercise Count the differences {level=1 check="2"}
In how many pixels do the 3 × 3 images with rows `010`, `111`, `010` and `010`, `110`, `011` differ? (Enter the number.)

::: solution
Row 1: `010` and `010` are the same. Row 2: `111` and `110` differ in the last pixel (1 difference). Row 3: `010` and `011` differ in the last pixel (1 difference). Total: **2**.
:::
:::

::: exercise Edges by hand {level=2}
A row of a greyscale image is `[200, 198, 60, 58, 61, 190, 195]`. Work out the change between each pair of neighbouring pixels and, with a threshold of 50, write the edge line using `|` and `.` as in [[#ex-edge-map]].

::: solution
The changes are $|198 - 200| = 2$, $|60 - 198| = 138$, $|58 - 60| = 2$, $|61 - 58| = 3$, $|190 - 61| = 129$, $|195 - 190| = 5$. Two are above 50, so the edge line is

```text
.|..|.
```

The row is light, then a dark stretch three pixels wide, then light again — perhaps a dark pole in front of a pale wall. The two edges are its left and right sides.
:::
:::

::: exercise Which digit? {level=2}
Using the stored digits of [[#ex-digit-nn]], how many pixels does the picture with rows `01110`, `10001`, `10001`, `10001`, `01100` differ from the stored 0, the stored 1 and the stored 7? Which digit does the nearest-neighbour method choose?

::: solution
Compare row by row (row 1 to row 5).

- **0** (`01110 10001 10001 10001 01110`): only the last row differs, `01100` against `01110`: **1** difference.
- **1** (`00100 01100 00100 00100 01110`): row 1, `01110`/`00100`: 2; row 2, `10001`/`01100`: 4; row 3, `10001`/`00100`: 3; row 4: 3; row 5, `01100`/`01110`: 1. Total **13**.
- **7** (`11111 00010 00100 01000 01000`): row 1, `01110`/`11111`: 2; row 2, `10001`/`00010`: 3; row 3: 3; row 4, `10001`/`01000`: 3; row 5, `01100`/`01000`: 1. Total **12**.

It chooses **0**, with only 1 pixel different — a 0 with a small gap at the bottom right.
:::
:::

::: exercise Horizontal edges {level=2}
The program in [[#ex-edge-map]] finds vertical edges by comparing each pixel with the one to its right. Which pairs of pixels would you compare to find **horizontal** edges, such as the top and bottom of the square, and where in the square's picture would you find them?

::: solution
Compare each pixel with the pixel **directly below** it — in row $r$ and row $r + 1$, the same column. In the square's picture, rows 1 and 2 (counting from 1) differ in the 3rd and 4th columns (10 above 200), which is the top edge; rows 4 and 5 differ in the same columns (200 above 10), which is the bottom edge. Every other pair of rows is the same in every column, so there are no other horizontal edges. Combining the two edge maps gives the whole outline of the square.
:::
:::

::: exercise The cat detector that wasn't {level=3}
A student trains a classifier to tell photos of their cat from photos of other things. The cat photos were all taken indoors in the evening, and most of the other photos are of the garden in daytime. It scores 98% on a test set taken in the same way. Give two reasons why it might fail on new photos, and design a better training and test set.

::: solution
**Reasons it might fail:**

1. **A shortcut.** Indoor evening light (warm, yellowish, dim) predicts "cat" almost perfectly in the training data, and is much easier to detect than the cat itself. The classifier may have learned "dim yellow picture means cat", so it might call a picture of an empty sofa "cat" and miss the cat in the garden.
2. **A test set with the same flaw.** The test photos were taken the same way, so the 98% only shows it works on that kind of photo; it says nothing about the cat in daylight or other things indoors.

(Also: only one cat was used, so it may not recognise other cats; and "other things" is a vague class.)

**Better data:** photograph the cat indoors and outdoors, in daylight and evening light, from different angles and distances; photograph *other* things — including the empty sofa and other cats if the goal is "my cat" — in the same places and light. Keep aside a test set taken on different days and in rooms or places not used for training. Then a high test score would mean much more.
:::
:::

::: exercise Same object, different numbers {level=3}
Explain, using the idea that a picture is a grid of numbers, why each of these changes makes recognition harder for a pixel-by-pixel method: (a) the room lights are dimmed; (b) the object moves to the left; (c) the object is further from the camera. Then say which of the three an **edge** map helps with, and why.

::: solution
(a) **Dimmed lights:** every pixel's brightness number goes down, so almost every pixel differs from the stored picture, even though nothing has moved. (b) **Moved left:** the object's pixels are now in different columns, so they no longer line up with the stored picture; as the shifted 1 showed, many pixels differ. (c) **Further away:** the object covers fewer pixels and its shape is squeezed into a smaller area, so the pattern of numbers has a different size as well as position.

An edge map helps most with **(a)**: dimming lowers the bright and dark sides of an edge together, so the large *difference* between them is still there in the same place (as long as the light is not so dim that everything is black). For (b) and (c) the edges move or shrink too, so more is needed — detectors slid across every position of the image help with (b), and training on pictures at many sizes helps with (c).
:::
:::
