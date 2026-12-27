Draw eleven dots on a graph, evenly spaced in time. A rapidly wiggling curve passes through the dots. A second, slower curve passes through every one of them too. If those dots are the only data saved by a recorder, how could a player possibly decide which vibration the microphone heard?

## What enters the recording

A microphone turns pressure changes at its diaphragm into a changing electrical signal. A recording circuit adjusts the signal level and filters the frequencies that can reach the converter. An analogue-to-digital converter measures the signal at successive instants and expresses each measurement as one of a finite set of numbers. The recording stores these numbers together with information about their timing.

:::definition Sample rate
The **sample rate** $f_s$ is the number of samples taken per second in one channel. Uniform sampling places adjacent measurements $\Delta t=1/f_s$ seconds apart. **Quantisation** is the separate process of assigning each measured amplitude to an available numerical level.
:::

:::example Counting intervals and dots
A graph runs from 0 to 5 ms inclusive. At 2000 samples per second, how many measurement dots should appear?
:::solution
The interval is $1/2000$ seconds, or 0.5 ms. There are ten intervals across the plot. Including the first dot at time zero gives eleven dots. Consecutive plots would share a boundary dot if both included both endpoints.
:::
:::

:::definition Nyquist frequency and alias
The **Nyquist frequency** is $f_s/2$. A signal known to contain only frequencies strictly below that boundary can, under ideal conditions, be recovered from an unlimited sequence of exact uniform samples. An **alias** is a different continuous signal that gives the same samples. Without a restriction on the possible input frequencies, there can be many aliases.
:::

## Two curves through the same points

:::theorem A family of indistinguishable tones
For a sine wave sampled at times $n/f_s$ with integer $n$, replacing the frequency $f$ by $f-kf_s$ leaves the samples unchanged for any integer $k$, with the same starting phase.
:::

:::proof
At sample number $n$ the phase change in radians is $-2\pi k f_s(n/f_s)=-2\pi kn$. This is a whole number of turns. A sine has the same value after any whole number of turns. Between the samples, time need not be an integer multiple of the sampling interval, so the waveforms can differ.
:::

To find the folded tone in the graph, subtract the nearest integer multiple of the sample rate. This puts the signed result within half a sample rate of zero. The readout gives its absolute frequency. A negative result matters to the drawing because a sine starting at phase zero then begins by moving downwards.

:::example The orange curve
What happens to a 1300 Hz sine sampled at 2000 Hz?
:::solution
Subtract 2000 Hz to obtain −700 Hz. Since $\sin(-x)=-\sin x$, the matching curve is a 700 Hz sine with inverted sign. At 0.5 ms the original has completed 0.65 turns and the other −0.35 turns. They differ by exactly one turn.
:::
:::

:::widget sampling
title: How does a microphone store a wave?
tone: 1300
rate: 2000
caption: At 1300 Hz and 2000 samples per second, check where the dashed curve crosses the solid one. Save the readings with Compare. Increase the sample rate to 3000, then return to 2000 and set the tone to 1000 Hz. Look closely at the dots on the centre line.
:::

:::example The vanishing recording
Why are all the samples zero at the last setting?
:::solution
The sample phase is $2\pi(1000)n/2000=\pi n$. Every sample hits a zero crossing. A different initial phase might produce alternating positive and negative readings. The exact boundary is sensitive to phase and offers no general guarantee of recovery.
:::
:::

## Preventing a false low tone

:::example Choosing a rate
A laboratory recorder must preserve tones up to 1400 Hz. Compare sample rates of 2600 and 4000 Hz.
:::solution
The first Nyquist frequency is 1300 Hz. A 1400 Hz tone can appear at 1200 Hz. The second boundary is 2000 Hz, leaving 600 Hz above the desired band for a filter to attenuate unwanted higher frequencies.
:::
:::

:::warning Filtering has to happen early
An input filter limits the bandwidth before sampling. Once two tones give exactly the same samples, no rule applied to those samples alone can reliably tell which entered. More bits reduce rounding errors in amplitude. They leave the sample times unchanged. The graph assumes perfect timing, a pure sinusoid and no quantisation.
:::

:::quiz
The sample rate doubles with the recording time unchanged. What happens to the spacing between consecutive samples?
- [x] It halves.
- [ ] It doubles.
- [ ] It depends only on the tone frequency.
:::solution
The interval is the reciprocal of sample rate.
:::
:::

:::history Digital sound on a disc (1982)
The compact disc entered the consumer market in Japan. A player reconstructs an electrical waveform from a series of stored numbers. Accurate playback depends on reproducing the timing represented by the sequence of samples.
:::

## Where this leads

Timing errors have an audible consequence when two sounds should cancel. Investigate them in [[sound/quiet]].

:::summary
- Sampling selects times and quantisation selects amplitude levels.
- Frequencies separated by a whole sample rate can share all their samples.
- Limit the input bandwidth before taking the samples.
:::

## Exercises

:::exercise {level=1 check="1500"}
Give the Nyquist frequency in Hz for 3000 samples per second.
:::solution
Half of 3000 is 1500 Hz.
:::
:::

:::exercise {level=1 check="0.25"}
Give the sample spacing in ms at 4000 samples per second.
:::solution
The spacing is $1000/4000=0.25$ ms.
:::
:::

:::exercise {level=1 check="700"}
A tone of 1300 Hz is sampled at 2000 Hz. Give the absolute folded frequency in Hz.
:::solution
Subtracting 2000 gives −700 Hz, whose magnitude is 700 Hz.
:::
:::

:::exercise {level=2}
An 1800 Hz tone is sampled at 1000 Hz. Find the nearest signed alias and its magnitude.
:::solution
Subtract twice the rate. The result is $1800-2000=-200$ Hz, with magnitude 200 Hz.
:::
:::

:::exercise {level=2}
A plot covers 5 ms at 4000 samples per second and includes both endpoints. How many sample dots appear?
:::solution
There are $0.005(4000)=20$ intervals and 21 dots.
:::
:::

:::exercise {level=2}
Does doubling the amplitude resolution remove an alias if the sampling rate stays the same?
:::solution
No. Signals agreeing exactly at every sampling time agree even with perfect amplitude resolution.
:::
:::

:::exercise {level=3}
Find two distinct positive frequencies below 5000 Hz whose zero-phase sine waves have exactly the same samples as a 350 Hz sine at a 2000 Hz sample rate.
:::hint
Use integer multiples of the sample rate.
:::
:::solution
Add one and two sample rates to 350. The tones at 2350 Hz and 4350 Hz gain one and two full turns respectively between successive samples, preserving every sampled value.
:::
:::

:::exercise {level=3}
At exactly half the sample rate, compare a sine wave starting at zero phase with one starting a quarter cycle later in phase.
:::hint
Write the phase at the integer sample number $n$.
:::
:::solution
The first produces $\sin(\pi n)=0$ for every sample. The second gives $\sin(\pi n+\pi/2)=(-1)^n$ for unit amplitude, alternating between the two extremes.
:::
:::
