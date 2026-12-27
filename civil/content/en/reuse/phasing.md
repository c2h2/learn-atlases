The committee has found a date twelve weeks away for an opening festival. The survey takes two weeks, the hall eight, the annex six and the handover two. Adding those numbers gives eighteen. The drawing shows another possibility. To decide whether twelve is even plausible, ask what must finish before each activity can begin.

In this final studio exercise the survey comes first. Separate teams can then work on the hall and the annex at the same time. Handover takes two weeks and requires both buildings complete. There are no other activities, calendar breaks, shared resources or uncertain durations in the first sketch. Measure elapsed weeks from zero.

## Follow the dependencies

:::definition Precedence relation
A **precedence relation** sets the order required between activities. In this network every arrow means the preceding activity must finish before the following one starts. Two activities with a common predecessor can run together if no other constraint intervenes.
:::

:::definition Critical path and float
A **critical path** is a longest sequence of dependent activities from project start to finish. In this simple schedule its activities have zero **total float**, the time an activity may slip from its earliest start without delaying earliest completion.
:::

:::theorem At the merge, wait for the later finish
Let $s,h,a$ be survey, hall and annex durations in weeks. The earliest completion is $s+\max(h,a)+2$. Hall float is $\max(h,a)-h$, and annex float is $\max(h,a)-a$.
:::

:::proof
The earliest branch finishes are $s+h$ and $s+a$. Handover must follow the later one. Add two weeks to that point. The time from the earlier branch finish to the merge is the delay that branch can absorb while the other stays fixed.
:::

:::example Draw the first programme
Use the committee’s durations. Which activities set the opening date?
:::solution
The survey ends at week 2. The hall then ends at week 10 and the annex at week 8. Handover runs from week 10 to 12. Survey, hall and handover form the critical path.
:::
:::

:::widget phasing
survey: 2
shell: 8
wing: 6
caption: Set survey to 2, hall to 8 and annex to 6. Follow the dashed segment after the annex. Increase annex duration one week at a time until it reaches 9. Keep a record of the two floats and the completion date.
:::

:::example Consume the available float
The annex estimate rises from six to eight weeks. What moves?
:::solution
The annex now finishes at week 10 alongside the hall. Completion remains week 12. Both branch floats are zero. There are now two critical paths, one through each building.
:::
:::

:::quiz
Both branches last eight weeks. Which change alone shortens the project by one week?
- [ ] Shorten the annex by one week
- [ ] Shorten the hall by one week
- [x] Shorten the survey by one week
:::solution
Each path includes the survey. Shortening just one branch leaves the other at eight weeks.
:::
:::

:::example A new critical path
Now extend the annex from six weeks to nine in the original case. Does opening move three weeks?
:::solution
Two extra weeks use the available float. The third moves completion to $2+9+2=13$ weeks. The hall now has one week of float and the annex controls opening.
:::
:::

## Question the sketch

:::example One team, two buildings
Suppose the two branches require the same exclusive team for their entire durations. Revisit the original estimate.
:::solution
The branches can no longer overlap. With immediate transfer between them, elapsed time is $2+8+6+2=18$ weeks. The crew assumption mattered more than a one-week refinement to either duration.
:::
:::

:::warning Earliest completion is conditional
This classroom programme omits approvals, procurement, site restrictions, inspections, testing and uncertainty. A computed finish cannot authorise opening to the public. In your project note distinguish a target date, a forecast and the evidence needed for a decision.
:::

:::history
James Kelley and Morgan Walker presented [Critical-Path Planning and Scheduling](https://doi.org/10.1145/1460299.1460318) in 1959. The small network here gives a concrete reason to record dependencies alongside durations.
:::

:::summary
- Write the required order before drawing bars.
- At a merge take the later finish.
- A tie can produce two critical paths.
- Document resources, missing activities and evidence alongside the date.
:::

## Exercises

:::exercise Finish the hall {level=1 check="10"}
The hall starts after a two-week survey and lasts eight weeks. In which elapsed week does it finish?
:::solution
The finish is $2+8=10$ weeks from the start.
:::
:::

:::exercise Annex float {level=1 check="2"}
The annex finishes at week 8 and handover starts at week 10. How many weeks of float are available?
:::solution
The available time is $10-8=2$ weeks.
:::
:::

:::exercise Later handover {level=1 check="15"}
Both branches have finished by week 13 and the later one finishes exactly then. With two weeks for handover, give the completion week.
:::solution
Add the final two weeks to reach week 15.
:::
:::

:::exercise A longer survey {level=2 check="14"}
Survey takes four weeks. Keep the original hall and annex estimates. Give the earliest finish in weeks.
:::solution
The later branch remains eight weeks long. Finish is $4+8+2=14$ weeks.
:::
:::

:::exercise Recover a week {level=2 check="1"}
With survey 2, hall 8 and annex 7, how many weeks can be saved by shortening the hall to 5?
:::solution
The parallel stage falls from 8 to 7 weeks. The annex then governs, so the saving is one week.
:::
:::

:::exercise Same finish, different exposure {level=2}
Compare branches of 8 and 3 weeks with branches of 8 and 8. What does the common finish conceal?
:::solution
In the first case the shorter activity has five weeks of float. In the second neither branch can slip without affecting completion. A common finish gives no account of this difference.
:::
:::

:::exercise A missing dependency {level=3}
In the original case the annex must now wait three weeks after the survey for a delivery. The hall proceeds immediately. Recalculate both branch finishes and the opening.
:::hint
Add the waiting activity only to the branch that depends on it.
:::
:::solution
The hall still finishes at 10. The annex finishes at $2+3+6=11$. Handover moves to weeks 11 through 13. The delivery path controls and the hall has one week of float.
:::
:::

:::exercise Present the project note {level=3}
Use [[reuse/mass]] and [[reuse/carbon]] to write a conditional recommendation for a committee wanting 400 m², a courtyard, lower upfront emissions and a week 12 opening. Name evidence that could change it.
:::hint
Give one numerical result for space, emissions and time. Attach a condition to each.
:::
:::solution
Take the two-storey 8 m annex forward for study. It gives 400 m² at 32% coverage and fits the courtyard rectangle on paper. With 180 m² retained and the assumed factors, the trial saves 45 tonnes CO₂e. Week 12 needs parallel teams and no extra critical work. Request a measured access plan, condition and ground surveys, comparable emissions data and a resource schedule. A repair factor above 400 or an exclusive shared team would overturn key claims.
:::
:::
