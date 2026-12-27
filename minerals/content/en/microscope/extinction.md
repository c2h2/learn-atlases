In a transmitted-light microscope a pale grain remains visible while the stage turns. Slide a second polarising filter into the path and the same grain disappears at four positions during one revolution. A straight trace in the grain points 15° away from a crosshair whenever it goes dark. What exactly does that 15° measure?

Keep two reference frames separate. The first polariser passes a fixed horizontal vibration. An analyser above the specimen passes the perpendicular vibration. The grain sits between them and turns with the stage. Both its visible trace and its internal vibration directions rotate together. The crosshairs stay fixed to the microscope.

## Two filters and a grain

:::definition Crossed polarisers
**Crossed polarisers** have transmission directions at right angles. In an ideal instrument without a specimen, light passed by the first cannot pass the second. A transparent anisotropic grain can change the polarisation state so that a component reaches the observer.
:::

:::definition Extinction
A grain is at **extinction** when it appears dark between crossed polarisers. For a simple transmitting birefringent section, an extinction position occurs when one of its two permitted vibration directions is parallel to the first polariser. Its perpendicular companion then lies parallel to the analyser.
:::

:::definition Extinction angle
An **extinction angle** is measured between a specified grain feature, such as a cleavage trace, and an appropriate optical vibration direction. Here we use the smaller angle to the nearest vibration direction, from 0° to 45°. Identifying which vibration is fast or slow would require more information.
:::

In the lab the orange line is the reference trace. Its angle from horizontal is the stage reading $s$. The dashed blue line indicates one vibration direction at $s+\alpha$, where $\alpha$ is a positive offset fixed in the grain. The second vibration direction is at right angles to the dashed one. These marks remain visible even when the simulated grain is dark.

:::theorem Four extinction positions
For a simple anisotropic section with nonzero transmission between its dark positions, extinction occurs whenever $s+\alpha$ is a multiple of 90°. There are four such stage readings in a full turn with the endpoint counted once.
:::

:::proof
When either vibration direction coincides with the first polariser, the incoming wave excites that direction alone. It acquires no component parallel to the crossed analyser. A quarter turn interchanges which of the two directions is excited. Repeating that step four times brings the grain back to its starting orientation.
:::

:::example The 15° offset
With a fixed positive offset of 15°, list the dark stage readings between 0° inclusive and 360° exclusive.
:::solution
The first multiple of 90° reached is 90° itself. Subtract 15° to obtain 75°. Adding successive quarter turns gives 165°, 255° and 345°. The trace stands 15° from a crosshair at each of these readings.
:::
:::

:::widget extinction
title: Extinction on a rotating stage
stage: 40
offset: 15
mode: 1
caption: Select grain type 1 and an offset of 15°. Visit 30°, 75° and 120° in order. Follow the orange point on the transmission graph as the grain goes bright, dark and bright again. Change to type 2 at 120° and rotate through a full turn.
:::

## The intensity between dark positions

The graph uses an ideal transparent plate with a half-wave relative delay at one wavelength. Under those assumptions the transmitted fraction after the analyser, relative to light entering the grain, is $\sin^2[2(s+\alpha)]$. For another delay the angular pattern acquires an extra intensity factor. The next chapter examines that factor.

:::example A bright setting
Evaluate the transmission at $s=30^\circ$ and $\alpha=15^\circ$. Compare it with the default stage reading of 40°.
:::solution
The vibration direction at the first setting makes 45° with the polariser. Twice that is 90°, whose squared sine is one. At 40° the vibration direction is 55°, giving $\sin^2 110^\circ\approx0.883$. Moving the stage 10° reduced the model transmission to 88.3%.
:::
:::

:::example Recover a smaller angle
A cleavage trace is aligned with the horizontal crosshair at a stage reading of 12°. The next extinction occurs at a reading of 82°. Find the smaller extinction angle.
:::solution
The measured stage difference is $82-12=70^\circ$. The other crosshair is 90° away. The trace lies only $90-70=20^\circ$ from it at extinction. Under our convention the extinction angle is 20°.
:::
:::

:::quiz
A grain is dark at a single stage setting. What observation is most informative next?
- [ ] Repeat exactly that setting once.
- [ ] Infer cubic symmetry immediately.
- [x] Examine transmission through a range of angles and check with the analyser out.
:::solution
A single extinction position is compatible with many transparent anisotropic grains as well as with a continuously dark object.
:::
:::

:::example A grain that stays dark
Type 2 gives zero transmission at every angle. Which other observations are needed in a real thin section?
:::solution
First check whether the grain transmits light with only the first polariser. A transparent isotropic material can stay dark between crossed filters. An opaque grain can stay dark even without the analyser. A special cut of an anisotropic material can also have negligible effective birefringence.
:::
:::

:::warning Reference directions matter
The orange line has a defined relation to the optical direction in the model. A random edge in a photograph may have none. Twinned or strained grains may also contain regions that go dark at different angles. Follow one region and report the reference feature, illumination and section orientation.
:::

:::history The rotating stage as a measuring tool
The [Open University guide to thin sections](https://www.open.edu/openlearn/science-maths-technology/an-introduction-minerals-and-rocks-under-the-microscope/content-section-2.3.2/) compares the observations available under one polariser and under crossed polarisers. Return to [[forms/twins]] to see why distinct orientations can repeat across one apparent grain.
:::

:::summary
- Record the alignment of the reference feature.
- Follow one grain region through rotation.
- Count distinct returns at 90° intervals.
- Check continuous darkness under one polariser.
:::

## Exercises

:::exercise Number of dark settings {level=1 check="4"}
A simple birefringent section returns to extinction every 90°. How many distinct returns occur in a full turn?
:::solution
Divide 360° by 90° to obtain four.
:::
:::

:::exercise One step later {level=1 check="105"}
A grain goes dark at 15°. Find the next higher dark reading in degrees.
:::solution
Add 90° to get 105°.
:::
:::

:::exercise Fixed reference {level=1}
Which directions in the microscope remain fixed as the stage turns?
:::solution
The two filter directions and the aligned crosshairs remain fixed. The grain trace turns.
:::
:::

:::exercise First return {level=2 check="65"}
Set the positive offset to 25°. Find the first nonnegative dark setting in degrees for type 1.
:::solution
Solve $s+25=90$ to get $s=65^\circ$.
:::
:::

:::exercise Half the intensity {level=2 check="50"}
At a vibration angle of 22.5° and half-wave delay, give the transmission as a percentage.
:::solution
The double angle is 45°. Its squared sine is 0.5, giving 50%.
:::
:::

:::exercise Wrap around the scale {level=2}
A reference aligns at 350° and extinction follows at 10°. Find the smaller angle.
:::solution
The forward rotation is $360-350+10=20^\circ$. It already lies below 45°.
:::
:::

:::exercise Which side of the axis? {level=3}
Two domains go dark at 15° and 75° relative to the same reference. Can they share the same smaller extinction angle?
:::hint
Compare each reading with both crosshairs.
:::
:::solution
Yes. The first lies 15° from one crosshair and the second 15° from the perpendicular one. Losing the sense of rotation can conceal an orientation difference.
:::
:::

:::exercise A maximum and two minima {level=3}
In the model, a bright maximum occurs at stage 20°. Predict the bracketing extinctions, allowing a negative reading.
:::hint
The dark-to-dark period is 90°.
:::
:::solution
The squared sine reaches a maximum halfway between adjacent minima. Subtract and add 45° to get −25° and 65°. The first is equivalent to 335° on a full-circle scale.
:::
:::
