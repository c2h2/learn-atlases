Look around the room you are in. Can you see a computer? Perhaps there is a laptop on a table, a tablet on the sofa or a phone in a grown-up's pocket. Those are easy to spot.

Now look again. Is the television a computer? What about the clock on the oven, the washing machine, a talking toy or a pencil? Some of these are computers and some are not. By the end of this lesson you will know how to tell, and you will know the three jobs that every computer does.

## What is a computer? {#sec-what}

::: definition Computer {#def-computer}
A **computer** is a machine that takes in information, follows instructions to work on it, and gives out a result.
:::

Let us take that slowly, one part at a time.

- **Information** means facts, words, numbers, pictures and sounds. The number 7 is information. So is your name, a photo of your cat, or a song.
- **Instructions** tell the computer what to do with the information, step by step. You met lists of steps in [[first-algorithms/algorithms-everywhere]]. A computer follows its steps exactly, one at a time.
- The **result** is what comes out at the end: an answer on a screen, a sound, a printed page, a light that comes on.

Here is a computer you may have used: a **calculator**. You press 2, then +, then 3, then =. The calculator takes in the numbers and the +. It follows its instructions for adding. Then it shows 5 on its little screen.

::: definition Program {#def-program}
A **program** is a list of instructions that a computer follows.
:::

People write programs. A computer cannot decide by itself what to do: everything it does, it does because a program told it to. A tablet has a program for drawing, a program for playing videos, a program for games, and many more. The same machine can do lots of different jobs, because it can follow lots of different programs.

## The three jobs of a computer {#sec-jobs}

Every computer, big or small, does the same three jobs, again and again.

::: theorem The three jobs {#thm-jobs}
Every computer:

1. **takes in** information (this is called **input**);
2. **works on** the information by following its program (this is called **processing**);
3. **gives out** a result (this is called **output**).
:::

::: proof
A computer with no input would have nothing to work on: it would do the same thing every time, whatever you did. A computer that did not process would just give back what you put in, like a mirror. And a computer with no output would be no use at all: it might work out the answer, but nobody would ever find out what it was. So all three jobs are needed.
:::

Say the three words with your grown-up, and do the actions: **input** (pull your hands towards your tummy), **processing** (roll your hands round and round), **output** (push your hands out in front of you).

This picture shows the three jobs as a flowchart. A box with slanted sides is for input or output. A box with straight sides is for processing.

::: widget flowchart
nodes: s,start,Start; a,io,Type in a number | Input number; b,process,Double it | answer = number * 2; c,io,Show the answer | Output answer; e,stop,Stop
inputs: 4
caption: A doubling machine. Its input is 4. Press Step and watch the box that lights up: first the number goes in, then the machine doubles it, then the answer comes out. What answer do you think it will show before you press the last step?
:::

::: example The doubling machine {#ex-double}
The doubling machine in the picture is given the number 4. What does it do in each of its three jobs?

::: solution
1. **Input:** the number 4 goes in.
2. **Processing:** the program says "double it", so the machine works out 4 and 4 more, which is 8.
3. **Output:** it shows 8.

If you give it a different number, you get a different answer. Give it 3 and it shows 6. The program stays the same; only the input changes.
:::
:::

::: example The calculator's three jobs {#ex-calculator}
You use a calculator to work out 2 + 3. What is the input, the processing and the output?

::: solution
- **Input:** you press the keys 2, +, 3 and =.
- **Processing:** the calculator follows its program for adding: 2 add 3 is 5.
- **Output:** the number 5 appears on the screen.
:::
:::

::: widget flowchart
nodes: s,start,Start; a,io,Type in two numbers | Input a, b; b,process,Add them up | answer = a + b; c,io,Show the answer | Output answer; e,stop,Stop
inputs: 2; 3
caption: An adding machine, like a calculator. Its inputs are 2 and 3. Step through it and say each job out loud as its box lights up: input, processing, output. Count on your fingers to check the answer.
:::

::: example Be the computer {#ex-be}
Play this game with a grown-up. You are the computer. Your program is: "Add one."

::: solution
The grown-up says a number, for example 6. That is your **input**. You follow your program in your head: 6 add one more is 7. That is your **processing**. You say "Seven!" out loud. That is your **output**.

Now swap: the grown-up is the computer, and you choose the program. Try "double it", "take away one" or "say the number backwards". A computer must follow its program every time, even when the answer is silly!
:::
:::

## Computer or not? {#sec-sort}

Now we can sort things into computers and not computers. We ask: does it take in information, follow a program, and give out a result?

::: example Sorting things {#ex-sort}
Which of these are computers? A tablet, a pencil, a games console, a book, a phone, a spoon.

::: solution
- **Computers:** the tablet, the games console and the phone. Each one takes in information (taps, button presses, your voice), follows programs, and gives out results (pictures, sounds).
- **Not computers:** the pencil, the book and the spoon. A pencil makes marks, but *you* do all the deciding. A book holds information, but it does not take anything in or work anything out: it says the same words every time you open it. A spoon is a useful tool, but it follows no program.
:::
:::

::: warning Batteries and plugs do not make a computer
Some machines use electricity but are not computers. A simple torch has a battery and a switch: the switch just lets the electricity through to the bulb. It follows no program and works nothing out. So "it has a plug" or "it has a battery" is not enough. Ask the three questions instead: input? program? output?
:::

Some computers are hard to spot, because they have no screen and no keyboard. A washing machine, a microwave and many toys have small computers inside them. We go hunting for them in [[computers-around-us/hidden-computers]].

::: quiz
Which one of these is a computer?
- [ ] a wooden toy train
- [x] a calculator
- [ ] a pencil sharpener
::: solution
The calculator takes in numbers (input), follows its program to work out the answer (processing) and shows the answer (output). The train and the sharpener follow no program.
:::
:::

## Computers follow instructions exactly {#sec-exactly}

A computer is very fast and never gets bored, but it is not clever like you. It cannot guess what you meant. It does exactly what its program says, even when that is not what anybody wanted.

::: example The wrong button {#ex-wrong}
Amira wants to work out 2 + 3 on a calculator. She presses 2, then her finger slips and she presses × instead of +, then 3, then =. What does the calculator show?

::: solution
The calculator shows **6**, because 2 times 3 is 6. It does not know that Amira meant to press +. It followed its instructions for the keys she really pressed. If an answer looks wrong, check your input first!
:::
:::

::: intuition For the grown-up
"Input, process, output" is the simplest model of a computer and it lasts all the way to university: a phone, a laptop and a supercomputer all take in data, transform it with a stored program and produce results. Two points are worth repeating at home. First, a computer is defined by *what it does*, not by how it looks: a screen and keyboard are not required. Second, computers have no intentions of their own; when a device "does something odd", it is following a program written by people, often with an input it did not expect. You can make a game of it: "What's the input? What's the output?" works for almost any gadget.
:::

::: history
Long ago, the word **computer** did not mean a machine at all. It meant a **person** whose job was to do sums, often for hours each day, to make tables of numbers for sailors and scientists.

The first electronic computers were built about 80 years ago. One of them, called **ENIAC**, was finished in 1945 in the United States. It filled a whole large room and was set up for each new job by plugging in cables and turning switches. A phone in your pocket today can work much, much faster than ENIAC could.
:::

## Try it yourself

**Computer hunt.** Walk round your home with a grown-up. Make two piles of drawings, or two lists: "computers" and "not computers". For each one, ask the three questions: Does it take in information? Does it follow a program? Does it give out a result?

**Machine game.** Take turns being a machine with a secret program, such as "add 2". The other person gives you numbers and listens to your answers, and tries to guess your program.

## Where this leads

In [[computers-around-us/input-and-output]] we look closely at the first and last jobs: all the ways information can get into a computer and come out again. Later, in [[computer-hardware]], older students open up a computer and find the parts that do each job.

::: summary
- A **computer** is a machine that takes in information, follows instructions to work on it, and gives out a result.
- A **program** is a list of instructions that a computer follows. People write programs.
- Every computer does three jobs: **input**, **processing** and **output**.
- To tell whether something is a computer, ask: input? program? output?
- Having a battery or a plug does not make something a computer.
- A computer does exactly what its program says with the input it is given, even if that is not what you meant.
:::

## Exercises

::: exercise Computer or not? {level=1}
Which of these are computers? A laptop, a crayon, a phone, a teddy bear with no batteries, a games console.

::: solution
The **laptop**, the **phone** and the **games console** are computers: they take in information, follow programs and give out results. The crayon and the teddy bear are not.
:::
:::

::: exercise The three jobs {level=1}
Say the three jobs of a computer, in order, and do the actions.

::: solution
**Input** (taking in), **processing** (working on it), **output** (giving out). The actions from the lesson are: pull your hands in, roll them round, push them out. Any actions your child invents are fine, as long as the order is right.
:::
:::

::: exercise Double 5 {level=1 check="10"}
The doubling machine of [[#ex-double]] is given the number 5. What is its output? (Enter the number.)

::: solution
**10**, because 5 and 5 more is 10.
:::
:::

::: exercise The add-one machine {level=2 check="8"}
A machine has the program "add one". Its input is 7. What is its output? (Enter the number.)

::: solution
**8**. The input is 7, the processing is "add one", and the output is 8.
:::
:::

::: exercise Why not a book? {level=2}
A book is full of information. Why is it not a computer?

::: solution
A book does not take anything in and it does not follow a program to work anything out. It says the same words every time, whatever you do. A computer takes in input and its output changes when the input changes.
:::
:::

::: exercise Find the mistake {level=2}
Leo wanted to work out 4 + 4 on a calculator, but the screen showed 0. Which key do you think he pressed by mistake?

::: solution
He pressed **−** (take away) instead of +, because 4 − 4 is 0. The calculator followed its program for the keys he really pressed. For the grown-up: 4 × 4 = 16 and 4 ÷ 4 = 1, so take away is the only one of the four keys that gives 0.
:::
:::

::: exercise Guess the program {level=3 check="8"}
A machine has a secret program. When the input is 3, the output is 5. When the input is 10, the output is 12. What is the output when the input is 6? (Enter the number.)

::: solution
Each time the output is 2 more than the input, so the program is "add 2". With input 6 the output is **8**. For the grown-up: if your child finds this hard, line the numbers up with counters and count on.
:::
:::

::: exercise Two steps {level=3 check="9"}
A machine's program has two steps: "double the number, then add one". The input is 4. What is the output? (Enter the number.)

::: solution
First double 4 to get 8. Then add one to get **9**. The order matters: adding one first and then doubling would give 10, a different answer.
:::
:::
