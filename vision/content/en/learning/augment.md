A training image contains a bright block near its left edge. Reflecting the image gives a second example of the same kind of block. If the task asks where the block lies, reflecting the image while leaving the box annotation unchanged teaches a false location. Cropping raises a harder question. A box may fit the visible fragment perfectly even though most of the object has disappeared. We need two different checks to tell those cases apart.

## Decide how labels transform

:::definition Invariance and equivariance
For a transformation $g$ of an image $I$, a desired label function $f$ is **invariant** when $f(gI)=f(I)$. It is **equivariant** with an output transformation $h_g$ when $f(gI)=h_g(f(I))$. A block's colour class might stay invariant under reflection, while its bounding region must move. A left-pointing arrow may change both location and semantic class.
:::

:::definition Half-open box coordinates
A horizontal interval $[a,b)$ denotes columns $a$ through $b-1$ for integer edges, with width $b-a$. Vertical coordinates follow the same rule. A box in a width-$W$ image may end at coordinate $W$ even though the final pixel index is $W-1$. Distinguish the continuous cell boundaries used by boxes from the integer indices used to address an image.
:::

:::theorem Reflect, translate and clip
A horizontal reflection through a width-$W$ image changes $[a,b)$ to $[W-b,W-a)$. A subsequent width-$C$ crop beginning at $l$ subtracts $l$ from both edges and clamps them individually to $[0,C]$.
:::

:::proof
Column $i$ maps to $W-1-i$. The smallest reflected index comes from the last included column $b-1$, giving $W-b$. The greatest comes from $a$, giving $W-1-a$, so the exclusive endpoint is $W-a$. Subtracting the crop origin changes to local coordinates. Clamping removes everything beyond either edge, leaving zero width when the original and crop intervals do not overlap.
:::

:::example Reflect an eight-column object
The lab source is 32 pixels wide. Its bright rectangle occupies columns three through ten and rows five through fourteen. Find the reflected box.
:::solution
The original box is $[3,11)\times[5,15)$. Reflection maps its horizontal interval to $[32-11,32-3)=[21,29)$. The vertical interval stays $[5,15)$. Its width remains eight and area remains 80 pixels.
:::
:::

:::widget augment
title: Transforming image and label
flip: 1
left: 4
sync: 1
caption: The left pane shows the original box in orange and the region that supplies the crop in blue. The right pane shows the transformed image and proposed label. Start with reflection and label transformation enabled. Move the crop start from zero to twelve. Compare the retained fraction and overlap before switching label transformation off and repeating.
:::

## Two measures that answer different questions

**Retention** is the visible object area divided by its original area. **Intersection over union** between a proposed label and the visible target divides their intersection area by their union area. In this example their vertical spans are identical, so lengths of horizontal intervals suffice. When both intervals are empty, the intersection and union both vanish. The lab displays a dash because that ratio has no defined value.

:::example Accurate label, small remnant
Use crop start four, crop width 20 and reflection enabled. What remains and what is the overlap for a synchronised annotation?
:::solution
The reflected interval becomes $[17,25)$ in local coordinates and clips to $[17,20)$. Three of eight columns survive, giving 37.5 percent retention. The synchronised box covers exactly these three columns, so intersection over union is one. That perfect agreement says nothing about how much original context remains.
:::
:::

:::example A stale annotation
Disable label transformation at the same settings. Why can a correctly loaded source label produce zero overlap?
:::solution
The stale box still spans $[3,11)$. The visible target is $[17,20)$. Their intersection is empty and their union has width eleven. The resulting zero overlap detects an error in the transformation pipeline even though the original annotation was accurate.
:::
:::

:::example No object after the crop
Turn reflection off and set crop start to twelve. What should a training pipeline do with the original box?
:::solution
The local interval is $[-9,-1)$ and clamps to zero width. Remove this object from the visible-box list. The crop might be retained as a negative image if the task allows background examples. A classifier expecting one labelled object per image might need a new crop instead.
:::
:::

Sample geometric parameters once for an image and share them with its boxes, segmentation mask and any annotated keypoints. For a hard class mask, nearest-neighbour sampling preserves discrete class identifiers. For a continuous photograph a suitable interpolating filter may be preferable. These sampling rules can differ even when the geometric map is identical. Keep the sampled parameters with a few example outputs so a suspicious training label can be reproduced exactly.

Validate the policy by drawing transformed annotations on examples near the crop boundaries. Count how often an originally positive image becomes empty or retains only a tiny fragment. If the frequency differs across classes, a seemingly neutral random crop can change which classes are effectively represented during training. Split the original images before generating related variants, so a crop of the same source cannot appear on both sides of a validation boundary.

:::warning Some labels describe invisible extent
A visible-region task clips boxes to the crop. A task predicting the complete extent of a partially hidden object may deliberately retain coordinates outside the image. Establish which convention the data set uses before measuring label quality. Reflection can also reverse text, chirality or direction-sensitive symbols, changing the meaning of the scene.
:::

:::history Crops as training examples
The [2012 ImageNet competition presentation](https://cave.cs.toronto.edu/kriz/lsvrc-2012-pres.pdf) describes generating training examples using image patches and reflections. Localisation targets require the extra geometric bookkeeping explored here.
:::

:::quiz
Which quantity can remain one when most of a block is cropped away?
- [x] Overlap of the correct clipped label and visible fragment
- [ ] Original area fraction retained
- [ ] Fraction of the original width retained
:::solution
An accurate label can exactly cover a small visible remnant.
:::
:::

## Where this leads

Move from hand-designed features to learned filters in [[networks/conv-layer]].

:::summary
- Define the intended label transformation for every augmentation.
- Reflect pixel indices and box edges using their own conventions.
- Check retained object area independently of label overlap.
:::

## Exercises

:::exercise {level=1 check="8"}
Find the width of $[3,11)$.
:::solution
Subtract three from eleven to get eight.
:::
:::

:::exercise {level=1 check="28"}
Where does index three move under a width-32 reflection?
:::solution
The new index is $31-3=28$.
:::
:::

:::exercise {level=1 check="37.5"}
Three of eight columns remain. Give the retained percentage.
:::solution
Multiply $3/8$ by 100 to obtain 37.5.
:::
:::

:::exercise {level=2}
With no reflection and crop start five, find the visible label.
:::solution
Subtract five from $[3,11)$ to get $[-2,6)$ and clip to $[0,6)$.
:::
:::

:::exercise {level=2}
Find the overlap with an unchanged label $[3,11)$ in the previous exercise.
:::solution
Intersection width is three and union width eleven. The ratio is $3/11\approx0.273$.
:::
:::

:::exercise {level=2}
Give an example of a label that changes semantically under reflection.
:::solution
An arrow pointing left becomes an arrow pointing right. Its direction label must be exchanged along with the coordinate transform.
:::
:::

:::exercise {level=3}
Find all allowed crop starts that fully retain the reflected object in the lab.
:::hint
Write containment as two inequalities.
:::
:::solution
The crop $[l,l+20)$ must contain $[21,29)$. Thus $l\le21$ and $l+20\ge29$, or $9\le l\le21$. Intersecting with the allowed integer starts zero through twelve gives 9, 10, 11 and 12.
:::
:::

:::exercise {level=3}
Does reflection commute with cropping at a fixed start? Give a counterexample using crop start zero.
:::hint
Use the width at the moment of reflection.
:::
:::solution
Reflecting the full source first moves the object to $[21,29)$, completely outside crop $[0,20)$. Cropping first preserves $[3,11)$ and reflecting the cropped width 20 moves it to $[9,17)$. The two outputs differ.
:::
:::
