A phone held upright displays a portrait photograph. Turn the phone slowly and the picture follows. Now imagine the phone in a train that pulls away from a platform. A small suspended weight inside the phone can swing sideways during either event. How much can a sensor infer from the position of that weight?

## A tiny mass on a spring

:::definition Accelerometer
An **accelerometer** measures specific force, the support or driving force per unit mass along its sensitive axes. Many miniature devices contain a suspended proof mass. When the housing pushes the suspension, the mass shifts relative to nearby electrodes. The electronics can detect a change of capacitance and turn it into an acceleration reading.
:::

When a phone rests on a table, the table supports it against gravity. The accelerometer registers a magnitude of about one $g$, where $g\simeq9.81$ metres per second squared. In ideal free fall the housing and mass fall together, the suspension carries no steady load and the reading approaches zero. That contrast explains why an instrument measuring acceleration gives a useful signal even on a stationary table.

:::definition Two-axis tilt
Hold the display in a vertical plane and rotate it within that plane. Let $\theta$ be positive when the top of the phone turns to the right. Choose the positive $y$ axis towards the phone’s top and positive $x$ towards its left edge. The right-hand plot displays these two readings in units of $g$.
:::

## A direction from two numbers

:::theorem Static inclination
At rest the readings in this convention are $u=\sin\theta$ and $v=\cos\theta$. The angle estimate is $\hat\theta=\operatorname{atan2}(u,v)$, with the horizontal reading given first to measure the angle from the vertical.
:::

:::proof
The upward support vector has unit length in these units. Its projection onto the phone’s top axis is the adjacent side of a right triangle, giving $\cos\theta$. The signed perpendicular projection gives $\sin\theta$. Their ratio is the tangent. The two-argument inverse tangent keeps track of both signs and can also handle a zero vertical component when the horizontal component is nonzero.
:::

:::example A still phone
The top turns 30° to the right. What should the instrument report once the phone is steady?
:::solution
The two readings are $u=0.5$ and $v=\sqrt3/2\simeq0.866$. Their squared sum is one. Taking the angle from these projections returns 30°, consistent with the physical orientation.
:::
:::

:::example Recovering a sign
Two phones give the same reading 0.8 on the top axis. Their other readings are +0.6 and −0.6. Find both angles under static conditions.
:::solution
Both pairs have magnitude one. The angle magnitude is $\arctan(0.6/0.8)\simeq36.87^\circ$. The sign of $u$ puts the first phone at +36.87° and the second at −36.87°.
:::
:::

## When motion copies a tilt

The experiment adds a term $p$ along the sensor’s horizontal axis. This is a component measured in the phone’s own coordinates. The new pair is $u=\sin\theta+p$ and $v=\cos\theta$. The angle calculation still treats the result as if the phone were at rest. Compare the reference arrow with the measured arrow as their tips separate.

:::widget tilt
title: How does a phone know which way is up?
angle: 30
push: 0
caption: Save the readings at 30° and zero horizontal bias with Compare. Raise the bias to 0.30 and then lower it to −0.50. Find a setting that makes the indicated angle zero while the phone drawing remains tilted.
:::

:::example A false turn
At 30° and $p=0.30$, how large is the angular error?
:::solution
The horizontal reading rises to 0.80. The unchanged vertical reading is about 0.866. The indicated tilt is $\arctan(0.80/0.866)\simeq42.73^\circ$, overestimating by 12.73°. The drawing of the phone has stayed still.
:::
:::

:::example A hidden turn
Why can a 30° inclination vanish from the angle readout at $p=-0.50$?
:::solution
The horizontal components sum to zero. The remaining vector points along the positive top axis. Its length is 0.866, giving a clue that something besides static orientation is affecting the measurement.
:::
:::

:::warning A useful check has a blind spot
A magnitude close to one can occur during acceleration too. A gyroscope measures rotation rate and can supply independent evidence over short intervals. Real orientation software may combine several sensors and wait for stable evidence before rotating the display. This two-axis illustration omits out-of-plane motion, sensor offsets and filtering.
:::

:::quiz
An upright phone reports a positive horizontal reading when accelerated. Which conclusion is justified from these two readings alone?
- [ ] The phone must have rotated.
- [x] The measured vector has changed direction.
- [ ] The phone must be in free fall.
:::solution
Both movement and orientation can affect the measured direction.
:::
:::

:::history A rotating picture (2007)
[Apple’s announcement of the original iPhone](https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/) described an accelerometer that detected a change between portrait and landscape orientation. The software could then turn the picture to suit the screen.
:::

## Where this leads

Compare the effect of a second cause on a sensor in [[phones/touch]], where the boundary of the panel changes the apparent finger position.

:::summary
- A supported accelerometer at rest feels about one $g$.
- Two projections recover a static angle.
- Motion can shift the estimate even if the phone keeps its orientation.
:::

## Exercises

:::exercise {level=1 check="1"}
A stationary upright phone has $u=0$. In units of $g$, what is its positive top-axis reading?
:::solution
The vertical component is $\cos0^\circ=1$.
:::
:::

:::exercise {level=1 check="0.5"}
At rest, give $\sin30^\circ$ as the horizontal accelerometer reading in units of $g$.
:::solution
The sine is 0.5.
:::
:::

:::exercise {level=1 check="45"}
Two positive components of a measured vector are equal. Give its angle in degrees from the vertical axis.
:::solution
The tangent is one, giving 45°.
:::
:::

:::exercise {level=2}
An upright phone receives an extra horizontal component of $0.5g$. Estimate its apparent tilt.
:::solution
The readings are 0.5 and 1. Their angle is $\arctan0.5\simeq26.57^\circ$.
:::
:::

:::exercise {level=2}
At a true tilt of −30°, what additional horizontal component makes the indicated tilt zero?
:::solution
The static horizontal reading is −0.5, so add $+0.5g$ to cancel it.
:::
:::

:::exercise {level=2}
An accelerometer reports components $0.8g$ and $0.8g$. Is their magnitude consistent with a stationary sensor in the two-axis model?
:::solution
The magnitude is $\sqrt{1.28}g\simeq1.13g$. This exceeds the model’s static value.
:::
:::

:::exercise {level=3}
A phone is tilted so that $\sin\theta=0.3$ and $\cos\theta>0$. Find a nonzero push $p$ that preserves unit magnitude while reversing the angle estimate.
:::hint
Reverse only the sign of the horizontal projection.
:::
:::solution
Require $0.3+p=-0.3$, hence $p=-0.6$. The vertical component is unchanged. Squaring the horizontal component hides its reversal, so a length check passes.
:::
:::

:::exercise {level=3}
Show why a common positive gain error on both accelerometer channels has no effect on a two-axis angle estimate for a nonzero vector.
:::hint
Draw both vectors from the origin.
:::
:::solution
Multiplying $(u,v)$ by the same positive number scales the vector without changing its direction. The ratio and both signs are preserved. This also holds when one component is zero.
:::
:::
