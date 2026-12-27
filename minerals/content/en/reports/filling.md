A catalogue image of an emerald shows a bright, branching fissure. In a later image most of the line seems to have vanished. A note reads “clarity enhanced”. Did the surrounding crystal regrow across the gap? Did the light source move? Could material in the gap have changed the way it reflects light?

These hypotheses make different predictions. This experiment examines optical contrast at a single ideal boundary, then combines filled and unfilled patches. A calculation can show why a fissure becomes less conspicuous. Establishing what actually happened to a particular stone would require the original records and additional observations.

## Material in a fissure

:::definition Fracture filling
A **fracture-filling treatment** introduces a substance into fractures in a gem, often reducing their visibility. Reports on emerald can describe clarity enhancement related to filling. Other stones can also contain fillers, including glass in some rubies. The identity of the host and the presence of a filler are separate findings.
:::

:::definition Reflectance
The **reflectance** $R$ of a boundary is the reflected light power divided by incident power under stated conditions. At normal incidence between two ideal transparent, nonmagnetic materials of indices $n_h$ and $n_f$, use the Fresnel expression $R=[(n_h-n_f)/(n_h+n_f)]^2$.
:::

Imagine a small region of an empty crack as a smooth interface between host and air of index one. Replace the air in the mathematical comparison with a transparent medium whose index approaches that of the host. The numerator shrinks and the squared ratio falls rapidly. The physical separation of the crack walls can stay exactly the same.

:::theorem Combine patches by power
Let $a$ be the fraction of illuminated area that is filled. If every patch receives equal incident power per unit area and reflections add incoherently, the mean reflectance is $\bar R=(1-a)R_{\rm air}+aR_f$.
:::

:::proof
Take total incident power as one. The empty part receives $1-a$ and returns $(1-a)R_{\rm air}$. The filled part receives $a$ and returns $aR_f$. Add the two returned powers. Averaging the two indices first would miss the nonlinear dependence of reflectance on index.
:::

:::example The empty boundary
Compute the reflectance for a host of index 1.58 against air.
:::solution
The contrast is 0.58 and the sum 2.58. Squaring the ratio gives about 0.050538, or 5.0538%. This is the model fraction returned from one wall at normal incidence.
:::
:::

:::widget filling
title: Why a fissure can fade
host: 1.58
filler: 1.55
portion: 80
caption: Keep the host at 1.58. Move the filler index through 1.55, 1.58 and 1.70. The orange point tracks the filled part relative to an air interface. Change the area fraction and compare the effect on the mean. The twenty boxes beneath the sketch each stand for five per cent of the model area.
:::

## Contrast and disclosure

:::example Nearly matched indices
What fraction returns from the filled area at indices 1.58 and 1.55?
:::solution
The numerator is only 0.03 and the denominator 3.13. The squared ratio is about 0.0000919, or 0.0092%. This is about 0.182% of the empty-interface reflectance. The two percentages use different reference quantities.
:::
:::

:::example When a small part dominates
At the default indices, suppose that 80% of the illuminated area is filled. How much of the mean signal comes from the empty fifth?
:::solution
The empty part contributes $0.2(5.0538)$ percentage points, about 1.0108. The filled part adds about 0.0074 points. The mean rounded from unrounded inputs is 1.0181%. More than 99% of that reflected power comes from the small empty part.
:::
:::

:::quiz
The model contrast vanishes at a filled patch. Which conclusion is justified?
- [x] The model indices match there
- [ ] The fracture has healed completely
- [ ] The stone has no treatment
:::solution
Matching indices make the single-boundary reflectance zero in the model. They give no information about crystal continuity.
:::
:::

For a comparison of two archival images, first register the stone outline and several fixed internal landmarks. Check the viewing angle, magnification and illumination direction. If the apparent change coincides with a large change in lighting, the pair alone is weak evidence for material added between dates.

:::example Two reports with different scope
One report identifies the host as natural emerald. A second records a foreign material in surface-reaching fractures. Are the findings incompatible?
:::solution
No. The first addresses the host and its growth. The second addresses a possible later alteration of the object. Preserve both findings and their evidence. Identify a specific filling substance only if an appropriate analysis supports that conclusion.
:::
:::

:::warning A limited optical comparison
A real fracture has two rough walls, variable width, oblique reflections and possibly trapped bubbles or several substances. Reflections may have coloured flashes. The drawing is schematic and its brightness is exaggerated. The calculation cannot determine the degree of treatment, the filler identity, the object's durability or appropriate handling.
:::

:::history Substances studied in gem laboratories
Compare the [1999 study of emerald filling materials](https://www.gia.edu/gems-gemology/summer-1999-identification-emerald-filling-johnson) with the [2006 investigation of lead glass-filled rubies](https://www.gia.edu/gems-gemology/spring-2006-identification-lead-glass-filled-rubies-mcclure). Distinguish an observed optical effect from the tests that characterise the material.
:::

:::summary
- Identify the two media.
- Square the index contrast ratio.
- Weight reflected power by area.
- Preserve treatment and host findings separately.
:::

## Exercises

:::exercise Filled tiles {level=1 check="16"}
At 80% filling, how many of the twenty tiles represent filled areas?
:::solution
Twenty times 0.8 gives sixteen.
:::
:::

:::exercise Exact matching {level=1 check="0"}
Both indices equal 1.6. What percentage does the ideal boundary reflect?
:::solution
The index difference is zero, so the reflected percentage is zero.
:::
:::

:::exercise What vanished? {level=1}
Does a faint fissure in a photograph prove a smaller physical gap?
:::solution
No. A change in optical contrast or illumination can reduce visibility at unchanged width.
:::
:::

:::exercise A common ratio {level=2 check="4"}
Find normal reflectance in per cent for index 1.5 against air.
:::solution
The ratio is $0.5/2.5=0.2$. Its square is 0.04, or 4%.
:::
:::

:::exercise Half and half {level=2}
An empty patch reflects 4% and the filled one 0%. What is the mean at 50% filling?
:::solution
Each receives half of the incident power. The weighted mean is 2%.
:::
:::

:::exercise An index above the host {level=2}
Can reflectance become negative when filler index exceeds host index?
:::solution
No. Squaring makes the result nonnegative on either side of the exact match.
:::
:::

:::exercise An inverse with known indices {level=3}
For ideal patch reflectances 5% and 1%, a mean of 2% is measured. Recover the filled fraction.
:::hint
Use percentage points consistently.
:::
:::solution
Solve $2=5(1-a)+a$ to get $a=3/4$. This inference assumes equal illumination and independently known patch reflectances.
:::
:::

:::exercise Illumination bias {level=3}
Two equal areas have reflectances 6% and 0%. The first receives twice as much incident power. Find the overall reflected percentage.
:::hint
Normalise the power shares before averaging.
:::
:::solution
Weight by incident power. The first receives two thirds of the total and contributes $6(2/3)=4$ percentage points. An unweighted area mean would give only 3%.
:::
:::
