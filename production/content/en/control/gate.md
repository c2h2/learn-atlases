A close microphone catches a sequence of taps with room noise between them. A gate removes the noise in the long gaps, but the last part of each tap sounds chopped off. When you lower the opening threshold, the gate begins to chatter. Give opening and closing different rules and allow a short dip to pass before insisting on silence.

## A decision that remembers its state

:::definition Noise gate {#def-gate}
A **noise gate** switches or fades between an open state that passes the signal and a closed state that attenuates it. The lab uses full silence when closed and unity gain when open. It examines one level every 50 ms and keeps that decision for the duration of the block.
:::

:::definition Hysteresis and hold {#def-hysteresis}
**Hysteresis** places the closing threshold below the opening threshold. A signal between those levels can keep an open gate open while leaving a closed gate closed. **Hold** is the minimum continuous time below the lower threshold that the model allows through before the next eligible closing decision.
:::

:::example The same level, two decisions
Open at −36 dBFS with 6 dB hysteresis. What happens at −39 dBFS?
:::solution
The closing threshold is −42 dBFS. A closed gate stays closed because −39 falls short of −36. An open gate stays open because −39 is above −42. The current level alone cannot tell you the state. You also need the previous decision.
:::
:::

:::theorem Count eligible blocks {#the-gate}
With opening threshold $O$, hysteresis $H$ and hold $T$ ms, the lower threshold is $C=O-H$. When open, the model passes $\lceil T/50\rceil$ consecutive blocks below $C$ before closing on the next such block. A level at or above $C$ resets the hold count.
:::

:::proof
A decision occurs at the beginning of a block. If the accumulated time already below threshold is less than the hold setting, that block passes and contributes another 50 ms. The smallest whole number of passed low blocks reaching the setting is the ceiling of the requested time divided by 50. Zero hold allows immediate closing.
:::

For a hand check, number the blocks from one on the left. Read the detector levels in dBFS in groups of five.

- Blocks 1–5 give −59, −48, −31, −24, −33.
- Blocks 6–10 give −39, −35, −42, −33, −29.
- Blocks 11–15 give −45, −49, −35, −23, −31.
- Blocks 16–20 give −44, −52, −58, −65, −65.

:::widget gate
title: Open and close a noise gate
open: -36
gap: 6
hold: 50
caption: With the opening at −36 dBFS, set hysteresis and hold to zero. Press Compare. Add 6 dB of hysteresis, then 50 and 100 ms hold. Trace the green open blocks underneath the levels. At low monitoring volume compare the interrupted test tone with its ungated version.
:::

:::example Remove brief interruptions
At −36 dBFS with zero hold, how does adding 6 dB hysteresis change the count?
:::solution
Without hysteresis the sequence opens four times and passes 450 ms. With the lower closing threshold it opens twice and passes 550 ms. The −39 and −42 dBFS dips in blocks six and eight now keep the gate open. Equality at the lower threshold counts as a recovery.
:::
:::

## Trade noise removal against continuity

:::example A short internal gap
At the default thresholds with 50 ms hold, describe blocks eleven through thirteen.
:::solution
Block eleven at −45 falls below the closing threshold but passes during hold. Block twelve at −49 closes the gate. Block thirteen at −35 reopens it. One 50 ms interruption remains. Total open time over the full test is 650 ms.
:::
:::

:::example A longer hold
What changes when hold becomes 100 ms?
:::solution
Both blocks in the internal dip pass. The next block resets the counter. The gate now opens once and passes 750 ms. It also stays open for more of the final quiet tail. Decide by listening whether that extra room sound is preferable to an interruption.
:::
:::

:::intuition Tune the gate from the quietest useful event
Find the quietest attack you want to retain and the longest noise-only gap in your take. Set the opening low enough to catch that attack. Adjust hysteresis while listening to the decay. Extend hold until short dips stop fragmenting the sound. On a real gate use attack and release controls to soften the edges, then try partial attenuation in the closed state. Listen with the other microphones active. A sudden disappearance of ambience from one channel may be more distracting than the original noise.
:::

:::quiz
An open gate sees exactly its closing threshold. What happens in this lab?
- [ ] It closes immediately
- [x] It stays open and resets the counter
- [ ] It opens a second time
:::solution
Only strictly lower levels accumulate time toward closing.
:::
:::

:::warning The clock is deliberately coarse
A 25 ms hold and a 50 ms hold have the same effect here because decisions occur every 50 ms. Real gates can react much faster and often provide attack, release, range and sidechain filtering. A gate cannot separate noise from the wanted sound while both pass together.
:::

:::history A separate return threshold
The Gate section of the [Live audio effect reference](https://www.ableton.com/en/live-manual/12/live-audio-effect-reference/) describes a Return control that separates the opening and closing levels. It gives the level history a practical role in the decision.
:::

## Where this leads

Use a different source to control reduction in [[control/duck]].

:::summary
- The previous state matters between thresholds.
- Hysteresis separates levels and hold separates decisions in time.
- A threshold recovery resets the hold count here.
- Protect quiet attacks and natural tails.
:::

## Exercises

:::exercise Closing level {level=1 check="-42"}
Open −36 dBFS, hysteresis 6 dB. Find closing level in dBFS.
:::solution
Subtract six to obtain −42.
:::
:::

:::exercise Total time {level=1 check="1000"}
Twenty 50 ms blocks occupy how many milliseconds?
:::solution
Twenty times fifty gives 1000.
:::
:::

:::exercise Passed blocks {level=1 check="2"}
A hold of 100 ms passes how many consecutive low blocks before closing?
:::solution
Two blocks fill the hold.
:::
:::

:::exercise Quantised hold {level=2 check="2"}
How many low blocks pass for 75 ms hold?
:::solution
Round 1.5 blocks up to two.
:::
:::

:::exercise Open blocks {level=2 check="13"}
Open time is 650 ms. How many blocks passed?
:::solution
Divide by fifty for thirteen.
:::
:::

:::exercise Quiet opening {level=2}
A closed gate set to open at −36 sees −39 dBFS for five blocks. Will it open?
:::solution
No. The opening threshold is never reached, regardless of hold.
:::
:::

:::exercise Bridge three blocks {level=3}
Find the smallest available hold that passes three low blocks but closes on a fourth consecutive one.
:::hint
Decisions occur at elapsed times zero, fifty, one hundred and one hundred fifty.
:::
:::solution
Hold must exceed 100 ms and be at most 150 ms. The first available step is 125 ms.
:::
:::

:::exercise An intrusion louder than the tap {level=3}
A noise burst reaches −28 dBFS while a wanted tap peaks at −35. Can a simple opening threshold pass only the tap?
:::hint
Compare both events with the same threshold.
:::
:::solution
Any threshold low enough for the tap also admits the louder burst. Try a filtered detector if their spectra differ, or edit the isolated burst manually.
:::
:::
