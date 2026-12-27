Two cylinders of the same length are filled with the same air. One is open at both ends. The other has a rigid cap at the left. The capped cylinder’s lowest resonance is about an octave lower in the ideal model. A picture of air motion at the ends explains the surprise.

## Pressure and motion trade places

:::definition Acoustic pressure node {#def-pressure}
A **pressure node** is a place where the fluctuating part of pressure vanishes throughout a standing-wave cycle. At an ideal open end, the pressure closely follows the outside atmosphere, so the opening is treated as a pressure node.
:::

:::definition Displacement node {#def-motion}
A **displacement node** is a point where the air’s longitudinal displacement vanishes. Air cannot move through a rigid cap, so a sealed end is a displacement node and a pressure antinode.
:::

Nearby parcels moving towards one another compress the air between them. The parcel exactly at a displacement node can stay still while those on either side move inwards. That is why a pressure maximum can occur at a place with little motion. Pressure and displacement patterns in the drawing represent spatial mode shapes, each at its own phase of maximum amplitude.

:::widget pipe
length: 65
ends: closed
mode: 1
caption: Set mode 1 and switch the left end between open and closed. Look at the red nodes in both rows, then try mode 2. The switch changes the number of quarter wavelengths that fit.
:::

:::example The first open mode
An ideal open pipe is 0.50 m long. Use 343 m/s for the speed of sound. Find its lowest frequency.
:::solution
The pressure has a node at each end, so the shortest shape spans half a wavelength. A full wavelength is 1.00 m. The frequency is 343 Hz.
:::
:::

## Count the quarter wavelengths

:::theorem Two resonance ladders {#the-series}
For length $L$ and wave speed $c$, the open-open pipe has $f_n=nc/(2L)$. A pipe closed at one end and open at the other has $f_n=(2n-1)c/(4L)$, starting with $n=1$.
:::

:::proof
Adjacent pressure nodes are half a wavelength apart. Between a pressure antinode and the closest node there is a quarter wavelength. For opposite end types start with that quarter and add any number of half wavelengths, giving one, three, five or more odd quarters.
:::

:::example Cap the left end
Use the same 0.50 m tube with a rigid left end. Find its lowest two resonances.
:::solution
The lowest wavelength is 2 m, giving 171.5 Hz. The next allowed pattern fits three quarters of a wavelength. Its frequency is $3\times171.5=514.5$ Hz.
:::
:::

:::quiz
What does mode 2 mean in the one-end-closed model?
- [ ] The fundamental
- [ ] The second harmonic
- [x] The third harmonic
:::solution
Mode numbers count the allowed patterns. The harmonic numbers for this boundary condition run 1, 3, 5 and so on.
:::
:::

:::example Read a node from a drawing
Where is the first interior pressure node of the second mode of the capped pipe, measured from the cap?
:::solution
The cap is a pressure antinode. The next node is one quarter wavelength away. Since three quarters span the length, the first node lies at $L/3$.
:::
:::

## What changes on an instrument?

An air column ends gradually at an opening. Some nearby external air moves with it. One common approximation adds a small **end correction** to the physical length for each open end. A longer effective length lowers the predicted resonance. The correction depends on the geometry of the opening.

:::example Estimate an effective length
A nearly cylindrical open pipe has a first resonance at 330 Hz. Estimate its effective length at 343 m/s.
:::solution
Use $L_{\rm eff}=343/(2\times330)\approx0.520$ m. Comparing that with the measured physical length would test the magnitude of a possible end correction.
:::
:::

:::warning An instrument’s bore matters
A cylindrical clarinet bore with a reed end can approximate a stopped pipe at low frequencies. A conical bore changes the mode shapes. Even for a nearly cylindrical instrument, a bell, tone holes, a moving reed and the player’s mouth change the boundary conditions. The isolated pitch in the lab leaves out those effects.
:::

:::quiz
Where does the ideal open end sit in the pressure pattern?
- [x] At a node
- [ ] At an antinode
- [ ] It has no fixed role
:::solution
The fluctuating pressure must be near zero at the idealised opening, even though the air can move there.
:::
:::

:::history A mathematical theory of sound
The first volume of Rayleigh’s The Theory of Sound appeared in 1877. Modern [clarinet acoustics](https://www.phys.unsw.edu.au/jw/clarinetacoustics.html) applies wave models while testing how closely actual instrument resonances match them.
:::

## Where this leads

Find how strongly an air column responds near one of these frequencies in [[instruments/resonance]].

:::summary
- An ideal open end is a pressure node and a displacement antinode.
- A rigid closed end is a displacement node and a pressure antinode.
- Two open ends fit whole numbers of half wavelengths.
- A pipe open at one end only fits odd numbers of quarter wavelengths.
:::

## Exercises

:::exercise Open wavelength {level=1 check="2"}
An ideal open pipe is 1 m long. What is its fundamental wavelength in metres?
:::solution
The length is half a wavelength, giving 2 m.
:::
:::

:::exercise Stopped wavelength {level=1 check="4"}
A one-end-closed pipe is 1 m long. What is its fundamental wavelength in metres?
:::solution
A quarter wavelength fills the tube, giving 4 m.
:::
:::

:::exercise Allowed harmonic {level=1 check="5"}
Which harmonic is the third allowed mode for a stopped pipe?
:::solution
The sequence is 1, 3, 5. Its third entry is 5.
:::
:::

:::exercise Open pitch {level=2 check="245"}
At 343 m/s find the fundamental frequency in Hz of a 0.70 m open-open pipe.
:::solution
Divide 343 by 1.40 to obtain 245 Hz.
:::
:::

:::exercise Second mode {level=2 check="367.5"}
Cap one end of the previous ideal pipe. Find its second allowed frequency in Hz.
:::solution
Its new fundamental is 122.5 Hz, and three times this is 367.5 Hz.
:::
:::

:::exercise At the middle {level=2}
Describe the centre of an open-open pipe in its lowest mode.
:::solution
Pressure has its antinode halfway between its two end nodes. Air displacement has a node there.
:::
:::

:::exercise Same lowest resonance {level=3}
An open-open pipe is 80 cm long. How long should an ideal stopped pipe be for the same lowest frequency at the same wave speed?
:::hint
Find the full wavelength first.
:::
:::solution
The common wavelength is 160 cm. The stopped pipe takes one quarter of this, or 40 cm.
:::
:::

:::exercise Identify a model {level=3}
Three observed consecutive resonances beginning with the fundamental are 180, 540 and 900 Hz. What model is consistent, and what observation could challenge it?
:::hint
Divide every frequency by the first.
:::
:::solution
The ratios 1, 3 and 5 fit a uniform pipe closed at one end. A clear intervening resonance at 360 Hz under the same conditions would contradict that ideal ladder. Independent information about the bore is still needed.
:::
:::
