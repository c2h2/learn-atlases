Photograph a perfectly ruled board. Several long lines appear to bow near the corners, although the middle of the image looks faithful. Tilting the camera can change parallel lines into converging lines. Ideal perspective still maps a straight line to a straight line whenever it projects to more than a point. To explain a smooth bend, we need an extra term in the imaging model. Here we can measure exactly what a single extra parameter buys us.

## Radius measured in camera units

:::definition Radial distortion
For ideal normalised coordinates $(x,y)$ let $r^2=x^2+y^2$. A first **radial distortion** model predicts $(x_d,y_d)=(1+kr^2)(x,y)$. The origin is the assumed distortion centre. The displacement points along the radial direction, inward for a negative coefficient in this forward convention and outward for a positive one.
:::

:::definition Reprojection error
Predict a measured image position from the known geometry and the current model. The vector difference from the observation is a **reprojection residual**. Our scalar RMS takes the square root of the mean squared Euclidean length over points. Dividing instead by the number of coordinate entries changes the result by a factor of $\sqrt{2}$.
:::

:::example At the edge
The normalised point $(0.6,0.8)$ has focal scale 400 pixels along both axes. How does $k=-0.15$ change its predicted pixel location?
:::solution
The radius is one. The scale factor 0.85 gives $(0.51,0.68)$, a change of $(-0.09,-0.12)$. This is $(-36,-48)$ pixels, with length 60 pixels. The principal point cancels in the subtraction.
:::
:::

:::theorem Leverage rises as the sixth power of radius
For equal focal scales $f$ and error $\Delta k$ in the only unknown parameter, each exact target point contributes $f^2(\Delta k)^2r^6$ to the sum of squared pixel errors.
:::

:::proof
Subtract predictions using the two coefficients. The residual is $f\Delta k\,r^2(x,y)$. Squaring its length introduces the factor $x^2+y^2=r^2$, which combines with the existing fourth power. Thus doubling the radius increases the squared effect by 64, under the same model and error.
:::

:::widget calibration
title: Calibrating radial distortion
actual: -0.15
guess: 0
radius: 1
caption: Orange grid intersections are synthetic observations and the blue grid is the model. Keep the true coefficient at −0.15 and the model at zero. Halve the target extent and compare the corner and RMS errors. Restore full extent and move the model coefficient to the bottom of the error curve. The graph rescales vertically with the experiment.
:::

:::example Why a central target can flatter a bad model
At full extent the 49 intersections produce a corner error of 60 pixels and RMS of about 26.361 pixels. Predict both at half extent.
:::solution
Every radius halves. Squared errors fall by 64 and distances by eight. The new corner error is 7.5 pixels and RMS about 3.295 pixels. The coefficient has not improved at all.
:::
:::

## Estimate the coefficient from signed displacements

Let $d_i$ be each observed radial displacement in pixels relative to the ideal target, positive outwards. Put $a_i=f r_i^3$. The sum of squares $\sum_i(a_i k-d_i)^2$ has derivative $2\sum_i a_i(a_i k-d_i)$. If any $a_i$ is nonzero, the unique minimum is at $k=\sum_i a_i d_i/\sum_i a_i^2$. Tangential errors perpendicular to the radius cannot be explained by this coefficient. Keep them for diagnosis.

:::example Two noisy observations
Use $a_1=50,a_2=400$ and measured displacements $-6,-60$ pixels. Fit the common coefficient.
:::solution
The numerator is $-300-24000=-24300$ and the denominator $2500+160000=162500$. The estimate is about −0.14954. A simple average of the separate estimates −0.12 and −0.15 would give −0.135 and a larger sum of squared pixel errors.
:::
:::

:::example Forward and inverse
At ideal radius one the distorted radius is 0.85. Will substituting $+0.15$ in the same formula at radius 0.85 recover one?
:::solution
It gives $0.85+0.15(0.85)^3\approx0.9421$. Inverting a measured radius requires solving $r+kr^3=r_d$ on an appropriate monotone interval. To render an undistorted image, one can instead start at each desired ideal pixel and apply the forward model to sample the observation.
:::
:::

A simple test for a misplaced distortion centre compares opposite sides of the board. For an exactly centred model, two ideal points at opposite normalised coordinates have displacement vectors of equal length and opposite direction. Their vector sum should vanish. A consistent nonzero sum across many pairs calls for a check of the assumed centre, the board pose and the localisation method. The test alone cannot tell which of these is responsible. Repeat at several orientations to separate effects fixed to the printed board from effects fixed to the camera.

:::warning A good fit on one board
This experiment fixes the pose, focal scales and distortion centre and uses exact, equally weighted data. A practical calibration needs diverse target orientations and coverage, accurate corner localisation and held-out images. Plot residual vectors against position. A coherent swirl or bias suggests an omitted effect that a single average could hide.
:::

:::history A planar calibration target (2000)
Zhang described estimating camera parameters from several views of a plane bearing a known pattern, without requiring its precise motion between views. The grid lab isolates one coefficient from a substantially larger estimation problem.
:::

:::quiz
Which target location has zero sensitivity to the model coefficient?
- [ ] A corner
- [ ] A point at radius one
- [x] The distortion centre
:::solution
The coefficient multiplies a vector whose length is proportional to $r^3$.
:::
:::

## Where this leads

Study the ideal planar transformation in [[cameras/homography]].

:::summary
- Specify the direction and units of a distortion model.
- Outer points constrain radial coefficients strongly.
- Test the fit on independent images and inspect residual directions.
:::

## Exercises

:::exercise {level=1 check="0.9"}
At $k=-0.1,r=1$, find the distorted radius.
:::solution
Compute $1-0.1=0.9$.
:::
:::

:::exercise {level=1 check="5"}
At $r=0.5,f=400,\Delta k=0.1$ find the error length in pixels.
:::solution
Evaluate $400(0.1)(0.125)=5$.
:::
:::

:::exercise {level=1 check="64"}
By what factor does squared error increase when radius doubles?
:::solution
The factor is $2^6=64$.
:::
:::

:::exercise {level=2}
Fit $k$ to a displacement of 12 pixels at $r=1,f=600$.
:::solution
Divide 12 by 600 to obtain 0.02, an outward change.
:::
:::

:::exercise {level=2}
Explain why a straight radial line stays straight.
:::solution
Each vector on it is multiplied by a scalar, so each point remains on the same line.
:::
:::

:::exercise {level=2}
Find pointwise RMS for residuals $(3,4)$ and $(0,0)$.
:::solution
The squared lengths total 25. Divide by two and take the square root, about 3.536.
:::
:::

:::exercise {level=3}
Check that the lab distortion is invertible across the displayed radii.
:::hint
Differentiate $r+kr^3$.
:::
:::solution
The derivative is $1+3kr^2$. With $k$ at least −0.25 and radii at most one, the minimum is 0.25, strictly positive. The radial mapping is therefore strictly increasing.
:::
:::

:::exercise {level=3}
A new data set doubles every radius within the valid field. With independent radial noise of equal variance, by what factor does the fitted coefficient's standard deviation change?
:::hint
Square the weights on independent observations.
:::
:::solution
The estimate is a weighted sum with variance $\sigma^2/\sum_i a_i^2$. Each $a_i$ rises eightfold, so variance falls by 64 and standard deviation becomes one eighth as large.
:::
:::
