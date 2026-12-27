You group four recordings of a shaker and the bus meter climbs by about 6 dB. You try the same routing with four copies of one recording and get a rise closer to 12 dB. The difference comes from how the samples line up when the tracks are added. It matters whenever you duplicate a take, layer independent performances or send a dry signal down two paths.

## Know what is being summed

:::definition Subgroup bus {#def-bus}
A **subgroup bus** receives the outputs of several channels, adds their signals and passes the result to a common destination. You can adjust or process the group as a unit. Verify that each member reaches the main output along the intended path. Leaving an extra direct output active can add another copy to the mix.
:::

:::definition Pairwise correlation {#def-correlation}
For signals with their mean removed, **correlation** describes the average product of two waveforms relative to their RMS amplitudes. Identical aligned copies give one. Uncorrelated inputs give zero in the ideal average. The figure gives every pair the same correlation and each track the same RMS level over the measurement window.
:::

:::example A double route to the master
A mono track reaches the master directly and through an unchanged unity-gain group. What rise should you expect if the paths align?
:::solution
Every sample appears twice with the same polarity. Amplitude doubles and the power ratio is four. The RMS level rises about 6.02 dB. If the routing was accidental, remove one path and verify the original level with all other tracks muted.
:::
:::

:::theorem Equal inputs on one bus {#the-power}
For $N$ equal RMS inputs with common pairwise correlation $\rho$, the bus power relative to one input is $R=N+N(N-1)\rho$. Add $10\log_{10}R$ dB to the individual RMS level for the bus estimate.
:::

:::proof
Scale each track to unit mean square for the calculation. Expanding the square of the sum gives $N$ individual squares and one product for every ordered pair of distinct tracks. There are $N$ choices for the first track and $N-1$ for the second. Each product averages to $\rho$. Restore the input scale after calculating the ratio.
:::

:::widget subgroup
title: Sum tracks on a group bus
count: 4
level: -24
corr: 0
caption: Save four tracks at −24 dBFS RMS and zero correlation. Move correlation to one and compare the bus readings. Then set it to 0.5. Predict the power ratio before inspecting the result. Repeat with a single input to see why correlation then has no effect.
:::

:::example Four separate layers
Assume four uncorrelated layers each measure −24 dBFS RMS. Find their bus RMS.
:::solution
The ratio equals four. A rise of about 6.02 dB places the bus at −17.98 dBFS RMS. The average can be comfortable even when the individual attacks occasionally coincide. Inspect peak level separately.
:::
:::

:::example Four aligned copies
What if all four tracks are copies of the same take, at the same level and polarity?
:::solution
Correlation becomes one, so the ratio is sixteen. The bus rises about 12.04 dB to −11.96 dBFS RMS. A single track with the corresponding gain would give the same summed signal in an ideal linear path.
:::
:::

## Check a real group

:::example A shared component
With four tracks at −24 dBFS RMS and correlation 0.5, where does the meter settle in the model?
:::solution
The four individual terms contribute four and the twelve cross terms contribute six. A ratio of ten adds exactly 10 dB, producing −14 dBFS RMS. This sits between the independent and identical cases.
:::
:::

A fader group can move several independent controls without changing the route those tracks follow. To check whether a claimed subgroup really carries the audio, inspect the input list and meter on the destination. A compressor on that destination should respond to the combined waveform. Linking faders alone cannot give it that combined input.

:::intuition Audit the route by muting
Send one mono recording to a fresh bus with no processing. Keep both channel and bus at unity and use consistent pan settings. Solo the route and record the RMS over a fixed interval. Duplicate the track and repeat over the same selection. Mute the bus and check for leaked direct signal. Replace the duplicate with an independent take, matching its measured RMS first. Note how close the result comes to the two theoretical limits. Finally add the intended group processing and watch whether the stronger sum changes its response.
:::

:::quiz
Which quantity does the bus readout estimate?
- [ ] The largest sample peak
- [x] RMS over a common window
- [ ] Integrated programme loudness
:::solution
The calculation starts from mean squares and averaged products over the same window.
:::
:::

:::warning The common correlation is a teaching assumption
Real pairs can have different, changing or negative correlations. A delayed copy can reinforce some frequencies while cancelling others. The model also omits pan gains, bus saturation and unequal input levels. A positive internal RMS reading calls for a check of the next stage’s headroom.
:::

:::history Two traditions of level addition
Sengpiel’s separate examples for [uncorrelated signals](https://sengpielaudio.com/calculator-leveladding.htm) and [coherent signals](https://sengpielaudio.com/calculator-coherentsources.htm) explain the familiar 3 dB and 6 dB rises for two equal inputs. Correlation connects these cases in a single calculation.
:::

## Where this leads

Take a copy of the signal at a chosen point in [[console/sends]].

:::summary
- Check for unintended parallel paths.
- Align the measurement window across tracks.
- Aligned copies add coherently.
- Measure peaks separately from RMS.
:::

## Exercises

:::exercise Single input {level=1 check="1"}
Find the power ratio for one track at any correlation.
:::solution
With no pairs the ratio is one.
:::
:::

:::exercise Independent inputs {level=1 check="4"}
Four uncorrelated tracks give what power ratio?
:::solution
Only four individual squares remain.
:::
:::

:::exercise Three copies {level=1 check="9"}
Three identical aligned tracks give what power ratio?
:::solution
Amplitude triples, so power grows by nine.
:::
:::

:::exercise Ordered pairs {level=2 check="6"}
How many cross terms are there for three inputs?
:::solution
Three choices times two gives six.
:::
:::

:::exercise Partial correlation {level=2 check="3"}
Find the power ratio for two equal tracks with correlation 0.5.
:::solution
Two plus two times 0.5 gives three.
:::
:::

:::exercise Ten layers {level=2 check="-14"}
Ten uncorrelated tracks each read −24 dBFS RMS. Find bus RMS in dBFS.
:::solution
The rise is 10 dB, giving −14.
:::
:::

:::exercise Estimate a correlation {level=3}
Four equal tracks produce a power ratio of seven. Estimate the common correlation.
:::hint
Separate the individual squares from the products.
:::
:::solution
Subtract four from seven and divide by twelve ordered pairs to get 0.25.
:::
:::

:::exercise A surprising cancellation {level=3}
Two aligned equal tracks sum to silence. What test would distinguish inversion from a disconnected bus?
:::hint
Remove one contributor while preserving the destination.
:::
:::solution
Listen to each track alone through the bus. If each works but the combination vanishes, check polarity and alignment. If neither reaches the bus alone, inspect routing and mutes first.
:::
:::
