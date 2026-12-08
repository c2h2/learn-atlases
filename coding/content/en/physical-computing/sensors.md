When it gets dark, street lights switch themselves on. A phone turns its picture round when you turn it sideways. A heating system switches the boiler off when the room is warm enough. Nobody presses a button: each of these gadgets **measures** something about the world, compares the measurement with a number, and decides what to do.

The micro:bit can do the same. It can measure how bright it is, how warm it is, which way it is tilted, whether it is being shaken and which way it is facing. In this chapter we read these sensors, show their readings on the display, and use **thresholds** to make decisions: a night light, a thermometer, a dice you shake and a compass. It builds on [[physical-computing/buttons-and-inputs]] and on the sensing blocks you used in [[scratch-programming/sensing-and-input]].

## Readings: sensors give numbers {#sec-readings}

Remember from [[physical-computing/microcontrollers#def-sensor]] that a **sensor** is an input that measures something and turns it into a number. In MakeCode, each sensor is a **round reporter block** in the Input group. You put it wherever a number can go.

::: definition Reading {#def-reading}
A **reading** is the number a sensor gives at one moment. Each time the program uses a sensor block, the sensor measures again, so the reading can be different every time.
:::

| block | what it measures | numbers you will see |
|---|---|---|
| `light level` | how bright it is on the LED side of the board | 0 (dark) to 255 (very bright) |
| `temperature (°C)` | how warm the board is, in degrees Celsius | about 20 in a classroom |
| `acceleration (mg) x` (also y, z) | the pull on the board in one direction: tilting and shaking | about −1000 to 1000 when tilted; more when shaken |
| `compass heading (°)` | which way the top of the board points | 0 (north) to 359 |
| `sound level` | how loud it is (micro:bit V2 only) | 0 (quiet) to 255 (loud) |

The micro:bit has no separate light sensor: it measures light with its **LEDs**, which can work backwards and notice light falling on them. The temperature sensor is inside the processor chip, so it measures how warm the chip is. That is usually close to the air around it, but it can read a little high if the board has been in a warm hand.

Why does light level stop at 255? Because the reading is stored in one **byte**, 8 bits. The biggest number 8 bits can hold is 255.

::: widget binary
bits: 8
value: 255
hex: false
caption: The light level is stored in 8 bits. With every bit switched on, the number is 255, the brightest reading. Switch bits off to see smaller readings. Which bits would you switch on to make a dim reading of 20?
:::

::: example Showing a reading {#ex-show}
What does this program do? How would you use it to find out how bright your room is?

```text
forever
  show number light level
  pause (ms) 500
```

::: solution
Twice a second (a little slower, because numbers with two or three digits take time to scroll), the micro:bit measures the light and shows the reading. Cover the LEDs with your hand and the number drops towards 0; shine a torch on it and it climbs towards 255.

To find out how bright your room is, run it, hold the board still and read off several numbers. Write them down. This is the first step of every sensor project: **look at the real readings before you write the decision**. In the simulator, a slider on the drawing of the board sets the light level; on a real board, the readings depend on your room.
:::
:::

Scrolling numbers are slow to read. For a quick picture, the Led group has `plot bar graph of light level up to 255`, which lights more LEDs, from the bottom up, the bigger the number: all 25 at 255, none at 0. It works for any sensor if you change the "up to" number.

## Deciding with a threshold {#sec-threshold}

A night light should switch on when it is **dark**. But the sensor does not say "dark": it says a number such as 23. So we choose a number that divides dark from light.

::: definition Threshold {#def-threshold}
A **threshold** is a number we choose to divide one kind of reading from another. The program compares each reading with the threshold, for example `light level < 60`, and the answer, true or false, decides what to do.
:::

::: example A night light {#ex-night-light}
Write a program that lights the whole display when it is dark (light level below 60) and switches it off otherwise.

::: solution
```text
forever
  if light level < 60 then
    show leds
      # # # # #
      # # # # #
      # # # # #
      # # # # #
      # # # # #
  else
    clear screen
  pause (ms) 1000
```

Once a second, the program reads the light level. If the reading is below 60, the display lights up; otherwise it goes dark. The `forever` loop keeps checking, so the light comes on by itself in the evening and goes off in the morning. The pause means we check once a second, which is plenty for a night light.
:::
:::

Here is the same decision as a flowchart, for four readings taken one after another.

::: widget flowchart
nodes: s,start,Start; c,process,n = 0; d,decision,n < 4?; a,io,Input light; k,decision,light < 60?; y,io,Output "on"; f,io,Output "off"; i,process,n = n + 1; e,stop,Stop
edges: s>c>d; d>a,Yes; a>k; k>y,Yes; k>f,No; y>i; f>i; i>d; d>e,No
inputs: 200; 90; 40; 15
caption: Four light readings, as the evening gets darker: 200, 90, 40 and 15. Step through and watch the output. At which reading does the night light first switch on? A real night light goes round for ever; here `n` stops the flowchart after four readings.
:::

How should we choose the threshold? Not by guessing. Light levels depend on the room, the weather and where the board sits.

::: algorithm Choosing a threshold {#alg-threshold}
1. Show the readings on the display ([[#ex-show]]).
2. Put the board in the first situation (for example, dark) and write down several readings.
3. Put it in the second situation (for example, normal room light) and write down several readings.
4. Find the **highest** reading of the low group and the **lowest** reading of the high group.
5. Choose a threshold **halfway** between them: add the two numbers and divide by 2.
6. Test the gadget in both situations. If it gets it wrong, take more readings and choose again.
:::

::: example Readings in Lily's bedroom {#ex-lily}
Lily records these light levels. With the curtains closed and the light off: 12, 18, 9, 15. With the light on: 140, 165, 152, 147. What threshold should she use?

::: solution
The highest "dark" reading is 18. The lowest "light" reading is 140. Halfway between them:

$$(18 + 140) \div 2 = 158 \div 2 = 79$$

So Lily uses `light level < 79`. Every dark reading she saw is well below 79 and every light reading is well above it. Choosing the middle leaves room for readings she has not seen yet, such as a slightly brighter dark night or a dull afternoon.
:::
:::

In the figure, the curve shows a model of the light level outside over one day (hours across, 0 = midnight), and the straight line is the threshold.

::: widget plot
f: clamp(300*sin(pi*(x - 6)/12), 0, 255); t
x: 0, 24
y: 0, 270
sliders: t=60:10:250:5
labels: \text{light level}; \text{threshold } t
caption: Where the curve is below the threshold line, the night light is on. Move the slider. With t = 60, the light goes off at about 6:45 in the morning and on at about 17:15 in the evening. With t = 200, how much earlier in the evening does it switch on? Why might a very high threshold be a bad idea on a cloudy day?
:::

::: warning Readings wobble
Real readings jump about, even when nothing seems to change: 61, 58, 63, 59, 62. If the threshold is 60 and the room is just around that level, the night light flickers on, off, on, off. Two things help. First, choose the threshold far from the readings you normally see, using [[#alg-threshold]]. Second, do not check too often: a pause in the loop means one wobble cannot flicker the light many times a second. (The last exercise of this chapter shows a cleverer fix with **two** thresholds.)
:::

::: quiz
A night light uses `if light level < 60 then` light up, `else` clear screen. The reading is exactly 60. Is the light on?
- [ ] yes
- [x] no
::: solution
`60 < 60` is false: 60 is not less than itself. So the `else` part runs and the light is off. A reading of 59 would switch it on. Always test the value **on** the threshold, because that is where `<` and `≤` give different answers.
:::
:::

## Temperature {#sec-temperature}

::: example A three-way thermometer {#ex-thermometer}
Write a program that shows a snowflake-like picture when the temperature is below 15 °C, a sun-like picture when it is above 25 °C, and a smiley in between. What does it show at 14, 15, 25 and 26 °C?

::: solution
```text
forever
  if temperature (°C) < 15 then
    show leds
      . . # . .
      # . # . #
      . # # # .
      # . # . #
      . . # . .
  else
    if temperature (°C) > 25 then
      show leds
        # . # . #
        . # # # .
        # # # # #
        . # # # .
        # . # . #
    else
      show icon ☺
  pause (ms) 5000
```

The first picture is a snowflake and the second a sun with rays; draw your own if you like. The **decisions** are what matter here:

| °C | < 15? | > 25? | shows |
|---|---|---|---|
| 14 | yes | (not asked) | snowflake |
| 15 | no | no | smiley |
| 25 | no | no | smiley |
| 26 | no | yes | sun |

15 and 25 both count as "comfortable", because `<` and `>` do not include the number itself. Temperature changes slowly, so checking every 5 seconds is enough.
:::
:::

## Movement and direction {#sec-movement}

The **accelerometer** feels the pull of gravity and any push or shake. Lying flat and still, the board feels gravity pulling straight down through it. Tilt it, and some of that pull goes sideways, along x (left to right) or y (top to bottom). Shake it, and the readings jump wildly.

MakeCode turns common movements into events, so you do not need the numbers at all: `on shake`, `on tilt left`, `on tilt right`, `on logo up`, `on logo down`, `on screen up`, `on screen down` and `on free fall` (all in one block, chosen from its menu).

::: example A shaking dice {#ex-dice}
Make an electronic dice: shake the micro:bit and it shows a number from 1 to 6.

::: solution
```text
on shake
  show number (pick random 1 to 6)
```

Every shake picks a new random number from 1 to 6 and shows it. Each number comes up about one time in six. If you shake for a long time the event may run several times, and the number changes each time; that is like a dice rolling, and it stops when you stop shaking.
:::
:::

For finer control, use the readings. `acceleration (mg) x` is close to 0 when the board is level from left to right, and moves towards 1000 or −1000 as you tilt it further to one side or the other. (Show it on the display and tilt the board to see which side gives which sign.) mg stands for *milli-g*, thousandths of the pull of gravity.

::: example A spirit level {#ex-level}
Make a builder's spirit level: a tick when the board is level from left to right, a cross when it is tilted.

::: solution
```text
forever
  if absolute of (acceleration (mg) x) < 100 then
    show icon ✓
  else
    show icon ✗
```

`absolute of` (from the Math group) removes the minus sign: the absolute value of −250 is 250, and of 250 is also 250. So the condition is true when x is between −100 and 100, whichever way the board leans. Make 100 smaller for a fussier spirit level and bigger for a more forgiving one.
:::
:::

The **compass** gives `compass heading (°)`: 0 when the top of the board points north, 90 east, 180 south and 270 west. The first time a program uses it, the micro:bit asks you to **calibrate** it: a message asks you to tilt the board until every LED is lit. Keep the board away from magnets and large metal objects, which confuse it.

::: example Which way is north? {#ex-compass}
Write a program that shows N, E, S or W for the direction the board points. Which letter does it show for headings of 10, 100, 200 and 300?

::: solution
Each letter covers a quarter of the circle, centred on its direction: north from 315 round to 44, east 45 to 134, south 135 to 224 and west 225 to 314.

```text
forever
  if compass heading (°) < 45 or compass heading (°) ≥ 315 then
    show string "N"
  else
    if compass heading (°) < 135 then
      show string "E"
    else
      if compass heading (°) < 225 then
        show string "S"
      else
        show string "W"
```

10 → **N** (less than 45). 100 → **E**. 200 → **S**. 300 → **W**. North needs `or`, because the north quarter crosses 0: it is made of headings just below 360 and just above 0.
:::
:::

::: quiz
Which block is best for a "magic 8 ball" that gives an answer when you shake it?
- [x] `on shake`
- [ ] `light level`
- [ ] `compass heading (°)`
- [ ] `temperature (°C)`
::: solution
Shaking is detected by the accelerometer, and MakeCode turns it into the `on shake` event. The other blocks measure light, direction and temperature.
:::
:::

::: history
Accelerometers like the micro:bit's became tiny and cheap in the 1990s and 2000s, first for cars, where they notice a crash and set off the airbags. In 2006 Nintendo's Wii Remote used one to let players swing a pretend tennis racket or bowling ball, and the first iPhone, in 2007, used one to turn its picture round when the phone was turned on its side. Today almost every phone, smartwatch and fitness tracker contains an accelerometer, and a step counter is a program that counts the little jolts of each step.
:::

## Try it yourself

**A sensor diary.** Program the micro:bit to show the light level when you press A and the temperature when you press B. Take readings in five places at home or school: by a window, in a cupboard, under a desk, outside (if allowed), near a radiator. Write them in a table. Which place was brightest? Warmest? Use your table to choose a threshold for a gadget that notices when a cupboard door is opened.

**Tilt to steer.** Use `on tilt left` and `on tilt right` to move a single lit LED along the bottom row: keep its column in a variable, change it by −1 or 1, and stop it going below 0 or above 4. You have made the controller for a falling-objects game!

## Where this leads

Sound from the micro:bit V2's microphone is a sensor too; in [[physical-computing/sound-and-music]] the board makes sounds of its own. In [[physical-computing/building-a-gadget]] sensors, thresholds and testing with real readings come together in a project. Measuring the world and analysing the numbers is the subject of [[working-with-data]], and the way computers store numbers in bits is in [[binary-and-data/bits-and-bytes]].

::: summary
- A sensor block gives a **reading**: a number that may be different every time it is measured.
- The micro:bit measures **light level** (0–255, using its LEDs), **temperature** in °C, **acceleration** in x, y and z, **compass heading** (0–359) and, on the V2, **sound level**.
- Show readings on the display, or with `plot bar graph of`, **before** deciding on numbers in your program.
- A **threshold** divides one kind of reading from another. Choose it halfway between the highest low reading and the lowest high reading, then test.
- Readings wobble: keep thresholds away from normal readings, and do not check more often than needed.
- `on shake`, `on tilt left` and the other movement events detect gestures without any numbers.
- Test the values exactly **on** a threshold: `<` and `>` do not include the number itself.
:::

## Exercises

::: exercise Darker or lighter? {level=1}
One light reading is 20 and another is 200. Which was taken in the darker place? Which reading might come from a board in sunshine by a window: 5, 90 or 250?

::: solution
**20** is darker: smaller light levels mean less light. In sunshine the reading would be close to the top of the range, so **250**.
:::
:::

::: exercise On the threshold {level=1}
A night light uses `if light level < 60 then` light up, `else` clear the screen. Is the light on or off for readings of 59, 60 and 61?

::: solution
59: `59 < 60` is true, so **on**. 60: `60 < 60` is false, so **off**. 61: false, **off**.
:::
:::

::: exercise A dice for a bigger game {level=1}
Change the shaking dice in [[#ex-dice]] so that it gives numbers from 1 to 12. Which numbers can it now show that it could not before?

::: solution
```text
on shake
  show number (pick random 1 to 12)
```

It can now show 7, 8, 9, 10, 11 and 12. (Two-digit numbers scroll across.)
:::
:::

::: exercise Choose the threshold {level=2 check="98"}
A gadget must tell whether a box lid is closed (dark inside) or open. With the lid closed, the readings were 25, 31, 22, 28. With it open, 180, 165, 172. Using [[#alg-threshold]], what threshold should the program use? (Enter the number.)

::: solution
The highest "closed" reading is 31. The lowest "open" reading is 165. Halfway: $(31 + 165) \div 2 = 196 \div 2 = 98$. The program uses `light level < 98` for "closed" (or `light level ≥ 98` for "open").
:::
:::

::: exercise Thermometer readings {level=2}
Using the thermometer in [[#ex-thermometer]], what does the display show at 8 °C, 20 °C and 31 °C? Ben says that at 25 °C it shows the sun. Is he right?

::: solution
8 °C: below 15, the snowflake. 20 °C: neither below 15 nor above 25, the smiley. 31 °C: above 25, the sun. Ben is **not** right: `25 > 25` is false, so at 25 °C it shows the smiley. The sun appears from 26 °C.
:::
:::

::: exercise Compass letters {level=2}
Using the compass program in [[#ex-compass]], which letter is shown for headings of 44, 45, 314, 315 and 350?

::: solution
44 → **N** (less than 45). 45 → **E** (not less than 45, not 315 or more, but less than 135). 314 → **W** (not less than 45, not 315 or more, not less than 135 or 225). 315 → **N** (315 or more). 350 → **N**. These boundary headings are the ones to test.
:::
:::

::: exercise The fridge alarm {level=3 check="8"}
A fridge has a light inside that comes on when the door opens. Ama puts a micro:bit in the fridge with this program. It reads the light once a second.

```text
on start
  set open to 0

forever
  if light level > 30 then
    change open by 1
  else
    set open to 0
  if open ≥ 3 then
    show icon ✗
  else
    clear screen
  pause (ms) 1000
```

The readings, one per second, are: 5, 4, 120, 130, 6, 125, 128, 131, 135, 7. At which reading (counting from 1) does the cross first appear? (Enter the reading's number.)

::: solution
`open` counts how many readings **in a row** were bright; a dark reading sets it back to 0.

| reading | light | open | cross? |
|---|---|---|---|
| 1 | 5 | 0 | no |
| 2 | 4 | 0 | no |
| 3 | 120 | 1 | no |
| 4 | 130 | 2 | no |
| 5 | 6 | 0 | no |
| 6 | 125 | 1 | no |
| 7 | 128 | 2 | no |
| 8 | 131 | 3 | **yes** |
| 9 | 135 | 4 | yes |
| 10 | 7 | 0 | no |

The cross first appears at reading **8**, when the door has been open for 3 readings in a row. A quick peek into the fridge (readings 3 and 4) does not set it off. Counting readings in a row is a good way to ignore short wobbles.
:::
:::

::: exercise A night light that does not flicker {level=3 check="2"}
Near dusk the light readings, one per second, were:

66, 61, 58, 63, 59, 62, 55, 48, 41, 52, 57, 64, 71

(a) With the night light from [[#ex-night-light]] (on when `light level < 60`), how many times does the light change between on and off? (b) Zoe's improved night light switches **on** only when the reading is below 50, switches **off** only when it is above 70, and otherwise stays as it was. It starts off. How many times does her light change? (Enter the answer to (b).)

::: solution
(a) With one threshold at 60: off, off, **on** (58), **off** (63), **on** (59), **off** (62), **on** (55), on, on, on, on, **off** (64), off. That is **6** changes: a flickering light.

(b) With Zoe's two thresholds: the readings stay between 50 and 70 until 48, so the light stays off until then. At 48 it switches **on**. 41, 52, 57, 64 are not above 70, so it stays on. At 71 it switches **off**. That is only **2** changes.

Zoe's program:

```text
forever
  if light level < 50 then
    show icon ♥
  else
    if light level > 70 then
      clear screen
  pause (ms) 1000
```

Between 50 and 70 neither `if` does anything, so the display stays as it was. Thermostats in homes use the same idea, so that the boiler is not switched on and off every few seconds.
:::
:::
