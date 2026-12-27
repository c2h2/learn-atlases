Read this line at an ordinary speaking pace. “The cart crosses the last stretch of pier, lifts its lamp and finds the tower.” Now tap a pencil across the table six times for the wheels, lift a hand for the lamp and let your gaze settle on a target. The time you spent saying the line is a poor guide to the time the action needs.

## Convert verbs into marks {#section-1}

::: definition Action line {#script-1}
An **action line** describes behaviour or a change that can reach the audience through the picture or sound. In a silent test, use a verb with a visible beginning and an observable result. “Recognises the danger” asks an animator to invent the action. “The wheels lock. The lamp turns back to the empty socket” gives the animator something to time.
:::

::: example Rewrite a decision {#ex-script-1}
The draft reads “It reluctantly agrees to help.” Supply a line with two playable changes.
::: solution
“The latch lifts a finger’s width, then drops. On the second lift it swings clear.” The first change opens the possibility of refusal. The second commits the mechanism. A performer can try both actions against a count.
:::
:::

Mark the first frame of movement and the first frame at rest on a rehearsal recording. Measure several attempts at a pace that feels credible for the object. Decide whether the settling time belongs inside the move or in its own hold and write that convention beside the timings. Another reader should be able to reconstruct each interval without watching you perform.

::: definition Overlap {#script-2}
An **overlap** is the duration assigned to both actions. The cart can begin looking up while its wheels still turn. The eye direction and wheel speed then communicate different things during the same frames.
:::

## Lay out two lanes {#section-2}

::: theorem Two actions with a shared tail {#script-3}
The move starts at frame zero and lasts $M$ frames. The look lasts $L$ frames and starts $O$ frames before the move ends, with $0\le O\le\min(M,L)$. The look starts at $M-O$ and the sequence ends at $M+L-O$.
:::

::: proof
The move alone takes $M-O$ frames. Both actions share the next $O$ frames. The last $L-O$ frames contain only the look. Adding these disjoint parts counts each displayed frame once. The bound on overlap ensures neither of the unshared parts has negative length.
:::

::: example Lift before the stop {#ex-script-2}
The move lasts 48 frames. The lamp takes 24 frames to turn and starts six frames before the stop. Write the action ranges and the elapsed time.
::: solution
The wheels move on $[0,48)$ and the lamp turns on $[42,66)$. Both move on frames 42 through 47. At 24 fps the last boundary lies at $66/24=2.75$ seconds. Mark frame 66 as the start of the next action.
:::
:::

::: widget script
move: 48
look: 24
overlap: 6
caption: Play the two lanes at 24 fps. Save the six-frame overlap. Set overlap to zero, then eight, keeping both action lengths fixed. Watch for the cursor crossing the left edge of the lower lane. Which change makes the look seem to motivate the stop?
:::

::: example Fit a hard boundary {#ex-script-3}
A cut must occur at frame 64. Can the same actions finish by then without speeding either up?
::: solution
They need 72 frames if played sequentially. An overlap of at least eight frames is required. With exactly eight, the look starts at 40 and ends at 64. A larger overlap would leave room for a hold, although this particular lab caps overlap at eight.
:::
:::

## Check that the actions can coexist {#section-3}

::: warning
A single rigid lever cannot be fully locked and fully released during the same interval. Draw or rehearse the shared frames. A spreadsheet will happily schedule two actions that require opposite states of one prop.
:::

::: example A hidden gap {#ex-script-4}
A mount must sit still for four frames before its catch can open. Travel lasts 48 frames and opening takes 12. How should the line be marked?
::: solution
Write the stop on $[48,52)$ as a third action. Opening occupies $[52,64)$. The two moving parts have zero overlap and the pause is a positive duration. The two-lane formula alone would have undercounted the shot.
:::
:::

::: application Read for an animator
Prepare a clean action line and a second copy containing the measured frame ranges. Give the clean copy to a partner. Compare where they start the look. If the order differs, add a precise timing word such as “while” and repeat before adding another sentence.
:::

::: history A test of unity
In section VIII of [Poetics, part I](https://classics.mit.edu/Aristotle/poetics.1.1.html), Aristotle considers what would change if a part of an action were removed. Apply that test to the second lift of the clasp. Removing it changes the outcome. Removing a spare adjective may change nothing visible.
:::

::: quiz
Two gestures each last 20 frames and share 5. How long is the uninterrupted action?

- [ ] 25 frames
- [x] 35 frames
- [ ] 40 frames
::: solution
The sum counts five displayed frames twice, so remove one copy.
:::
:::

::: summary
- Give verbs observable start and end marks.
- Count shared frames once.
- Make an intentional hold an explicit interval.
- Rehearse the physical compatibility of simultaneous actions.
:::

## Exercises {#exercises}

::: exercise {#try-script-1 level=1 check="42"}
A 48-frame move overlaps the next action by six frames. At which frame does the next action start?
::: solution
Count back six from 48 to get 42.
:::
:::

::: exercise {#try-script-2 level=1 check="66"}
Combine a 48-frame move with a 24-frame look and six shared frames. Find the total frames.
::: solution
The union lasts $48+24-6=66$ frames.
:::
:::

::: exercise {#try-script-3 level=1 check="11/4"}
Convert 66 frames at 24 fps to seconds.
::: solution
Divide 66 by 24, giving 2.75 seconds.
:::
:::

::: exercise {#try-script-4 level=2 check="8"}
Two independent actions last 40 and 16 frames. They occupy exactly 48 consecutive frames together. Find the overlap in frames.
::: solution
Rearrange the union formula to get $40+16-48=8$.
:::
:::

::: exercise {#try-script-5 level=2}
Write a cue that makes a glance follow a complete stop.
::: solution
“Both wheels come to rest. The lamp turns toward the tower.” Leave a visible interval of still wheels if the order matters.
:::
:::

::: exercise {#try-script-6 level=2}
Why is a 14-frame overlap impossible if the second action lasts 10 frames?
::: solution
The intersection cannot contain more frames than the shorter action. A 14-frame claim would assign four frames it does not have.
:::
:::

::: exercise {#try-script-7 level=3}
Three intervals are $[0,30)$, $[20,40)$ and $[25,45)$. Find the union without counting frame 25 three times.
::: hint
Draw the boundaries in order.
:::
::: solution
Together they cover every frame from 0 through 44. The total is 45. Adding their lengths and subtracting all three pairwise intersections requires adding back the five-frame triple intersection.
:::
:::

::: exercise {#try-script-8 level=3}
A rehearsal finishes on time but readers think the cart is startled. How would you test an intentional look?
::: solution
Move the start of the look earlier without changing its own duration. Use the saved frames as a hold at the end. Test the perceived cause while keeping the next cut fixed.
:::
:::
