A child spins a paper windmill beside a window. At f/4 and an exposure of 8 milliseconds the room looks right, yet the coloured tips leave streaks. A shorter exposure might freeze the paper. Can the lens make up for the lost light? The numbers engraved around the lens tell you how much time you can afford to give up.

## Reading a ratio on the lens

:::definition Entrance pupil
The **entrance pupil** is the image of the aperture stop seen through the front of the lens. Its apparent diameter $D$ determines the width of the bundle accepted from a distant on-axis point. Glass in front of the stop can make this diameter different from the physical gap between the iris blades.
:::

:::definition F-number
For focal length $f$ the **f-number** is the ratio $N=f/D$. The marking f/4 tells you to divide the focal length by four to get the pupil diameter. The number has no units because the two lengths are measured in the same units.
:::

:::example Seeing the denominator
Compare the openings at f/4 and f/2 for a 50 mm lens.
:::solution
At f/4 the diameter is $50/4=12.5$ mm. At f/2 it is 25 mm. The diameter has doubled. A circular opening of twice the diameter has four times the area, so it can admit four times as much light per second under the same conditions.
:::
:::

## Trading area for time

Imagine one small patch of the wall forming an image on the sensor. Hold the viewpoint, focal length, focus and scene illumination steady. If the sensor responds linearly, the number of photoelectrons collected in the patch is proportional to the light energy reaching it. Here we compare that energy per unit sensor area before image processing.

:::theorem Relative exposure
For two settings of the same ideal lens, the exposure ratio relative to a reference setting is $R=(N_0/N)^2(t/t_0)$. Here $t$ is exposure time and subscript zero marks the reference.
:::

:::proof
A circular pupil has area $\pi D^2/4=\pi f^2/(4N^2)$. At fixed focal length and image scale, the energy collected is proportional to this area multiplied by time. Divide by the corresponding reference expression. All fixed factors cancel, leaving the square of the inverse f-number ratio and a single time ratio.
:::

:::example Freezing the windmill
The reference is f/4 for 8 ms. The widest available opening is f/2. How short can the exposure be while collecting the same light?
:::solution
Setting $R=1$ gives $t=8(2/4)^2=2$ ms. At uniform speed the tip travels a quarter as far during that interval. Any further reduction would cost light even with the iris fully open.
:::
:::

:::widget aperture
title: Why does a smaller f-number let in more light?
fstop: 4
duration: 8
caption: The left opening stays at f/4 for 8 ms. Set the right opening to f/2 for 2 ms and press Compare. Now try f/8 for 32 ms. Use the relative exposure reading to decide whether the light matches. The drawing shows diameter and shades each opening according to time.
:::

## What a stop measures

A change of one **stop** in collected light means a factor of two. The experiment displays $\log_2 R$ as the exposure difference. A positive value here means more light than the reference. The conventional camera settings value $\log_2(N^2/t)$, with time in seconds, changes in the opposite direction. Check the convention before interpreting a signed number.

:::example Moving one stop
At fixed time, what f-number halves the light from f/4?
:::solution
Set $(4/N)^2=1/2$ and obtain $N=4\sqrt{2}\simeq5.66$. The familiar rounded marking f/5.6 comes close. Doubling the f-number straight to f/8 would reduce light by two stops.
:::
:::

:::example A limit on the slider
Can f/16 match the reference within 40 ms?
:::solution
It needs $8(16/4)^2=128$ ms. Even at 40 ms the ratio is $40/128=0.3125$. The exposure difference is about −1.68 stops.
:::
:::

:::warning Equal exposure can look different
Closing the aperture narrows each bundle of rays. At a slightly misplaced sensor this can reduce the blur circle and extend the range of distances that look sharp. A very small opening increases diffraction blur. Lens transmission, close-focus extension, gain, clipping and image processing can all affect comparisons between real photographs.
:::

:::quiz
A photographer closes the aperture from f/2 to f/4. Which time adjustment holds exposure constant?
- [ ] Halve it.
- [ ] Double it.
- [x] Multiply it by four.
:::solution
Halving the pupil diameter quarters the area. Four times the duration compensates.
:::
:::

:::history A portable roll-film camera (1888)
The original Kodak camera came with a roll of film. The owner could make a sequence of exposures before sending the camera away for processing. A fixed film response made the control of light at the lens especially important across changing scenes.
:::

## Where this leads

See how the exposure interval can begin at a different instant in each row in [[cameras/shutter]].

:::summary
- Divide focal length by f-number for the pupil diameter.
- At fixed geometry, exposure varies with time and inverse f-number squared.
- Matching light still leaves choices about movement and focus.
:::

## Exercises

:::exercise {level=1 check="25"}
A 100 mm lens is set to f/4. Give the pupil diameter in mm.
:::solution
Divide $100/4$ to obtain 25 mm.
:::
:::

:::exercise {level=1 check="2"}
With the aperture unchanged, find the exposure ratio for 12 ms relative to 6 ms.
:::solution
The time ratio is $12/6=2$.
:::
:::

:::exercise {level=1 check="-2"}
Using $\log_2 R$, give the exposure change in stops for $R=0.25$.
:::solution
One quarter equals $2^{-2}$, so the change is −2 stops.
:::
:::

:::exercise {level=2 check="32"}
Replace f/4 at 8 ms with f/8 and keep the same light. Give the required time in ms.
:::solution
The f-number doubles, giving $8(8/4)^2=32$ ms.
:::
:::

:::exercise {level=2}
Compare f/2 at 1 ms with f/4 at 8 ms, taking the second setting as reference.
:::solution
The ratio is $(4/2)^2/8=0.5$, one stop less light.
:::
:::

:::exercise {level=2}
Two lenses have pupil diameters of 10 mm and 20 mm. Both are at f/5. Find their focal lengths.
:::solution
Use $f=ND$ to obtain 50 and 100 mm.
:::
:::

:::exercise {level=3}
A 50 mm lens exposes for 4 ms. What pupil diameter matches f/4 at 8 ms in the ideal model?
:::hint
Work with area ratios before returning to diameter.
:::
:::solution
The reference diameter is 12.5 mm. Halving time requires twice the area, so the new diameter is $12.5\sqrt2\simeq17.68$ mm.
:::
:::

:::exercise {level=3}
A filter transmits 25% of the incoming light. At the same time and with an initial f/5.6 setting, what new aperture compensates for the filter?
:::hint
Include the transmission as a multiplier of collected light.
:::
:::solution
Require $0.25(5.6/N)^2=1$. Solving gives $N=2.8$, assuming the lens opens that far.
:::
:::
