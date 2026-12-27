A cropped image of a diamond shows three parallel bands. An examiner proposes growth in successive laboratory-deposited layers. A wider image reveals the bands turning together around a corner. The first observation was accurate within its small field. The proposed growth geometry needs reconsideration.

This chapter compares patterns that can be associated with diamond growth histories. We begin after the material has been identified as diamond. Natural growth and laboratory growth are now alternatives within the same mineral. The thermal comparison of [[reports/simulants]] cannot decide between them.

## Growth leaves spatial information

:::definition Growth zone
A **growth zone** is a region acquired during a particular part of crystal growth. Trace impurities or defects incorporated at successive stages can produce differences in colour, fluorescence or other spectral properties. Nested zones may follow earlier shapes of a growing crystal.
:::

:::definition Growth sector
A **sector** consists of material added to a particular growth face or family of faces. Different faces can incorporate impurities differently even at the same time. A boundary between adjacent sectors may therefore record a change of growth direction without recording a pause.
:::

Many natural diamonds show features related to octahedral growth. High-pressure, high-temperature growth in a laboratory, often abbreviated HPHT, can generate sectors associated with both cubic and octahedral faces. Chemical vapour deposition, or CVD, adds diamond to a substrate and can preserve changes between successive layers. These associations motivate three synthetic maps. They are deliberately simplified geometries with arbitrary colours.

Card 1 contains nested diamond-shaped fronts. Card 2 contains four sectors meeting at the centre. Card 3 contains equally spaced straight layers viewed across their thickness. A horizontal line samples each map, with a shorter centred segment marking the available window. All coordinates are arbitrary image units.

:::theorem A crossing is visible only inside the window
For window width $W$ centred at horizontal coordinate zero, a boundary crossing at $x$ counts if $\lvert x\rvert<W/2$. Endpoints are excluded. At a nonzero traverse height $y$, the two diagonal sector boundaries meet the traverse at $x=y$ and $x=-y$.
:::

:::proof
The two diagonal boundaries have equations $y=x$ and $y=-x$. Fixing height gives their horizontal coordinates directly. Both have distance $\lvert y\rvert$ from the centre. A window wider than twice that distance captures both. A narrower one misses both. At zero height the two crossings share a single location.
:::

:::example A central patch with no boundaries
For card 2 set height 20 and width 40. What does the recorder see?
:::solution
Two sector boundaries meet the traverse at −20 and +20 relative to the centre. Both locations sit exactly on endpoints. The interior count is zero although the full traverse crosses two boundaries. Widening to 60 reveals both.
:::
:::

:::widget growth
title: Mapping growth sectors and layers
pattern: 2
height: 20
window: 60
caption: Compare all cards at height 20 and width 60. The upper tick strip on the right represents the full traverse from −60 to +60. The lower strip expands only the window. Vary height first at fixed width, then width at fixed height. Compare the count as well as the pattern of spacings.
:::

## Orientation versus time

:::example Count the planar layers
For card 3, what is the count in the full traverse and in a width of 60?
:::solution
Boundaries lie at ±10, ±30 and ±50. All six are inside the full width. Only the pair at ±10 lies strictly inside the shorter window. Moving the traverse vertically keeps these positions unchanged.
:::
:::

:::example A changing family of fronts
At height 20 on card 1, find the four crossings in the central window of width 60.
:::solution
A nested boundary at radius parameter $r$ satisfies $\lvert x\rvert+\lvert y\rvert=r$ for successive multiples of 15. The fronts at 30 and 45 give distances 10 and 25 from centre. Those at 60 and 75 give 40 and 55, outside the small window.
:::
:::

:::quiz
Why could two adjacent sectors have contrasting fluorescence even if they grew simultaneously?
- [ ] They must belong to different species
- [ ] A sector always represents a long interruption
- [x] Different faces can incorporate defects differently
:::solution
The place of growth on a crystal surface matters as well as time.
:::
:::

:::example The same count on two cards
At height zero and width 60, compare cards 1 and 3. Can the window count distinguish them?
:::solution
Both give two crossings. Card 1 crosses at ±15 and card 3 at ±10. The locations differ even before another traverse is taken. A second height tests whether their positions move or remain fixed.
:::
:::

:::warning A model map is a hypothesis
Actual growth images depend on orientation, polishing, defects, later treatments and the instrument response. A colour in the graphic has no direct diagnostic meaning. Some laboratory-grown diamonds undergo later treatment. Record growth method and later changes as separate conclusions when evidence permits.
:::

:::history A wider record of growth
The [GIA comparison of HPHT and CVD growth](https://www.gia.edu/hpht-and-cvd-diamond-growth-processes) illustrates realistic crystal shapes and growth images. Compare the names and orientations of the faces with the three schematic cards.
:::

:::summary
- Distinguish a sector from a growth interval.
- Keep the full image behind each crop.
- Compare several traverses.
- Use geometry alongside independent evidence.
:::

## Exercises

:::exercise Half a field {level=1 check="50"}
What percentage of the full width is a window 60 units wide?
:::solution
The full traverse is 120 units. Sixty is half, or 50%.
:::
:::

:::exercise Layered card {level=1 check="6"}
At full width on card 3 how many crossings occur?
:::solution
Three on either side give six.
:::
:::

:::exercise Material identity {level=1}
Is a CVD-grown diamond a different mineral species from diamond?
:::solution
The material is diamond. CVD describes its laboratory growth method.
:::
:::

:::exercise Two slopes {level=2 check="2"}
At height 25 and window width 60 on card 2, how many crossings are inside?
:::solution
Both −25 and +25 lie inside ±30, so the count is two.
:::
:::

:::exercise The same junction {level=2}
Why does the centre of card 2 give a single crossing at height zero?
:::solution
The diagonals meet at the origin. Two geometric boundaries share one observed position.
:::
:::

:::exercise A tangency {level=2}
A traverse touches the top corner of one nested front without entering it. How should it count here?
:::solution
The model excludes isolated touches because the traverse stays outside on both sides. Record this convention explicitly.
:::
:::

:::exercise Reconstruct a window {level=3}
With height 35 on card 2, find the smallest available window width revealing both crossings.
:::hint
Remember the endpoints are excluded.
:::
:::solution
The required width exceeds 70. Settings are separated by ten, making 80 the first successful width.
:::
:::

:::exercise A restricted inference {level=3}
A small image shows only parallel bands. Suggest a follow-up comparison and write a provisional conclusion.
:::hint
Imagine cropping just one side of card 1.
:::
:::solution
Compare wider fields across possible corners and examine independent spectroscopic records. The bands are compatible with layered growth, but the crop cannot distinguish it from a straight portion of nested zoning.
:::
:::
