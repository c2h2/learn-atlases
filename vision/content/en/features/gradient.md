A pale stripe crosses a dark sheet at an angle. At one location the grey rises by 20 units per pixel towards the right and by 15 units per pixel downwards. Which way does the stripe run? The two measured changes tell us the direction in which brightness increases most rapidly. Following the stripe itself requires a quarter turn from that direction.

## Two signed differences

:::definition Image gradient
Treat the sampled intensities locally as values of a smooth surface $I(x,y)$. The **gradient** $\nabla I=(I_x,I_y)$ collects its two partial derivatives. Here $x$ increases rightwards and $y$ downwards. With equal pixel spacing the magnitude $\sqrt{I_x^2+I_y^2}$ measures the steepest local intensity change per pixel.
:::

To estimate the horizontal derivative, start with the difference between the right and left samples and divide by their two-pixel separation. The two neighbours alone may be noisy. We can take the same difference in the rows immediately above and below and form a weighted average giving twice as much influence to the centre row as to either outside row.

:::definition Normalised Sobel masks
Using correlation as defined in [[filters/kernel]], the **Sobel estimate** takes the following two masks. Dividing by eight gives the correct slope on a linear ramp. Some software returns the raw sums. Record the scaling when choosing a later threshold.
:::

$$
\begin{gathered}K_x=\frac18\begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix},\\[3pt] K_y=K_x^\mathsf{T}.\end{gathered}
$$

:::example Computing both responses
An image patch has rows $(93,113,133)$, $(108,128,148)$ and $(123,143,163)$. Find both normalised derivatives.
:::solution
Each right-minus-left difference is 40. The numerator for $K_x$ is $40+80+40=160$. Each bottom-minus-top difference is 30. The numerator for $K_y$ is 120. Dividing by eight yields $(20,15)$, matching the two slopes used to make the patch.
:::
:::

:::theorem The gradient is normal to a level line
At a differentiable point with nonzero gradient, a unit displacement along a level line has zero first-order intensity change. The steepest increase is along the gradient direction.
:::

:::proof
For a short step $h$ along a unit vector $v$, the first-order change is $h\,\nabla I\cdot v$. Differentiating a constant-intensity path makes this dot product zero for its tangent. For a general direction, the dot product equals the gradient length times the cosine of the angle to $v$. It is largest when the angle is zero. Reversing that direction gives the steepest decrease.
:::

## Reading the angle on an image

:::example From a normal to a tangent
For the gradient $(20,15)$, give a unit normal pointing towards increasing brightness and a perpendicular unit tangent.
:::solution
The length is 25. Divide by 25 to get $(0.8,0.6)$. Swap the entries and negate the first to obtain $(-0.6,0.8)$. The dot product is $-0.48+0.48=0$. Either sign of the tangent follows the same stripe.
:::
:::

:::widget gradient
title: Sobel derivatives
dx: 20
dy: 15
caption: Read the three-by-three samples and the orange gradient arrow. The dashed line is tangent to a constant-intensity line. Save the initial values, then negate both slopes. Check the angle, magnitude and dashed line. Set both slopes to zero and explain why the direction disappears.
:::

Measure the normal angle with $\operatorname{atan2}(I_y,I_x)$. In image coordinates the initial angle is about 36.87 degrees clockwise from the positive horizontal axis. On a conventional Cartesian plot with vertical increasing upwards, the same physical arrow requires negating the vertical coordinate. Swapping the arguments or overlooking the downward image axis can rotate a later edge test into the wrong pair of neighbours.

:::example An isolated centre error
The central value in the previous example changes from 128 to 200. Which centre derivative changes?
:::solution
Both masks have a zero central coefficient, so neither result changes at that location. Move the window one position and the damaged value enters with a nonzero weight. A single impulse can therefore create a ring of surrounding responses.
:::
:::

:::example A derivative that misses stripes
An image alternates columns of intensity 30 and 210. Calculate the Sobel gradient away from its boundaries.
:::solution
At any centre the two horizontal neighbours match, making every horizontal difference zero. Each column is constant, so the vertical derivative also vanishes. The strong pattern has period two, exactly the spacing between the samples of the centred difference.
:::
:::

A convenient unit test rotates the example patch by a quarter turn. Its gradient rotates by the same amount and retains its magnitude when the image samples are square.

:::warning Strong gradients are candidates
A shadow, a texture change and a material boundary can all produce a large magnitude. Smoothing before differentiation changes which structures remain and the size of their responses. Specify the blur width and pixel spacing alongside the threshold, and avoid interpreting a flat patch’s numerical angle as a physical orientation.
:::

:::history A practical gradient operator
Irwin Sobel’s [account of the Sobel–Feldman operator](https://skynet.ecn.purdue.edu/~ace/vip/History_and_Definition_of_Sobel_Operator.pdf) describes the development of the three-by-three estimator with Gary Feldman. Its compact form makes the directional difference and perpendicular smoothing visible in a single mask.
:::

:::quiz
A clean vertical boundary has dark pixels on the left and bright pixels on the right. Which way does the gradient point?
- [ ] Down
- [x] Right
- [ ] Left
:::solution
The horizontal derivative is positive and the vertical derivative is zero.
:::
:::

## Where this leads

Follow the normal to find a thin peak in [[features/canny]].

:::summary
- Specify signs and scaling when reporting Sobel outputs.
- The gradient points towards the steepest increase.
- An edge tangent is perpendicular to its normal.
:::

## Exercises

:::exercise {level=1 check="5"}
Find the magnitude of $(3,-4)$.
:::solution
The length is $\sqrt{9+16}=5$.
:::
:::

:::exercise {level=1 check="12"}
A raw Sobel horizontal sum is 96. Give the normalised slope.
:::solution
Divide by eight to get 12.
:::
:::

:::exercise {level=1 check="90"}
Give the image angle of $(0,5)$ in degrees.
:::solution
The vector points down the positive vertical axis, giving 90 degrees.
:::
:::

:::exercise {level=2}
Add 16 to every sample without clipping. How do the derivatives change?
:::solution
Each mask sums to zero, so the common offset contributes nothing to either derivative.
:::
:::

:::exercise {level=2}
Give a tangent to the gradient $(-2,5)$ without normalising.
:::solution
The vector $(5,2)$ has dot product $-10+10=0$ with the gradient.
:::
:::

:::exercise {level=2}
Explain why the two-argument angle is useful for $(-1,-1)$.
:::solution
The quotient is one for both this vector and $(1,1)$. Retaining both signs distinguishes −135 degrees from 45 degrees.
:::
:::

:::exercise {level=3}
The horizontal sample spacing is 0.5 mm and vertical spacing 1 mm. Convert the lab gradient $(20,15)$ to physical units and find its magnitude.
:::hint
Differentiate with respect to the physical distance between neighbouring samples.
:::
:::solution
Divide by each axis spacing to obtain $(40,15)$ intensity units per millimetre. Its magnitude is $\sqrt{1825}\approx42.72$ units per millimetre.
:::
:::

:::exercise {level=3}
Independent sample noise has variance $v$. Compute the variance of the horizontal normalised Sobel response.
:::hint
Square the coefficients before summing.
:::
:::solution
Independent weighted terms add their variances. The squared unnormalised coefficients sum to $1+1+4+4+1+1=12$. Dividing by $8^2$ gives $12v/64=3v/16$.
:::
:::
