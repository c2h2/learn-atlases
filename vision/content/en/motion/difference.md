A white block slides four pixels across a dark board between two frames. A change detector draws two thin bright strips, one at each end. The middle is completely absent from the mask, even though the entire block moved. If the lamp becomes brighter, the detector may also mark the whole board. These two observations reveal exactly what subtracting frames measures and why it needs a carefully defined reference when we assess its performance.

## Compare intensities at fixed coordinates

:::definition Temporal difference
Given two registered frames $I_0$ and $I_1$, their signed **temporal difference** is $D(x,y)=I_1(x,y)-I_0(x,y)$. A positive value means the location became brighter and a negative value means it became darker. Use a signed or floating-point representation before subtraction so that a decrease of 140 units remains negative.
:::

:::definition Binary change mask
For threshold $T\ge0$, the lab marks a pixel when $\lvert D(x,y)\rvert>T$. Its reference mask marks where the block's occupancy changed, as known from the synthetic scene before the lighting offset was added. A **false alarm** marks an unchanged location and a **miss** leaves an occupancy change unmarked. A stationary point changing illumination can therefore be a false alarm under this definition.
:::

:::example Inspect a scanline
Ignore lighting changes. A block of intensity 200 covers columns four through 13 and then eight through 17 against a background of 60. Identify the signed differences along one affected row.
:::solution
Columns four to seven change from 200 to 60, giving −140. Columns 14 to 17 change from 60 to 200, giving 140. The overlap from eight to 13 remains at 200. Everywhere else remains at 60. Both unchanged regions have zero difference despite their different intensities.
:::
:::

:::theorem Area of a translated rectangle's change mask
A width $w$, height $h$ rectangle moving horizontally by $s\ge0$ whole pixels within the image changes exactly $2h\min(s,w)$ occupancy values.
:::

:::proof
The two rectangles together count $2wh$ pixels if overlap is counted twice. Their overlap has area $h\max(w-s,0)$. Each overlapping pixel must contribute zero to the change mask, so subtract twice the overlap. For shifts below the width this leaves $2hs$. At larger shifts the rectangles are disjoint and every occupied pixel in either frame changes.
:::

:::widget difference
title: Two-frame differencing
shift: 4
light: 10
threshold: 30
caption: The frames contain 32 by 32 pixels and the block is ten pixels wide and fourteen high. Set brightness change to zero and threshold to 30. Increase motion from zero to 14 pixels. Locate the plateau in the true count. Return motion to four and raise the brightness change above the threshold. Compare false alarms with misses.
:::

:::example The initial count
At shift four, brightness change ten and threshold 30, how many locations should be detected?
:::solution
The changed area is $2(14)(4)=112$ pixels. The old and new strips have differences −130 and 150. Both exceed the threshold in magnitude. Unchanged locations have difference ten, so all 112 changes are found with no other detections.
:::
:::

## Separate global lighting from occupancy

:::example Every location marked
Keep shift four and threshold 30 but add 40 to the second frame. Count the false alarms.
:::solution
The two changed strips have magnitudes 100 and 180. Every other pixel has magnitude 40, also above 30. All 1024 locations are marked. The 112 true changes are included, leaving $1024-112=912$ false alarms.
:::
:::

:::example Missing only the departing edge
With the same 40-unit increase, set the threshold to 100. Why is the change mask now one-sided?
:::solution
The departing strip has absolute difference exactly 100. Strict comparison excludes it. The arriving strip remains at 180 and all unchanged pixels fall below threshold. There are 56 detections and 56 misses, with no false alarms. A sign-dependent bias appears even though the rule takes absolute values.
:::
:::

In this particular scene the median of the signed differences estimates the global lighting offset exactly. At most 280 of 1024 pixels change occupancy, leaving a majority that share the same offset. Subtract that median before applying a threshold and both strips recover their original magnitudes. A moving shadow crossing only half the board or a camera gain that scales bright areas differently breaks this simple correction. Plot the signed difference histogram to see whether one narrow common peak really exists.

:::warning A difference mask cannot supply a velocity
A displacement of ten pixels and one of fourteen give equal change counts in the lab. The mask discards which departing point corresponds to which arrival. Camera shake can change many stationary edges at once. Register the background when appropriate, check the exposure model and define whether the desired output is a changed location, an occupied area or a motion vector.
:::

:::history Early work on interframe differences
The [1979 IJCAI paper on change detection](https://www.ijcai.org/Proceedings/79-1/Papers/004.pdf) examined the problem of extracting a moving object's image from changes between frames. The missing interior of a uniform block illustrates one difficulty.
:::

:::quiz
Why does the middle of the moving block disappear in the zero-offset change mask?
- [ ] The middle is darker
- [ ] The camera has no central samples
- [x] The same positions have identical intensities in both frames
:::solution
A uniform overlap changes which material point occupies a location while keeping the image value fixed.
:::
:::

## Where this leads

Connect a temporal change to spatial gradients in [[motion/flow]].

:::summary
- Difference fixed coordinates in a signed representation.
- The changed area counts arrivals and departures.
- Judge the mask against a stated target and lighting model.
:::

## Exercises

:::exercise {level=1 check="28"}
For the lab block and shift one, find the changed area.
:::solution
Two strips of fourteen give 28 pixels.
:::
:::

:::exercise {level=1 check="280"}
Find the true count for shift 13.
:::solution
The rectangles are disjoint, giving $2(10)(14)=280$.
:::
:::

:::exercise {level=1 check="-110"}
A departing pixel starts at 200 and ends at $60+30$. Find the signed difference.
:::solution
Subtract $90-200=-110$.
:::
:::

:::exercise {level=2}
At zero motion and lighting change 25 with threshold 25, how many pixels are marked?
:::solution
None. Every difference equals the threshold, so none strictly exceeds it.
:::
:::

:::exercise {level=2}
At motion four and lighting change −40, which strip has the larger magnitude?
:::solution
The departing strip has difference −180 and the arriving strip 100. The departing magnitude is larger.
:::
:::

:::exercise {level=2}
Why can the signed sum be zero even for large motion?
:::solution
With unchanged lighting and no cropping, both frames have the same total intensity. Equal area departures and arrivals cancel.
:::
:::

:::exercise {level=3}
For a fixed shift of four, find all thresholds that detect both strips and no background when the lighting offset is 40.
:::hint
Use the smallest true change and largest nuisance change.
:::
:::solution
Background magnitude 40 requires $T\ge40$. The smaller strip magnitude is 100 and the comparison is strict, so $T<100$. The interval is $[40,100)$.
:::
:::

:::exercise {level=3}
A width-ten, height-fourteen block moves three right and two down. Find the changed area if neither frame clips it.
:::hint
Compute the overlap in each dimension.
:::
:::solution
The common rectangle has width seven and height twelve, area 84. Remove twice this from the two full areas to obtain $280-168=112$ changed pixels.
:::
:::
