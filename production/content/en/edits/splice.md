One crossfade makes the middle of a room recording dip. The same curve applied between aligned copies of a sustained tone sounds smooth. Switch to an equal-power crossfade and the room holds steady, but the copied tone gets louder in the middle. The recordings carry different amounts of shared information. A good fade law takes that relationship into account.

## Read the two gain curves

:::definition Crossfade {#def-fade}
A **crossfade** overlaps two signals while reducing the outgoing gain $a$ and raising the incoming gain $b$. Let $u$ run from zero at the start to one at the end. A linear fade uses $a=1-u$ and $b=u$, so the two amplitude gains always add to one.
:::

:::definition Correlation in the overlap {#def-correlation}
For two signals with their mean offsets removed, **correlation** $\rho$ describes how closely their sample changes agree. Identical aligned copies have $\rho=1$. Opposite copies have $\rho=-1$. Unrelated recordings often give values near zero over a suitable measurement window.
:::

A common equal-power pair uses $a=\cos(\pi u/2)$ and $b=\sin(\pi u/2)$. Squaring and adding gives one throughout the fade. At halfway both gains are about 0.707. A linear pair gives 0.5 each at that point. Which pair keeps the combined signal steady depends on what is being multiplied.

:::theorem The missing cross term {#the-cross}
Assume equal input RMS levels and locally constant gains. The ratio of output RMS to either input is $M=\sqrt{a^2+b^2+2\rho ab}$. Its level change is $20\log_{10}M$ dB for $M>0$.
:::

:::proof
Scale both inputs $x$ and $y$ to unit RMS. Square $ax+by$ and average the result. The mean squares of $x$ and $y$ are each one. Their mean product is the correlation for these normalised signals. Taking the square root returns an amplitude measure.
:::

:::example A sag in room tone
Two different recordings of a steady room have equal RMS and negligible correlation. What does a linear midpoint do?
:::solution
Use $a=b=0.5$ and $\rho=0$. The ratio is $\sqrt{0.5}=0.707$ approximately. The level dips about 3.01 dB. The gain sum alone would have missed this drop.
:::
:::

:::widget splice
title: Choose the crossfade curve
position: 50
corr: 0
law: 1
caption: Compare the midpoint at correlation zero and Equal power set to 1. Switch the law to 0. Try correlations 1 and −1 under both laws. Follow the green RMS curve and use At cursor for a short stationary comparison at low level.
:::

:::example A steady background
Use equal power on the same unrelated material. Why does the midpoint dip disappear?
:::solution
The two squared gains sum to one and the cross term is zero. The RMS ratio stays one throughout the transition under these assumptions. A measured dip could still indicate that the source levels differ.
:::
:::

:::example Aligned copies
At the equal-power midpoint, replace both recordings with the same waveform in perfect alignment. How large is the bump?
:::solution
For $\rho=1$ the expression reduces to $a+b$ for these positive gains. At the midpoint that is $\sqrt{2}$, about +3.01 dB. A linear fade keeps the gain sum at one and removes the bump.
:::
:::

:::example A hole no curve can fill
A sustained tone arrives in opposite polarity on the two sides of the join. What happens at the midpoint?
:::solution
For $\rho=-1$ the ratio becomes $\lvert a-b\rvert$. Both laws have equal gains at the midpoint, so the two copies cancel. Check polarity, alignment and the selected transition point before choosing another curve.
:::
:::

## Find a place where the join can breathe

Use the recording’s spare handles to overlap a low-energy stretch. If the outgoing hit has a distinct release, protect it from the incoming attack. A long fade can double a consonant or soften a transient. A very short one can expose a change in room noise. Change the position before assuming the length is wrong.

:::intuition Compare two joins
Duplicate a transition between original takes. Keep the same overlap in both copies and use a linear pair on one, equal power on the other. Match the incoming and outgoing backgrounds first. Listen from several seconds before the join through the next attack. Inspect the centre on an RMS meter and check mono playback. Repeat after moving both fade boundaries earlier by the same amount. Save the curve and position that preserve the intended articulation.
:::

:::quiz
Which relation justifies equal-power gains when both inputs have equal RMS?
- [ ] They are exact duplicates
- [x] Their local correlation is near zero
- [ ] They are opposite copies
:::solution
Near zero correlation makes the cross term small. The squared gains then control the result.
:::
:::

:::warning The audition freezes the gains
The lab uses two 330 Hz sines with a phase difference chosen for the requested correlation. It plays the mix at the cursor. Real audio changes correlation over time and frequency, and a very brief transition may contain too few cycles for a stable RMS estimate.
:::

:::history Curves in a region editor
The [Ardour fades guide](https://manual.ardour.org/editing-and-arranging/create-region-fades-and-crossfades/) shows how fades attach to overlapping regions. The gain curves belong to the edit and can be revised while keeping the source recordings intact.
:::

## Where this leads

Adjust the timing inside an interval in [[edits/warp]] and revisit the cross term on a bus in [[console/subgroup]].

:::summary
- Linear gains add to one.
- Equal-power gains have squared sum one.
- Correlation determines the cross term.
- Audition the position and length as well as the curve.
:::

## Exercises

:::exercise Outgoing {level=1 check="0.75"}
Find the outgoing linear gain one quarter through the fade.
:::solution
Subtract 0.25 from one for 0.75.
:::
:::

:::exercise Start {level=1 check="0"}
At the start, find the incoming gain under either law.
:::solution
Both begin with zero incoming gain.
:::
:::

:::exercise Copies {level=1 check="1"}
Find the correlation of two aligned identical nonconstant waveforms.
:::solution
Perfect agreement gives one.
:::
:::

:::exercise Steady power {level=2 check="0"}
Find the dB change halfway through an equal-power fade of uncorrelated equal-RMS inputs.
:::solution
The RMS ratio is one, so the change is zero.
:::
:::

:::exercise Choose a law {level=2}
Which law keeps two identical aligned copies steady? Explain.
:::solution
Linear gains add to one, so the original waveform is preserved.
:::
:::

:::exercise Partial opposition {level=2 check="0.5"}
For linear midpoint gains and correlation −0.5, find the RMS ratio.
:::solution
The squared ratio is $0.25+0.25-0.25=0.25$, giving 0.5.
:::
:::

:::exercise A middle correlation {level=3}
For equal-power midpoint gains and correlation 0.5, estimate the change in dB.
:::hint
Calculate the square of the RMS ratio first.
:::
:::solution
The squared gains sum to one and the cross term is 0.5. The change is $10\log_{10}(1.5)$, about +1.76 dB.
:::
:::

:::exercise Unequal backgrounds {level=3}
One unrelated input has twice the RMS of the other. Find the equal-power midpoint RMS relative to the quieter input.
:::hint
Weight each input mean square by its squared gain.
:::
:::solution
Scale the inputs to one and two. Their weighted mean squares sum to $0.5(1)+0.5(4)=2.5$. The ratio is about 1.58. Match levels first if a steady background is desired.
:::
:::
