A roof drawing says that a uniform load is 3 kN per square metre. The beam drawing asks for kilonewtons per metre. The missing metre has to come from somewhere on the plan. Which piece of the roof belongs to one beam?

Imagine removing the covering while leaving three parallel beams in place. Now lay narrow strips back across the gaps. Each strip spans from one beam to the next. This **one-way** idealisation fixes a direction of load transfer. We can then ask how much of each strip reacts on the centre beam.

## Isolate a single strip

:::definition Area load
An **area load** $q$ is force divided by the area over which it acts. Here it acts vertically over horizontal plan area. One kilonewton per square metre equals one kilopascal.
:::

:::definition Tributary width
The **tributary width** $b_t$ is the effective strip width assigned to a beam. For a uniform area load the equivalent **line load** along the beam is $w=q b_t$, measured in kN/m.
:::

:::theorem Midlines for independent simple spans
If adjacent floor strips span independently between simple supports under uniform $q$, an interior beam between bays of width $a$ and $b$ takes $b_t=(a+b)/2$.
:::

:::proof
Take one metre along the beam. The left bay carries $qa$ kilonewtons on that strip. Symmetry gives half to each end. The right bay adds $qb/2$ to the middle support. Summing the contributions gives $q(a+b)/2$ per metre.
:::

:::example A strip of roof
The left bay is 4 m wide and the right bay 6 m. What line load follows from 3 kN/m²?
:::solution
The left contributes 2 m and the right contributes 3 m. Multiply the resulting 5 m width by 3 kN/m² to obtain 15 kN/m.
:::
:::

:::widget strip
left: 4
right: 6
pressure: 3
caption: The beams run vertically on the plan. Widen only the right bay by 1 m. The dashed midpoint shifts by half that amount. Compare the middle beam’s line load before and after.
:::

## Change the boundary

:::example A complete beam
All three beams are 5 m long. Find the total vertical load from the floor on the middle beam.
:::solution
The assigned area is $5\times5=25$ m². Multiplying by 3 kN/m² gives 75 kN. Equivalently the 15 kN/m line load acts over 5 m.
:::
:::

:::example Recover the whole floor
Check that the three beam loads add to the full 10 m by 5 m floor load. The floor ends at the outer beams.
:::solution
The edge widths are 2 m and 3 m. Their loads are 30 and 45 kN. Adding the middle 75 gives 150 kN, the same as $3\times10\times5$.
:::
:::

:::quiz
Which quantity changes if a beam doubles in length while the bays, area load and support assumptions stay fixed?
- [x] Total floor force on the beam
- [ ] Tributary width
- [ ] Line load
:::solution
The load per metre stays constant. Twice as many metres give twice the total force.
:::
:::

:::example Different uses on either side
A 4 m bay carries 2 kN/m² and a 6 m bay carries 4 kN/m². Is the mean pressure of 3 kN/m² a good shortcut?
:::solution
The contributions are $2(4/2)=4$ and $4(6/2)=12$ kN/m. Together they give 16 kN/m. The simple mean gives only 15 because it gives the two widths equal weight.
:::
:::

:::warning Know which way the floor spans
A continuous slab, a two-way floor, a large opening or a concentrated load may change the reactions. Beam self-weight also needs a separate entry if excluded from $q$. This partition is an equilibrium exercise for the stated system.
:::

:::history
The [Iron Bridge over the Severn](https://www.english-heritage.org.uk/about/search-news/iron-bridge-conservation-announced/) was erected in 1779. Its visible ribs invite a load-path sketch. How the deck hands forces to the ribs is a separate question from how the ribs carry them onwards.
:::

In [[loads/reaction]] the two support forces can be unequal because the load moves off centre.

:::summary
- State the area to which a pressure refers.
- A tributary width converts area load to line load.
- Uniform independent simple spans split reactions equally.
- Check the sum against the original force.
:::

## Exercises

:::exercise Tributary width {level=1 check="5"}
Bays of 3 and 7 m flank a beam. Find the tributary width in metres.
:::solution
Half the sum $(3+7)/2=5$ m.
:::
:::

:::exercise Line load {level=1 check="10"}
A 4 m width carries 2.5 kN/m². Find the line load in kN/m.
:::solution
Multiply $4(2.5)=10$ kN/m.
:::
:::

:::exercise A full length {level=1 check="72"}
Find the total force in kN of 12 kN/m over 6 m.
:::solution
The product $12\times6=72$ kN.
:::
:::

:::exercise Edge condition {level=2 check="40"}
An outer beam is 5 m long and borders a single 4 m simple bay under 4 kN/m², with no overhang. Find its floor load in kN.
:::solution
Half the bay is 2 m wide. Its assigned area is 10 m² and the force 40 kN.
:::
:::

:::exercise Own weight {level=2 check="84"}
A 5 m beam carries 15 kN/m from the floor and weighs 1.8 kN/m separately. Find the combined force in kN.
:::solution
Add the two line loads before integrating over the length. $(15+1.8)5=84$ kN.
:::
:::

:::exercise Disparate pressures {level=2 check="14"}
Two 4 m bays carry 2 and 5 kN/m². Find the line load in kN/m on their common beam.
:::solution
Each contributes a 2 m width. The sum is $2(2)+5(2)=14$ kN/m.
:::
:::

:::exercise A shifted beam {level=3}
Keep outer beams fixed 10 m apart. Move the centre beam from 4 to 6 m from the left. How do all three tributary widths change?
:::hint
Evaluate the sum of the two spans.
:::
:::solution
The left width rises from 2 to 3 m and the right falls from 3 to 2 m. The middle stays at half the full width, 5 m. The bay spans have changed even though the middle line load under uniform pressure has not.
:::
:::

:::exercise A double count {level=3}
Three beams are each assigned a 4 m width across a floor only 8 m wide. At 5 kN/m² over 6 m length, quantify the discrepancy and correct the allocation for two equal simple bays.
:::hint
The widths must add to the floor width.
:::
:::solution
The allocation gives $12(6)5=360$ kN against $8(6)5=240$ kN. The excess is 120 kN. Assign widths 2, 4 and 2 m to obtain 60, 120 and 60 kN.
:::
:::
