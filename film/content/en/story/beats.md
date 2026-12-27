On the first pass, mark the instant you realise the tower is dark. On the second, mark the instant you realise that the little lamp might fit it. Those are two different discoveries. A director could stage them in one composition, or spend two cuts separating them. A shot list counts views. To decide where time will help, count the changes in what a viewer can understand.

## Make a beat sheet {#section-1}

::: definition Story beat {#beats-1}
A **beat** here is a change in intention, information or circumstance that alters how the next action reads. Give it an active description and specify what a viewer knows before and after. This meaning of beat is independent of musical tempo.
:::

Draw four boxes headed setup, discovery, choice and consequence. In the first put a working light on a journey. In the second connect the unlit tower to a ferry in motion. In the third ask the cart to interrupt its own journey. In the fourth make the changed light useful. Underline the new fact in each box. A box with nothing underlined is a candidate for compression.

::: example A cut without a new beat {#ex-beats-1}
The wide shot of the cart cuts to its working clasp. Has the cart changed its mind?
::: solution
No new decision is visible. Both shots can belong to the setup. The second gives the audience extra evidence about how the object works. Mark a separate discovery only if that detail changes a prediction you want to test.
:::
:::

::: definition Boundary {#beats-2}
A **boundary** marks the first frame assigned to the new beat. A range $[a,b)$ contains frame $a$ and stops before frame $b$. Write a final boundary even though no image is displayed there. It makes the last duration as easy to compute as any other.
:::

::: example Two maps of one film {#ex-beats-2}
Use the six approved shot lengths of 4, 3, 4, 4, 4 and 5 seconds. Group A and B as setup, C as discovery, D as choice and E and F as consequence. Find the boundaries.
::: solution
The beat durations are 7, 4, 4 and 9 seconds. Cumulative boundaries are 0, 7, 11, 15 and 24 seconds. At 24 fps they are 0, 168, 264, 360 and 576. This is one defensible interpretation. An editor could place the choice inside D and carry it into the launch in E.
:::
:::

## Price a longer pause {#section-2}

::: theorem Remainder under a fixed running time {#beats-3}
For four consecutive beats with no gaps and no overlaps, let $T$ be the total time and let $s,d,c$ denote the first three durations. The fourth duration is $r=T-s-d-c$. Each additional frame assigned to the first three together removes one frame from the fourth.
:::

::: proof
Put a mark at each boundary on a strip. Each frame between the first and last marks belongs to exactly one interval. Counting by interval gives $s+d+c+r$ in the chosen unit. Counting the entire strip gives $T$. Equate the two and isolate $r$. If two beats happen simultaneously, counting the intervals independently counts the shared section twice.
:::

::: widget beats
intro: 4
reveal: 6
choice: 5
caption: The first plan allocates 4, 6 and 5 seconds before the consequence. Compare with 7, 4 and 4. Predict the end of the choice in frames before moving a slider. Which boundary moves farthest even though the result has the same duration?
:::

::: example Three seconds in a different place {#ex-beats-3}
Compare the two plans in the experiment. What does the second purchase?
::: solution
Both allocate 15 seconds before the result. The first boundary moves from 4 to 7 seconds and the second from 10 to 11. The extra three seconds of setup come from two seconds of discovery and one of choice. Test whether the closer look at the clasp repays the shorter view of the ferry.
:::
:::

::: warning
The arithmetic places boundaries. It cannot tell you the shortest readable view. A small unlit socket against a busy harbour may demand more search time than a large, moving light. Record recognition after a single viewing before trusting your own familiarity.
:::

## Protect the reason for the ending {#section-3}

::: example A minimum final view {#ex-beats-4}
The director wants at least 4 seconds for the handover and 5 for the beam returning. A proposed split uses 8, 5 and 4 seconds before them. What revision preserves both?
::: solution
The proposal leaves 7 seconds for two actions needing 9. Shorten setup by two seconds and advance the remaining beats, or shorten two earlier beats by a second each. Keep both revisions until a viewer can say why the tower needs the light.
:::
:::

::: application Table read with a stopwatch
Give one reader a card for each change and have a partner move the cards on cue. The partner turns over a card when the change becomes clear. Compare those times with the written boundaries. A repeated lag at the same card is a reason to examine its staging before extending every beat.
:::

::: history One action across locations (1903)
Edwin S. Porter’s The Great Train Robbery assembled material made in a studio and on location. A writer can link geographically separate scenes by making each event change what must happen next. See [The Great Train Robbery, catalogue record](https://www.loc.gov/item/00694220/).
:::

::: quiz
Which edit can keep the beginning of the consequence fixed?

- [ ] Add one second to every earlier beat
- [x] Move one second from discovery to choice
- [ ] Remove two seconds from setup only
::: solution
A transfer between earlier beats preserves their sum, so the next boundary stays put.
:::
:::

::: summary
- Name what changes at a beat.
- Record cumulative boundaries including the exclusive end.
- Reconcile the first three durations with the needs of the last.
- Check comprehension in real time.
:::

## Exercises {#exercises}

::: exercise {#try-beats-1 level=1 check="9"}
A 24-second short begins with 4, 6 and 5 seconds. How many seconds remain?
::: solution
Subtract 15 from 24 to obtain 9.
:::
:::

::: exercise {#try-beats-2 level=1 check="168"}
At 24 fps which frame begins the beat after 7 seconds of setup?
::: solution
The setup owns frames 0 through 167. The next beat starts at 168.
:::
:::

::: exercise {#try-beats-3 level=1 check="96"}
Count the frames in $[264,360)$.
::: solution
Subtract the boundary numbers, giving 96. Including both endpoints would double-count a change.
:::
:::

::: exercise {#try-beats-4 level=2 check="11"}
Three beats start at 0, 5 and 9 seconds. The third lasts 2 seconds. When does the fourth start, in seconds?
::: solution
Add 2 to the third start, giving 11.
:::
:::

::: exercise {#try-beats-5 level=2}
Does a change of lens always deserve a new beat?
::: solution
A different lens can clarify the same action. Ask whether the character or the audience now has a different reason to expect the next event.
:::
:::

::: exercise {#try-beats-6 level=2}
Preserve a nine-second result while making a four-second choice last six. Start from 7, 4, 4, 9.
::: solution
Keep the first three durations at 15 in total. One solution is 6, 3, 6, 9. Check whether the discovery still reads in three seconds.
:::
:::

::: exercise {#try-beats-7 level=3}
A discovery begins one second before setup ends. Recalculate elapsed time for durations 7, 4, 4 and 9 seconds, assuming no other overlap.
::: hint
Count the shared second only once.
:::
::: solution
The sum is 24 seconds but the union lasts 23. A one-second hold added after the final action restores the original running time.
:::
:::

::: exercise {#try-beats-8 level=3}
A viewer sees the tower immediately but only understands the transfer during the closing image. Which two changes would you test separately?
::: solution
Try matching the core and socket shapes earlier. In another cut keep the drawings and lengthen the moment after release. Test each with a new viewer to separate identification from time pressure.
:::
:::
