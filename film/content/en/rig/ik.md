A lamp arm must press the centre of a socket. The socket already has a known position in the layout. The animator could adjust shoulder and elbow angles repeatedly, chasing the tip around the screen. There is another way to pose the same arm. Put a target at the socket and solve for joint settings that place the tip there.

We keep the two lengths 55 and 35 from [[rig/fk]], with the shoulder at the origin, positive horizontal to the right and positive vertical upwards. This mathematical solver allows unrestricted turns. The angle sliders in the previous exercise cover a smaller range of poses, so some solutions here cannot be entered directly there.

## Find the possible tip positions {#section-1}

::: definition Inverse kinematics {#ik-1}
**Inverse kinematics**, abbreviated IK, uses a desired result such as a tip position to infer the joint values that could produce it. The chosen target might have multiple solutions, a single limiting configuration or no exact solution. A solver still needs a policy for what to display in each case.
:::

::: definition Reachable workspace {#ik-2}
The **workspace** here is the set of positions the tip can reach without changing link lengths. Fully extended the arm spans $55+35=90$ units. Folded straight back it spans $55-35=20$. With unrestricted planar turns all distances in between are possible, so the workspace is a ring-shaped region including both boundary circles.
:::

::: definition Solution branch {#ik-3}
An interior point usually permits two bends of opposite sign. A **branch** follows one of these choices as the target moves. The lab uses setting zero for a positive relative elbow angle and one for a negative angle. The ghost arm shows the other choice.
:::

::: theorem Find the elbow angle first {#ik-4}
For target $(x,y)$ let $R=\sqrt{x^2+y^2}$ and restrict it to the interval from 20 to 90 to obtain $r$. The elbow angle $b$ satisfies $\cos b=(r^2-55^2-35^2)/(2\cdot55\cdot35)$.
:::

::: proof
Measure the arm in the first link's local coordinates. The tip is at $(55+35\cos b,35\sin b)$. Square both components and add. The squared sine and cosine sum to one, yielding $r^2=55^2+35^2+2\cdot55\cdot35\cos b$. Solve for cosine and choose either sign of the inverse cosine angle.
:::

::: example A right-angle answer {#ex-ik-1}
Set the target to $(55,35)$ and the branch to zero. Find a simple pose.
::: solution
The squared distance is exactly $55^2+35^2$. The cosine vanishes, giving $b=90^\circ$. With the shoulder at zero the first link points right and the second points up. The target is reached exactly.
:::
:::

::: widget ik
x: 55
y: 55
bend: 0
caption: Compare both bends at $(55,55)$. The tip and target should coincide on each branch. Move to $(100,0)$, then $(0,0)$. Predict a miss of ten units at the first point and twenty at the second. Watch how the two arms approach one another near each limiting circle.
:::

## Choose a bend the audience can read {#section-2}

To aim the local arm at the target, subtract the local tip direction from the target direction. In two-argument notation this gives $a=\operatorname{atan2}(y,x)-\operatorname{atan2}(35\sin b,55+35\cos b)$. Use the same angle units throughout. At the origin the lab adopts direction zero by convention.

A target path that passes through the inner circle presents a special staging problem. On a straight horizontal approach to the origin, the closest visible pose can change sides abruptly as the target crosses zero. Trace both possible elbow positions before deciding how to handle that interval. The character might release the contact briefly, move the base, or follow a curved target path around the unreachable region. Each choice tells a different story about the mechanism.

::: example Two elbows, one tip {#ex-ik-2}
Compare the two poses for $(55,55)$.
::: solution
The positive bend gives a shoulder near 21.56° and elbow 62.13°. The negative bend gives about 68.44° and −62.13°. Both tips arrive exactly. Their elbows occupy different positions and could conceal different parts of the lamp.
:::
:::

::: example Beyond full extension {#ex-ik-3}
What does the solver return at $(100,0)$?
::: solution
The distance is limited to 90. Both links point right, the tip stops ten units short and both branches meet. An animator must decide whether the cart should move closer or the hand should visibly miss.
:::
:::

::: quiz
Why can the arm fail at a very close target?

- [x] The unequal lengths cannot cancel fully.
- [ ] The arm must stay horizontal.
- [ ] The target is drawn too small.
::: solution
The folded chain retains twenty units of separation between base and tip.
:::
:::

::: example No preferred direction {#ex-ik-4}
Why is $(20,0)$ shown when the target is the shoulder itself?
::: solution
Every point on the inner circle is equally close to the origin. The chosen zero direction selects one representative. A production control could retain the previous direction to avoid a sudden flip.
:::
:::

::: application Check a reach across several poses
Sketch the target path from $(55,35)$ through $(55,55)$ to $(90,0)$. On each branch mark the three elbow positions. Place a small obstruction where only one branch passes. Decide which poses remain readable and whether the intermediate motion needs another control to guide the elbow.
:::

::: warning A reachable target can still fail
This ideal arm has no joint stops, collision checks or demand on the final facing direction. A reachable tip can intersect the cart or aim the socket at an unusable angle. Test the silhouette and contact orientation separately.
:::

::: history Legs and targets in 1985
[Girard and Maciejewski's 1985 work on legged figures](https://graphics.stanford.edu/courses/cs448-01-spring/papers/girard.pdf) treats the coordination of many joints in locomotion. Maintaining a planted contact is a useful reason to specify a target directly.
:::

::: summary
- Compare the radius with both limits.
- Recover bend before shoulder angle.
- Inspect both branches.
- Plan for targets outside the workspace.
:::

## Exercises {#exercises}

::: exercise Maximum reach {#try-ik-1 level=1 check="90"}
How many units can the fully extended arm span?
::: solution
Add 55 and 35 to obtain 90.
:::
:::

::: exercise Minimum reach {#try-ik-2 level=1 check="20"}
How close can the tip come to the shoulder in units?
::: solution
Subtract 35 from 55 to get 20.
:::
:::

::: exercise Change branch {#try-ik-3 level=1}
Which angle changes sign when switching branches at an interior target?
::: solution
The relative elbow angle changes sign. The shoulder adjusts to compensate.
:::
:::

::: exercise Too close {#try-ik-4 level=2 check="10"}
What is the miss in units for $(10,0)$?
::: solution
The tip stops at radius 20, leaving ten units.
:::
:::

::: exercise Straight up {#try-ik-5 level=2 check="90"}
For $(0,90)$, what shoulder angle in degrees reaches the target?
::: solution
The straight arm points vertically up, giving 90°.
:::
:::

::: exercise A corner target {#try-ik-6 level=2}
Is $(60,60)$ reachable?
::: solution
Its radius is about 84.85 units, inside the allowed range.
:::
:::

::: exercise Outer boundary {#try-ik-7 level=3}
Why do both branches agree at radius 90?
::: hint
Use the elbow formula.
:::
::: solution
The cosine expression becomes one. Both signed choices reduce to zero bend, so the links align with the target direction.
:::
:::

::: exercise Nearest point {#try-ik-8 level=3}
Why keep the target direction when shortening a nonzero unreachable radius?
::: hint
Compare distances from a point to a circle.
:::
::: solution
At fixed allowed radius the squared miss is $R^2+r^2-2Rr\cos\phi$, where $\phi$ is the angle from the target. It is smallest at zero angular difference.
:::
:::
