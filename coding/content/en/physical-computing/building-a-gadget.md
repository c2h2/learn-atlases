Every gadget in your home was once an idea in someone's head: "wouldn't it be useful if the light came on by itself?", "what if the kettle switched off when the water boiled?". Someone then planned it, built a first rough version, tested it, found out what was wrong, and improved it, many times, before anyone could buy it.

You now know enough to do the same. You can light the display ([[physical-computing/lights-and-displays]]), read buttons ([[physical-computing/buttons-and-inputs]]) and sensors ([[physical-computing/sensors]]), make sounds ([[physical-computing/sound-and-music]]) and send radio messages ([[physical-computing/radio-messages]]). In this chapter we put these together to design, build and test a gadget for a real purpose. We follow three projects, a night light, a step counter and a reaction game, and on the way we meet the habits that make projects work: writing down what the gadget must do, building a little at a time, testing with a plan, and finding bugs calmly, as in [[scratch-programming/debugging-scratch]].

## Starting with a purpose {#sec-purpose}

A good gadget starts with a **person** and a **problem**, not with a block. "My little brother is scared of the dark, but a light on all night stops him sleeping" is a much better start than "I want to use the light sensor".

::: definition Success criteria {#def-criteria}
**Success criteria** are short sentences that say what the finished gadget must do, written so that each one can be **tested** with a clear yes or no. "The light is nice" cannot be tested; "the light comes on within 5 seconds of the room going dark" can.
:::

::: example Criteria for a night light {#ex-criteria}
Write success criteria for a night light for a younger brother who is scared of the dark.

::: solution
1. When the bedroom light is switched off, the night light comes on within 5 seconds.
2. When the bedroom light is switched on again, the night light goes off within 5 seconds.
3. The light is dim enough not to keep him awake (brightness at most about a quarter of full).
4. Pressing A switches the night light off completely, for when he wants it dark.
5. It runs for a whole night on its battery pack.
6. It does not flicker on and off when the room is half dark.

Each one can be checked: switch off the light and count the seconds; press A and look. Criterion 6 comes from what we learned about wobbling readings in [[physical-computing/sensors]]. Criterion 5 is one we can test only with a real board and batteries, not in the simulator.
:::
:::

::: algorithm The design cycle {#alg-design}
1. **Purpose.** Who is the gadget for, and what problem does it solve?
2. **Criteria.** Write the success criteria.
3. **Inputs and outputs.** List the buttons, sensors, display, sounds and radio the gadget needs, and the variables it must remember.
4. **Plan.** Sketch how it behaves: a flowchart, a state machine or a list of event handlers in words.
5. **Build a little, test a little.** Add one part at a time and test it before adding the next.
6. **Test against the criteria** with a test plan, and fix what fails.
7. **Show it to the person it is for.** Watch them use it, listen to what they say, and go back to step 4 to improve it.
:::

The cycle is a **loop**: after showing it to people, you nearly always go round again. Professional engineers work in the same way.

The night light has three modes, so its plan can be drawn as a state machine, like the bike light in [[physical-computing/buttons-and-inputs]].

::: widget fsm
states: Auto=Automatic; Off=Always off; On=Always on
start: Auto
transitions: Auto,A,Off; Off,A,On; On,A,Auto; Auto,dark,Auto; Auto,light,Auto
caption: The night light's plan. In Automatic mode the light follows the sensor: "dark" and "light" are readings, and they do not change the mode. Button A moves on to the next mode. Starting from Automatic, press A three times: where are you? Is there a way to get from Always on straight to Always off? Should there be?
:::

## Build a little, test a little {#sec-build}

The worst way to build a gadget is to put in every block at once, download it, and find that nothing works. Which of the thirty blocks is wrong? Nobody knows.

::: theorem One step at a time {#thm-one-step}
Add **one** new part, then test it, before adding the next. When something stops working, the bug is almost certainly in the part you added last. When fixing a bug, change **one** thing, then test again, so you know which change mattered.
:::

::: example Building a step counter in stages {#ex-stages}
A step counter is clipped to a shoe or held in a pocket and counts the jolts of walking. Plan to build it in three stages, with a test after each.

::: solution
**Stage 1: a counter that works with a button.** Before using the motion sensor, check the counting part on its own.

```text
on start
  set steps to 0

on button A pressed
  change steps by 1
  show number steps
```

*Test:* press A five times; the display should show 1, 2, 3, 4, 5.

**Stage 2: count shakes instead.** Replace the button with the `on shake` event.

```text
on shake
  change steps by 1
```

and use button A to **show** the count:

```text
on button A pressed
  show number steps
```

*Test:* shake it five times firmly, press A, expect 5. Walk 20 steps holding it in your hand, press A. Write down what it says.

**Stage 3: reset and a goal.** Add `on button A+B pressed` to set `steps` back to 0, and inside `on shake` an `if steps = 100 then` with a short tune.

*Test:* reset, check it shows 0; then count to 100 (shaking, or temporarily set the goal to 5 to save your arm!) and listen for the tune.

At each stage, if a test fails, the bug is in the few blocks just added.
:::
:::

In stage 2, many people find that walking 20 steps gives a count of 8 or 12 instead of 20: a gentle step is not a strong enough jolt for the `on shake` event. So we look at the real readings, as in [[physical-computing/sensors#alg-threshold]]. The block `acceleration (mg) strength` gives the total pull on the board in all directions: about 1000 when it is still, and more at each jolt of a step. Here are 2 seconds of readings, one every tenth of a second, from a board held while walking.

::: widget plot
f: t
x: 0, 2
y: 800, 1900
sliders: t=1500:1000:1850:50
points: 0,1000; 0.1,1080; 0.2,1650; 0.3,1420; 0.4,980; 0.5,900; 0.6,1010; 0.7,1720; 0.8,1550; 0.9,1060; 1,950; 1.1,1000; 1.2,1600; 1.3,1380; 1.4,990; 1.5,920; 1.6,1040; 1.7,1780; 1.8,1610; 1.9,1020
labels: \text{threshold } t
caption: Each dot is one reading of acceleration strength (up) at a time in seconds (across); the line is a threshold. There were 4 steps. With t = 1500, count the dots above the line: there are 6, because two of the steps gave two high readings in a row. Move the slider. Is there any threshold where exactly 4 dots are above the line? What happens at t = 1750?
:::

::: example A better step detector {#ex-detector}
Using the readings in the figure, a first try counts a step whenever the strength is above 1500. Why does it count 6 instead of 4, and how can we fix it?

::: solution
The first try is:

```text
forever
  if acceleration (mg) strength > 1500 then
    change steps by 1
  pause (ms) 100
```

Every reading above 1500 is counted: 1650, 1720, 1550, 1600, 1780 and 1610, which is **6**. But the 1720 and 1550 belong to the **same** step, and so do the 1780 and 1610. One jolt lasts longer than one tenth of a second.

Fix: after counting a step, wait before looking again, so that the rest of the same jolt is ignored.

```text
forever
  if acceleration (mg) strength > 1500 then
    change steps by 1
    pause (ms) 300
  pause (ms) 100
```

Now after a step is counted, the program waits 300 + 100 = 400 ms before its next reading, skipping the next three readings. Following the readings: 1650 at 0.2 s is counted, and the next reading looked at is at 0.6 s; 1720 at 0.7 s is counted, the next is at 1.1 s; 1600 at 1.2 s is counted, the next at 1.6 s; 1780 at 1.7 s is counted. That makes **4**, one per step. People do not take more than a few steps a second, so the wait does not miss real steps.

Notice that we changed **one** thing (added one `pause`) and tested again, as [[#thm-one-step]] says.
:::
:::

## Testing with a plan {#sec-testing}

::: definition Test plan {#def-test-plan}
A **test plan** is a table of tests. Each row says what to do, what **should** happen (the expected result), what **did** happen (the actual result), and whether the test passed. Tests check each success criterion, and especially the unusual cases: pressing at the wrong moment, values on a threshold, flat batteries.
:::

::: example A reaction game and its test plan {#ex-reaction}
Two players sit opposite each other, one with button A and one with button B. Someone shakes the micro:bit to start a round. After a random wait of 2 to 5 seconds, a heart appears, and the first player to press their button wins. Anyone who presses **before** the heart loses the round. Here is a first version, using a variable `state`: 0 = no round, 1 = waiting, 2 = heart showing.

```text
on start
  set state to 0

on shake
  if state = 0 then
    clear screen
    set state to 1
    pause (ms) (pick random 2000 to 5000)
    set state to 2
    show icon ♥

on button A pressed
  if state = 2 then
    set state to 0
    show string "A"
  else
    if state = 1 then
      set state to 0
      show string "B"

on button B pressed
  if state = 2 then
    set state to 0
    show string "B"
  else
    if state = 1 then
      set state to 0
      show string "A"
```

Test it with this plan:

| # | what to do | expected | actual | pass? |
|---|---|---|---|---|
| 1 | shake, wait for the heart, A presses | "A" wins | "A" | yes |
| 2 | shake, wait for the heart, B presses | "B" wins | "B" | yes |
| 3 | shake, A presses **before** the heart | "B" wins, round over | "B", then the heart appears anyway | **no** |
| 4 | press A with no round going | nothing | nothing | yes |

Find the bug that test 3 shows, and fix it.

::: solution
In test 3, A presses during the wait. Button A's handler sees `state = 1`, sets `state` to 0 and shows "B": correct so far. But the `on shake` handler is still in the middle of its `pause`. Event handlers run side by side, so when its pause ends, it carries on: it sets `state` to 2 and shows the heart, starting a round nobody asked for.

Fix: after the pause, only show the heart if the round is **still** waiting.

```text
on shake
  if state = 0 then
    clear screen
    set state to 1
    pause (ms) (pick random 2000 to 5000)
    if state = 1 then
      set state to 2
      show icon ♥
```

Now, if someone pressed too early, `state` is already 0 when the pause ends, so no heart appears. Run all four tests again, not just test 3: a fix can break something that used to work. This bug would never have been found by playing the game "properly"; it took a test that deliberately did the wrong thing.
:::
:::

The game's behaviour as a state machine makes the "too early" path clear to see:

::: widget fsm
states: Ready=No round; Wait=Waiting for heart; Go=Heart showing
start: Ready
transitions: Ready,shake,Wait; Wait,time_up,Go; Wait,press_early,Ready; Go,press,Ready
caption: Press the buttons to play through rounds. Try "press_early" while waiting: the round ends and the machine is back in No round, so a later "time_up" has no arrow there. That missing arrow is exactly what the fix in the example makes the program respect.
:::

::: warning It worked on my desk
A gadget that works perfectly on the desk often fails in real use. The night light's threshold was chosen in daylight at school, but the bedroom at night is lit by a street lamp. The step counter was tested in a hand, but it lives in a coat pocket where every movement is softer. The batteries were new on the test day. Always **test where and how the gadget will really be used**, with the real person, and take new readings there if needed. Changing a threshold after testing is not failure; it is how gadgets get good.
:::

::: quiz
After adding a new feature, Zak's gadget stops working. He then changes four different blocks at once to try to fix it, and now it works. What is the problem with how he fixed it?
- [ ] nothing: it works now
- [x] he does not know which change fixed it, or whether the other changes broke something else
- [ ] he should have started again from an empty project
- [ ] he should have used more variables
::: solution
Changing many things at once hides which change mattered, and the other three changes may have added new bugs that his tests have not found yet. Change one thing, test, and repeat ([[#thm-one-step]]).
:::
:::

## Making it real {#sec-making}

A gadget is more than a program. It needs a body (a **case**), a power supply and a way to be used comfortably.

- **Case.** Cardboard, a small food box or a 3D-printed holder all work. Cut a window for the LEDs, holes for buttons A and B, and keep the gold edge connector clear if you use crocodile clips. A night light glows nicely behind tracing paper.
- **Power.** Use the battery pack from your kit, fixed with tape or a rubber band so that its wire is not pulled. Take the batteries out when the gadget is stored.
- **Safety.** No water (a plant-watering gadget sits **next to** the pot, inside a sandwich bag, never in the soil); never cover a working gadget with anything that could get warm; no mains electricity, ever; and keep batteries away from metal such as keys and coins, as in [[physical-computing/microcontrollers]].
- **Instructions.** Write a small card: "Press A to switch off. Shake to start a game." The person using it was not there when you built it.

Then show it. Watch quietly while someone uses it **without** your help: where do they get stuck? Write down what they say. Their surprises are your next list of improvements.

::: quiz
Which success criterion can be tested with a clear yes or no?
- [ ] "The game is fun."
- [ ] "The step counter is good."
- [x] "After 20 steps in a pocket, the count is between 18 and 22."
- [ ] "The night light looks nice."
::: solution
"Between 18 and 22 after 20 steps" can be checked: walk 20 steps and read the number. The others are opinions. They are still worth asking people about, but they need to be turned into something measurable before they can be criteria.
:::
:::

::: history
In 2005, at the Interaction Design Institute Ivrea in Italy, Massimo Banzi, David Cuartielles and their colleagues created **Arduino**, a cheap microcontroller board meant for artists, designers and students rather than engineers. People soon used it for everything: plant waterers, weather stations, musical instruments, robots and art. It helped start the **maker movement**, in which people build gadgets for themselves and share their designs and programs so that others can copy and improve them. The micro:bit (2016) brought the same idea into classrooms, with the board's sensors already built in.
:::

## Try it yourself

**Your own gadget.** Choose one of these, or invent your own: a box that plays a tune when it is opened (light sensor), a "quiet please" sign that frowns when the room is noisy (sound level, V2), a dice for a board game, a tilt maze game on the display, a door buzzer that sends a radio message to a second board in another room, a plant reminder, a reaction game for the family.

Follow [[#alg-design]] and keep a small **project book**:

1. Who is it for? What problem does it solve?
2. Your success criteria (at least four).
3. Inputs, outputs and variables.
4. Your plan: a flowchart, a state machine or a list of event handlers.
5. Each stage you built and how you tested it.
6. Your test plan, with expected and actual results.
7. What the person said when they used it, and what you improved.

Then present it to your class or family: show it working, show one bug you found and how you fixed it, and say what you would add next.

## Where this leads

You have built a real **embedded system**: a computer inside a gadget, doing one job. [[computer-hardware/embedded-systems]] looks at the microcontrollers inside cars, traffic lights and washing machines. The design cycle of purpose, criteria, plan, build, test and improve is how all software is made; [[software-projects]] follows it for bigger programs, with requirements, test plans and evaluation. If you enjoyed making things that move, Python on the micro:bit and boards such as the Raspberry Pi Pico are a good next step, and [[python-1]] teaches the language.

::: summary
- Start with a **person** and a **problem**, then write **success criteria**: things the gadget must do, each testable with a yes or no.
- Follow the **design cycle**: purpose, criteria, inputs and outputs, plan, build, test, show, improve, and go round again.
- Plan with a flowchart or a **state machine** when a gadget has several modes or stages.
- **Build a little, test a little**: add one part at a time, and change one thing at a time when fixing bugs.
- Look at **real readings** before choosing thresholds, and ignore repeated readings from one event (a pause after counting).
- A **test plan** lists what to do, the expected and the actual result. Include tests that do the wrong thing on purpose, and run all the tests again after a fix.
- Test where the gadget will really be used, with the real person. Handle batteries safely and keep water and mains electricity away.
:::

## Exercises

::: exercise Testable or not? {level=1}
Which of these could be success criteria for a door alarm, because they can be tested with a yes or no? Rewrite one that cannot be tested so that it can.

1. "The alarm beeps within 2 seconds of the door opening."
2. "The alarm is really good."
3. "Pressing A stops the beeping."

::: solution
1 and 3 can be tested: open the door and time it; press A and listen. 2 cannot: "really good" is an opinion. One way to rewrite it: "The alarm beeps every time the door is opened, in 10 out of 10 tries."
:::
:::

::: exercise Inputs and outputs {level=1}
A gadget for a classroom shows a green tick when it is quiet and plays a short tune and shows a sad face when it gets too loud. List its inputs, outputs and any variable it might need. Which version of the micro:bit does it need, and why?

::: solution
**Input:** the microphone, read with `sound level`. **Outputs:** the LED display (tick or sad face) and the speaker (tune). A **variable** could count how many times it got too loud in a lesson. It needs a **micro:bit V2**, because only the V2 has a microphone (and a built-in speaker).
:::
:::

::: exercise The design cycle in order {level=1}
Put these steps of the design cycle in order: (a) build one part and test it; (b) write the success criteria; (c) show it to the person it is for; (d) decide who it is for and what problem it solves; (e) plan with a flowchart or state machine.

::: solution
**(d), (b), (e), (a), (c)** — and then, usually, back to (e) to improve it.
:::
:::

::: exercise Count the high readings {level=2 check="6"}
A first-try step counter counts **every** reading above 1500 (no extra pause). The readings are those in the figure of [[#sec-build]]: 1000, 1080, 1650, 1420, 980, 900, 1010, 1720, 1550, 1060, 950, 1000, 1600, 1380, 990, 920, 1040, 1780, 1610, 1020. How many steps does it count? (Enter the number.)

::: solution
The readings above 1500 are 1650, 1720, 1550, 1600, 1780 and 1610: **6**. (There were really 4 steps; see [[#ex-detector]] for why the count is too high.)
:::
:::

::: exercise What went wrong? {level=2}
Here is part of Ola's test plan for a night light (on when `light level < 60`). Which test failed? Suggest what to do next.

| # | what to do | expected | actual |
|---|---|---|---|
| 1 | cover the LEDs with a hand | light on | light on |
| 2 | point at the ceiling lamp | light off | light off |
| 3 | in the bedroom at night, curtains open | light on | light off |

::: solution
**Test 3** failed: the night light stayed off in the bedroom at night. The street lamp outside probably makes the bedroom brighter than 60 at night. Next: show the light level on the display ([[physical-computing/sensors#ex-show]]), take readings in the bedroom at night and in the evening with the room light on, and choose a new threshold halfway between, following [[physical-computing/sensors#alg-threshold]]. Then run all three tests again.
:::
:::

::: exercise Too many changes {level=2}
Mo's reaction game worked. Then he added a sound at the start, changed the random wait from 2–5 seconds to 1–3 seconds and renamed two variables, all at once. Now pressing A never wins. Describe how he should find the bug.

::: solution
He should go back to the last version that worked (or undo the changes) and then make the three changes **one at a time**, testing after each one: add the sound and test; change the random wait and test; rename the first variable and test; rename the second and test. The test after which pressing A stops winning points to the change with the bug. Renaming variables is a likely suspect: if he made a new variable instead of renaming the old one, some blocks may still use the old name. A variable that one handler sets and another never sees can make `if state = 2` never true.
:::
:::

::: exercise Counting with a pause {level=3 check="2"}
The improved step counter from [[#ex-detector]] (count, then wait 300 ms extra, with readings every 100 ms, so after a count the next three readings are skipped) uses the same readings as the exercise *Count the high readings*. (a) Check that it counts 4 steps with a threshold of 1500. (b) How many does it count if the threshold is raised to 1700? (Enter the answer to (b).) (c) Which threshold is better, and why?

::: solution
(a) It counts the readings at 0.2 s (1650), 0.7 s (1720), 1.2 s (1600) and 1.7 s (1780). After each count it skips three readings (for example after 0.7 s it skips 1550, 1060 and 950), so the second high reading of each step is ignored: **4** steps.

(b) Only 1720 and 1780 are above 1700, so it counts **2**: it misses the gentler steps (1650 and 1600).

(c) 1500 is better: with the pause, it counts each real step once. 1700 is too high and misses softer steps. A threshold that is too low would count small wobbles as steps, so the best value lies between the "still" readings (about 1000) and the step readings, and must be tested with real walking.
:::
:::

::: exercise A gadget for Grandad {level=3}
Grandad sometimes forgets whether he has taken his evening tablet. Design a gadget for him using one micro:bit. Give (a) four success criteria, (b) inputs, outputs and variables, (c) a plan as a list of event handlers in words, (d) two tests that try to break it. (Tablets themselves are a job for grown-ups: the gadget only reminds; it never decides about medicine.)

::: solution
One good design (yours may differ):

(a) Criteria: 1. When Grandad presses A after taking his tablet, the display shows a tick. 2. The tick stays until the next morning, so a glance shows "taken". 3. A second press of A does not undo the tick. 4. In the evening, if A has not been pressed, the display shows a gently flashing tablet picture.

(b) Inputs: button A; light level (to notice morning and evening). Outputs: the display (tick, flashing picture). Variables: `taken` (0 or 1).

(c) Plan:
- `on start`: set `taken` to 0.
- `on button A pressed`: set `taken` to 1 and show a tick.
- `forever`, once a minute: if it is light (morning, after a dark night), set `taken` to 0 and clear the screen. If it is evening (getting dark) and `taken` is 0, flash the tablet picture.

(d) Tests that try to break it: press A twice and check the tick is still there; cover the board with a hand for a few seconds in the daytime and check it does not reset `taken` (a quick shadow is not a morning: a fix is to require several dark readings in a row, then several light ones, as in the fridge alarm of [[physical-computing/sensors]]).

Showing it to Grandad matters most: perhaps he finds the button too small, and a large card button on pin 0 would help. Then round the design cycle again.
:::
:::
