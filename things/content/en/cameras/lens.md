A camera on a desk is pointed at the tiny lettering on a map. One line is sharp. Lift the map a few centimetres towards the lens and the ink spreads across the photograph. The lens still sends light through to the sensor. What has changed is the place where the rays from one dot of ink come together.

Pick the top of a letter as the point to follow. Imagine painting a tiny arrow on the map from the line of text to that point. Two carefully chosen rays from the arrow tip will tell us both where the image lands and which way the image arrow points.

## Two rays and a destination

:::definition Converging lens
A **converging lens** bends a narrow beam parallel to its optical axis towards a focus on the far side. In the thin-lens model all bending takes place in one plane. The distance from that plane to the focus is the **focal length** $f$.
:::

:::definition Real image and signed magnification
A **real image** forms where rays from each object point actually converge. A sensor placed there can record the image. Write $u$ for the positive object distance and $v$ for the positive real image distance. If the object height is $h$, the signed **magnification** is $m=h'/h$, with $h'$ the image height measured upwards from the axis.
:::

Draw the first ray through the centre of the thin lens. It continues straight. Draw the second ray parallel to the axis until it meets the lens. From there it heads through the far focus. For an object beyond the focal length, these two paths cross below the axis if the original tip was above it.

:::theorem Where the rays meet
For a thin converging lens with $u>f$, the image distance is $v=fu/(u-f)$ and the magnification is $m=-v/u$.
:::

:::proof
The straight ray descends by $h$ on its way to the lens centre, then by another $hv/u$ over distance $v$. This gives $h'=-hv/u$. The ray through the focus starts at height $h$ at the lens and falls by $h$ in distance $f$. At the image plane its height is $h(1-v/f)$. Equate the two heights and divide by $hv$ to obtain $1/f=1/u+1/v$. Solving for $v$ gives the stated result.
:::

:::example A map on the desk
The lettering is 180 mm from a 50 mm lens. Where should the sensor be?
:::solution
Use the same units for both lengths. The image distance is $50(180)/(180-50)=69.23$ mm. A sensor at 69 mm sits about 0.23 mm too close to the lens.
:::
:::

:::example The size of the letter
The letter is 2.6 mm high. What height does its image occupy in the previous setup?
:::solution
The ratio is $m=-69.23/180\simeq-0.385$. The signed height is about −1 mm. The sensor receives an inverted letter one millimetre tall. The camera can turn the recorded image upright for display.
:::
:::

## Focusing a close subject

Try moving the sensor alone. The dashed green line slides along the axis while the purple image arrow stays put. The sensor samples a different slice through the same bundle of rays. Now move the object or change the focal length. This time the paths of the rays themselves change.

:::widget lens
title: How does a camera focus?
object: 180
focal: 50
sensor: 69
caption: Choose Compare at the initial settings. Move the object to 150 mm and leave the focal length at 50 mm. First find the purple arrow, then place the green dashed line through it. Check the new sensor offset against the saved value.
:::

:::example Lifting the map
How far should the sensor move when the object distance falls from 180 to 150 mm at $f=50$ mm?
:::solution
The new image distance is $50(150)/100=75$ mm. Starting from exact focus it must move about $75-69.23=5.77$ mm farther from the lens. Starting from the initial slider position requires a 6 mm adjustment.
:::
:::

:::example Finding the subject from the camera
Keep a sensor 60 mm behind a 40 mm lens. Which object plane will appear sharp?
:::solution
Exchange $u$ and $v$ in the symmetric lens equation. The distance is $u=40(60)/(60-40)=120$ mm. A flat card at that distance and parallel to the sensor lies in the model’s plane of sharp focus.
:::
:::

:::warning What the two rays leave out
In a real lens many rays pass through a finite opening. A sensor placed before or beyond their crossing records a patch. Its size depends on the opening as well as the offset. Real cameras often focus by moving an internal lens group. The thin model assumes small ray angles and ignores aberrations, diffraction and lens thickness. The slider covers real images only.
:::

:::quiz
The object moves very far away at fixed focal length. Where does its image approach?
- [ ] The centre of the lens
- [x] The image-side focal plane
- [ ] A point twice the focal length away
:::solution
In $v=f/(1-f/u)$ the term $f/u$ tends to zero, so $v$ approaches $f$.
:::
:::

:::history Photography made public (1839)
The daguerreotype process was made public in France. A silvered plate held an image formed by a lens during a finite exposure. Replacing a plate with a sensor leaves the geometric question of where to put the recording surface unchanged.
:::

## Where this leads

Explore the width of the arriving bundle and how much light it carries in [[cameras/aperture]].

:::summary
- Two principal rays locate a point in the image.
- Moving a real subject closer pushes its focused image farther back.
- A negative magnification describes inversion.
:::

## Exercises

:::exercise {level=1 check="100"}
A 50 mm thin lens has an object at 100 mm. Give the real image distance in mm.
:::solution
The distance $50(100)/(100-50)$ is 100 mm.
:::
:::

:::exercise {level=1 check="-0.5"}
Object and real image distances are 160 and 80 mm. Give the signed magnification.
:::solution
The central ray gives $-80/160=-0.5$.
:::
:::

:::exercise {level=1 check="-3"}
A sensor is 72 mm behind the lens. The focused image is at 75 mm. Find sensor distance minus image distance in mm.
:::solution
The difference is $72-75=-3$ mm. The sensor is too close.
:::
:::

:::exercise {level=2}
A 30 mm lens forms a real image 45 mm behind it. Find the object distance.
:::solution
Rearranging gives $u=30(45)/(45-30)=90$ mm.
:::
:::

:::exercise {level=2}
A 6 mm arrow has its real image 50 mm behind the lens when the object is 200 mm away. Find the signed image height.
:::solution
The magnification is −0.25, so the image height is $-0.25(6)=-1.5$ mm.
:::
:::

:::exercise {level=2}
Why does changing the sensor distance leave the calculated magnification at exact focus unchanged for a fixed lens and subject?
:::solution
The lens continues to bring the rays to the same image plane. A misplaced sensor samples a blurred cross-section of the bundle.
:::
:::

:::exercise {level=3}
Derive the object and image distances that give a real image equal in size to the object for focal length $f$.
:::hint
Set the absolute magnification equal to one.
:::
:::solution
Equal size requires $v/u=1$. Setting $u=v$ gives $1/f=2/u$, hence $u=v=2f$. The image is inverted.
:::
:::

:::exercise {level=3}
Show that shifting an object from $4f$ to $3f$ requires less sensor travel than shifting it from $3f$ to $2f$.
:::hint
Calculate each image distance in units of focal length.
:::
:::solution
The three image distances are $4f/3$, $3f/2$ and $2f$. The moves are $f/6$ and $f/2$. The second move is three times as large.
:::
:::
