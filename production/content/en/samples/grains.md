A two-second scrape has a rich, shifting body. You want that movement to take four seconds while keeping the detail inside each little fragment at its natural playback speed. One approach is to read many short pieces of the recording and start them farther apart in the output than in the source. Two clocks now govern the result.

## Build a field of tiny windows

:::definition Grain and window {#def-grain}
A **grain** is a short portion of sound placed at a chosen time. A **window** controls its gain across that portion. Here the amplitude rises smoothly from zero, reaches one halfway through and falls back to zero. Several grains can sound simultaneously under separate windows.
:::

:::definition Output hop and source hop {#def-hop}
The **output hop** is the time between consecutive grain starts on the playback timeline. The **source hop** is the distance between the positions from which those grains begin reading the recording. A **scan rate** of 50% advances the source by half the output hop at every launch.
:::

Watch the coloured arcs in the diagram. Each arc is an amplitude window. The peaks mark the middle of the grains. The display covers the first 300 ms, so the last arc may continue beyond the right edge. The source scan can change without altering these launch times. Watch the source-hop reading as you move that control.

:::example Two clocks at half scan
At 25 grains per second and 50% scan, find the first three start positions in the output and the source.
:::solution
The output hop is $1000/25=40$ ms. Output starts are 0, 40 and 80 ms. The source hop is 20 ms, so the same grains read from 0, 20 and 40 ms. Each grain still reads internally at normal speed.
:::
:::

:::theorem Average number of active grains {#the-density}
Let $L$ be grain duration in milliseconds and $r$ the number launched per second at regular intervals. The mean number of active grains in steady operation is $Lr/1000=L/H$, where $H=1000/r$ is the output hop.
:::

:::proof
Over many seconds count each grain’s active time even when another grain is sounding. Each second adds $r$ grains lasting $L$ ms each. Divide this total active time by the 1000 ms in one second. The result counts overlapping voices on average and can be fractional.
:::

:::widget grains
title: Stretch a texture with grains
length: 60
rate: 25
scan: 50
caption: Compare 60 ms grains at 25 per second and 50% scan. Change scan to zero and then 100%. Now shorten the grains to 20 ms. Inspect the gaps between windows. At low volume compare the sound of each setting separately.
:::

:::example What does 1.5 mean?
With 60 ms grains and a 40 ms output hop, how can the average active count be 1.5?
:::solution
Once the process settles, two grains are active for 20 ms after a new launch and one for the following 20 ms. The average across a hop is $(2+1)/2=1.5$. Each individual grain remains whole.
:::
:::

:::example A deliberate gap
Keep 25 grains per second and choose 20 ms duration. What changes?
:::solution
The next grain begins 40 ms after the previous start. A 20 ms grain leaves 20 ms of silence before the next. The average active count is 0.5. This can create clearly separated impulses even when the source is steady.
:::
:::

## Separate texture from travel

:::example Return to the original clock
At 100% scan and normal playback inside each grain, what source time does the third grain read 10 ms after its launch at 80 ms?
:::solution
It begins reading at source time 80 ms and advances 10 ms to 90 ms. Any other overlapping grain, also moving at the original rate from matching start times, reads that same source instant. Their windows determine the combined gain.
:::
:::

:::intuition Stretch an original texture
Record a changing sound such as paper moving across a rough surface. Mark a recognisable change in the middle. In a granular tool start with normal pitch, no random position variation and enough overlap to avoid gaps. Reduce scan speed and measure when that middle feature appears. Freeze the scan briefly, then restore it. Compare the result with an ordinary half-speed version. Document any rhythmic flutter or repeated transient that makes the grain settings audible.
:::

:::quiz
At zero scan, what continues to advance in the experiment?
- [ ] The source start of each new grain
- [x] Time inside each grain
- [ ] The source position between launches
:::solution
Every grain starts from the same place but still reads forward inside its own window.
:::
:::

:::warning Overlap count is only one measure
The listening test windows a synthetic 270 Hz tone and scales the mix for playback. Windows overlap in amplitude as well as time. Phase differences can reinforce or cancel parts of the signal. A mean count of two guarantees neither flat loudness nor unchanged perceived pitch, especially with repeated short grains.
:::

:::history Many small sound events
The [Csound granular synthesis chapter](https://flossmanual.csound.com/sound-modification/granular-synthesis) presents grain duration, density and sampling position as separate controls. Changing one of them at a time makes the resulting texture easier to diagnose.
:::

## Where this leads

Use a periodic signal as a design material in [[synth/oscillator]] or add a noise layer in [[design/noise]].

:::summary
- Each grain has its own start and amplitude window.
- Output hop sets the launch spacing.
- Source hop controls travel through the recording.
- Mean overlap measures activity. Check loudness separately.
:::

## Exercises

:::exercise Hop {level=1 check="50"}
Find the output hop in ms for 20 grains per second.
:::solution
Divide 1000 by 20 for 50 ms.
:::
:::

:::exercise Half scan {level=1 check="25"}
The output hop is 50 ms. At 50% scan find the source hop in ms.
:::solution
Half the hop gives 25 ms.
:::
:::

:::exercise Freeze {level=1 check="0"}
At zero scan, find the source hop in ms.
:::solution
All grains start at the same source position, giving zero.
:::
:::

:::exercise Overlap {level=2 check="2"}
Find mean activity for 100 ms grains at 20 per second.
:::solution
The product $100(20)/1000$ gives two.
:::
:::

:::exercise Silence {level=2 check="30"}
Grains last 20 ms and launch every 50 ms. How many ms are uncovered each hop?
:::solution
Subtract 20 from 50 for 30 ms.
:::
:::

:::exercise Fast scan {level=2 check="60"}
Find source hop in ms at 150% scan with a 40 ms output hop.
:::solution
Multiply 40 by 1.5 to get 60 ms.
:::
:::

:::exercise Design an overlap {level=3}
At 40 grains per second, select a duration giving three active grains on average. Find source hop at 80% scan.
:::hint
Set grain duration to three output hops.
:::
:::solution
The hop is 25 ms. Three hops give a duration of 75 ms. Source hop is $25(0.8)=20$ ms.
:::
:::

:::exercise Track a feature {level=3}
A feature sits at 1.2 seconds in the source. At 50% scan with launches every 40 ms, when does a grain first start exactly on that feature?
:::hint
Count hops from the common start at zero.
:::
:::solution
Each launch advances the source start 20 ms. Sixty hops reach 1200 ms. On the output clock that takes 2400 ms. Earlier overlapping grains may already include the feature.
:::
:::
