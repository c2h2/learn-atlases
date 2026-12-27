A hydraulic jack has a small piston under the pump handle and a much larger piston under the load. One long push at the pump may move the load only a few millimetres. Why is such a short movement useful? Trace what the liquid passes from one piston to the other and keep track of both force and distance.

## A push spread over an area

:::definition Pressure on a piston {#def-pressure}
A perpendicular force $F$ spread uniformly over area $A$ produces **pressure** $p=F/A$. One pascal (Pa) equals one newton per square metre. We use the pressure increase above the common atmosphere acting on the outer faces of both pistons.
:::

Pascal’s principle says that an applied pressure change is transmitted throughout a confined fluid at rest. In this slow-motion model, neglect the pressure differences due to elevation, resistance to flow and piston friction. The two faces then experience the same added pressure. A larger surface has more area for that pressure to act on.

:::example A small face
Apply 50 N to a piston of area 2 square centimetres. What additional pressure reaches the other side?
:::solution
One square centimetre is $10^{-4}$ square metres. Divide 50 N by $0.0002$ square metres to get 250000 Pa, or 250 kPa. The area conversion matters because the length conversion is squared.
:::
:::

:::definition Area ratio {#def-gain}
Let $r=d_2/d_1$ be the ratio of output to input diameter. A circular piston has area $\pi d^2/4$, so the **area ratio** $G=A_2/A_1$ is $r^2$. This is the ideal hydraulic force gain for the two cylinders.
:::

:::example A threefold diameter
The output piston has three times the diameter of the 2 square centimetre input. What force balances the liquid pressure there?
:::solution
Its area is $3^2\times2=18$ square centimetres. Multiply $0.0018$ square metres by 250000 Pa to get 450 N. That is nine times the original push.
:::
:::

:::quiz
The output diameter doubles while input force and input diameter stay fixed. What happens to the ideal output force?
- [x] It quadruples
- [ ] It doubles
- [ ] It halves
:::solution
The added pressure stays fixed and acts on four times the original output area.
:::
:::

## Find the missing distance

:::theorem Force and travel trade places {#the-transfer}
For incompressible liquid with no leakage, the output force and displacement magnitudes satisfy $F_2=GF_1$ and $s_2=s_1/G$ in a slow, ideal stroke. Hence $F_2s_2=F_1s_1$.
:::

:::proof
Equal pressure gives $F_1/A_1=F_2/A_2$. The advancing small piston displaces a volume $A_1s_1$. The large piston must make room for exactly that amount, so $A_2s_2=A_1s_1$. The area ratio multiplies force and divides travel. Their product, the work in a constant-force stroke, stays the same.
:::

:::widget jack
title: How can a small piston lift a big load?
ratio: 3
force: 50
stroke: 90
caption: Choose Compare at diameter ratio 3, force 50 N and travel 90 mm. Change only the ratio to 1, then to 5. Find the setting with the shortest output stroke and check the work. Set the input travel to zero. Which readings survive?
:::

:::example A complete push
At the initial settings, find the large piston’s travel and compare work on the two sides.
:::solution
Divide 90 mm by nine to obtain 10 mm. The input work is $50\times0.090=4.5$ J. The output work is $450\times0.010=4.5$ J. In both products the distances are in metres.
:::
:::

:::example A fractional ratio
Set the diameter ratio to 2.5. What happens to an 80 N input acting over 100 mm?
:::solution
The gain is 6.25. The output force is 500 N and the travel is 16 mm. The work is $500\times0.016=8$ J, equal to the 8 J input.
:::
:::

## How a jack keeps its progress

In a simple pair of directly connected cylinders, reversing the small piston would let the other piston return. A pumping jack adds a reservoir and one-way valves. One valve admits liquid to the pump during the return stroke. Another sends liquid towards the lifting cylinder during the pressure stroke and prevents reverse flow during refill. Repeated small deliveries accumulate under the load.

:::warning Separate the ideal cylinder from a complete jack
The figure covers the hydraulic stroke alone. A real handle provides additional leverage. Seals have friction, trapped gas can compress and fluid may leak. The calculated force describes an ideal balance. It cannot establish a machine’s rated lifting capacity.
:::

:::quiz
A piston supports a steady force and stays still. How much mechanical work does it deliver during that time?
- [ ] Force times area
- [ ] Pressure divided by area
- [x] Zero
:::solution
With zero displacement, the product of force and distance is zero.
:::
:::

:::history A press with unequal pistons (1795)
Joseph Bramah patented a hydraulic press in 1795. [Sheffield Museums](https://sheffieldmuseums.org.uk/whats-on/bramah-press) preserves a later example. Its useful force follows from the area relationship in [Pascal’s principle](https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics).
:::

## Where this leads

See how height and motion change pressure in [[water/siphon]].

:::summary
- The added pressure is transmitted through a confined liquid.
- The force gain equals the squared diameter ratio.
- The two pistons sweep equal volumes in an ideal stroke.
- More output force comes with proportionally less travel.
:::

## Exercises

:::exercise Diameter to area {level=1 check="16"}
What is the area ratio for an output diameter four times the input diameter?
:::solution
Square four to get 16.
:::
:::

:::exercise Find force {level=1 check="300"}
The area ratio is 4 and the input force is 75 N. Find output force in newtons.
:::solution
Multiply 75 by four to get 300 N.
:::
:::

:::exercise Find travel {level=1 check="20"}
The area ratio is 4 and input travel is 80 mm. Give output travel in millimetres.
:::solution
Divide 80 by four to get 20 mm.
:::
:::

:::exercise Calculate pressure {level=2 check="50000"}
A force of 50 N acts over 0.001 square metres. Give the added pressure in pascals.
:::solution
Use $50/0.001=50000$ Pa.
:::
:::

:::exercise Stroke work {level=2 check="6"}
An input force of 60 N acts through 100 mm. How many joules enter?
:::solution
Convert 100 mm to 0.1 m. Then $60\times0.1=6$ J.
:::
:::

:::exercise Recover diameter {level=2 check="5"}
What diameter ratio gives an ideal force gain of 25?
:::solution
Take the positive square root of 25 to get 5.
:::
:::

:::exercise Repeated deliveries {level=3}
An ideal pump sends a full 90 mm stroke through a diameter ratio of 3 each time. How many strokes raise the output by 70 mm with perfect check valves?
:::hint
Find the advance due to one delivered volume.
:::
:::solution
Each stroke advances the output $90/9=10$ mm. Seven such volumes accumulate to move it 70 mm.
:::
:::

:::exercise Look for a loss {level=3}
An actual mechanism takes 80 N through 100 mm and delivers 400 N through 16 mm. Compare the input and output work and find the efficiency.
:::hint
Convert both distances to metres before multiplying.
:::
:::solution
Input work is 8 J and output work is 6.4 J. The efficiency is $6.4/8=0.80$, or 80%. These readings alone cannot identify which part dissipated the missing 1.6 J.
:::
:::
