A soft tap has a rounded start and a hard tap has a sharper click. Raising the gain of the soft recording makes a louder rounded tap. To make an instrument respond to the way the player strikes a key, give the sampler both recordings. The challenge is getting from one to the other without a distracting jump in the middle of a performance.

## Assign a second dimension to the key map

:::definition Velocity layer {#def-layer}
A **velocity layer** is a recording assigned to a range of strike values for a particular set of keys. The key selects a pitch region. Within that region the velocity can select one layer or determine the contribution of several layers. Layer selection and overall gain response can be adjusted independently.
:::

:::definition Layer crossing and blend width {#def-band}
A **crossing** $c$ is the velocity at the centre of a transition. With a positive **blend width** $w$, the lower edge is $c-w/2$ and the upper edge is $c+w/2$. Below the band only the soft recording A plays. Above it only the hard recording B plays.
:::

Read velocity across the horizontal axis. The blue curve descends as the soft layer gives way to the hard one. The purple curve rises to replace it. Each note-on chooses one point across these curves. A sustained note does not normally travel along the curves after its initial velocity has been received.

:::example Locate the band
For a crossing of 80 and a width of 20, which velocities start and finish the blend?
:::solution
Subtract and add ten to obtain 70 and 90. At 70 the hard layer has zero gain. At 90 it has all the gain. The interval contains twenty one integer values if both endpoints are counted.
:::
:::

:::theorem Linear weights for a moving split {#the-mix}
For positive width, the hard layer gain at velocity $v$ is $b=(v-c)/w+0.5$ limited to the interval from zero to one. The soft gain is $1-b$. With zero width the hard layer plays at and above $c$ and the soft layer plays below.
:::

:::proof
Measure how far the strike lies above the lower edge and divide by the full width. This gives $[v-(c-w/2)]/w$, which simplifies to the expression above. Limiting the result prevents negative gains outside the band. Zero width calls for a switch because division by zero has no meaning.
:::

:::widget layers
title: Switch between soft and hard strikes
value: 78
centre: 80
width: 20
caption: Compare at velocity 78, crossing 80 and width 20. Move to 79, 80 and 81. Repeat with zero width. Watch the layer percentages and use Listen at a low level to judge the change in attack colour.
:::

:::example A soft majority
At the original settings, what is the blend for a strike of 78?
:::solution
The strike is eight units above the lower edge at 70. The hard share is $8/20=0.4$ and the soft share is 0.6. The two amplitudes add linearly before reaching the output.
:::
:::

:::example A sensitive switch
How large a gain change does one velocity unit make between 79 and 80 with widths of 20 and zero?
:::solution
With width 20, the hard gain rises from 45% to 50%, a change of five percentage points. With zero width it jumps from zero to 100%. A performer hovering at that boundary may hear a sudden change of recording.
:::
:::

## Check the overlap as its own sound

:::example Why a blend can dip
Suppose the two recordings have equal RMS and little correlation. At equal linear gains, how does their combined RMS compare with either input?
:::solution
The mean squares add, giving $0.5^2+0.5^2=0.5$ relative to a single input. The RMS ratio is about 0.707, a 3 dB dip. Check overlap level as well as timbre. The model’s synthetic strikes share a component, so their result differs.
:::
:::

:::intuition Make a practical pair of layers
Record one object with soft and firm strikes at the same microphone position. Remove unequal leading silence while preserving the full attacks. Map both to one key and temporarily disable velocity-to-volume modulation. Test values just below, within and just above the proposed blend. Check for two attacks inside a single strike and listen for room tone that changes abruptly. Adjust source trims and timing before widening the band. Add the desired gain curve last and test again with a real controller.
:::

:::quiz
The middle layer sounds like two distinct knocks even at one velocity. What should you inspect first?
- [x] Alignment of the two recorded attacks
- [ ] The project’s bar number
- [ ] The export file name
:::solution
Two sources can have different leading delays and both contribute in the blend.
:::
:::

:::warning The listening test isolates colour
The soft test is a decaying 290 Hz tone. The hard test adds a strong sixth harmonic and reduces the fundamental. Both share a time envelope. The lab uses a linear amplitude blend without an overall velocity gain curve. A hardware sampler may use another law, exclusive zones or separate sample-start offsets.
:::

:::history A map beyond note number
The [Sampler zone editor](https://www.ableton.com/en/live-manual/12/live-instrument-reference/) includes velocity mapping alongside key assignment. A single pitch can address several performances of the same physical object.
:::

## Where this leads

Decide how later events silence earlier ones in [[samples/choke]]. Revisit gain response in [[events/velocity]].

:::summary
- A layer controls the recording chosen by a strike.
- Width spreads the transition over several values.
- Constant gain sum leaves room for a level dip.
- Match attacks before shaping overall velocity response.
:::

## Exercises

:::exercise Lower edge {level=1 check="60"}
Find the lower edge for crossing 70 and width 20.
:::solution
Subtract ten for 60.
:::
:::

:::exercise Upper edge {level=1 check="80"}
Find the upper edge for that same band.
:::solution
Add ten for 80.
:::
:::

:::exercise At the crossing {level=1 check="50"}
With positive width, what percentage is hard gain at the crossing?
:::solution
The crossing divides the gains equally at 50%.
:::
:::

:::exercise Below centre {level=2 check="25"}
Crossing 80, width 40, velocity 70. Find hard gain in percent.
:::solution
Ten units above 60 across forty gives 25%.
:::
:::

:::exercise Switch {level=2 check="100"}
Width is zero and velocity equals the crossing. Find the hard gain in percent.
:::solution
The switch includes its threshold, giving 100%.
:::
:::

:::exercise Slope {level=2 check="5"}
How many percentage points per velocity unit does a width of 20 give inside the band?
:::solution
Divide 100 by 20 for five percentage points.
:::
:::

:::exercise Design the band {level=3}
You want a linear blend from velocity 60 through 100. Choose centre and width and find the hard gain at 90.
:::hint
Average the edges for the centre.
:::
:::solution
The centre is 80 and the width 40. A strike of 90 lies thirty units from the start, so the hard gain is 75%.
:::
:::

:::exercise A lost layer {level=3}
A player reaches only velocity 75. The hard layer begins to fade in at 80. Give two ways to make it accessible and a trade-off.
:::hint
Consider the incoming data and the patch separately.
:::
:::solution
Move the blend band lower, which brings hard colour into softer playing. Alternatively remap controller output to a wider range, which changes its response on other mapped parameters too.
:::
:::
