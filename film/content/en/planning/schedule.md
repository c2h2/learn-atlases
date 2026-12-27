The cart begins full and ends empty. The camera returns to the same end of the pier. Does the crew follow the cart through the story, or photograph the beginning and ending while the wide camera is in place? The second plan saves a move and asks someone to rebuild the state of the cart. A useful schedule prices both acts.

## Construct two feasible orders {#section-1}

::: definition Setup block {#schedule-1}
A **setup block** is a continuous run of work that can use one arrangement of camera and light. It includes the first build even though no previous setup is being dismantled. State whether a quoted time includes checks, focusing and a reference exposure.
:::

Use a miniature version of the film as the scheduling exercise. Assume A and F are wide pier views, B and D use a close camera, and C and E share a tower angle. These are deliberate simplifications of the animated shots. Give each shot two attempts. Between the first and second attempt reset the action once.

::: example Count the changes with a finger {#ex-schedule-1}
Write A B C D E F on six cards. Under each letter write W, L or T for wide, lamp or tower. Count continuous blocks.
::: solution
The setup string is W L T L T W. None of the neighbours share a letter, so there are six builds including the first. There are five changes after work has begun. Charging for only five would omit the initial arrangement.
:::
:::

::: definition Continuity reset {#schedule-2}
A **reset** restores the state needed at the head of another attempt. Record the lamp position, clasp state, wheel mark and lighting reference before the first take. When the group jumps in story time, those records let an assistant rebuild the required state.
:::

::: example Price the grouped version {#ex-schedule-2}
Reorder the cards A F B D C E. Assume that each pair needs one extra continuity reset to move between its two different story states. Count builds, attempts and resets.
::: solution
The setup string W W L L T T has three blocks. Six shots with two attempts still give twelve takes. Keep the six within-shot resets and add three state changes, one per pair. The grouped schedule now carries nine resets.
:::
:::

## Find the break-even point {#section-2}

::: theorem Time saved by grouping {#schedule-3}
Let $s$ be minutes per setup, $t$ minutes per take and $r$ minutes per reset. Work is serial and each occurrence has the same duration. For these two orders the saving is positive precisely when $s>r$.
:::

$$
\begin{gathered}T_{\mathrm{story}}=6s+12t+6r,\\[3pt] T_{\mathrm{group}}=3s+12t+9r.\end{gathered}
$$

::: proof
Subtract the second total from the first. All twelve attempts appear on both lists and cancel. Three builds were avoided and three resets were added. The saving is $3s-3r=3(s-r)$. The sign would change if the additional continuity work cost more than the builds it replaces.
:::

::: widget schedule
setup: 20
take: 3
reset: 2
caption: Set setup to 20 minutes, each take to 3 and reset to 2. Save these readings and increase take time to 6. Compare the totals and their difference. Next use a five-minute setup and an eight-minute reset to make the preferred order reverse.
:::

::: example A morning on the model stage {#ex-schedule-3}
With the first settings, how much can a three-hour stage booking accommodate?
::: solution
Story order takes $120+36+12=168$ minutes and leaves 12. Grouping takes $60+36+18=114$ minutes and leaves 66. The 54-minute difference could cover a test of the hinge. Both estimates exclude load-in, breaks, review and packing. Charge those before promising the test.
:::
:::

## Turn the arithmetic into a call sheet {#section-3}

Put fixed appointments on the schedule first. A borrowed lens may leave at noon and an actor may only be available after lunch. Mark the person responsible for each reset. Then add a check at the end of each block while the lighting can still be reproduced cheaply.

::: example When grouping is expensive {#ex-schedule-4}
The wide setup takes 5 minutes and restoring the miniature water surface takes 8. Keep the other assumptions uniform for this test. How much time does grouping lose?
::: solution
The saving is $3(5-8)=-9$ minutes. Here grouping consumes nine additional minutes. If the water reset applies only to the wide pair, revise the three reset entries separately before drawing that conclusion.
:::
:::

::: warning
Two tasks listed in parallel may require the same person or prop. Check who holds the camera card while the next team is waiting for it. An overlap that depends on double-booking a resource exists only on paper.
:::

::: application Rehearse a handoff
At the end of A, take a reference of every control that changes before F. Ask an assistant to return from F to A using only those references. Measure reset time from the call for a change until the first matching frame is approved. Put that measurement in the next schedule.
:::

::: history A shared description of an edit (2019)
OpenTimelineIO joined the Academy Software Foundation. Exchanging timing and media references between tools makes the distinction between a decision list and the actual media especially important. See [OpenTimelineIO joins the foundation](https://www.aswf.io/news/opentimelineio-joins-aswf/).
:::

::: quiz
Which change affects both totals equally in the model?

- [ ] Adding five minutes to each setup
- [x] Adding one minute to every take
- [ ] Adding a reset to the grouped plan
::: solution
Both plans carry twelve takes, so they grow by twelve minutes each.
:::
:::

::: summary
- Count the initial build.
- Keep attempts and continuity resets in separate columns.
- Compare savings with added work.
- Check resource and availability constraints before choosing an order.
:::

## Exercises {#exercises}

::: exercise {#try-schedule-1 level=1 check="6"}
How many builds does W L T L T W require if each change starts a new block?
::: solution
There are five changes after the first build, making six.
:::
:::

::: exercise {#try-schedule-2 level=1 check="9"}
Six shots each need one reset. Add three extra resets. Find the total.
::: solution
The grouped plan requires $6+3=9$ resets.
:::
:::

::: exercise {#try-schedule-3 level=1 check="54"}
Set $s=20$ and $r=2$. Find the saving in minutes.
::: solution
Use $3(20-2)=54$.
:::
:::

::: exercise {#try-schedule-4 level=2 check="36"}
Take time rises from three to six minutes. By how many minutes does each total grow?
::: solution
There are twelve takes at an extra three minutes each, so the increase is 36.
:::
:::

::: exercise {#try-schedule-5 level=2}
A producer counts only setup changes. Correct both model totals in terms of $s$.
::: solution
Add one initial build to each, or $s$ minutes. The difference stays the same if the initial build is identical.
:::
:::

::: exercise {#try-schedule-6 level=2}
Name a continuity detail that matters when A and F are neighbours on the shooting day.
::: solution
Record whether the core is physically in its mount. The final reflected light must not be mistaken for a lit cart in its initial state.
:::
:::

::: exercise {#try-schedule-7 level=3}
Grouping removes four builds but adds six resets. Find the condition for a strict saving.
::: hint
Compare time avoided with time added.
:::
::: solution
Require $4s>6r$, or $s>1.5r$. At equality other factors decide.
:::
:::

::: exercise {#try-schedule-8 level=3}
A 20-minute camera setup and 12-minute prop preparation can run together. What elapsed times are possible?
::: solution
With independent people and space the block can finish in 20 minutes. If the same person must do both without overlap it takes 32. A shared approval step may add time to either plan.
:::
:::
