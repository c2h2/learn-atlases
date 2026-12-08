Think of a doorbell. It does nothing at all, all day long, until somebody presses the button. Then *ding-dong!* It rings. Then it waits again for the next press.

A toaster waits until you push the lever down. A lamp waits until you press its switch. They are all waiting for something to happen, and when it happens, they do their job.

Scripts in a block app can wait too. A script can sit quietly until you tap the green flag, or until you tap the character, and then it springs into action. In this lesson we learn how to choose **what starts a script**.

## Something happens: an event {#sec-event}

::: definition Event {#def-event}
An **event** is something that happens, such as a tap on the screen, a click of the mouse or a button being pressed.
:::

The doorbell's event is "somebody pressed the button". The toaster's event is "somebody pushed the lever down". Can you think of other things at home that wait for an event? A microwave, a torch, a music box?

In a block app, we put a special block at the very **start** of a script. It says which event the script is waiting for.

::: definition Start block {#def-start}
A **start block** goes at the beginning of a script. It tells the script to wait until its event happens, and then to run.
:::

In ScratchJr the start blocks are yellow. In Scratch, which older children use, they are called hat blocks, because they sit on top of a script like a hat. In every app, nothing can go before a start block: it is always first.

## The green flag {#sec-flag}

Most block apps have a **green flag** near the top of the screen. It works like the GO button on a floor robot. Tapping it is an event, and every script that starts with `when green flag tapped` begins to run.

```text
when green flag tapped
move right 3
say "Hello"
```

Read it like this: "When the green flag is tapped, move right 3, then say Hello."

::: theorem A script waits for its event {#thm-wait}
A script that begins with a start block does nothing until its event happens. When the event happens, the script runs from the first block to the last. Each time the event happens again, the script runs again.
:::

::: proof
The start block is like the doorbell's button: until it is pressed, nothing rings. The computer keeps checking, "Has it happened yet? Has it happened yet?", and only when the answer is yes does it go on to the next block. Once the script reaches its last block it stops, and the start block goes back to waiting.
:::

Here is the same idea as a flowchart. Follow the arrows with your finger.

::: widget flowchart
nodes: s,start,Start; w,decision,Has the green flag been tapped?; m,process,move right 3; h,process,say "Hello"; e,stop,Stop
edges: s>w; w>m,Yes; w>w,No; m>h>e
caption: The diamond asks a question. While the answer is No, the arrow goes round and asks again: the script is waiting. When the answer is Yes, the blocks run one after another. Where does your finger go if nobody ever taps the flag?
:::

::: example Tapping the wrong thing {#ex-wrong}
The cat has this script:

```text
when green flag tapped
move right 3
```

Nora taps the cat. What happens? Then she taps the green flag. What happens now?

::: solution
When Nora taps the cat, **nothing happens**. The script is waiting for the green flag, not for a tap on the cat.

When she taps the green flag, the event happens, so the script runs: the cat walks 3 squares to the right.
:::
:::

## Tap the character {#sec-tap}

Another start block waits for **a tap on the character**. On a computer, a click with the mouse does the same.

```text
when tapped
hop
say "Boing!"
```

This is perfect for things you want to happen again and again, whenever someone touches the character: a dog that barks, a ball that bounces, a button that makes a sound.

::: example Tap, tap, tap {#ex-tap}
The frog has this script:

```text
when tapped
say "Ribbit"
```

Ben taps the frog three times, waiting for it to finish each time. How many times does the frog say "Ribbit"?

::: solution
**3 times.** Each tap is a new event, and each time the event happens the script runs again, from the start. That is the last part of [[#thm-wait]].
:::
:::

::: example Two scripts, one character {#ex-two}
A character can have more than one script. The cat has these two:

```text
when green flag tapped
move right 2
```

```text
when tapped
hop
```

Ava taps the green flag once, then taps the cat twice. What does the cat do?

::: solution
We take the events in order.

1. Green flag: the first script runs, and the cat walks **2 squares right**. The second script does not run, because nobody tapped the cat.
2. Tap on the cat: the second script runs, and the cat **hops**.
3. Another tap: the cat **hops** again.

At the end the cat is 2 squares to the right of where it began, and it has hopped twice. Each script waited for its own event.
:::
:::

::: quiz
The dog's script is `when tapped`, `say "Woof"`. What makes the dog say "Woof"?
- [ ] Tapping the green flag
- [x] Tapping the dog
- [ ] Nothing: it says it straight away
::: solution
The start block is `when tapped`, so the script waits for a tap on the dog. The green flag does not start it.
:::
:::

## Bumping into something {#sec-bump}

Some apps have a start block that waits for a character to be **bumped**: another character moves into it and touches it. In ScratchJr it is called *Start on Bump*.

```text
when bumped
say "Ouch!"
```

Now if a ball rolls into this character, the character says "Ouch!". Nobody has to tap anything: the bump is the event.

::: example The rocket and the moon {#ex-bump}
A rocket and a moon are on the screen. The moon is 4 squares to the right of the rocket, in the same row. The rocket has a green flag script, and the moon has a bump script:

```text
when green flag tapped
move right 4
```

```text
when bumped
say "Welcome!"
```

What happens when we tap the green flag?

::: solution
The rocket's script starts and the rocket flies 4 squares to the right, so it reaches the moon and touches it. That touch is a bump, which is the moon's event, so the moon's script runs and the moon says "**Welcome!**". One script made the event that started the other. (If the rocket stopped far away from the moon, it would never touch it, and the moon would stay quiet.)
:::
:::

## Choosing how a script starts {#sec-choose}

Which start block should you use? Ask: **"When do I want this to happen?"**

::: algorithm Choosing a start block {#alg-choose}
1. Say out loud when the script should run: "at the very beginning", "when someone touches the cat", or "when the ball hits it".
2. At the beginning, when the show starts: use `when green flag tapped`.
3. Whenever somebody touches the character: use `when tapped`.
4. When another character touches it: use `when bumped`.
5. Put the start block first, then snap the other blocks after it.
:::

::: warning A script with no start block
A script without a start block will still run if you tap the script itself in the coding area. That makes it look fine while you are building. But when you tap the green flag, or show your project to a friend, that script **never starts**, because it is not waiting for any event. If part of your project does not happen when you tap the green flag, check that every script has a start block.
:::

In the picture below, the **Run** button is our green flag: press it to start the script. **Reset** puts the robot back at its start, ready to go again.

::: widget gridrobot
cols: 6
rows: 3
start: 1, 2, E
goal: 4, 2
program: forward 3
caption: Imagine this script begins with "when green flag tapped". Nothing happens until you press Run, the green flag. Press it and watch. Did the robot move before you pressed it?
:::

::: intuition For the grown-up
Most programs you use every day are **event-driven**: a phone, a game or a web page sits waiting, and code runs when you tap, type or click. Start blocks are a child's first contact with this idea. Two things to watch for: children often put a start block somewhere in the middle of a script (in most apps it will not snap there), and they often forget start blocks altogether because tapping the script runs it anyway. A good test is "tap only the green flag and see what happens".
:::

::: history
In **1968**, in the city of San Francisco, an American inventor called **Douglas Engelbart** showed a large audience a new way to use a computer. In his hand he held a little wooden box on wheels, with a button on top. People called it a **mouse**. Moving it moved a pointer on the screen, and every click of the button was an event that told the computer "do something now". Today we tap screens with our fingers, but the idea is the same.
:::

## Try it yourself

**The event game.** Play with a grown-up or a friend. Each player chooses a secret event and an action, such as "when you clap, I hop" or "when you say *banana*, I spin round". Now do different things until you find the other player's event!

**Three ways to start.** If you have a block app, give one character three short scripts: one that starts with the green flag, one that starts with a tap, and (if your app has it) one that starts with a bump. Tap the flag, then the character. Which scripts ran each time?

## Where this leads

In [[block-coding/moving-characters]] we fill our scripts with movement. In [[block-coding/many-characters]] one green flag starts scripts on several characters at once, and characters send each other messages, which are events too. Older children meet many more events, such as key presses, in [[scratch-programming/events-and-scripts]].

::: summary
- An **event** is something that happens, such as a tap, a click or a bump.
- A **start block** goes first in a script. The script waits until that event happens, and then runs.
- `when green flag tapped` starts a script when the green flag is tapped, like a GO button.
- `when tapped` starts a script each time someone taps the character.
- `when bumped` starts a script when another character touches this one.
- Each time the event happens, the script runs again from the beginning.
- A script without a start block does not run when you tap the green flag.
:::

## Exercises

::: exercise Spot the event {level=1}
Which of these is an event: a tap on the screen, the colour blue, or the number 5?

::: solution
**A tap on the screen** is an event, because it is something that happens. The colour blue and the number 5 are things, not happenings.
:::
:::

::: exercise Where does it go? {level=1}
Where in a script does the start block go: at the beginning, in the middle or at the end?

::: solution
At the **beginning**. A start block is always the first block of a script.
:::
:::

::: exercise Which start block? {level=1}
You want a duck to quack every time someone taps it. Which start block should its script begin with?

::: solution
`when tapped`. The quack should happen whenever someone taps the duck.
:::
:::

::: exercise Count the hops {level=2 check="5"}
A kangaroo has the script `when tapped`, `hop`. Maya taps the green flag twice and then taps the kangaroo five times. How many times does the kangaroo hop? (Enter the number.)

::: solution
**5** times. The green flag does not start this script, so the two flag taps do nothing. Each of the five taps on the kangaroo runs the script once.
:::
:::

::: exercise Fix the script {level=2}
Sophie wants the cat to walk across the screen as soon as she taps the green flag. Her script is:

```text
move right 5
when green flag tapped
```

What is wrong? Write the script the right way round.

::: solution
The start block must come **first**. (In most apps it will not even snap on after another block.) The fixed script:

```text
when green flag tapped
move right 5
```
:::
:::

::: exercise Away from the screen: doorbell scripts {level=2}
With a grown-up, find three things at home that wait for an event. For each one, say its "script" out loud, like this: "When the button is pressed, ring."

::: solution
Many answers are right. Some ideas: "When the switch is pressed, light up" (a lamp). "When the lever is pushed down, toast the bread" (a toaster). "When the door opens, turn on the light" (a fridge). "When someone walks near, open" (automatic doors in a shop). Each has one event and an action.
:::
:::

::: exercise Flag, tap, flag {level=3 check="6"}
The cat has two scripts:

```text
when green flag tapped
move right 3
```

```text
when tapped
say "Meow"
```

Leo taps the green flag, then the cat, then the green flag again, and the cat stays where it is between scripts. How many squares to the right of where it began is the cat now? (Enter the number.)

::: solution
The first green flag moves the cat 3 squares right. The tap makes it say "Meow" but not move. The second green flag runs the first script again, from where the cat is now, so it moves 3 more squares. In all, 3 + 3 = **6** squares to the right.
:::
:::

::: exercise The ball and the cup {level=3}
A ball is 3 squares to the left of a cup, in the same row. The cup should say "Goal!" when the ball reaches it, and the ball should start rolling when someone taps it. Write one script for the ball and one for the cup.

::: solution
The ball:

```text
when tapped
move right 3
```

The cup:

```text
when bumped
say "Goal!"
```

Tapping the ball starts its script; it rolls 3 squares right and touches the cup; the bump starts the cup's script.
:::
:::
