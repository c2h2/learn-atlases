You centre the Moon perfectly and still lose the northern edge of the disc. Another camera with the same number of pixels captures the whole Moon. The missing specification is the physical distance between the centres of two adjacent pixels.

## From angle to length

:::definition Focal length
In a simple rectilinear imaging model the **focal length** $f$ relates a ray’s angle $\theta$ from the optical axis to its distance from the image centre, $x=f\tan\theta$. We consider distant objects and ignore distortion.
:::

:::definition Pixel scale
The **pixel pitch** $p$ is the physical centre-to-centre spacing on the chip. The **pixel scale** $s$ is the angle on the sky corresponding to that spacing near the field centre. A degree contains 3600 arcseconds, written $3600''$.
:::

:::theorem Sampling near the axis
For $p$ in micrometres and $f$ in millimetres, the scale in arcseconds per pixel is approximately $s=206.265p/f$. A chip $N$ pixels wide subtends $2\arctan[Np/(2000f)]$ radians across its centre.
:::

:::proof
A radian contains $180\times3600/\pi$ arcseconds. Near the centre the tangent is approximately the angle in radians. Convert pitch into millimetres by dividing by 1000 before multiplying the ratio by 206265. For the whole field use the exact tangent triangle from the centre to either edge and double the half-angle.
:::

:::example A camera scale
A 1000 mm telescope uses 5 µm pixels. What angle spans three pixels near the centre?
:::solution
The scale is $206.265\times5/1000=1.0313$ arcseconds per pixel. Three pixels span about 3.09 arcseconds.
:::
:::

:::example The edge of the Moon
Treat the Moon as a 30 arcminute disc. Will a square array of 2048 pixels on each side frame it at the preceding scale?
:::solution
Thirty arcminutes are 1800 arcseconds. Divide by 1.0313 to obtain about 1745 pixels across. The centred disc leaves roughly 151 pixels on each side.
:::
:::

:::widget plate-scale
title: Camera field and pixel scale
focal: 1000
pitch: 5
width: 2048
caption: The gold disc is always 30 arcminutes wide. Change the focal length until the blue frame just touches it, then double the array width. Watch which readout stays fixed.
:::

## Framing or resolving?

An image has two bottlenecks. The optics spreads a point into a spot, and the camera divides that spot among pixels. A spot narrower than a pixel can fall inside a single cell. Its measured width will depend strongly on where its centre lands relative to the boundaries.

:::example Sampling a blur
A star image has a measured width of 2.4 arcseconds at half its maximum. How many pixels cover this width at 1.2 arcseconds per pixel?
:::solution
The quotient is two. This is a useful first check on sampling. Recovering fine shape accurately often calls for more samples and a model of the spot.
:::
:::

:::example Cropping
Read only the middle 1024 columns of the original array. What changes?
:::solution
The angular pitch is unchanged. The width falls to about $1024\times1.0313/60=17.6$ arcminutes. The centre stays sharp to the same degree, but the model Moon no longer fits.
:::
:::

:::warning A large file can still be undersampled
Resizing a stored image creates more output values by interpolation. To acquire additional angular samples you need a different setup or additional displaced measurements.
:::

:::quiz
Which change widens the field while keeping the pixel scale unchanged?
- [x] Use more pixels at the same pitch and focal length.
- [ ] Halve the focal length.
- [ ] Double the pitch.
:::solution
Array width enters the field formula but is absent from the local scale.
:::
:::

:::history Moving charge across a chip (1969)
Boyle and Smith invented the charge-coupled device. Counts in individual pixels became central to astronomical measurement. The angular meaning of each stored sample remains a property of the whole imaging system.
:::

## Where this leads

To learn how small a spot can be before it reaches the detector, open [[telescopes/diffraction]].

:::summary
- Convert both lengths into the same unit.
- A longer focal length gives a smaller angular pitch.
- More columns at constant pitch widen the field.
:::

## Exercises

:::exercise {level=1 check="60"}
How many arcseconds are in one arcminute?
:::solution
Divide the 3600 arcseconds in a degree by 60 to obtain 60.
:::
:::

:::exercise {level=1 check="10"}
A row contains 2000 pixels at 5 µm pitch. Give its width in millimetres.
:::solution
Multiply to get 10000 µm, or 10 mm.
:::
:::

:::exercise {level=1}
The pitch is fixed and the focal length doubles. What happens to the angular sampling interval?
:::solution
The focal length is in the denominator, so the interval halves.
:::
:::

:::exercise {level=2 check="1200"}
How many pixels span a 10 arcminute target at 0.5 arcseconds per pixel?
:::solution
The target spans 600 arcseconds, so $600/0.5=1200$ pixels.
:::
:::

:::exercise {level=2}
A 4 µm camera needs 1 arcsecond per pixel. Estimate the focal length.
:::solution
Solving for $f$ gives $206.265\times4=825.06$ mm.
:::
:::

:::exercise {level=2}
A 1600-pixel detector must leave 100 pixels clear at each edge. Does a 25 arcminute disc fit at 1 arcsecond per pixel?
:::solution
Only 1400 pixels remain. The disc requires 1500, so the margin requirement fails.
:::
:::

:::exercise {level=3}
Two cameras have equal physical width. One doubles the number of columns. What happens to field width and sampling at the same focus?
:::hint
Write the physical width as a product.
:::
:::solution
The product of pitch and column count stays fixed, so the angular field stays fixed too. Pitch and angular interval both halve.
:::
:::

:::exercise {level=3}
A detector has half-width equal to the focal length. Compare the exact field with a small-angle estimate.
:::hint
Use the triangle for one half of the detector.
:::
:::solution
The exact field is $2\arctan1=90^\circ$. The approximation gives two radians, about 114.6°. Such a large half-angle invalidates the linear estimate.
:::
:::
