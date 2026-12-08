Nadia is writing instructions for her little brother, who is learning to make toast:

> Put the bread in the toaster and push the lever down, and when it pops up look at it and if it's not brown enough put it back in, but not for too long, and then if it's brown you can put butter on, unless you want jam, and then eat it.

All the right ideas are there, but they are tangled up in one long sentence. Which step comes first? What happens if the toast is still pale the second time? Where does the jam go?

When an algorithm has choices and repeats in it, a **picture** is often clearer than a paragraph. In this chapter we learn to read and draw **flowcharts**: pictures of algorithms made from a few standard shapes joined by arrows. You saw small flowcharts in [[logic-and-decisions/true-or-false]] and [[logic-and-decisions/if-this-then-that]]. Now we learn all the shapes, put decisions and loops into them, and use them to plan programs.

## The shapes of a flowchart {#sec-shapes}

::: definition Flowchart {#def-flowchart}
A **flowchart** is a picture of an algorithm. Each step is written in a box, and **arrows** show which step comes next. To follow a flowchart, start at **Start** and follow the arrows until you reach **Stop**.
:::

Flowcharts use the same shapes all over the world, so anyone can read them.

| shape | name | what it is for | example |
|---|---|---|---|
| rounded box | **start / stop** | where the algorithm begins and ends | Start |
| rectangle | **step** (also called a process) | something to do | Pour in the milk |
| slanted box (parallelogram) | **input / output** | getting information in, or showing it | Input age, Output "Hello" |
| diamond | **decision** | a yes-or-no question | Is it raining? |

An **input** is information that comes into the algorithm, such as a number someone types. An **output** is information the algorithm gives out, such as a message on the screen.

::: theorem Rules for a good flowchart {#thm-good-flowchart}
1. There is **one Start**, and every path ends at a **Stop**.
2. Arrows show the direction to go. Every box except Stop has an arrow coming out.
3. A step or an input/output box has **one** arrow out.
4. A decision has **two** arrows out, labelled **Yes** and **No**.
:::

Here is the simplest kind of flowchart: one step after another, with no choices at all.

::: widget flowchart
nodes: s,start,Start; a,process,Get a cup; b,process,Pour in some squash; c,process,Fill up with water; d,process,Stir; e,stop,Stop
edges: s>a>b>c>d>e
caption: Making a cup of squash. There are no decisions, so there is only one way through: follow the arrows from Start to Stop. What would happen if the "Stir" box came before "Pour in some squash"?
:::

::: example Reading a flowchart with a decision {#ex-ticket}
A cinema uses this flowchart to work out the price of a ticket. What is the price for a child of 10? For someone aged 15? Aged 16?

::: widget flowchart
nodes: s,start,Start; a,io,Input age; d,decision,age < 16?; c,process,price = 5; f,process,price = 8; o,io,Output price; e,stop,Stop
edges: s>a>d; d>c,Yes; d>f,No; c>o; f>o; o>e
inputs: 10
caption: Step through for a child aged 10. Watch the Variables panel: the step box "price = 5" puts 5 into a box called price, and the output box shows it.
:::

::: solution
We follow the arrows from Start. The input box gives us the age. At the diamond we ask "Is the age less than 16?"

- Age 10: 10 < 16, yes. We take the Yes arrow: the price is **£5**.
- Age 15: 15 < 16, yes. The price is **£5**.
- Age 16: 16 < 16? No, they are equal. We take the No arrow: the price is **£8**.

After the decision, the two paths **join up again** at "Output price". Whichever way we went, the price is shown and then we stop.
:::
:::

::: quiz
Which shape holds a yes-or-no question?
- [ ] a rectangle
- [x] a diamond
- [ ] a rounded box
- [ ] a slanted box
::: solution
Decisions go in diamonds. A diamond is the only shape with two arrows coming out, one for Yes and one for No.
:::
:::

## Loops: going round again {#sec-loops}

Back to Nadia's toast. After the toast pops up, we look at it. If it is not brown enough, we toast it again and **look again**. That "again" is drawn as an arrow that goes **back up** the flowchart to an earlier box.

::: definition Loop {#def-loop}
A **loop** is a part of a flowchart that can be followed more than once. An arrow goes **back** to an earlier box, and a **decision** in the loop says whether to go round again or to carry on.
:::

Here is the toast algorithm untangled. The loop is the arrow from "Toast for 1 more minute" back up to the question.

```text
Start
Put the bread in the toaster and push the lever down
Wait until it pops up
Is it brown enough?  — No → Toast for 1 more minute → back to "Is it brown enough?"
                     — Yes ↓
Spread butter or jam
Stop
```

Every loop needs a way **out**. Here the way out is the Yes arrow: as soon as the toast is brown enough, we leave the loop. Without a way out, the algorithm would go round for ever.

::: example A countdown {#ex-countdown}
Follow this flowchart. What does it output?

::: widget flowchart
nodes: s,start,Start; a,process,n = 5; b,io,Output n; c,process,n = n - 1; d,decision,n > 0?; f,io,Output "Blast off!"; e,stop,Stop
edges: s>a>b>c>d; d>f,No; d>b,Yes; f>e
run: true
caption: Press Step again and again, or Run. The arrow from the diamond back up to "Output n" is the loop. Watch n in the Variables panel go down by one each time round.
:::

::: solution
We keep track of `n` in a table, one row each time round the loop.

| time round | output | n after "n = n − 1" | n > 0? |
|---|---|---|---|
| 1 | 5 | 4 | yes, go round again |
| 2 | 4 | 3 | yes |
| 3 | 3 | 2 | yes |
| 4 | 2 | 1 | yes |
| 5 | 1 | 0 | **no**, leave the loop |

Then "Blast off!" is shown. The whole output is:

```text
5
4
3
2
1
Blast off!
```

The loop goes round 5 times. The decision `n > 0?` is the way out: when `n` reaches 0, the answer is No.
:::
:::

::: warning A loop that never ends
Tom copies the countdown but types `n = n + 1` instead of `n = n - 1`. Now `n` goes 5, 6, 7, 8, … It never reaches 0, so the answer to `n > 0?` is **always** yes, and the flowchart goes round for ever. Try it below: the figure gives up after 40 boxes and asks whether the loop ever ends.

::: widget flowchart
nodes: s,start,Start; a,process,n = 5; b,io,Output n; c,process,n = n + 1; d,decision,n > 0?; f,io,Output "Blast off!"; e,stop,Stop
edges: s>a>b>c>d; d>f,No; d>b,Yes; f>e
run: true
maxsteps: 40
caption: Tom's broken countdown. Press Run and watch n grow. The "Blast off!" box is never reached.
:::

Whenever you draw a loop, check that something **inside the loop changes**, and that the change makes the way out come closer.
:::

## Loops in Scratch {#sec-scratch}

Scratch's `repeat until` block is a loop with a decision built in. Before each time round, it asks its question. If the answer is no, it runs the blocks inside and asks again. As soon as the answer is yes, it leaves the loop.

::: example A Scratch loop as a flowchart {#ex-scratch-loop}
How many times does the cat say "Hello!"? Draw the script as a flowchart.

```text
when green flag clicked
set count to 0
repeat until <(count) = 3>
  say Hello! for 1 seconds
  change count by 1
say Done! for 1 seconds
```

::: solution
The variable `count` starts at 0. Each time round, the cat says "Hello!" and `count` goes up by 1.

| before the question, count is | count = 3? | what happens |
|---|---|---|
| 0 | no | "Hello!", count becomes 1 |
| 1 | no | "Hello!", count becomes 2 |
| 2 | no | "Hello!", count becomes 3 |
| 3 | **yes** | leave the loop, "Done!" |

The cat says "Hello!" **3** times, then "Done!".

As a flowchart, the question comes **first**, at the top of the loop:

::: widget flowchart
nodes: s,start,Start; a,process,count = 0; d,decision,count = 3?; b,io,Output "Hello!"; c,process,count = count + 1; f,io,Output "Done!"; e,stop,Stop
edges: s>a>d; d>b,No; d>f,Yes; b>c; c>d; f>e
run: true
caption: The Scratch script as a flowchart. The No arrow leads into the loop; the Yes arrow is the way out. Run it and count the Hellos.
:::
:::
:::

## Drawing your own flowchart {#sec-drawing}

To turn an idea into a flowchart, work in this order.

::: algorithm Drawing a flowchart {#alg-draw}
1. Write the steps in order, one short instruction each.
2. Find the **questions**. Each one becomes a diamond with a Yes arrow and a No arrow.
3. Find the parts that **repeat**. Draw an arrow back up to where the repeat begins, and make sure a decision gives a way out.
4. Add **Start** at the top and **Stop** at the end.
5. **Test** it: follow every arrow with your finger, using a few different inputs, including values right on the line.
:::

::: example Guess my number {#ex-guess}
Draw a flowchart for this game. The computer has a secret number, 7. The player types a guess. If it is right, the computer says "You got it!" and the game ends. If not, it says "Try again" and the player guesses again. What does it output if the player guesses 4, then 9, then 7?

::: solution
Step 1, the steps: get a guess; compare it with the secret; give a message. Step 2, the question: "Is the guess equal to the secret?" Step 3, the repeat: after "Try again" we go back to getting a guess. Step 4: add Start and Stop.

::: widget flowchart
nodes: s,start,Start; a,io,Input guess; d,decision,guess = secret?; w,io,Output "You got it!"; t,io,Output "Try again"; e,stop,Stop
edges: s>a>d; d>w,Yes; d>t,No; w>e; t>a
vars: secret = 7
inputs: 4; 9; 7
caption: Step through the game. The secret is 7 and the player's guesses are 4, 9 and 7. The arrow from "Try again" back up to "Input guess" is the loop; the Yes arrow is the way out.
:::

Step 5, the test with 4, 9, 7:

| guess | guess = 7? | output |
|---|---|---|
| 4 | no | Try again |
| 9 | no | Try again |
| 7 | **yes** | You got it! |

Output:

```text
Try again
Try again
You got it!
```

Each new guess gives the player a new chance to take the way out. A kinder game would also say whether the guess was too low or too high: you can add that in [[#ex-hints]].
:::
:::

::: quiz
In the "Guess my number" flowchart, the player guesses 2, then 10, then 3, then 7. How many times does the computer say "Try again"?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
::: solution
2, 10 and 3 are all wrong, so "Try again" appears **3** times. The fourth guess, 7, is right, so the computer says "You got it!" instead and the game ends.
:::
:::

::: history
People drew flowcharts long before computers. In **1921** the American engineers **Frank and Lillian Gilbreth** showed "process charts" that drew the steps of factory work as symbols joined by lines, so that wasted steps could be spotted and removed.

In **1947**, **Herman Goldstine** and **John von Neumann** used "flow diagrams" to plan programs for one of the first electronic computers. Writing programs was slow and mistakes were costly, so they drew the steps, decisions and loops first and checked them on paper. Flowcharts soon became the standard way to plan a program, and the shapes you learnt here were agreed as an international standard in the following decades.
:::

## Try it yourself

**A flowchart for your morning.** Draw a flowchart for getting ready for school. Include at least one decision ("Is it raining?", "Is it PE day?") and at least one loop ("Are my teeth clean yet?"). Then give it to someone at home and ask them to follow it **exactly**, saying each box out loud. Did you forget anything?

**Floor flowchart.** Use chalk outside, or sheets of paper on the floor, to make a giant flowchart with the right shapes. Walk along the arrows. At each diamond, someone asks you the question, and you step onto the Yes or the No arrow.

## Where this leads

Flowcharts are a way of thinking that you will use again and again. In [[logic-and-decisions/decision-trees]] we use diamonds only, asking question after question to sort things. In secondary school, [[algorithms-1/pseudocode-and-flowcharts]] uses flowcharts alongside pseudocode to plan programs and turn them into Python, and [[ai-basics/what-is-ai]] shows the rules of a game character as a flowchart. Loops in programs come back in [[scratch-programming/loops]] and [[python-1/while-loops]].

::: summary
- A **flowchart** is a picture of an algorithm: boxes joined by arrows, from Start to Stop.
- The shapes: rounded boxes for **start/stop**, rectangles for **steps**, slanted boxes for **input/output**, diamonds for **decisions**.
- A decision has two arrows out, labelled **Yes** and **No**. After a decision, the paths often join up again.
- A **loop** is an arrow back up to an earlier box. A decision inside the loop gives the **way out**.
- Something inside a loop must change so that the way out gets closer; otherwise the loop never ends.
- Draw a flowchart in order: steps, questions, repeats, Start and Stop, then test it with several inputs.
:::

## Exercises

::: exercise Name the shape {level=1}
Which shape would you use for each box?

1. Start
2. Is the bath full?
3. Input your name
4. Turn on the tap
5. Output "Goodbye"

::: solution
1. Rounded box (start/stop).
2. Diamond (decision): it is a yes-or-no question.
3. Slanted box (input/output).
4. Rectangle (step).
5. Slanted box (input/output).
:::
:::

::: exercise Ticket prices {level=1}
Use the cinema flowchart from [[#ex-ticket]]. What is the price for someone aged 40? Aged 6?

::: solution
40 < 16 is false, so we follow the No arrow: **£8**. 6 < 16 is true, so we follow the Yes arrow: **£5**.
:::
:::

::: exercise Put it in order {level=1}
These boxes for "Feeding the cat" are muddled. Put them in order from Start to Stop: *Put the bowl down*; *Stop*; *Open a tin of cat food*; *Start*; *Spoon the food into the bowl*.

::: solution
Start → Open a tin of cat food → Spoon the food into the bowl → Put the bowl down → Stop.

(Opening the tin must come before spooning out the food, and the food goes into the bowl before the bowl goes down.)
:::
:::

::: exercise Count the hellos {level=2 check="5"}
How many times does the cat say "Hello!"? (Enter the number.)

```text
when green flag clicked
set count to 0
repeat until <(count) > 9>
  say Hello! for 1 seconds
  change count by 2
```

::: solution
`count` goes 0, 2, 4, 6, 8, and each time the question "count > 9?" is answered no, so the cat says "Hello!". After the fifth Hello, `count` becomes 10, and 10 > 9 is yes, so the loop ends. The cat says "Hello!" **5** times.
:::
:::

::: exercise Double it {level=2 check="5"}
Here is an algorithm: *Input a number. While the number is not more than 100, double it. Then output the number.* If the input is 5, how many times is the number doubled, and what is the output? (Enter the number of doublings.)

::: solution
5 → 10 → 20 → 40 → 80 → 160. Each arrow is one doubling, so there are **5** doublings. After the fourth one the number is 80, which is not more than 100, so we double once more. 160 is more than 100, so we leave the loop and output **160**.
:::
:::

::: exercise Find the bug {level=2}
Aisha drew a flowchart for brushing her teeth. Something is wrong with it. Find the problem and fix it.

```text
Start
Put toothpaste on the brush
Brush for 10 seconds
Are my teeth clean?  — No → back to "Brush for 10 seconds"
Stop
```

::: solution
The decision "Are my teeth clean?" has only **one** arrow, the No arrow. If the answer is yes, there is nowhere to go! A decision must have two arrows. The fix is to add a **Yes** arrow from the diamond to Stop (or to a step such as "Rinse your mouth" and then Stop).
:::
:::

::: exercise A password loop {level=3}
Draw a flowchart (in words or on paper) for a program that keeps asking for a password until the person types `banana`, and then outputs "Welcome!". Then say what it outputs if the person types `apple`, then `Banana`, then `banana`, assuming the computer treats capital and small letters as different.

::: solution
One good flowchart:

```text
Start
Input password
Is password = "banana"?  — No → Output "Try again" → back to "Input password"
                         — Yes ↓
Output "Welcome!"
Stop
```

With the inputs `apple`, `Banana`, `banana`:

| input | = "banana"? | output |
|---|---|---|
| apple | no | Try again |
| Banana | no (capital B) | Try again |
| banana | yes | Welcome! |

So it outputs "Try again", "Try again", "Welcome!". (If your flowchart has no "Try again" box, it only outputs "Welcome!". That is fine too, but the person gets no hint that they were wrong.)
:::
:::

::: exercise Adding up {level=3 check="15"}
Follow this flowchart and fill in a table with `total` and `n` each time round the loop. What does it output? (Enter the number.)

```text
Start
total = 0
n = 1
Is n ≤ 5?  — No → Output total → Stop
           — Yes ↓
total = total + n
n = n + 1
back to "Is n ≤ 5?"
```

::: solution
| n at the question | n ≤ 5? | total after adding |
|---|---|---|
| 1 | yes | 0 + 1 = 1 |
| 2 | yes | 1 + 2 = 3 |
| 3 | yes | 3 + 3 = 6 |
| 4 | yes | 6 + 4 = 10 |
| 5 | yes | 10 + 5 = 15 |
| 6 | **no** | (leave the loop) |

It outputs **15**, which is 1 + 2 + 3 + 4 + 5. The sign ≤ means "less than or equal to", so 5 itself is added.
:::
:::

::: exercise Too low, too high {#ex-hints level=3}
Make the game in [[#ex-guess]] kinder. When a guess is wrong, the computer should say "Too low" if the guess is less than the secret and "Too high" if it is more, and then the player guesses again. Draw the new flowchart. Then say what it outputs if the secret is 7 and the player guesses 4, 9, 6 and 7.

::: solution
We keep the first question, and in its No branch we add a **second** decision:

```text
Start
Input guess   ← (both loop arrows come back here)
Is guess = secret?  — Yes → Output "You got it!" → Stop
                    — No ↓
Is guess < secret?  — Yes → Output "Too low"  → back to "Input guess"
                    — No  → Output "Too high" → back to "Input guess"
```

We do not need a third question "Is guess > secret?": by the time we reach the No arrow of the second diamond, we know the guess is not equal and not less, so it must be more.

| guess | = 7? | < 7? | output |
|---|---|---|---|
| 4 | no | yes | Too low |
| 9 | no | no | Too high |
| 6 | no | yes | Too low |
| 7 | **yes** | (not asked) | You got it! |

Output: Too low, Too high, Too low, You got it!
:::
:::
