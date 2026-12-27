A sustained tone and a short burst can drive the peak meter to exactly the same mark. The burst leaves most of the measurement window empty, so it carries less average energy. Before adjusting a master, ask which of those properties a meter reports. Two readings taken over the same interval can tell you more about the shape of the sound than either reading alone.

## Measure one interval in two ways

:::definition Sample peak and RMS {#def-peak}
The **sample peak** is the largest absolute sample value in a selected interval. **Root mean square**, or RMS, is the square root of the average of all squared sample values there. Squaring makes negative and positive samples contribute equally. Silence contributes zeros to the average when the whole interval is included.
:::

:::definition Crest factor {#def-crest}
The **crest factor** is the ratio of peak amplitude to RMS amplitude, expressed here in dB. With a common reference it equals peak level minus RMS level. Our RMS scale uses an amplitude of one as 0 dBFS for both peak and RMS. An uninterrupted sine with unit peak then has RMS level around −3.01 dBFS.
:::

:::example A four-sample test
The samples in a short window are 0, 0.5, 0 and −0.5. Find peak, RMS and crest factor.
:::solution
The peak is 0.5. Mean square is $(0+0.25+0+0.25)/4=0.125$. Its square root is about 0.354. Dividing peak by RMS gives $\sqrt{2}$, or about 3.01 dB. The two nonzero samples both contribute energy even though their signed average is zero.
:::
:::

:::theorem A sine wave mixed with silence {#the-duty}
Let the sinusoidal peak level be $P$ dBFS and the fraction of the window occupied by whole cycles be $d$. For the model, RMS level is $P+10\log_{10}(d/2)$ dBFS and crest factor is $10\log_{10}(2/d)$ dB.
:::

:::proof
A sine wave with peak amplitude $a$ has mean square $a^2/2$ over whole cycles. The silence occupies fraction $1-d$ and adds zero. The whole window therefore has mean square $da^2/2$. Take the square root for RMS and convert to decibels. Subtract the result from the peak level to obtain crest factor.
:::

:::widget meters
title: Read peak and average together
peak: -6
duty: 50
caption: Save −6 dBFS peak and 50 percent tone with Compare. Set Tone on to 100 percent and then 25 percent. Keep the peak unchanged. At low volume listen to the difference in duration. Now lower peak by 6 dB at fixed duty and watch both meters.
:::

:::example The default half-window
The tone peaks at −6 dBFS and sounds for half the window. What RMS and crest factor should appear?
:::solution
The power factor relative to squared peak is $0.5/2=0.25$. Its level is about −6.02 dB relative to peak. The RMS meter reads −12.02 dBFS and crest factor is 6.02 dB. The first 3.01 dB comes from the sine shape and the next 3.01 from silence.
:::
:::

## Preserve the measurement window

:::example A short hit inside a long selection
Keep peak at −6 dBFS but let the tone occupy one quarter of the window. What changes?
:::solution
Mean square halves relative to the default and RMS level falls about 3.01 dB to −15.03 dBFS. Peak stays at −6 and crest factor grows to about 9.03 dB. Selecting only the sounding part would produce a smaller crest factor.
:::
:::

:::example Turn down the complete master
An unchanged performance peaks at −3 dBFS and measures −15 dBFS RMS. You lower a final linear gain by 4 dB. What happens to its crest factor?
:::solution
Peak becomes −7 and RMS becomes −19 dBFS. Their 12 dB difference stays fixed. If the measured crest factor changes, check for level-dependent processing after that gain or different start and end points in the analysis.
:::
:::

:::intuition Measure two sections of one mix
Choose one exposed passage and one dense passage from your own arrangement. Set the same meter convention and select equal durations. Record peak and RMS for each, noting whether your meter displays a moving average or a value over the complete selection. Compute crest factors. Then include a silent lead-in on one selection and repeat. Use the difference to explain why a file-wide number alone can misrepresent the dynamics of a short section. Return to the original boundaries before comparing two masters.
:::

:::quiz
The peak stays fixed while more silence enters the window. What happens to crest factor?
- [ ] It decreases
- [x] It increases
- [ ] It stays fixed
:::solution
The average falls while the peak stays put, increasing the difference.
:::
:::

:::warning Meter calibration matters
Some RMS meters add an offset so that a full-scale sine reads 0 dBFS RMS. Establish the convention with a steady test before subtracting meter readings. The drawing uses illustrative cycles and the audition uses a 400 Hz tone with short playback ramps. The formula uses ideal whole cycles and exact silence.
:::

:::history Different readings from the same sine
[iZotope’s discussion of crest factor](https://izotope.com/community/blog/what-is-crest-factor) describes the reference offsets found in RMS displays. A written meter convention makes historical session notes useful when moving to another workstation.
:::

## Where this leads

See how a programme loudness meter treats quiet blocks in [[finish/loudness]].

:::summary
- Peak and RMS answer different questions about one interval.
- A common linear trim preserves crest factor.
- Silence contributes zero to an ungated mean square.
- Record the meter convention and the exact start and end of the measurement window.
:::

## Exercises

:::exercise Peak {level=1 check="0.8"}
Samples are −0.8, 0.2 and 0.4. Find peak amplitude.
:::solution
The largest magnitude is 0.8.
:::
:::

:::exercise Crest {level=1 check="10"}
Peak −4 and RMS −14 dBFS use one reference. Find crest factor in dB.
:::solution
Subtract −14 from −4 for ten.
:::
:::

:::exercise RMS {level=1 check="0.5"}
Mean square equals 0.25. Find RMS amplitude.
:::solution
The positive square root is 0.5.
:::
:::

:::exercise Full window {level=2}
Find the model crest factor for a continuous sine.
:::solution
Use $10\log_{10}2$, about 3.01 dB.
:::
:::

:::exercise Lower duty {level=2}
What happens to RMS level if the active fraction halves?
:::solution
Mean square halves and level falls about 3.01 dB.
:::
:::

:::exercise Fixed trim {level=2 check="-20"}
RMS is −14 dBFS and linear gain falls 6 dB. Find new RMS in dBFS.
:::solution
Subtract six to get −20.
:::
:::

:::exercise Recover the duty fraction {level=3}
A gated sine has crest factor 10 dB on this scale. What fraction is active?
:::hint
Undo the base-ten logarithm.
:::
:::solution
Solve $2/d=10$ to obtain $d=0.2$, or 20 percent.
:::
:::

:::exercise A misleading comparison {level=3}
A meter reads peak −6 dBFS for a steady sine and also shows RMS −6 dBFS. Why might this disagree with the graph?
:::hint
Check the meter documentation and a known test first.
:::
:::solution
A sine-referenced RMS meter can add about 3.01 dB. Confirm calibration, then remove that offset to compare with the unit-amplitude reference used here.
:::
:::
