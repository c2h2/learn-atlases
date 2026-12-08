"Three… two… one… blast off!" Say it with a grown-up. Did you say the numbers all at once, "threetwoone"? No! You waited a little between them. The waiting is part of the fun: it makes everyone ready for the blast off.

Characters on the screen can talk and make sounds too. They can show words in a **speech bubble**, like a comic, and play sounds, even sounds you record with your own voice. And there is a block that tells a character to **wait**, so that everything happens at just the right moment. In this lesson we make characters talk, sing and count down.

## Speech bubbles {#sec-say}

::: definition Speech bubble {#def-bubble}
A **speech bubble** is a shape above a character with words inside. It shows what the character is saying, as in a comic.
:::

The block that makes a speech bubble is `say`. You tap it and type the words, or a grown-up types them for you.

```text
when tapped
say "Hello! I am Pip."
```

Now when you tap Pip, a bubble with "Hello! I am Pip." appears above it. In ScratchJr the say block is purple, with the other blocks that change how a character **looks**.

::: example A greeting {#ex-greet}
The dog should walk onto the stage and then say "Woof! Let's play!". Write the script.

::: solution
First the walk, then the words, so the moving block comes first.

```text
when green flag tapped
move right 4
say "Woof! Let's play!"
```

If we swapped the two blocks, the dog would talk first and walk afterwards. Order still matters, just as in [[block-coding/blocks-that-snap#thm-order]].
:::
:::

## Sounds {#sec-sounds}

::: definition Sound block {#def-sound}
A **sound block** makes the computer play a sound when the script reaches it.
:::

Most block apps have a few sounds ready to use. ScratchJr has a **pop**. You can also **record** your own sounds with the tablet's microphone: a moo, a laugh, a whoosh, or a word. Each recording becomes a new sound block, ready to snap into a script.

```text
when tapped
play sound "moo"
```

Now each tap on the cow plays your moo. A grown-up can help with recording; you may need to tap "allow" so the app can use the microphone.

::: example A farm that makes noises {#ex-farm}
On the stage are a cow, a sheep and a duck. Each one should make its own noise when someone taps it. How many scripts do we need, and what does each look like?

::: solution
Each animal needs its own script, so we need **3** scripts, one on each animal. Each starts with `when tapped`, because the noise should come when that animal is tapped. For the cow:

```text
when tapped
play sound "moo"
```

The sheep's script plays "baa" and the duck's plays "quack". Now tapping the sheep makes only the sheep's noise, because only its script is waiting for a tap on the sheep.
:::
:::

::: note Your voice and other people's
Your own sounds are fun to record. Before you record anyone else, ask them first, and stop if they say no. If you share a project, do not put your full name, your address or the name of your school in it, in words or in sounds. Then only the people you know can tell it is yours.
:::

## Waiting {#sec-wait}

::: definition Wait block {#def-wait}
A **wait block** makes a script stop for a little while and then carry on. Its number says how long to wait.
:::

In this course we write waits as `wait 1 second`. Different apps count time in different ways. ScratchJr counts in **tenths** of a second, so 1 second is `10`, 2 seconds is `20` and half a second is `5`.

::: theorem A wait holds up the blocks after it {#thm-wait}
While a script is waiting, its next block does not start. When the wait is over, the script carries on with the next block. Blocks before the wait have already happened.
:::

::: proof
Blocks run one at a time, in order. The wait block is one of them, and its job is to take time. So the next block has to wait its turn until the wait block is finished, like children waiting in a line behind someone who is tying a shoelace.
:::

::: example Countdown {#ex-countdown}
Make a rocket count down from 3, with a pause of 1 second between numbers, and then fly up. How many seconds of waiting are in the script?

::: solution
Say a number, wait, say a number, wait, and so on:

```text
when green flag tapped
say "3"
wait 1 second
say "2"
wait 1 second
say "1"
wait 1 second
say "Blast off!"
move up 5
```

There are **3** wait blocks of 1 second each, so 1 + 1 + 1 = **3 seconds** of waiting. In ScratchJr each wait block would show the number 10.
:::
:::

You can step through the countdown below. Each wait adds 1 to `t`, the number of seconds so far, and each `say` shows its words under **Output**.

::: widget flowchart
nodes: s,start,Green flag; a,io,say "3" | Output "3"; w1,process,wait 1 second | t = t + 1; b,io,say "2" | Output "2"; w2,process,wait 1 second | t = t + 1; c,io,say "1" | Output "1"; w3,process,wait 1 second | t = t + 1; d,io,say "Blast off!" | Output "Blast off!"; e,stop,Stop
vars: t = 0
caption: Press Step to go one box at a time. Watch t: it goes up by 1 at every wait. What is t when the rocket says "Blast off!"?
:::

::: example Knock knock {#ex-knock}
Zara's cat tells a joke:

```text
when tapped
say "What do you call a sleeping dinosaur?"
say "A dino-snore!"
```

Her friend says, "I didn't have time to guess!" How can Zara fix it?

::: solution
The answer comes straight after the question, so there is no time to think. Zara can put a wait between them:

```text
when tapped
say "What do you call a sleeping dinosaur?"
wait 3 seconds
say "A dino-snore!"
```

Now the question stays up for 3 seconds before the answer comes. (In ScratchJr that wait is `30`.) Good timing is what makes a joke funny.
:::
:::

::: warning Everything happens too fast
Computers are very fast. Without wait blocks, a script of speech bubbles and sounds can rush past before anyone can read or hear it, or two sounds can come so close together that they sound like one. If your script seems to skip a bubble, it probably did not skip it: it showed it for a very short time. Add a wait after it.
:::

## Beats and tunes {#sec-beats}

Sounds, waits and repeat blocks together make music.

::: example A drum beat {#ex-drum}
Make a steady beat: pop, pause, pop, pause, 4 times. How many pops, and how long is all the waiting if each pause is half a second?

::: solution
The pattern "pop, pause" comes again and again, so it goes inside a repeat:

```text
when green flag tapped
repeat 4
  play sound "pop"
  wait half a second
```

We hear **4** pops. The 4 pauses of half a second add up to **2 seconds** of waiting. In ScratchJr, half a second is `wait 5`.
:::
:::

::: quiz
In ScratchJr the wait block counts in tenths of a second. Which number makes a wait of 1 second?
- [ ] 1
- [x] 10
- [ ] 100
::: solution
**10**. Ten tenths make one whole second. `wait 1` would be only a tenth of a second, a blink.
:::
:::

::: intuition For the grown-up
Wait blocks bring **time** into programs, and with it the idea of *timing*: in an animation it is not only *what* happens but *when*. Children quickly notice that computers are much faster than people, which is why waits are needed at all. Recording sounds is often the most exciting part of this lesson; it is also a natural moment to talk about privacy and consent (ask before recording others, keep names and addresses out of shared projects). If the tablet asks for microphone permission, let your child see you decide.
:::

::: history
In **1961**, at Bell Labs in the United States, scientists made a big computer called the IBM 7094 **sing** a song, "Daisy Bell". **John Kelly** and **Carol Lochbaum** made the voice, and **Max Mathews** made the music. It sounded wobbly and strange, but it was one of the first times a computer had ever sung. Today a tablet can play any sound you record in an instant.
:::

## Try it yourself

**Slow motion, fast motion.** A grown-up reads out a script: `say "Hello"`, `wait 3 seconds`, `say "Goodbye"`. You act it, counting the wait in your head: "one elephant, two elephants, three elephants". Then the grown-up changes the wait to 1 second, and then to 0. What happens to the show?

**Talking picture.** In a block app, record your voice saying the name of each character in a picture: "This is my dragon!" Give each character a `when tapped` script that plays its sound and shows a speech bubble.

## Where this leads

In [[block-coding/many-characters]] two characters talk to each other, and timing their bubbles with waits makes a conversation. In [[block-coding/telling-a-story]] speech and sounds bring a whole story to life. Scratch has many more sound and music blocks: see [[scratch-programming]].

::: summary
- `say` shows words in a **speech bubble** above a character.
- A **sound block** plays a sound; you can record your own sounds.
- Ask before recording someone else, and keep your name and address out of shared projects.
- A **wait block** pauses a script; the next block starts when the wait is over.
- ScratchJr counts waits in tenths of a second: 1 second is 10.
- Computers are fast, so speech and sounds often need waits to be seen and heard.
- Sounds, waits and repeats make beats and tunes.
:::

## Exercises

::: exercise Bubble or sound? {level=1}
You want the parrot to show the words "Pretty bird!" above its head. Which block do you use: a say block or a sound block?

::: solution
A **say** block. It shows the words in a speech bubble. (A sound block plays a sound you can hear, which is a fine idea too, but it does not show words.)
:::
:::

::: exercise Two seconds {level=1 check="20"}
In ScratchJr, what number do you put on a wait block to wait 2 seconds? (Enter the number.)

::: solution
**20**. One second is 10 tenths, so two seconds is 10 + 10 = 20.
:::
:::

::: exercise What comes first? {level=1}
In the script `say "Hi"`, `wait 2 seconds`, `play sound "pop"`, what do you hear or see first, and what comes last?

::: solution
First the bubble "Hi" appears. Then 2 seconds of waiting. Last, the pop.
:::
:::

::: exercise Count the seconds {level=2 check="5"}
How many seconds of waiting are in this script? (Enter the number.)

```text
when green flag tapped
say "Ready"
wait 2 seconds
say "Steady"
wait 2 seconds
say "Go!"
wait 1 second
move right 8
```

::: solution
2 + 2 + 1 = **5** seconds of waiting.
:::
:::

::: exercise Pop, pop, pop {level=2 check="6"}
How many pops do you hear with this script? (Enter the number.)

```text
repeat 3
  play sound "pop"
  wait 1 second
  play sound "pop"
```

::: solution
There are 2 pops inside the repeat, and the repeat goes round 3 times: 2 + 2 + 2 = **6** pops.
:::
:::

::: exercise Away from the screen: a slow countdown {level=2}
With a grown-up, do a countdown from 5 to "Go!" with a wait of 2 seconds between the numbers, counting "one elephant, two elephants" in your head. Then write it as a script for a rocket.

::: solution
```text
when green flag tapped
say "5"
wait 2 seconds
say "4"
wait 2 seconds
say "3"
wait 2 seconds
say "2"
wait 2 seconds
say "1"
wait 2 seconds
say "Go!"
```

The rocket says six things (5, 4, 3, 2, 1 and "Go!"), and there is a wait between each one and the next, so there are 5 waits of 2 seconds: 10 seconds in all. In ScratchJr each wait shows 20.
:::
:::

::: exercise The joke with no wait {level=3}
Ben's script is `when tapped`, `say "Why did the cookie go to the doctor?"`, `say "It felt crummy!"`. When he taps it, he hardly sees the question. Explain why and fix it.

::: solution
The second say block comes straight after the first, so the question bubble is replaced by the answer almost at once. Put a wait between them:

```text
when tapped
say "Why did the cookie go to the doctor?"
wait 3 seconds
say "It felt crummy!"
```

Any wait long enough to read the question and guess is right; 3 to 5 seconds works well.
:::
:::

::: exercise A shorter countdown {level=3}
Here is a long countdown script. Some blocks come again and again. Can a repeat block make it shorter? Explain.

```text
say "3"
wait 1 second
say "2"
wait 1 second
say "1"
wait 1 second
```

::: solution
Not with the blocks we have. The waits are the same each time, but the say blocks are **different** ("3", then "2", then "1"), so the pattern does not repeat exactly. A repeat block can only repeat blocks that are exactly the same. (Older children learn to do it with a *variable*, a number that counts down, in [[scratch-programming/variables]].) A beat that says the same thing each time, such as "pop, wait, pop, wait", can use repeat.
:::
:::
