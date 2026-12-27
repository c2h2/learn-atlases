You pitch a recorded strike up one octave and discover that its tail now ends halfway to the next cue. Sometimes the shorter, brighter result is exactly what you want. Sometimes a two-second sound has to stay two seconds long. Decide whether the pitch and the duration should travel together before selecting a transposition tool.

## Follow the playhead through the source

:::definition Linked varispeed {#def-speed}
In **varispeed** playback, a reader moves through a recording at a constant multiple $r$ of the original speed. At twice the speed, one second of playback consumes two seconds of the source. Every cycle in the recording passes twice as quickly, and the pitch of a steady tone rises an octave.
:::

:::definition Independent pitch shift {#def-independent}
A **duration-preserving pitch shift** changes the frequencies while keeping the original time span. It needs a way to reshape the sound or synthesise new cycles. A complementary operation, **pitch-preserving time stretch**, changes the time span while keeping the intended pitches.
:::

Read the upper waveform as the source and the lower one as the result. The drawing uses only five representative cycles in the source so you can count them. The sound buttons use a real 220 Hz sine wave at the indicated duration. A longer bar on the display means more elapsed time, even if the number of drawn cycles is unchanged.

:::theorem The fixed-cycle relation {#the-linked}
For a linked pitch change of $n$ equal-tempered semitones, the speed factor is $r=2^{n/12}$. An original frequency $f$ becomes $rf$, and a duration $D$ becomes $D/r$. For a steady tone, frequency times duration remains constant.
:::

:::proof
An octave spans twelve semitones and doubles frequency. Use the same factor to advance the reader through the recording. The source contains $fD$ cycles. Playing those cycles at $rf$ cycles per second requires $fD/(rf)=D/r$ seconds.
:::

:::example One octave higher
A two-second 220 Hz test tone rises twelve semitones in linked mode. What will you hear?
:::solution
The speed doubles. The result is 440 Hz for one second. Both versions contain 440 cycles, apart from the small audition fades. In independent mode the 440 Hz tone lasts two seconds and contains 880 cycles.
:::
:::

:::widget varispeed
title: Change pitch with or without speed
shift: 7
length: 2
link: 1
caption: Compare the linked result at +7 semitones with Linked set to zero. Inspect frequency and new length. Try −12 with a one-second source and play Source and Result separately at a low level. Count the drawn cycles and measure each width.
:::

:::example A fifth above
Estimate the linked result for the default two-second source shifted by seven semitones. Is the speed exactly 1.5 times?
:::solution
Equal temperament gives $2^{7/12}\approx1.498307$. Multiplying 220 by this value yields about 329.63 Hz. Dividing two seconds by it gives about 1.335 seconds. A ratio of exactly 1.5 would be a slightly different interval.
:::
:::

## Choose a production constraint

:::example An ending that cannot move
A sound must drop twelve semitones but still meet a cue 1.5 seconds after the onset. What does linked mode predict, and which setting meets the brief?
:::solution
For a 1.5-second source, linked playback halves the frequency to 110 Hz and doubles the duration to three seconds. Set Linked to zero to hold the 1.5-second duration. Check the attack and the last audible release after processing.
:::
:::

:::example Fit a shorter slot
A three-second recording must fit two seconds and keep its pitch. What speed factor would achieve the timing? What needs correcting?
:::solution
A factor of $3/2=1.5$ fits the duration, but direct speed change also raises pitch by $12\log_2(1.5)\approx7.02$ semitones. Use a pitch-preserving stretch with duration ratio $2/3$ if the pitch must remain intact.
:::
:::

:::intuition Inspect the rendered endpoints
Choose one of your own sounds with a distinct start and a sustained body. Duplicate it, lining up both starts. Use linked transposition on one and a duration-preserving algorithm on the other. Render both to new tracks. Compare the first attack at equal level, then compare the tail against a fixed marker. A shorter decay may help a busy section. A blurred attack or a changed vocal resonance may make the independent mode unsuitable for this source.
:::

:::quiz
Which quantity remains fixed for a complete linked playback of a steady tone?
- [x] Total number of wave cycles
- [ ] Frequency
- [ ] Elapsed seconds
:::solution
The same waveform cycles pass in a different amount of time.
:::
:::

:::warning A clean sine is a reference
The independent listening example synthesises the requested frequency for the original duration. It demonstrates the target result. A production pitch shifter working on a recording must estimate or reorganise existing structure and can introduce artefacts. Converting a file correctly between sample rates is a separate operation intended to preserve both pitch and duration.
:::

:::history The tape-speed analogy
The [Live warping guide](https://www.ableton.com/en/live-manual/12/audio-clips-tempo-and-warping/) describes Re-Pitch alongside time-stretch algorithms. Speed-linked playback keeps a familiar tape-like relationship available in an editor with independent timing controls.
:::

## Where this leads

Map playback speed across keys in [[samples/zones]] or separate scanning and grain playback in [[samples/grains]].

:::summary
- Linked playback scales every source frequency by the speed factor.
- The duration changes by the reciprocal factor.
- Independent processing can hold a clock deadline.
- Check transient clarity and the final decay on actual material.
:::

## Exercises

:::exercise Up an octave {level=1 check="2"}
Find the speed multiplier for +12 semitones.
:::solution
One octave doubles speed to two times.
:::
:::

:::exercise Down an octave {level=1 check="110"}
Find the frequency in Hz an octave below 220 Hz.
:::solution
Half of 220 is 110 Hz.
:::
:::

:::exercise Longer playback {level=1 check="4"}
How many seconds does a two-second source last at half speed?
:::solution
Divide two by 0.5 for four seconds.
:::
:::

:::exercise Direct ratio {level=2 check="330"}
A 220 Hz recording runs at exactly 1.5 times speed. Find frequency in Hz.
:::solution
Multiply 220 by 1.5 to obtain 330 Hz.
:::
:::

:::exercise Count cycles {level=2 check="660"}
How many cycles occur in a steady 220 Hz tone lasting three seconds?
:::solution
Three seconds at 220 cycles each gives 660.
:::
:::

:::exercise Choose the mode {level=2}
The pitch must change but a release must coincide with a fixed marker. Which mode would you try first?
:::solution
Try independent pitch shift and verify the rendered duration and release shape.
:::
:::

:::exercise Return to the source {level=3}
A linked version lasts 1.25 seconds at twice the source frequency. Find original duration and the direction of the pitch move.
:::hint
Apply the duration ratio in reverse.
:::
:::solution
Doubling frequency means one octave upward at double speed. Multiply 1.25 by two to recover 2.5 seconds.
:::
:::

:::exercise A measured mismatch {level=3}
A two-second source rises an octave yet the rendered sound lasts 1.5 seconds. Can pure linked speed change explain both numbers?
:::hint
Predict the linked duration before considering processing.
:::
:::solution
No. Linked playback predicts one second. Check for independent stretching, a separate tail effect or extra silence in the render range.
:::
:::
