Two microscope slides carry the same ruled pattern. In the second frame the pattern has shifted a few pixels down and right. A graph of Fourier magnitudes looks exactly the same for both frames. Yet subtracting the images produces strong stripes. The missing clue is the angle of a complex coefficient. That angle records how a wave lines up with the origin chosen for the image.

## A frequency with two components

:::definition Two-dimensional Fourier coefficient
On a grid of width $W$ and height $H$, bin $(u,v)$ measures agreement with a wave making $u$ cycles across the width and $v$ cycles down the height. Using the same negative sign as in [[frequency/spectrum]], the **two-dimensional DFT** sums over both indices.
:::

$$
\begin{gathered}\phi(x,y)=2\pi\left(\frac{ux}{W}+\frac{vy}{H}\right),\\[3pt] F(u,v)=\sum_{y=0}^{H-1}\sum_{x=0}^{W-1} I(x,y)e^{-i\phi(x,y)}.\end{gathered}
$$

Follow a point along the crest of a single wave. The quantity $ux/W+vy/H$ stays constant. A displacement along the crest therefore satisfies $u\Delta x/W+v\Delta y/H=0$. The frequency vector $(u/W,v/H)$ in cycles per pixel is perpendicular to the visible stripes. Its length determines the spacing between successive crests measured along that normal.

:::example A slanted grating
A square image has side 32 and frequency indices $(3,2)$. How far apart are the crests along their normal?
:::solution
The frequency length is $\sqrt{3^2+2^2}/32=\sqrt{13}/32$. One cycle spans $32/\sqrt{13}\approx8.88$ pixels. The crest slope in image coordinates is $-3/2$, with positive vertical displacement directed downwards.
:::
:::

:::definition Circular translation
A **circular shift** by $(d_x,d_y)$ moves every sample right by $d_x$ and down by $d_y$. Samples leaving one edge enter from the opposite edge. The shifted array satisfies $J(x,y)=I((x-d_x)\bmod W,(y-d_y)\bmod H)$ for integer shifts.
:::

## What a translation changes

:::theorem Fourier shift rule
A circular translation multiplies coefficient $F(u,v)$ by $e^{-2\pi i(ud_x/W+vd_y/H)}$. Every magnitude is preserved.
:::

:::proof
Substitute $J$ in the DFT and set $s=x-d_x$, $t=y-d_y$. The shifted indices still visit every sample once because the grid wraps. Adding or subtracting a complete width or height only adds an integer turn to the exponent. Express $x=s+d_x$ and $y=t+d_y$ and pull the constant phase factor outside both sums. What remains is $F(u,v)$. The factor has unit magnitude.
:::

:::example Following the phase arrow
Move the $(3,2)$ grating three pixels right and one down in the 32-pixel square. Give the phase change in degrees.
:::solution
The projected shift is $(3(3)+2(1))/32=11/32$ of a cycle. The Fourier coefficient turns by $-360(11/32)=-123.75$ degrees. Its magnitude is unchanged, so the arrow rotates without changing length.
:::
:::

:::widget phase
title: Shift a Fourier grating
kx: 3
ky: 2
dx: 3
dy: 1
caption: The horizontal reference arrow points along the real axis. The coloured arrow shows the translated coefficient. Keep the initial frequencies, set the right shift to two and the downward shift to thirteen. Read the phase and the root mean square change. Then move down one more pixel.
:::

The lab generates a pattern $128+100\cos(2\pi(ux+vy)/32)$. The constant part contributes to the zero-frequency bin. The cosine separates into two conjugate waves of amplitude 50, which explains the displayed normalised magnitude. The greys in the preview are rounded for display, whereas the difference and coefficient readings use the underlying unrounded pattern.

:::example A motion that disappears
Why does the two-right, thirteen-down shift give zero difference?
:::solution
The projected shift is $(6+26)/32=1$ complete cycle. Both nonzero-frequency coefficients return to their original phases. The mean never changes. The two arrays therefore agree everywhere despite the nonzero displacement.
:::
:::

:::example A rectangular image
An image has width 80 and height 40. At bin $(4,4)$ compare one pixel right with one pixel down.
:::solution
The horizontal phase change is $-360(4/80)=-18$ degrees. The vertical change is $-360(4/40)=-36$ degrees. Equal bin numbers on different axes can represent different physical frequencies.
:::
:::

A second set of stripes can resolve some of that ambiguity. Choose a frequency vector pointing in a different direction. The same displacement now gives two dot products, hence two independent equations once the integer phase wraps are specified. Restrict the possible displacement using a known range of motion or another observation before solving those equations. Otherwise several different shifts may satisfy both measurements.

:::warning A camera can reveal new content
Real translation through a finite frame usually removes information at one edge and introduces new information at the other. Then even the mean may change. Cropping both images to a comparable region and checking their overlap are essential before interpreting phase changes. A single grating also leaves motion along its crests unresolved.
:::

:::history Experiments with phase
Oppenheim and Lim examined the visual role of phase in their 1981 paper [The Importance of Phase in Signals](https://dsp-group.mit.edu/wp-content/uploads/2024/11/ImportancePhaseSignals_1981.pdf). A circular translation isolates one particularly clear effect of changing phase while keeping magnitude fixed.
:::

:::quiz
A nonconstant image is translated circularly. Which quantity must remain unchanged?
- [ ] Every pixel value at its original position
- [ ] Every phase
- [x] The DFT magnitude at each bin
:::solution
The shift factor has unit modulus in every bin.
:::
:::

## Where this leads

Compare this ambiguity with the local motion constraint in [[motion/flow]]. For filtering, continue to [[frequency/ringing]].

:::summary
- A frequency vector is normal to a wave crest.
- Circular shifts rotate Fourier coefficients by a predictable phase.
- One wave constrains only the projected shift modulo a period.
:::

## Exercises

:::exercise {level=1 check="-90"}
At horizontal bin 2 on width 16, find the phase change in degrees for two pixels right.
:::solution
The change is $-360(2)(2)/16=-90$ degrees.
:::
:::

:::exercise {level=1 check="0"}
Find the phase change in degrees at DC under any circular translation of a positive-mean image.
:::solution
Both frequency indices vanish, so the shift factor has angle zero.
:::
:::

:::exercise {level=1 check="8"}
A horizontal frequency index of four on width 32 has what horizontal period in pixels?
:::solution
The period is $32/4=8$ pixels.
:::
:::

:::exercise {level=2}
Explain why a vertical shift leaves a purely horizontal frequency component unchanged.
:::solution
The vertical index is zero and horizontal displacement is zero, so both terms in the phase shift vanish.
:::
:::

:::exercise {level=2}
A real grating has a peak at $(3,2)$ on a 32-square grid. Locate the conjugate peak.
:::solution
Negate both indices modulo 32 to obtain $(29,30)$.
:::
:::

:::exercise {level=2}
Express a phase shift of −270 degrees as an angle between −180 and 180 degrees.
:::solution
Add a full turn of 360 degrees to obtain 90 degrees.
:::
:::

:::exercise {level=3}
Give a nonzero integer displacement of length less than five that preserves the $(3,2)$ grating on a square.
:::hint
Find an integer vector perpendicular to $(3,2)$.
:::
:::solution
Take $(2,-3)$. The dot product is $6-6=0$ and length $\sqrt{13}<5$. This is motion along a crest.
:::
:::

:::exercise {level=3}
For the lab cosine, derive the mean squared difference after phase change $\theta$.
:::hint
Use the product-to-sum identity on the two cosines.
:::
:::solution
The constant cancels. Each squared cosine averages to one half and the cross-product averages to $\cos\theta/2$ over the grid. Expansion gives $100^2(1-\cos\theta)$. A half-turn therefore yields RMS $100\sqrt2$.
:::
:::
