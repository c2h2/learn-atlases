The rim of a plate is bright near a lamp and faint where it passes into shadow. A single high threshold leaves a broken curve. A low threshold recovers the faint rim along with every small scratch in the background. Canny-style edge linking uses the local geometry of a response and its connection to stronger evidence to make a more selective decision.

## Turn a ridge into a trace

Start with a smoothed grey image. Estimate the two gradient components, then compute their magnitude $M$ and normal direction as in [[features/gradient]]. At a blurred step the magnitude can stay large over several pixels across the edge. Counting all of these as edge positions produces a wide stripe. The first task is to choose the best location across each such stripe.

:::definition Directional non-maximum suppression
For each candidate with positive magnitude, compare the response with two nearby samples along its gradient normal. **Non-maximum suppression** retains a local peak and suppresses lower neighbours. At a general angle one may interpolate values between pixels or select a nearby discrete direction. A tie convention determines what happens on equal plateaux.
:::

:::example One peak or two?
A horizontal profile of magnitudes is $(8,37,58,58,22,5)$. Apply the lab rule, which requires a value at least as large as the left neighbour and strictly larger than the right.
:::solution
The first 58 fails the strict comparison with its right neighbour. The second passes both tests. The two equal maxima have become one position at column 3 when counting from zero. A strict comparison on both sides would remove both.
:::
:::

:::definition Hysteresis thresholds
Choose $0<L<H$. Surviving peaks at least $H$ are strong **seeds**. Peaks at least $L$ are **candidates**, including every seed. Retain a candidate exactly when a chain of candidate pixels connects it to a seed using eight-neighbour steps. The lower threshold controls where a path may go and the upper threshold decides where one may start.
:::

## A decision about whole components

:::theorem Linking by search or by component labels
Flooding through candidates from every seed yields the same set as labelling candidate components and keeping exactly those containing at least one seed.
:::

:::proof
Every flooded pixel has a path of candidate pixels back to a seed, so its component must contain that seed. Conversely, take a candidate in a component containing a seed. A path joining them exists by the component definition. A search starting at the seed reaches the next pixel on that path and by induction eventually reaches its last pixel. Both procedures therefore accept the same candidates.
:::

:::example A chain beyond immediate reach
Five adjacent peaks along a contour have strengths $(93,55,40,38,42)$. With $L=30,H=80$, how many survive?
:::solution
Only 93 qualifies as a seed. Every peak is a candidate and they form one component. All five survive. A single immediate-neighbour test would incorrectly reject the last three because they have no strong neighbour of their own.
:::
:::

:::example One low response
Replace 40 in that chain by 29. Assume there is no alternative path. What remains?
:::solution
The new value is below the candidate threshold. The connected prefix $(93,55)$ survives. The suffix $(38,42)$ remains above the lower threshold but contains no seed and is removed in full.
:::
:::

:::widget canny
title: Thinning and hysteresis
low: 30
high: 85
gap: 0
caption: The lab starts with synthetic magnitude ridges, assuming horizontal normals throughout. Inspect strength, thinned peaks and final links. Orange marks seeds and blue marks retained weak peaks. Save the default results, introduce a one-row gap and follow the lower part of the left ridge. Then set the high threshold to 120.
:::

The main ridge spans all 36 rows when the gap is zero. Its upper ten rows supply strong candidates at the initial settings. A separate weak ridge at column 24 occupies 25 rows. It contributes to the count of 61 candidates but has no seed, so only 36 pixels are kept. The demonstration isolates suppression and linking. It does not compute a full gradient field from the preview image.

:::example A missing seed
At the default gap and low threshold, the highest peak is below 120. Explain why raising only the high threshold to 120 can remove every retained pixel.
:::solution
The candidate graph stays unchanged. Its seed set becomes empty. No candidate can have a path to a seed that does not exist, so the entire output becomes blank. A high candidate count is therefore compatible with zero final detections.
:::
:::

:::warning A weak bridge can connect the wrong structures
Hysteresis checks connectivity after thresholding. A chain of noise peaks can connect a scratch to a genuine rim. Diagonal links can also cross at corners. For measurements requiring one closed contour, inspect gaps, branches and orientation consistency separately. Increasing the blur scale may remove noise and also join nearby transitions.
:::

:::history Detection and localisation (1986)
Canny formulated criteria for finding edges, localising them accurately and avoiding multiple responses to the same edge. The separation of detection, localisation and single response helps explain why a large magnitude alone is an incomplete edge test.
:::

:::quiz
Two equal weak peaks lie in different components. One component contains a strong seed. Which weak peak survives?
- [ ] Both always survive
- [ ] Neither can survive
- [x] The one connected to the seed
:::solution
Hysteresis uses the path to a seed as well as the local response.
:::
:::

## Where this leads

Turn a set of thin edge pixels into votes for geometric lines in [[features/hough]].

:::summary
- Compare across an edge to thin it.
- Link candidates along paths from strong seeds.
- A single missing point can change a whole trace.
:::

## Exercises

:::exercise {level=1 check="3"}
Count candidates in $(15,30,60,90)$ with $L=30$.
:::solution
The three values 30, 60 and 90 qualify.
:::
:::

:::exercise {level=1 check="1"}
Count seeds among those four peaks with $H=85$.
:::solution
Only 90 reaches the upper threshold, giving one seed.
:::
:::

:::exercise {level=1 check="36"}
The initial 61 candidates include 25 isolated from every seed. How many remain?
:::solution
Subtract 25 from 61 to get 36.
:::
:::

:::exercise {level=2}
A weak peak touches a strong one diagonally. Does it survive eight-neighbour linking?
:::solution
Yes. A single diagonal step gives a candidate path to the strong seed.
:::
:::

:::exercise {level=2}
Why does comparing along the tangent risk suppressing a real edge?
:::solution
The tangent follows the contour. Comparing there can keep only isolated high spots along the contour and may miss the peak across its thickness.
:::
:::

:::exercise {level=2}
Apply the lab tie rule to the interior of $(1,5,5,5,1)$.
:::solution
Only the rightmost five is strictly larger than its right neighbour while matching or beating its left neighbour.
:::
:::

:::exercise {level=3}
Prove that increasing the low threshold with a fixed high threshold cannot add an edge pixel when the thinned magnitudes are fixed.
:::hint
Compare the two candidate graphs.
:::
:::solution
As long as $L<H$, all seeds stay candidates. Raising $L$ removes candidates and their links. Any path still present existed earlier. Thus the retained set can only shrink or stay equal.
:::
:::

:::exercise {level=3}
Design strengths on a four-pixel chain where removing one seed has no effect, yet removing both seeds eliminates the chain. Keep candidates fixed.
:::hint
Put strong responses at both ends.
:::
:::solution
Choose $L=30,H=80$ and $(90,40,40,90)$. Reduce either end to 50. The opposite end still seeds the full chain. With both reduced to 50 the four candidates remain but none is strong.
:::
:::
