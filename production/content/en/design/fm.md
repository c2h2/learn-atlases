A slow oscillator can make one note wobble in pitch. Push the modulation rate into the audio range and the ear begins to hear a different colour. Spectral lines appear on either side of the original frequency. Their positions are predictable, so you can aim for a hollow, bright or metallic source without turning several controls at random.

## Give the oscillators different roles

:::definition Carrier and modulator {#def-carrier}
The **carrier** is the oscillator whose output we hear. In this study its unmodulated frequency $f_c$ is 440 Hz. The **modulator** is a sine wave of frequency $f_m$ that changes the carrier’s phase. The ratio control sets $r=f_m/f_c$. The modulator has no separate audible route.
:::

:::definition Modulation index {#def-index}
For the sinusoidal model $x(t)=\sin(2\pi f_c t+I\sin(2\pi f_m t))$, the **index** $I$ gives the peak phase excursion in radians. The peak frequency deviation is $\Delta f=I f_m$ Hz. Holding index fixed while changing modulator frequency therefore changes the absolute frequency deviation.
:::

To see where that second expression comes from, track the angle inside the outer sine. Its rate of change divided by $2\pi$ gives instantaneous frequency, here $f_c+I f_m\cos(2\pi f_m t)$. The cosine moves between −1 and one. Its coefficient gives the magnitude of the maximum departure from the carrier frequency.

:::example Read the first patch
With a ratio of 0.5 and index 1.5, find the modulator and the peak deviation. What does index zero do?
:::solution
The modulator runs at 220 Hz. Multiplying by 1.5 gives 330 Hz of deviation. With index zero the extra phase term disappears and the output returns to the 440 Hz carrier alone.
:::
:::

:::theorem Where sidebands can appear {#the-sidebands}
A stationary sinusoidally modulated carrier has candidate spectral lines at $f_c+n f_m$ for integer orders $n$. For a real sine, negative frequencies contribute at the corresponding positive frequency with reversed sign. Actual line strength depends on the index and any coincident orders.
:::

:::proof
The phase multiplier $e^{iI\sin(2\pi f_m t)}$ repeats once per modulator cycle. Its Fourier series contains integer multiples of $f_m$. Multiplying by $e^{i2\pi f_c t}$ shifts those multiples by $f_c$. Taking the imaginary part gives the sine output. The identity $\sin(-x)=-\sin(x)$ explains the sign when negative lines fold.
:::

:::widget fm
title: Place the sidebands of a modulated tone
ratio: 0.5
index: 1.5
caption: Compare ratio 0.5 and index 1.5. Take the index to zero and then increase it slowly. Watch which bars grow and which shrink. Restore index 1.5 and move the ratio to 1.5. Compare the first pair and the peak deviation.
:::

:::example Count the first neighbours
At ratio 0.5, locate the first and second pairs around 440 Hz. Should you expect an audible zero-frequency sine?
:::solution
The first pair is $440\pm220$, giving 220 and 660 Hz. The second is $440\pm440$, giving zero and 880 Hz. In this zero-phase sine expansion the zero-frequency sine contributes nothing. A candidate position can have zero amplitude.
:::
:::

:::example A negative lower side
Set the ratio to 1.5. Where does the first lower sideband appear on a real-frequency magnitude display?
:::solution
The modulator becomes 660 Hz. Subtracting gives −220 Hz, represented at +220 Hz with a signed contribution. The upper neighbour lands at 1100 Hz. This reflection around zero is distinct from digital aliasing around half the sample rate.
:::
:::

## Keep one design variable fixed

:::example Change spacing while keeping deviation
The original deviation is 330 Hz. Set the modulator to 440 Hz. Which index would keep the same deviation? Can the slider reach it exactly?
:::solution
Use $I=330/440=0.75$. The slider steps by 0.1. Try 0.7 and 0.8, giving 308 and 352 Hz. Each misses by 22 Hz in a different direction. The sideband spacing has changed in either case.
:::
:::

:::intuition Build a two-operator study
Choose a synthesizer with a simple serial pair of operators. Route only the carrier to the output and hold its level steady. Begin with the modulator level at zero, select a frequency ratio and introduce modulation gradually. Observe an analyser while comparing equal-length held notes. Save two versions differing in ratio alone. Then put a short decay on the modulator level so the bright opening settles to a simpler tone. Check the patch at a higher key for unwanted high-frequency products.
:::

:::quiz
Which change keeps the candidate line positions fixed but changes their strengths in this model?
- [ ] Move the carrier
- [x] Change only the index
- [ ] Double the modulator frequency
:::solution
The position formula contains both frequencies. The index controls how much each order contributes.
:::
:::

:::warning The display shows seven candidate orders
The plot estimates coefficients for orders −3 through +3 and adds signed contributions that share a frequency before drawing magnitudes. The listening signal uses the full phase equation. Higher orders can contribute substantially at larger indices. A real synthesizer’s operator level may use a scale unrelated to this numerical index.
:::

:::history The spectrum of FM
John Chowning’s [1973 AES paper](https://aes.org/publications/elibrary/elibrary-page/?id=1954) analysed the synthesis of complex spectra by frequency modulation. [Yamaha’s history](https://hub.yamaha.com/keyboards/synthesizers/history-of-the-synthesizer-part-2/) describes how the idea became a keyboard instrument.
:::

## Where this leads

Compare this one modulated voice with several closely tuned ones in [[design/stack]].

:::summary
- The ratio sets the modulator frequency relative to the carrier.
- Peak deviation equals index times modulator frequency.
- Sideband candidates are spaced by the modulator frequency.
- Coincident signed contributions can reinforce or cancel.
:::

## Exercises

:::exercise Half ratio {level=1 check="220"}
For carrier 440 Hz and ratio 0.5, enter modulator Hz.
:::solution
Half of 440 is 220 Hz.
:::
:::

:::exercise No modulation {level=1 check="0"}
Find peak deviation in Hz at index zero.
:::solution
The product with zero gives zero.
:::
:::

:::exercise Upper line {level=1 check="660"}
Find the first upper line in Hz for carrier 440 and modulator 220 Hz.
:::solution
Add the frequencies to obtain 660 Hz.
:::
:::

:::exercise Deviation {level=2 check="440"}
At 220 Hz modulation and index two, find peak deviation in Hz.
:::solution
Multiply two by 220 for 440 Hz.
:::
:::

:::exercise First lower line {level=2 check="110"}
For ratio 0.75 and carrier 440 Hz, enter the first lower line in Hz.
:::solution
Subtract 330 from 440 to obtain 110 Hz.
:::
:::

:::exercise Solve for index {level=2 check="1.5"}
Target deviation is 660 Hz with a 440 Hz modulator. Find index.
:::solution
Divide 660 by 440 to get 1.5.
:::
:::

:::exercise Coincidence {level=3}
At ratio 0.5, which negative order within the plot lands on 220 Hz after reflection in addition to order −1?
:::hint
Find a candidate at −220 Hz.
:::
:::solution
Order −3 gives $440-3(220)=-220$ Hz. It contributes at +220 Hz with sign reversed. The plotted amplitude depends on both terms.
:::
:::

:::exercise Preserve a ratio {level=3}
A receiver doubles the carrier and keeps both ratio and index fixed. Predict the modulator, spacing and deviation relative to the original.
:::hint
Start with the ratio definition.
:::
:::solution
The modulator doubles because the ratio is fixed. The line spacing therefore doubles, and the index times that new frequency gives double the deviation.
:::
:::
