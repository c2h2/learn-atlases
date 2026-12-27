An architect lowers the ridge of a covered market to keep an old clock face visible from the street. The roof load stays the same. The two supports still receive equal vertical reactions. Why might the horizontal tie now carry twice the tension?

Draw a triangle. Two sloping bars meet at the apex and a tie joins their feet. Ideal pins at the corners transmit forces without moments. A downward force $P$ acts at the apex, midway between a pin on the left and a horizontal roller support on the right. Ignore member weight.

## What the pin can transmit

:::definition Two-force member
A **two-force member** has forces applied at just two points and no applied couple. In equilibrium these forces have equal magnitudes, opposite senses and a common line of action through the two points.
:::

If the forces did not cancel, the member would have a resultant force. If they cancelled on distinct parallel lines, a couple would remain. That leaves an axial force in a straight bar with pinned ends. A load placed midway along the bar would break this argument.

:::definition Tension and compression
A bar in **tension** pulls its joints towards one another. A bar in **compression** pushes them apart. Decide whether you are drawing forces on the joint or on the bar, as the arrows reverse between the two.
:::

:::example External reactions
The span is 8 m and the apex carries 12 kN. Find the two vertical reactions.
:::solution
Apply [[loads/reaction]] to the entire triangle. Taking moments about the left support gives $8R_B=12(4)$. Both supports carry 6 kN. Ridge height has yet to enter the calculation.
:::
:::

## At the apex and at one foot

:::theorem Force in a symmetric tied triangle
For half-span $a$ and positive rise $h$, each rafter carries compression $C=P\sqrt{a^2+h^2}/(2h)$ and the tie carries tension $T=Pa/(2h)$.
:::

:::proof
Let the sloping length be $s=\sqrt{a^2+h^2}$. Each rafter pushes upwards at the apex with component $Ch/s$. Two such components balance $P$. At the left foot the rafter pushes outwards by $Ca/s$. The tie pulls inwards by the same amount because there is no horizontal support reaction under this loading. Substitute $C$ to obtain $T$.
:::

:::widget truss
rise: 3
load: 12
caption: Set the apex load to 12 kN and lower the rise from 3 m to 1.5 m. Compare the tie and each vertical reaction. The orange members push, the blue member pulls.
:::

:::example A familiar triangle
Find the forces for $a=4$ m, $h=3$ m and $P=12$ kN.
:::solution
The rafter length is 5 m. Compression is $12(5)/6=10$ kN and tie tension is $12(4)/6=8$ kN. The 6 and 8 kN components combine to 10 kN.
:::
:::

:::example Lower the ridge
Halve that rise to 1.5 m. Which internal force doubles exactly?
:::solution
The tie now carries $12(4)/3=16$ kN. Each rafter has unchanged vertical component 6 kN, so its compression is $\sqrt{16^2+6^2}\approx17.09$ kN. Only the tie force doubles exactly.
:::
:::

:::quiz
Why do the large horizontal components disappear when the entire truss is isolated?
- [ ] Horizontal forces have no moment.
- [x] Member and joint interactions are internal to that boundary.
- [ ] Pins cannot transfer horizontal forces.
:::solution
For each interaction there is an equal and opposite force on the other body. Both lie within the boundary around the entire truss.
:::
:::

:::example A scale change
Double both $a$ and $h$ while keeping $P$ fixed. Does that double the reactions or the bar forces?
:::solution
No. The ratios $a/h$ and $s/h$ stay fixed. All forces stay fixed. The bars become longer, which changes their deformation and may change stability.
:::
:::

:::warning Equilibrium has limits
As $h$ tends to zero the predicted forces grow without bound. Real compression members can buckle, joints can move and material response can change. The calculation supplies no allowable load.
:::

:::history
Squire Whipple published a bridge-building treatise in 1847. A [Library of Congress engineering record](https://tile.loc.gov/storage-services/master/pnp/habshaer/ny/ny0000/ny0017/data/ny0017data.pdf) documents one of the iron bridge forms associated with his name.
:::

Follow the horizontal member into [[members/tension]] to predict its extension.

:::summary
- A two-force bar carries axial force.
- The whole truss gives the reactions.
- A joint exposes member forces.
- At fixed span and apex load the tie force varies inversely with rise.
:::

## Exercises

:::exercise Vertical reactions {level=1 check="9"}
A symmetric truss has an 18 kN apex load. Find one reaction in kN.
:::solution
The supports share equally, giving $18/2=9$ kN.
:::
:::

:::exercise Bar length {level=1 check="5"}
The half-span is 3 m and rise 4 m. Give the rafter length in metres.
:::solution
The length is $\sqrt{3^2+4^2}=5$ m.
:::
:::

:::exercise Tie {level=1 check="8"}
Use $a=4$ m, $h=2$ m and $P=8$ kN. Find the tie tension in kN.
:::solution
The ratio $a/(2h)$ is one, giving 8 kN.
:::
:::

:::exercise Compression {level=2 check="10"}
The half-span is 3 m and rise 4 m. The apex carries 16 kN. Find compression in one rafter in kN.
:::solution
The 5 m rafter must supply 8 kN vertically. Therefore $C=8(5/4)=10$ kN.
:::
:::

:::exercise Recover rise {level=2 check="2"}
The half-span is 4 m, apex load 10 kN and tie force 10 kN. Find rise in metres.
:::solution
Rearrange to get $h=Pa/(2T)=10(4)/20=2$ m.
:::
:::

:::exercise Open the triangle {level=2}
Remove the tie in a sketch while keeping the same pin and roller idealisation. What force is missing at the roller joint?
:::solution
The roller supplies only a vertical reaction. The outward component of the inclined bar lacks a balancing inward force, so the original equilibrium cannot persist.
:::
:::

:::exercise A component identity {level=3}
Show that $C^2-T^2$ is independent of the shape for fixed $P$.
:::hint
Draw the force triangle at one foot.
:::
:::solution
The compression force resolves into perpendicular components $T$ and $P/2$. Hence $C^2=T^2+(P/2)^2$, leaving $P^2/4$.
:::
:::

:::exercise Two competing changes {level=3}
Increase the half-span by 20% and reduce the apex load by 10%. At unchanged rise, what happens to the tie force? What rise restores the original force?
:::hint
Use the product $Pa$ in the numerator.
:::
:::solution
The new multiplier is $1.2(0.9)=1.08$. The force increases by 8%. Multiplying the rise by 1.08 cancels this factor.
:::
:::
