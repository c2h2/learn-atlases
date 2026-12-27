The new section enters with a clear attack in isolation. In the full sketch the outgoing bed masks its beginning. You could pull the bed down by hand every time you play the join, but the mix would be difficult to repeat. Draw the change once. Now you can move the start, compare two slopes and make a reliable print for each version.

## Put the movement between stable values

:::definition Automation breakpoint {#def-breakpoint}
A **breakpoint** stores a value at a time in an automation lane. The workstation calculates values between adjacent points according to the curve type. Select the parameter explicitly. A point on a send level changes the feed to a destination. A point on a track fader follows a different route through the mixer.
:::

:::definition Plateau {#def-plateau}
A **plateau** holds a parameter steady between two equal values. Our four points place a plateau before the change and another after it. The two inner points define the ramp. If you move either inner point in time while keeping its value, the neighbouring steady section adjusts its duration.
:::

:::example A first pass over eight beats
Hold a bed at its existing level until two beats have elapsed. Lower it by 6 dB over four beats and keep the new level. Where do you put the points?
:::solution
Use elapsed beat positions zero, two, six and eight with relative gains of 0, 0, −6 and −6 dB. The ruler starts at zero elapsed beats. In a 4/4 project, elapsed beat four is the beginning of the second bar.
:::
:::

:::theorem Linear interpolation in decibels {#the-interpolate}
For a ramp starting at beat $a$ with zero relative gain and ending at beat $b$ with change $G$ dB, the gain at an intermediate beat $t$ is $G(t-a)/(b-a)$. Before the ramp use zero and after it hold $G$.
:::

:::proof
A straight line covers equal fractions of its vertical change in equal fractions of its horizontal length. Divide the beats already travelled by the full ramp duration and multiply by the gain change. The slope is $G/(b-a)$ dB per beat. Convert any resulting gain $g$ to an amplitude multiplier with $10^{g/20}$.
:::

:::widget automation
title: Draw an automation move you can revise
start: 2
end: 6
lift: -6
cursor: 4
caption: With Compare, save the initial −6 dB move and cursor at four. Drag the ramp end to four. Inspect the gain and slope at the same cursor position. Move the cursor back to one and forward to seven to check the two plateaus.
:::

:::example Halfway down
At the default settings what reaches the next processor when the cursor reads four?
:::solution
Two of four ramp beats have elapsed. Relative gain is −3 dB, which multiplies amplitude by about 0.708. The halfway point in decibels corresponds to a geometric mean of the endpoint amplitudes. A line drawn in amplitude would behave differently.
:::
:::

## Revise the move and check playback

:::example Make room for an earlier arrival
The next attack moves from beat six to four. Keep the same start at two and the same reduction. How does the slope change?
:::solution
The original slope was −6 divided by four, or −1.5 dB per beat. The new slope is −3 dB per beat. Listen to the bed on its own to check the quicker change, then verify that the new attack now reads clearly in the mix.
:::
:::

:::example Raise a quiet entrance
A track peaks at −4 dBFS and the ramp ends with a 6 dB lift. What should you check before export?
:::solution
If that peak occurs on the final plateau, a linear stage would deliver +2 dBFS internally. Check every level-sensitive processor and the output meter. Reduce the source trim or the move if the new level overloads a stage.
:::
:::

:::intuition Protect your static mix
Save a copy of the sketch and add a dedicated gain utility to the outgoing bed. Automate that gain so the track fader remains available for the overall balance. Draw the four points and play from before the first one. Check the level at the transition and again two beats later. Change the overall balance with the fader and confirm that the automated reduction still occurs. If you touched the automated control manually, check the workstation’s automation override indicator before rendering. Name the two prints with the start and end positions of their ramps.
:::

:::quiz
What stays fixed when both inner points move a beat earlier without changing their values?
- [ ] The duration of both plateaus
- [x] The slope of the ramp
- [ ] The gain at every beat
:::solution
The difference in time and the change in gain remain the same.
:::
:::

:::warning Inspect the workstation’s scale
The model uses straight segments in dB and elapsed beats. Some automation lanes follow a fader taper, interpolate a normalised parameter or allow curved segments. Check intermediate readings. To return to the original value after a dip, add a second ramp with its own endpoints.
:::

:::history From a gesture to a clip
[Live 9](https://www.ableton.com/en/press/press-archive/press-archive-release-9-push/) added automation recording in Session View clips. A movement could travel with a clip before its final position in the arrangement had been chosen.
:::

## Where this leads

Trace the same gain change before and after an insert in [[console/gain]].

:::summary
- Four points can protect steady values around a ramp.
- Slope relates gain change to elapsed beats.
- The interpolation scale affects intermediate values.
- Verify automation playback before printing.
:::

## Exercises

:::exercise Length {level=1 check="4"}
A ramp starts at two and ends at six. How many beats does it take?
:::solution
Six minus two gives four.
:::
:::

:::exercise Before the ramp {level=1 check="0"}
At the defaults, find the gain in dB at beat one.
:::solution
The first plateau holds 0 dB.
:::
:::

:::exercise After the ramp {level=1 check="-6"}
At the defaults, find gain in dB at beat seven.
:::solution
The last plateau holds −6 dB.
:::
:::

:::exercise Slope {level=2 check="-2"}
An 8 dB cut takes four beats. Find signed dB per beat.
:::solution
Divide −8 by four for −2.
:::
:::

:::exercise Positive gain {level=2 check="3"}
A ramp from 0 to +6 dB is halfway through. Find its dB gain.
:::solution
Half of six is three.
:::
:::

:::exercise Three quarters {level=2 check="-9"}
Find dB gain after three quarters of a 12 dB cut.
:::solution
Multiply −12 by 0.75 for −9.
:::
:::

:::exercise Recover the starting beat {level=3}
A ramp finishes at six, reduces by 8 dB and changes by −2 dB per beat. Where must it start?
:::hint
Find duration from the slope first.
:::
:::solution
The ramp takes four beats, so it starts at two. Check that the preceding plateau is still long enough for the original attack.
:::
:::

:::exercise A moving fader stops following {level=3}
A recorded move plays until you touch its control. The line remains visible, but the next pass stays still. What do you inspect?
:::hint
Separate saved data from active control.
:::
:::solution
Check manual override, automation read mode and whether another controller is still sending data. Re-enable playback of the saved lane, start before the ramp and verify the downstream meter before rewriting anything.
:::
:::
