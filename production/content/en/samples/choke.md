A metal object rings for nearly a second after a strike. Touch it and the ring stops. In a sampler, triggering a recording of that touch can leave the previous ring sounding underneath it. Both recordings may be accurate in isolation. The instrument also needs a rule about which earlier voice a new trigger is allowed to stop.

## Separate a trigger from its tail

:::definition One-shot playback {#def-oneshot}
A **one-shot** starts a recording when triggered and normally plays it through to the selected end, even if the triggering key is released earlier. Each active playback instance occupies a **voice**. Two short key presses can therefore leave two simultaneous voices sounding.
:::

:::definition Choke group {#def-choke}
A **choke group** links sounds whose tails should interrupt one another. In the lab, a second trigger in the same group terminates the first voice at that moment if it is still active. Independent groups allow the two voices to finish under their own envelopes.
:::

Use the blue area to follow the first voice and the purple area to follow the second. The first starts at zero and has an adjustable natural duration. The second starts at the vertical marker and lasts 500 ms. The meter reports time removed from the first voice and time when both voices are active. These two quantities can differ even in the same trial.

:::example A ring stopped early
A natural tail lasts 950 ms. A second sound in the same group starts at 400 ms. How much of the first survives?
:::solution
The first voice reaches 400 ms and is then stopped. The removed time is $950-400=550$ ms. The new voice runs to 900 ms. There is no simultaneous interval in the ideal gate model.
:::
:::

:::theorem Intersect the voice intervals {#the-overlap}
Let the first natural length be $D$ and the second trigger time $G$. First voice end $E$ is $\min(D,G)$ when grouped and $D$ when independent. With a 500 ms second voice the overlap is $\max(0,\min(E-G,500))$ milliseconds.
:::

:::proof
The second voice cannot overlap anything before $G$. The first may still have $E-G$ milliseconds left at that moment. The shared interval ends when either voice ends, so cap the duration at 500 ms. A negative result means the first voice has already finished and the actual overlap is zero.
:::

:::widget choke
title: Keep a one-shot under control
decay: 950
gap: 400
group: 1
caption: Choose Compare with the shared group enabled. Turn it off, keeping 950 ms and 400 ms. Inspect why the overlap is smaller than the former cut. Shorten the first tail to 300 ms and compare both group choices again.
:::

:::example The longer voice returns alone
At the default times, allow both voices to continue. Why is the overlap 500 ms while the shared group cut 550 ms?
:::solution
The second voice occupies 400 to 900 ms. The first remains until 950 ms. They play together only during those 500 ms. The last 50 ms of the first would continue alone and are also lost when the choke is active.
:::
:::

:::example An inactive rule
The first voice ends at 300 ms and the second starts at 400 ms. What changes when they share a group?
:::solution
The earlier voice is already silent. The rule has nothing to terminate. There is a gap of 100 ms, zero overlap and zero removed time in both settings.
:::
:::

## Group by physical or expressive behaviour

:::example A separate room tail
A dry one-shot stops correctly but its room sound continues. The sampler feeds a shared reverb bus. What could explain this?
:::solution
The choke ends the sampler voice. The reverb has already received audio and can keep producing a tail. Solo the dry path to verify the voice rule. If the room also needs to stop, plan a separate return or automate the relevant effect carefully.
:::
:::

:::intuition Build a mute gesture from two recordings
Record a ringing sound and a separate damped touch using the same microphone position. Assign each to a different pad. First test both as independent one-shots. Then assign a shared choke group and trigger the second at several points in the decay. Listen for clicks and for the body disappearing too suddenly. Where the sampler permits, compare a short choke fade with an instantaneous cut. Test the reverse trigger order too, because some group rules operate in both directions.
:::

:::quiz
A new trigger stops an unrelated pad. What is the first setting to inspect?
- [x] Shared choke assignment
- [ ] Project sample rate
- [ ] Timeline zoom
:::solution
A shared group can intentionally terminate another voice. Global voice limits are another possibility if group settings are correct.
:::
:::

:::warning The traces show activity spans
The two decays are schematic. The short listening test uses synthetic taps with a brief fade before a forced stop to reduce clicks. A real voice may become inaudible before its end marker. Some samplers implement exclusive groups differently from a simple one-way interruption.
:::

:::history Triggering recorded fragments
[Roland’s sampler history](https://articles.roland.com/a-history-of-roland-samplers/) traces the move from keyboard sampling to pad-based phrase instruments. A pad can start a much longer sound than the finger motion used to trigger it.
:::

## Where this leads

Use controlled overlaps to build a continuous texture in [[samples/grains]].

:::summary
- One short trigger can start a long voice.
- A grouped trigger can stop an active earlier voice.
- Overlap ends with the first voice to finish.
- An effect return can outlast its source.
:::

## Exercises

:::exercise Shared end {level=1 check="400"}
A 900 ms first tail meets a grouped trigger at 400 ms. Enter its new end in ms.
:::solution
The earlier time wins, so 400 ms.
:::
:::

:::exercise Time cut {level=1 check="500"}
How many ms are removed in that case?
:::solution
Subtract 400 from 900 to give 500 ms.
:::
:::

:::exercise Late trigger {level=1 check="0"}
A 300 ms tail meets a grouped trigger at 600 ms. Enter time removed in ms.
:::solution
The tail has ended, so zero.
:::
:::

:::exercise Short overlap {level=2 check="150"}
Independent voices start at 0 and 450 ms. The first lasts 600 ms, the second 500 ms. Find overlap in ms.
:::solution
The shared interval runs from 450 to 600, giving 150 ms.
:::
:::

:::exercise Overlap cap {level=2 check="500"}
The first lasts 1400 ms. The second starts at 200 and lasts 500 ms. Find independent overlap in ms.
:::solution
The second voice fits entirely within the first, giving 500 ms.
:::
:::

:::exercise A short gate {level=2}
Why might shortening a MIDI note leave its tail unchanged?
:::solution
A one-shot can ignore key release and play to its end marker.
:::
:::

:::exercise Preserve the body {level=3}
An 800 ms first voice must keep its first 550 ms but end by 650 ms. Give the possible trigger window for an ideal shared group.
:::hint
The trigger defines the ideal cut time.
:::
:::solution
Any trigger from 550 through 650 ms meets both constraints. A real fade that starts early may require additional room.
:::
:::

:::exercise Diagnose stolen voices {level=3}
Independent pads stop only when many sounds overlap. Design a test distinguishing a group rule from a voice limit.
:::hint
Vary total concurrency while preserving the pair.
:::
:::solution
Test just the suspect pair first. Then add other independent voices while keeping pair timing fixed. A failure appearing only at high voice counts suggests a global limit. Verify the sampler’s voice allocation settings.
:::
:::
