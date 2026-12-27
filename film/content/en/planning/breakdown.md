The tiny latch occupies fewer pixels than the sky. It could still be the reason a shoot stalls. A painted line works in the opening wide view, a close view needs a recognisable clasp and the release needs an actual hinge or an animated pivot. A producer who counts one latch on a prop list has answered only the easiest question.

## Break a scene into requirements {#section-1}

::: definition Shot breakdown {#breakdown-1}
A **breakdown** associates every planned shot with the people, places, objects, actions and finished materials needed to make it. Include the state required when the shot starts and what must be true at the end. Record a stable shot identifier so the row can survive a change of order.
:::

For the handover in *The Last Lamp*, work backward from the last usable frame. The socket must hold the glowing core and the cart must be empty. That requires a view of the tower that can accept a moving insert. A flat background supplied without an unobstructed socket could force a second paint pass.

::: example Rewrite a vague line item {#ex-breakdown-1}
The prop column for E says “lamp”. Give a model maker enough information to quote the work.
::: solution
Specify a detachable faceted core, the visible empty seat in the cart, a mating socket in the tower and a repeatable starting position for the clasp. Ask whether the flight uses a physical element or a separate image. That choice changes the support and reset work.
:::
:::

::: definition Asset use {#breakdown-2}
An **asset** is an identifiable production element. An **asset use** is one requirement for that element in a shot. A single model may have many uses, each with different placement, lighting or animation. Count the model once when estimating construction and inspect each use when estimating shot work.
:::

::: example What does a filled square buy? {#ex-breakdown-2}
In a six-shot rehearsal, all six columns need a cart. B, D and E need a working latch. A, C, E and F need the pier. Find the number of required asset uses and the most crowded shot.
::: solution
Add the filled cells by row to get $6+3+4=13$ uses of three asset categories. Only E has all three. Test their fit together there before accepting three independent demonstrations.
:::
:::

## Count setups and takes separately {#section-2}

::: definition Setup {#breakdown-3}
A **setup** here means a reusable combination of camera, lens, light and set arrangement. A **take** is one recorded attempt at a planned action. Two takes can share a setup even when the best performance in each starts on a different frame.
:::

::: theorem First use and reuse {#breakdown-4}
In a rehearsal with $S$ shots, each assigned to one setup, label every shot either the first use of its setup or a reuse. If $R$ shots are reuses, there are $U=S-R$ distinct setups. With $k$ takes per shot the number of recorded attempts is $Sk$.
:::

::: proof
Read the shot list from left to right. A previously unseen setup increments the count of distinct arrangements once. Every remaining row contributes to reuse. These groups exhaust the list, so $U+R=S$. The first shot must start one group. Consequently $R$ cannot exceed $S-1$ even when every view shares one camera position.
:::

::: widget breakdown
shots: 6
reused: 2
takes: 3
caption: Predict the uses, setups and attempts for six shots, two reuses and three takes. Save a comparison, then ask for five reuses with only two shots. The strip caps reuses at the feasible value. Its numbered setups cycle across the columns as a rehearsal example.
:::

::: example More performance, same equipment {#ex-breakdown-3}
The producer changes from three takes per shot to five while keeping the six shots and two reuses. What increases?
::: solution
Distinct setups remain at four. Recorded attempts rise from 18 to 30. Allow for twelve more performances, resets and log entries. The diagram still shows thirteen uses because it lists shot requirements once, regardless of take count.
:::
:::

::: warning
Distinct setups are not the number of times a crew builds them. A move away and back can require rebuilding the same lighting arrangement. Budget the transitions against production order in the schedule.
:::

## Find the dependency that matters {#section-3}

::: example The new hinge arrives late {#ex-breakdown-4}
B needs only a locked clasp. D and E need a working prototype. Can B proceed with a substitute?
::: solution
Compare the outline and attachment points at the intended image size. Photograph a reference of the substitute and require the final prototype to match. Proceed only if continuity and the approval process permit that commitment. Otherwise move an independent wide shot forward.
:::
:::

::: application Handoff test
Give a teammate the shot ID, asset revision, starting state, visible change and end reference. Ask them to rebuild frame zero without a verbal handover. Every question they have to ask identifies a field to add or clarify.
:::

::: history An interchange for scenes (2016)
Pixar released Universal Scene Description as open source. Its approach to assembling a scene from contributions helps separate the identity of an asset from the shots in which it appears. See [Open source release of USD](https://openusd.org/dev/press_opensource_release.html).
:::

::: quiz
A cart model appears in four shots, with three takes each. How many shot-level uses does the model have?

- [ ] One
- [x] Four
- [ ] Twelve
::: solution
There is one model, four shot requirements and twelve recorded attempts.
:::
:::

::: summary
- Describe the state a shot requires.
- Separate asset creation, shot uses and takes.
- Count first uses to find distinct setups.
- Test interactions where several dependencies meet.
:::

## Exercises {#exercises}

::: exercise {#try-breakdown-1 level=1 check="4"}
Six shots include two reuses. How many distinct setups are required?
::: solution
Each reuse removes one first use. The answer is $6-2=4$.
:::
:::

::: exercise {#try-breakdown-2 level=1 check="18"}
Six shots each receive three takes. Count attempts.
::: solution
Multiply six by three to get eighteen.
:::
:::

::: exercise {#try-breakdown-3 level=1 check="1"}
With two shots, what is the maximum feasible number of reuses?
::: solution
One first use is necessary. The second shot can be the only reuse.
:::
:::

::: exercise {#try-breakdown-4 level=2 check="13"}
Three assets appear in six, three and four shots. Count the filled cells in a shot-by-asset matrix.
::: solution
Every use fills one cell, so the total is thirteen.
:::
:::

::: exercise {#try-breakdown-5 level=2}
A wide view and a detail share the same cart but require different lenses. Can they share a setup under our definition?
::: solution
The lens changes, so record two setups and link both to the same asset.
:::
:::

::: exercise {#try-breakdown-6 level=2}
A background file is revised. Which shots should the coordinator check?
::: solution
Follow the background row to all marked uses, then check any derived composites that depend on those shots.
:::
:::

::: exercise {#try-breakdown-7 level=3}
Compare shooting orders A B A B and A A B B when each letter denotes a setup. How many builds does each require if leaving destroys the arrangement?
::: hint
Count runs of equal letters.
:::
::: solution
The first requires four builds, the second two. Both use two distinct setups. Grouping saves two builds under the stated assumption.
:::
:::

::: exercise {#try-breakdown-8 level=3}
Design an acceptance test for the core shared by two teams.
::: solution
Give both teams the same profile, scale and attachment marks. Stage one transfer with the final camera. Check the first empty cart frame and the first occupied tower frame for scale, orientation and clearance.
:::
:::
