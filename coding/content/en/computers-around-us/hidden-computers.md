You put a bowl of soup in the microwave, close the door and press some buttons. The light comes on, the plate goes round and round, and the numbers count down: 3, 2, 1. Then: *beep, beep, beep!* The soup is hot.

How did the microwave know how long to cook? How did it know when to beep? There is a small computer hidden inside it. It has no keyboard and no mouse, and its screen is just a few glowing numbers, but it takes in information, follows a program and gives out results, like every computer in [[computers-around-us/what-is-a-computer]]. In this lesson we go hunting for hidden computers, at home and in the street.

## Computers inside things {#sec-inside}

::: definition Hidden computer {#def-hidden}
A **hidden computer** is a small computer built inside a machine to control it. Computer people call it an **embedded computer**.
:::

Hidden computers are usually tiny, often smaller than your fingernail. They are made to do one job, such as running a washing machine, and they do it again and again, every day, for years. There are many more hidden computers in the world than laptops, tablets and phones put together.

Many hidden computers use **sensors** to find out what is happening, like the sensors we met in [[computers-around-us/input-and-output]].

::: definition Sensor {#def-sensor}
A **sensor** is an input device that notices something by itself: light or dark, hot or cold, movement, sound, or whether a door is open.
:::

## The microwave {#sec-microwave}

::: example The microwave's input and output {#ex-microwave}
What are the inputs and outputs of a microwave?

::: solution
- **Inputs:** the buttons you press (how long to cook, and Start), and a sensor in the door that notices whether the door is open or shut.
- **Processing:** the program counts down the time, and keeps checking the door.
- **Outputs:** the numbers on the little screen, the light inside, the motor that turns the plate, the heating, and the beep at the end.
:::
:::

The program inside the microwave has to remember what the microwave is doing at the moment: waiting, cooking, beeping or standing with the door open. Each of these is called a **state**.

::: definition State {#def-state}
A **state** is what a machine is doing, or how it is, at one moment: for example on, off, cooking or asleep.
:::

::: widget fsm
states: Ready=ready; Cooking=cooking; Done=beeping; Open=door open
start: Ready
transitions: Ready,start,Cooking; Cooking,time up,Done; Done,open,Open; Open,close,Ready; Ready,open,Open; Cooking,open,Open
caption: The states of a microwave. The coloured circle is the state it is in now. Press the buttons to make things happen: start, time up, open, close. What happens if you open the door while it is cooking? Try pressing start while the door is open: is there an arrow for it?
:::

::: example Opening the door early {#ex-early}
The microwave is cooking. Somebody opens the door before the time is up. What happens?

::: solution
Follow the arrow labelled **open** from "cooking": it goes to **"door open"**. The microwave stops cooking. The door sensor tells the computer that the door is open, and the program stops the heating straight away, to keep people safe. There is no **start** arrow out of "door open": the microwave will not start until the door is closed again.
:::
:::

## Looking for clues {#sec-clues}

You cannot see the computer inside a machine. So how can you tell it is there? Look for clues.

::: theorem Clues to a hidden computer {#thm-clues}
A machine probably has a hidden computer inside if it:

1. has buttons with **choices** or numbers, or a little **display** with numbers or words;
2. **counts time** or does things in a set order, by itself;
3. **remembers** something, such as your last setting;
4. does **different things** depending on what its sensors notice.
:::

::: proof
Each clue is a job that needs a program. Counting down, doing steps in order, remembering and choosing what to do all need instructions to follow and somewhere to keep information, which is exactly what a computer has. A plain switch that only lets electricity through, like a simple lamp switch, gives none of these clues.
:::

::: example The washing machine {#ex-washing}
Does a modern washing machine have a hidden computer? What are its inputs and outputs?

::: solution
Yes: it gives every clue. You turn a dial to choose a **programme** for the wash (wool, cotton, quick wash), it shows the time left, it does the steps in order (fill with water, wash, rinse, spin) and it uses sensors.

- **Inputs:** the dial and buttons, a sensor for how much water is inside, a sensor for how hot the water is, and a sensor for whether the door is shut.
- **Outputs:** the motor that turns the drum, the taps (valves) that let water in, the heater, the pump that lets water out, the display and the beep at the end.

Notice the two spellings: the washing machine's **programme** of washing is chosen by you, and the **program** inside its computer carries it out.
:::
:::

::: example The crossing button {#ex-crossing}
At many road crossings there is a box with a button for people who want to cross. What are the inputs and outputs?

::: solution
- **Input:** the button you press. Some crossings also have sensors that notice people waiting or cars coming.
- **Processing:** the program waits for a safe moment, then changes the lights for the cars and the people, in the same order every time, and counts how long each light stays on.
- **Outputs:** the coloured lights for the cars, the little walking figure for people, and often a beeping sound or a spinning knob under the box, so that people who cannot see well know when to cross.

Always wait for the signal *and* look both ways: the computer is careful, but you must be careful too.
:::
:::

## Hidden computers that decide {#sec-decide}

Many hidden computers choose what to do by looking at their sensors. A **security light** outside a house is a good example. It comes on only when it is dark **and** something is moving nearby. In the daytime it stays off, even if you dance in front of it.

::: widget gates
circuit: L = D AND M
inputs: D; M
labels: D=It is dark; M=Something moves; L=Light
caption: A security light. The two switches on the left are its sensors (1 means yes, 0 means no). The lamp on the right is the light. Click the switches: when does the light come on? The table underneath shows all four ways the switches can be.
:::

An automatic door at a shop has a sensor above it that notices people coming. Its program checks the sensor again and again, very fast.

::: widget flowchart
nodes: s,start,Start; a,io,Read the sensor | Input near; d,decision,Is someone near? | near == 1; o,io,Open the door | Output "Door open"; c,io,Keep the door shut | Output "Shut"; e,stop,Stop
edges: s>a>d; d>o,Yes; d>c,No; c>a; o>e
inputs: 0; 0; 1
caption: The program of an automatic door. The inputs are 0, 0, 1: 0 means nobody is near and 1 means somebody is near. Press Step again and again and follow the lit-up box. How many times does the door stay shut before it opens?
:::

::: example Stepping through the door {#ex-door}
Follow the door program with the inputs 0, 0, 1. What does it do?

::: solution
1. It reads the sensor: **0**. Nobody is near, so it takes the **No** arrow and keeps the door shut. The arrow goes back up to read the sensor again.
2. It reads **0** again: still nobody. It keeps the door shut again.
3. It reads **1**: somebody is near! It takes the **Yes** arrow and opens the door.

The output is `Shut`, `Shut`, `Door open`. A real door then waits, closes again and goes back to watching the sensor, all day long.
:::
:::

::: warning A computer does not need a screen
Many people think a computer must have a screen and a keyboard. But most computers in the world have neither. Their inputs are buttons and sensors, and their outputs are lights, beeps and motors. Use the three questions from [[computers-around-us/what-is-a-computer]]: input? program? output?
:::

::: quiz
Which of these has a hidden computer inside?
- [ ] a wooden spoon
- [x] a toy dog that barks when you clap
- [ ] a paper kite
::: solution
The toy dog has a sensor (a microphone) for the clap, a program that decides to bark, and a speaker for the bark. The spoon and the kite have no input, no program and no output.
:::
:::

::: intuition For the grown-up
Embedded systems are by far the most common computers: a modern car has dozens of them, and a home may have more in its appliances than in its laptops and phones. Many of them are best described as **state machines**, as in the microwave figure: the program is always in one state and moves to another when an event happens (a button, a sensor, a timer). This is a real design technique engineers use, and children meet it again in later courses. A good everyday game is "What's inside?": point at an appliance and ask for its inputs, its outputs and one thing its program has to remember.
:::

::: history
The first computers filled whole rooms, so nobody could hide one inside a washing machine. In 1971 a company called Intel made the **Intel 4004**, which put the part of a computer that follows the instructions (the **processor**) onto one tiny chip. It was first made for a calculator from Japan. Tiny chips like it made it possible to build computers into calculators, toys, cars and kitchen machines, and today they are everywhere.
:::

## Try it yourself

**Hidden computer hunt.** Go round your home with a grown-up, and later look out for them in the street. Draw each hidden computer you find. Next to it, write or draw one input and one output. Ideas: the oven timer, a remote control, a fridge, a car, a doorbell, a toy, a lift, the crossing button.

**Be a security light.** One person is the light. Close the curtains or turn off the room light so it is "dark". When somebody moves, the light holds a torch up high. When the room light is on, the light stays still, however much people wave!

## Where this leads

In [[computers-around-us/using-devices-well]] we learn how to look after computers of every kind. In [[physical-computing]], older children program a small board with its own sensors, lights and buttons: their own hidden computer. And [[how-the-internet-works]] shows how many hidden computers talk to each other.

::: summary
- A **hidden computer** (embedded computer) is a small computer built inside a machine to control it.
- Hidden computers have inputs (buttons and **sensors**) and outputs (lights, displays, beeps and motors), even with no keyboard or screen.
- Clues: choice buttons or a display, counting time, remembering, and doing different things for different sensor readings.
- A machine's **state** is what it is doing at the moment; its program changes the state when something happens.
- Microwaves, washing machines, crossings, security lights, automatic doors and many toys have hidden computers.
:::

## Exercises

::: exercise Spot the hidden computers {level=1}
Which of these have a hidden computer? A washing machine, a wooden chair, a remote control, a pair of socks, a microwave.

::: solution
The **washing machine**, the **remote control** and the **microwave**. The chair and the socks have no inputs, no program and no outputs.
:::
:::

::: exercise What is a sensor? {level=1}
Name a sensor in a microwave and say what it notices.

::: solution
The **door sensor**: it notices whether the door is open or shut. (A good answer could also mention that some microwaves have sensors for steam or weight, but the door sensor is the one in our lesson.)
:::
:::

::: exercise Light or no light? {level=1}
Look at the security light in the figure. It is daytime and a cat walks past. Does the light come on?

::: solution
**No.** It is not dark, so the "It is dark" switch is 0. The light needs both switches at 1: dark **and** something moving.
:::
:::

::: exercise Four ways {level=2 check="1"}
The two switches of the security light can be set in four ways. In how many of them does the light come on? (Enter the number.)

::: solution
In **1** of them: when it is dark and something moves. The table under the figure shows all four rows; only the last row lights the lamp.
:::
:::

::: exercise A toaster with a timer {level=2}
A toaster has a dial for how brown you want the toast, and it pops up the toast by itself when the time is up. Give one input and two outputs.

::: solution
**Input:** the dial (or the lever you push down). **Outputs:** the heat that toasts the bread, and the spring that pops the toast up. Some toasters also have a light or a beep. For the grown-up: simple toasters use a mechanical or electronic timer rather than a full computer; either way, the input–output thinking is the point.
:::
:::

::: exercise Microwave states {level=2}
Start the microwave figure at "ready" and press: open, close, start, time up. Which state is it in at the end?

::: solution
open → "door open"; close → "ready"; start → "cooking"; time up → **"beeping"**.
:::
:::

::: exercise The waiting door {level=3 check="3"}
The automatic door of [[#ex-door]] is given the inputs 0, 0, 0, 1. How many times does it say `Shut` before it opens? (Enter the number.)

::: solution
**3** times: once for each 0. Then it reads 1 and opens the door. The output is `Shut`, `Shut`, `Shut`, `Door open`.
:::
:::

::: exercise Invent a hidden computer {level=3}
Away from the screen. Invent a machine with a hidden computer that would help at home or at school: for example, a plant pot that tells you when the plant needs water. Draw it and label its sensor, its outputs and what its program does.

::: solution
For the plant pot: a **sensor** in the soil notices whether it is dry (input); the **program** checks the sensor every hour; if the soil is dry it switches on a **light** or plays a **sound** (outputs). For the grown-up: any invention is fine if your child can name an input, a rule ("if … then …") and an output. Machines like this really exist, and children can build one with a small board in [[physical-computing]].
:::
:::
