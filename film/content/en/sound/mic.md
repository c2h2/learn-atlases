The small brass cart in *The Last Lamp* rolls across a pier at dusk. Imagine a sound editor asking for two versions of its latch. In the wide view the mechanism might barely interrupt the harbour ambience. In the detail view the same small click could tell us that the light core can come loose. How would you record an object so an editor could try both perspectives?

The supplied film is silent. In this workshop, use a small mechanical object of your own as a stand-in. You can complete the placement study on paper using the diagram, then test the plan with one microphone and a recorder. Keep the original picture unchanged.

## Choose where the listener stands

:::definition Direct sound {#def-direct}
**Direct sound** reaches the microphone along the unobstructed path from the source. For a compact source in an ideal free field, sound pressure falls in proportion to the reciprocal of distance once you are sufficiently far from the source itself. Distance in this chapter runs from the emitting part of the object to the microphone capsule.
:::

:::definition Room floor {#def-floor}
The **room floor** here is a steady background level, held constant as the microphone moves. A fan, distant traffic and diffuse activity can contribute. Use the same measurement convention and a comparable time window for every level. The difference between the direct level and this background gives one clue to how exposed a recorded detail will be.
:::

:::example A first marked position
The direct test sound measures 70 dB SPL at one metre and the steady room floor is 40 dB SPL. How far above the background is the source? What should go into the take note?
:::solution
Subtract the two levels for a 30 dB margin. Record the distance, capsule direction, object orientation, gain setting and the two readings. A second take marked only “louder” would be difficult to reproduce when the picture changes next week.
:::
:::

## Predict the effect of a move

:::theorem Distance and separation {#the-distance}
Let $d$ be the distance in metres and $N$ the steady room level in dB SPL. The lab predicts direct level $L(d)=70-20\log_{10}d$ dB SPL and a margin $L(d)-N$ dB. Each doubling of distance lowers that margin by about 6.02 dB.
:::

:::proof
An ideal point source spreads its power over a sphere whose area grows with squared radius. Intensity therefore falls as $1/d^2$ relative to one metre. Take ten times the base-ten logarithm of the intensity ratio to obtain $-20\log_{10}d$. Leaving the background fixed transfers that entire change to the margin.
:::

:::widget mic
title: Place a microphone
distance: 1
room: 40
caption: Save one metre and a 40 dB room with Compare. Predict the direct reading at two metres before moving Distance. Try four metres, then increase Room floor to 60 dB. The blue curve stays fixed as the orange line rises. Find a closer position that restores at least 10 dB of margin.
:::

:::example A noisy workshop
At four metres with a 60 dB background, is the direct signal above the floor? Where could you move for a 10 dB margin?
:::solution
At four metres direct level is about 57.96 dB SPL, roughly 2.04 dB below the background. Move to one metre for a 70 dB direct level and 10 dB margin. The change improves the relative balance before any recording gain is applied.
:::
:::

:::example A fader cannot make the same move
The editor adds 12 dB to the distant recording. Does this recreate the balance at one metre?
:::solution
The gain raises both the captured click and the captured background by 12 dB. Their difference stays about −2.04 dB. A closer microphone changes the direct contribution relative to the room under the model assumptions. Save the closer take even if the final scene will sound distant.
:::
:::

## Record for the cut

:::example Keep the space continuous
A close latch detail sounds intimate, but cutting directly from a wider take makes the background jump. What extra material could help?
:::solution
Record a stretch of steady ambience with nobody moving the prop. Keep its perspective consistent with the wider bed. An editor can carry that ambience through the picture cut and introduce the close click separately. Listen for an accidental double click from the wider recording.
:::
:::

:::intuition Make a placement sheet for shot B
Mark positions at half a metre, one metre and two metres. Repeat a small latch movement three times at each position, keeping the object and microphone direction fixed. Capture a few seconds of background at every mark. Label each file with position and take. First compare the raw recordings at one monitor setting. Then match the click levels and compare room colour, mechanical texture and the clarity of release. Write a cue note for the detail in shot B and another for the wider perspective in shot A. Explain which recording you would audition first for each shot.
:::

:::quiz
Which operation improves the modelled direct-to-room margin by about 6 dB?
- [ ] Double the microphone distance
- [x] Halve the microphone distance
- [ ] Add 6 dB to the recorded file
:::solution
Halving distance doubles direct pressure while the assumed floor remains fixed.
:::
:::

:::warning Treat the distance rule as a first estimate
Near an extended source, behind an obstacle or inside a reflective room, the free-field model can fail. A directional microphone can change bass response at close range. Recorder dBFS readings alone do not supply calibrated sound pressure levels. Compare repeated takes and listen for changes in colour.
:::

:::history Placement as a recording control
[Shure’s recording techniques guide](https://content-files.shure.com/Pubs/microphone-techniques-for-studio-recording/microphonetechniques-recording-guide.pdf#page=30) contrasts direct and ambient sound as a microphone moves. That distinction connects traditional placement practice to the simplified distance plot.
:::

## Where this leads

Give separately recorded sound and picture a shared event in [[sound/slate]].

:::summary
- Start with the intended listening perspective.
- In the model, every distance doubling costs about 6 dB.
- A common playback gain preserves the captured balance.
- Record ambience and repeatable take notes for the editor.
:::

## Exercises

:::exercise Initial margin {level=1 check="30"}
Direct 70 dB, room 40 dB. Find the margin in dB.
:::solution
Subtract 40 from 70 for 30.
:::
:::

:::exercise Distance ratio {level=1 check="2"}
A microphone moves from 0.5 m to 1 m. By what factor does distance change?
:::solution
One divided by 0.5 gives two.
:::
:::

:::exercise A higher floor {level=1 check="10"}
Direct 70 dB, room 60 dB. Find margin in dB.
:::solution
The difference is ten.
:::
:::

:::exercise Half a metre {level=2}
Estimate the direct level at half a metre.
:::solution
Add about 6.02 dB to obtain 76.02 dB SPL.
:::
:::

:::exercise Two doublings {level=2}
Find the direct change from 0.5 to 2 m.
:::solution
Two doublings reduce it about 12.04 dB.
:::
:::

:::exercise Gain change {level=2 check="0"}
A common gain raises both recordings within a single mixed take by 8 dB. How many dB does their difference change?
:::solution
The common gain cancels, so zero.
:::
:::

:::exercise Find the farthest mark {level=3}
With a 50 dB floor, how far can the microphone move while keeping 15 dB of margin?
:::hint
Add the margin to the room level first.
:::
:::solution
Require at least 65 dB direct. Solve $70-20\log_{10}d=65$ for about 1.778 m. On the slider use 1.75 m or closer.
:::
:::

:::exercise A hard-to-repeat click {level=3}
The latch varies by several dB on each operation. How can you distinguish distance effects from performance variation?
:::hint
Repeat measurements at a fixed position too.
:::
:::solution
Record several trials at each mark, alternate positions and compare the spread within each group with the change between groups. Note any change in how the latch was operated.
:::
:::
