Two lights nearly touch at the centre of a frame. One belongs to the moving cart, the other to a tall lamp in the foreground. Viewers report seeing a single machine getting taller. The artist had planned a moment when one object passes behind the other. What evidence would distinguish a passing overlap from a change in shape?

This practice shot uses a lit foreground prop on the pier. It is separate from the story's unlit beacon. Sketch the cart clearly separated on one side, partly hidden and clearly separated on the other. Include the wheels and a continuous line of boards under the two shapes. That line helps locate the ground through the interruption.

## Mark the silhouettes in screen space {#section-1}

::: definition Blocking {#blocking-1}
**Blocking** specifies where performers or animated subjects stand, move, turn and stop in relation to one another and to the camera. A floor plan describes where the actors are. A second drawing through the lens shows which parts the audience can see. Check both whenever the camera changes.
:::

::: definition Occlusion {#blocking-2}
**Occlusion** occurs when a nearer surface hides a farther one along a viewing direction. In a flat drawing, an uninterrupted contour cutting across another can suggest that ordering. A contact at a single edge may leave the order ambiguous, particularly when colours and values are similar.
:::

Measure one horizontal dimension first. Let the cart box occupy $[a,b]$ and the lamp occupy $[u,v]$, measured from zero to 100 across the frame. The light stand is fixed at 18 percentage points wide. Cart width is adjustable. The bars beneath the picture represent the full spans, even at heights where a real contour would curve inwards.

::: theorem Common width inside a frame {#blocking-3}
The common width is $L=\max(0,\min(100,b,v)-\max(0,a,u))$. Divide by $b-a$ to obtain the fraction of the cart width potentially hidden.
:::

::: proof
A shared point lies to the right of both left edges and inside the frame. The latest possible start is the largest of those lower bounds. The shared region ends at the earliest right edge. If the end precedes the start, the objects have a gap and common width is zero.
:::

::: example A sliver of background {#ex-blocking-1}
Cart centre is 35, width 24 and lamp centre 58. How much space separates the boxes?
::: solution
The cart spans 23 to 47 and the lamp 49 to 67. Their gap is two percentage points of frame width. The calculation reports no overlap, yet the sliver can still disappear in a small thumbnail.
:::
:::

::: widget blocking
left: 35
right: 58
width: 24
caption: Save the starting composition. Move the lamp centre from 58 to 45 and predict 11 points of shared width. Align both centres at 35. Reduce the cart width to 10 and watch when the entire blue bar falls within the orange one. Inspect the actual shapes above each time.
:::

## Plan the reveal {#section-2}

::: example Half a cart? {#ex-blocking-2}
The lamp centre moves to 45. Is the cart half hidden?
::: solution
The lamp begins at 36. The shared span from 36 to 47 measures 11. Of the cart's 24 points, that is about 45.8%. The share of the frame is only 11%. A wheel and the lamp housing may be affected quite differently.
:::
:::

::: example Disappear behind the lamp {#ex-blocking-3}
Both centres coincide. Will a cart of width 24 vanish completely in the horizontal model?
::: solution
The narrow lamp hides at most 18 points. Six remain, three on each side. The visible fraction is 25%. Reduce cart width to 10 and the lamp contains its full span.
:::
:::

::: quiz
Which change can reverse which object is visible without altering the overlap width?

- [x] Swap the depth order while preserving projected sizes.
- [ ] Move both subjects left together.
- [ ] Make the frame taller.
::: solution
The common horizontal interval is symmetric. Depth determines which surface hides the other.
:::
:::

::: example Schedule the overlap {#ex-blocking-4}
The lamp centre stays at 58. A cart of width 24 moves right at 14 frame-width points per second. For how long do their horizontal spans overlap?
::: solution
First contact occurs at cart centre 37, when its leading edge touches 49. Last contact is at centre 79, when its trailing edge reaches 67. The difference of 42 points takes three seconds.
:::
:::

::: warning A span ignores height
A high lamp can pass above a low cart while sharing every horizontal coordinate. Check the vertical relation, foreground transparency and colour contrast before calling a silhouette unreadable. A glow can remain visible around an opaque object.
:::

::: application Reveal a missing light
Make three paper silhouettes and a plain background. Move an illuminated cart drawing behind the upright lamp. As it passes, substitute a cart drawing with an empty socket. Decide how wide the foreground shape needs to be for the substitution to remain hidden. Film the cards or flip the drawings, then ask where the light seemed to go.
:::

::: history The stage inside a frame
Columbia University's [entry on mise-en-scène](https://filmglossary.ccnmtl.columbia.edu/term/mise-en-scene/) traces the term to theatre. A camera adds a very particular viewing position to a staged arrangement. One row of props can hide different actions from different seats.
:::

::: summary
- Draw the plan and the camera view.
- Locate the first and last common points.
- Divide by the subject being hidden.
- Check height and depth order too.
:::

## Exercises {#exercises}

::: exercise Half a lamp {#try-blocking-1 level=1 check="9"}
What is half of an 18-point span?
::: solution
Half the width is nine points.
:::
:::

::: exercise Leading edge {#try-blocking-2 level=1 check="47"}
A cart centred at 35 spans 24. Where is its right edge?
::: solution
Add 12 to 35 to get 47.
:::
:::

::: exercise Touching {#try-blocking-3 level=1}
What is the common width at the first instant of edge contact?
::: solution
The two limits agree at one point. Common width is zero.
:::
:::

::: exercise Centre alignment {#try-blocking-4 level=2 check="75"}
At equal centres, what per cent of a 24-point cart can the lamp hide horizontally?
::: solution
Divide 18 by 24 to obtain 75%.
:::
:::

::: exercise Required separation {#try-blocking-5 level=2 check="21"}
For widths 24 and 18, what centre separation in frame points gives first contact?
::: solution
Add the half-widths, 12 and 9, to obtain 21.
:::
:::

::: exercise An exposed wheel {#try-blocking-6 level=2}
How can a remaining strip help the audience recognise a crossing?
::: solution
A visible wheel continuing to turn can carry the movement while the housing is hidden.
:::
:::

::: exercise Hide a smaller cart {#try-blocking-7 level=3}
The cart is ten points wide and the lamp is centred at 50. Find all cart centres for full horizontal concealment.
::: hint
Keep both edges inside the lamp.
:::
::: solution
The lamp spans 41 to 59. Inset each edge by five points, allowing centres 46 through 54.
:::
:::

::: exercise A moving obstruction {#try-blocking-8 level=3}
A lamp appears to travel right at six points per second while a cart of width 24 moves right at twenty. What is the overlap duration, assuming a complete crossing?
::: hint
Work relative to the lamp.
:::
::: solution
The gap closes at fourteen points per second. Traversing the sum of widths, 42 points, takes three seconds.
:::
:::
