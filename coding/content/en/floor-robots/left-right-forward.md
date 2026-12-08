Here is a game for two. One of you is the **robot** and stands still in the middle of the room. The other one is the boss. The boss wants the robot to walk to the door, but there is one rule: the boss must not point. Only words are allowed.

"Go over there!" says the boss. The robot does not move. Over where? "Walk to the door!" The robot does not know which door. A real robot cannot guess what we mean, so we need words that tell it exactly which way to go.

In this lesson we learn four of those words: **forward**, **backward**, **turn left** and **turn right**. With just these four, you can send a robot (or a friend, or a toy) anywhere you like.

## Which way is left? {#sec-left-right}

We all have two sides. One side is our **left** and the other is our **right**. Many grown-ups still have to stop and think about which is which, so do not worry if you do too.

::: definition Left and right {#def-left-right}
Your **left** hand and your **right** hand are on the two sides of your body. Your **left** is the side of your left hand. Your **right** is the side of your right hand.
:::

Here is a trick to find your left hand. Hold both hands up in front of you, with the backs of your hands towards your face. Stick your thumbs out and keep your pointing fingers straight up. One hand makes the letter **L** the right way round. That is your **left** hand. **L** is for **left**!

::: example Touch and point {#ex-touch}
Your grown-up calls out: "Touch your left ear. Stamp your right foot. Point to the right with your left hand." Can you do all three?

::: solution
Find your left hand first with the L trick. Your left ear is on the same side as your left hand, so touch that ear. Your right foot is on the other side: stamp it.

The last one is tricky! You use your **left** hand, but you point to your **right** side. Your left arm has to cross over in front of you. The words "left" and "right" each tell you something different: which hand to use, and which way to point.
:::
:::

There is something important about left and right. They belong to **you**. They go wherever you go.

::: theorem Left and right turn with you {#thm-turn-with-you}
Your left side is always the side of your left hand, whichever way you are facing. When you turn round, your left turns round with you.
:::

::: proof
Stand facing the window and hold out your left arm. Now turn round and face the other way, still holding out your left arm. Your arm now points to the other side of the room. The room did not change, but your left did: it is wherever your left arm is.
:::

That is why left and right are so tricky. When somebody faces you, their left hand is on **your** right side.

::: example Teddy waves {#ex-teddy}
Sit a teddy on a chair, facing you. Your grown-up makes teddy wave its **right** paw. Is that paw on your left side or your right side?

::: solution
Sit next to teddy, facing the same way as teddy. Now teddy's right paw is on the same side as your right hand. Then go back and sit facing teddy again. You have turned round, so your right has turned round too, but teddy's right has not. Teddy's right paw is now on **your left** side.

When teddy faces you, everything swaps: teddy's right is your left, and teddy's left is your right.
:::
:::

::: warning Whose left?
When you steer a robot, a toy or a friend, "turn left" always means **their** left, not yours. If they are facing you, their left is on your right. A good way to get it right is to stand behind them, or next to them, facing the same way as them. Then their left is your left too.
:::

## Forward and backward {#sec-forward}

Your face is at the **front** of you. Your back is at the back.

::: definition Forward and backward {#def-forward}
To go **forward** means to move the way you are facing. To go **backward** means to move the way your back is facing, without turning round.
:::

When we steer a robot, we also say **how far**. "Forward 3" means: take 3 steps forward. For a floor robot, one step is one square on the floor.

::: example Steps to teddy {#ex-steps}
Teddy is on the floor straight in front of you. You can get there in 3 steps. What do you tell your robot friend, who is standing where you are and facing the same way?

::: solution
Teddy is straight ahead, so the robot does not need to turn. It needs 3 steps:

```text
forward 3
```

Count the steps out loud while the robot walks. If the robot's steps are smaller than yours, it may stop before teddy. That is why real robots move one square at a time: every square is the same size, so every step is the same size too.
:::
:::

Walking backward is slow and a bit wobbly, so try it carefully, with nothing behind you. Notice that you still face the same way while you walk backward.

## Turning left and right {#sec-turn}

Forward and backward can only take you in a straight line. To go round a corner, you need to **turn**.

::: definition Turn left, turn right {#def-turn}
To **turn left** means to turn your whole body on the spot until you face the way your left arm was pointing. To **turn right** means the same, but towards your right arm. When you turn, you stay on the same spot: only the way you are facing changes.
:::

A turn like this is called a **quarter turn**. You will learn why in [[floor-robots/quarter-turns]].

::: algorithm Doing a turn {#alg-turn}
1. Stand still and look straight ahead.
2. Hold out the arm for the turn: your left arm for "turn left", your right arm for "turn right".
3. Turn your whole body, keeping your feet on the same spot, until your nose points the same way as your arm.
4. Put your arm down. Now you are facing a new way.
:::

::: example To the door {#ex-door}
Sam is the robot. The door is 2 steps in front of Sam, and then 3 steps to Sam's right. Write the instructions that take Sam to the door.

::: solution
We go one bit at a time, and stand where Sam stands to check each turn.

1. First Sam walks the 2 steps in front of him: `forward 2`.
2. Now the door is on Sam's right side, so he must face it: `turn right`.
3. Then 3 steps to the door: `forward 3`.

```text
forward 2
turn right
forward 3
```

Notice that `turn right` does not move Sam to a new spot. He turns, and then the next `forward` moves him.
:::
:::

::: quiz
The robot faces the window. You say `turn left`. What happens?
- [ ] The robot walks one step to the left.
- [x] The robot stays on the same spot and turns to face its left.
- [ ] The robot turns to face your left.
::: solution
A turn happens on the spot. The robot does not walk anywhere; it only turns to face a new way. It turns to **its own** left, whichever way you are standing.
:::
:::

::: intuition For the grown-up
Children learn left and right slowly, and many are not sure until they are seven or eight. Each "turn" in this course is a *relative* direction: it depends on which way the robot is facing, not on the room. That is exactly how floor robots, the turtles in [[turtle-graphics]] and many programming languages work. Help by letting your child stand behind the robot or toy and face the same way, or turn the paper so that the robot points up the page. A sticker or a band on the left wrist is fine for now.
:::

## A robot on a grid {#sec-robot}

Now let us meet the robot in the picture. It lives on a floor of squares. It is the blue square, and the point of its triangle shows which way it is facing. Each `forward` moves it one square.

The buttons under the robot picture have pictures as well as words. **↑ forward** moves one square forward, **↓ back** moves one square backward, **↶ left** means `turn left` and **↷ right** means `turn right`. The list beside the robot is its **program**: the instructions it will follow, from the top down.

::: example A walk round the corner {#ex-corner}
The robot starts in the bottom left corner, facing right. It follows these instructions:

```text
forward 2
turn left
forward 2
```

Where does it stop?

::: solution
Put your finger on the robot and move it one square for each step.

1. `forward 2`: two squares along the bottom row, to the third square. It still faces right.
2. `turn left`: it stays on the third square and turns to face its left. For a robot facing right, its left is up the page.
3. `forward 2`: two squares up, to the top row.

It stops in the top row, in the third column, facing up. That is where the flag is in the picture below.
:::
:::

::: widget gridrobot
cols: 5
rows: 3
start: 1, 3, E
goal: 3, 1
program: forward 2; left; forward 2
caption: This is the walk from the example. Press Step to do one instruction at a time, and watch which one lights up. Does the robot leave its square when it turns?
:::

When the robot faces right, its left is up the page. When it faces up the page, its left is the left side of the page. If you are not sure, turn the paper (or your head) so that the robot points up, and then its left is your left.

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 2
editor: true
caption: Your turn. Use the buttons to send the robot to the flag, then press Run. If it goes the wrong way, press Undo or Clear and try again. Can you find two different ways?
:::

::: history
In **1949**, in the English city of Bristol, a scientist called **William Grey Walter** built two small robots. He named them Elmer and Elsie, and people called them tortoises because of their round shells. They rolled across the floor on wheels and steered towards a light. They were some of the very first robots that could move about on their own.
:::

## Try it yourself

**Be the robot.** A grown-up is the boss and you are the robot. The boss may only say `forward`, `backward`, `turn left` and `turn right`, with a number of steps. Can the boss steer you from the kitchen to your bed? Then swap.

**Arrow cards.** Draw four cards: an arrow pointing up for forward, an arrow pointing down for backward, and curly arrows for turn left and turn right. Lay a few cards in a line and do what they say, one card at a time.

**Toy delivery.** Put a toy car on the floor and a box a little way off. Push the car with only the four words. Say each word out loud before you move the car.

## Where this leads

In [[floor-robots/grids-and-squares]] we put the robot on a floor of squares and learn to name every square. Then we plan whole routes in [[floor-robots/planning-a-route]].

::: summary
- Your **left** is the side of your left hand; your **right** is the side of your right hand. The L trick finds your left hand.
- Left and right turn with you. When someone faces you, their left is on your right.
- **Forward** means move the way you face. **Backward** means move the other way, without turning round.
- **Turn left** and **turn right** change the way you face, but you stay on the same spot.
- "Turn left" always means the robot's left, not yours.
- With forward, backward and the two turns, you can steer a robot anywhere.
:::

## Exercises

::: exercise The L trick {level=1}
Away from the screen. Hold up both hands, backs towards your face, thumbs out. Which hand makes the L? Now touch your left knee with your right hand.

::: solution
The left hand makes the L the right way round. For the second part, your child uses the right hand and crosses over to touch the left knee. If they touch the right knee, say "That hand is right; now find your left knee" and try the L trick again.
:::
:::

::: exercise Which way? {level=1}
The robot faces the window. You say `forward 2`. Does it go towards the window or away from it? How many squares?

::: solution
Towards the window, because forward is the way the robot faces. It moves 2 squares.
:::
:::

::: exercise How far does a turn go? {level=1 check="0"}
The robot follows `turn left`. How many squares does it move? (Enter the number.)

::: solution
**0**. A turn happens on the spot. The robot only changes the way it faces.
:::
:::

::: exercise Teddy's left paw {level=2}
Teddy sits facing you and lifts its **left** paw. Is the paw on your left side or your right side?

::: solution
On **your right** side. When teddy faces you, its left and right are swapped compared with yours. Check by sitting beside teddy, facing the same way: then teddy's left paw is on your left.
:::
:::

::: exercise Where does it stop? {level=2}
A grid has 4 columns and 3 rows. The robot starts in the bottom left square, facing right. It follows:

```text
forward 3
turn left
forward 1
```

Which column and which row does it stop in? Which way is it facing?

::: solution
`forward 3` takes it along the bottom row to the 4th column, the last one. `turn left` makes it face up the page. `forward 1` moves it up one square, to the middle row. It stops in the **4th column, middle row**, facing **up**. You can check it in the second robot picture: press the buttons for the same instructions and count.
:::
:::

::: exercise Bed to door {level=2}
Away from the screen. Stand at your bed. Write or say instructions with forward, turn left and turn right that take you to the door of your room. A grown-up follows them exactly. Did they reach the door?

::: solution
Answers depend on the room. Check that every forward has a number of steps and every turn says left or right. If the grown-up ends up somewhere else, find the first step where they went a different way from what your child expected: usually a turn was the wrong way, or a number of steps was one too many or one too few. Use the same person's steps for counting and for walking.
:::
:::

::: exercise Back or turn round? {level=3}
The robot is facing right. Robot A does `back 2`. Robot B does `turn right`, `turn right`, `forward 2`. Do they end on the same square? Do they face the same way?

::: solution
They end on the **same square**: both move 2 squares towards the left side of the page. But they face **different ways**. Robot A walked backward, so it still faces right. Robot B turned right twice, which turned it all the way round to face left, and then went forward. Try it with a toy on a grid drawn on paper: put two toys side by side, both facing right, and move one with each program.
:::
:::

::: exercise Face to face {level=3}
Your grown-up stands facing you. You say "turn left". Which way do they turn: towards your left side or your right side?

::: solution
Towards **your right** side. They turn to their own left, and because they are facing you, their left is on your right. This is the most common muddle when steering a robot that is coming towards you. A good fix: walk round and stand behind the robot, facing the same way.
:::
:::
