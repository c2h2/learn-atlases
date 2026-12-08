Your story is built. You tap the green flag and… the kitten walks straight past the door. The duck says nothing. The page changes before anyone can read the bubble. Oh dear!

Do not worry. This happens to **every** programmer, every day, even grown-up programmers who make games for a living. Projects almost never work perfectly the first time. The skill is not to get everything right at once. The skill is to **test**, find what is wrong, fix it, and then make the project even better. In this lesson we become bug detectives.

## Testing {#sec-test}

::: definition Test {#def-test}
To **test** a project is to run it and check whether it does what we planned. We compare what happens with what we wanted.
:::

::: definition Bug {#def-bug}
A **bug** is a mistake in a program that makes it do something we did not want.
:::

You met bugs in [[first-algorithms/finding-and-fixing-bugs]]: a step that is wrong, missing, extra or in the wrong place. Block programs have the same kinds of bugs, and a few new ones. Here are the bugs we meet most often:

| bug | what you see |
|---|---|
| a wrong number | the character goes too far, or not far enough |
| a wrong direction | it goes left instead of right, or down instead of up |
| blocks in the wrong order | things happen, but at the wrong moment |
| a missing block | something never happens |
| a block not snapped on | something never happens, though the block is there |
| a wrong start block | nothing happens when you tap the green flag |
| the script on the wrong character | the wrong character moves |
| a block outside the repeat that should be inside | something happens once instead of every time |
| no wait | a bubble or sound rushes past too fast |

To test well, look at your storyboard or plan first, and say what **should** happen. Then tap the green flag and watch closely. Did it do exactly that?

## Finding the bug {#sec-find}

::: definition Debugging {#def-debug}
**Debugging** means finding the bugs in a program and fixing them.
:::

When a script goes wrong, the bug is in one of its blocks. We can find it by checking the blocks **one at a time**, in order, like walking along a row of stepping stones.

::: algorithm Finding a bug, block by block {#alg-find}
1. Say what the script should do, block by block.
2. Put the character back at its start.
3. Tap the first block on its own and watch. Was that right?
4. If yes, tap the next block and watch. Keep going.
5. The first block that does something you did not want is the bug.
6. Fix that one block, then test the whole script again from the start.
:::

In the robot pictures, the **Step** button does the same thing: it runs one block at a time, so you can see the exact moment it goes wrong.

::: example Past the cake {#ex-cake}
A cake is 3 squares to the right of the mouse and 2 squares up. The mouse's script is:

```text
when green flag tapped
move right 3
move up 3
```

The mouse ends up above the cake. Find the bug.

::: solution
We check one block at a time.

1. `move right 3`: the mouse is now right under the cake. That is right.
2. `move up 3`: the mouse goes up past the cake! The cake is only 2 squares up.

The bug is the number on the second block. Fixed script:

```text
when green flag tapped
move right 3
move up 2
```

Only one number was wrong. We kept all the other blocks, because they were fine.
:::
:::

::: example The robot that bumps {#ex-bump}
A robot starts in the bottom-left corner facing right. The flag is 3 squares to the right and 3 squares up. The program is `forward 3`, `turn right`, `forward 3`, and the robot bumps into the edge. Step through it to find the bug.

::: solution
1. `forward 3`: the robot is now under the flag. Good.
2. `turn right`: the robot was facing right; a right turn makes it face **down**. But the flag is up!
3. `forward 3`: it tries to go down from the bottom row and bumps into the edge.

The bug is the turn. It should be `turn left`, so the robot faces up. Then `forward 3` takes it up to the flag.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 4, 1
program: forward 3; right; forward 3
editor: true
caption: This is the buggy program from the example. Press Step, one command at a time. Which step goes wrong? Then press Clear and build the fixed program with the buttons: ↑ ↑ ↑, ↶ left, ↑ ↑ ↑.
:::

::: example The quiet duck {#ex-duck}
Leo's duck has this script, but when he taps the green flag the duck says nothing:

```text
say "Quack!"
wait 1 second
play sound "quack"
```

When he taps the script itself, it works perfectly. What is the bug?

::: solution
All three blocks are fine: tapping the script shows that. The problem is what is **not** there. The script has **no start block**, so it is not waiting for the green flag (as in [[block-coding/start-with-an-event]]). Fix: snap `when green flag tapped` on the front.

```text
when green flag tapped
say "Quack!"
wait 1 second
play sound "quack"
```

This kind of bug hides while you are building, because tapping the script runs it anyway. Always test with the green flag, the way someone else will.
:::
:::

::: example A square that is not quite a square {#ex-square}
The robot should drive round a square and come home. The program is `repeat 3 [forward 2; turn left]`. It stops one side short. What is the fix?

::: solution
A square has **4** sides, and each time round the repeat draws one side. With `repeat 3`, the robot drives only 3 sides. Change the number: `repeat 4`. Nothing inside the repeat needs to change.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 1, 4
program: repeat 3 [forward 2; left]
caption: The flag is on the start square, because the robot should come home. Run it: where does it stop? How many sides of the square did it drive? Count the corners.
:::

::: theorem Change one thing at a time {#thm-one}
When you fix a bug, change **one** thing and test again. Then you know whether that change fixed the bug or not.
:::

::: proof
If you change three blocks at once and the project works, you do not know which change fixed it, and one of the other changes may have made a new bug that you have not seen yet. If you change one block, test, and it works, you know exactly why. If it does not work, you put that one block back and try something else.
:::

::: warning Changing everything at once
When something goes wrong, it is tempting to pull the whole script apart and start again, or to change lots of numbers at once. Usually most of the blocks were right! Find the one block that is wrong, fix just that, and test. You will be faster, and you will not throw away the parts that worked.
:::

::: quiz
The cat should walk to the right, but it walks to the left. What kind of bug is it most likely to be?
- [ ] A missing start block
- [x] A wrong direction: `move left` instead of `move right`
- [ ] A missing wait
::: solution
The cat moves, so the start block is there. It moves the wrong way, so the bug is the **direction** on a moving block.
:::
:::

## Making it better {#sec-improve}

When your project works, you can make it **better**. Better might mean funnier, prettier, clearer or more surprising. A great way to get ideas is to show your project to a friend or a grown-up.

::: algorithm Show, listen, improve {#alg-improve}
1. Show your project to a friend. Let them tap the green flag.
2. Ask them for **one thing they like** and **one idea** to make it better.
3. Say thank you, even if you do not use the idea.
4. Choose one idea. Change one thing.
5. Test again, to check that nothing else broke.
:::

When you give a friend ideas about their project, be kind and helpful: say what you like first, then one idea, and say it as a suggestion ("Maybe the duck could quack?"), not an order. Their project is theirs, and they choose.

::: example A friend's idea {#ex-idea}
Mia watches Leo's kitten story. She says, "I like the duck! Maybe the kitten could look sad at the start?" How could Leo make the kitten look sad with the blocks he knows?

::: solution
There are many good ways. Leo could:

- add a speech bubble: `say "I miss my mum…"`, with a wait after it;
- record a little sad "miaow" and play it at the start;
- use `shrink` so the kitten looks small and lonely, and `grow` when it finds Mum (ScratchJr has these purple blocks).

He chooses one, adds it to the kitten's page 1 script, and tests the story again from the green flag.
:::
:::

::: intuition For the grown-up
Debugging is where most of the learning in programming happens, so try not to fix things for your child. Instead ask: "What did you want it to do? What did it do? Which block do you think did that?" Stepping through one block at a time is a real professional technique, and "change one thing, then test" is the heart of the scientific method. The feedback routine (one thing I like, one idea) builds the habit of giving kind, specific comments; it is the same idea as a code review in a software team.
:::

::: history
When the **Scratch** website opened in **2007**, children could share their projects there. Anyone could look inside someone else's project, see all its blocks, and make their own copy to change and improve. This is called a **remix**, and Scratch shows whose project a remix came from, so the first maker gets the credit. Millions of projects have been remixed since, with children all over the world improving each other's ideas.
:::

## Try it yourself

**Bug swap.** A grown-up builds a short script and puts one secret bug in it: a wrong number, a wrong direction or a missing block. You test it, find the bug and fix it. Then swap: you hide a bug for the grown-up to find.

**Make it better.** Take your story from [[block-coding/telling-a-story]]. Show it to someone and ask for one thing they like and one idea. Add the idea, and test the whole story again.

## Where this leads

You have finished First Block Coding! Next comes [[scratch-programming]], where scripts are stacks of blocks with words, characters are called sprites, and there are blocks for choices, scores and much more. Its last lesson, [[scratch-programming/debugging-scratch]], has more detective tricks.

::: summary
- To **test** a project, run it and compare what happens with what you planned.
- A **bug** is a mistake that makes a program do something we did not want.
- **Debugging** is finding and fixing bugs. Check the blocks one at a time, in order.
- Common bugs: wrong number, wrong direction, wrong order, missing or loose block, no start block, wrong character, inside or outside the repeat, no wait.
- Change **one** thing at a time, then test again.
- To improve a project, ask a friend for one thing they like and one idea, and be kind when you give ideas.
:::

## Exercises

::: exercise What is a bug? {level=1}
In your own words, what is a bug?

::: solution
A bug is a mistake in a program that makes it do something we did not want.
:::
:::

::: exercise Wrong way {level=1}
The dog should walk 4 squares to its bowl, on its right. The script is `when green flag tapped`, `move left 4`. Fix it.

::: solution
The direction is wrong. Change `move left 4` to `move right 4`.
:::
:::

::: exercise How many changes? {level=1 check="1"}
The cat should walk 5 squares right and then hop. The script is `move right 5`, `hop`, `hop`. How many blocks must you take away to fix it? (Enter the number.)

::: solution
**1**: take away one of the two `hop` blocks. That was an extra block.
:::
:::

::: exercise The number to change {level=2}
A star is 4 squares right and 1 square down from the bee. The script is `move right 2`, `move down 1`. The bee stops short of the star. Which number should you change, and to what?

::: solution
Check one block at a time. `move right 2` takes the bee only 2 squares across, but the star is 4 across: this is the bug. `move down 1` is right. Change the 2 to **4**: `move right 4`, `move down 1`.
:::
:::

::: exercise Nothing happens {level=2}
Ava's bird has the script `when tapped`, `move up 3`, `play sound "tweet"`. She taps the green flag and nothing happens. Is it a bug? What could she do?

::: solution
It depends what she wanted! The script waits for a **tap on the bird**, not the green flag. If she wants the bird to fly when the story starts, the start block is the bug: change it to `when green flag tapped`. If she wants it to fly when someone taps it, there is no bug: she should test by tapping the bird.
:::
:::

::: exercise Away from the screen: one thing I like {level=2}
Look at a drawing, a model or a project a friend or family member has made. Tell them one thing you like about it and one idea to make it even better, said kindly as a suggestion.

::: solution
Many answers are good. A kind, helpful comment names something specific ("I like the colours of your dragon") and gives one idea as a suggestion ("Maybe it could breathe fire?"). It does not say "it's bad" or tell them what they must do.
:::
:::

::: exercise Two bugs {level=3}
The bunny should climb 5 stairs and then say "Top!" once. The script is:

```text
when green flag tapped
repeat 4
  move right 1
  move up 1
  say "Top!"
```

Find both bugs and write the fixed script.

::: solution
Bug 1: the number on the repeat is **4**, but there are 5 stairs. Bug 2: `say "Top!"` is **inside** the repeat, so the bunny says it on every stair instead of once at the top. Fixed:

```text
when green flag tapped
repeat 5
  move right 1
  move up 1
say "Top!"
```

Fix one bug, test, then fix the other and test again, as [[#thm-one]] says.
:::
:::

::: exercise The route is right {level=3}
The cat should start when the green flag is tapped and end 2 squares to the left of where it began and 1 square up. Ana's script is:

```text
when tapped
move right 2
move up 1
move left 4
```

Is the route right? What is the bug?

::: solution
Check the route: 2 right, then 4 left, makes 2 squares **left** in all; and 1 up. So the cat does end in the right place: the route is fine, even though it is a roundabout way.

The bug is the start block: `when tapped` waits for a tap on the cat, not the green flag. Change it to `when green flag tapped`. (Ana could also make the route shorter with `move left 2`, `move up 1`, but that is an improvement, not a bug fix.)
:::
:::
