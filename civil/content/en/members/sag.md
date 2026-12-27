The market wants to remove an intermediate line of posts. A longer span would transform the room, but how sensitive is the sag of a beam to that choice? A model with a single point load gives a useful warning about how fast the displacement can grow.

Use a straight, simply supported beam of span $L$ with a load $P$ at midspan. The flexural rigidity $EI$ is constant. Ignore shear deformation, self-weight and support movement. Take vertical displacement $v$ positive downwards. We will derive the result by looking at just half the beam.

## From moment to curvature

:::definition Flexural rigidity
**Flexural rigidity** $EI$ combines material modulus $E$ with the second moment of area $I$. Its units can be N·m². A larger value gives smaller curvature under the same moment.
:::

:::definition Boundary condition
A **boundary condition** states what happens at a particular location. Here $v(0)=0$ at the left support. Symmetric loading and support conditions make the slope $v'(L/2)=0$ at midspan.
:::

From [[loads/reaction]] the left reaction is $P/2$. For $0\le x\le L/2$ the moment is $Px/2$. With small slopes, a positive sagging moment gives negative second derivative in our downward-positive coordinates. Use [[members/bending]] to write

$$
EI\,v''=-Px/2,\qquad EI\,v'=-Px^2/4+C_1.
$$

:::example Choose the first constant
Use the symmetry condition to determine $C_1$.
:::solution
Set $x=L/2$ and the slope to zero. Then $0=-PL^2/16+C_1$, giving $C_1=PL^2/16$. The support can rotate, so setting the slope there to zero would impose a different model.
:::
:::

:::theorem Midspan displacement
Under these assumptions the greatest downward deflection is $\delta=PL^3/(48EI)$ at midspan.
:::

:::proof
Integrate once more. The left support gives zero additive constant, so $EI\,v=PL^2x/16-Px^3/12$. At $x=L/2$ this is $PL^3(1/32-1/96)=PL^3/48$. The slope is positive to the left of the centre and the right side mirrors the left. The centre is therefore the maximum.
:::

## Numbers with different prefixes

:::example The reference span
Use 6 m, 15 kN and $EI=15$ MN·m². Find the middle displacement.
:::solution
In compatible units $P=15000$ N and $EI=15000000$ N·m². Then $15000(216)/(48\times15000000)=0.0045$ m, which is 4.5 mm.
:::
:::

:::widget sag
span: 6
load: 15
ei: 15
caption: Leave load and rigidity unchanged. Move the span from 3 to 6 m and compare the two bars. The drawing magnifies the deflection by the factor shown, which may change for large deflections.
:::

:::example Double the span
A 3 m beam gives what fraction of the reference displacement?
:::solution
The ratio is $(3/6)^3=1/8$. Its deflection is 0.5625 mm. Doubling back to 6 m produces eight times the displacement under this fixed point load.
:::
:::

:::quiz
Which condition comes from symmetry?
- [x] Zero slope at the centre
- [ ] Zero moment at the centre
- [ ] Zero rotation at the left support
:::solution
Reflection reverses the slope. At the mirror line a smooth slope must equal its own negative.
:::
:::

## Pair a span decision with a section decision

:::example Hold the displacement fixed
Increase span from 6 m to 9 m at the same point load. What stiffness multiplier preserves the original deflection?
:::solution
The span term changes by $(9/6)^3=3.375$. Multiply $EI$ by the same factor. For a fixed-width rectangle with constant $E$, increasing depth by 1.5 provides that multiplier in the mathematical model.
:::
:::

:::warning Keep the loading model fixed
Removing a line of posts usually changes the load path as well as the span. A distributed floor load changes its total as the supported length grows. The point-load formula cannot be transferred wholesale to the market proposal.
:::

:::history
Navier’s 1826 lectures addressed [beam systems](https://www.cambridge.org/core/books/abs/history-of-the-theory-of-structures-in-the-nineteenth-century/beam-systems/818789D94EDC73B99C66CCBE5021E335), including beams continuous over several supports. In such beams the compatibility of displacements helps determine reactions.
:::

In [[soil/settlement]] the supports themselves can move. Keep that component separate from bending displacement.

:::summary
- A second derivative links displacement to moment.
- The centre slope vanishes by symmetry.
- For a central point load, deflection scales with span cubed.
- Support motion and bending are distinct contributions.
:::

## Exercises

:::exercise A reaction {level=1 check="6"}
A 12 kN force acts at midspan. Give the left reaction in kN.
:::solution
Each side receives $12/2=6$ kN.
:::
:::

:::exercise Convert displacement {level=1 check="3.2"}
Convert 0.0032 m to millimetres.
:::solution
Multiply by one thousand to obtain 3.2 mm.
:::
:::

:::exercise Double the load {level=1 check="9"}
The reference deflection is 4.5 mm under 15 kN. Find the deflection in mm under 30 kN in the same linear model.
:::solution
Deflection is proportional to force, so $2(4.5)=9$ mm.
:::
:::

:::exercise Twice the rigidity {level=2 check="2.25"}
At unchanged span and load, what deflection in mm results from doubling the reference $EI$?
:::solution
The denominator doubles, so $4.5/2=2.25$ mm.
:::
:::

:::exercise Another span {level=2 check="2"}
With 12 kN, a 4 m span and $EI=8$ MN·m², find the deflection in mm.
:::solution
The ratio of kN to MN contributes a factor of one thousandth, cancelled by converting metres to mm. Thus $12(64)/(48\times8)=2$ mm.
:::
:::

:::exercise A scaling test {level=2 check="27"}
At fixed $P$ and $EI$ a span grows from 3 m to 9 m. Give the displacement multiplier.
:::solution
The length factor is three, so the displacement factor is $3^3=27$.
:::
:::

:::exercise Quarter point {level=3}
Find the ratio of displacement at $L/4$ to the displacement at midspan.
:::hint
Use the integrated curve, before substitution of the midpoint.
:::
:::solution
Substitute $x=L/4$ into the half-span expression. The coefficient of $PL^3/EI$ is $1/64-1/768=11/768$. Divide by $1/48$ to get $11/16$.
:::
:::

:::exercise A moving reference {level=3}
Both supports settle by 3 mm without changing their relative level. The beam bends 4.5 mm relative to the support line. Distinguish the two displacement readings at midspan.
:::hint
Draw the support line before and after settlement.
:::
:::solution
Relative to the translating support line the deflection remains 4.5 mm. Relative to an external fixed datum the downward movement is $3+4.5=7.5$ mm.
:::
:::
