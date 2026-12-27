A cake recipe calls for a 20 cm tin. The cupboard offers a 24 cm one. Four centimetres sounds like a small change, yet the same bowl of batter makes a noticeably thinner cake. Picture spreading a stack of playing cards across a larger table. There are still as many cards, but fewer layers.

## Measure the footprint {#section-1}

::: definition Working area {#tin-1}
For a straight-sided tin the **working area** is the inside area of the base. Measure across the inside at the level of the batter. A rolled rim or handle adds width without holding batter.
:::

::: definition Fill depth {#tin-2}
**Fill depth** $h$ is the distance from a flat base to a level batter surface before baking. For volume $V$ over area $A$, $h=V/A$. A millilitre occupies one cubic centimetre.
:::

::: example The familiar tin {#ex-tin-1}
Where does 1 litre come up to in a 20 cm tin?
::: solution
The radius is 10 cm. The base area is $100\pi$ square centimetres. Divide 1,000 cubic centimetres by this area to get $10/\pi$, about 3.18 cm. The units leave exactly one length.
:::
:::

::: example The wider tin {#ex-tin-2}
How deep is the same batter in the 24 cm tin?
::: solution
The radius is now 12 cm, giving $144\pi$ square centimetres. A litre makes a layer about 2.21 cm deep. The change in depth is nearly a full centimetre.
:::
:::

::: widget tin
diameter: 24
volume: 1000
caption: Keep the new diameter at 24 cm. Increase batter in steps until the two depths agree. Save this setting, then compare it with a diameter of 16 cm and 640 mL of batter. The upper circles show the footprint and the lower bars show depth.
:::

## Preserve a depth {#section-2}

::: theorem Area scaling {#tin-3}
At a fixed depth the volume in a circular tin is proportional to the **square** of its diameter. If density is also unchanged, the same multiplier works for batter mass.
:::

::: proof
Divide $V_2=\pi d_2^2 h/4$ by $V_1=\pi d_1^2 h/4$. The common factors cancel, leaving $V_2/V_1=(d_2/d_1)^2$. The depth has cancelled only because it was specified to be the same.
:::

::: example Resize the ingredients {#ex-tin-3}
The original recipe uses 150 g of flour. How much is needed in a 24 cm tin at equal depth?
::: solution
The diameter ratio is 1.2. Square it to obtain 1.44, so prepare 1,440 mL of batter using $150\times1.44=216$ g of flour. Scale the other ingredients too. Beating to the same density matters when air is part of the structure.
:::
:::

::: quiz
Two identical 20 cm tins receive half the original batter each. Which single round tin gives the same shallow depth using the entire batch?

- [ ] 24 cm
- [x] About 28.3 cm
- [ ] 40 cm
::: solution
Double the combined footprint relative to one tin. The diameter grows by a factor of $\sqrt{2}$.
:::
:::

## Geometry ends at the oven door {#section-3}

::: example A square substitute {#ex-tin-4}
Does a square tin with a 20 cm side hold more at a given depth than a 20 cm round one?
::: solution
Yes. The square base has area 400 square centimetres. The circle occupies only $\pi/4$ of it. The square needs $4/\pi$, about 1.27 times the original batter to reach the same depth.
:::
:::

::: warning
Check the actual wall height and reserve space for expansion. The diagram calculates a depth even when a real tin would overflow. A dark surface, a sloping wall and a different distance to the edge all affect baking. Use a tested recipe for the new pan where possible.
:::

::: history A new definition for a familiar kilogram (2019)
The revised SI came into force. The kilogram now rests on a fixed value of the Planck constant, while the units printed on a kitchen scale stayed familiar.
:::

To see why equal depth is a useful first approximation, compare the heating profiles in [[heat/centre]].

::: summary
- Use inside measurements.
- Convert millilitres to cubic centimetres.
- Scale volume by the area ratio at fixed depth.
- Match batter density when scaling by weight.
- Check wall height and allow for expansion.
:::

## Exercises {#exercises}

::: exercise {#try-tin-1 level=1 check="9"}
What is the radius in centimetres of an 18 cm tin?
::: solution
Half of 18 is 9 cm.
:::
:::

::: exercise {#try-tin-2 level=1 check="3"}
Pour 900 mL into a 300 square centimetre base. Give the depth in centimetres.
::: solution
The depth is $900/300=3$ cm.
:::
:::

::: exercise {#try-tin-3 level=1 check="4"}
Double the diameter at fixed depth. By what factor does volume grow?
::: solution
The area factor is $2^2=4$.
:::
:::

::: exercise {#try-tin-4 level=2 check="810"}
Resize 1,000 mL from 20 cm to 18 cm at fixed depth. Give millilitres.
::: solution
The area ratio is $0.9^2=0.81$, giving 810 mL.
:::
:::

::: exercise {#try-tin-5 level=2 check="1.5"}
A tray changes from 20 by 20 to 20 by 30 cm. Find the volume factor at equal depth.
::: solution
The ratio of areas is $600/400=1.5$. Only one side grew.
:::
:::

::: exercise {#try-tin-6 level=2}
A batter loses trapped air after mixing. Is a mass reading alone enough to recover the fill depth?
::: solution
No. The mass may stay almost constant as volume decreases. Measure the level or density again.
:::
:::

::: exercise {#try-tin-7 level=3}
A ring tin has outer diameter 24 cm and a central tube of diameter 8 cm. Compare it with a 20 cm round tin at equal depth.
::: hint
Subtract the central area.
:::
::: solution
The common factor $\pi/4$ cancels. The ratio is $(24^2-8^2)/20^2=1.28$. A central tube also gives heat another way in.
:::
:::

::: exercise {#try-tin-8 level=3}
How could you compare a flared tin with a straight tin without a formula for the sloping wall?
::: hint
Choose the required depth first.
:::
::: solution
Fill each empty tin to that depth with water and weigh the water after taring. At the same temperature the ratio of water masses gives the volume ratio. Dry the tins before use.
:::
:::
