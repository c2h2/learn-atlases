Stand a few steps from a long wall. A listener alongside hears a direct wave and a second copy that has visited the wall. If they arrive almost together, a change in tone colour can be more obvious than a separate echo. Geometry tells us where to look for the change.

## Unfold the path

:::definition Image source {#def-image}
For **specular reflection** at a flat wall, the incident and outgoing rays make equal angles with the wall normal. Place an **image source** as far behind the wall as the real source is in front. A straight line from the image to the receiver crosses the wall at the reflection point.
:::

Our source S and receiver R are both $h$ metres from the wall. Their separation parallel to the wall is $g$ metres. The reflection point is midway along that span. The unfolded path crosses a perpendicular distance of $2h$. Take the speed of sound in air to be $c=343$ m/s throughout.

:::theorem The extra distance {#the-length}
The reflected length is $L=\sqrt{g^2+4h^2}$. The delay relative to direct sound is $\tau=(L-g)/c$.
:::

:::proof
Mirroring preserves the length from the source to the wall. In the unfolded drawing, the two segments become the hypotenuse of one right triangle with legs $g$ and $2h$. Subtract the direct length $g$, then divide by speed to convert the remaining distance to time.
:::

:::widget reflection
gap: 4.0
wall: 3.0
caption: Keep the separation at 4 m and move both points away from the wall. Watch the extra path grow. Set the wall distance to 3 m and move the points farther apart. Which way does the first dip move?
:::

:::example Arrival times
Use the initial values 4 m apart and 3 m from the wall. When does each wave arrive after emission?
:::solution
The direct path takes $4/343$ seconds, or about 11.66 ms. The reflected length is $\sqrt{52}\approx7.21$ m, giving 21.02 ms. Subtraction gives a delay of about 9.36 ms.
:::
:::

:::quiz
With fixed separation, what changes as both points move closer to the wall?
- [x] The reflected path gets shorter
- [ ] The direct path gets shorter
- [ ] The speed of sound increases
:::solution
Only the perpendicular leg of the unfolded triangle shrinks.
:::
:::

## Two copies of a sinusoid

:::definition Phase from delay {#def-phase}
A delay of $\tau$ seconds makes a wave of frequency $f$ lag by $f\tau$ cycles. The corresponding phase lag is $2\pi f\tau$ radians. Assume the wall returns pressure with no extra phase change. Then a half-cycle lag puts a positive crest against a negative trough.
:::

:::example The first dip
Find the lowest positive frequency with opposite phases in the initial setup.
:::solution
Set $f\tau=1/2$. With $\tau\approx0.00936$ s, the first dip is at $1/(2\tau)\approx53.4$ Hz. Retain unrounded path lengths when checking the display.
:::
:::

Another whole cycle of lag repeats the same relationship. Dips lie at odd multiples of $1/(2\tau)$ and peaks at whole multiples of $1/\tau$. The regular spacing of peaks and dips gives this effect its name, **comb filtering**.

:::example Predict the next turn
If a second path lags by 5 ms, where are the first two dips and the peak between them?
:::solution
The delay is 0.005 s. A lag of half, one and one and a half cycles occurs at 100, 200 and 300 Hz respectively. The peak is at 200 Hz.
:::
:::

:::example Can sound vanish?
Direct pressure amplitude is 1 unit and reflected amplitude is 0.6 units. Find the amplitudes at an opposition and a reinforcement.
:::solution
At opposite phases the two amplitudes subtract to give 0.4. At equal phases they add to 1.6. Even the deepest dip retains one quarter of the maximum amplitude.
:::
:::

:::warning A rigid mirror is an approximation
Different path lengths already weaken the reflected wave by spreading. A finite wall can scatter sound around its edges, and its surface can absorb energy or shift phase. Multiple boundaries supply other paths. Treat the lab’s first dip as a two-path prediction.
:::

:::quiz
Which condition permits complete cancellation at one frequency?
- [ ] A wall of any material
- [ ] A delay of one period
- [x] Equal amplitudes and opposite phases
:::solution
Each pressure sample must have an equal and opposite partner for the sum to vanish throughout the cycle.
:::
:::

:::history From geometry to artificial rooms
The image-source construction also appears in research on [multichannel reverberation](https://www.ee.columbia.edu/~dpwe/papers/StautP82-reverb.pdf). A simulated room can place delayed copies of a source at times calculated from its dimensions.
:::

## Where this leads

When the number of reflections becomes large, follow the remaining energy in [[rooms/decay]].

:::summary
- Mirror the source to replace two reflected segments with one straight line.
- Divide excess length by wave speed to get relative delay.
- Half a cycle of lag gives the first dip if the wall adds no phase shift.
- The depth of a dip depends on the two pressure amplitudes.
:::

## Exercises

:::exercise Image distance {level=1 check="6"}
Both points are 3 m from the wall. How many metres separate the image and receiver in the direction normal to the wall?
:::solution
The image lies 3 m behind the wall and the receiver 3 m in front, totalling 6 m.
:::
:::

:::exercise A right triangle {level=1 check="5"}
Set separation to 3 m and wall distance to 2 m. Find the reflected length in metres.
:::solution
The legs are 3 and 4 m, so the hypotenuse is 5 m.
:::
:::

:::exercise Detour {level=1 check="2"}
In the preceding setup, how many extra metres does the reflected wave travel?
:::solution
Subtract the direct 3 m from the reflected 5 m to obtain 2 m.
:::
:::

:::exercise Delay in milliseconds {level=2 check="10"}
The path difference is 3.43 m. Find delay in milliseconds.
:::solution
Division by 343 gives 0.010 s, or 10 ms.
:::
:::

:::exercise First dip {level=2 check="125"}
Find the first dip in Hz for a delay of 4 ms and no added phase shift.
:::solution
Use $1/(2\times0.004)=125$ Hz.
:::
:::

:::exercise Spacing {level=2 check="250"}
In the preceding setup, what is the spacing in Hz between successive dips?
:::solution
One further cycle requires $1/0.004=250$ Hz.
:::
:::

:::exercise Locate a wall {level=3}
The points are 8 m apart. A reflection has 2 m of extra travel. How far is each point from the wall under the equal-distance assumption?
:::hint
Find the full reflected length first.
:::
:::solution
The hypotenuse is 10 m. Its other leg is $\sqrt{10^2-8^2}=6$ m. Divide by two to obtain 3 m.
:::
:::

:::exercise Two kinds of phase {level=3}
A surface reverses pressure polarity. What happens at the earlier half-cycle dip frequency if the two amplitudes are equal?
:::hint
Add propagation phase and reflection phase.
:::
:::solution
The surface adds another half cycle of relative phase. The two changes sum to one cycle, so the waves now reinforce and the resulting amplitude doubles relative to one wave.
:::
:::
