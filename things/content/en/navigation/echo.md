An ultrasonic parking display shows a wall 1.7 metres away. Hidden inside the small round sensor is a circuit that has just timed an interval of about ten milliseconds. A tiny error in deciding when the echo began will change the distance on the display. How can one short sound tell us the size of a gap?

## Sending a burst and listening for a return

:::definition Pulse and echo
An **ultrasonic pulse** is a brief burst of sound above the usual range of human hearing. An **echo** is a returning part of a wave reflected from a surface. A parking sensor can emit a burst, listen for a matching return and measure the elapsed time on a single clock.
:::

A common ultrasonic transducer contains a piezoelectric element. An alternating voltage can make it vibrate and launch a sound wave. Pressure from a returning wave can in turn generate a small electrical signal. A circuit amplifies the received waveform and looks for an echo strong enough to distinguish from background noise. The model separates the outward and return arrows so you can see both journeys.

:::definition Time of flight
The **round-trip time of flight** $t$ is the interval from the launch of the sound to its arrival back at the receiver, after any known electronics delays are removed. It includes both the trip towards the wall and the trip back. The **gap** $d$ in the experiment is the one-way perpendicular distance to a flat wall.
:::

## Why the clock gives twice the distance

:::theorem From round-trip time to gap
Assume a stationary target, a co-located transmitter and receiver, and the same constant sound speed $c$ in both directions. The gap is $d=ct/2$.
:::

:::proof
Each leg takes $d/c$ seconds. The timer runs through both legs, so $t=d/c+d/c=2d/c$. Rearranging gives the one-way distance. Any constant offset in the clock reading cancels because the same clock provides the start and finish readings.
:::

:::example The displayed distance
What should a ten-millisecond return mean at a sound speed of 340 m/s?
:::solution
Convert 10 ms to 0.010 s. The full path is $340(0.010)=3.40$ m. Half of this gives the displayed 1.70 m. The outward journey takes 5 ms and the return journey another 5 ms.
:::
:::

:::widget echo
title: How does a parking sensor measure a gap?
gap: 1.7
speed: 340
caption: Press Play and watch the marker go out and return. The motion is slowed down. Save a 1.7 m gap at 340 m/s with Compare. Set the gap to 0.85 m. Then restore the original gap and raise the speed to 360 m/s. Which adjustment halves the measured time?
:::

:::example Moving the reflector
A wall moves from 1.70 m to 0.85 m between measurements. The sound speed stays at 340 m/s. What is the new round-trip time?
:::solution
The path is now 1.70 m. Dividing by 340 m/s gives 0.005 s or 5 ms. Every centimetre removed from the one-way gap removes two centimetres from the path measured by the clock.
:::
:::

## Separating a timing error from a speed error

The sound speed in air depends on conditions, including temperature. In the experiment changing speed immediately changes the measured time for the same wall. A real instrument has the reverse problem. It knows the elapsed time and must supply an estimate of the speed before it can report the gap.

:::example The wrong speed
The actual speed is 350 m/s across a gap of 1.75 m. A processor assumes 340 m/s. What distance does it show?
:::solution
The true travel time is $2(1.75)/350=0.010$ s. The processor returns $340(0.010)/2=1.70$ m. The 5 cm shortfall comes from the assumed speed even though the timer was accurate.
:::
:::

:::example A late detection
Suppose the electronics consistently identify the return 0.20 ms late. Find the resulting distance bias at 340 m/s.
:::solution
The extra time adds $340(0.00020)/2=0.034$ m, or 3.4 cm. This error adds a fixed length to every reading. The previous speed error instead scaled with the size of the gap.
:::
:::

:::warning The first detected echo has a path of its own
An angled surface can reflect sound away. A weak return may be missed, while a later reflection follows a longer path. The transmitter can also keep vibrating briefly after the burst, hiding very early echoes. The flat stationary reflector in the experiment isolates the timing calculation. It cannot model the coverage or detection limits of a real parking system.
:::

:::quiz
A clock used for both timestamps reads five seconds fast and runs at the correct rate. What happens to the measured round-trip interval?
- [ ] It grows by ten seconds.
- [x] It stays the same.
- [ ] It falls by five seconds.
:::solution
Subtracting the two timestamps removes their shared offset.
:::
:::

:::history Sounding the ocean (1922)
[NOAA’s history of ocean exploration](https://oceanexplorer.noaa.gov/history/timeline-the-age-or-electronics-1-1923-1945/) records the installation of a Hayes echo sounder on the USS Stewart in 1922. Sea depth and a gap in air share the round-trip calculation, with a different propagation speed in water.
:::

## Where this leads

A constant clock offset cancels in an echo measurement. A clock rate error lasts throughout the interval. Explore the difference in [[navigation/quartz]].

:::summary
- The echo travels out and back.
- Divide the full sound path by two for a direct reflection.
- Speed errors and detection delays affect distance differently.
:::

## Exercises

:::exercise {level=1 check="3"}
A wall stands 1.5 m from a co-located transmitter and receiver. Give the direct echo path in metres.
:::solution
The two legs give $2(1.5)=3$ m.
:::
:::

:::exercise {level=1 check="5"}
A direct echo returns after 10 ms. Give the one-way travel time in ms for equal outbound and return speeds.
:::solution
Equal legs each take 5 ms.
:::
:::

:::exercise {level=1 check="0.68"}
At 340 m/s a direct echo returns in 4 ms. Give the gap in metres.
:::solution
Use $340(0.004)/2=0.68$ m.
:::
:::

:::exercise {level=2}
An echo travels to a wall 2.4 m away and back at 320 m/s. Find its travel time.
:::solution
The path is 4.8 m. Division gives 0.015 seconds, or 15 ms.
:::
:::

:::exercise {level=2}
A detector records elapsed times in steps of 0.1 ms. How large a one-way distance step does this imply at 340 m/s?
:::solution
One step gives $340(0.0001)/2=0.017$ m or 17 mm.
:::
:::

:::exercise {level=2}
The true sound speed rises by 5% at fixed distance. What is the ratio of the new echo time to the old one?
:::solution
Time is inversely proportional to speed. The ratio is $1/1.05\simeq0.9524$.
:::
:::

:::exercise {level=3}
Known gaps of 0.85 m and 1.70 m give recorded echo times of 5.2 ms and 10.2 ms. Estimate a common fixed timing delay and the sound speed.
:::hint
Take the difference of the two recorded times first.
:::
:::solution
Subtract to remove delay. The extra path is 1.70 m and the extra time is 5 ms, giving $c=340$ m/s. At 0.85 m the true time is 5 ms, leaving 0.2 ms delay.
:::
:::

:::exercise {level=3}
A separate transmitter and receiver are 0.6 m apart, parallel to a flat wall. Both are 0.4 m from it. A reflected path hits the midpoint opposite them. What would half the measured path give?
:::hint
Draw the right triangle for the first leg.
:::
:::solution
Each leg has length $\sqrt{0.4^2+0.3^2}=0.5$ m. Halving the total path gives 0.5 m, which exceeds the perpendicular gap by 0.1 m.
:::
:::
