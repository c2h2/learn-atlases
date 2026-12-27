A musician in an open field plays at a steady level. Two microphones in front of the player are 2 m and 4 m away. How might the recordings differ? To isolate the effect of distance, imagine a source that is small compared with the wavelength and radiates equally in all directions. Remove the ground and every other reflecting surface for this first calculation.

## Account for the energy

:::definition Direct sound {#def-direct}
**Direct sound** arrives along the unobstructed path from source to receiver. A **free field** has no significant reflections. Here the medium is homogeneous and we ignore absorption along the path, so all the radiated power crosses every sphere centred on the source.
:::

:::definition Intensity {#def-flux}
The **intensity** $I$ of a travelling wave is the average power crossing unit area perpendicular to its travel. Measure acoustic power $P$ in watts and intensity in watts per square metre. A receiver covering the same small area intercepts less power as the wavefront expands.
:::

:::example One sphere
An omnidirectional source radiates 0.10 W of acoustic power. What is the intensity at 2 m?
:::solution
A sphere of radius 2 m has area $4\pi\times2^2\approx50.27$ square metres. Spread the power over that area to obtain about $0.00199$ watts per square metre.
:::
:::

:::theorem Spherical spreading {#the-spreading}
For a steady isotropic source in the lossless free field, $I=P/(4\pi r^2)$. At positions in the progressive far field, the rms pressure ratio obeys $p_2/p_1=r_1/r_2$.
:::

:::proof
The area intercepting the fixed power grows as $r^2$. Hence $I_2/I_1=(r_1/r_2)^2$. For an outward travelling wave in the same medium the intensity is proportional to squared rms pressure. Take the positive square root to recover the pressure ratio.
:::

:::widget distance
metres: 2.0
caption: Read the three results at 2 m. Move to 4 m and then 8 m. Which two numbers change by a fixed factor at each move? Which one changes by the same amount?
:::

:::quiz
At three times the distance, what fraction of the earlier intensity remains?
- [ ] One third
- [x] One ninth
- [ ] One sixth
:::solution
The sphere has nine times the original area. Pressure falls to one third.
:::
:::

## A level difference needs two distances

For pressure levels the change is $\Delta L=20\log_{10}(p_2/p_1)$. Substitute the distance result to get $\Delta L=-20\log_{10}(r_2/r_1)$ in decibels. The lab fixes its first position at 1 m. A negative reading means a decrease relative to that position. It gives no absolute pressure without a reference measurement.

:::example Compare the microphones
Estimate the change from 2 m to 4 m if the closer microphone reports 74 dB sound pressure level.
:::solution
Doubling distance halves pressure, giving $20\log_{10}(1/2)\approx-6.02$ dB. The farther microphone should read about 68 dB for the direct wave.
:::
:::

:::example Same move, different result
Move another 2 m, from 4 to 6 m. Is the loss another 6 dB?
:::solution
The ratio is now 1.5. The loss is $20\log_{10}(1.5)\approx3.52$ dB. The predicted level becomes about 64.5 dB.
:::
:::

:::example Work backwards
How far from an ideal source is the direct level 10 dB below its value at 2 m?
:::solution
Solve $20\log_{10}(r/2)=10$. The ratio is $10^{0.5}\approx3.16$, placing the receiver about 6.32 m away.
:::
:::

## An actual seat

:::warning Separate direct and total sound
A stage source may be directional or distributed. Close to an instrument, small position changes can sample different parts of its vibration. Indoors a microphone also receives energy from many directions. A room measurement may fall much less steeply, or fluctuate sharply at a particular frequency.
:::

:::quiz
Which comparison best isolates spreading?
- [ ] Two seats in different halls
- [ ] A near seat and a recording behind a screen
- [x] Two receivers along one ray in a free field
:::solution
Holding direction and source power fixed reduces other causes of a level change.
:::
:::

:::history Listening from different seats
Leo Beranek’s 1962 [Music, Acoustics and Architecture](https://www.si.edu/object/music-acoustics-architecture%3Asiris_sil_25719) compared concert halls using measurements and listening judgements. The [intensity calculation](https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity) here describes one contribution to a listener’s impression.
:::

## Where this leads

Put a wall back into the picture and trace the second arrival in [[rooms/reflection]].

:::summary
- The sphere carries the same power through a larger area.
- In the model, intensity falls as inverse distance squared.
- Rms pressure falls as inverse distance.
- Each doubling of distance lowers direct level by about 6 dB.
:::

## Exercises

:::exercise Sphere area {level=1 check="16"}
From 1 to 4 m, by what factor does the sphere area grow?
:::solution
Square the radius ratio 4 to get 16.
:::
:::

:::exercise Pressure ratio {level=1 check="0.2"}
What is the direct rms pressure at 5 m divided by the value at 1 m?
:::solution
The ratio is $1/5=0.2$.
:::
:::

:::exercise A decade of distance {level=1 check="-20"}
Find the signed level change in dB from 1 m to 10 m.
:::solution
The logarithm of ten is one, giving −20 dB.
:::
:::

:::exercise Intensity at a new seat {level=2 check="0.01"}
At 2 m intensity is 0.09 watts per square metre. Find the intensity at 6 m in the same units.
:::solution
Divide 0.09 by the squared distance ratio 9 to obtain 0.01.
:::
:::

:::exercise Moving closer {level=2 check="3"}
At 9 m, rms pressure is 0.02 Pa. Where in metres would you expect 0.06 Pa?
:::solution
To triple pressure, divide the distance by three. The new distance is 3 m.
:::
:::

:::exercise Four doublings {level=2}
Estimate the change in direct level from 1 to 16 m using a simple mental rule.
:::solution
Pass through 2, 4, 8 and 16 m. Four losses of about 6 dB give a fall of about 24 dB.
:::
:::

:::exercise Change the source {level=3}
A second test doubles acoustic power while doubling distance. How does the intensity compare with the first test?
:::hint
Keep power in the numerator of the sphere formula.
:::
:::solution
Power doubles and area grows fourfold. The new intensity is half the old one, a level change of about −3 dB.
:::
:::

:::exercise Diagnose an exception {level=3}
An indoor test finds a drop of 1 dB from 3 to 6 m. Suggest a way to test whether later arrivals explain the discrepancy.
:::hint
Think about when different paths reach the receiver.
:::
:::solution
Record short impulses at both positions and compare the earliest arrivals separately where timing allows. A larger drop in the direct window than in the full response supports a contribution from reflections.
:::
:::
