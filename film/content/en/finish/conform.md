The director approves a cut assembled from small preview files. At full resolution, one frame before the light core leaves the cart, a bright edge appears on the wrong side. The edit still lasts exactly 576 frames. Before anyone redraws the light, can you prove that finishing is using the same source images as the approved cut?

Practise with one independent master containing 192 frames at 24 fps. The master starts at source index zero. A small proxy represents the same images in the same order at the same rate. Place the proxy selection anywhere in your sequence, then reconstruct exactly what the finishing artist needs from the master.

## Freeze the editorial reference

:::definition Conform {#def-conform}
A **conform** rebuilds the editorial decisions against the intended finishing sources. Save a dated reference render, the sequence version, source identifiers, frame rates, source and sequence ranges, retime settings and any temporary effects. A burn-in showing source and sequence frame numbers can make a disagreement easy to locate.
:::

:::definition Visible range and handles {#def-handles}
The **visible range** contains the frames used in the locked picture. **Handles** are extra frames requested on either side for such work as transitions, tracking or a later trim. Record missing visible frames separately from missing handles. The first blocks an exact rebuild. The second may affect an effect or future revision even when the locked frame count survives.
:::

:::example One address, two rulers
Source frame 36 appears at sequence frame 120. The editor uses 48 frames at normal speed. Which source frame appears at sequence frame 167?
:::solution
The sequence offset is $167-120=47$. Add 47 to 36 for source 83. The exclusive source out is 84 and the exclusive sequence out is 168. Neither out belongs to this selection.
:::
:::

## Intersect the request with the master

:::theorem Available frame count {#the-availability}
For a requested interval $[i,j)$ in a master $[0,192)$, the available length is $A(i,j)=\max(0,\min(j,192)-\max(i,0))$. A visible start $a$, count $n$ and equal handles $h$ request $[a-h,a+n+h)$.
:::

:::proof
The common interval cannot begin before either start or end after either end. Take the later start and the earlier excluded end. Their difference counts available frames if positive. Disjoint intervals have zero overlap. Apply the same rule to left handle, visible range and right handle separately to identify exactly what is missing.
:::

:::widget conform
title: Conform the locked cut
start: 36
count: 48
handle: 8
caption: Start with Source in 36, Used frames 48 and Each handle 8. Predict 64 requested and 64 available. Move Source in to 4 and identify which colour extends outside the master. Then try 120, 84 and 8. Read the separate losses for picture and handles before deciding which version can be rebuilt.
:::

:::example A short head
Request source $[4,52)$ with eight handles each side. A supervisor reads “four missing” and fears the edit has lost four visible frames. What does the count mean?
:::solution
The request is $[-4,60)$. The master supplies $[0,60)$, sixty of the requested 64 frames. All visible frames exist. Only the head is four short. Ask whether the intended transition can work with four head frames.
:::
:::

:::example Missing picture at the tail
Source in is 120, count 84 and handles eight. How should a missing-media report divide the shortage?
:::solution
Visible range $[120,204)$ exceeds 192 by twelve frames. The entire right handle $[204,212)$ is absent too. The left handle exists. Of 100 requested frames only 80 are available. Report twelve visible and eight handle frames missing. Removing handles cannot repair the visible loss.
:::
:::

## Test identity as well as length

:::example The count passes but the gesture changes
A replacement master has 192 frames and every requested range fits. The latch opens one frame sooner than in the reference. What evidence would distinguish the wrong take from an off-by-one edit?
:::solution
Compare the source identifier, slate or render revision and several distinctive frames across the take. If shifting the source mapping by one aligns every landmark, inspect the proxy start and out convention. If the gestures differ in spacing or shape, investigate take identity and animation revision.
:::
:::

:::intuition Build a conform sheet
For three cuts, record the last outgoing and first incoming sequence and source indices. List handle requests, speed changes, scaling and colour treatments. Rebuild against the full-resolution images. Compare a side-by-side view at matching display size, then step around the boundaries at full resolution. Check a middle action in every retimed segment. Keep a short exception list with the affected frames, the likely cause, the approved remedy and the reviewer who verified the new render.
:::

:::quiz
Which source index is the last available frame of this master?
- [ ] 192
- [ ] 193
- [x] 191
:::solution
The master includes zero and excludes 192.
:::
:::

:::warning Conform can require a mapping per frame
A speed ramp, reverse segment, blend or generated intermediate can require different source images than a single contiguous range suggests. Nested edits and transitions also need explicit treatment. Compare against the locked render and document the intended method alongside each affected range.
:::

:::history The proxy workflow
The [Media Composer editing guide](https://resources.avid.com/SupportFiles/attach/Media_Composer/Media_Composer_v2025.x_Editing_Guide.pdf#page=1089) describes editing lower-resolution representations and reconnecting to equivalent higher-resolution material. [OpenTimelineIO’s timeline guide](https://opentimelineio.readthedocs.io/en/v0.15/tutorials/otio-timeline-structure.html) illustrates how source selections sit within a track.
:::

## Where this leads

Size the verified output and a compressed review copy in [[finish/codec]].

:::summary
- Keep a versioned reference and source identifiers.
- An exclusive out follows the last visible frame.
- Report picture and handle shortages separately.
- Verify gestures and revisions even when frame counts agree.
:::

## Exercises

:::exercise Exclusive out {level=1 check="84"}
Source in 36, count 48. Find the excluded end.
:::solution
Add 48 to 36 for 84.
:::
:::

:::exercise Last included {level=1 check="83"}
What is the last included index for $[36,84)$?
:::solution
Subtract one from 84 for 83.
:::
:::

:::exercise Twelve on each side {level=1 check="72"}
How many frames are requested for 48 visible and twelve handles on each side?
:::solution
Add 24 to 48 for 72.
:::
:::

:::exercise Left shortage {level=2 check="5"}
Source starts at 3 and uses 24 frames. With eight handles per side, how many handles are missing?
:::solution
Only three head frames exist. Five are missing.
:::
:::

:::exercise Right shortage {level=2 check="8"}
Start 120, count 72, handles eight. How many handles are missing?
:::solution
Visible out equals 192, leaving no right handle. All eight are missing.
:::
:::

:::exercise Visible loss {level=2 check="24"}
Start 120 and count 96. How many visible frames are missing?
:::solution
The end is 216. Subtract 192 for 24.
:::
:::

:::exercise Largest symmetric handles {level=3}
For source $[12,100)$ find the largest equal handle length on both sides.
:::hint
Compare each edge with its master boundary.
:::
:::solution
The head allows twelve and the tail 92. The smaller limit is twelve per side.
:::
:::

:::exercise A shortened proxy {level=3}
Proxy zero corresponds to master seven. Map proxy $[10,40)$ and name one check.
:::hint
Preserve the selected duration.
:::
:::solution
Add seven to both boundaries for master $[17,47)$. Compare proxy 39 with master 46 and verify a middle event as well.
:::
:::
