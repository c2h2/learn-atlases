A wheel rolls toward the right edge of a wide view. Cut to a close view and the cart seems to snag on an invisible stone. Stepping through reveals that the brass mark on one spoke occupies exactly the same angle on both sides of the cut. Why can a perfect match between two still pictures make a moving object look as if it stopped?

Try two independent views of a turning wheel as a study for *The Last Lamp*. Imagine a single coloured mark fixed to the rim. In both views the wheel turns clockwise at a constant rate. The diagram isolates rotation so we can decide what to expect on the first frame after a cut.

## Track one feature through time

:::definition Match on action {#def-action}
A **match on action** carries a movement over a change of view. Mark the last displayed frame in the outgoing take and the first displayed frame in the incoming take. Adjacent frames on the sequence represent adjacent instants, even though the takes may have been made at different times.
:::

:::definition Angular phase {#def-phase}
The **angular phase** of the marked spoke is its clockwise angle from the top of the wheel. A full turn returns it to the same visible location. Measure relative to the hub so an overall change in wheel size or position does not alter the angle itself in these front-facing views.
:::

:::example A one-frame hold
The outgoing view ends with the mark pointing right at 90°. Motion is 9° per frame. What would a first incoming angle of 90° do?
:::solution
One frame of continuous rotation would put the mark at 99°. Repeating 90° holds the marked detail for an extra frame. That could be intentional emphasis. For smooth motion begin the search around 99° and examine the following frames too.
:::
:::

## Compare the incoming frame with a prediction

:::theorem Wrapped phase error {#the-phase}
Let $c$ denote the last outgoing frame, $v$ the degrees per frame and $s$ the incoming offset. The expected next phase is $(c+1)v$ and the candidate phase is $(c+1+s)v$. Their signed difference is $sv$, reduced into $[-180,180)$ degrees for display.
:::

:::proof
Subtract the expected angle from the candidate. The common $(c+1)v$ cancels. Adding or removing 360° does not change the visible direction, so reduce by complete turns until the result fits the interval. At exactly a half-turn this convention reports −180°.
:::

:::widget match
title: Cut on an action
cut: 16
shift: 3
speed: 9
caption: Try Outgoing frame 16, Incoming offset +3 and 9° per frame. Predict an error of +27°. Move Outgoing frame to 39 and watch the expected spoke cross the top. Now set offset to −1, then zero. Compare a repeated pose with an advancing pose.
:::

:::example Three frames too far
For the initial settings, which angles belong to the last frame, the prediction and the proposed first frame?
:::solution
The outgoing angle is $16\times9=144°$. The prediction is 153°. The candidate is $20\times9=180°$. The apparent motion across the cut is 36°, four normal steps. Moving the incoming choice three frames earlier removes the excess.
:::
:::

:::example Across the top
A prediction reads 354° and a candidate reads 6°. Did the marked spoke move 348° backwards relative to the prediction?
:::solution
The raw subtraction gives −348°. Add a full turn to obtain a wrapped error of +12°. The smaller correction fits a nearby clockwise position. Establishing how many complete turns actually occurred requires observations over time.
:::
:::

## Bring the rest of the shot back

:::example The angle agrees and the cut still jumps
The close shot begins at the predicted phase. Its second and third frames advance only 3° each after the wide view advanced 9° per frame. What will the viewer see?
:::solution
The first pose supports continuity, then angular speed drops to one third. Check whether the cart should brake. If the action calls for steady motion, find a closer speed match or revise the animation timing while watching the hub travel over the ground.
:::
:::

:::intuition Make a motion contact sheet
Draw the last three outgoing and first three incoming frames. Mark the hub centre, one unique spoke, the contact point and the direction of travel. Sketch the next expected pose on tracing paper. Compare three incoming choices around it. Then play the sequence at speed with the marks hidden. Ask whether attention stays on the cart or jumps to a change of background, scale or screen direction. Write down which evidence persuaded you.
:::

:::quiz
With positive speed, what incoming offset repeats the outgoing pose in this model?
- [x] −1 frame
- [ ] Zero frames
- [ ] +1 frame
:::solution
Subtracting one frame from the prediction takes the phase back to $cv$.
:::
:::

:::warning A symmetrical wheel can fool the eye
Six indistinguishable spokes repeat visually every 60°. Track a unique feature where possible. A camera crossing to the opposite side can also reverse the apparent direction of rotation. The lab assumes the same viewing side and uses mathematical phases even for offsets that a short source might lack.
:::

:::history A wider family of matches
[Adobe’s overview of match cuts](https://www.adobe.com/creativecloud/video/discover/match-cut.html) distinguishes connections made through action, shape and sound. A circular wheel could cut to a round beacon as a graphic association even if the two objects never share a continuous movement.
:::

## Where this leads

Carry an action across a boundary with an independent sound edit in [[edit/jcut]].

:::summary
- Predict the next instant of movement.
- Track a distinctive mark relative to the hub.
- Wrap differences by complete turns.
- Verify direction, speed and attention at playback speed.
:::

## Exercises

:::exercise Rightward spoke {level=1 check="90"}
At 9° per frame, find the angle at frame 10 in degrees.
:::solution
Ten steps of 9° give 90°.
:::
:::

:::exercise One step later {level=1 check="99"}
What angle in degrees follows that frame at the same speed?
:::solution
Add 9° to 90° for 99°.
:::
:::

:::exercise Aligned motion {level=1 check="0"}
Find the wrapped error in degrees for zero offset.
:::solution
The candidate equals the prediction, so zero.
:::
:::

:::exercise An earlier take {level=2 check="-24"}
With speed 8° and offset −3 frames, find the signed error in degrees.
:::solution
Multiply −3 by 8 for −24.
:::
:::

:::exercise Return to top {level=2 check="0"}
Frame 39 is outgoing at 9° per frame. Find the next angle in the display range from 0° to below 360°.
:::solution
Frame 40 reaches 360°, displayed as 0°.
:::
:::

:::exercise Half-turn tie {level=2 check="-180"}
Predict wrapped error at +12 frames and 15° per frame.
:::solution
The raw 180° maps to −180° by the display convention.
:::
:::

:::exercise Wrong feature {level=3}
At 10° per frame a six-frame offset looks perfect on an unmarked six-spoke wheel. Explain the ambiguity.
:::hint
Divide a turn by the number of spokes.
:::
:::solution
The 60° error replaces each spoke with its neighbour. Mark one spoke or track a scratch to distinguish the poses.
:::
:::

:::exercise Move the cut {level=3}
Will moving only the outgoing frame remove a +3-frame error at fixed speed in this model? Why might you still move it?
:::hint
Separate the phase itself from the phase difference.
:::
:::solution
The error $sv$ is independent of $c$. Moving the cut can still improve the visibility of a landmark or avoid an occlusion. Adjust the incoming offset separately.
:::
:::
