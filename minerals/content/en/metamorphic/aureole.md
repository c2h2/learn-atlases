A roadcut crosses dark, fine-grained hornfels beside a granite intrusion. Farther away, the original muddy layering becomes easier to recognise. A map shows a metamorphosed belt about a kilometre wide. Could that width tell us how long the intrusion supplied heat?

Replace the irregular contact with a flat wall and the surrounding country rock with a uniform solid extending indefinitely away from it. Set the initial temperature of that rock to 200 °C. At time zero bring the wall to a higher temperature and hold it there. This experiment gives a clean test of how the distance reached by heat depends on time.

## A hot contact

:::definition Contact aureole
A **contact aureole** is a zone of metamorphosed country rock around an intrusion. Heating can drive recrystallisation and reactions that form new minerals. Hornfels commonly has a fine, hard, interlocking texture. The minerals present depend strongly on the original rock and available fluids.
:::

:::definition Thermal diffusivity
Thermal diffusivity $\kappa$ measures how readily temperature differences spread through a material by conduction. It has dimensions of length squared divided by time. Use a constant illustrative value of $10^{-6}$ square metres per second here. Heat carried by moving fluid is excluded.
:::

Define a working marker at 400 °C. It is simply an isotherm, a set of points at the same temperature. A mineral reaction has no obligation to occur exactly there. Real isograds also depend on pressure, composition, reaction rates and the path by which the rock reached its current state.

:::theorem Why the distance grows as a square root
With wall temperature $T_c$ and distance $x$, the conduction solution is $T(x,t)=200+(T_c-200)\operatorname{erfc}[x/(2\sqrt{\kappa t})]$. At fixed wall temperature, any marker between 200 and $T_c$ moves a distance proportional to $\sqrt{t}$.
:::

:::proof
The complementary error function, erfc, decreases from one at zero argument towards zero at large positive arguments. For a fixed target temperature its argument must stay constant. That requires $x/\sqrt{\kappa t}$ to stay constant too. At the wall the formula gives $T_c$, and far away it approaches 200 °C.
:::

:::example Convert the time unit
How large is $\sqrt{\kappa t}$ after 25 thousand years using 365.25 days per year?
:::solution
One thousand years contains approximately $3.15576\times10^{10}$ seconds. Multiplying by the diffusivity gives 31,557.6 square metres per thousand years. Multiply by 25 and take the square root to get about 888 m, or 0.888 km.
:::
:::

:::widget aureole
title: Heat beside an intrusion
contact: 800
duration: 25
distance: 1
caption: The orange curve gives the temperature profile. Move the dark site marker from the contact to 4 km. The blue intersection locates 400 °C. Keep the contact at 800 °C and compare heating durations of 25 and 100 thousand years. Can you recover the same temperature by moving the site as well?
:::

## Test a thermal history

:::example Four times as long
At the default wall temperature, the 400 °C marker lies about 1.215 km away after 25 thousand years. Predict its location at 100 thousand years.
:::solution
The time ratio is four. Its square root is two, so the predicted distance is 2.430 km. The full temperature profile stretches horizontally by this factor.
:::
:::

:::example Two equal temperatures
Compare the site 0.5 km away after 25 thousand years with a site 1 km away after 100 thousand years.
:::solution
Both distances divided by the corresponding thermal length are equal. The lab reports about 614.4 °C at both sites. At 1 km after only 25 thousand years it gives about 455.6 °C.
:::
:::

:::quiz
If the marker distance increases threefold at constant wall temperature and diffusivity, by what factor has time increased?
- [x] Nine
- [ ] Three
- [ ] Six
:::solution
Squaring the distance ratio gives the time ratio.
:::
:::

:::example A different contact temperature
At 25 thousand years reduce the wall temperature from 800 to 500 °C. What happens to the 400 °C marker?
:::solution
The distance shrinks from about 1.215 to 0.541 km. The target now requires two thirds of the possible temperature rise, compared with one third previously. The same duration can therefore produce very different widths.
:::
:::

:::warning A maintained wall is an idealisation
A finite intrusion loses heat as it cools. Its geometry, repeated magma input and fluid circulation can alter the temperature profile. A natural belt records reactions integrated through time and subsequent erosion. The measured width alone cannot determine one unique duration.
:::

:::history From a conduction law to an aureole
Compare the [Louisiana State University heat-transfer notes](https://www.geol.lsu.edu/Faculty/Nunn/gl7065/Chp4_notes.html) with [Tulane's account of contact metamorphism](https://www2.tulane.edu/~sanelson/eens212/contactmeta.htm). The first provides the mathematical boundary conditions and the second shows how natural contacts vary.
:::

:::summary
- Specify the thermal boundary.
- Use consistent length and time units.
- Square distance ratios to compare times.
- Separate a chosen isotherm from a reaction zone.
:::

## Exercises

:::exercise Right at the wall {level=1 check="800"}
With an 800 °C contact, what temperature in °C applies at zero distance during heating?
:::solution
The imposed boundary is 800 °C. The error-function factor equals one.
:::
:::

:::exercise Far field {level=1 check="200"}
What temperature in °C is approached very far away at a fixed time?
:::solution
The heating term becomes negligible and the initial value of 200 °C remains.
:::
:::

:::exercise Units of diffusivity {level=1}
Why does $\sqrt{\kappa t}$ have units of length?
:::solution
Time cancels the denominator in diffusivity, leaving length squared under the square root.
:::
:::

:::exercise Triple the distance {level=2 check="36"}
A marker lies at a measured distance after 4 thousand years. When in thousands of years will it lie three times as far away under unchanged conditions?
:::solution
Multiply four by the square of three to get 36 thousand years.
:::
:::

:::exercise Outside the marker {level=2}
At default heating time and contact temperature, estimate the temperature at 2 km and compare with the marker.
:::solution
The site reads about 266.8 °C. It lies farther from the wall than the 1.215 km crossing and is cooler than 400 °C.
:::
:::

:::exercise Normalised rise {level=2}
At a wall temperature of 700 °C, what fraction of the total possible rise is represented by 400 °C?
:::solution
The rise is 200 of a possible 500 degrees, so the fraction is 0.4.
:::
:::

:::exercise A width-based estimate {level=3}
Assume the opening kilometre width really tracks the 400 °C contour, the contact is held at 800 °C and the model applies. Estimate elapsed time.
:::hint
Use a ratio to cancel the unknown constant of proportionality.
:::
:::solution
Relative to the 25-thousand-year result, the time in thousands of years is $25(1/1.215)^2$, about 16.9. This conditional estimate depends on the chosen wall and marker temperatures.
:::
:::

:::exercise Diffusivity uncertainty {level=3}
For a fixed marker position and temperatures, how would doubling the assumed thermal diffusivity affect the inferred heating time?
:::hint
Identify which product appears beneath the square root.
:::
:::solution
The argument of erfc must stay fixed, so $\kappa t$ stays fixed. Doubling diffusivity halves the inferred time, another source of ambiguity in width-based estimates.
:::
:::
