Play this with a grown-up. Stand at opposite sides of the room. When someone says "Go!", you both walk towards each other, at the same time, and stop when you meet in the middle. Then shake hands.

That was **two** programs running at once: yours and the grown-up's. Nobody waited for the other to finish. Characters on a screen can do this too. Each character has its own scripts, and when the green flag is tapped, all of them start together. In this lesson we make two characters meet, chat, race and take turns.

## Every character has its own scripts {#sec-own}

When there are several characters on the stage, each one has its **own** scripts. In ScratchJr, the characters are listed down the side of the screen. You tap a character to choose it, and then the coding area shows **that character's** scripts. Tap a different character, and you see different scripts.

::: definition A character's scripts {#def-own}
A character's **scripts** are the scripts that belong to it. They move and change only that character. Each character has its own scripts, and can have as many as it needs.
:::

So the cat's `move right 3` moves the cat, never the dog. If you want the dog to move, you choose the dog and give the dog a script.

::: warning The script on the wrong character
It happens to everyone: you build a whole script while the wrong character is chosen. You wanted the dog to run, but you built the script on the cat, so the **cat** runs! If the wrong character moves, check which character is chosen (it is usually highlighted) and look at its scripts. In ScratchJr you can drag a script onto another character in the list to give that character a copy, and then delete the one in the wrong place.
:::

## All at the same time {#sec-same}

::: theorem The green flag starts everyone {#thm-all}
When the green flag is tapped, every script that starts with `when green flag tapped` begins, on every character, at the same time. Each script then goes on at its own pace, block by block.
:::

::: proof
The green flag is one event, and every green-flag script is waiting for it (that is how start blocks work, as in [[block-coding/start-with-an-event#thm-wait]]). So when the event happens, all of those scripts stop waiting at the same moment. None of them has to wait for another to finish, because each one only waits for the flag.
:::

::: definition At the same time {#def-same}
Two scripts run **at the same time** when the second one does not wait for the first to finish. Both characters move together, like two children walking at once.
:::

::: example Meeting in the middle {#ex-meet}
A cat and a dog are in the same row, 8 squares apart. The cat is on the left. Write a script for each so that they meet in the middle.

::: solution
The middle of 8 squares is 4 squares from each of them. The cat must go 4 squares right, and the dog 4 squares left.

The cat's script:

```text
when green flag tapped
move right 4
```

The dog's script:

```text
when green flag tapped
move left 4
```

When we tap the green flag, both scripts start together. The cat and the dog walk towards each other at the same time and meet in the middle. If the dog's script began with `when tapped` instead, only the cat would move when the flag is tapped.
:::
:::

Here are the two scripts as two robots on the same grid. Run one, then the other: they stop on the same square.

::: widget gridrobot
cols: 9
rows: 3
start: 1, 2, E
goal: 5, 2
program: forward 4
caption: This is the cat, on the left, facing right. Run it and watch where it stops.
:::

::: widget gridrobot
cols: 9
rows: 3
start: 9, 2, W
goal: 5, 2
program: forward 4
caption: This is the dog, on the right, facing left. Its program says forward 4 too, but it is facing the other way. Does it stop on the same square as the cat? On a real screen, both would run at once when you tap the green flag.
:::

::: example A race {#ex-race}
A rabbit and a tortoise both start on the left, one above the other. Both have the script `when green flag tapped`, `move right 10`. Who wins? How could we make the rabbit win?

::: solution
Both scripts start at the same moment, both go 10 squares, and both move at the same speed, so it is a **draw**: they arrive together.

To make the rabbit win, the rabbit needs to be faster. Many apps have a block that sets how fast a character moves. In ScratchJr it is the **set speed** block, with slow, medium and fast. Put `set speed fast` at the start of the rabbit's script:

```text
when green flag tapped
set speed fast
move right 10
```

Now the rabbit zooms ahead. (Or, for a funnier story, give the *tortoise* the fast speed!)
:::
:::

::: quiz
The cat and the dog each have a script that starts with `when green flag tapped`. What happens when you tap the green flag?
- [ ] The cat's script runs, and then the dog's.
- [x] Both scripts start at the same time.
- [ ] Only the script you built first runs.
::: solution
The green flag starts **every** green-flag script at once, on every character.
:::
:::

## Taking turns to talk {#sec-chat}

When two characters talk, they must take turns, or they talk at the same time and nobody can follow. We can use wait blocks to make one character wait while the other speaks.

::: example A little chat {#ex-chat}
Write scripts for a cat and a dog so that the cat says "Hello, Dog!", then the dog says "Hello, Cat!", then the cat says "Shall we play?".

::: solution
Both scripts start with the green flag, so they start at the same time. We use waits to space out the speaking.

The cat:

```text
when green flag tapped
say "Hello, Dog!"
wait 4 seconds
say "Shall we play?"
```

The dog:

```text
when green flag tapped
wait 2 seconds
say "Hello, Cat!"
```

Let us count the seconds:

| time | the cat | the dog |
|---|---|---|
| 0 seconds | says "Hello, Dog!" | is waiting |
| 2 seconds | is waiting | says "Hello, Cat!" |
| 4 seconds | says "Shall we play?" | has finished |

Each character speaks in its turn, 2 seconds apart.
:::
:::

## Sending messages {#sec-messages}

Counting seconds works, but there is a neater way to take turns: one character can **send a message** to the others, like passing a note. In ScratchJr, messages are coloured envelopes.

::: definition Message {#def-message}
A **message** is a signal that one script sends to the others. Any script that starts with `when … message received` begins when that message is sent.
:::

Sending a message is an event, just like tapping the green flag. One script sends it; other scripts are waiting for it.

::: example Your turn! {#ex-turn}
The cat walks to the dog and then the dog should hop and say "You made it!". Use a message so the dog starts only when the cat has arrived.

::: solution
The cat walks, then sends an orange message:

```text
when green flag tapped
move right 5
send orange message
```

The dog waits for the orange message:

```text
when orange message received
hop
say "You made it!"
```

The dog does not need to know how long the walk takes. It waits for the message, and the message is sent only after the cat's `move right 5` has finished. If we change the walk to `move right 7`, the dog still answers at the right moment.
:::
:::

::: intuition For the grown-up
Several scripts running at once is called **concurrency**, and it is one of the big ideas of computing: your phone runs dozens of things at once. It also brings a real difficulty, *coordination*: who goes first? The two answers in this lesson are the same two that programmers use: timing (waits) and **messages** (in Scratch, broadcasts). Messages are more reliable, because they do not depend on guessing how long something takes. If your child's characters talk over each other, ask "Who should go first? How does the second one know?"
:::

::: history
In **1962**, at a university in the United States called MIT, **Steve Russell** and his friends wrote a game called **Spacewar!** on a computer that filled part of a room. Two players each steered a spaceship around a star, at the same time, on the same screen, trying to hit the other ship. The computer had to keep both ships moving together. It was one of the first games where two characters moved at once.
:::

## Try it yourself

**Two-robot play.** You and a grown-up each get a script on a card, for example "move right 3, wave" and "wait for the wave, then clap". Somebody says "green flag!" and you both start at once. Then try a script with a message: the first robot says "orange!" at the end, and the second robot waits for the word "orange".

**Make a conversation.** In a block app, put two characters on the stage. Give each one a green-flag script with speech bubbles and waits, so that they have a three-line conversation. Or use a message so the second character starts talking when the first has finished.

## Where this leads

In [[block-coding/telling-a-story]] many characters with scripts and messages act out a whole story. In Scratch, messages are called broadcasts: see [[scratch-programming/broadcasts]].

::: summary
- Each character has its **own scripts**; they move and change only that character.
- Choose the right character before you build a script.
- The green flag starts every green-flag script, on every character, **at the same time**.
- Characters can meet, chat and race by running scripts at the same time.
- Waits let characters take turns to talk.
- A **message** sent by one script starts other scripts that are waiting for it.
:::

## Exercises

::: exercise Whose script? {level=1}
The cat is chosen, and you build `move up 2`. When it runs, which character moves?

::: solution
The **cat**. The script belongs to the cat, so it moves the cat.
:::
:::

::: exercise Count the scripts {level=1 check="3"}
The cat has two scripts that start with `when green flag tapped`. The dog has one that starts with `when green flag tapped` and one that starts with `when tapped`. How many scripts start when you tap the green flag? (Enter the number.)

::: solution
**3**: the cat's two green-flag scripts and the dog's one green-flag script. The dog's `when tapped` script waits for a tap on the dog.
:::
:::

::: exercise Meet in the middle {level=1 check="3"}
A bee and a butterfly are 6 squares apart in the same row. They should meet in the middle. How many squares does each one move? (Enter the number.)

::: solution
**3** each. Half of 6 is 3, and 3 + 3 = 6.
:::
:::

::: exercise Who speaks first? {level=2}
The owl's script is `when green flag tapped`, `wait 3 seconds`, `say "Twit"`. The mouse's script is `when green flag tapped`, `wait 1 second`, `say "Squeak"`. Who speaks first, and how many seconds after the flag?

::: solution
The **mouse** speaks first, after **1 second**. The owl waits 3 seconds, so it speaks 2 seconds after the mouse.
:::
:::

::: exercise Away from the screen: walking together {level=2}
With a grown-up, stand side by side. You both have the script "take 4 steps forward". Do it once, one after the other: first you, then the grown-up. Do it again at the same time. What is the same at the end, and what is different?

::: solution
At the end you are both 4 steps forward, side by side, either way. What is different is the **time** it took: one after the other takes twice as long as at the same time, because nobody had to wait.
:::
:::

::: exercise The message {level=2}
The ball's script is `when green flag tapped`, `move right 6`, `send orange message`. The goalkeeper's script is `when orange message received`, `say "Saved!"`. When does the goalkeeper speak?

::: solution
Only **after the ball has finished moving 6 squares**, because that is when the ball's script sends the orange message. Until then, the goalkeeper's script is waiting.
:::
:::

::: exercise A head start {level=3}
A cheetah and a snail race. Both move at the same speed. The cheetah's script is `when green flag tapped`, `wait 2 seconds`, `move right 6`. The snail's script is `when green flag tapped`, `move right 6`. Who wins, and why? Change one block so that the cheetah wins.

::: solution
The **snail** wins: both start when the flag is tapped, but the cheetah waits 2 seconds before moving, and they move at the same speed over the same distance. The snail arrives first.

To make the cheetah win, change one block: replace its `wait 2 seconds` with `set speed fast`. Now the cheetah starts at once **and** moves faster, so it wins. (Just deleting the wait would only give a draw, because they would start together and move at the same speed.)
:::
:::

::: exercise Meeting at the tree {level=3}
On the grid, the tree is the square where two friends meet. The cat's script is `when green flag tapped`, `move up 3`, `move right 3`. The dog starts 3 squares to the right of where the cat's walk ends, in the same row. Write the dog's script so that both end at the tree, where the cat's walk ends.

::: solution
The cat's walk ends at the tree. The dog is 3 squares to the right of it, so the dog must move 3 squares left:

```text
when green flag tapped
move left 3
```

Both start when the flag is tapped. The dog arrives first (3 squares instead of 6) and waits at the tree while the cat is still walking.
:::
:::
