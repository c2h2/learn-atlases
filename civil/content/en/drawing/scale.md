A market hall has a wall marked 8 m. On a paper copy a ruler says 64 mm. The title block says the scale is 1 to 100. If the drawing is right, is the hall suddenly short of space?

Before changing the brief, look for a second object of known length. The small graded line near the title can settle the question, provided it was copied with the plan. A ratio in the title and a bar drawn to scale behave differently in a photocopier.

## Read a ratio in one unit

:::definition Representative fraction
A **scale** of $1:n$ means one unit on the intended drawing represents $n$ of the same units in the plane being drawn. It applies to lengths parallel to that plane.
:::

Convert the real distance to millimetres before dividing. The result is a paper length. A short line on a large-scale plan may depict a smaller object than a shorter line on a regional map. The expression *large scale* refers to the fraction, so 1 to 50 is larger than 1 to 200.

:::example Original print
How long should the 8 m wall appear at $1:100$?
:::solution
Eight metres is 8,000 mm. Dividing by 100 gives 80 mm. The measured 64 mm is four fifths of that expected length.
:::
:::

:::definition Graphic scale
A **scale bar** is a line whose labelled intervals represent known real distances. Compare the length of a feature and the bar in the same image.
:::

## Change the print size

:::theorem A ratio survives uniform resizing
If a copy multiplies every length by $f>0$, the effective denominator becomes $n/f$. The ratio of a feature length to a bar length stays fixed.
:::

:::proof
A real length $L$ occupies $L/n$ on the original and $fL/n=L/(n/f)$ on the copy. A real bar length $B$ occupies $fB/n$. Divide these two paper lengths and both the print factor and the scale denominator cancel.
:::

:::widget scale
length: 8
ratio: 100
print: 80
caption: Lower the print size from 100% to 80%. Count the two-metre bars along the wall before and after the change. The millimetre readings describe the paper copy, independent of the width of your screen.
:::

:::example Recover the wall
The 2 m bar measures 16 mm beside the 64 mm wall. How long is the wall?
:::solution
Four bars fit along the wall because $64/16=4$. Its length is $4\times2=8$ m. The effective denominator is $2000/16=125$.
:::
:::

:::quiz
The same plan and bar both double in size on screen. What happens to the inferred wall length?
- [ ] It doubles.
- [x] It stays fixed.
- [ ] It halves.
:::solution
The ratio of the two screen measurements is unchanged. Pixel sizes need never be converted to millimetres.
:::
:::

## Test the copy before measuring area

:::example A missing square
A uniformly resized floor plan shows a rectangle 64 mm by 40 mm. Each 16 mm represents 2 m. Find the actual area.
:::solution
The sides measure 8 m and 5 m, so the area is 40 m². Reading the old $1:100$ label would give 6.4 m by 4 m, only 25.6 m². Both lengths were reduced, so the error factor for area is $0.8^2$.
:::
:::

:::example A distorted scan
A square tile is 20 pixels wide and 18 pixels high on a scan. A horizontal bar gives the correct width. Can you use it vertically?
:::solution
Equal real lengths map to different pixel lengths. Vertical distances need their own calibration, here larger by $20/18$ per pixel. First confirm that the tile is really square and lies in the measured plane.
:::
:::

:::warning A bar pasted over a photograph
Perspective makes distant objects smaller. One scale bar may only describe a small patch. A dimension from an authenticated survey gives better evidence than ruler work on a perspective view.
:::

:::history
In 1570 Andrea Palladio published [The Four Books of Architecture](https://www.metmuseum.org/art/collection/search/591828) in Venice. Printed illustrations allowed readers in different places to compare plans. A modern scan adds another stage of reproduction between the printed page and your ruler.
:::

Use a calibrated horizontal distance next in [[drawing/grade]]. A path on a hillside adds a vertical component that the plan omits.

:::summary
- Convert both lengths to one unit before forming a scale.
- A uniform reduction increases the effective denominator.
- A copied bar preserves a ratio.
- Area scales with the square of the length factor.
- Test both directions if the image might be distorted.
:::

## Exercises

:::exercise A partition {level=1 check="120"}
At 1 to 50, how many millimetres represent 6 m?
:::solution
Convert to 6,000 mm and divide by 50 to get 120 mm.
:::
:::

:::exercise A courtyard edge {level=1 check="9"}
A line is 45 mm at 1 to 200. Give its real length in metres.
:::solution
Multiply by 200 to obtain 9,000 mm, then divide by 1,000 to get 9 m.
:::
:::

:::exercise Pixels {level=1 check="15"}
A 3 m bar is 60 pixels long. How many metres does a 300 pixel run represent?
:::solution
The run contains $300/60=5$ bars, giving 15 m.
:::
:::

:::exercise Shrink a different plan {level=2 check="160"}
A $1:120$ plan prints at 75%. Find the new scale denominator.
:::solution
Use $120/0.75=160$. The smaller print needs a larger denominator.
:::
:::

:::exercise An enlarged room {level=2 check="36"}
At an effective $1:80$, a square measures 75 mm per side. Find the area in square metres.
:::solution
The real edge is $75\times80/1000=6$ m. Its square is 36 m².
:::
:::

:::exercise Print tolerance {level=2}
A 50 mm bar represents 10 m. A wall reads $30\pm0.5$ mm. Assume the bar exact and give the range of wall lengths.
:::solution
One millimetre represents 0.2 m. Multiply both endpoints by 0.2 to get 5.9 to 6.1 m.
:::
:::

:::exercise Two reproductions {level=3}
A plan is enlarged by 25% and then reduced by 25%. Is its area restored? Quantify the difference.
:::hint
Successive percentages act on different bases.
:::
:::solution
The length factor is $1.25\times0.75=0.9375$. Area becomes $0.9375^2=0.87890625$ of the original, about 12.11% smaller.
:::
:::

:::exercise A missing vertical bar {level=3}
An image contains a horizontal scale and a drawn rectangle of unknown proportions. Can you establish its real area if the scanner may stretch the vertical direction?
:::hint
Imagine two ways to create the same pixels.
:::
:::solution
No. The same image could show a tall room compressed vertically or a shorter room copied faithfully. A known vertical distance, or evidence that the scan is uniform, would distinguish them.
:::
:::
