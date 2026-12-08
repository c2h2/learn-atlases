Think about a video call with a grandparent. You smile and wave, and far away your grandparent sees you smiling and waving. You say "Hello!", and they hear your voice. Then they talk, and you hear them and see them on your screen.

How did your smile and your voice get into the computer? And how did your grandparent's face and voice get out of it again? In [[computers-around-us/what-is-a-computer]] we learned that every computer takes things in and gives things out. In this lesson we meet all the different ways that happens.

## Input: getting information in {#sec-input}

::: definition Input {#def-input}
**Input** is information that goes into a computer. An **input device** is a part that lets information in.
:::

A **device** is a machine or a part of a machine that does one job. Here are some input devices, and what each one lets in.

| input device | what it lets in |
|---|---|
| keyboard | letters, numbers and other keys you press |
| mouse | where you point, and when you click |
| touch screen | where your finger touches |
| microphone | sounds, such as your voice |
| camera | pictures and videos |
| buttons | presses, like on a lift, a toy or a remote control |

A computer can also have **sensors**. A sensor is an input device that notices something by itself, without anybody pressing it: how warm it is, how bright it is, or whether something is moving. We meet sensors again in [[computers-around-us/hidden-computers]].

::: example Inputs on a video call {#ex-call-in}
On a video call, which input devices are working?

::: solution
The **camera** takes in pictures of you, so your grandparent can see you. The **microphone** takes in the sound of your voice. If you tap the screen to end the call, the **touch screen** is an input too.
:::
:::

## Output: getting results out {#sec-output}

::: definition Output {#def-output}
**Output** is information that comes out of a computer. An **output device** is a part that lets results out.
:::

| output device | what it gives out |
|---|---|
| screen | pictures, words and videos to look at |
| speaker or headphones | sounds to listen to |
| printer | words and pictures on paper |
| lights | a light that comes on, goes off or changes colour |
| motor | movement, like a toy car's wheels turning or a phone buzzing |

::: example Outputs on a video call {#ex-call-out}
On the same video call, which output devices are working?

::: solution
The **screen** shows your grandparent's face, and the **speaker** (or headphones) gives out their voice. Your grandparent's computer uses its own outputs to show *your* face and play *your* voice. So a video call needs inputs and outputs at both ends.
:::
:::

## A screen is made of dots {#sec-pixels}

Look very closely at a screen. A grown-up can help you use a magnifying glass. Can you see tiny dots? The pictures on a screen are made of thousands and thousands of tiny coloured squares, all packed close together.

::: definition Pixel {#def-pixel}
A **pixel** is one tiny dot of colour on a screen. Every picture on a screen is made of pixels.
:::

The pixels on a real screen are so small and so close together that your eyes see a smooth picture. Here is a picture with very big pixels, so you can see each one.

::: widget pixels
width: 8
height: 8
palette: white; red
image: 00000000; 01100110; 11111111; 11111111; 11111111; 01111110; 00111100; 00011000
view: none
caption: A heart made of 64 pixels: 8 across and 8 down. Click a pixel to change its colour from white to red or back again. Can you give the heart a white hole in the middle? Press Reset to get the heart back, or Clear to start a picture of your own.
:::

When the screen shows a picture, the computer tells every single pixel which colour to be. When the picture moves, the computer changes the colours of the pixels again, many times every second.

::: example Counting pixels {#ex-count}
How many pixels are red in the heart picture?

::: solution
We count row by row, from the top:

| row | red pixels |
|---|---|
| 1 | 0 |
| 2 | 4 |
| 3 | 8 |
| 4 | 8 |
| 5 | 8 |
| 6 | 6 |
| 7 | 4 |
| 8 | 2 |

Altogether 0 + 4 + 8 + 8 + 8 + 6 + 4 + 2 = **40** red pixels. The other 24 are white, and 40 + 24 makes all 64.
:::
:::

## Input, processing, output together {#sec-together}

Input goes in, the computer follows its program, and output comes out. Here is a tiny machine with two buttons and a lamp. The buttons are the input. The lamp is the output. The box in the middle follows a rule: "light the lamp only if **both** buttons are pressed."

::: widget gates
circuit: L = A AND B
labels: A=Your button; B=My button; L=Lamp
caption: Click the two buttons on the left to press them (1 means pressed, 0 means not pressed). The lamp on the right is the output: 1 means on. Can you make the lamp light up? Play it with a friend: each of you looks after one button. The table underneath lists every way to press the buttons.
:::

::: example A two-button game {#ex-game}
In the figure above, which way of pressing the buttons lights the lamp?

::: solution
Only when **your button and my button are both pressed**. With one button, or none, the lamp stays off. The buttons are inputs, the rule in the middle is the processing, and the lamp is the output. Some real machines work like this: a big machine in a factory may only start when the worker presses two buttons at once, one with each hand, so that both hands are safely out of the way.
:::
:::

Some devices do both jobs at once.

::: theorem Input, output or both {#thm-both}
If a device brings information **into** the computer, it is an input device. If it brings results **out** of the computer, it is an output device. A device that does both, like a **touch screen**, is an input device and an output device.
:::

::: proof
A touch screen *shows* you pictures, so it is an output device, like any screen. It also *feels* where your finger touches and sends that to the computer, so it is an input device too. A headset with headphones and a little microphone is the same: the headphones give out sound and the microphone takes it in.
:::

::: warning The screen is not the whole computer
Many people point at a screen and call it "the computer". But a screen is only an output device. On a desktop computer, the part that follows the programs is often inside a separate box. On a laptop, a tablet or a phone, the computer part is hidden inside, behind the screen. Turn off the screen and the computer can still be working; unplug the computer part and the screen has nothing to show.
:::

::: quiz
Is a microphone an input device or an output device?
- [x] input
- [ ] output
::: solution
A microphone takes sound **into** the computer, so it is an input device. A speaker is its partner: it gives sound **out**.
:::
:::

::: quiz
Which one is both an input device and an output device?
- [ ] a printer
- [ ] a keyboard
- [x] a touch screen
::: solution
A touch screen shows pictures (output) and feels your finger (input). A printer only gives out, and a keyboard only takes in.
:::
:::

::: intuition For the grown-up
Every device can be described by what flows in and what flows out, and naming these during the day builds the habit: "The remote's buttons are input; the TV picture is output." The pixel idea is worth a moment with a magnifying glass on a screen showing white: you can often see the separate red, green and blue parts of each pixel. Pixels come back in later courses, where children learn that a picture is stored as a list of numbers, one for each pixel's colour ([[binary-and-data]]).
:::

::: history
The first computers had no screens at all. People gave them input on **punched cards**: stiff cards with holes in them, where each hole stood for a number or a letter. Results came out printed on paper, or as patterns of little lights. Screens, mice and touch screens came much later. Today a single phone has a touch screen, cameras, microphones, speakers, a buzzing motor and lots of sensors, all in your hand.
:::

## Try it yourself

**Arms in, arms out.** A grown-up names a device. If it is an input device, pull both arms in towards you. If it is an output device, push both arms out. If it is both, do one arm in and one arm out! Try: keyboard, speaker, camera, printer, touch screen, microphone, headphones, mouse.

**Be a screen.** On squared paper, draw a box 5 squares across and 5 squares down. Colour some squares to make a face. Each square is one pixel. Can a grown-up copy your face if you tell them which squares to colour?

## Where this leads

In [[computers-around-us/mouse-keyboard-touch]] we practise using three input devices properly: the mouse, the keyboard and the touch screen. In [[computers-around-us/hidden-computers]] we find computers whose inputs are sensors and whose outputs are lights, beeps and motors.

::: summary
- **Input** is information going into a computer; **output** is results coming out.
- Input devices include the keyboard, mouse, touch screen, microphone, camera, buttons and sensors.
- Output devices include the screen, speakers and headphones, printer, lights and motors.
- A touch screen is both an input device and an output device.
- A screen is made of tiny dots of colour called **pixels**.
- The screen is only one part of a computer: an output device.
:::

## Exercises

::: exercise In or out? {level=1}
Say whether each one is an input device or an output device: keyboard, speaker, camera, printer.

::: solution
Keyboard: **input**. Speaker: **output**. Camera: **input**. Printer: **output**.
:::
:::

::: exercise Hear and speak {level=1}
Which device lets a computer hear you? Which device lets it talk to you?

::: solution
A **microphone** lets the computer hear you (input). A **speaker** or headphones let it talk to you (output).
:::
:::

::: exercise Pixels in a picture {level=1 check="64"}
The heart picture is 8 pixels across and 8 pixels down. How many pixels does it have altogether? (Enter the number.)

::: solution
**64**. There are 8 rows with 8 pixels in each. For the grown-up: children can count all the squares, or count in eights: 8, 16, 24, 32, 40, 48, 56, 64.
:::
:::

::: exercise The printer {level=2}
Mia says: "A printer is an input device, because you put paper into it." Is she right?

::: solution
No. The blank paper is not information. The printer takes results **out** of the computer and puts them on paper, so it is an **output** device. (A **scanner** is different: it takes pictures of a page and sends them into the computer, so it is an input device.)
:::
:::

::: exercise A game controller {level=2}
Some game controllers have buttons, and they also buzz in your hands when something happens in the game. Is the controller input, output or both?

::: solution
**Both.** The buttons send your presses into the computer (input). The buzzing is made by a small motor that the computer switches on (output).
:::
:::

::: exercise A smiley face {level=2 check="7"}
Here is a picture on a grid of 5 by 5 pixels. Each 1 is a black pixel and each 0 is a white pixel.

```text
0 0 0 0 0
0 1 0 1 0
0 0 0 0 0
1 0 0 0 1
0 1 1 1 0
```

How many black pixels are there? (Enter the number.)

::: solution
Row by row: 0, 2, 0, 2 and 3 black pixels. Altogether 0 + 2 + 0 + 2 + 3 = **7**. The two in row 2 are the eyes and the five in rows 4 and 5 make the smile.
:::
:::

::: exercise Lamp puzzle {level=3 check="3"}
Look at the two-button game in [[#ex-game]]. There are four ways to press the buttons: neither, just yours, just mine, or both. In how many of them is the lamp off? (Enter the number.)

::: solution
In **3** of them: neither, just yours, and just mine. The lamp is on only when both are pressed. You can check by clicking the rows of the table under the figure.
:::
:::

::: exercise Design a talking toy {level=3}
Away from the screen. Draw a toy robot that can listen to you, talk back, light up its eyes and roll across the floor. Label every input device and every output device.

::: solution
A good drawing has a **microphone** (input, to listen), perhaps a button or touch sensor (input), a **speaker** (output, to talk), **lights** in the eyes (output) and **motors** for the wheels (output). For the grown-up: ask your child what the toy's program might say, for example "when you hear 'hello', light up the eyes and say 'hello' back". That is input, processing and output together.
:::
:::
