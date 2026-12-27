You can follow every detail of a small percussive sound in solo. When a sustained layer enters, the attacks are hard to recognise even though the percussion meter barely moves. Before boosting the whole percussion track, find the short interval and part of the spectrum where the detail disappears. A small change to the competing layer may restore it.

## Identify a target and a competitor

:::definition Auditory masking {#def-masking}
**Masking** occurs when the presence of one sound makes another harder to detect. Simultaneous sounds that occupy related frequency regions can interfere perceptually. The effect depends on frequency, level, duration, timing and the listener. A search for masking begins with a listening task, such as recognising the attack of each strike.
:::

:::definition In-band margin {#def-margin}
The lab compares two levels measured within one chosen frequency band and time window. Define the **margin** as target level minus competing level in dB. A negative value means the target measures lower in that band. This simple difference gives a way to track changes while making listening comparisons.
:::

:::example A covered attack
The target measures −24 dBFS within a band and a sustained layer measures −18 dBFS there. How should you describe the starting balance?
:::solution
Subtract −18 from −24. The margin is −6 dB, so the competitor has roughly twice the amplitude on this common measurement scale. Listen as the sustained layer enters and leaves. If the attack disappears only during the overlap, this band is a candidate for further testing.
:::
:::

:::theorem A cut changes the comparison directly {#the-margin}
With target $T$, competitor $C$ and a positive cut depth $D$ in dB applied only to the competitor, the new margin is $T-C+D$. To reach a proposed margin $M$ using only a cut, choose $D=M-(T-C)$ if this is positive.
:::

:::proof
The competitor’s new level is $C-D$. Subtracting that expression from the target yields $T-C+D$. A common change to both layers would cancel in the difference. This explains why raising a shared bus cannot change the two levels relative to one another through an ideal linear route.
:::

:::widget masking
title: Make a part easier to follow
target: -24
other: -18
cut: 6
caption: Set Competing cut to zero and press Compare. Raise it to six and then nine. Inspect the target reading while the green bar moves. At low volume listen for the higher 466 Hz tone against the 430 Hz competitor before and after the change.
:::

:::example Reach a small positive margin
From the initial levels, how much cut gives the target a 3 dB advantage in this band?
:::solution
Start at −6 dB and aim for +3 dB. A 9 dB cut brings the competitor to −27 dBFS while the target stays at −24. Listen for an audible hole in the competitor. If the texture loses too much character, try a narrower or shorter correction.
:::
:::

## Compare more than one remedy

:::example A common boost
A 4 dB boost is applied after both tracks meet. What changes in the band?
:::solution
In a linear path the target contribution would become −20 and the competitor −14 dBFS. Their difference remains −6 dB. Overall level increases and headroom decreases. Return to separate channels to change their balance, then check the bus processing again.
:::
:::

:::example Overlap lasts one beat
An otherwise attractive texture covers a single attack in each phrase. Should the entire texture carry a deep static cut?
:::solution
First try an automated dip around the contested beat. Restore the original tone afterward with a smooth ramp. An alternative is moving one event into a gap if its musical role allows. Compare both with a static cut while listening through several phrases.
:::
:::

A second diagnostic is to mute one potential competitor at a time while leaving the target in the mix. When a mute restores the missing detail, restore the track and repeat the check at the same location. Note whether the whole sound was obscured or just a specific onset, vowel or decay.

:::intuition Make three comparison passes
Choose two original layers and mark a spot where one is difficult to follow. Print an untouched passage. For the second pass, place a modest bell cut on the competing sound around the relevant region. For the third, restore the spectrum and move or shorten one competing event. Check each version in stereo and mono. Without watching the timeline, count the target attacks you can recognise. Then listen to the competing sound as the subject. Keep the least intrusive version that lets both parts do their jobs.
:::

:::quiz
Which operation directly improves the measured target margin by 4 dB in a linear path?
- [x] Cut the competitor by 4 dB
- [ ] Cut the combined bus by 4 dB
- [ ] Boost both by 4 dB
:::solution
Only the first choice changes the difference in the desired direction.
:::
:::

:::warning A difference meter cannot decide audibility
Zero margin means equal measured level in this band. A listener may still recognise either sound by its onset or timbre. The audition scales two test tones together and adjusts the competing tone only. The readouts describe model inputs before the quiet playback gain.
:::

:::history A listening problem before an EQ problem
[iZotope’s overview of psychoacoustics](https://izotope.com/community/blog/psychoacoustics-how-perception-influences-music-production/) places masking among several perceptual effects that matter to production. A band meter helps test one aspect of that listening experience.
:::

## Where this leads

Account for the overall level change before choosing between versions in [[tone/match]].

:::summary
- Name the detail that becomes hard to follow.
- Use the same frequency band and time window for both levels.
- A separate cut changes the margin directly.
- Compare an arrangement edit with a spectral edit.
:::

## Exercises

:::exercise Initial margin {level=1 check="-6"}
Target −24, competitor −18 dBFS. Find the margin in dB.
:::solution
Subtract −18 from −24 for −6.
:::
:::

:::exercise Reduced level {level=1 check="-24"}
A −18 dBFS competitor is cut by 6 dB. Find its new level in dBFS.
:::solution
Subtract six to obtain −24.
:::
:::

:::exercise Equal levels {level=1 check="0"}
Both layers read −24 dBFS. Find margin in dB.
:::solution
Their difference is zero.
:::
:::

:::exercise Target lead {level=2 check="8"}
Start with margin −5 dB and aim for +3 dB. Find cut depth in dB.
:::solution
Three minus −5 gives eight.
:::
:::

:::exercise Small correction {level=2 check="-1"}
A margin of −4 dB improves by 3 dB. Find the final margin in dB.
:::solution
Add three to −4 for −1.
:::
:::

:::exercise Common trim {level=2}
Both levels fall 5 dB together. What happens to the margin?
:::solution
Both lose the same amount, leaving the margin unchanged.
:::
:::

:::exercise Beyond the control range {level=3}
Target −36, competitor −12 dBFS. What is the best margin available with the lab’s 15 dB cut limit?
:::hint
Apply the maximum cut once.
:::
:::solution
The initial margin is −24 dB. Adding 15 gives −9 dB. Consider timing, source choice or a separate target adjustment if the detail remains unclear.
:::
:::

:::exercise A short-lived problem {level=3}
A long analysis window shows a positive margin, yet the first attack disappears. How do you investigate?
:::hint
Match the measurement duration to the missing detail.
:::
:::solution
Shorten the window around the onset, check which competing event coincides with it and listen with that event muted. A favourable sustained average may hide a strong brief overlap.
:::
:::
