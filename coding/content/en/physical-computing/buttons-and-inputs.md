Pick up a TV remote, a games controller or a calculator. They are covered in buttons, and every button does something different. Press "volume up" once and the sound gets a little louder; hold it down and it keeps getting louder. Some buttons do something only while you hold them, like a doorbell; others switch something on and leave it on until you press again, like a torch. A gadget that ignores its buttons is not much use.

The micro:bit has two buttons, A and B, and the V2 has a touch-sensitive logo as well. In this chapter we make programs that react to them: showing pictures when a button is pressed, doing something only while a button is held down, pressing both at once, and **counting** presses with a variable. We use events, `if … then … else` and variables, which you met in Scratch in [[scratch-programming/events-and-scripts]], [[scratch-programming/if-then-else]] and [[scratch-programming/variables]].

## Events: when a button is pressed {#sec-events}

::: definition Event and event handler {#def-event}
An **event** is something that happens while a program is running, such as a button being pressed or the board being shaken. An **event handler** is a group of blocks that runs **each time** its event happens. In MakeCode, event handlers start with a block whose name begins with `on`, such as `on button A pressed`. They are like Scratch's hat blocks.
:::

The Input group has these button events:

| block | its blocks run each time… |
|---|---|
| `on button A pressed` | button A is pressed |
| `on button B pressed` | button B is pressed |
| `on button A+B pressed` | buttons A and B are pressed together |
| `on logo pressed` | the gold logo is touched (micro:bit V2 only) |
| `on pin P0 pressed` | pin 0 is touched; hold the GND pin with your other hand at the same time |

::: example Happy and sad {#ex-happy-sad}
What does this program do?

```text
on start
  show icon ☺

on button A pressed
  show icon ☺

on button B pressed
  show icon ☹
```

::: solution
When the micro:bit starts, it shows a happy face. After that, nothing happens until a button is pressed. Each press of **A** shows the happy face; each press of **B** shows the sad face. The face stays until the other button is pressed. Pressing A ten times in a row changes nothing you can see: the happy face is shown again and again over itself.

The three groups of blocks are separate, like separate scripts in Scratch. There is no loop in this program, yet it keeps reacting for as long as it is switched on, because the micro:bit is always listening for events.
:::
:::

::: example A magic eight ball {#ex-eight-ball}
Write a program that answers yes-or-no questions: ask a question out loud, press A, and the micro:bit shows a tick or a cross, chosen at random.

::: solution
```text
on button A pressed
  if (pick random 0 to 1) = 0 then
    show icon ✓
  else
    show icon ✗
```

`pick random 0 to 1` (from the Math group) gives 0 or 1, each about half of the time. If it is 0 the tick is shown, otherwise the cross. Every press picks again. (It is a game: the micro:bit has no idea what the answer to your question is!)
:::
:::

## While a button is held {#sec-held}

Events happen at one moment. Sometimes we want to know something about **now**: is the button down at this very moment? For this the Input group has a condition block, `button A is pressed`, that is **true** while button A is held down and **false** while it is up. Like every condition, it fits into `if … then`.

::: example A torch {#ex-torch}
Make the whole display light up only while button A is held down.

::: solution
```text
forever
  if button A is pressed then
    show leds
      # # # # #
      # # # # #
      # # # # #
      # # # # #
      # # # # #
  else
    clear screen
```

The `forever` loop keeps asking, many times every second, "is A down right now?" While it is, all 25 LEDs are on. As soon as you let go, the next time round the loop the answer is false and the `else` part clears the screen. It behaves like a torch with a push button.

An `if` on its own asks its question only once, just like in Scratch. Without `forever` the torch would check the button once, when the board starts, and never again.
:::
:::

::: theorem Event or check? {#thm-event-or-check}
- When something should happen **once for each press**, use an **event**: `on button A pressed`.
- When something should happen **for as long as** a button is held, use a **check** inside a loop: `forever` with `if button A is pressed then`.
:::

To find out whether **both** buttons are held at once, join two conditions with `and` from the Logic group: `button A is pressed and button B is pressed`. Try the figure: the two switches are the buttons and the lamp is the result.

::: widget gates
circuit: Q = A AND B
labels: A=button A is pressed; B=button B is pressed; Q=treasure box opens
table: true
caption: A treasure box that opens only when both buttons are held at the same time. Switch A and B on and off. In how many rows of the table does the box open? Now picture a box that opens when either button is held: which gate would you choose instead?
:::

::: quiz
A doorbell gadget should buzz for as long as someone holds button B, and stop when they let go. Which is the right way to build it?
- [ ] `on button B pressed` with a buzz inside
- [x] `forever` with `if button B is pressed then` buzz `else` stop
- [ ] `on button A+B pressed` with a buzz inside
- [ ] `on start` with `if button B is pressed then` buzz
::: solution
"For as long as" means checking again and again, so we need a check inside `forever` ([[#thm-event-or-check]]). An event runs once per press, and `on start` checks only once, at the moment the board is switched on.
:::
:::

## Counting presses {#sec-counting}

A gadget that counts — people coming in through a door, laps of a running track, points in a game — needs to **remember** a number. That is a job for a variable. In MakeCode, the Variables group has a **Make a Variable…** button, and then blocks such as `set presses to 0` and `change presses by 1`, which work just like Scratch's `set` and `change` blocks.

::: algorithm Counting with a button {#alg-count}
1. Make a variable to hold the count, for example `presses`.
2. In `on start`, **set** it to its starting value (usually 0) and show it.
3. In the button's event handler, **change** it by 1, then show the new value.
4. If there should be a way to start again, add another event (for example `on button A+B pressed`) that sets it back to 0 and shows it.
5. Test: press a few times, counting out loud, and check the display agrees. Then test the reset.
:::

::: example A people counter {#ex-counter}
A museum wants to count visitors: a guard presses A each time someone comes in. Write the program.

::: solution
```text
on start
  set visitors to 0
  show number visitors

on button A pressed
  change visitors by 1
  show number visitors

on button A+B pressed
  set visitors to 0
  show number visitors
```

At the start the display shows 0. Each press of A adds 1 and shows the new total: 1, 2, 3… Pressing A and B together sets the count back to 0, for the start of a new day. Numbers of two or more digits scroll across, so after the tenth visitor the display shows "10" sliding past.
:::
:::

::: example Up, down and reset {#ex-up-down}
A score keeper uses this program. Fill in the score after each press of the buttons A, A, A, B, A, A+B, A.

```text
on start
  set score to 0

on button A pressed
  change score by 1
  show number score

on button B pressed
  change score by -1
  show number score

on button A+B pressed
  set score to 0
  show number score
```

::: solution
| press | what happens | score |
|---|---|---|
| (start) | set to 0 | 0 |
| A | +1 | 1 |
| A | +1 | 2 |
| A | +1 | 3 |
| B | −1 | 2 |
| A | +1 | 3 |
| A+B | set to 0 | 0 |
| A | +1 | 1 |

The final score is **1**. A table like this, with one row for each event and a column for the variable, is a **trace table**. It is the best way to check what a program with a variable will do.
:::
:::

::: warning A forever loop counts too often
Nia wants a counter and writes:

```text
forever
  if button A is pressed then
    change presses by 1
    show number presses
```

She presses A once and the number jumps to 5, or 12, or more. The `forever` loop goes round many times while her finger is on the button, and every time round the answer to "is A pressed?" is still true, so it adds 1 again. A check inside a loop means "**while** held", not "**each** press" ([[#thm-event-or-check]]). For counting, use the event `on button A pressed`, which runs once per press however long the button is held.
:::

## Switching between modes {#sec-modes}

Many gadgets use **one** button to switch between several **modes**. A bike light has one button: press for on, press again for flashing, press again for off. The program remembers which mode it is in with a variable.

::: example An on–off switch {#ex-toggle}
Make button A switch the display between a heart and blank, like a light switch: press for on, press again for off.

::: solution
```text
on start
  set lamp to 0

on button A pressed
  if lamp = 0 then
    set lamp to 1
    show icon ♥
  else
    set lamp to 0
    clear screen
```

`lamp` is 0 when the heart is off and 1 when it is on. Each press asks "is it off at the moment?" If yes, it switches it on; if no, it switches it off. After 1 press the heart is on, after 2 it is off, after 3 on… An odd number of presses leaves it on and an even number leaves it off.
:::
:::

A gadget with modes can be drawn as a **state machine**: one circle for each mode, and an arrow for each button press that moves from one mode to another. The figure below is a bike light with three modes and two buttons: A moves on to the next mode, and B switches the light off from any mode.

::: widget fsm
states: Off; On; Flashing
start: Off
transitions: Off,A,On; On,A,Flashing; Flashing,A,Off; On,B,Off; Flashing,B,Off; Off,B,Off
caption: Press the A and B buttons under the drawing and watch the light change mode. Starting from Off, which mode are you in after pressing A four times? Find the arrow that is used when B is pressed while the light is already off: where does it go?
:::

::: example Three modes {#ex-modes}
The bike light uses a variable `mode`: 0 for off, 1 for on and 2 for flashing. Here is button A's event handler. Which mode is the light in after 4 presses of A, starting from 0?

```text
on button A pressed
  change mode by 1
  if mode > 2 then
    set mode to 0
```

::: solution
| press | after `change mode by 1` | mode > 2? | mode |
|---|---|---|---|
| (start) | | | 0 |
| 1 | 1 | no | 1 |
| 2 | 2 | no | 2 |
| 3 | 3 | yes → set to 0 | 0 |
| 4 | 1 | no | 1 |

After 4 presses the light is in mode **1**, on. The `if` stops `mode` from going past 2: whenever it reaches 3, it goes back to 0. The modes go round in a circle, 0, 1, 2, 0, 1, 2, … just like the arrows in the state machine.
:::
:::

::: quiz
Using the program from [[#ex-toggle]], the heart starts off and Sam presses A 6 times. Is the heart on or off?
- [ ] on
- [x] off
::: solution
Each press flips the lamp: on, off, on, off, on, off. After an even number of presses it is back where it started: **off**.
:::
:::

::: history
One of the first computers that people could buy for their homes, the Altair 8800 of 1975, had no keyboard and no screen. Its front was a row of switches and a row of small lights. To put in a program, you set the switches to the ones and zeros of one instruction, pressed another switch to store it, and repeated that for every instruction. The answer appeared as a pattern of lights, which you read as ones and zeros. Programming with buttons and lights is where home computing began, and it is very close to what you are doing with a micro:bit.
:::

## Try it yourself

**A pocket score board.** Two players play a game of rock, paper, scissors or noughts and crosses. Program the micro:bit so that A adds a point to player 1, B adds a point to player 2, and A+B shows both scores, one after the other (use `show string "P1"`, `show number`, and so on). How will you reset the scores for a new game? Test it by playing a real game with a friend.

**A secret touch.** If you have a micro:bit V2, make a program that shows a padlock-like picture, and shows a smiley only while the logo is being touched. (There is a condition block `logo is pressed` in the Input group.)

## Where this leads

Buttons are inputs you press on purpose. In [[physical-computing/sensors]] we read inputs that measure the world by themselves: light, temperature and movement. Event handlers come back in [[physical-computing/radio-messages]], where a message arriving from another micro:bit is an event too. State machines like the bike light are studied properly in [[theory-of-computation]], and `and`, `or` and `not` in [[logic-and-decisions]].

::: summary
- An **event handler** such as `on button A pressed` runs its blocks **once for each** event. Several event handlers can wait at the same time.
- `on button A+B pressed` reacts to both buttons together; the V2 also has `on logo pressed`.
- The condition `button A is pressed` is true **while** the button is held. Use it inside `forever` with `if … then … else` for things that should last as long as the button is held.
- To count presses, **set** a variable in `on start`, **change** it in the event handler, and **show** it after every change.
- A check inside a loop counts many times per press: use an event for counting.
- A variable can remember a **mode**. A state machine drawing (circles and arrows) shows how presses move between modes.
- A **trace table** with one row per event checks what a program with variables will do.
:::

## Exercises

::: exercise Which block? {level=1}
Which event block would you use for each job?

1. Show a tick when button B is pressed.
2. Play a game's start screen when both buttons are pressed together.
3. Show a heart when the gold logo of a V2 is touched.

::: solution
1. `on button B pressed`. 2. `on button A+B pressed`. 3. `on logo pressed`.
:::
:::

::: exercise Count the presses {level=1 check="4"}
Using the people counter from [[#ex-counter]], the guard presses A five times, then A and B together, then A four times. What number does the display show at the end? (Enter the number.)

::: solution
After five presses the count is 5. A+B sets it back to 0. Four more presses of A make it **4**.
:::
:::

::: exercise Event or check? {level=1}
For each gadget, would you use an event (`on button A pressed`) or a check inside `forever` (`if button A is pressed`)?

1. A lap counter that adds 1 each time a runner passes and a helper presses A.
2. A car horn that sounds for as long as A is held.
3. A "next picture" button that moves on one picture each press.

::: solution
1. **Event**: once per press. 2. **Check** inside `forever`: for as long as it is held. 3. **Event**: once per press.
:::
:::

::: exercise Trace the score {level=2 check="2"}
Use the score keeper from [[#ex-up-down]]. Starting from 0, the buttons pressed are: A, A, B, A, A+B, A, A. What is the final score? (Enter the number.)

::: solution
| press | score |
|---|---|
| (start) | 0 |
| A | 1 |
| A | 2 |
| B | 1 |
| A | 2 |
| A+B | 0 |
| A | 1 |
| A | 2 |

The final score is **2**.
:::
:::

::: exercise The lamp after seven presses {level=2}
Using the on–off switch from [[#ex-toggle]], starting with the heart off, Jo presses A seven times. Is the heart on or off? What is the value of `lamp`? Explain without listing every press.

::: solution
Each press flips the lamp. After 2 presses it is back where it started, so after 6 presses it is off again, and the 7th press switches it **on**. `lamp` is **1**. In general: an odd number of presses means on, an even number means off.
:::
:::

::: exercise Fix the counter {level=2}
Ravi's sheep counter should add 1 each time he presses A. Instead, one press often adds 10 or more. Here is his program. Explain the bug and fix it.

```text
on start
  set sheep to 0

forever
  if button A is pressed then
    change sheep by 1
  show number sheep
```

::: solution
The `forever` loop goes round many times while Ravi's finger is on the button, and each time round `button A is pressed` is still true, so `sheep` goes up again and again. A check in a loop means "while held", not "once per press". Fix: use the event instead.

```text
on start
  set sheep to 0
  show number sheep

on button A pressed
  change sheep by 1
  show number sheep
```
:::
:::

::: exercise Ten presses round the circle {level=3 check="1"}
The bike light from [[#ex-modes]] starts in mode 0. Which mode is it in after **10** presses of A? (Enter the mode number.)

::: solution
The modes go round in a circle of three: 1, 2, 0, 1, 2, 0, … After every 3 presses the light is back in mode 0. After 9 presses (3 × 3) it is in mode 0, so the 10th press makes it mode **1**.

| presses | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| mode | 1 | 2 | 0 | 1 | 2 | 0 | 1 | 2 | 0 | **1** |
:::
:::

::: exercise A button race {level=3}
Two players race to press their button as many times as they can: player 1 presses A and player 2 presses B. When a grown-up presses A and B together, the micro:bit shows "1" if player 1 has more presses, "2" if player 2 has more, and "=" if it is a draw. Write the program. What does it show if A was pressed 23 times and B 23 times?

::: solution
```text
on start
  set p1 to 0
  set p2 to 0

on button A pressed
  change p1 by 1

on button B pressed
  change p2 by 1

on button A+B pressed
  if p1 > p2 then
    show string "1"
  else
    if p2 > p1 then
      show string "2"
    else
      show string "="
```

With 23 and 23, `p1 > p2` is false and `p2 > p1` is false, so the last `else` runs and it shows **=**. Test each of the three answers with a friend, and test a draw on purpose: the boundaries are where bugs hide.

(One thing to notice when you test: pressing A and B together to see the result might be counted by the A and B events too if one button goes down a little before the other. A fairer way is to stop counting after a fixed time, which needs ideas from [[physical-computing/building-a-gadget]].)
:::
:::
