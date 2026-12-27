A project was recorded at 96 kHz. The listening copy needs a different sample rate and must keep the same pitch and running time. Changing only the number in the file header would change playback speed. A real sample-rate converter calculates a new set of samples at the required instants and controls the bandwidth before the lower-rate output is formed.

## Find the new frequency boundary

:::definition Nyquist frequency {#def-limit}
For a rate $F$ samples per second, the **Nyquist frequency** is $F/2$ Hz. Frequencies strictly below it can be represented without ambiguity in an ideally band-limited signal under the sampling theorem’s assumptions. A 96 kHz source and a 44.1 kHz destination therefore have different boundaries, at 48 and 22.05 kHz.
:::

:::definition Aliasing {#def-alias}
**Aliasing** occurs when different continuous frequencies produce indistinguishable sampled patterns, allowing an out-of-band component to appear at a lower frequency. A low-pass conversion filter attenuates content that cannot be retained before taking the lower-rate samples. After the fold, the unwanted component may occupy the same frequency as wanted material.
:::

:::example Follow an ultrasonic component
An isolated 26 kHz component is present in a 96 kHz source. Can a 44.1 kHz file retain that component at its original frequency?
:::solution
The source boundary is 48 kHz and the destination boundary is 22.05 kHz. The component lies inside the first region and outside the second. An appropriate conversion filter should strongly attenuate it. A naive conversion could put a new component near 18.1 kHz into the delivered file.
:::
:::

:::theorem Locate the folded frequency {#the-fold}
For a positive input frequency $f$ and output rate $F$ in the same units, let $k$ be the nearest integer to $f/F$. The unfiltered folded frequency is $\lvert f-kF\rvert$. This lies between zero and half the output rate. The lab’s ideal filter removes components at or above that boundary before conversion.
:::

:::proof
At sample number $n$ a sinusoid advances by $2\pi fn/F$. Subtracting an integer multiple of the sample rate changes that phase by an integer number of whole cycles. The samples agree. Choose the closest multiple to minimise the remaining magnitude. A negative remainder corresponds to a positive frequency with a phase change.
:::

:::widget resample
title: Export at another sample rate
rate: 44.1
freq: 26
filter: 1
caption: Leave the source at 26 kHz and output at 44.1 kHz. Save the ideal filter case. Set Ideal filter to zero and follow the purple arrow to the blue output. Try 48 and 32 kHz output rates. Restore filtering and lower the input tone to 12 kHz. This figure is silent.
:::

:::example A larger fold at a lower rate
Without filtering, where would 26 kHz appear at output rates of 48 and 32 kHz?
:::solution
At 48 kHz the nearest multiple is 48, leaving a magnitude of 22 kHz. At 32 kHz it is 32, leaving 6 kHz. The same original component can create very different artefacts as the output rate changes.
:::
:::

## Preserve time when changing the rate

:::example Count the new frames
A ten-second stereo file at 96 kHz becomes a ten-second stereo file at 44.1 kHz. How many sample frames should each contain?
:::solution
The original has 960000 frames and the converted file 441000. Each frame carries two channel samples. The frame ratio is $44100/96000=147/320$. The converter must preserve event timing while calculating samples on the new grid.
:::
:::

:::example A header-only mistake
A 48000-frame clip originally plays at 48 kHz. What if a header tells the player to read the same frames at 32 kHz?
:::solution
Playback lasts 1.5 seconds instead of the original one second. Frequencies scale by two thirds. A correct conversion to 32 kHz for the same duration would contain 32000 newly computed frames.
:::
:::

:::intuition Verify an actual conversion
Export a clean copy of your own short mix at the session rate. Use the workstation’s high-quality conversion option to make the requested lower-rate copy. Open each at its native rate and compare duration, event positions and pitch. Check an exposed high-frequency transient and the end of the file. Re-measure true peak on the converted copy. If several destinations require different rates, make each from the original high-resolution source and label the rate in the delivery log.
:::

:::quiz
When should the bandwidth be limited in downsampling?
- [ ] After the alias has merged with a wanted tone
- [ ] Only after export playback
- [x] Before forming the lower-rate samples
:::solution
A later filter cannot generally separate a folded component from another component at the same frequency.
:::
:::

:::warning A sharp line represents an ideal filter
Practical filters have a transition band, finite attenuation and timing characteristics. The display gives possible folded frequency only. At exactly half the rate or an integer multiple of it, sine amplitude at the sample points can depend strongly on phase and can even vanish. No high-frequency test sound is generated.
:::

:::history Control the converter explicitly
The [iZotope RX resampling guide](https://downloads.izotope.com/docs/rx6/52-resample/index.html) describes conversion filtering and trade-offs around the transition band. Compare those controls with the ideal switch in this illustration.
:::

## Where this leads

Choose the precision of each output sample in [[print/wordlength]].

:::summary
- Half the output rate marks the new boundary.
- Limit bandwidth before forming lower-rate samples.
- Changing rate while preserving time requires a new frame count.
- Check the converted file at its own sample rate.
:::

## Exercises

:::exercise Half rate {level=1 check="24"}
Find the Nyquist frequency in kHz for 48 kHz sampling.
:::solution
Half of 48 is 24.
:::
:::

:::exercise Another boundary {level=1 check="22.05"}
Find half of 44.1 kHz in kHz.
:::solution
Divide by two for 22.05.
:::
:::

:::exercise A fold {level=1 check="6"}
A 26 kHz tone is sampled without filtering at 32 kHz. Find the folded frequency in kHz.
:::solution
The absolute difference is six.
:::
:::

:::exercise Default fold {level=2 check="18.1"}
Find the unfiltered fold in kHz for 26 kHz at 44.1 kHz.
:::solution
Subtract 26 from 44.1 for 18.1.
:::
:::

:::exercise Within band {level=2 check="12"}
Output is 32 kHz. Find the ideal filtered output frequency in kHz for a 12 kHz input.
:::solution
It falls below 16 kHz and stays at 12.
:::
:::

:::exercise Frame count {level=2 check="88200"}
Find frames for two seconds at 44.1 kHz.
:::solution
Two times 44100 gives 88200.
:::
:::

:::exercise Above the output rate {level=3}
A 40 kHz component in the 96 kHz source is read at 32 kHz without filtering. Locate the alias and predict the ideal filtered result.
:::hint
Subtract the nearest output-rate multiple.
:::
:::solution
The nearest multiple is 32 kHz, giving 8 kHz. The ideal filter removes the 40 kHz component before the lower-rate samples are made.
:::
:::

:::exercise A double source {level=3}
A real 6 kHz component and an unfiltered 26 kHz component reach 32 kHz sampling. Can a later 6 kHz cut identify the original contributor?
:::hint
Find the folded frequency first.
:::
:::solution
Both occupy the same sampled frequency. A later cut affects their combination. Return to the source and apply the conversion filter before downsampling.
:::
:::
