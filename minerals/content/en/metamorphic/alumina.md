Three clear mineral grains have the same chemical formula, $\mathrm{Al_2SiO_5}$. One is kyanite, another andalusite and the third sillimanite. If a chemical analysis cannot distinguish these minerals by bulk formula, how can their identities help reconstruct the conditions under which a schist formed?

The link is the arrangement of atoms. These structures differ in how aluminium is surrounded by oxygen, how tightly the atoms pack and how their energies respond to temperature and pressure. The pressure–temperature diagram expresses which structure would be favoured at equilibrium for that composition.

## Read areas before reading points

:::definition Stability field
For a pure composition at specified temperature and pressure, a **stability field** marks where one phase has lower Gibbs free energy than its competitors. Kyanite is favoured by relatively high pressure, andalusite by relatively low pressure, and sillimanite by sufficiently high temperature within the range shown.
:::

:::definition Phase boundary and triple point
On a stable two-phase boundary the two phases share the lowest free energy. At the **triple point** all three have the same value. At equilibrium three pure polymorphs can coexist there. A natural specimen can retain several phases that grew at different times.
:::

To locate a point, move horizontally to the required temperature in degrees Celsius, then vertically to pressure in kilobars. One kilobar equals 100 megapascals. The pressure here is a scalar equilibrium variable. An arrow showing preferred mineral alignment in [[metamorphic/foliation]] does not specify that pressure.

:::theorem A crossing on a straight boundary
The lab sets a reference triple point at 550 °C and 4.5 kbar. Each schematic branch has the form $P=4.5+m(T-550)$. For a path at constant pressure, a crossing would occur at $T=550+(P-4.5)/m$ if it lies on the valid branch.
:::

:::proof
Subtract the pressure of the meeting point and divide the pressure difference by the slope in kilobars per degree. Adding the reference temperature restores the horizontal coordinate. A mathematical extension beyond the triple point may cross a region where a third phase is more stable, so check the drawing.
:::

Below 550 °C the kyanite–andalusite line has slope 0.012 kbar per degree. Above 550 °C the upper kyanite–sillimanite line has slope 0.020 and the lower andalusite–sillimanite line has slope −0.015 in the same units. These round numbers are for the exercise. They do not constitute a calibration for field samples.

:::example Locate the opening point
At 600 °C and 4 kbar, which field contains the point?
:::solution
The temperature difference is 50 degrees. The lower boundary is $4.5-0.015(50)=3.75$ kbar and the upper is $4.5+0.020(50)=5.5$. Four lies between them in the sillimanite field.
:::
:::

:::widget alumina
title: Three minerals, one composition
heat: 600
load: 4
caption: Hold the temperature at 600 °C. Sweep pressure from 2 to 7 kbar, pausing at each boundary. Then set pressure to 4 kbar and move from 400 to 700 °C. Record the sequence of field names and estimate the two crossing temperatures between slider steps.
:::

## A field constrains a path

:::example Heating at 4 kbar
Find the two crossing temperatures on the second path.
:::solution
The low-temperature branch gives $550-0.5/0.012$, about 508.3 °C. The negative-slope branch gives $550+0.5/0.015$, about 583.3 °C. Heating crosses from kyanite through andalusite to sillimanite under equilibrium assumptions.
:::
:::

Keep the direction of reading explicit. Reversing a path changes the order in which the fields are encountered. At equilibrium the geometric crossings remain fixed. A rock that reacts slowly can record transitions at different conditions during heating and cooling.

:::example A single crossing at high pressure
Keep pressure at 6.5 kbar. When does heating enter the sillimanite field?
:::solution
Use the positive high-temperature branch. The pressure excess of 2 kbar corresponds to 100 degrees. At 650 °C the phases share a boundary and above that temperature sillimanite is favoured within the model.
:::
:::

:::quiz
One equilibrated andalusite grain is identified in a suitable rock. What does the diagram generally supply?
- [ ] One exact pressure
- [ ] One exact temperature
- [x] A range of possible conditions
:::solution
A single stable phase occupies an area. Additional independent information is needed to narrow both coordinates.
:::
:::

:::example An uncertain pressure
At 600 °C an estimate reads $3.8\pm0.3$ kbar. Is the phase prediction unique?
:::solution
The interval 3.5 to 4.1 crosses 3.75 kbar. Andalusite and sillimanite both fall within the stated uncertainty. A dot at the central estimate would hide the ambiguity.
:::
:::

:::warning Frozen histories
Transformations require nucleation and growth. A phase can persist outside its equilibrium field if reactions are slow. Look for reaction rims, inclusions and replacement relationships before placing all minerals from one specimen at a single point on a diagram.
:::

:::history A field estimate with uncertainty
In a [1992 study of the Ballachulish aureole](https://www.ucalgary.ca/sites/default/files/teams/373/92AndSilJGeol.pdf), David Pattison estimated a triple point near $550\pm35$ °C and $4.5\pm0.5$ kbar. The diagram adopts the central pair for teaching. Its straight branches are schematic.
:::

:::summary
- A formula may represent several structures.
- Read pressure and temperature together.
- Check the valid side of each branch.
- Test whether phases formed together.
:::

## Exercises

:::exercise Unit conversion {level=1 check="450"}
How many megapascals equal 4.5 kbar?
:::solution
Multiply by 100 to obtain 450 MPa.
:::
:::

:::exercise Meeting point {level=1 check="3"}
How many pure polymorphs share the lowest free energy at the triple point?
:::solution
All three have equal free energy there.
:::
:::

:::exercise Pressure increase {level=1}
At 600 °C and 7 kbar, which field applies?
:::solution
The pressure exceeds 5.5 kbar, placing the point in kyanite.
:::
:::

:::exercise Lower boundary {level=2 check="650"}
At 3 kbar, find the model temperature in °C on the andalusite–sillimanite line.
:::solution
The pressure difference is −1.5 kbar. Dividing by −0.015 gives 100 degrees above 550, hence 650 °C.
:::
:::

:::exercise A colder field {level=2}
Which phase is stable at 400 °C and 2 kbar?
:::solution
The low-temperature boundary is $4.5-150(0.012)=2.7$ kbar. Two is lower, favouring andalusite.
:::
:::

:::exercise Invalid branch {level=2}
Why reject a calculated crossing at 525 °C on the kyanite–sillimanite line?
:::solution
The line is defined only from 550 °C upwards in this drawing. Its extension crosses the wrong part of the diagram.
:::
:::

:::exercise Two paths {level=3}
From 400 °C and 2 kbar reach 700 °C and 6 kbar by first heating, then compressing. Compare with compression first.
:::hint
Trace the two sides of a rectangle in each order.
:::
:::solution
Heating at 2 kbar crosses into sillimanite near 716.7 °C, beyond the target. Compression at 700 °C crosses the 2.25 kbar lower line into sillimanite. Compressing first enters kyanite at 2.7 kbar, then heating crosses to sillimanite at 625 °C.
:::
:::

:::exercise Two minerals, one sample {level=3}
A kyanite core is partly replaced by sillimanite. Does their presence establish a triple point?
:::hint
Separate coexistence in a specimen from thermodynamic equilibrium.
:::
:::solution
No. The replacement suggests different growth stages and possibly a crossing of a two-phase boundary. Andalusite and evidence of simultaneous equilibrium are missing.
:::
:::
