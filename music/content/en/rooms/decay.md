The ensemble stops together. The room keeps sounding. A wave arriving now might have visited the ceiling and several walls. A moment later thousands of paths overlap. Instead of drawing each one, count how much energy their encounters with the surfaces remove.

## Follow one frequency band

:::definition Reverberation time {#def-rt}
The **reverberation time** $T_{60}$ is the time for sound level to fall by 60 dB after a steady source stops, in a specified frequency band. A decay of 60 dB means the remaining mean square pressure is one millionth of its starting value.
:::

A diffuse sound field contains arrivals from many directions with similar average energy density across the room. If each short interval removes the same fraction of what remains, energy decays exponentially. Its logarithm falls along a straight line. That is why a plot of level against time is convenient.

:::example Infer a slope
A smooth part of a measured decay falls by 20 dB in 0.4 s. What decay time would the same slope predict?
:::solution
A 60 dB drop is three times as large, so extrapolation gives $3\times0.4=1.2$ s. This estimate requires the same decay rate over the extrapolated range.
:::
:::

:::definition Equivalent absorption area {#def-absorption}
The absorption coefficient $\alpha_i$ describes the fraction of incident sound energy lost from the reflected field at a surface. An area $S_i$ contributes $\alpha_i S_i$ square metres of equivalent full absorption. Add the contributions to get $A=\sum_i\alpha_i S_i$.
:::

:::example A weighted average
One surface covers 100 square metres with coefficient 0.10. Another covers 20 square metres with coefficient 0.40. Find their total absorption and mean coefficient.
:::solution
They contribute 10 and 8 square metres. Divide 18 by the combined surface area 120 to get 0.15. A simple average of the two coefficients would overemphasise the small surface.
:::
:::

:::quiz
Which property should be recorded along with a decay time?
- [x] The frequency band
- [ ] Only the musical key
- [ ] The display colour
:::solution
A surface can absorb high frequencies and low frequencies differently.
:::
:::

## Balance volume and absorption

:::theorem Sabine’s estimate {#the-sabine}
For an approximately diffuse room with modest, well-distributed absorption, $T_{60}\approx0.161V/A$ seconds when volume $V$ is in cubic metres and $A$ in square metres.
:::

:::proof
In the diffuse model, a sound energy density $E/V$ sends average power $cE/(4V)$ to each square metre. The factor one quarter comes from averaging the normal component of travel over all incident directions. The energy loss rate is then $cAE/(4V)$. The exponential time constant is $4V/(cA)$, and a millionfold drop takes $\ln(10^6)$ time constants. For $c=343$ m/s their product gives the stated coefficient.
:::

:::widget decay
size: studio
absorption: 0.15
caption: Keep the studio selected and increase absorption from 0.15 to 0.30. Compare the numbers beside the endpoint and check the changing time scale. Restore 0.15 and switch rooms. Which room has the largest ratio of volume to surface area?
:::

:::example The studio
Estimate decay for an empty rectangular room 6 m by 5 m by 3 m with mean coefficient 0.15.
:::solution
Volume is 90 cubic metres. The six faces have total area $2(30+18+15)=126$ square metres. Thus $A=18.9$ square metres and $T_{60}\approx0.161\times90/18.9=0.767$ s.
:::
:::

:::example Swap one surface
Replace 10 square metres of that room’s original 0.15 surface with a material rated 0.45 in this band. Find the new estimate.
:::solution
Only the difference contributes additional absorption. Add $10(0.45-0.15)=3$ square metres to 18.9. The new estimate is $14.49/21.9\approx0.662$ s.
:::
:::

:::warning Read the shape before fitting a line
Strong room modes, coupled spaces or a highly absorbing surface can give a poor diffuse approximation. Background noise can flatten the late part of a decay. Comparing multiple receiver positions and frequency bands helps reveal such departures.
:::

:::quiz
If the volume stays fixed and equivalent absorption doubles, what does Sabine’s model predict?
- [ ] Twice the time
- [ ] Unchanged time
- [x] Half the time
:::solution
Absorption appears in the denominator.
:::
:::

:::history Acoustics enters the concert hall
Sabine applied his research to Boston’s [Symphony Hall](https://www.bso.org/symphony-hall/about/history), which opened in 1900. A [reverberation estimate](https://phys.libretexts.org/Bookshelves/Waves_and_Acoustics/Acoustics/01%3A_Fundamentals/1.02%3A_Fundamentals_of_Room_Acoustics) links architectural volume to the surfaces and objects that remove energy.
:::

## Where this leads

Turn a measured pressure trace into a sequence of numbers in [[digital/sampling]].

:::summary
- Reverberation time refers to a 60 dB drop in a specified band.
- A constant fractional energy loss produces a straight line on a dB plot.
- Weight each absorption coefficient by the area it covers.
- Check the diffuse-field approximation before relying on the volume-to-absorption ratio.
:::

## Exercises

:::exercise A ceiling {level=1 check="30"}
Find the equivalent absorption in square metres of a 150 square metre ceiling with coefficient 0.20.
:::solution
Multiply 150 by 0.20 to get 30 square metres.
:::
:::

:::exercise A straight slope {level=1 check="0.9"}
A decay falls 30 dB in 0.45 s at a steady rate. Predict the time for 60 dB in seconds.
:::solution
Double the interval to obtain 0.90 s.
:::
:::

:::exercise Pressure ratio {level=1 check="0.001"}
What fraction of the initial rms pressure remains after a 60 dB decrease?
:::solution
Use $10^{-60/20}=0.001$. Squaring this gives the corresponding mean square fraction.
:::
:::

:::exercise Volume and absorption {level=2 check="1.61"}
Estimate the decay time in seconds for volume 600 cubic metres and equivalent absorption 60 square metres.
:::solution
Calculate $0.161\times600/60=1.61$ s.
:::
:::

:::exercise A replacement {level=2 check="40"}
Replace 100 square metres of coefficient 0.20 by 0.60. How many square metres of equivalent absorption are added?
:::solution
Use the difference in coefficients. The gain is $100(0.60-0.20)=40$ square metres.
:::
:::

:::exercise A larger hall {level=2 check="992"}
Find the total surface area in square metres of the 20 by 12 by 8 m hall in the lab.
:::solution
Add both faces of each kind to obtain $2(240+160+96)=992$.
:::
:::

:::exercise A scale model {level=3}
Double every linear dimension of a room and preserve its average absorption coefficient. Predict the change in the model decay time.
:::hint
Compare how lengths enter area and volume.
:::
:::solution
Volume grows eightfold and absorption area grows fourfold. Their ratio doubles, so the predicted time doubles.
:::
:::

:::exercise Two slopes {level=3}
The first 20 dB fall takes 0.30 s and the next 20 dB takes 0.60 s. What two extrapolations are possible, and how would you report them?
:::hint
Fit each segment separately.
:::
:::solution
The two slopes separately imply 0.90 s and 1.80 s. Give the ranges used, inspect the noise floor and describe the change of slope. A single diffuse decay would miss this evidence.
:::
:::
