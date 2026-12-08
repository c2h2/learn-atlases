In a school play, the actors do not each carry a stopwatch. Nobody thinks "I come on 47 seconds after the curtain opens". Instead they listen for a **cue**: the wolf knocks on the door, and that is the signal for the pig to say "Who's there?". If the wolf speaks a bit slower tonight, it does not matter. The pig waits for the knock.

In [[scratch-programming/events-and-scripts]] we made two sprites take turns by counting seconds: the dog waited 2 seconds because the cat talked for 2 seconds. That works until you change the cat's line to 3 seconds and forget the dog — then they talk over each other. In this chapter we learn the Scratch way of giving cues: **broadcasts**. One sprite sends a message; every script that is listening for it starts. With broadcasts, sprites and the stage can take turns, change scenes and tell a story together, without anyone counting seconds.

## Sending and receiving messages {#sec-messages}

::: definition Broadcast {#def-broadcast}
A **broadcast** is a message sent to the whole project. The block `broadcast message1` sends it. Every script that starts with `when I receive message1` — in any sprite or the stage, including the sender — starts running when the message is sent. A message has a name but carries nothing else.
:::

Both blocks are in the yellow **Events** group. To make a new message, click the menu on either block, choose **New message** and type a name. Use names that say what the message means, such as `start game`, `scene 2`, `door opened` or `game over`. Six weeks later, `message1` tells you nothing.

::: example A knock-knock joke {#ex-joke}
Write scripts for a wolf and a pig so that the wolf says "Knock knock!", the pig answers "Who's there?", and then the wolf says "Lettuce." — using a broadcast instead of counting seconds for the pig.

::: solution
Wolf:

```text
when green flag clicked
say Knock knock! for 2 seconds
broadcast who
```

Pig:

```text
when I receive who
say Who's there? for 2 seconds
```

The wolf speaks for 2 seconds and then sends the message `who`. The pig's script, which has been waiting, starts at that moment and the pig answers. The pig does not need to know how long the wolf talked; it reacts to the cue. Change the wolf's line to 5 seconds and the pig still answers at the right moment.

We still have to make the wolf say "Lettuce." after the pig. That is the next section.
:::
:::

::: theorem What a broadcast does {#thm-broadcast}
When `broadcast` runs:

1. **every** script with the matching `when I receive` hat starts, in every sprite and the stage, all at the same time;
2. the script that sent the message **does not wait**: it goes straight on to its next block;
3. if a receiving script is still running from an earlier time the same message was sent, it **starts again from the top**.
:::

## Waiting for an answer {#sec-and-wait}

Our wolf needs to wait until the pig has finished before going on. For that there is a second block, `broadcast … and wait`.

::: definition Broadcast and wait {#def-and-wait}
`broadcast who and wait` sends the message, just like `broadcast who`, and then **waits** until every script that the message started has finished. Only then does the next block of the sending script run.
:::

::: example The whole joke {#ex-whole-joke}
Complete the joke: Wolf "Knock knock!", Pig "Who's there?", Wolf "Lettuce.", Pig "Lettuce who?", Wolf "Lettuce in, it's cold out here!" How long does it take?

::: solution
Wolf:

```text
when green flag clicked
say Knock knock! for 2 seconds
broadcast who and wait
say Lettuce. for 2 seconds
broadcast lettuce who and wait
say Lettuce in, it's cold out here! for 3 seconds
```

Pig:

```text
when I receive who
say Who's there? for 2 seconds
```

```text
when I receive lettuce who
say Lettuce who? for 2 seconds
```

| time (seconds) | wolf | pig |
|---|---|---|
| 0–2 | "Knock knock!" | waiting |
| 2–4 | waiting for `who` to finish | "Who's there?" |
| 4–6 | "Lettuce." | waiting |
| 6–8 | waiting for `lettuce who` to finish | "Lettuce who?" |
| 8–11 | "Lettuce in, it's cold out here!" | waiting |

The joke takes **11 seconds**. Every line waits for the one before. The pig's scripts are tiny: each one is "when you hear this cue, say your line". The wolf's script is the one that runs the show.
:::
:::

::: example Broadcast without waiting {#ex-no-wait}
What goes wrong if the wolf uses `broadcast who` instead of `broadcast who and wait` in the first message?

::: solution
`broadcast who` does not wait. At 2 seconds the wolf sends `who` and goes straight on to `say Lettuce. for 2 seconds`. The pig starts "Who's there?" at the same moment, so from 2 to 4 seconds **both** speak at once, and the joke is ruined. Use `broadcast … and wait` when the sender must wait its turn; use plain `broadcast` when the sender should carry on while the others react (for example, "game over" sent to everything at once).
:::
:::

::: quiz
The cat runs `broadcast dance`. The dog, the bird and the stage each have one `when I receive dance` script. How many scripts start?
- [ ] 1
- [x] 3
- [ ] 4
- [ ] 0, until the cat's script finishes
::: solution
Every script with the matching hat starts: the dog's, the bird's and the stage's — 3 scripts, all at the same moment. The cat's own script is not a receiver here, so it just carries on.
:::
:::

## Changing scenes {#sec-scenes}

Broadcasts are the usual way to move a story or a game from one scene to the next. One script decides that the scene should change and sends a message. The stage switches the backdrop, and each sprite shows itself, hides, or moves into place.

::: algorithm Planning scenes with messages {#alg-scenes}
1. List the **scenes** in order, and draw a little picture of each.
2. For each scene, write **who is there** and **what happens**.
3. Choose a **message for each change** of scene, with a clear name (`go to forest`, `go to castle`).
4. Decide **who sends** each message: usually the sprite whose action ends the scene, or the stage.
5. Give the stage a `when I receive` script for each scene that switches the backdrop. Give each sprite a `when I receive` script for each scene in which it appears or disappears.
6. Test the story from the green flag, then test each message on its own by clicking the `broadcast` block.
:::

::: example A three-scene story {#ex-story}
A knight story has three scenes: **Title** (the title backdrop and a Start button), **Forest** (the knight walks across) and **Castle** (the knight meets a dragon). Write the stage's scripts and the Start button's scripts.

::: solution
Messages: `go to forest` (sent by the Start button when clicked) and `go to castle` (sent by the knight when it reaches the edge of the forest).

Stage:

```text
when green flag clicked
switch backdrop to Title
```

```text
when I receive go to forest
switch backdrop to Forest
```

```text
when I receive go to castle
switch backdrop to Castle
```

Start button:

```text
when green flag clicked
show
```

```text
when this sprite clicked
hide
broadcast go to forest
```

The knight would have `when I receive go to forest` (show, walk across with a `repeat until <touching edge?>`, then `broadcast go to castle`), and the dragon `when I receive go to castle` (show, say something fierce). Each sprite knows only its own part; the messages tie the parts together.
:::
:::

The figure shows the backdrop changing as messages arrive. Each circle is a backdrop, and each arrow is labelled with the message that causes the change.

::: widget fsm
states: Title; Forest; Castle
start: Title
transitions: Title,go_to_forest,Forest; Forest,go_to_castle,Castle; Castle,go_to_forest,Forest
caption: Press the message buttons to "send" them. (Spaces in the names are shown as underscores.) What happens if go_to_castle is sent while the stage is still on Title? Nothing: there is no arrow for it, because in this story only the knight in the forest sends that message. In Scratch the stage's script would still switch to Castle — so make sure each message is sent only at the right moment.
:::

There is another way to change scenes: the hat block `when backdrop switches to Castle`. A sprite with that hat starts its script whenever the stage switches to that backdrop, whoever switched it. It is handy for sprites that belong to one scene only.

::: example Who sends, who receives {#ex-map}
In the knight story, which sprite or stage sends each message, and who receives it?

::: solution
| message | sent by | received by |
|---|---|---|
| `go to forest` | Start button | stage, knight |
| `go to castle` | knight | stage, dragon |

Drawing this out as a map is a good way to check a project with many messages: every message should have at least one sender and at least one receiver.

::: widget graph
nodes: Start button@0,1; knight@2,1; stage@1,0; dragon@3,1
edges: Start button>stage; Start button>knight; knight>stage; knight>dragon
caption: Each arrow goes from the sprite that sends a message to the sprite or stage that receives it. Which sprite sends messages but never receives one?
:::
:::
:::

::: warning A message sent again restarts its scripts
If a message is sent while the scripts it started last time are still running, those scripts stop and **start again from the top**. Suppose a button sends `dance` each time it is clicked, and the dancer's `when I receive dance` script takes 5 seconds. A player who clicks the button every second never sees the end of the dance: it keeps starting over. If that is not what you want, stop the button sending the message again until the dance is over (for example, the button can hide itself and the dancer can broadcast `dance finished` to bring it back).
:::

::: quiz
Which block should a game's "lives" checker use to tell every sprite and the stage that the game is over, without waiting for them?
- [x] `broadcast game over`
- [ ] `broadcast game over and wait`
- [ ] `when I receive game over`
- [ ] `stop all`
::: solution
`broadcast game over` sends the message to everything at once and carries on. `and wait` is not needed, since nothing comes after it. `when I receive` is for the receivers, not the sender. `stop all` would stop every script, so the game-over screen could never appear.
:::
:::

::: history
The idea of programs made of separate parts that send each other messages comes from a language called **Smalltalk**, designed in the 1970s by Alan Kay and his team at Xerox PARC in California. In Smalltalk, everything is an object, and objects work together only by sending messages. Kay was inspired partly by Seymour Papert's Logo and wanted children to be able to program. The first versions of Scratch were themselves written in Squeak, a version of Smalltalk — so Scratch's broadcasts have a long family history.
:::

## Try it yourself

**A short play.** Choose a joke, a fairy tale or a scene from a book you like, with two or three characters and two backdrops. Plan it with [[#alg-scenes]]: write the lines in order, mark where each character waits for a cue, and choose the messages. Build it so that **no sprite uses `wait` to take its turn**: every turn comes from a broadcast. Then change one character's line to be much longer. Does the rest of the play still work? It should — that is the point of broadcasts.

## Where this leads

Broadcasts let the parts of a project work together. In [[scratch-programming/clones]] you will see that clones hear broadcasts too, which is handy (and sometimes surprising). In [[scratch-programming/debugging-scratch]] we check messages that are sent but never received. [[animations-and-games/levels-and-difficulty]] uses messages to move between levels. Large programs in every language are built from parts that send each other messages; in [[object-oriented-programming]] you will meet objects that call each other's methods, a close cousin of this idea.

::: summary
- `broadcast …` sends a **message** to the whole project. Every script that starts with the matching `when I receive …` begins running, in all sprites and the stage.
- Plain `broadcast` does **not wait**: the sender carries on at once. `broadcast … and wait` waits until **all** the scripts it started have finished.
- Messages let sprites take turns without counting seconds, so changing one part does not break the others.
- To change scenes, send a message; the stage switches backdrop and each sprite shows, hides or moves into place. `when backdrop switches to` is another way to react to a scene change.
- Give messages names that say what they mean, and check that each one has a sender and a receiver.
- A message sent again restarts the scripts that are still running from last time.
:::

## Exercises

::: exercise Send and receive {level=1}
Which block sends a message? Which block starts a script when the message arrives? In which group are they both found?

::: solution
`broadcast …` (or `broadcast … and wait`) sends it; `when I receive …` starts a script when it arrives. Both are in the yellow **Events** group.
:::
:::

::: exercise How many listen? {level=1 check="4"}
Three sprites each have one `when I receive go` script, and the stage has one too. Another sprite runs `broadcast go`. How many scripts start? (Enter the number.)

::: solution
Every script with the matching hat starts: 3 + 1 = **4**.
:::
:::

::: exercise Good names {level=1}
Lily's project has messages called `message1`, `message2` and `message3`. Why is this a problem? Suggest better names for a game that has a start screen, a game and an ending.

::: solution
The names say nothing about what each message does, so it is easy to send the wrong one, and hard for anyone (including Lily, next month) to follow the project. Better names: `start game`, `level done`, `game over` — or whatever each message actually means.
:::
:::

::: exercise A slow joke {level=2 check="6"}
How many seconds after the flag is clicked does the cat finish saying "Ice cream!"? (Enter the number of seconds.)

Cat:

```text
when green flag clicked
say I scream! for 2 seconds
broadcast you scream and wait
say Ice cream! for 2 seconds
```

Dog:

```text
when I receive you scream
say You scream! for 2 seconds
```

::: solution
The cat talks from 0 to 2 seconds. It then sends the message and waits while the dog talks from 2 to 4. Then the cat says "Ice cream!" from 4 to 6. It finishes at **6** seconds.
:::
:::

::: exercise Without the wait {level=2 check="4"}
In the last exercise, the cat uses `broadcast you scream` instead of `broadcast you scream and wait`. Now how many seconds after the flag does the cat finish? (Enter the number.) What does the player see between 2 and 4 seconds?

::: solution
The cat does not wait: at 2 seconds it sends the message and immediately says "Ice cream!" until **4** seconds. Between 2 and 4 seconds the cat and the dog are both talking at once.
:::
:::

::: exercise Follow the scenes {level=2}
The stage has these scripts, and backdrops called Beach, Cave and Island.

```text
when green flag clicked
switch backdrop to Beach
```

```text
when I receive dive
switch backdrop to Cave
```

```text
when I receive sail
switch backdrop to Island
```

After the flag is clicked, the messages `sail`, `dive`, `sail` are sent in that order. Which backdrop is showing at the end? Which backdrop would be showing if only `dive` were sent, twice?

::: solution
Beach → (sail) Island → (dive) Cave → (sail) **Island**. If only `dive` is sent twice: Beach → Cave → **Cave** (switching to the backdrop that is already showing changes nothing).
:::
:::

::: exercise The dance that never ends {level=3}
A button sprite and a dancer have these scripts. Tom clicks the button once every 2 seconds. The dancer never gets to say "Ta-da!". Explain why, and suggest a fix.

Button:

```text
when this sprite clicked
broadcast dance
```

Dancer:

```text
when I receive dance
repeat 10
  next costume
  wait 0.5 seconds
say Ta-da! for 2 seconds
```

::: solution
The dance takes 10 × 0.5 = 5 seconds before "Ta-da!". Tom sends `dance` again after 2 seconds, while the dancer's script is still running, and a message sent again **restarts** its scripts from the top. So every 2 seconds the dance starts over, and it never reaches the end.

Fix: stop the button sending again too soon. For example, the button runs `hide` before `broadcast dance and wait`, and then `show` once the dance (and the "Ta-da!") has finished:

```text
when this sprite clicked
hide
broadcast dance and wait
show
```

Now the button disappears during the dance, so it cannot be clicked again until the dancer has finished.
:::
:::

::: exercise Plan a story {level=3}
Plan a story with three scenes: **Home** (a girl says she is going to the park), **Park** (a dog runs up to her), **Home again** (she tells her mum about the dog). Write: the list of messages with who sends and who receives each one; the stage's scripts; and the dog's scripts. The dog appears only in the Park scene.

::: solution
One good plan (others work too):

| message | sent by | received by |
|---|---|---|
| `to park` | girl, after her line at home | stage, girl, dog |
| `go home` | dog, after running to the girl | stage, girl, dog |

Stage:

```text
when green flag clicked
switch backdrop to Home
```

```text
when I receive to park
switch backdrop to Park
```

```text
when I receive go home
switch backdrop to Home again
```

Dog:

```text
when green flag clicked
hide
```

```text
when I receive to park
go to x: 200 y: -100
show
glide 2 secs to x: 50 y: -100
say Woof! for 2 seconds
broadcast go home
```

```text
when I receive go home
hide
```

The girl has a green-flag script (go to her place, say her line, `broadcast to park`), a `to park` script (move to the park position) and a `go home` script (say her line to her mum). The important parts: each message has a sender and receivers, the dog hides at the start and at the end, and nothing depends on counting seconds between sprites.
:::
:::
