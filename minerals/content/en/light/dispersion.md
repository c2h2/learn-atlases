A white pin of light moves across a faceted gem. A red flash appears at one edge and a blue flash follows. The gem may have little body colour. What separates the colours, and why might one appear without the other at a particular viewing position?

Model the ray path with a transparent wedge. Light enters the left face along its normal, travels horizontally and meets a second face tilted by angle $A$ relative to the first. Restrict the spectrum to two representative wavelengths. The same geometry applies to both rays until the exit encounter.

## The index depends on wavelength

:::definition Dispersion
**Dispersion** describes variation in refractive index with wavelength. In the normal dispersion model used here the shorter-wavelength blue ray has index $n_b=n_r+\Delta n$ with $\Delta n\ge 0$. The controls specify two indices directly. They are illustrative values rather than a measured spectrum of a named gem.
:::

:::definition Fire
In a transparent faceted gem, **fire** refers to visible flashes of spectral colours associated with dispersion. The observer sees a colour when a suitable ray enters the eye. Source size, facet geometry and viewing position all influence whether different colours remain separate or overlap.
:::

The first surface is an important simplification. At normal incidence the sine of the incident angle is zero. Each transmitted ray has a zero angle to the first normal regardless of its refractive index. A tilted first face would give the colours different directions even before reaching the second face.

:::theorem Angular separation at emergence
If both rays can leave for air, the angular separation is $\Delta t=\arcsin(n_b\sin A)-\arcsin(n_r\sin A)$. A term with an argument greater than one means that colour is totally reflected inside, so a two-ray exit separation is undefined.
:::

:::proof
The first and second normals differ by the same angle as the faces, giving each ray internal incidence $A$. Apply Snell's relation to each index with air index one. Both emerging angles use the same normal, so the difference of their readings is the angle between the rays.
:::

:::example Separate the two colours
At $A=30^\circ$, $n_r=1.60$ and $\Delta n=0.04$, calculate both exit angles.
:::solution
The two sine values are $1.60(0.5)=0.80$ and $1.64(0.5)=0.82$. Their inverse sines are about 53.13° and 55.08°. Using the unrounded angles gives a separation near 1.955°. Blue bends farther from the common normal.
:::
:::

:::widget dispersion
title: Two colours at an exit face
apex: 30
red: 1.6
difference: 0.04
caption: Follow the solid red and broken blue paths. Reduce the difference to zero, then restore 0.04. Increase the wedge angle through 35°, 37°, 38° and 39°. Note when the two paths split to opposite sides of the interface and when they coincide again inside. The dashed grey line is the exit normal.
:::

## Near a critical angle

As an outgoing angle approaches 90°, its sine changes slowly with angle. A small change in the required sine can then produce a large angular change. This explains why a fixed difference in index does not imply a fixed separation of exiting rays. It also makes the experiment sensitive to the last degree of facet tilt.

:::example The wider split
Keep the default indices and compare wedge angles of 35° and 37°.
:::solution
At 35° the exit angles are about 66.60° and 70.16°, with separation about 3.568° before rounding. At 37° they become 74.35° and 80.74°, with separation about 6.398°. The material has not changed.
:::
:::

:::example Only one at the exit
Explain the different paths at a wedge angle of 38°.
:::solution
The red critical angle is about 38.68° while the blue critical angle is about 37.57°. The incident angle lies between the two. Red emerges near 80.08° and blue reflects inside. A detector outside this face could receive red without its blue companion.
:::
:::

:::quiz
Which condition makes the paths coincide through the whole wedge at every permitted angle?
- [x] Equal indices for the two colours
- [ ] A larger blue index
- [ ] A smaller red index alone
:::solution
Equal indices give equal refraction angles and equal critical angles for the same external medium.
:::
:::

:::example Both reflected
At 39° why are the reflected directions identical even though the indices differ?
:::solution
Both incidence angles exceed their critical values. Reflection at the same plane uses the same geometric law for both colours. They have equal incidence, hence equal reflection angles. Later surfaces could separate them again.
:::
:::

:::warning An angle cannot predict perceived fire
The model omits partial reflection when transmission is possible, the full distribution of wavelengths, absorption and the finite angular size of a light source. A large angular separation may send neither ray towards the observer. A body-coloured gem can also filter one of the wavelengths.
:::

:::history From prisms to faceted gems
Newton described prism experiments in 1672, discussed in the [Stanford account of his work](https://plato.stanford.edu/entries/Newton-philosophy/). For a modern example see the [GIA analysis of coloured rays in cut diamonds](https://www.gia.edu/gia-news-research/virtual-facet-patterns-and-diamond-design).
:::

:::summary
- Keep both indices explicit.
- Compare rays from the same normal.
- Check each critical angle.
- Distinguish angular separation from visibility.
:::

## Exercises

:::exercise Blue index {level=1 check="1.64"}
At red index 1.60 and difference 0.04, what is the blue index?
:::solution
Add the difference to obtain 1.64.
:::
:::

:::exercise Parallel faces {level=1 check="0"}
With zero wedge angle, what is the exit separation in degrees?
:::solution
Both rays are normal to both surfaces. Separation is zero.
:::
:::

:::exercise The first interface {level=1}
Why do the two colours travel together inside the wedge initially?
:::solution
Normal incidence gives zero refracted angle at the entry for both wavelengths.
:::
:::

:::exercise Red at the limit {level=2 check="90"}
At red index 2 and wedge angle 30°, what is the limiting red emergence angle in degrees?
:::solution
The required sine is exactly one, giving 90°.
:::
:::

:::exercise Missing separation {level=2}
At the preceding setting and blue index 2.04, explain the blank separation readout.
:::solution
The requested blue sine is 1.02. Blue reflects internally, leaving no pair of emerging rays to compare.
:::
:::

:::exercise A smaller wedge {level=2}
Which colour reaches the critical condition first as the wedge angle increases in normal dispersion?
:::solution
Blue has the higher index and therefore the smaller critical angle against air.
:::
:::

:::exercise An inverse observation {level=3}
At a 30° wedge, measured sines of red and blue exit angles are 0.75 and 0.78. Recover both indices and their difference.
:::hint
Rearrange the emergence relation.
:::
:::solution
Divide each sine by 0.5 to obtain 1.50 and 1.56. Their difference is 0.06. This assumes air and normal entry.
:::
:::

:::exercise A one-colour interval {level=3}
Give an inequality for a wedge where red transmits into air and blue totally reflects, excluding exact grazing.
:::hint
Write a separate sine test for each colour.
:::
:::solution
Require $n_r\sin A<1<n_b\sin A$. For indices above one with blue higher, the angle must exceed $\arcsin(1/n_b)$ and be less than $\arcsin(1/n_r)$.
:::
:::
