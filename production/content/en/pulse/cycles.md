One lane contains twelve steps and the other sixteen. You start them together. At the next bar line the longer lane returns to its first cell while the shorter one is already four steps into a new turn. A familiar detail now meets a different neighbour. To arrange that change deliberately, work out when both lanes will reach their beginnings together again.

## Count elapsed steps from zero

:::definition Independent cycle length {#def-cycle}
The **cycle length** of a lane is the number of steps between two consecutive visits to its starting cell. Independent lanes share a step duration here. They continue through the bar line until their own loop boundaries send them back to the start.
:::

:::definition Local step position {#def-remainder}
After $k$ elapsed steps, the **local position** in a lane of length $a$ is the remainder when $k$ is divided by $a$, written $k\bmod a$. Zero means the starting cell. The last cell has position $a-1$. Add one if your hardware numbers the first button one.
:::

:::example The second bar
Each step is a sixteenth note in 4/4. At the start of bar two, where are the cursors in lengths twelve and sixteen?
:::solution
Sixteen steps have elapsed. Twelve fit once with four remaining, so A shows 4. Sixteen fit once exactly, so B shows 0. On a one-based editor these would be cells five and one.
:::
:::

:::theorem First joint restart {#the-repeat}
Two lanes of lengths $a$ and $b$ starting at zero repeat their joint starting state after $L=ab/\gcd(a,b)$ steps. This is their least common multiple.
:::

:::proof
A joint return must contain whole turns of each lane. Write $a=gu$ and $b=gv$, with $g$ their greatest common divisor. The remaining factors $u$ and $v$ have no common factor above one. A shared length must contain $g$ and both remaining factors. The smallest is $guv=ab/g$.
:::

:::widget cycles
title: Let two patterns turn at different lengths
a: 12
b: 16
cursor: 16
caption: Leave A at 12 and B at 16. Compare at 16 elapsed steps. Move to 32 and then 48. Read the centre numbers and the next joint start. At a shared start the readout points to the following return.
:::

:::example Fit the return to a section
How many 4/4 bars pass before twelve and sixteen restart together? At 120 BPM, how long is that?
:::solution
Their greatest common divisor is four. The joint cycle is $12\times16/4=48$ steps. Sixteen steps per bar give three complete bars. Each bar lasts two seconds, so the joint return comes at six seconds, the start of bar four.
:::
:::

## Plan a section boundary

:::example A long relationship
Replace the twelve-step lane with fifteen steps and keep the sixteen-step lane. Can both return within eight bars?
:::solution
Fifteen and sixteen have no common factor above one. The joint cycle lasts 240 steps or fifteen bars. An eight-bar boundary comes after 128 steps. Lane A then shows 8 and B shows 0.
:::
:::

:::example A restart away from the downbeat
Lanes of six and nine steps restart after eighteen steps. How long until both also meet a 4/4 bar line on a sixteenth grid?
:::solution
Include the bar as a third cycle of sixteen. The least common multiple of eighteen and sixteen is 144 steps, or nine bars. The earlier eighteen-step return falls two steps inside bar two.
:::
:::

Before shortening a cycle to fit an existing section, audition or inspect one full return in a temporary copy. A relationship that changes at every bar line may be precisely what gives the section direction. If a hard cut is preferable, mark that interruption so a later editor can reproduce it.

:::intuition Record the cursor states
Create two muted lanes or draw two rows on paper. Set independent loop braces to twelve and sixteen cells of identical duration. Place an identifying marker at the head of each lane. Run the arrangement for three bars with the global loop disabled. Record both local positions at each downbeat. Then enable a two-bar global loop. Check whether the software restarts both lanes or lets their phases continue. Write the observed behaviour next to your section plan.
:::

:::quiz
After 48 steps with lengths twelve and sixteen, what is the following joint start?
- [ ] 64
- [x] 96
- [ ] 192
:::solution
The current cursor is already at a joint beginning. Add one full 48-step cycle.
:::
:::

:::warning State repeat and audible repeat
Identical events distributed evenly inside a lane can make the sound repeat sooner than the cursor state. Random triggers can make two identical cursor states sound different. The figure tracks positions and assumes no forced resets or changes of step duration.
:::

:::history Pattern playback and arrangement
The [Live session workflow](https://www.ableton.com/en/manual/session-view/) separates launching clips from placing them on a fixed timeline. A launch can establish a new origin for a loop, which changes the state calculation.
:::

## Where this leads

Use the joint return as one possible boundary in [[structure/sections]].

:::summary
- Equal step duration permits a shared elapsed count.
- Remainders locate the two cursors.
- The least common multiple predicts a shared return.
- Include the bar length if the return must meet a downbeat.
:::

## Exercises

:::exercise Local cursor {level=1 check="3"}
Find the zero-based position after fifteen steps in a twelve-step lane.
:::solution
One turn leaves three steps.
:::
:::

:::exercise Full turns {level=1 check="0"}
Where is an eight-step lane after 24 steps, counting from zero?
:::solution
Three complete turns return to zero.
:::
:::

:::exercise Nested lengths {level=1 check="16"}
What is the joint cycle in steps for eight and sixteen?
:::solution
Sixteen accommodates two turns of eight and one of sixteen.
:::
:::

:::exercise Different primes {level=2 check="35"}
Find the joint period of five and seven in steps.
:::solution
The lengths are coprime, so multiply for 35.
:::
:::

:::exercise Shared factor {level=2 check="24"}
Find the joint period of eight and twelve in steps.
:::solution
Divide their product 96 by the common divisor four for 24.
:::
:::

:::exercise Next start {level=2 check="48"}
The joint cycle is 24 steps. What is the next joint start after 31 elapsed steps?
:::solution
The first multiple greater than 31 is 48.
:::
:::

:::exercise An eight-bar plan {level=3}
Choose between A lengths ten and twelve against sixteen. Which aligns exactly after eight bars on a sixteenth grid?
:::hint
Check divisibility of the total elapsed steps.
:::
:::solution
Neither ten nor twelve divides 128. A length of eight would work, or deliberately retrigger both lanes at the boundary and document the interruption.
:::
:::

:::exercise An offset launch {level=3}
A twelve-step lane starts at global step zero. A sixteen-step lane starts at step four. At which first global step will both be back at their own starting cells together?
:::hint
Write out a few return times for each lane separately.
:::
:::solution
A returns at 12, 24 and 36. B returns at 20 and 36. Their first shared return is step 36. The interval between later shared returns remains 48 steps.
:::
:::
