A loudspeaker on one side of a room starts a steady hum. A microphone three metres away picks it up about nine milliseconds later. If the air in front of the cone had to travel all three metres in that time, a loudspeaker would make quite a wind. What actually crosses the room?

## Moving a cone with a current

:::definition Moving-coil loudspeaker
A **moving-coil loudspeaker** attaches a light coil of wire, called a voice coil, to a diaphragm. A permanent magnet provides a strong field across a narrow gap containing the coil. An electric current in that field produces a force along the speaker axis. Reverse the current and the force reverses.
:::

A flexible suspension guides the coil and diaphragm, letting them move back and forth around a rest position. The wide diaphragm couples that motion to a larger area of air. In the drawing the narrow end of the cone moves with the orange coil. The excursion control sets the size of an assumed periodic motion. A real diaphragm’s response to a given current also depends on its mass, suspension and damping.

:::example Reversing the force
A simple voice coil experiences 0.6 N outwards for a current of 0.3 A. In the same uniform field, what happens at −0.15 A?
:::solution
With fixed geometry the magnetic force is proportional to current. The new current is opposite and half as large. The force is therefore 0.3 N inwards. The moving mass can take time to change its direction.
:::
:::

## Passing the disturbance along

:::definition Longitudinal sound wave
In a **longitudinal wave** the local displacement of the medium is parallel to the direction of wave travel. Where nearby parcels of air move closer together, a **compression** raises density and pressure. Where they separate, a **rarefaction** lowers both relative to their undisturbed values.
:::

A compression pushes on the next layer of air. That layer accelerates, disturbing the one beyond it. The first layer can already be returning towards its original position while the pressure change advances. A dot in the animation represents a small parcel averaged over many molecules, so random molecular motion is left out.

:::theorem Spacing of successive compressions
For a periodic wave of frequency $f$ travelling at speed $c$, the period is $T=1/f$ and the wavelength is $\lambda=cT=c/f$.
:::

:::proof
One cycle takes the reciprocal of the number of cycles completed per second. In that time a particular compression advances by $cT$. The next compression begins at the source one cycle later. Their separation is therefore the distance travelled in one period.
:::

:::example A metre between compressions
With $c=340$ m/s and $f=340$ Hz, how long is one cycle and how far does the disturbance travel during it?
:::solution
The period is $1/340$ seconds, about 2.94 ms. Multiplying by 340 m/s gives one metre. Two adjacent compressions at a single instant are a metre apart.
:::
:::

:::widget speaker
title: How does a loudspeaker move air?
freq: 340
amplitude: 75
caption: Start Play and follow the orange column through several cycles. Then follow a crowded band of blue dots. Save 340 Hz with Compare and raise the frequency to 680 Hz. Count the number of wavelengths across the metre. Finally reduce excursion to zero.
:::

:::example A faster vibration
At 680 Hz what changes for the marked air parcel and what changes for the travelling pattern?
:::solution
The parcel oscillates twice as often and completes a cycle in about 1.47 ms. The wavelength falls to 0.50 m. The pattern still covers one metre in about 2.94 ms because the sound speed was held fixed.
:::
:::

## Listening at a fixed point

:::example Across the room
How long should the first direct sound take to reach the microphone three metres away?
:::solution
Divide the path length by the wave speed to get $3/340\simeq0.00882$ seconds. At 340 Hz this is three periods. An individual air parcel can complete three cycles with zero net displacement during the same time.
:::
:::

:::warning Reading the dots correctly
The display exaggerates displacements and slows time. Crowding indicates compression. The point furthest to the right in its own oscillation need not be in the most compressed region, because compression depends on differences between neighbouring displacements. At zero excursion the readouts still give the selected drive period and its associated wavelength, although there is no pressure disturbance. Spreading, reflections and room resonances are omitted.
:::

:::quiz
Hold the frequency fixed and halve the excursion in the model. Which quantity stays the same?
- [ ] The distance a parcel moves from its rest position at its maximum
- [x] The spacing of successive compressions
- [ ] The size of the pressure variation
:::solution
The wavelength depends on sound speed and frequency, both fixed here.
:::
:::

:::history Recording a vibration (1877)
Thomas Edison demonstrated a phonograph that used a vibrating diaphragm and a stylus to record and replay sound on foil. A diaphragm can be driven by pressure variations when recording and can drive air when playing a recording back.
:::

## Where this leads

Put a microphone in the path of the wave and examine the measurements it supplies in [[sound/sampling]]. The force on the coil also connects to [[power/motor]].

:::summary
- A changing current moves the voice coil and diaphragm.
- Local air parcels oscillate as pressure variations travel.
- One wavelength is the distance travelled in one period.
:::

## Exercises

:::exercise {level=1 check="0.5"}
A 680 Hz wave travels at 340 m/s. Give the wavelength in metres.
:::solution
The ratio $340/680$ gives 0.5 m.
:::
:::

:::exercise {level=1 check="5"}
Give the period of a 200 Hz vibration in milliseconds.
:::solution
The period is $1000/200=5$ ms.
:::
:::

:::exercise {level=1 check="0"}
An air parcel follows a sinusoidal path about its rest position. Give its net displacement in mm after one full period.
:::solution
It returns to its starting position, giving zero displacement.
:::
:::

:::exercise {level=2 check="170"}
Adjacent compressions lie 2 m apart at 340 m/s. Give the frequency in Hz.
:::solution
The frequency is $340/2=170$ Hz.
:::
:::

:::exercise {level=2}
A sound wave travels 8.5 m at 340 m/s. How long does this take?
:::solution
The travel time is $8.5/340=0.025$ seconds, or 25 ms.
:::
:::

:::exercise {level=2}
Why can a pressure compression pass a point while an air parcel near the point returns to its original location?
:::solution
Pressure forces pass the disturbance from one layer to the next. The moving pattern can advance while the displacement of each layer oscillates around zero.
:::
:::

:::exercise {level=3}
Two microphones lie 0.25 m apart along a plane wave travelling at 340 m/s and 340 Hz. How far apart are their pressure cycles in degrees?
:::hint
Express their separation as a fraction of a wavelength.
:::
:::solution
The wavelength is 1 m. A quarter wavelength corresponds to $360^\circ/4=90^\circ$. The downstream microphone receives the pattern later.
:::
:::

:::exercise {level=3}
A marked parcel oscillates 0.1 mm either side of its rest point at 500 Hz. Find the total distance it travels in one second and compare it with its net displacement.
:::hint
Trace one round trip between the two extreme positions.
:::
:::solution
Each full cycle covers four amplitudes, or 0.4 mm. In 500 cycles it travels 200 mm. It ends where it began, so its net displacement is zero.
:::
:::
