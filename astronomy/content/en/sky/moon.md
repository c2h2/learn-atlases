A thin Moon stands above the western horizon after sunset. You can sometimes make out the rest of its round disc in much fainter light. Has something covered part of the Moon, or could two observers see different illuminated fractions at the same instant?

Put a ball near a lamp in a dark room. Hold the lamp fixed, walk around the ball and watch the edge of the bright part curve. In the sky sunlight is almost parallel at the Moon, so one hemisphere is ordinarily lit. The view changes as the directions to the Sun and to the observer separate.

## Two views of one sphere

:::definition Phase angle
The **phase angle** $\alpha$ is the angle at the Moon between the directions to the Sun and Earth. At full Moon the directions almost coincide. At new Moon they are nearly opposite.
:::

:::definition Synodic month
The **synodic month** is the time for the phase to repeat, averaging about 29.53 days. The Moon orbits relative to distant stars in about 27.32 days. In the meantime Earth has also moved around the Sun.
:::

:::theorem Illuminated area in projection
For a spherical Moon illuminated by parallel rays, neglecting eclipses, the bright fraction of the visible disc is $f=(1+\cos\alpha)/2$. In a circular, coplanar model with angle $\theta$ measured from new Moon, $f=(1-\cos\theta)/2$.
:::

:::proof
The boundary between day and night is a great circle. Tilt it towards the observer and its projection becomes an ellipse. On each horizontal slice of the visible disc, the boundary moves away from the middle by $\cos\alpha$ times the half-width, with the sign chosen to enlarge the bright side at full Moon. The lit part therefore occupies the same fraction of every strip and of their sum.
:::

:::widget moon
title: Moon phase viewer
angle: 60
caption: Compare 60° with 300°. Check the illuminated fraction, which edge is lit and how much of the cycle has passed. Orientation is schematic and the two panels have different scales.
:::

:::example An early crescent
How much of the disc is sunlit at 60° from new Moon?
:::solution
The cosine is one half. Subtract it from one and halve again to get a quarter. The Moon has travelled only one sixth of a cycle in angle.
:::
:::

:::example The name of a quarter
In the uniform model, when is the first quarter and how much of the Moon looks bright?
:::solution
At 90° the elapsed time is $29.53/4\approx7.38$ days. The cosine vanishes, so half the disc is bright. The quarter describes the cycle elapsed.
:::
:::

## What a single photograph leaves out

:::example Recovering a phase
A photograph shows 75% of the disc illuminated. Is the next full Moon close?
:::solution
Solving $\cos\theta=1-2f=-0.5$ gives 120° or 240°. At 120° full Moon is about five days ahead. At 240° it was about five days ago. A second photograph shows which way the fraction is changing.
:::
:::

:::example A slower clock
Estimate the mean angular gain of the Moon over the Sun per day using the synodic month.
:::solution
A full phase cycle gains 360°. Divide by 29.53 days to get about 12.19° per day. This relative motion accounts for the changing time of moonrise, with additional variation from the local horizon geometry.
:::
:::

:::warning An eclipse is a separate alignment
Ordinary phases occur because the Moon’s own night side rotates into view. A lunar eclipse requires the Moon to enter Earth’s shadow. Its orbit is tilted by about 5° to Earth’s orbital plane, so most full Moons pass above or below the shadow. The phase viewer deliberately omits shadows cast by other bodies.
:::

:::quiz
What is constant in the model away from eclipses?
- [ ] The illuminated fraction seen from Earth
- [ ] The direction of the bright edge in every camera
- [x] The sunlit fraction of the entire sphere
:::solution
Parallel rays illuminate a hemisphere throughout the orbit. The visible part of that hemisphere changes.
:::
:::

:::history Earthrise from lunar orbit (1968)
From lunar orbit the Apollo 8 crew photographed Earth above the lunar horizon. Another vantage point turns Earth into a world with phases. Near new Moon, an observer on the Moon’s near side sees a nearly full Earth. Earthlight can softly illuminate the dark portion of a crescent Moon.
:::

## Where this leads

Compare a phase with the actual shadow of one body crossing another in [[planets/transit]].

:::summary
- The Sun usually lights one hemisphere.
- The disc’s bright fraction depends on viewing angle.
- An illuminated fraction alone rarely fixes the date in a cycle.
- Eclipses require an additional alignment.
:::

## Exercises

:::exercise {level=1 check="50"}
In the circular model, give the illuminated percentage at 270° from new Moon.
:::solution
Cosine is zero at 270°. Half the disc is lit, or 50%.
:::
:::

:::exercise {level=1 check="180"}
What angle in degrees from new Moon gives a full disc in the model?
:::solution
We need $\cos\theta=-1$, attained at 180°.
:::
:::

:::exercise {level=1}
Which is longer, a sidereal lunar month or a synodic month?
:::solution
The synodic month is longer. The Moon has to catch up with the Sun’s changing apparent direction after one stellar circuit.
:::
:::

:::exercise {level=2 check="75"}
Find the bright percentage at phase angle 60°, measured at the Moon.
:::solution
This is $\alpha$, so the fraction is $(1+0.5)/2=0.75$, or 75%.
:::
:::

:::exercise {level=2}
Compare the two phases having a bright fraction of one quarter.
:::solution
The orbital angles are 60° and 300°. Brightness area increases through the first and decreases through the second.
:::
:::

:::exercise {level=2}
The same face generally points towards Earth. Is its far side permanently dark?
:::solution
Near new Moon the far side faces the Sun. Rotation locked to orbital motion keeps a face towards Earth while sunlight reaches both faces over a month.
:::
:::

:::exercise {level=3}
Estimate a synodic period from the orbital periods 27.32 and 365.25 days, assuming common orbital sense.
:::hint
Subtract rates before inverting.
:::
:::solution
The relative rate in cycles per day is $1/27.32-1/365.25$. Its reciprocal gives about 29.53 days.
:::
:::

:::exercise {level=3}
Why might two photographs taken a week apart have the same lit fraction even if the Moon advances uniformly?
:::hint
Look for a symmetry of the cosine.
:::
:::solution
Choose dates equally spaced before and after full Moon. Cosine has the same value on both sides of 180°, so the fractions agree despite the advance.
:::
:::
