Build a folding lamp arm for a practice version of the cart. It has a long blue link attached to a shoulder and a shorter orange link attached to the far end of the first. Rotate the shoulder while leaving the second control untouched. The lamp still moves, and the orange link changes its direction in the image. This is exactly what the hinge between the links should allow.

Put a sheet of tracing paper over the drawing and mark a small coordinate cross on the elbow. Turn the paper with the first link. A mark that remains fixed relative to that cross can travel in a circle relative to the background. Keep both frames of reference visible while working out the joint angles.

## How motion travels down a hierarchy {#section-1}

::: definition Forward kinematics {#fk-1}
In **forward kinematics**, abbreviated FK, the animator supplies joint settings and the hierarchy determines segment positions and orientations. We know both angles and ask where the lamp tip lands. The complementary problem begins with a desired tip position and asks which angles can reach it.
:::

::: definition Local angle {#fk-2}
A joint's **local angle** measures rotation relative to its parent. In this rig the shoulder angle $a$ is measured anticlockwise from the positive horizontal. The elbow angle $b$ is measured anticlockwise from the continuation of the first link. At $b=0$ the two links form a straight extension.
:::

::: definition World orientation {#fk-3}
The **world orientation** of the second link is its direction in the fixed scene coordinates. In this plane it is $a+b$, up to full revolutions. The elbow position moves with the first link. Both the origin and direction of the second segment can therefore change under one parent rotation.
:::

::: theorem Reach the tip by adding vectors {#fk-4}
For lengths 55 and 35 the tip coordinates are $x=55\cos a+35\cos(a+b)$ and $y=55\sin a+35\sin(a+b)$.
:::

::: proof
Project the first segment onto the fixed horizontal and vertical axes. This locates the elbow. The second link begins at that elbow and has accumulated the shoulder and elbow turns. Project its length using the accumulated angle, then add the resulting displacement to the elbow coordinates.
:::

::: example The orange link leans left {#ex-fk-1}
The shoulder reads 40° and elbow 55°. Why does the tip lie to the left of the elbow?
::: solution
The second direction is 95°, just past vertical. The elbow is near $(42.13,35.35)$. The orange link contributes roughly $(-3.05,34.87)$, placing the tip near $(39.08,70.22)$. Reading 55° as a world angle would give the wrong sign horizontally.
:::
:::

::: widget fk
first: 40
second: 55
caption: Save the default reach of about 80.36. Change only the first angle to zero and then 90°. Predict an unchanged reach and a different tip position. Next set the first angle to 45° and the second to −45°. Check whether the orange link becomes horizontal.
:::

## Direct the motion of the lamp {#section-2}

A lighting rig can impose a constraint on direction while leaving position free. One way to check the direction is to extend a short ray from the orange link on each key drawing. A family of parallel rays indicates a constant aim. Their starting points reveal the lamp’s path and whether the ray clears the housing throughout the move.

::: example Level the lamp {#ex-fk-2}
At the 45°, −45° pose, where is the tip?
::: solution
The first link reaches about $(38.89,38.89)$. The second contributes $(35,0)$ because its world angle is zero. The result is $(73.89,38.89)$. The tip sits level with the elbow even though both controls are rotated.
:::
:::

::: example Fold at a right angle {#ex-fk-3}
Compare elbow settings of 90° and −90° with shoulder zero.
::: solution
The tips are $(55,35)$ and $(55,-35)$. Both lie about 65.19 units from the shoulder because the squared vertical term is unchanged. A reach value alone cannot identify the pose.
:::
:::

::: quiz
Which change leaves the elbow position fixed but moves the tip?

- [ ] Rotate the shoulder alone.
- [ ] Translate the whole arm.
- [x] Rotate the second joint alone.
::: solution
The elbow is the pivot of the second rotation. Only the child link moves in this trial.
:::
:::

::: example Measure reach without world angles {#ex-fk-4}
How can we explain the unchanged reach during a shoulder rotation?
::: solution
Squaring and adding the tip coordinates gives $55^2+35^2+2(55)(35)\cos b$ for the squared reach. The terms involving $a$ combine into a cosine of the angular difference. The resulting distance depends on bend alone.
:::
:::

::: application Aim while lifting
Draw three poses with shoulders at 0°, 30° and 60°. Counterrotate the elbow to keep the orange segment horizontal. Trace the path of the tip on a separate sheet. A horizontal lamp can rise along a curved path. If the tip must stay in a socket, mark that second requirement and compare it with the traced path.
:::

::: warning Respect the rotation axes
Simple angle addition works for rotations in this plane about parallel axes. In a three-dimensional rig the order and orientation of the axes matter. Adding three separate angle channels component by component can give a different result from composing the transforms.
:::

::: history An early articulated image
A [Library of Congress essay on A Computer Animated Hand](https://www.loc.gov/static/programs/national-film-preservation-board/documents/computer_hand2.pdf) describes the challenge of representing a moving hand in computer graphics. A useful rigging question is which parts should move together when a proximal joint turns.
:::

::: summary
- Specify the parent of each joint.
- Accumulate planar rotations.
- Add projected segment vectors.
- Separate reach from direction.
:::

## Exercises {#exercises}

::: exercise World angle {#try-fk-1 level=1 check="95"}
What is the second world angle in degrees for 40° and 55°?
::: solution
Add to obtain 95°.
:::
:::

::: exercise Full length {#try-fk-2 level=1 check="90"}
With both controls zero, what is the horizontal tip coordinate?
::: solution
The two horizontal lengths sum to 90.
:::
:::

::: exercise A child joint {#try-fk-3 level=1}
Which control leaves the first link untouched?
::: solution
The elbow control affects only the second link in this chain.
:::
:::

::: exercise Counterrotation {#try-fk-4 level=2 check="-30"}
With a shoulder of 30°, what elbow angle in degrees makes the second link point right horizontally?
::: solution
Use −30° to bring the sum to zero.
:::
:::

::: exercise An upright parent {#try-fk-5 level=2 check="55"}
For shoulder 90° and elbow −90°, what is tip height in units?
::: solution
The first link rises 55 units and the second stays horizontal. Height is 55.
:::
:::

::: exercise Trace a circle {#try-fk-6 level=2}
With the shoulder fixed, what path does the tip follow as the elbow turns?
::: solution
It traces an arc of radius 35 centred on the elbow.
:::
:::

::: exercise Opposite bends {#try-fk-7 level=3}
Prove that elbow bends of opposite sign have the same reach.
::: hint
Use the squared reach formula.
:::
::: solution
Squared reach depends on $b$ through cosine only. Since cosine is even, replacing $b$ by $-b$ preserves the distance.
:::
:::

::: exercise Hold a world direction {#try-fk-8 level=3}
For a second link held at a world angle of 30° while the shoulder moves, describe the tip path.
::: hint
Separate the moving vector and the fixed vector.
:::
::: solution
Set $b=30^\circ-a$. The second vector stays constant. Add it to the elbow's radius-55 arc. The tip traces a translated copy of that arc within the available controls.
:::
:::
