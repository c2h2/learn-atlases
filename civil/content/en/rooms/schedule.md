A neighbourhood group asks for five workrooms in the old market. The hall is 20 m long and 12 m wide. Each room needs 24 m². Someone divides 240 by 24 and promises ten rooms. On the first sketch, the tenth room blocks the only route to the ninth.

An architect can test the promise before choosing any walls. Draw the boundary of the floor, agree what is included in each number, then take out the uses that belong to the whole building. That leaves a defensible upper bound on the programme.

## Fix a measuring convention

:::definition Room schedule
A **room schedule** lists the intended uses, required numbers of rooms and area assigned to each. A **brief** also describes how spaces should work together, who uses them and what may change.
:::

:::definition Net and shared space
In this exercise **net room area** means area assigned exclusively to a workroom. The shared strip and service room lie outside that total. We use a 240 m² internal rectangle and set wall thickness to zero for this first test.
:::

:::example A place for everyone
A strip 2 m wide runs along one 20 m side. Services require a separate 24 m². How much remains?
:::solution
The strip takes $20\times2=40$ m². Remove 40 and 24 from 240. That leaves 176 m² for workrooms and any unassigned area.
:::
:::

:::theorem A necessary area test
For disjoint uses, the area assigned to rooms, services and circulation cannot exceed the available floor. Passing that test leaves the geometry of the rooms undecided.
:::

:::proof
Every point in the proposed plan belongs to at most one of these allocations. Summing the parts counts each assigned point once. A list of areas has discarded the widths, shapes and positions that tell us whether the parts fit.
:::

## Read the drawing as a budget

:::widget schedule
strip: 2
rooms: 5
size: 24
caption: Add workrooms until a strip crosses the heavy line. S reserves 24 m². The narrow rectangles show equivalent areas, with no claim that a real workroom should have those proportions.
:::

:::example Whole rooms
How many complete 24 m² rooms pass the 176 m² test?
:::solution
Seven require 168 m², leaving 8 m². Eight require 192 m², exceeding the budget by 16 m². Rounding $176/24$ to the nearest integer would be an unreliable rule in general. Use the greatest integer that fits.
:::
:::

:::example Changing a corridor
If the strip grows from 2 m to 3 m, how much area is released by reducing the five proposed rooms from 24 to 20 m² each? Is that enough?
:::solution
The strip grows by $20(3-2)=20$ m². Five rooms each give up 4 m², together exactly 20 m². The spare area stays at 56 m². Usability of the smaller rooms still needs testing.
:::
:::

:::quiz
A room appears on the schedule as both a waiting area and a meeting room. When may its area be counted once?
- [ ] Whenever the two names fit on the plan.
- [ ] Whenever the building has spare area.
- [x] When shared use is agreed and the occupancy pattern works.
:::solution
Check the times, storage and changeover. The arithmetic represents a use agreement that occupants must be able to live with.
:::
:::

## Try a dimensioned sketch

:::example An awkward studio
Two alternatives both give 24 m². One measures 2.4 by 10 m, the other 4 by 6 m. A workshop needs an unobstructed 3 m square. Which survives?
:::solution
The first is too narrow for the square in any orientation. The second accommodates it with space remaining. A desk layout and door swings would further constrain the result.
:::
:::

:::warning A leftover is not necessarily a room
Eight spare square metres dispersed beside columns may have no continuous width. Draw one rectangle wherever the brief needs one continuous place.
:::

:::history
The [Salk Institute buildings](https://www.salk.edu/about/visiting-salk/virtual-architecture-tour/) opened in 1965. Louis Kahn faced a brief that anticipated change in scientific work. That demand for adaptability is hard to capture in a room count alone.
:::

Test a proposed circulation pattern in [[rooms/route]]. The hall returns at a different scale in [[reuse/mass]].

:::summary
- State which boundary defines the available area.
- Separate occupied rooms, shared space and services.
- Round a room capacity down.
- Draw the narrowest required dimension.
:::

## Exercises

:::exercise Wider strip {level=1 check="50"}
A strip runs 20 m at a width of 2.5 m. Find its area in square metres.
:::solution
Width times length gives $2.5\times20=50$ m².
:::
:::

:::exercise Six studios {level=1 check="144"}
Six rooms require 24 m² each. Find their total area in square metres.
:::solution
Multiply $6\times24=144$ m².
:::
:::

:::exercise Residual {level=1 check="32"}
The available room budget is 176 m². Six studios take 144 m². How many square metres remain?
:::solution
Subtract 144 from 176 to leave 32 m².
:::
:::

:::exercise Integer capacity {level=2 check="6"}
With a 3 m strip along the 20 m hall, 24 m² of services and 25 m² rooms, how many complete rooms fit by area?
:::solution
Free space is $240-60-24=156$ m². Six take 150 m² and seven would take 175 m².
:::
:::

:::exercise Strip limit {level=2 check="3.6"}
Keep six 24 m² rooms and 24 m² of services. What strip width in metres uses all remaining area along 20 m?
:::solution
The strip may take $240-144-24=72$ m² in this arithmetic test. Divide by 20 to get 3.6 m.
:::
:::

:::exercise An allowance for walls {level=2}
Four non-overlapping partitions are 8 m long and 0.1 m thick. How do they affect an 8 m² spare allowance?
:::solution
Their footprint is $4\times8\times0.1=3.2$ m². If previously excluded they reduce the allowance to 4.8 m².
:::
:::

:::exercise An explicit fit {level=3}
Fit five 4 m by 6 m studios, the 2 m strip and the service room in the 20 by 12 m shell. Sketch the spare space.
:::hint
Try the short side of each room along the corridor.
:::
:::solution
Run the strip along the south side and place five 4 m frontages on it. The remaining north band measures 20 by 4 m. Place services in a 6 by 4 m corner of this band, leaving 14 by 4 m. A separate access route to services still needs resolving.
:::
:::

:::exercise Conflicting times {level=3}
A 30 m² room is counted once for two programmes. One runs 9 to 12 and the other 12 to 14, with 20 minutes needed for changeover. Give two ways to make the schedule honest.
:::hint
Compare occupied time with use time.
:::
:::solution
Move the second start to 12:20 if occupants agree, or provide another suitable room for one activity. Calling the room flexible does not supply the missing 20 minutes.
:::
:::
