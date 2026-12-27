A map shows a mineral-bearing contact passing through a reference station at elevation 100 m. A second station lies 40 m away on the map. Should the contact be higher there, lower, or at the same elevation? Distance alone is insufficient. Its direction relative to the strike and dip of the contact determines the answer.

Treat the contact as a plane continuing beneath a horizontal map. The experiment predicts the elevation of that plane at a chosen horizontal position. A hill or valley above it could expose the surface, conceal it beneath younger rock or remove part of it. The map in this experiment supplies no ground elevation data.

## Describe a plane with two angles

:::definition Strike
The **strike** of an inclined plane is the direction of a horizontal line on it. A line has two opposite directions. This chapter chooses one azimuth $S$, measured clockwise from north, by the right-hand rule. The direction of steepest descent lies 90° clockwise from the chosen strike.
:::

:::definition Dip direction and dip
The **dip direction** is the azimuth of steepest descent on the plane. The **true dip** $\delta$ is the angle below horizontal measured in that direction. A dip direction of 120° and dip of 30° describe two different measurements. The first is a compass bearing. The second is an inclination.
:::

:::definition Structure contour
A **structure contour** joins points of equal elevation on one geological surface. For a single inclined plane these lines are parallel to strike and equally spaced for equal vertical intervals. Contours of the land surface describe a different object.
:::

Set $D=(S+90^\circ)$ reduced to the range from 0° up to 360°, excluding the upper endpoint. Let the target bearing be $B$ and the horizontal distance be $L$. Resolve the map vector into one component along strike and another along the dip direction. Only the latter changes the predicted elevation.

:::theorem Elevation along a bearing
The signed down-dip distance is $u=L\cos(B-D)$. With reference elevation $z_0$, the plane at the target lies at $z=z_0-u\tan\delta$.
:::

:::proof
Projection onto the horizontal dip direction gives the cosine factor. In a vertical section along dip the plane falls by one tangent of the angle per unit horizontal distance. Subtract the fall from the initial elevation. If the target lies up dip, the signed distance is negative and the prediction rises.
:::

:::example A point directly down dip
At strike 030° and dip 30°, find the elevation at a target 40 m away on bearing 120°.
:::solution
The dip direction is 120°. The full 40 m lies along it. The fall is $40\tan30^\circ$, about 23.09 m. From the starting elevation of 100 m the plane descends to about 76.91 m.
:::
:::

:::widget strike
title: Strike and dip on a map
bearing: 30
dip: 30
target: 120
caption: The dark long arrow marks the chosen strike and the blue short arrow marks down dip. Rotate the purple target around its 40 m circle. Stop on the strike line and then opposite the blue arrow. Raise the dip while leaving the strike unchanged. Compare the spacing of the 20 m structure contours.
:::

## A sideways view

A vertical section taken obliquely to strike shows a smaller inclination than the true dip. Its apparent slope equals the vertical fall divided by the full horizontal distance. For a section making an acute angle $\beta$ with strike, the magnitude is $\tan\delta\sin\beta$. A shallow slope on a distant cliff face may reflect the direction of the cliff as much as the inclination of the bed.

:::example A target off the dip line
Keep the original strike and dip. Move the target to bearing 060°. How much of the journey counts towards the fall?
:::solution
The angle to the dip direction is 60°. The 40 m journey projects onto 20 m down dip. The fall halves to 11.55 m, placing the target near elevation 88.45 m. The apparent dip is about 16.1°.
:::
:::

:::quiz
Where does the plane reach its highest elevation on the original target circle?
- [ ] 030°
- [x] 300°
- [ ] 120°
:::solution
Opposite the 120° dip direction the projection is −40 m. The elevation reaches 123.09 m. Along strike the elevation remains 100 m.
:::
:::

:::example Crossing north
A table gives strike 315° by the right-hand rule and dip 45°. Predict the target elevation at bearing 045°.
:::solution
Adding 90° gives 405°. Remove one revolution to obtain 045°. At 45° dip each metre down dip horizontally loses a metre in height, so the result is 60 m.
:::
:::

:::example Read the spacing backwards
Adjacent structure contours differ by 20 m and lie 34.64 m apart horizontally at right angles to strike. Estimate the dip.
:::solution
Divide 20 by 34.64 and take the inverse tangent. The result is close to 30°. Using a diagonal distance in this calculation would underestimate the dip.
:::
:::

:::warning Which direction is downhill?
A record of strike 030° and inclination 30° without a convention can describe either of two planes. Look for a dip quadrant or map symbol. A single outcrop also gives no assurance that a surface stays planar beyond it.
:::

:::history Reading a map key
The [Tufts guide to geological maps](https://sites.tufts.edu/fellsgeology/files/2021/08/Chap1-GeologicMaps.pdf) illustrates the right-hand rule alongside strike and dip symbols. Use its examples to practise translating a tick on a line into an azimuth.
:::

:::summary
- Strike follows a horizontal line.
- State the convention for choosing its direction.
- Project distance onto the dip direction.
- Check spacing perpendicular to strike.
:::

## Exercises

:::exercise Due east strike {level=1 check="180"}
A right-hand strike of 090° gives which dip azimuth in degrees?
:::solution
Add 90° to get 180°, due south.
:::
:::

:::exercise Reverse along strike {level=1 check="100"}
From 100 m, what is the elevation in metres 40 m away on bearing 210° at strike 030°?
:::solution
The reverse direction lies on the same structure contour. Elevation stays 100 m.
:::
:::

:::exercise Reference line {level=1}
Which angle is measured below horizontal?
:::solution
Dip measures inclination. Strike and dip direction are measured around the horizontal compass.
:::
:::

:::exercise Closer lines {level=2 check="20"}
Find the spacing in metres of 20 m contours at 45° dip.
:::solution
Divide the vertical interval by the tangent of 45°. The spacing is 20 m.
:::
:::

:::exercise Two hills {level=2}
A structure contour passes below two hills. Does it give the summit elevation of either?
:::solution
It traces the buried geological surface at one level. Summit heights require topographic information.
:::
:::

:::exercise Opposite the fall {level=2 check="140"}
A plane dips 45° east. What is the elevation in metres 40 m west of a 100 m station?
:::solution
The projection is −40 m. Subtracting a negative fall adds 40 m to give 140 m.
:::
:::

:::exercise Opposite stations {level=3}
How could two opposite target observations challenge the single-plane prediction?
:::hint
Add the two predicted elevations algebraically.
:::
:::solution
Opposite projections cancel. The two elevations must average 100 m. A significant departure prompts a check on measurement errors, correlation of the contact or a bend in the plane.
:::
:::

:::exercise An ambiguous section {level=3}
Can an apparent dip of 30° belong to a bed dipping 45°? Give a possible section direction relative to strike.
:::hint
Compare slopes before comparing angles.
:::
:::solution
Yes. The sine of the angle to strike equals $\tan30^\circ/\tan45^\circ$, about 0.577. A section at roughly 35.3° to strike would work.
:::
:::
