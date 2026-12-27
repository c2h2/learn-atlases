In a rehearsal for shot C, the cart is sharp enough to see a notch in the latch. Farther along the pier an indistinct shape could be a post or a beacon. Plan a transfer of attention that lets a viewer identify the beacon before the reaction begins. Record a starting distance, an ending distance and the frame on which the new shape should become recognisable. Only the first two appear on a lens scale.

## Turn a focus error into a diameter {#section-1}

::: definition Focus pull {#focus-1}
A **focus pull** changes the distance $s$ for which a chosen plane appears sharp. Following an object can hold it sharp as it moves. Shifting between two stationary objects instead directs attention through depth. The lab keeps the cart at 3 m and the beacon at 10 m.
:::

::: definition Defocus disc {#focus-2}
A point at object distance $u$ sends rays through the aperture. Away from its best image plane they form a patch of diameter $c$ at the sensor. We approximate it by a disc and call the aperture diameter $D=f/N$, with focal length $f$ and f-number $N$. Use millimetres for every length in the calculation.
:::

::: theorem Thin-lens defocus {#focus-3}
For $s,u>f$, geometric blur on the focused sensor is $c=f^2\lvert s-u\rvert/(Nu(s-f))$. This predicts an optical diameter before image resizing.
:::

::: proof
The thin-lens relation $1/f=1/u+1/v$ gives best image distance $v(u)=fu/(u-f)$. The sensor sits at $v(s)$. Similar triangles along the cone from the aperture to the image point give $c/D=\lvert v(s)-v(u)\rvert/v(u)$. Subtract the two fractions and divide by $v(u)$. This leaves $f\lvert s-u\rvert/(u(s-f))$. Multiplying by $f/N$ gives the stated diameter.
:::

::: example Focus on the latch {#ex-focus-1}
At $f=50$ mm and $N=4$, what is the beacon blur with focus at the cart?
::: solution
Use $s=3000$ and $u=10000$. Then $c=2500(7000)/(4\cdot10000\cdot2950)\approx0.1483$ mm. The model gives zero defocus for the cart. A real lens still has a finite response at best focus.
:::
:::

::: widget focus
focus: 3
lens: 50
stop: 4
caption: Keep 50 mm and f/4. Set focus to 6.5 m, the midpoint on a tape measure. Which object has the larger disc? Move back to 4.6 m and compare. Predict the two diameter readings at f/8. The reference ring rescales, so use the millimetre values when comparing separate settings.
:::

## Where does the handoff happen? {#section-2}

::: example Equal blur on the two marks {#ex-focus-2}
Find the setting between 3 m and 10 m at which the discs are equal.
::: solution
The factors containing only $s,f,N$ cancel. In metres solve $(s-3)/3=(10-s)/10$. This gives $s=60/13\approx4.615$ m. At 50 mm and f/4 both discs are about 0.0737 mm. Equal diameters alone cannot guarantee equal legibility of different details.
:::
:::

::: example A proposed acceptance test {#ex-focus-3}
For this rehearsal only, allow at most 0.05 mm geometric blur at both marks during the handoff. Does the equal-blur setting pass at f/4 or f/8?
::: solution
At f/4 the 0.0737 mm result exceeds the allowance. Doubling $N$ halves the diameter to about 0.0369 mm, which passes. At unchanged time, f/8 admits one quarter as much light as f/4 in the ideal model.
:::
:::

::: example A scale for the final image {#ex-focus-4}
A 36 mm wide sensor image fills 1920 columns. How many output pixels span 0.1483 mm without a crop?
::: solution
The scale is $1920/36$ pixels per millimetre. The projected diameter spans roughly 7.91 pixels. A tiny notch could disappear while the much larger tower outline remains unmistakable.
:::
:::

## Rehearse against the cut {#section-3}

::: application Place visual cues
For an alternative version of C, start a pull on frame 192 and settle by 240. That leaves frames 240 through 263 for a one-second hold before D. Mark the first frame on which a fresh viewer identifies an unlit lamp housing. If the answer comes late, test an earlier start and a larger silhouette separately. Record both marks and the frame number for the next take.
:::

::: warning Check for breathing
Some lenses alter framing while focusing. Tape an outline over a stationary corner and compare both endpoints. The lab treats focal length as fixed during a pull and neglects diffraction, aberrations and aperture shape. Judge the final transition in motion at the intended viewing size.
:::

::: history A mirror in the shutter (1937)
The ARRIFLEX 35 brought a rotating mirror shutter into a production camera. Seeing through the taking lens helped an operator judge framing and focus from the position recorded on film. See [ARRIFLEX 35 series](https://www.arri.com/en/learn/legacy-analog-cameras/older-arriflex-cameras/arriflex-35-series).
:::

::: quiz
Which change halves the defocus diameter at a fixed off-focus point?

- [ ] Double the object distance
- [x] Double the f-number
- [ ] Double the focal length
::: solution
At fixed distances and focal length the diameter is proportional to $1/N$.
:::
:::

Compare this diameter with travel during an exposure in [[camera/shutter]].

::: summary
- Convert all lengths to one unit.
- Mark the focus endpoints and the desired moment of recognition.
- Check blur on the delivered image as well as on the sensor.
:::

## Exercises {#exercises}

::: exercise {#try-focus-1 level=1 check="25/2"}
Find aperture diameter in millimetres for a 50 mm lens at f/4.
::: solution
Use $D=50/4=12.5$ mm.
:::
:::

::: exercise {#try-focus-2 level=1 check="0"}
In the geometric model, what is the defocus diameter in millimetres for an object exactly at the marked distance?
::: solution
With $s=u$ the numerator vanishes, so the answer is zero.
:::
:::

::: exercise {#try-focus-3 level=1 check="3/50"}
A disc measures 0.12 mm at f/5. Find its diameter in millimetres at f/10 with distances and lens unchanged.
::: solution
Double $N$ and halve the diameter to 0.06 mm.
:::
:::

::: exercise {#try-focus-4 level=2}
Convert a 0.06 mm diameter on a 24 mm wide image to pixels across a 2000-column output.
::: solution
The scale is $2000/24$ pixels per millimetre. Multiply by 0.06 to obtain five pixels.
:::
:::

::: exercise {#try-focus-5 level=2}
For marks at 2 and 6 m, find the equal-blur distance between them.
::: solution
Solve $(s-2)/2=(6-s)/6$. The result is 3 m, closer to the front mark.
:::
:::

::: exercise {#try-focus-6 level=2}
A pull runs over $[180,216)$ at 24 fps. How long is it? How long remains in a shot ending at boundary 264?
::: solution
The pull spans 36 frames or 1.5 seconds. The remaining 48 frames give two seconds.
:::
:::

::: exercise {#try-focus-7 level=3}
At fixed $s=3000$ mm, compare off-plane blur for 25 and 50 mm lenses at the same f-number. Is the multiplier exactly four?
::: hint
Keep the factor $s-f$ in both denominators.
:::
::: solution
The ratio is $4(3000-25)/(3000-50)\approx4.034$. The square of focal length dominates here. The changed denominator supplies a small correction.
:::
:::

::: exercise {#try-focus-8 level=3}
Two takes have the same focus endpoints, yet the beacon appears readable six frames later in one. Design a diagnostic.
::: hint
Compare intermediate frames at matched display size.
:::
::: solution
Track a small edge on the beacon against the same frames in both takes. Check the timing of intermediate focus marks and any scale change from breathing. Match contrast and viewing size before attributing the delay to the pull.
:::
:::
