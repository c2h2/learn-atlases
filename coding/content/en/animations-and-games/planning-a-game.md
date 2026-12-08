Mia has a brilliant idea for a game. A dragon flies over a kingdom with twenty levels. There is a shop for buying armour, a map you can explore, a friend who can play at the same time, and a final battle with a giant robot. She opens Scratch, adds a dragon sprite… and stops. Where do you even begin with a game like that?

Every game designer meets this problem. A game in your head is huge, exciting and a bit blurry. A game on the screen has to be built one block at a time. The bridge between the two is a **plan**: a page that says exactly what the game is, what the player does, and what you will build first. In this chapter we learn how to turn an idea into a plan that is clear enough to build and small enough to finish. Planning happens on paper, with a pencil, before you touch the computer.

## What makes a game {#sec-what-is-a-game}

Think of a game you like: tag in the playground, noughts and crosses, hide and seek, a racing game on a tablet. They look very different, but they share a few parts.

::: definition Game {#def-game}
A **game** is an activity with a **goal** (what you are trying to do), **rules** (what you may and may not do, and what happens when), a **challenge** (something that makes the goal hard), and an **ending** (a way to win, lose or finish). In a good game, the player makes **choices** that change what happens.
:::

In a computer game, the player makes choices through the **controls**: the keys, the mouse or the screen. The computer keeps the rules. It moves the enemies, notices when things touch, counts the points and says when the game is over. That is a lot of work for the computer, and every bit of it is a script that you will write.

::: example The parts of a playground game {#ex-tag}
Name the goal, the rules, the challenge and the ending of the game of **tag**.

::: solution
- **Goal**: if you are "it", touch another player; if you are not "it", don't get touched.
- **Rules**: everyone stays inside the playground; when "it" touches you, you become "it".
- **Challenge**: the other players run away (or chase you), and they are fast.
- **Ending**: tag has no proper ending. It stops when the bell rings or everyone is tired.

Tag is still fun without an ending. But a computer game nearly always has one, because the player wants to know how well they did. We will add a score and a "Game over" screen to our own game.
:::
:::

Choices matter more than you might think. In **snakes and ladders**, the dice decide every move. Two players who never looked at the board would get the same result. It is a fine game for small children, but there is nothing to get better at. In noughts and crosses, every move is a choice, and a player who thinks ahead can always avoid losing. When you design a game, ask yourself: *what does the player decide, and does it matter?*

::: quiz
Which of these is a **control**, not a rule?
- [ ] An apple that touches the ground is lost.
- [x] The left arrow key moves the basket to the left.
- [ ] You get one point for each apple you catch.
- [ ] The game ends when you have lost three apples.
::: solution
A control is how the player tells the game what to do: here, a key that moves the basket. The other three are rules: they say what happens in the game, and the computer checks them without the player pressing anything.
:::
:::

## Writing a game plan {#sec-plan}

A game plan fits on one sheet of paper. It is not a story about the game; it is a list of decisions. Here are the questions it answers.

::: algorithm Writing a game plan {#alg-game-plan}
1. **The idea** in one sentence: who is the player, and what do they do?
2. **The goal**: what is the player trying to do?
3. **The rules**: what helps the player, what hurts them, how they score, how the game ends.
4. **The controls**: which keys or mouse actions the player uses, and what each one does.
5. **The sprites**: every character and object, with its job in one line.
6. **The screens**: a quick sketch of each screen (start, playing, game over) and what moves you from one to the next.
7. **Version 1**: the smallest game that works. Circle the parts of the plan that are in it. Everything else is for later.
:::

The last step is the most important one, and the one that people skip. We will come back to it in a moment. First, let us plan a real game. We will build this game, bit by bit, all through the course.

::: example A plan for Apple Catcher {#ex-apple-plan}
Write a game plan for a game in which apples fall from a tree and the player catches them in a basket.

::: solution
**Idea.** The player moves a basket along the bottom of the screen to catch apples falling from a tree.

**Goal.** Catch as many apples as you can.

**Rules.**
- Apples fall from the top of the stage, one at a time, from different places.
- An apple that touches the basket is caught: +1 point, and a new apple starts falling.
- An apple that reaches the grass is lost: −1 life, and a new apple starts falling.
- You start with 3 lives. When you have 0 lives, the game is over.
- Every 10 points, the apples fall a little faster.

**Controls.** Left arrow: basket moves left. Right arrow: basket moves right. Space: start the game.

**Sprites.**

| sprite | job |
|---|---|
| Basket | moves left and right when the player presses the arrows |
| Apple | falls from the top; is caught or lost |
| Tree | a picture at the top (it could be part of the backdrop instead) |
| Start button | shows "Press space to play" on the start screen |

**Screens.** Start screen (title and "Press space to play") → playing (sky, tree, grass, score and lives at the top) → game over ("Game over", your score) → back to the start screen.

**Version 1.** A basket that moves, one apple that falls from a random place, and a score. No lives, no levels, no start screen yet.
:::
:::

Notice how exact the rules are. "Apples fall and you catch them" is an idea. "An apple that touches the basket is caught: +1 point, and a new apple starts falling" is a rule. You can almost see the blocks: `touching Basket?`, `change score by 1`, `go to` the top again. When you can picture the blocks for a rule, the rule is exact enough.

::: warning "You know what I mean" does not work on a computer
A rule such as "the apple disappears when you catch it" leaves out questions that the computer *will* ask. Where does the apple go next? Does a new one fall at once, or after a pause? What if the apple touches the edge of the basket, not the middle? A friend playing your game would guess sensibly. Scratch will not guess at all: it does exactly what the blocks say. Write each rule so that someone who has never seen your game could build it.
:::

## Sketching the screen {#sec-sketch}

A picture of the screen helps you see what is missing. Draw a rectangle about the shape of the Scratch stage (a little wider than it is tall) and draw the game in the middle of being played. Where is the player? Where do the enemies come from? Where are the score and the lives shown? You will notice things straight away: if the basket is at the very bottom, where is the grass that the apples fall onto?

::: widget pixels
width: 16
height: 12
palette: #cfe8ff; red; brown; green; grey
image: 0000000000000000; 0000100000000000; 0000000000001000; 0000000000000000; 0000000004400000; 0000000004400000; 0100000000000000; 0000000000000000; 0000000000000000; 0000020020000000; 0000022220000000; 3333333333333333
view: none
caption: A sketch of Apple Catcher on squared paper: sky, three red apples, a grey rock, the brown basket and green grass. Click a square to change its colour. Try moving the basket or adding an apple. Where would you put the score? Is there room for the tree, or should it be part of the backdrop?
:::

The Scratch stage is 480 steps wide and 360 steps tall, with (0, 0) in the middle (see [[scratch-programming/the-scratch-stage]]). If your sketch is on squared paper, you can work out rough coordinates for everything. In our sketch the stage is 16 squares wide, so each square is 30 steps; the basket sits two squares above the bottom, at about y = −140.

A game has more than one screen. Each screen is a **state** of the game, and something always happens to move the game from one state to the next.

::: definition Game state {#def-state}
A **game state** is one stage of a game, such as the start screen, playing, paused or game over. The game is in exactly one state at a time. An **event** — a key, a click, losing the last life — moves it from one state to another.
:::

Circles and arrows are a good way to draw states. Each circle is a state; each arrow is an event that moves the game on.

::: widget fsm
states: Start; Playing; GameOver=Game over
start: Start
transitions: Start,space,Playing; Playing,lastlife,GameOver; GameOver,space,Start; Playing,space,Playing; Start,lastlife,Start; GameOver,lastlife,GameOver
caption: The three screens of Apple Catcher. Press "space" and "lastlife" (losing the last life) in different orders and watch which screen you are on. Notice that space does nothing during play, and you can only reach Game over by playing. What should happen if you want a Pause screen? Where would its arrows go?
:::

::: example Following the screens {#ex-screens}
Apple Catcher starts on the Start screen. The player presses space, plays until the last life is lost, presses space, and then presses space again. Which screen is showing at the end?

::: solution
We follow the arrows one event at a time.

| event | screen afterwards |
|---|---|
| (start) | Start |
| space | Playing |
| last life lost | Game over |
| space | Start |
| space | Playing |

The player is playing a second game. Drawing the arrows makes us decide questions such as "what does space do on the Game over screen?" *before* we build. In Scratch, each arrow will become a `broadcast` or a `switch backdrop to …` block ([[scratch-programming/broadcasts]]).
:::
:::

## Keep it small: version 1 first {#sec-version-1}

Now back to Mia's dragon. Her idea is not bad; it is just many games at once. Professional game studios with hundreds of people take years over games like that. Mia has a few afternoons. The trick is to find the small game hiding inside the big idea.

::: theorem Build the smallest game that works first {#thm-small}
Build **version 1** first: the smallest game that has a goal, a challenge and an ending, and that you can play from start to finish. Test it, save a copy, and only then add **one** new feature at a time, testing and saving after each one.
:::

Why does this work? A small game that works can be played, shown to a friend and improved. A big game that is half-built cannot be played at all, so you cannot tell whether it is fun. And each time you add one feature and test it, you know exactly what to look at if something breaks: the last thing you added.

::: example Finding the small game inside the big one {#ex-dragon}
Mia's idea: a dragon flies over a kingdom with twenty levels, a shop, a map, a second player and a final battle with a giant robot. Suggest a version 1, and an order for adding the rest.

::: solution
The heart of the idea is *a dragon flying and dodging things*. A version 1:

- The dragon moves up and down with the arrow keys on the left side of the screen.
- Arrows fly in from the right. Touching one loses a life (3 lives).
- The score goes up by 1 every second you stay alive. Game over at 0 lives.

That is one sprite for the player, one enemy, two variables and one backdrop. It can be built in an afternoon, and it is already a real game. Then add one thing at a time, playing after each:

1. a start screen and a game-over screen;
2. a second level with faster arrows;
3. coins to collect;
4. a shop where coins buy a shield;
5. the robot battle at the end.

The second player, the map and twenty levels might never be needed. Once Mia plays version 1 she may discover that dodging is the fun part and the shop does not matter at all. That is a good thing to find out early.
:::
:::

::: quiz
Ben plans a racing game. Which is the best **version 1**?
- [ ] Ten tracks, a garage to choose your car, and a two-player mode.
- [x] One car that you steer with the arrow keys round one track, with a timer that stops when you cross the finish line.
- [ ] A title screen with music and a menu of tracks.
- [ ] A track drawn in great detail, with no car yet.
::: solution
Version 1 must be *playable from start to finish*: it needs a challenge (steering round the track) and an ending (crossing the line, with a time to beat). The title screen and the detailed track are nice, but you can't play them. Ten tracks can come later, once one track is fun.
:::
:::

## From the plan to the scripts {#sec-to-scripts}

When the plan is done, we turn it into a list of scripts. In [[scratch-programming/events-and-scripts]] we made a table of events and what each one does. A game plan gives us that table almost straight away: the controls are events, and the rules say what happens.

::: example Scripts for version 1 of Apple Catcher {#ex-apple-scripts}
Make a table of the scripts needed for version 1 of Apple Catcher: a basket that moves, one apple that falls from a random place, and a score.

::: solution
| sprite | starts with | what the script does |
|---|---|---|
| Basket | `when green flag clicked` | goes to the bottom middle, then forever: if left arrow pressed, move left; if right arrow pressed, move right |
| Apple | `when green flag clicked` | goes to a random place at the top, then forever: moves down a little; if touching the basket, adds 1 to the score and goes back to the top; if it reaches the grass, goes back to the top |
| Stage | `when green flag clicked` | switches to the orchard backdrop and sets the score to 0 |

Three scripts, and every rule of version 1 is in one of them. We can already write down the first two blocks of the basket's script:

```text
when green flag clicked
go to x: 0 y: -140
```

The "forever" parts are the heart of the game. We build them in [[animations-and-games/the-game-loop]] and [[animations-and-games/collisions]].
:::
:::

Keep your plan next to the computer while you build. Tick off each rule when its blocks work. When you have a new idea halfway through — and you will — write it at the bottom of the plan under **Later**, rather than building it straight away. Then finish what you were doing.

::: history
In 1972 the company Atari put a new arcade machine called **Pong** into a bar in California. It was a game of table tennis seen from above: two bats, one ball, and a score at the top. The instructions printed on the machine were a single line: *"Avoid missing ball for high score."* Everyone could understand that goal in a second, and Pong became the first big video-game hit. Its whole plan would fit on a sticky note — and that is part of why it worked so well.
:::

## Try it yourself

**Plan your own game.** Take a sheet of paper and work through [[#alg-game-plan]] for a game of your own. Some ideas, if you need one: a cat that jumps over puddles, a fish that eats smaller fish and avoids bigger ones, a rocket that dodges asteroids, a wizard who catches falling stars. Draw the playing screen in the middle of a game, and draw the screens as circles with arrows. Then circle version 1.

Show your plan to someone and ask them to explain your game back to you *without* you helping. Every question they ask is a rule you have not written down yet.

## Where this leads

The plan is the start of everything in this course. In [[animations-and-games/animation-frames]] we make the sprites come alive with costumes. [[animations-and-games/the-game-loop]] and [[animations-and-games/collisions]] build the moving heart of version 1. [[animations-and-games/scores-and-lives]] adds lives and the game-over screen, [[animations-and-games/levels-and-difficulty]] and [[animations-and-games/randomness-in-games]] make the game richer, and in [[animations-and-games/playtesting]] we find out whether the plan was right by watching other people play. Larger projects with plans, versions and teams are the subject of [[software-projects]].

::: summary
- A **game** has a goal, rules, a challenge and an ending, and the player makes **choices** through the **controls**.
- A **game plan** answers: the idea in one sentence, the goal, the rules, the controls, the sprites, the screens and version 1.
- Write each rule exactly enough that you can picture the blocks. Scratch does not guess what you meant.
- Sketch the playing screen to see what is missing, and draw the **game states** (start, playing, game over) as circles with arrows for the events that move between them.
- **Version 1** is the smallest game you can play from start to finish. Build it first, then add one feature at a time, testing and saving each time.
- New ideas go on a **Later** list, not straight into the game.
:::

## Exercises

::: exercise Goal, rule or control? {level=1}
Sort each line from a game plan into **goal**, **rule** or **control**.

1. Press the space bar to jump.
2. Get the frog safely across the river.
3. Landing in the water loses a life.
4. The mouse pointer aims the cannon.
5. Each fly you eat is worth 5 points.

::: solution
1. control (how the player tells the game what to do);
2. goal (what the player is trying to do);
3. rule (what happens, checked by the computer);
4. control;
5. rule.
:::
:::

::: exercise A game with no choices {level=1}
In the card game **War**, each player turns over their top card and the higher card wins both. Does the player make any choices? Is there anything to get better at?

::: solution
No choices at all: the order of the cards decides everything, and turning a card over is the same every time. Nobody can get better at War, which is why it is fun for a while but not for long. A designer would add a choice: for example, each player holds three cards and chooses which one to play.
:::
:::

::: exercise Count the sprites {level=1 check="4"}
Here is an idea: "A penguin slides left and right on the ice to catch fish that fall from a seagull. Each fish is worth a point. Falling snowballs knock the penguin over." The seagull flies across the top of the screen. How many sprites does the game need, if all the fish are copies of one sprite and all the snowballs are copies of another? (Enter the number of sprites.)

::: solution
Penguin, Fish, Snowball and Seagull: **4** sprites. The ice can be part of the backdrop. Copies of a sprite are called clones ([[scratch-programming/clones]]), so many fish need only one Fish sprite.
:::
:::

::: exercise Make the rule exact {level=2}
A plan for a space game says: "The rocket shoots the aliens." Rewrite it as rules that are exact enough to build. Think about: which key fires, where the laser starts, which way it moves, what happens when it touches an alien, and what happens when it misses.

::: solution
One good answer (yours may differ):

- Pressing space fires a laser from the tip of the rocket.
- The laser moves straight up.
- If the laser touches an alien, the alien disappears, the laser disappears, and the score goes up by 1.
- If the laser reaches the top edge without touching anything, it disappears.
- Only one laser can be on the screen at a time.

The last rule is a design choice: without it, a player could hold down space and fill the screen with lasers. Exact rules make you notice choices like that.
:::
:::

::: exercise Screens and arrows {level=2}
A quiz game has four screens: **Title**, **Question**, **Right!** and **Wrong!**. From the title, clicking Play goes to the first question. Answering a question correctly goes to Right!, and wrongly to Wrong!. From Right! or Wrong!, clicking Next goes to the next question. Draw the screens as circles and arrows. Which screen do you see after: Play, wrong answer, Next, right answer?

::: solution
Circles: Title, Question, Right!, Wrong!. Arrows: Title → Question (Play); Question → Right! (right answer); Question → Wrong! (wrong answer); Right! → Question (Next); Wrong! → Question (Next).

Following the events: Title → Question (Play) → Wrong! (wrong answer) → Question (Next) → **Right!** (right answer).

Notice that nothing leads back to Title, and nothing ends the quiz. A complete plan would add a rule such as "after question 10, go to a Results screen", with an arrow from Right! and Wrong! to Results.
:::
:::

::: exercise Version 1 of a maze game {level=2}
Leila's plan: "A mouse finds its way through a maze to the cheese. There are three mazes. A cat walks up and down in maze 2 and maze 3. You have 60 seconds for each maze, and there is a high-score table." Write a version 1 in three or four lines, and list the rest in the order you would add it.

::: solution
**Version 1:** one maze as a backdrop; the mouse moves with the arrow keys and cannot go through the walls; touching the cheese says "You win!" and stops the game.

That has a goal, a challenge (the walls) and an ending. Then, one at a time:

1. the 60-second timer, so the player can lose;
2. a second maze, reached when you get the cheese;
3. the cat in maze 2;
4. the third maze;
5. the high-score table.

Other orders are fine, as long as each step adds one feature to a game that already works.
:::
:::

::: exercise Too big to finish {level=3}
Explain, using two reasons from this chapter, why it is better to build a small game that works first than to build every part of a big game at once. Then give an example of something you might only discover by *playing* version 1.

::: solution
Two reasons:

1. A small game that works can be **played and tested**. A half-built big game cannot, so you have no idea whether it is fun until the very end, when it is hardest to change.
2. Adding **one feature at a time** means that when something breaks, you know where to look: the last thing you added. If you build everything at once and it goes wrong, the bug could be anywhere.

Things you might only discover by playing: the apples fall too fast to catch; the basket is too small; the game is boring after a minute because nothing changes; the left and right keys feel the wrong way round on a tablet; the best part is something you had not planned at all. (Any sensible example is right.)
:::
:::

::: exercise Plan a two-player game {level=3}
Write a complete game plan (all seven steps of [[#alg-game-plan]]) for a two-player game on one keyboard, in which two cars race to collect stars. Make sure the two players' controls do not use the same keys, and that the game has an ending.

::: solution
A sample plan:

1. **Idea.** Two players each drive a car round the stage to collect stars.
2. **Goal.** Collect more stars than the other player before time runs out.
3. **Rules.** One star is on the stage at a time, in a new place after each catch. A car that touches the star gets 1 point. Cars cannot leave the stage. The game lasts 60 seconds; then the player with more points wins (equal points: a draw).
4. **Controls.** Red car: W forwards, A turn left, D turn right. Blue car: up arrow forwards, left arrow turn left, right arrow turn right. Space starts the game.
5. **Sprites.** Red car, Blue car, Star, a Timer display (or a variable shown on the stage).
6. **Screens.** Start ("Press space") → Racing → Results ("Red wins!", "Blue wins!" or "Draw") → Start.
7. **Version 1.** Both cars move with their keys and one star moves to a new place when touched, with two score variables. The timer and the results screen come next.

The controls use different keys (W, A, D and the arrows), so both players can press at the same time. The 60-second timer gives the game its ending.
:::
:::
