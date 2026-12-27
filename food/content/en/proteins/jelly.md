A teaspoon sinks into a jelly more readily when held on edge than when laid flat. Before describing the jelly as soft, ask what area carried the load. A small contact can make a gentle push surprisingly concentrated.

## Replace the spoon with a flat plate {#section-1}

Imagine cylindrical samples all 30 mm tall. Each has a flat plate that covers its entire top. Varying the area in the drawing changes the sample and plate together. This ideal test is easier to interpret than a curved spoon that makes a changing patch of contact.

::: definition Compressive stress {#jelly-1}
The mean **compressive stress** $\sigma$ is the magnitude of the pressing force divided by the loaded area. One pascal is one newton per square metre. A square centimetre is $10^{-4}$ square metres, so a newton on one square centimetre gives 10 kilopascals.
:::

::: example A light push {#ex-jelly-1}
A force of 0.5 N acts across 10 square centimetres. Find stress in kPa.
::: solution
With force in newtons and area in square centimetres, use $\sigma=10F/A$. The result is $10\times0.5/10=0.5$ kPa. The factor ten handles both unit conversions.
:::
:::

::: definition Compressive strain {#jelly-2}
Use the **strain** $\epsilon$ as a positive shortening divided by original height. The units of length cancel. A 5% strain means the sample has lost one twentieth of its initial height under load.
:::

::: example Read the ruler {#ex-jelly-2}
A sample falls from 30 to 28.5 mm under the plate. Find its strain.
::: solution
The shortening is $30-28.5=1.5$ mm. Divide by 30 mm to find 0.05, or 5%. Dividing by the final height would use a different definition.
:::
:::

## Give softness a number {#section-2}

::: theorem A small-deformation model {#jelly-3}
For modest compression take stress proportional to strain, $\sigma=E\epsilon$. The constant $E$ is a compressive modulus in the same units as stress. At the same stress a material with a larger modulus undergoes a smaller fractional change in height.
:::

::: proof
If the initial height is $H$ and shortening is $u$, then $\epsilon=u/H$. Substitute that into the linear relation to find $u=H\sigma/E$. In consistent units this becomes $u=HF/(AE)$. Doubling area at the same load thus halves the predicted displacement.
:::

::: example The default jelly {#ex-jelly-3}
Use 20 kPa for the modulus and 0.5 kPa for stress. How far does the plate move?
::: solution
The strain is $0.5/20=0.025$. Multiply by 30 mm for a displacement of 0.75 mm. The top ends at 29.25 mm. A second jelly with a 40 kPa modulus would move just 0.375 mm.
:::
:::

::: widget jelly
force: 0.5
area: 10
modulus: 20
caption: Save the default test. Halve the area and then halve the force too. Watch the stress and shortening return to their first readings. Next double the modulus without changing either control.
:::

::: quiz
Two samples shorten by the same fraction at equal nonzero stress. What does the linear model assign them?

- [ ] Equal masses
- [x] Equal moduli
- [ ] Equal areas
::: solution
The modulus is stress divided by strain. Matching both fixes their ratio when strain is nonzero.
:::
:::

## Decide what to hold fixed {#section-3}

::: example Two different moulds {#ex-jelly-4}
A wider sample has 15 square centimetres of area. What force matches a 0.5 N test on a 10 square centimetre sample?
::: solution
Preserve the force per area. Multiply by the area ratio $15/10$ to get 0.75 N. This matches the average applied stress. The samples still need the same temperature and observation time.
:::
:::

::: warning
A real gel can creep under a steady load, recover slowly or split. An extreme slider setting may leave the range of small strains. Treat a prediction there as an extrapolation. The diagram omits bulging at the sides and friction against the plates.
:::

::: history Crystalline protein (1926)
James Sumner reported crystals of the enzyme urease. Work on purified proteins made it possible to distinguish the properties of a particular protein from those of a mixture.
:::

::: summary
- Use force per loaded area.
- Convert area units before interpreting pressure.
- Measure shortening relative to the initial height.
- Divide stress by strain to estimate modulus.
- Compare at matched temperature and time.
:::

## Exercises {#exercises}

::: exercise {#try-jelly-1 level=1 check="1"}
Find stress in kPa for 1 N over 10 square centimetres.
::: solution
Compute $10\times1/10=1$ kPa.
:::
:::

::: exercise {#try-jelly-2 level=1 check="10"}
A 30 mm sample shortens by 3 mm. Find strain as a percentage.
::: solution
The fraction $3/30=0.1$ equals 10%.
:::
:::

::: exercise {#try-jelly-3 level=1 check="29.4"}
A 30 mm gel shortens by 0.6 mm. Give final height in mm.
::: solution
Subtract $30-0.6=29.4$ mm.
:::
:::

::: exercise {#try-jelly-4 level=2 check="25"}
At 1 kPa stress the strain is 4%. Find the modulus in kPa.
::: solution
Divide by the decimal strain, $1/0.04=25$ kPa.
:::
:::

::: exercise {#try-jelly-5 level=2 check="0.8"}
Find the force in newtons to give 0.5 kPa on 16 square centimetres.
::: solution
Solve $F=\sigma A/10=0.5\times16/10=0.8$ N.
:::
:::

::: exercise {#try-jelly-6 level=2 check="1.5"}
Find shortening in mm for a 30 mm gel with 20 kPa modulus at 1 kPa stress.
::: solution
Strain is $1/20=0.05$, giving $30\times0.05=1.5$ mm.
:::
:::

::: exercise {#try-jelly-7 level=3}
A 40 mm sample shortens twice as much as a 20 mm sample at equal stress. Does it have half the modulus?
::: hint
Compare strains instead of absolute lengths.
:::
::: solution
The doubled shortening is divided by twice the starting height. The strains agree so the inferred moduli agree.
:::
:::

::: exercise {#try-jelly-8 level=3}
Under constant load the plate keeps moving over a minute. How would you revise a comparison?
::: hint
The linear elastic model contains no clock.
:::
::: solution
Record displacement at fixed elapsed times after applying a common stress. Report the whole time course or compare a specified instant. One constant modulus cannot reproduce the observed creep.
:::
:::
