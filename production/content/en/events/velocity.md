A player can control the quiet end of a keyboard patch beautifully in rehearsal, yet the recorded take sounds almost flat on a second instrument. The events arrived intact. A new instrument has interpreted the same strike values differently. A response curve lets you inspect that interpretation and decide whether the repair belongs on the controller, in the patch or in the recorded events.

## Read the incoming gesture

:::definition Note-on velocity {#def-velocity}
A MIDI 1.0 Note On message has a seven-bit **velocity** value. Values 1 to 127 can start a note. In this context zero acts as a release. A keyboard can derive velocity from how quickly a key travels, but the receiving instrument decides what that number controls.
:::

:::definition Velocity curve {#def-curve}
A **velocity curve** maps an input number to a response. In our instrument the response is an amplitude multiplier. Divide strike $v$ by 127 to get the normalised value $u$. The straight reference gives amplitude $u$. The shaped version gives $u^p$ for a positive exponent $p$.
:::

Keep the waveform, pitch and gate identical for this comparison. A real patch may also change brightness with the strike. If a harder attack opens a filter, a change in tone can make it stand out even with little change in peak level. A plain test sound helps separate that effect from the level curve.

:::example A middle strike
For velocity 64, compare the straight response and a squared curve.
:::solution
The normalised value is $64/127\approx0.504$. Squaring gives about 0.254. The straight version plays at about half the maximum amplitude, while the squared version plays at about a quarter. Neither percentage specifies perceived loudness.
:::
:::

:::theorem How a curve changes contrasts {#the-ratio}
For two positive strikes $v_1$ and $v_2$ on the same curve, the amplitude ratio is $(v_2/v_1)^p$. The difference in level is $20p\log_{10}(v_2/v_1)$ dB.
:::

:::proof
Divide the two shaped gains. Their common factor $127^{-p}$ cancels. Taking twenty times the base-ten logarithm moves the exponent outside. A squared response therefore doubles the level difference in decibels between any two positive input strikes.
:::

:::widget velocity
title: Shape a velocity response
strike: 64
curve: 2
caption: Compare at velocity 64 and exponent 2. Set the exponent to 1 and inspect the diagonal, then try 0.5. At low volume switch between Linear and Shaped. Finish at velocity 127 to check which point all the curves share.
:::

:::example Double the input
Compare strikes 40 and 80 first at exponent 1 and then at exponent 2. How much stronger is the second?
:::solution
The input ratio is two. A straight curve makes the second amplitude twice the first, about +6.02 dB. A squared curve gives a factor of four, about +12.04 dB. Both curves retain the original order.
:::
:::

## Adjust the right stage

:::example Lift the low end
A faint strike produces a normalised input near 0.25. What does an exponent of 0.5 do to its gain?
:::solution
Taking the square root yields 0.5. The amplitude is about twice the linear response, while a maximum strike stays at one. The quiet end becomes easier to hear, with less level separation from strong notes.
:::
:::

:::example A controller that never reaches the top
The strongest recorded value is 100. Can a squared curve make it reach full amplitude?
:::solution
The result is $(100/127)^2\approx0.62$. A positive power curve of this form reaches one only at 127. Inspect controller calibration or define a separate maximum input with a documented upper limit. Check whether that limit collapses stronger gestures together.
:::
:::

There is also a practical reason to keep one unchanged copy. A controller curve applied before recording changes the values stored in the take. A transform inserted after the clip can leave the captured gestures intact while you test alternative responses on another patch.

:::intuition Keep the original performance editable
Record several isolated strikes at one pitch, from feather-light to firm. Keep a copy with the original values. Check the minimum, maximum and any repeated ceiling in the event list. Insert a reversible velocity transform before the instrument. Test the same passage at two curve settings, then compare the softest intended detail against the rest of the mix. Save the transform and record whether the patch itself adds a second curve.
:::

:::quiz
At which positive strike do all the lab curves give exactly the same gain?
- [ ] 1
- [ ] 64
- [x] 127
:::solution
The normalised input is one there, and one raised to any positive power stays one.
:::
:::

:::warning Listen for layer switches
When a sampled instrument switches recordings at a velocity boundary, a small numerical change can replace the entire attack texture. Inspect nearby strikes and any overlap between layers before trying to smooth the response with a single gain curve.
:::

:::history The receiving instrument matters
The [General MIDI specification](https://midi.org/general-midi-level-1) helped compatible instruments agree on common capabilities. A shared instrument assignment still leaves room for different recordings and response curves.
:::

## Where this leads

Map a wheel to frequency in [[events/modwheel]] or design overlapping recordings in [[samples/layers]].

:::summary
- Velocity expresses a gesture whose meaning depends on the patch.
- Divide by 127 before applying the curve.
- A larger exponent increases contrast in decibels.
- Keep the original events for a reversible comparison.
:::

## Exercises

:::exercise Maximum {level=1 check="127"}
Which positive MIDI 1.0 velocity maps to a normalised value of one?
:::solution
127 divided by 127 gives one.
:::
:::

:::exercise Straight line {level=1 check="1"}
What exponent leaves the normalised input unchanged?
:::solution
The first power gives the input itself.
:::
:::

:::exercise Square {level=1 check="0.25"}
Find squared gain for an ideal input of 0.5.
:::solution
Half times half is 0.25.
:::
:::

:::exercise Contrast {level=2 check="4"}
For strikes 30 and 60 with exponent 2, find the stronger-to-weaker amplitude ratio.
:::solution
The ratio is $(60/30)^2=4$.
:::
:::

:::exercise Root curve {level=2 check="0.6"}
An ideal normalised input is 0.36. Find gain at exponent 0.5.
:::solution
Its square root is 0.6.
:::
:::

:::exercise A silent message {level=2}
Why does the slider start at one instead of zero?
:::solution
The experiment needs an active note. A zero-velocity MIDI 1.0 Note On releases a note.
:::
:::

:::exercise Two curves in series {level=3}
A controller squares the normalised strike. The instrument then takes its square root. Predict the combined curve before rounding.
:::hint
Raise the output of the first power to the second power.
:::
:::solution
The operations cancel for nonnegative inputs. The result is linear. Rounding to an intermediate seven-bit value can still merge some quiet strikes.
:::
:::

:::exercise A desired response {level=3}
At an ideal input of 0.5 you want a gain of 0.125. Find the exponent and describe its effect on quiet detail.
:::hint
Try successive integer powers of one half.
:::
:::solution
The cube of 0.5 is 0.125, so choose three. Small inputs become very small gains. Test the weakest deliberate attacks in the full mix.
:::
:::
