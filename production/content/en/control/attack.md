A compressor reduces a sustained test by 12 dB, yet the first strike in a real take still jumps out. On a second pass you shorten the attack and tame the leading edge. Now the body of the sound has disappeared as well. To choose the timing, inspect how much reduction has actually developed at each moment and how much remains before the next sound.

## Separate the target from the response

:::definition Attack time constant {#def-attack}
The **attack** describes how quickly reduction builds when the target increases. Here it is a time constant $A$ for exponential smoothing of reduction in dB. A sudden loud event calls for 12 dB of reduction. After one attack time the actual reduction has reached about 63.2 percent of that request.
:::

:::definition Release time constant {#def-release}
The **release** describes recovery after the event. In this model the requested reduction returns to zero when the loud interval ends. Over one release time $R$, the actual reduction remaining falls to about 36.8 percent of its value at the end of that interval. The sound grows back toward its uncompressed level.
:::

:::example One attack time
The loud part lasts 20 ms and attack is 20 ms. Has a full 12 dB of reduction developed by its end?
:::solution
One time constant gives $12(1-e^{-1})$, about 7.59 dB. The processor has reacted throughout the interval. It still falls about 4.41 dB short of the requested reduction when recovery begins.
:::
:::

:::theorem Follow a rectangular request {#the-time}
For a loud interval of duration $B$ starting at zero, actual reduction during it is $D(t)=12(1-e^{-t/A})$ dB. At its end write $D_B=12(1-e^{-B/A})$. Later use $D(t)=D_B e^{-(t-B)/R}$. Use one time unit throughout.
:::

:::proof
An exponential approach removes the same fraction of the remaining distance to the target in each equal time interval. During attack the initial distance is 12 dB and the unfilled part is $12e^{-t/A}$. During release the distance to zero begins at the reduction already reached. Start the release clock at the event end to join the two curves continuously.
:::

:::widget attack
title: Give a transient room to pass
attack: 20
release: 120
length: 80
caption: The grey step shows requested reduction and the blue line follows actual reduction. Save 20 ms attack, 120 ms release and an 80 ms loud interval. Raise attack to 80 ms. Restore it, then try 60 and 300 ms release. Compare the quiet tone after the step at low volume.
:::

:::example The initial burst
With the default 80 ms burst and 20 ms attack, how close is the response to its target?
:::solution
Four attack time constants pass. The remaining fraction of the gap is $e^{-4}$, about 1.83 percent. Reduction reaches 11.78 dB. The first few milliseconds still experience less reduction than the end of the burst, preserving some initial contrast.
:::
:::

## Listen after the loud event

:::example A quiet event follows
What reduction remains 100 ms after the default burst ends? What is the corresponding position on the horizontal ruler?
:::solution
Release begins at 80 ms. Read at 180 ms from the start. Multiply 11.78 by $e^{-100/120}$ to get about 5.12 dB. A quiet detail arriving then is still being reduced even though its own level calls for no further compression.
:::
:::

:::example A faster recovery
Keep the burst and attack fixed. Which of 60 and 300 ms release leaves less than 3 dB reduction after 100 ms of recovery?
:::solution
The 60 ms option leaves about 2.22 dB. The 300 ms option leaves about 8.44 dB. The first meets the stated target. Listen for conspicuous level movement or an exposed noisy tail when shortening recovery on real recordings.
:::
:::

:::intuition Separate the leading edge and the body
Use several recorded strikes with different gaps. Fix the threshold and ratio. Start with a slow attack and shorten it until the first edge begins to lose its character. Back off slightly and compare with a faster version at a similar overall listening level. Now keep attack fixed and vary release. Watch how much reduction remains when the next strike arrives. Listen to the shortest gap and the longest one before committing. If the best setting changes with the passage, automate a local change or split off the exceptional event for separate treatment.
:::

:::quiz
What starts the release in this experiment?
- [x] The end of the loud interval
- [ ] The instant reduction reaches 12 dB
- [ ] Exactly one attack time after the start
:::solution
The target drops to zero at the end of the burst, regardless of how close the actual reduction came.
:::
:::

:::warning Timing labels differ between processors
Some processors smooth a detector level or linear gain. Others use programme-dependent timing, multiple stages or lookahead. The 63.2 and 36.8 percent conventions describe this model in dB. The tone demonstration uses a fixed step in amplitude and a separately specified reduction request.
:::

:::history A control with several interpretations
[FabFilter’s guide to time controls](https://www.fabfilter.com/help/pro-c/using/timecontrols) describes different release behaviours and the additional delay associated with lookahead. Record the mode along with the millisecond setting when saving comparisons.
:::

## Where this leads

A gate introduces an explicit hold before closing in [[control/gate]].

:::summary
- The requested and actual reductions can differ.
- One attack time reaches about 63 percent in this model.
- Release starts from the reduction already achieved.
- Check the next event as well as the triggering one.
:::

## Exercises

:::exercise Attack count {level=1 check="4"}
An 80 ms burst lasts how many 20 ms attack constants?
:::solution
Eighty divided by twenty gives four.
:::
:::

:::exercise Ruler position {level=1 check="180"}
The burst ends at 80 ms. Where in ms is 100 ms later?
:::solution
Add to get 180 ms.
:::
:::

:::exercise At onset {level=1 check="0"}
Find reduction in dB at time zero starting from rest.
:::solution
The exponential term is one, so reduction starts at zero.
:::
:::

:::exercise Half an attack constant {level=2}
Attack is 40 ms and the loud part lasts 20 ms. Estimate final reduction.
:::solution
Use $12(1-e^{-0.5})$, about 4.72 dB.
:::
:::

:::exercise One release time {level=2}
A release begins at 10 dB reduction. How much remains one release constant later?
:::solution
Multiply by $e^{-1}$ for about 3.68 dB.
:::
:::

:::exercise Longer burst {level=2}
At 20 ms attack, compare 40 and 80 ms requests.
:::solution
They reach about 10.38 and 11.78 dB. The second half adds less because the gap has already narrowed.
:::
:::

:::exercise Half recovery {level=3}
How long after the burst does reduction halve for a release constant of 120 ms?
:::hint
Use the ratio of remaining to initial reduction.
:::
:::solution
Solve $e^{-t/120}=0.5$ to obtain $120\ln2$, about 83.18 ms.
:::
:::

:::exercise Allow the next attack through {level=3}
At the default burst end reduction is 11.78 dB. The next event follows 100 ms later. Find the greatest release constant leaving at most 3 dB.
:::hint
Set the final reduction at the limit and solve for time constant.
:::
:::solution
Solve $11.78e^{-100/R}=3$ for $R=100/\ln(11.78/3)$, about 73.1 ms. The largest 5 ms step within the limit is 70 ms.
:::
:::
