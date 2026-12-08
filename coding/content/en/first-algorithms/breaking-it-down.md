"Tidy your room!"

Have you ever heard that, looked at the mess, and not known where to start? There are toys on the floor, books on the bed, clothes everywhere. It feels like a huge job.

Here is a secret: you do not have to do the whole job at once. You can split it into small jobs. First, put the toys in the toy box. Next, put the books on the shelf. Then, put the clothes in the washing basket. Each small job is easy. And when all the small jobs are done, the big job is done too!

In this lesson we learn how to split big jobs into small ones. Programmers do this all the time.

## Big jobs and small jobs {#sec-parts}

::: definition Breaking a job down {#def-break}
**Breaking a job down** means splitting a big job into smaller jobs. Each smaller job is called a **part** of the big job.
:::

Let us break down "tidy your room":

```text
tidy your room
  part 1: put the toys in the toy box
  part 2: put the books on the shelf
  part 3: put the clothes in the washing basket
```

The parts are moved in, under the big job, to show that they belong to it. Each part is a job you know how to do.

::: theorem Small jobs finish the big job {#thm-finish}
If we do every part of a big job, the big job is done. So we can do a big job by doing its parts, one at a time.
:::

::: proof
We chose the parts so that, together, they make up the whole big job. When the toys, the books and the clothes are all put away, nothing is left on the floor: the room is tidy. If something were still left over, we would have missed a part, and we would add it to the list.
:::

::: algorithm Breaking a job down {#alg-break}
1. Say the big job.
2. Ask: "What smaller jobs make up this job?" Write each one as a part.
3. Look at each part. If you know how to do it, good. If it still feels too big, break that part down too.
4. Put the parts in a sensible order.
5. Check: if you do every part, is the big job done?
:::

## Drawing in parts {#sec-drawing}

Drawing a picture is a big job too. Look at this house. What parts can you see?

::: widget pixels
width: 7
height: 7
palette: white; red; yellow; brown; blue
image: 0001000; 0011100; 0111110; 1111111; 2422242; 2223222; 2223222
view: none
caption: Each colour is a different part of the house. Choose a colour and click to paint. Can you add a chimney? Which part of the house does it belong to?
:::

::: example Drawing a house {#ex-house}
Break down the job "draw a house".

::: solution
We look for the parts of the picture:

```text
draw a house
  part 1: draw the walls (a big square)
  part 2: draw the roof (a triangle on top of the walls)
  part 3: draw the door
  part 4: draw the windows
```

Part 4 can be broken down even more: "draw the left window, draw the right window".

Some of the order matters: the roof goes on top of the walls, so we draw the walls first. The door and the windows can come in any order.
:::
:::

::: example Planning a party {#ex-party}
Ruby wants a birthday party. Break the job down into parts, and say who could do each part.

::: solution
```text
plan a party
  part 1: send the invitations
  part 2: get the food ready
  part 3: decorate the room
  part 4: plan the games
```

Part 2 is still big, so we break it down again: make the sandwiches, cut up the fruit, put candles on the cake.

Because the jobs are now separate, they can be shared out. Ruby's dad could make the food while Ruby and her brother put up the balloons and choose the games. Some parts have to wait for others: the invitations must go out **before** the party day, and the cake comes out at the end.
:::
:::

## Breaking down a robot route {#sec-robot}

A robot route with lots of places to visit is a big job. Here the robot must collect two stars and then reach the flag, without bumping into the wall.

::: example A treasure hunt {#ex-treasure}
The robot starts in the bottom left corner, facing right. One star is 2 squares to its right. The other star is 2 squares above the first one. The flag is in the top right corner. There is a wall in the fourth column, in the two bottom rows. Plan the route in parts.

::: solution
We break the job into three smaller jobs and plan each one by itself.

```text
part 1: get to the first star
  forward 2
part 2: get to the second star
  turn left
  forward 2
part 3: get to the flag
  forward 1
  turn right
  forward 2
```

Part 1 is easy: the star is straight ahead. For part 2 the robot turns to face up and goes 2 squares. For part 3 it goes up 1 more square to the top row (above the wall), turns right and goes 2 squares to the corner.

Put the three parts together, one after another, and we have the whole route.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 1
walls: 4,3; 4,4
items: 3,4; 3,2
editor: true
caption: Build the route one part at a time. Add part 1 and press play: did the robot get the first star? Then add part 2 and test again, then part 3.
:::

Did you notice? We could test each part as soon as we added it. If the robot went wrong, we knew exactly which part had the bug. That is a big help when debugging.

::: quiz
The big job is "get ready for bed". Which of these is **not** a part of it?
- [ ] Put on your pyjamas.
- [ ] Brush your teeth.
- [x] Put on your wellies.
- [ ] Get into bed.
::: solution
Wellies are for going out in the rain, not for going to bed! The other three are parts of getting ready for bed.
:::
:::

## Parts that have parts {#sec-deeper}

Here is "get ready for school" drawn as a picture. Each box with double lines at its sides is a part that has its own steps inside it.

::: widget flowchart
nodes: s,start,Start; a,subroutine,Get dressed; b,subroutine,Eat breakfast; c,subroutine,Brush your teeth; d,subroutine,Pack your bag; e,stop,Stop
caption: Follow the arrows from Start to Stop. Each box is a part of getting ready. Choose one box and say all the steps inside it.
:::

::: example Inside a part {#ex-inside}
Break down the part "get dressed".

::: solution
```text
get dressed
  put on your pants
  put on your vest
  put on your shirt
  put on your trousers
  put on your socks
```

Now each step is a small job. You might put your shirt on before or after your trousers, but your socks go on before your shoes, which belong to a later part (going out of the door).
:::
:::

::: warning A part that is still too big
"Part 1: build the space rocket" is not much help! If you do not know how to do a part, it is still too big. Break it down again, and keep going until every part is something you know how to do.
:::

::: intuition For the grown-up
Teachers and programmers call this **decomposition**. It is one of the most useful ideas in this course and well beyond it: large programs are made of small named parts (later called functions or subroutines), and teams of people can work on different parts at once. Children often feel overwhelmed by a big task; asking "What are the parts?" and "Which part shall we do first?" turns a big task into a list they can manage, at home as much as on a computer.
:::

::: history
Splitting big jobs into small ones made a famous change in how cars were made. In **1913**, in the United States, **Henry Ford**'s car factory began building its Model T cars on a moving line. Each worker did one small part of the job, again and again, as the cars moved past. Building a car went from taking more than twelve hours to about an hour and a half.
:::

## Try it yourself

**Party planner.** Plan a pretend party for your toys. Break it down: invitations, food, games, decorations. Break one part down further (what food? which games?). Then share out the parts: who will do which part?

**Build it in parts.** Build a model out of blocks or bricks, such as a car or a castle. Before you start, say its parts ("the wheels, the body, the roof"). Build one part at a time and put them together.

## Where this leads

In [[first-algorithms/choosing-paths]], the last lesson of this course, we make algorithms that choose what to do. Breaking jobs into parts comes back when you plan long robot routes in [[floor-robots/robot-challenges]], and when you build bigger programs in [[scratch-programming]].

::: summary
- **Breaking a job down** means splitting a big job into smaller jobs, called **parts**.
- When every part is done, the big job is done.
- If a part is still too big, break it down again.
- Put the parts in a sensible order.
- Plan and test a long robot route one part at a time.
- Parts can be shared out, so several people can work on one big job.
:::

## Exercises

::: exercise Going to the beach {level=1}
Name three parts of the job "get ready to go to the beach".

::: solution
Any three sensible parts, for example: put on sun cream, pack a towel, put on your swimming costume, pack a bucket and spade, fill a water bottle.
:::
:::

::: exercise Laying the table {level=1}
Which of these is **not** a part of "lay the table"?

1. Put out the plates.
2. Put out the knives and forks.
3. Wash the car.
4. Put out the cups.

::: solution
Number **3**: washing the car is a different job altogether.
:::
:::

::: exercise Parts of the house {level=1 check="5"}
Look at the house picture. It has a roof, walls, a door and two windows. If each window counts as its own part, how many parts are there? (Enter the number.)

::: solution
Roof, walls, door, left window, right window: **5** parts.
:::
:::

::: exercise Building a snowman {level=2}
Break down "build a snowman" into parts, and put them in order.

::: solution
One sensible order:

```text
build a snowman
  part 1: roll a big snowball for the body
  part 2: roll a smaller snowball for the head
  part 3: lift the head onto the body
  part 4: add eyes, a nose and a smile
  part 5: put a scarf round its neck
```

Parts 1 and 2 can swap. Part 3 must come after both, and part 4 needs the head to be in place already.
:::
:::

::: exercise A robot in three parts {level=2}
A grid has 4 columns and 4 rows. The robot starts in the bottom left corner, facing **up**. Star 1 is 2 squares above it. Star 2 is 2 squares to the right of star 1. The flag is 2 squares below star 2. Write the route in three parts.

::: solution
```text
part 1: get to star 1
  forward 2
part 2: get to star 2
  turn right
  forward 2
part 3: get to the flag
  turn right
  forward 2
```

After part 1 the robot is facing up, so it turns right to face along the row. After part 2 it is facing right, so turning right again makes it face down. The flag is in the bottom row, third column.
:::
:::

::: exercise Sharing the jobs {level=2}
Away from the screen. With your family, break down "make lunch" into parts. Give each person one part. Did everyone's part come together into lunch?

::: solution
For the grown-up: parts might be "make the sandwiches", "wash and cut the fruit", "pour the drinks", "set the table". Notice together that some parts can be done at the same time by different people (drinks and fruit), while others must wait (the table must be set before the food goes on it). This links back to [[first-algorithms/order-matters]].
:::
:::

::: exercise Two levels {level=3}
Break down "clean the kitchen" into three parts. Then break **one** of your parts into its own steps.

::: solution
One possible answer:

```text
clean the kitchen
  part 1: wash the dishes
    fill the sink with warm soapy water
    wash each plate, cup and fork
    put them on the rack to dry
  part 2: wipe the table
  part 3: sweep the floor
```

Any sensible parts are fine. Check that the steps under the chosen part are small enough to do without asking "but how?".
:::
:::

::: exercise Squares in the treasure hunt {level=3 check="7"}
Look at the route in [[#ex-treasure]]. How many squares does the robot move along in total, in all three parts? (Enter the number; turns do not count.)

::: solution
Part 1: 2 squares. Part 2: 2 squares. Part 3: 1 square up and 2 squares along. In total $2 + 2 + 1 + 2 = 7$ squares.
:::
:::
