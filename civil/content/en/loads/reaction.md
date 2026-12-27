A loaded trolley rolls slowly across a simply supported beam. When it sits one quarter of the way along, does the near support take one quarter of the load or three quarters? The answer is easier to remember if we first let the trolley approach one end.

Use a sequence of static positions, with no acceleration, impact, beam weight or other applied loads. Idealise the trolley as a single vertical force $P$. The beam is pinned at A on the left and rests on a horizontal roller support at B on the right. The span is $L$ and the force sits $a$ from A.

## Draw the free body

:::definition Reaction
A **reaction** is a force or couple supplied by a restraint. In this model neither support supplies a couple. The horizontal pin reaction vanishes because no other horizontal force acts.
:::

:::definition Moment of a force
The **moment** about a point is force times perpendicular distance to the force’s line of action, with a sign for the sense of rotation. Take anticlockwise as positive. A force through the point has zero moment about it.
:::

:::theorem Two reactions
For a downward point load between the simple supports, the upward reactions are $R_A=P(L-a)/L$ and $R_B=Pa/L$.
:::

:::proof
Taking moments about A eliminates its unknown force. Thus $R_BL-Pa=0$. Solve for $R_B$ and substitute into vertical equilibrium $R_A+R_B=P$. As $a$ tends to zero, $R_B$ vanishes and A carries the whole load.
:::

:::example The quarter point
A 12 kN trolley is 2 m from A on an 8 m span. Find the support forces.
:::solution
The moment about A from the trolley is 24 kN·m clockwise. B therefore supplies $24/8=3$ kN. The remaining 9 kN acts at A. The nearer support carries three quarters.
:::
:::

:::widget reaction
span: 8
load: 12
position: 25
caption: Move the load from 25% through the centre to 75%. The reactions exchange values. Check the purple bending moment diagram when the force reaches either support.
:::

## Cut the beam

At distance $x$ from A, isolate everything to the left. The cut must transmit a force and a moment to hold that piece in equilibrium. For this loading the bending is sagging and we report its positive magnitude. The left reaction creates a moment arm $x$. Beyond the trolley we also subtract the contribution of $P$.

$$
M(x)=\begin{cases}R_Ax,&0\le x\le a,\\ R_Ax-P(x-a),& a\le x\le L.\end{cases}
$$

:::example The peak for a fixed trolley
Where is the largest bending moment in the quarter-point case?
:::solution
The first line has slope 9 kN, and the second has slope $9-12=-3$ kN. They meet at the trolley. There $M=9(2)=18$ kN·m. The right-hand check is $3(6)=18$.
:::
:::

:::quiz
What does a point load at A contribute to the bending moment inside this ideal beam?
- [ ] The same peak as at midspan
- [x] Zero at every interior section
- [ ] A constant $PL$
:::solution
At the same point, the downward load and the upward reaction cancel. There is no force left to bend the span.
:::
:::

:::example Peak across all positions
Find the largest possible peak for one trolley of fixed weight.
:::solution
At the load the moment is $Pa(L-a)/L$. Write $a(L-a)=L^2/4-(a-L/2)^2$. The square vanishes at midspan. The maximum is $PL/4$, or 24 kN·m here.
:::
:::

:::example Two trolleys
Two 6 kN trolleys occupy the 2 m and 6 m marks on the 8 m span. What happens between them?
:::solution
Symmetry gives 6 kN per support. Between the loads $M=6x-6(x-2)=12$ kN·m. The peak becomes a plateau.
:::
:::

:::warning Moment is a different quantity
Keep kN and kN·m separate. A large support force and the largest bending moment can occur at different trolley positions.
:::

:::history
The [Forth Bridge](https://www.theforthbridges.org/about-the-forth-bridges/forth-bridge/forth-bridge-facts-figures/) opened in 1890. Its cantilevers and suspended spans make the choice of which body to isolate especially important. Applying a simple-span diagram to the entire crossing would discard that arrangement.
:::

[[members/bending]] converts a bending moment to an edge stress. [[members/sag]] asks how far the beam moves.

:::summary
- Moments use perpendicular lever arms.
- Support reactions sum to the vertical load.
- A cut exposes the bending moment.
- A single moving point load gives its highest peak at midspan.
:::

## Exercises

:::exercise Symmetric reaction {level=1 check="5"}
A 10 kN point load sits at midspan. Find one reaction in kN.
:::solution
Symmetry halves 10 to give 5 kN.
:::
:::

:::exercise Far support {level=1 check="4"}
A 16 kN force sits 25% of the span from the left. Find the right reaction in kN.
:::solution
Moment balance gives $16(0.25)=4$ kN.
:::
:::

:::exercise A moment {level=1 check="36"}
A vertical 9 kN force acts 4 horizontal metres from a point. Find the moment magnitude in kN·m.
:::solution
The perpendicular arm is 4 m, so $9(4)=36$ kN·m.
:::
:::

:::exercise Recover position {level=2 check="4"}
The right reaction is 8 kN on a 10 m span carrying one 20 kN load. Give its distance from the left in metres.
:::solution
From $R_BL=Pa$, obtain $a=8(10)/20=4$ m.
:::
:::

:::exercise A section past the force {level=2 check="9"}
In the 12 kN quarter-point example find the moment 5 m from A in kN·m.
:::solution
Take the right segment. Its reaction of 3 kN acts 3 m from the cut, giving 9 kN·m.
:::
:::

:::exercise Largest peak {level=2 check="30"}
A 20 kN point force crosses a 6 m span. Find the greatest bending moment in kN·m.
:::solution
The midspan peak is $20(6)/4=30$ kN·m.
:::
:::

:::exercise Same peak twice {level=3}
On an 8 m beam carrying 12 kN, find both load positions giving peak moment 18 kN·m.
:::hint
Use the expression at the moving load.
:::
:::solution
Set $12a(8-a)/8=18$. Rearranging gives $a^2-8a+12=0$, whose roots are 2 and 6 m from the left.
:::
:::

:::exercise A fixed section {level=3}
For a fixed interior section $x$, where should one trolley be placed to maximise the moment there?
:::hint
Use the side of the cut containing only a support.
:::
:::solution
When $a\le x$, the right reaction gives $M=Pa(L-x)/L$, increasing with $a$. For $a\ge x$, the left reaction gives $M=P(L-a)x/L$, decreasing with $a$. The maximum occurs at $a=x$.
:::
:::
