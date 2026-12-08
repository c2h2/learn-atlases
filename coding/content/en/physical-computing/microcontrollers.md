How many computers are there in your home? Most people count the laptop, the tablet and the phones, and stop there. But look again. The microwave has a keypad and a display, and it knows how long to cook. The washing machine fills, washes and spins on its own. A digital clock, a remote control, a talking toy, a fridge that beeps when the door is left open: each one has a tiny computer inside, reading buttons and sensors and switching things on and off. Many homes have dozens of these hidden computers.

In this course we stop just using them and start **programming one ourselves**. We use a small board that fits in your hand, the **BBC micro:bit**. It has lights, buttons and sensors built in, so you can make a gadget without any soldering or wires. In this chapter we meet the tiny computers hidden in everyday things, take a tour of the micro:bit, write a first program and copy it onto the board.

**The platform in this course.** All our programs use the micro:bit with **Microsoft MakeCode**, a free block editor that works in a web browser (makecode.microbit.org, as of 2026). MakeCode blocks look and behave very like Scratch blocks. We write them as block lists, one block per line, with blocks inside a loop or an `if` indented underneath, just as we did for Scratch in [[scratch-programming/events-and-scripts]]. The words in our lists are the words on MakeCode's English blocks.

## Tiny computers everywhere {#sec-everywhere}

::: definition Microcontroller {#def-microcontroller}
A **microcontroller** is a whole small computer on one chip: a processor that follows instructions, a little memory to hold the program, and connections for **inputs** (such as buttons and sensors) and **outputs** (such as lights, buzzers and motors). It is built into a gadget to do one job.
:::

A laptop can run thousands of different programs: games, a web browser, a word processor. A microcontroller usually runs **one** program, the one its makers put in it, for its whole life. The microcontroller in a microwave only ever runs the microwave's program. It does not need a big screen or a keyboard, so it can be tiny and cheap, and it can run for a long time on very little electricity.

Every gadget with a microcontroller does the same three things, again and again.

::: theorem Input, process, output {#thm-ipo}
A gadget with a microcontroller:

1. **takes input** — it reads its buttons and sensors;
2. **processes** — its program decides what to do with what it has read;
3. **gives output** — it switches lights, sounds, motors or a display on or off.

Then it goes back to step 1. It keeps doing this for as long as it is switched on.
:::

::: example A microwave {#ex-microwave}
Sort these parts of a microwave oven into inputs and outputs: the number keypad, the display, the door switch, the start button, the lamp inside, the beeper, the turntable motor. What does the program do in the middle?

::: solution
- **Inputs:** the number keypad, the start button and the door switch (it tells the program whether the door is shut).
- **Outputs:** the display, the lamp, the beeper and the turntable motor (and the part that heats the food).

The **process** is the program: it reads the time you typed, waits for the start button, checks that the door is shut, then counts down on the display while the turntable turns, and beeps at the end. If the door switch says the door has been opened, the program stops the heating straight away. That last rule matters: it is the program's job to keep people safe.
:::
:::

::: example Spot the inputs {#ex-spot}
For each gadget, name one input and one output: (a) an automatic door at a supermarket; (b) a digital bathroom scale; (c) a toy robot dog that barks when you clap.

::: solution
(a) Input: a sensor that notices someone moving near the door. Output: the motor that slides the door open.

(b) Input: a sensor under the top plate that measures how hard you press down. Output: the number on the display.

(c) Input: a microphone that hears the clap. Output: the speaker that plays the bark (and perhaps motors that wag the tail).

Notice that a **sensor** is a kind of input that measures something about the world: movement, weight, sound, light, temperature.
:::
:::

The flowchart below is the program of a street lamp that switches itself on when it gets dark. The parallelogram at the top is the input (a light reading from 0 for pitch dark to 255 for very bright), the diamond is the process (a decision), and the two parallelograms underneath are the outputs.

::: widget flowchart
nodes: s,start,Start; a,io,Input light; d,decision,light < 50?; y,io,Output "lamp on"; n,io,Output "lamp off"; e,stop,Stop
edges: s>a>d; d>y,Yes; d>n,No; y>e; n>e
inputs: 30
caption: Step through the flowchart. The light reading is 30, which is quite dark. Which output box is visited? Imagine the reading were 200 instead: which way would the arrow go at the diamond? A real street lamp does not stop: it goes back to the input and reads the light again, many times a minute.
:::

::: quiz
Which of these is an **output** of a gadget?
- [ ] a button
- [ ] a light sensor
- [x] a buzzer
- [ ] a microphone
::: solution
A buzzer makes sound: the gadget uses it to do something in the world, so it is an output. Buttons, light sensors and microphones all bring information **in** to the program: they are inputs.
:::
:::

## A tour of the micro:bit {#sec-tour}

The BBC micro:bit is a board about the size of half a credit card, built around a microcontroller. Hold one with the buttons facing you and the gold connector strip at the bottom.

**On the front:**

- **25 LEDs** (small lights) in a square of 5 rows and 5 columns. They can show pictures, numbers and scrolling words. An LED is short for *light-emitting diode*.
- **Button A** on the left and **button B** on the right.
- Along the bottom, a gold **edge connector** with five large holes marked **0**, **1**, **2**, **3V** and **GND**. These are **pins**: with crocodile clips you can connect extra parts to them, such as headphones or a buzzer.
- On the newer **micro:bit V2**, a gold **logo** at the top that you can touch like a button.

**On the back:**

- the **processor** (the microcontroller chip itself) and a **radio aerial** for talking to other micro:bits;
- a **motion sensor** (an *accelerometer*, which feels tilting and shaking) and a **compass**;
- a **USB socket** for the cable to the computer, and a **battery socket** for a battery pack;
- a small **reset button** that starts the program again from the beginning;
- on the micro:bit V2, a **speaker** and a **microphone**.

The board can also measure **light** (using its LEDs) and **temperature** (with a sensor inside the processor). We use all of these in later chapters.

The figure shows the LED display. Each square is one LED: red is on, black is off. This pattern is the heart picture that MakeCode can show with one block.

::: widget pixels
image: 01010; 11111; 11111; 01110; 00100
palette: black; red
view: none
edit: true
caption: The micro:bit's 5 × 5 LED display showing a heart. Click the LEDs to switch them on and off. Can you change the heart into a smiley face? How many LEDs are there altogether? Count them, then check: 5 rows of 5.
:::

::: definition Sensor {#def-sensor}
A **sensor** is an input that **measures** something about the world, such as light, temperature, movement or sound, and turns it into a number that a program can use.
:::

::: example Inputs and outputs on the board {#ex-board}
Sort the parts of a micro:bit V2 into inputs and outputs: the LEDs, button A, button B, the touch logo, the motion sensor, the compass, the speaker, the microphone.

::: solution
- **Inputs:** button A, button B, the touch logo, the motion sensor, the compass and the microphone.
- **Outputs:** the LEDs and the speaker.

The radio is special: it is both. It can send messages (output) and receive them (input). The pins can also be used either way, depending on what you connect to them.
:::
:::

## Writing a first program {#sec-first-program}

Open the MakeCode editor and start a new project. You see three areas: a **simulator** on the left (a drawing of a micro:bit that runs your program on screen), a **toolbox** of block groups in the middle (Basic, Input, Music, Led, Radio, Loops, Logic, Variables, Math and more), and the **workspace** on the right where you build programs. A new project already has two blocks in the workspace: `on start` and `forever`.

::: definition On start and forever {#def-start-forever}
- Blocks inside `on start` run **once**, when the micro:bit is switched on or reset.
- Blocks inside `forever` run **over and over**, after `on start` has finished, for as long as the board has power.

They are like Scratch's `when green flag clicked` hat with and without a `forever` loop underneath.
:::

::: example Hello and a heart {#ex-hello}
Here is a first program. What does the display show when the micro:bit is switched on?

```text
on start
  show string "Hi!"
  show icon ♥
```

::: solution
First the word **Hi!** scrolls across the display from right to left, one letter after another, because there is only room for one letter at a time on a 5 × 5 display. `show string` waits until the text has finished scrolling. Then the heart appears and **stays**: nothing in the program turns it off. The program has finished, but the LEDs keep showing the last picture.

The heart symbol ♥ in our list stands for the little picture you choose from the drop-down menu in the `show icon` block.
:::
:::

::: example A beating heart {#ex-beating}
What does this program do?

```text
forever
  show icon ♥
  pause (ms) 500
  clear screen
  pause (ms) 500
```

::: solution
The `forever` block runs its four blocks again and again:

1. show the heart,
2. wait 500 milliseconds (half a second),
3. switch all the LEDs off,
4. wait another half a second,

and then back to 1. The heart **flashes** on and off, roughly once a second, until the board is switched off. The flash is a little slower than exactly once a second, because showing a picture also takes a short moment.

A **millisecond** (ms) is one thousandth of a second, so 1000 ms make 1 second and 500 ms are half a second.
:::
:::

::: warning Pause counts in milliseconds
`pause (ms) 1` does **not** wait for 1 second. It waits for 1 millisecond, which is far too short to see. To wait for 1 second, write `pause (ms) 1000`. If an animation seems to do nothing, or shows only its last picture, check the numbers in the pauses. In Scratch, `wait 1 seconds` counts in seconds; in MakeCode, `pause` counts in thousandths of a second.
:::

The simulator runs your program as soon as you change it. Test there first. The simulator buttons A and B can be clicked, and later we will see sliders for light and temperature.

## From the screen to the board {#sec-download}

The program in the editor is not on the micro:bit yet. To put it there, we **download** it. The editor turns your blocks into a file the micro:bit understands, a **.hex file**, and we copy that file onto the board.

::: algorithm Putting a program onto the micro:bit {#alg-download}
1. Connect the micro:bit to the computer with a USB cable. The board appears on the computer like a USB memory stick, called **MICROBIT**.
2. In MakeCode, click **Download**. A file whose name ends in **.hex** is saved, usually in the Downloads folder.
3. Drag the .hex file onto the MICROBIT drive. (In some browsers you can **pair** the micro:bit with the editor once; after that, Download sends the program straight to the board.)
4. Wait while the small light on the back next to the USB socket flickers. The program is being copied.
5. When it stops flickering, the micro:bit restarts and runs the new program from `on start`.
6. Test it. If you change the program, download it again: the board only knows the last program you sent.
:::

The program stays in the micro:bit's memory when you unplug it, just as a microwave remembers its program when it is switched off at the wall. Plug in a battery pack and the micro:bit runs the same program again, away from the computer. The next download replaces it.

::: warning Batteries and safety
The micro:bit runs on very little electricity: a USB cable or a pack of two AAA batteries. It is safe to hold while it is working. A few rules keep it that way:

- Put batteries in **the right way round**: match the + and − marks in the battery pack.
- Never let metal (keys, coins, foil, crocodile clips) touch both ends of a battery or both pins of a battery connector at once. That is a **short circuit**: the battery can get hot.
- Never connect the micro:bit or any part of a kit to mains electricity (a plug socket in the wall).
- Use the battery pack that came with the kit. Do not use a battery that is leaking, swollen or damaged; tell an adult.
- Unplug the battery pack by holding the plug, not by pulling the wires, and take it off when you have finished.
:::

::: example Which program runs? {#ex-which}
Maya downloads a program that shows a smiley face. Then she changes the program in the editor so that it shows a heart, and watches the simulator show the heart. She looks at the real micro:bit. What does it show, and why?

::: solution
The real micro:bit still shows the **smiley face**. Changing the blocks in the editor changes the simulator straight away, but the board only gets the new program when Maya downloads it again. A good habit: whenever the simulator and the board disagree, first ask "did I download the latest version?"
:::
:::

::: intuition For the grown-up
Every program in this course can be tried in the simulator, so a child can start before a board is available. Working on the real board adds something important, though: the gadget is in their hand, it reacts to the room, and it can be given to someone. If you buy a kit, choose one with a battery pack. Scratch also has a **micro:bit extension**: with a small helper program installed, a Scratch project can use the board's buttons and sensors over Bluetooth. Then the program runs on the computer rather than on the board, so it stops when the computer is far away. In this course we use MakeCode, where the program lives on the board.
:::

::: quiz
The program below is downloaded. What do you see when the board is unplugged from the computer and a battery pack is plugged in?

```text
on start
  show icon ☺
```

- [ ] nothing, because the program was deleted when the cable was unplugged
- [x] the smiley face
- [ ] the word "on start"
- [ ] the heart from the last lesson
::: solution
A downloaded program stays on the board when the power is off. With the battery pack plugged in, the micro:bit starts again, runs `on start`, and shows the smiley face.
:::
:::

::: history
The first **microprocessor**, a whole processor on a single chip, was the Intel 4004 of 1971. It was designed for a desk calculator. Before it, a computer's processor needed many separate chips or a whole cabinet of parts. Soon chips like it, with memory and inputs and outputs added on the same chip, were inside cash registers, cars, toys and washing machines: the first microcontrollers. In 2016 the BBC and its partners gave a micro:bit to about a million children starting secondary school in the UK, so that they could program a microcontroller themselves. The micro:bit V2, with a speaker, a microphone and a touch logo, followed in 2020.
:::

## Try it yourself

**A name badge.** Make a program that scrolls your first name across the display, then shows a picture that describes you (a heart, a smiley, a musical note, a giraffe…), waits 2 seconds, and starts again.

```text
forever
  show string "Sam"
  show icon ♪
  pause (ms) 2000
```

Test it in the simulator, download it, and plug in the battery pack. Can you fix the micro:bit to a piece of card with sticky tack so that you can wear it? (Keep the battery pack in a pocket, with its wire loose, not pulled tight.)

**A gadget hunt.** Go round your home or classroom with a grown-up and make a list of everything you think has a microcontroller inside. For each one, write one input and one output. Which object has the most inputs?

## Where this leads

In [[physical-computing/lights-and-displays]] we control the LEDs one at a time and make animations. Then we read the buttons ([[physical-computing/buttons-and-inputs]]) and the sensors ([[physical-computing/sensors]]), play sounds ([[physical-computing/sound-and-music]]), send radio messages ([[physical-computing/radio-messages]]), and finally build a gadget of our own ([[physical-computing/building-a-gadget]]). Later, [[computer-hardware/embedded-systems]] looks at microcontrollers in cars, traffic lights and washing machines in more depth.

::: summary
- A **microcontroller** is a small computer on one chip, built into a gadget to do one job. Many homes have dozens of them.
- Every such gadget repeats **input → process → output**: it reads buttons and sensors, its program decides, and it switches lights, sounds and motors.
- A **sensor** is an input that measures something about the world and turns it into a number.
- The BBC micro:bit has 25 LEDs in a 5 × 5 square, buttons A and B, a motion sensor, a compass, light and temperature sensing, a radio and pins; the V2 adds a speaker, a microphone and a touch logo.
- In MakeCode, `on start` runs once and `forever` runs again and again. `pause` counts in **milliseconds**: 1000 ms = 1 second.
- A program reaches the board when you **download** the .hex file onto it. It stays there when the power is off, until the next download.
- Handle batteries safely: right way round, no metal across the ends, never mains electricity.
:::

## Exercises

::: exercise Count the LEDs {level=1 check="25"}
How many LEDs are there on the micro:bit's display? (Enter the number.)

::: solution
The display is a square of 5 rows with 5 LEDs in each row: $5 \times 5 = 25$ LEDs.
:::
:::

::: exercise Input or output? {level=1}
Say whether each part is an input or an output: (a) a car's horn; (b) a light sensor in a street lamp; (c) the keypad on a cash machine; (d) the screen on a cash machine; (e) the thermometer in a heating system.

::: solution
(a) Output — it makes a sound. (b) Input — it measures how light it is. (c) Input — you press it to give information. (d) Output — it shows information. (e) Input — it measures temperature, so it is a sensor.
:::
:::

::: exercise Milliseconds {level=1 check="3000"}
What number goes in `pause (ms) ___` to wait for 3 seconds? (Enter the number.)

::: solution
1 second is 1000 milliseconds, so 3 seconds is $3 \times 1000 = 3000$ ms: `pause (ms) 3000`.
:::
:::

::: exercise Put the steps in order {level=2}
These steps for putting a program onto a micro:bit are mixed up. Put them in order.

- (a) Drag the .hex file onto the MICROBIT drive.
- (b) Watch the board run the new program.
- (c) Connect the micro:bit with a USB cable.
- (d) Click Download in MakeCode.
- (e) Wait until the light next to the USB socket stops flickering.

::: solution
**(c), (d), (a), (e), (b).** First connect the board, then make the .hex file with Download, copy it onto the board, wait for the copying to finish, and then the board restarts and runs the program. (Steps (c) and (d) can be swapped: you can click Download before plugging in the board.)
:::
:::

::: exercise Once or for ever? {level=2}
What does the display show in each program after 10 seconds?

Program 1:
```text
on start
  show icon ♥
  pause (ms) 1000
  clear screen
```

Program 2:
```text
forever
  show icon ♥
  pause (ms) 1000
  clear screen
  pause (ms) 1000
```

::: solution
**Program 1** runs once: the heart shows for 1 second, then the screen is cleared and the program ends. After 10 seconds the display is **blank**.

**Program 2** repeats for ever: heart for about a second, blank for a second, heart, blank… After 10 seconds the heart is still flashing on and off, so you might see either the heart or a blank display at that exact moment, depending on where the loop has got to.
:::
:::

::: exercise A safe kit {level=2}
Leo is building a gadget with a micro:bit and a battery pack. Which of these are safe? For each unsafe one, say what he should do instead.

1. He keeps the battery pack and some coins together in his pencil case.
2. He checks that the + and − marks match when he puts the batteries in.
3. He wants more power, so he plans to plug the micro:bit into the wall socket with a cut-up phone charger.
4. He unplugs the battery pack by pulling the wires.

::: solution
1. **Unsafe:** coins could touch both ends of a battery and short-circuit it, making it hot. Keep the battery pack away from loose metal, or take the batteries out.
2. **Safe:** this is the right way to fit batteries.
3. **Unsafe and dangerous:** never connect a kit to mains electricity or open up a charger. The micro:bit needs only a USB cable or its own battery pack, and there is no need for more power.
4. **Unsafe for the kit:** the wires can break off. Hold the plug itself to unplug it.
:::
:::

::: exercise How many flashes? {level=3 check="10"}
This program lights the middle LED with `plot x 2 y 2` and switches it off with `unplot x 2 y 2`. Lighting or switching off one LED takes no noticeable time. How many times does the LED flash in the first 10 seconds? (Enter the number.)

```text
forever
  plot x 2 y 2
  pause (ms) 500
  unplot x 2 y 2
  pause (ms) 500
```

::: solution
Each time round the `forever` loop, the LED is on for 500 ms and off for 500 ms, so one time round takes $500 + 500 = 1000$ ms, which is 1 second, and gives one flash. In 10 seconds the loop goes round $10$ times: **10** flashes.
:::
:::

::: exercise Design a gadget {level=3}
Design a **plant-watering reminder** that sits next to a plant pot. It should remind someone to water the plant every morning, and it should stop reminding once they press a button. Without writing blocks, answer:

1. What are the inputs and the outputs?
2. Describe the process in two or three sentences.
3. Which parts of the micro:bit would you use?

::: solution
One good design:

1. **Inputs:** a way to tell that it is morning, and a button for "I have watered it". **Outputs:** a picture or flashing light on the display, perhaps a sound.
2. **Process:** when it gets light in the morning, the gadget starts flashing a watering-can or sad-face picture. When the button is pressed, it shows a happy face for a few seconds and then goes dark until the next morning.
3. The **light sensing** of the LEDs to notice morning, **button A** for "watered", the **LED display** for the reminder, and the **speaker** (on a V2) for a beep.

Other answers are fine if the inputs, process and outputs fit together. (A real gadget would need to know that one light morning is one day, not count every cloud. Working out details like that is part of building a gadget: see [[physical-computing/building-a-gadget]].)
:::
:::
