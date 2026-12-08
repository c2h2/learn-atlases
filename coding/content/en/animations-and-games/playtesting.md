You have played your game a hundred times while you were building it. You know that the space bar starts it, that the golden apples are worth 5, that the rocks only come in level 3, and exactly where to put the basket when the first apple falls. Now your friend sits down to play. They press the arrow keys and nothing happens. They don't know about the space bar. They wonder why the score went up by 5. They lose all three lives in the first ten seconds.

Nothing is broken. The game does exactly what you built. But your friend is having a completely different game from the one in your head. The only way to find that out is to watch someone play. This is called **playtesting**, and every serious game designer does it, again and again. In this last chapter we learn how to run a playtest, how to write down what we see, and how to turn it into a better game, one change at a time.

## What is a playtest? {#sec-playtest}

::: definition Playtest {#def-playtest}
A **playtest** is a session in which someone who did not make the game — a **playtester** — plays it while the designer watches and takes notes. The aim is to find out what the game is really like for a player: where they get stuck, confused, bored or frustrated, what they enjoy, and which bugs they run into.
:::

Playtesting is not the same as debugging. In [[scratch-programming/debugging-scratch]] we asked: *does the program do what I meant?* A playtest asks a different question: *is what I meant actually good?* A game can be free of bugs and still be confusing, too hard, or dull. And a playtester often finds bugs too, because they press keys in orders that you would never think of.

::: example Bug, or design problem? {#ex-bug-or-design}
During a playtest of Apple Catcher, the designer notes four things. Which are **bugs** (the program does not do what the designer meant) and which are **design problems** (it does what was meant, but that does not work well for the player)?

1. When two apples land in the basket at the same moment, only one point is added.
2. The player did not know that space starts the game.
3. The score sometimes starts at 4 instead of 0.
4. The player said the first minute was boring because the apples were so slow.

::: solution
1. **Bug**: the designer meant every apple to count. (Each apple clone should add its own point; the catch check needs looking at.)
2. **Design problem**: the start screen does say "Press space", but the player did not see it or understand it. The fix is in the design — bigger text, a flashing message — not in the logic.
3. **Bug**: a variable is not reset properly at the start ([[animations-and-games/scores-and-lives#thm-reset]]).
4. **Design problem**: the speed is what the designer chose, but the player found it dull. Level 1 could be shorter, or start a little faster.

Both kinds of problem matter, and a playtest finds both.
:::
:::

## Running a playtest {#sec-running}

The hardest part of a playtest is not talking. When your friend is stuck, you will want to say "Press space!" or "No, the rocks are bad!" The moment you do, you lose the very thing you wanted to learn: that the game didn't tell them.

::: algorithm Running a playtest {#alg-playtest}
1. **Prepare.** Save a copy of the game. Decide what you most want to find out ("Do players understand the rocks?"). Have paper and a pencil ready.
2. **Say very little.** Tell the player only what the game's own start screen would tell them. Ask them to **think aloud**: to say what they are thinking as they play ("I'm going to try the arrows… oh, it moved").
3. **Watch and write.** Write down what they *do* and *say*, with the time if you can. Note especially where they get stuck, where they smile or laugh, where they sigh or look away, and every time something unexpected happens.
4. **Don't help, don't explain, don't argue.** If they are stuck for a long time, it is fine to step in, but write down that you had to.
5. **Ask afterwards.** A few short questions: What was the game about? What was the hardest part? What was the best part? Was anything confusing? If you could change one thing, what would it be?
6. **Thank them.** Their time and honesty are a gift to your game, even when what they say is hard to hear.
:::

::: example Notes from a playtest {#ex-notes}
Here are the notes a designer took while Sam, aged 9, played Apple Catcher for the first time. Read them, and pick out the three most important things the designer has learned.

| time | what Sam did or said |
|---|---|
| 0:00 | Looked at start screen. Pressed arrow keys. Nothing happened. "Is it broken?" |
| 0:20 | Pressed space by accident. Game started. "Oh!" |
| 0:40 | Caught 4 apples. Smiling. "This is fun." |
| 1:30 | Level 2. Still catching most. Said "the basket's a bit slow". |
| 2:10 | Level 3, first rock. Moved the basket under it to catch it. Lost a life. "Why did I lose a life?" |
| 2:20 | Caught another rock. Lost another life. Frowning. |
| 2:40 | Missed an apple. Game over. Score 23. "Can I play again?" |

::: solution
1. **Players don't find the start key.** Sam spent 20 seconds thinking the game was broken. The start screen needs to make "press space" impossible to miss.
2. **The rocks are not understood.** Sam thought rocks were things to catch, and lost two lives without knowing why. The game needs to show that rocks are bad: a different look, a warning sound, or a message the first time ("Dodge the rocks!").
3. **The game is fun and Sam wanted to play again.** That is just as important to note. The catching itself works; the changes should not spoil it.

"The basket's a bit slow" is worth noting too, but it is one comment from one player. Watch whether others say the same before changing it.
:::
:::

::: warning Listening only to what players say
Players are good at telling you *how they feel* ("this bit is annoying") and often not so good at telling you *why* or *what to change* ("add a laser gun!"). Watch what they do: if a player says "it's fine" but loses all their lives on the first rock, the rock is not fine. Take feelings seriously, treat suggestions as ideas to think about, and trust what you saw.
:::

## Making sense of the notes {#sec-sense}

After a few playtests you will have pages of notes. Some things will come up again and again; others only once. The trick is to tell the difference.

::: theorem One player is a story; three players are a pattern {#thm-pattern}
If **one** playtester has a problem, it may just be that player. If **several** playtesters have the **same** problem in the same place, it is almost certainly the game. Test with several people (three to five is a good start), and fix the problems that come up again and again first.
:::

The figure counts, for five playtesters, whether each one got stuck at the start screen (1 for stuck, 0 for not), and decides whether it is a pattern.

::: widget flowchart
nodes: s,start,Start; a,process,count = 0; b,process,n = 0; d,decision,n < 5?; i,io,Input stuck; c,process,count = count + stuck; g,process,n = n + 1; t,decision,count >= 3?; y,io,Output "A pattern - fix it"; z,io,Output "Watch more players"; e,stop,Stop
edges: s>a>b>d; d>i,Yes; i>c>g; g>d; d>t,No; t>y,Yes; t>z,No; y>e; z>e
inputs: 1; 0; 1; 1; 0
caption: Five playtesters: stuck, fine, stuck, stuck, fine. Step through and watch count. Three of the five got stuck, so the start screen needs fixing. Imagine only the first tester had got stuck (1; 0; 0; 0; 0): what would the flowchart say then?
:::

::: example Where do players lose? {#ex-where-lose}
Five playtesters each play Apple Catcher once. The level where each game ended was: 3, 3, 2, 3, 4. What does this tell the designer, and what should they look at?

::: solution
Count the games that ended on each level:

| level | games that ended there |
|---|---|
| 1 | 0 |
| 2 | 1 |
| 3 | 3 |
| 4 | 1 |

Three of the five players lost on level 3. That is a pattern: something about level 3 is much harder than level 2. In our game, level 3 is where the rocks arrive and the speed goes up at the same time — two knobs at once ([[animations-and-games/levels-and-difficulty]]). The designer could bring in the rocks one level later, or make the first rocks slower, and then playtest again to see whether the losses spread out more evenly.
:::
:::

## Improving the game, one change at a time {#sec-improve}

You now have a list of problems. It is tempting to fix them all at once in one big burst. Don't. If you change five things and the next playtest goes worse, you won't know which change caused it.

::: algorithm Improving a game after playtesting {#alg-improve}
1. **Sort** the notes into: bugs; things players did not understand; things that were too hard or too dull; new ideas.
2. **Choose** what to fix first: bugs that spoil the game, then problems that *several* players had, then smaller things. New ideas go on the **Later** list from [[animations-and-games/planning-a-game]].
3. **Change one thing.** Save a copy first.
4. **Test it yourself**, then **playtest it again**, ideally with someone new who has not seen the game before.
5. **Keep** the change if it helped; **undo** it if it did not. Then go back to step 2.
:::

::: example Choosing what to fix first {#ex-order}
After three playtests of Apple Catcher, the designer's sorted notes say:

- The game sometimes freezes when two rocks hit the basket at once. (seen once, by one player)
- All three players were confused by the rocks.
- Two players found level 1 slow.
- One player wanted a two-player mode.
- One player said the apple sound was "a bit loud".

Put them in the order the designer should deal with them.

::: solution
1. **The freeze.** It was seen only once, but it is a bug that ruins the game when it happens. Find a way to make it happen again ([[scratch-programming/debugging-scratch]]) and fix it.
2. **The rocks.** All three players had this problem: a clear pattern. Make rocks look and sound dangerous, or show a short message the first time one appears.
3. **Level 1 is slow.** Two players out of three; worth trying a small change, such as a starting speed of 6 instead of 5, and seeing what the next testers think.
4. **The sound.** One comment, quick to fix; turn it down a little if you agree.
5. **Two-player mode.** A new idea, and a big one. It goes on the Later list; version 2 does not need it.

Between each change, test again. If the new rock warning works, the next playtester should dodge the first rock.
:::
:::

The whole of game-making is one big loop, and playtesting is the step that keeps it honest.

::: widget flowchart
nodes: s,start,Idea and plan; b,process,Build or change one thing; t,process,Playtest; n,process,Sort the notes; d,decision,Anything important to fix?; h,stop,Share the game
edges: s>b>t>n>d; d>b,Yes; d>h,No
caption: The design loop. Follow it round. Every time round, the game gets a little better, and the "Anything important to fix?" question is answered by watching real players, not by guessing. Professional studios go round this loop hundreds of times. Where would a new idea from the Later list come in?
:::

::: quiz
After a playtest, a designer changes the speed, the number of lives, the backdrop and the controls all at once. The next playtest goes much worse. What is the problem?
- [ ] The playtester was not good at games.
- [ ] They should have changed even more things.
- [x] With four changes at once, they can't tell which one made it worse.
- [ ] Playtesting does not work for this game.
::: solution
One change at a time tells you what each change does. Now the designer has to undo all four and try them one by one — which would have been quicker in the first place.
:::
:::

When you share a finished game on the Scratch website, the comments players leave are a kind of playtest too. Be kind when you leave comments on other people's games: say what you enjoyed, and describe exactly what happened if something went wrong ("the score didn't go up when I caught a golden apple"), rather than just "it's broken". Remember to credit other people's work if you remix it.

::: history
In 1972, before making lots of Pong machines, Atari's founders put a single test machine in a bar in Sunnyvale, California, called Andy Capp's Tavern, to see whether people would play it. They did. A few days later the bar called to say the machine had stopped working. When Allan Alcorn, who had built it, came to fix it, he found the problem: the box that collected the coins was so full that no more would fit. That was a playtest with a very clear result. Today, big game studios run playtests with many players, watch where each one gets stuck, and change their games for months before release.
:::

## Try it yourself

**Run a real playtest.** Choose your own game, or Apple Catcher. Find two or three people to test it: a friend, a brother or sister, a grown-up. For each one:

1. Make a notes table with two columns: **time** and **what they did or said**.
2. Say only: "This is a game I made. Please play it and say out loud what you are thinking."
3. Watch without helping for at least two minutes. Write everything down.
4. Ask the five questions from [[#alg-playtest]].

Then sort your notes, pick **one** thing to change, change it, and test again with someone new. Did it help?

## Where this leads

Playtesting is how real software is made better, not only games. App designers watch people use their apps; websites are tested with real visitors; the people who design buttons on a microwave watch people try to cook. In [[software-projects]] you will plan a larger project with versions, testing and feedback from users, and in [[web-pages]] you will build pages that other people will read and use. Whatever you make next, the same habit applies: build a small version, watch someone use it, and improve it one change at a time.

::: summary
- A **playtest** is someone else playing your game while you watch and take notes. It finds design problems (confusing, too hard, dull) as well as bugs.
- Prepare, say very little, ask the player to **think aloud**, watch and write down what they **do** and **say**, don't help or argue, ask a few questions afterwards, and thank them.
- Trust what players do more than what they suggest.
- One player's problem may be just them; the same problem for **several** players is a pattern. Test with three to five people.
- Sort the notes; fix bugs and common problems first; put new ideas on the Later list.
- Change **one thing at a time**, test again, keep what helps and undo what doesn't.
:::

## Exercises

::: exercise Debugging or playtesting? {level=1}
Which of these is **debugging** and which is **playtesting**?

1. Finding out why the score goes up by 2 instead of 1.
2. Watching your cousin play your maze game to see if they find the exit.
3. Asking three friends whether the dragon game is too hard.
4. Checking which script makes the cat disappear.

::: solution
1. debugging; 2. playtesting; 3. playtesting; 4. debugging. Debugging asks whether the program does what you meant; playtesting asks how the game really is for a player.
:::
:::

::: exercise What to say {level=1}
Which of these is the best thing to say to a playtester before they start, and why?

1. "Press space to start, use the arrows, catch the apples, avoid the rocks, and there's a secret bonus at 50 points."
2. "This is a game I made. Please play it and say what you're thinking as you go."
3. "It's really good, you'll love it."

::: solution
**2.** It tells the player what you need (think aloud) without explaining the game. If you explain everything, as in 1, you will never find out whether the game explains itself. 3 puts pressure on the player to say nice things, so you may not hear the truth.
:::
:::

::: exercise Sort the notes {level=1}
Sort these playtest notes into **bug**, **confusing**, **too hard / too dull** or **new idea**.

1. "What does the blue bar at the top mean?"
2. The cat walked through a wall on level 2.
3. "Can there be a shop?"
4. Lost all lives in 15 seconds, three times in a row.

::: solution
1. confusing; 2. bug; 3. new idea (Later list); 4. too hard.
:::
:::

::: exercise Count the losses {level=2 check="3"}
Six playtesters play a game. The level on which each game ended was: 2, 4, 2, 3, 2, 4. On which level did the most games end, and how many players' games ended there? (Enter the number of players.)

::: solution
| level | games that ended there |
|---|---|
| 2 | 3 (the 1st, 3rd and 5th players) |
| 3 | 1 |
| 4 | 2 |

Most games ended on level 2, and **3** players' games ended there: half of the testers, so it is a pattern. The step from level 1 to level 2 is probably too big.
:::
:::

::: exercise From feelings to facts {level=2}
After a playtest, a player says only: "It was boring." Write three questions you could ask to find out more, and one thing you could have watched for during the game.

::: solution
Possible questions: "When did it start to feel boring — straight away, or after a while?" "Was there a part that was more fun?" "Was it too slow, too repetitive, or something else?" "What would make you want to play again?"

Things to watch for: when the player stopped smiling or talking, when they started looking away from the screen, whether they stopped trying hard (for example, letting apples fall on purpose), and how long they played before saying it was boring.
:::
:::

::: exercise Write a bug report {level=2}
During a playtest, the designer wrote: "2:30 — picked up the shield, then got hit by a rock, lost a life anyway. Player: 'That's not fair!'" Write it as a clear bug report: what to do to see the bug, what should happen, and what happens.

::: solution
**Steps:** start the game, play until a shield appears, collect it, then let a rock hit the player while the shield is showing.

**Should happen:** the shield protects the player, so no life is lost.

**Happens instead:** a life is lost as if there were no shield.

With a report like this, you can make the bug happen again and look at the rock's touching check and the shield variable, as in [[scratch-programming/debugging-scratch]].
:::
:::

::: exercise What first? {level=3}
After four playtests of a space game, the notes say:

- A. Two players asked for more kinds of aliens.
- B. All four players took more than a minute to realise that space fires the laser.
- C. One player found that holding two keys made the ship fly off the stage and never come back.
- D. Three players said level 2 was much harder than level 1.
- E. One player didn't like the colour of the ship.

Put them in order and give a reason for each position.

::: solution
1. **C** — a bug that breaks the game (the player can't continue). Even though only one player found it, others would too. Fix it first.
2. **B** — all four players had this problem, so it is a clear pattern, and it spoils the start of the game. Make the controls clear on the start screen or in the first few seconds.
3. **D** — three of four players: a pattern. Make the step from level 1 to level 2 smaller (change one or two knobs).
4. **E** — one player's taste; quick to change if you agree, but not important.
5. **A** — a new idea: put it on the Later list.

Other orders can be argued (for example, B before C if C is very hard to make happen), as long as the reasons are about how much each problem spoils the game and how many players met it.
:::
:::

::: exercise Plan a playtest {level=3}
Plan a playtest for a game of your own (or for Apple Catcher). Write down: the one most important thing you want to find out; exactly what you will say to the player at the start; three things you will watch for; and three questions you will ask at the end.

::: solution
A sample plan for Apple Catcher with rocks:

- **Most important question:** do players understand that rocks must be dodged?
- **What I will say:** "This is a game I made. Please play it and think aloud. I won't help, because I want to see how the game works on its own."
- **Things to watch for:** what the player does when the first rock appears (catch it or dodge it?); whether they find the start key; on which level the game ends, and how long it lasted.
- **Questions afterwards:** "What were the rocks for?" "What was the hardest part?" "If you could change one thing, what would it be?"

Any plan is good if the main question is specific, the opening words do not explain the game, the things to watch for are things you can *see*, and the questions are open (not yes-or-no).
:::
:::
