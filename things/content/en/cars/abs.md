A wheel-speed sensor reports that a wheel has almost stopped turning. The vehicle is still moving quickly. At that instant an anti-lock braking system, or ABS, may briefly reduce the pressure at the brake on that wheel. Why would releasing some braking effort help a vehicle that needs to slow down?

Start by separating two motions. The centre of the wheel moves forward with the car. The tyre also turns about that centre. At the bottom of the wheel the turning motion carries tread backwards relative to the hub. Whether those two motions cancel tells us about sliding.

## Compare two speed readings

:::definition Tread speed
For a wheel with effective rolling radius $r$ and angular speed $\omega$ in radians per second, the **tread speed** $u=r\omega$ describes the circumferential motion relative to the hub. Let $v$ denote the vehicle’s forward speed relative to the road.
:::

:::definition Braking slip
In this braking model the **slip fraction** is the difference between vehicle and tread speeds divided by vehicle speed. Use positive $v$ and $0\leq u\leq v$. The slider displays a percentage, so enter 20 to represent a fraction of 0.20.
:::

$$
s=\frac{v-u}{v}
$$

:::theorem Separate rolling and sliding
For this rigid-wheel picture the circumferential speed is $u=v(1-s)$ and the speed of the bottom point relative to the road is $v-u=vs$.
:::

:::proof
At the bottom point take forward as positive. The translation contributes $v$, while rotation contributes $-u$. Their sum is $v-u$. Multiplying the definition of slip by $v$ gives that same sum, and rearranging recovers $u$.
:::

:::example Watch a single instant
At road speed 20 m/s the wheel tread moves at 16 m/s relative to the hub. How much slip is present?
:::solution
The difference is $20-16=4$ m/s. Divide by the vehicle speed to get $4/20=0.20$, or 20%. The wheel can still be turning while sliding occurs.
:::
:::

:::widget abs
title: Why do anti-lock brakes release pressure?
speed: 20
slip: 20
caption: Press Play at 20 m/s. Sweep slip from zero to 100% and compare wheel motion with the moving road marks. Use Compare at 16% and then raise slip to 58%. Track both the orange point on the curve and the sliding speed.
:::

:::example Lock the illustrated wheel
At 100% slip, does the vehicle stop?
:::solution
With $s=1$ the tread speed becomes zero but the vehicle speed remains the selected 20 m/s. The tyre slides at the full vehicle speed. A stopped wheel by itself cannot establish a stopped vehicle.
:::
:::

## Read a deliberately invented curve

The diagram assigns a dimensionless coefficient $\mu$ to each slip setting. Think of it as the magnitude of the longitudinal tyre force divided by the normal force in this toy model. Its rising branch uses $x=s/0.16$ and $\mu=0.9(2x-x^2)$ up to $s=0.16$. A straight line then falls from 0.90 at 16% slip to 0.58 at full lock.

:::example Halfway along the rising branch
What does the model curve give at 8% slip?
:::solution
Here $x=0.08/0.16=0.5$. Substitution gives $0.9(1-0.25)=0.675$. This exceeds the model’s fully locked value even though the wheel is still rotating.
:::
:::

:::example Halfway down the straight branch
Compare the readings at 16% and 58% slip with the vehicle at 20 m/s.
:::solution
At 16% the graph gives 0.90 and sliding is 3.2 m/s. At 58% the marker is halfway from 16% to 100%. The coefficient is halfway between the endpoints, 0.74, while sliding has risen to 11.6 m/s.
:::
:::

:::quiz
On the falling branch of this curve, what happens as the wheel turns more slowly at fixed vehicle speed?
- [ ] Slip decreases.
- [x] Slip increases while the plotted coefficient decreases.
- [ ] Vehicle speed must become zero.
:::solution
The speed difference grows as the tread slows. On this branch the plotted coefficient falls towards its locked-wheel value.
:::
:::

A controller can use wheel-speed signals to detect a tendency towards lock. Reducing brake pressure lets the road force spin that wheel back up. The controller can then build pressure again and use fresh measurements to decide what comes next. This repeated response to the measured motion is feedback.

:::warning The peak belongs to this drawing
The invented curve supplies no target slip for a real tyre. It omits lateral force, changing loads and road conditions. The animation sets slip directly and contains no controller. ABS can help retain steering control, and [the UK Highway Code, Rule 120](https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158) cautions against assuming a shorter stop.
:::

:::history Electronic wheel control (1978)
[Bosch’s account of ABS](https://www.bosch-mobility.com/en/solutions/braking-systems/antilock-braking-system/) dates production of its electronically controlled four-wheel passenger-car system to 1978. Its description connects wheel sensors, a control unit and hydraulic valves.
:::

In [[cars/regen]] we return to a slowing vehicle and ask how much of its motion can be turned into stored energy.

:::summary
- State the frame of reference for each speed.
- Divide the speed difference by positive vehicle speed.
- Read the curve as a model with specified endpoints.
- A feedback controller uses measurements to revise its action.
:::

## Exercises

:::exercise First slip reading {level=1 check="10"}
If $v=20$ and $u=18$ m/s, give slip as a percentage.
:::solution
Divide the 2 m/s difference by 20 to get 10%.
:::
:::

:::exercise Sliding speed {level=1 check="5"}
A car travels at 25 m/s with 20% model slip. Find the sliding speed in m/s.
:::solution
Multiply $25(0.2)=5$ m/s.
:::
:::

:::exercise Tread reading {level=1 check="12"}
At $v=15$ m/s and 20% slip, find $u$ in m/s.
:::solution
The remaining fraction is 0.8, giving $15(0.8)=12$ m/s.
:::
:::

:::exercise Angular speed {level=2 check="40"}
With rolling radius 0.3 m and $u=12$ m/s, find angular speed in rad/s.
:::solution
Divide $u$ by $r$ to get $12/0.3=40$ rad/s.
:::
:::

:::exercise Interpolate {level=2 check="0.82"}
Give the model coefficient at 37% slip.
:::solution
The fraction of the straight branch is $(37-16)/(100-16)=1/4$. Subtract $0.32/4$ from 0.90 to obtain 0.82.
:::
:::

:::exercise Unit mismatch {level=2}
A speed display reads 72 km/h and a tread trace reads 16 m/s. What slip fraction follows?
:::solution
Convert 72 km/h to 20 m/s before subtracting. The fraction is $(20-16)/20=0.2$.
:::
:::

:::exercise An ambiguous graph reading {level=3}
Can a coefficient of 0.74 identify one unique slip on this graph? Explain without solving a quadratic.
:::hint
Draw a horizontal line through 0.74.
:::
:::solution
The rising branch passes continuously from zero to 0.90, so it passes 0.74. The falling branch also reaches 0.74 at 58%. A coefficient alone misses which side of the peak applies.
:::
:::

:::exercise Near rest {level=3}
A speed difference of 0.1 m/s is observed first at 20 m/s and later at 0.5 m/s. Compare the two computed percentages. What fails at rest?
:::hint
Keep the numerator fixed and vary the denominator.
:::
:::solution
The percentages are 0.5% and 20%. The same absolute discrepancy looms large when the denominator shrinks. At zero vehicle speed the ratio is undefined, which is one reason to limit this illustration to positive speeds.
:::
:::
