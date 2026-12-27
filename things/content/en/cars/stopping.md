Two frames of an animation show a car at the same marker. In the second run its speed is twice as high. Both runs use the same delay before slowing begins and the same rate of slowing. Will the second car stop at twice the distance, four times the distance, or somewhere between?

Use the Lab as a thought experiment. Imagine a clock that starts at the marker. For a short interval the speed stays at its initial value. It then drops in a straight line on a speed–time graph until the car comes to rest. The total distance is the area of a rectangle plus a triangle.

## Separate the two intervals

:::definition Delay distance
The **delay distance** is the distance travelled before the model begins to reduce speed. For initial speed $v$ in metres per second and delay $t_d$ in seconds, it is $vt_d$. The delay is an input chosen for the calculation.
:::

:::definition Deceleration magnitude
The **deceleration magnitude** $a$ here is the positive number of metres per second lost in each second of braking. During that stage the signed acceleration along the direction of travel is $-a$. Assume $a$ stays constant until the stop.
:::

:::theorem A rectangle and a triangle
For $v>0$ and $a>0$, the braking stage lasts $v/a$ seconds. The distance from the marker to rest is $vt_d+v^2/(2a)$.
:::

:::proof
Losing $a$ units of speed each second takes $v/a$ seconds to remove the initial speed. The speed falls uniformly to zero, so its average over that interval is $v/2$. Multiply this average by the braking time to obtain the triangle area. Add the distance covered during the preceding delay.
:::

$$
t_{\rm total}=t_d+\frac{v}{a},\qquad d_{\rm total}=vt_d+\frac{v^2}{2a}
$$

:::example Convert the speed first
The animation starts at 60 km/h. How far does the car move in its first second if the delay lasts that long?
:::solution
One kilometre is 1,000 m and an hour is 3,600 s. Thus $v=60/3.6=50/3$ m/s. The first second accounts for about 16.67 m before any speed has been lost.
:::
:::

:::widget stopping
title: Why does stopping distance grow so fast?
speed: 60
wait: 1
decel: 5
caption: Keep the delay at 1 s and deceleration at 5 m/s². Play the 60 km/h case and locate the boundary between the blue and orange segments. Choose Compare and change speed to 120 km/h. The whole strip rescales, so compare the metre readings.
:::

:::example Complete the first run
How far and for how long does the first car travel under braking?
:::solution
Starting at $50/3$ m/s and losing 5 m/s each second gives a braking time of $10/3$ s. The distance is $(50/3)^2/10\approx27.78$ m. With the delay, the complete run lasts about 4.33 s and covers 44.44 m using unrounded values.
:::
:::

## Why a square appears

:::example Double the speed
Compare the second run with the first. What happens to the complete distance?
:::solution
The delay rectangle doubles to about 33.33 m. The triangle doubles in height and base, becoming four times as large at about 111.11 m. The total is about 144.44 m. Its ratio to the original total is 3.25.
:::
:::

:::quiz
At fixed speed and deceleration, only the delay is doubled. Which part doubles?
- [x] Distance before braking
- [ ] Distance under braking
- [ ] Both distances
:::solution
The car reaches the braking stage with the same speed in both runs. Only the rectangle gets wider.
:::
:::

:::example Change a different input
With initial speed 90 km/h and delay 0.8 seconds, what does raising the toy model’s deceleration from 4 to 8 m/s² change?
:::solution
The initial speed is 25 m/s. The delay distance remains 20 m. The braking distance falls from $625/8=78.125$ m to $625/16=39.0625$ m. Halving the braking part leaves the original delay distance intact.
:::
:::

:::warning A classroom comparison only
These values describe a prescribed motion on a diagram. They cannot establish a following distance or predict a particular stop. Real conditions include varying responses, gradients, tyres, surface conditions and changing braking forces. See [The Highway Code on vehicle control and stopping](https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158) for the distinction between this arithmetic and road guidance.
:::

:::history A motor car patent (1886)
In January 1886 [Carl Benz applied for a patent](https://group.mercedes-benz.com/company/tradition/company-history/1885-1886.html) for a vehicle powered by a gas engine. Once propulsion could sustain speed, a complete account of a journey also had to explain how the vehicle lost that speed.
:::

The prescribed deceleration hides the interaction between the tyre and the road. In [[cars/abs]] two speed readings let us look at that contact more closely.

:::summary
- Divide km/h by 3.6 for m/s.
- Keep the delay and braking stages separate.
- Braking distance grows with speed squared at constant deceleration.
- Use unrounded intermediate values.
:::

## Exercises

:::exercise Unit change {level=1 check="25"}
Convert 90 km/h to metres per second.
:::solution
Divide $90/3.6=25$ m/s.
:::
:::

:::exercise Delay rectangle {level=1 check="12"}
At 15 m/s for 0.8 seconds, what distance in metres is covered?
:::solution
The rectangle has area $15(0.8)=12$ m.
:::
:::

:::exercise Braking time {level=1 check="4"}
From 20 m/s, lose 5 m/s every second until stationary. How many seconds does this take?
:::solution
Divide $20/5=4$ seconds.
:::
:::

:::exercise Triangle area {level=2 check="40"}
A speed of 20 m/s falls uniformly to zero in 4 s. Give the distance in metres.
:::solution
The average is 10 m/s for four seconds, or 40 m.
:::
:::

:::exercise Two stages {level=2 check="87.5"}
On paper start at 25 m/s, wait 1 s and slow at 5 m/s². Find total distance in metres.
:::solution
Add $25(1)+625/10=87.5$ m.
:::
:::

:::exercise Recover the delay effect {level=2 check="5"}
At 20 m/s, an extra 0.25 s passes before the same braking trace begins. How many additional metres appear?
:::solution
Only the first part grows, by $20(0.25)=5$ m.
:::
:::

:::exercise Equal parts {level=3}
For the graph with a 1.5 s delay and 5 m/s² deceleration, find the positive initial speed at which the two areas match.
:::hint
The equation also has a zero-speed solution. Exclude it.
:::
:::solution
Set $1.5v=v^2/10$ and divide by $v>0$ to obtain 15 m/s. Both areas then represent 22.5 m.
:::
:::

:::exercise Recover a ratio {level=3}
A run has a delay distance equal to one quarter of its total. At twice the speed and identical other inputs, what multiple of the original total appears?
:::hint
Weight the two scaling factors by the original shares.
:::
:::solution
Give the original total one unit. The delay contributes $2(1/4)=1/2$ after doubling, while braking contributes $4(3/4)=3$. The result is 3.5 times the original.
:::
:::
