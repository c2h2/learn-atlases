What did you do this morning? Perhaps you got out of bed, went to the toilet, washed your hands, got dressed and ate your breakfast. You did one thing, then the next thing, then the next.

When you wash your hands, you do the same steps every time. When you play a game, everyone follows the same rules. When a grown-up bakes a cake, they follow a recipe, step by step.

All of these are lists of steps. Computer people have a special word for a list of steps like this. In this lesson we learn that word, and we go looking for lists of steps all around us.

## What is an algorithm? {#sec-what}

::: definition Algorithm {#def-algorithm}
An **algorithm** is a list of steps that tells someone exactly what to do to get a job done.
:::

It is a big word for a simple idea. Say it slowly with your grown-up: *al-go-ri-thm*. Each **step** is one clear instruction, like the ones in [[first-algorithms/clear-instructions]]. We do the steps one at a time, from the first to the last. When the last step is done, the job is done.

Here is an algorithm you follow every day.

::: algorithm Washing your hands {#alg-wash}
1. Turn on the tap.
2. Wet your hands.
3. Put soap on your hands.
4. Rub your hands together: the fronts, the backs and between your fingers.
5. Rinse off the soap.
6. Turn off the tap.
7. Dry your hands on a towel.
:::

Go and wash your hands now, and check each step as you do it. Did you do all seven? Did you do anything that is not on the list?

The same algorithm can be drawn as a picture. Each box is one step, and the arrows show which step comes next.

::: widget flowchart
nodes: s,start,Start; a,process,Turn on the tap; b,process,Wet your hands; c,process,Put soap on your hands; d,process,Rub your hands together; e,process,Rinse off the soap; f,process,Turn off the tap; g,process,Dry your hands; h,stop,Stop
caption: Put your finger on Start and follow the arrows down, saying each step out loud. The arrows only go one way, so you always know what comes next. Where do you stop?
:::

## Algorithms all around us {#sec-around}

Once you know what to look for, you can find algorithms everywhere.

- A **recipe** is an algorithm for cooking something.
- **Getting dressed** is an algorithm: pants, then trousers, then socks, then shoes.
- The **rules of a game** are an algorithm for playing it.
- Some **songs** and **dances** are algorithms: they tell you what to do with your body, one move after another.

::: example A sandwich algorithm {#ex-sandwich}
Write an algorithm for making a jam sandwich.

::: solution
We think of every step, in order. We also say what to use, so nothing is vague.

```text
take two slices of bread
put them side by side on a plate
spread butter on one side of each slice with a knife
spread jam on the buttered side of one slice
put the other slice on top, butter side down
```

If you like, add one more step: "cut the sandwich in half". Different people make sandwiches in different ways, so your algorithm might be a bit different. That is fine, as long as each step is clear and the job gets done.
:::
:::

::: example An algorithm in a song {#ex-song}
"Head, shoulders, knees and toes" is an old action song. What are the steps for your hands?

::: solution
Each word in the song tells your hands where to go:

```text
touch your head
touch your shoulders
touch your knees
touch your toes
```

The song says the steps for you, at the right speed. Sing it and see if you can do every step at the right moment.
:::
:::

::: example An algorithm in a game {#ex-game}
Write the algorithm for the person who is "it" in hide and seek.

::: solution
```text
close your eyes
count out loud to 20
shout "Ready or not, here I come!"
look for the other players
when you find someone, say "Found you!"
stop when everyone has been found
```

Look at the last step. It tells "it" when the game is over. Without it, "it" might keep looking for ever!
:::
:::

::: warning An algorithm must stop
"Keep jumping" is a fine game for a minute, but it is not a whole algorithm: it never says when to stop. A good algorithm always comes to an end. Either it has a last step, or it says when to stop: "jump 10 times", "stir until the sugar has gone", "stop when everyone has been found".
:::

## What makes a good algorithm? {#sec-good}

Not every list of steps is a good algorithm. Here is how to check.

::: theorem A good algorithm {#thm-good}
A good algorithm:

1. has steps that are **clear**, so there is only one way to follow each one;
2. has the steps in the **right order**;
3. comes to an **end**;
4. gets the **job done**.
:::

::: proof
If a step is not clear, the person following it may do the wrong thing. If the steps are in the wrong order, the job can go wrong (we will see this in the next lesson). If the algorithm never ends, the job is never finished. And if it does all that but the job is not done, it was the wrong list of steps!
:::

::: quiz
Which one is an algorithm?
- [ ] "Make breakfast."
- [x] "Put cereal in a bowl. Pour milk on the cereal. Put a spoon in the bowl."
- [ ] "Keep jumping."
::: solution
The middle one is a list of clear steps that comes to an end and gets the job done. "Make breakfast" is just one vague instruction: toast? eggs? cereal? "Keep jumping" never stops.
:::
:::

Often there is more than one good algorithm for the same job. You can put your left shoe on first or your right shoe on first. Both algorithms get the job done.

::: intuition For the grown-up
The word *algorithm* names the method, not the person or machine carrying it out. The hand-washing steps are the same algorithm whether your child follows them or a robot does; a **program** is an algorithm written in a language that a computer understands. Pointing out algorithms in daily life ("We are following the recipe's algorithm") helps the word stick, and asking "Is there another way to do it?" plants the idea that some algorithms are better than others, which is the subject of later courses.
:::

## Robots follow algorithms too {#sec-robots}

A robot needs an algorithm for everything it does. Here our robot follows an algorithm to pick up a star and get to the flag.

```text
forward 4
turn left
forward 2
```

::: widget gridrobot
cols: 5
rows: 3
start: 1, 3, E
goal: 5, 1
items: 3, 3
program: forward 4; left; forward 2
caption: Press the step button to do one step of the algorithm at a time. Watch which step is lit up. When does the robot pick up the star? Which step ends the algorithm?
:::

::: example Following the robot's algorithm {#ex-robot}
Follow the algorithm above with your finger. Where is the robot after each step?

::: solution
1. `forward 4`: the robot goes 4 squares along the bottom row, to the last column. On the way it passes over the star in the third column and picks it up.
2. `turn left`: the robot stays on its square but now faces up.
3. `forward 2`: it goes up 2 squares, to the flag in the top right corner.

There are no more steps, so the algorithm is finished, and the job (star collected, flag reached) is done.
:::
:::

::: history
The word *algorithm* comes from a person's name. About 1,200 years ago, a scholar called **Muhammad ibn Musa al-Khwarizmi** lived in the city of Baghdad. He wrote a book that explained, step by step, how to do sums with the numbers we use today. Much later, people in Europe read his book in Latin, and his name turned into the word *algorithm*.

Some algorithms are even older. More than 2,000 years ago, the Greek mathematician **Euclid** wrote down an algorithm about numbers that is still taught and used today.
:::

## Try it yourself

**Algorithm hunt.** Walk round your home with a grown-up. Find three things that come with an algorithm: a recipe in a cookbook, the steps on the back of a packet, the instructions for a toy or a game. Read one of them together. Is every step clear? Does it come to an end?

**My morning algorithm.** Draw your morning, from waking up to leaving home, as a row of pictures. Number the pictures 1, 2, 3 and so on. That is your morning algorithm.

## Where this leads

In [[first-algorithms/order-matters]] we find out what happens when the steps of an algorithm get mixed up. Later, in [[floor-robots]] and [[block-coding]], you will write algorithms for robots and computers to follow.

::: summary
- An **algorithm** is a list of steps that tells someone exactly what to do to get a job done.
- Recipes, getting dressed, game rules and action songs are all algorithms.
- We follow the steps one at a time, from the first to the last.
- A good algorithm has clear steps in the right order, comes to an end and gets the job done.
- There can be more than one good algorithm for the same job.
- Robots and computers need an algorithm for everything they do.
:::

## Exercises

::: exercise Is it an algorithm? {level=1}
Is this an algorithm for planting a seed? Say why.

```text
fill a pot with soil
make a small hole in the soil with your finger
drop the seed into the hole
cover the seed with soil
water the pot
```

::: solution
Yes. It is a list of clear steps, in a sensible order, it comes to an end (after "water the pot") and it gets the job done: the seed is planted.
:::
:::

::: exercise Before school {level=1}
Name three algorithms that you follow before you go to school or nursery.

::: solution
Any three jobs with steps count, for example: brushing teeth, getting dressed, washing hands, eating breakfast, packing a bag, putting on shoes. Ask your child to say the steps of one of them out loud.
:::
:::

::: exercise Counting steps {level=1 check="7"}
How many steps are there in the algorithm for washing your hands, [[#alg-wash]]? (Enter the number.)

::: solution
**7**: turn on the tap, wet your hands, put soap on, rub, rinse, turn off the tap, dry your hands.
:::
:::

::: exercise Water the plant {level=2}
Write an algorithm for watering a plant. Use at least four steps.

::: solution
One possible answer:

```text
fill a watering can with water from the tap
carry the can to the plant
pour some water onto the soil
stop pouring when the soil is wet
put the can back
```

Check that each step is clear, that the steps are in a sensible order and that the algorithm ends.
:::
:::

::: exercise Where does the robot stop? {level=2}
A grid has 4 columns and 4 rows. The robot starts in the bottom left square, facing right. It follows this algorithm:

```text
forward 2
turn left
forward 3
turn right
forward 1
```

Where does it stop?

::: solution
After `forward 2` it is in the third column of the bottom row. It turns left to face up, and `forward 3` takes it to the top row. It turns right to face right again, and `forward 1` takes it to the fourth column. The robot stops in the **top right corner**, facing right.
:::
:::

::: exercise The one that never ends {level=2}
Which of these never comes to an end? How would you fix it?

1. "Clap 5 times."
2. "Hop on one foot."
3. "Walk to the door, then sit down."

::: solution
Number 2: it never says when to stop hopping. Fix it by saying how many hops ("hop on one foot 6 times") or when to stop ("hop on one foot until you reach the door").
:::
:::

::: exercise Two algorithms, one job {level=3 check="3"}
A grid has 4 columns and 3 rows. The robot starts in the bottom left square, facing right. Both of these algorithms take it to the top row, third column.

Algorithm A:

```text
forward 2
turn left
forward 2
```

Algorithm B:

```text
turn left
forward 1
turn right
forward 2
turn left
forward 1
```

How many steps does the shorter algorithm have? (Enter the number.)

::: solution
Algorithm A has **3** steps and algorithm B has 6. Both get the job done: B goes up one row, along two columns, then up one more row. Both are algorithms for the same job, but A is shorter to write and quicker to follow.
:::
:::

::: exercise The grown-up sandwich {level=3}
Away from the screen, with a grown-up in the kitchen. Use your algorithm from [[#ex-sandwich]], or write your own. Read it out one step at a time while your grown-up follows it **exactly**. What went wrong? Fix your algorithm and try again.

::: solution
For the grown-up: follow each step literally. If the algorithm says "spread butter on the bread" without mentioning a knife, spread it with a finger (or ask "with what?"); if it says "put the jam on the bread", put the closed jar on the loaf. Each funny result shows a vague or missing step. Help your child add exactly the words that were missing, then run the algorithm again until the sandwich comes out right.
:::
:::
