Two slices of potato go into the same hot bath. Each wide face quickly becomes hot. Inside, a thermometer near the middle of the thick slice hardly moves. A single number for the whole slice misses the part that makes the two pieces different.

## Take a walk through a slice {#section-1}

::: definition Temperature profile {#centre-1}
A **temperature profile** records temperature at many positions at the same instant. Along the bottom of this graph, the left and right ends are opposite faces. The middle is the centre of the slice. Moving to the right means moving through the food.
:::

Start both slices uniformly at 20 °C. At the first instant hold their two faces at 90 °C. Treat the faces as so wide that heat entering through the narrow edges can be ignored. Each layer warms by contact with its neighbours. The water outside maintains the prescribed face temperature in this idealisation.

::: example A hidden distance {#ex-centre-1}
Where is the centre of each slice if their thicknesses are 10 and 20 mm?
::: solution
The nearest heated face is 5 mm away in the first case and 10 mm in the second. The graph places both centres at the same horizontal position because it measures fractions of the full thickness.
:::
:::

::: widget centre
thick: 20
time: 120
caption: At 120 seconds read both centre dots. Save that state with Compare. Keep 20 mm selected and advance to 480 seconds. Compare the new blue centre reading with the saved 10 mm reading.
:::

::: example Read the two curves {#ex-centre-2}
How much do the centre temperatures differ at 120 seconds?
::: solution
The 10 mm centre reads about 73.0 °C and the 20 mm centre about 31.8 °C. Their gap is roughly 41.2 degrees, even though their surface temperatures agree exactly.
:::
:::

## Why a square appears {#section-2}

::: definition Thermal diffusivity {#centre-2}
The **thermal diffusivity** $\alpha$ describes how quickly temperature variations spread through a material. Its units are area per time. The diagram uses an illustrative constant $0.14$ square millimetres per second throughout the slice.
:::

::: intuition
A thicker slice has more material per unit face area to warm. It also spreads a given temperature difference over a longer path. Doubling both the amount to warm and the travel distance gives an intuition for a fourfold change in time.
:::

::: theorem Matching diffusion profiles {#centre-3}
For the same starting and face temperatures the ideal profiles match at equal values of $\alpha t/d^2$, where $d$ is full thickness. For identical material this gives the following time ratio.
:::

$$
\frac{t_2}{t_1}=\left(\frac{d_2}{d_1}\right)^2.
$$

::: proof
In the diffusion equation, the rate of temperature change is $\alpha$ times the curvature of the temperature profile. Stretch the thickness by a factor $k$. At matching relative depths the slope scales by $1/k$ and its rate of change in space scales by another $1/k$. To follow the same profile changes at the reduced rate, the time scale must grow by $k^2$.
:::

::: example Back to the saved reading {#ex-centre-3}
When does the thicker centre match the thinner one at 120 seconds?
::: solution
The ratio is $(20/10)^2=4$. At $4\times120=480$ seconds the blue centre reads 73.0 °C. Each corresponding position across the old orange and new blue profiles matches too.
:::
:::

::: quiz
What do two overlapping curves at the same instant mean when the materials and boundary conditions agree and thicknesses are equal?

- [ ] Heat flows only from the left
- [x] Both profiles have the same temperature at corresponding positions
- [ ] The centre must be at 90 °C
::: solution
The whole curves coincide by symmetry between the slices. The centre can still be much cooler than a face.
:::
:::

## Where to use the prediction {#section-3}

::: example One uneven cut {#ex-centre-4}
A nominal 10 mm batch includes a 12 mm slice. How much longer would that slice need to reach the same centre reading in the model?
::: solution
The factor is $1.2^2=1.44$. A 20% thickness difference has become a 44% time difference. Cutting to a consistent thickness reduces this source of variation.
:::
:::

::: warning
The bath can cool, surfaces can dry and liquid can circulate inside real food. Never use this diagram to choose a safe cooking time. Follow [food safety guidance](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety) and check actual internal temperatures with a food thermometer.
:::

::: history A theory of heat flow (1822)
Joseph Fourier published his analytical theory of heat. Its treatment of diffusion explains why the centre of a thick slice responds slowly.
:::

::: summary
- A profile is a snapshot in space.
- The graph uses relative depth.
- Two heated faces give a symmetric profile here.
- Compare matching centre readings at times proportional to thickness squared.
- Check the boundary conditions before applying the rule.
:::

## Exercises {#exercises}

::: exercise {#try-centre-1 level=1 check="8"}
How many millimetres from the nearest face is the centre of a 16 mm slice?
::: solution
Half the thickness gives 8 mm.
:::
:::

::: exercise {#try-centre-2 level=1 check="9"}
Triple the thickness. By what factor does the matching time change?
::: solution
Square three to get nine.
:::
:::

::: exercise {#try-centre-3 level=1 check="30"}
A 10 mm slice takes 120 s to reach a model reading. How many seconds would 5 mm need?
::: solution
Halving the thickness divides time by four, giving 30 s.
:::
:::

::: exercise {#try-centre-4 level=2 check="270"}
Match the same reading at 15 mm. Find the time in seconds.
::: solution
Multiply $120\times1.5^2=270$.
:::
:::

::: exercise {#try-centre-5 level=2 check="20"}
At fixed material, the matching time is four times that for 10 mm. Find the thickness in millimetres.
::: solution
The thickness ratio is $\sqrt{4}=2$, giving 20 mm.
:::
:::

::: exercise {#try-centre-6 level=2 check="0.168"}
Evaluate $\alpha t/d^2$ for 10 mm at 120 seconds.
::: solution
Use $0.14\times120/100=0.168$. The units cancel.
:::
:::

::: exercise {#try-centre-7 level=3}
A second material has twice the diffusivity and twice the thickness. Find its time factor.
::: hint
Keep the dimensionless group fixed.
:::
::: solution
The square of thickness contributes a factor four, while diffusivity divides that by two. The second material needs twice the time.
:::
:::

::: exercise {#try-centre-8 level=3}
Two wide faces are hot in the diagram. Suppose one is perfectly insulated instead. Where would you expect the coolest point during warming?
::: hint
Imagine reflecting the slice across the insulated boundary.
:::
::: solution
Two mirrored copies form a double-thickness slice with heated outer faces. Its centre is the original insulated face, the point furthest from the heat supply.
:::
:::
