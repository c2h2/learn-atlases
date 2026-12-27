A theatre drawing shows a painted moon rising one metre above the stage. A second mark on the drawing says that four metres of rope pass the operator. Is one of those measurements wrong? Before counting wheels, draw a dotted box around everything that goes up with the moon.

At the top of the box several straight rope segments point upwards. Each can pull on the moving assembly. When the moon rises, each of those segments becomes shorter. The same count solves a force problem and a distance problem, much as counting chain pitches did in [[machines/bicycle]].

## Which wheels travel with the moon?

:::definition Fixed and moving pulleys
A **fixed pulley** turns about an axle that stays in one place. A **moving pulley** travels with the load as its wheel turns. A group of wheels mounted on the same travelling frame forms a moving block.
:::

:::definition Rope tension
**Tension** $T$ is the pulling force transmitted along a taut rope. Assume a single rope of negligible mass that cannot stretch, with negligible pulley mass and friction. In this ideal model all parts of the rope carry the same tension.
:::

:::theorem Count the supporting strands
If $n$ vertical strands support a moving block of total weight $W$ at constant speed, the free end requires a pull $T=W/n$. Raising the block a height $h$ requires hauling a length $nh$ of rope.
:::

:::proof
The upward pulls add to $nT$. At constant velocity this balances the downward weight. Each supporting segment shortens by $h$. The lengths wrapped around the wheels remain fixed in this geometry. With total rope length fixed the free end must take up the combined shortening.
:::

:::example One wheel above the stage
Suppose a single fixed pulley turns the rope so an operator can pull down. A 600 N moon hangs from the other end. What ideal pull is required?
:::solution
Only one strand crosses the boundary around the moon. Its tension must be 600 N. The overhead wheel turns the direction of the pull while its axle stays outside the moving box.
:::
:::

:::widget pulley
title: How does a pulley make a load feel lighter?
pairs: 2
load: 600
rise: 1
caption: Set two moving wheels, 600 N and a 1 m rise. Trace the rope from its fixed end at the top left. Count the upward strands beside the lower wheels. Choose Compare, then reduce the moving wheels to one. The arrow marks pull direction. Read hauled length below the drawing.
:::

:::example Four upward pulls
Return to the opening puzzle. Why can a 600 N moon move with a 150 N pull?
:::solution
The two lower wheels each have an upward strand on either side. Four pulls of 150 N sum to 600 N. To raise the moon one metre all four supporting strands lose one metre, so four metres pass the operator.
:::
:::

## Follow the work

For a constant force acting along a displacement, multiply force by distance to obtain work. One newton acting over one metre transfers one joule. Multiply the ideal pull by the distance hauled and the strand count cancels.

$$
E_{\rm in}=\frac{W}{n}(nh)=Wh=E_{\rm out}
$$

:::example Remove one moving wheel
Compare the input work for a one-metre rise with one and two moving wheels in the Lab.
:::solution
One moving wheel gives two supporting strands. The pull increases to 300 N and only 2 m is hauled, giving 600 J. With two moving wheels $150(4)=600$ J as well.
:::
:::

:::quiz
Why is the loose end pointing down on the right excluded from the count?
- [x] It never pulls directly on the moving block.
- [ ] Its tension is zero.
- [ ] It moves too quickly.
:::solution
The free end leaves the final fixed pulley. The supporting strands are those pulling up on the lower assembly.
:::
:::

:::example Race against the curtain
The free end passes at 0.8 m/s. How long does a one-metre rise take with four supporting strands?
:::solution
Four metres of rope must pass. Divide by 0.8 m/s to obtain 5 s. The load moves at 0.2 m/s. Input power $150(0.8)=120$ W matches output power $600(0.2)=120$ W.
:::
:::

:::warning The drawing leaves out real loads
This is a paper experiment with vertical strands. Angled strands contribute only their vertical force components. Friction, acceleration, the moving frame and rope weight can change the required pull. The exercise provides no lifting capacity or instructions for suspending anything.
:::

:::history Lifts in inclined tower legs (1889)
The [Eiffel Tower’s account of its lifts](https://www.toureiffel.paris/en/the-monument/lifts) describes the challenge of carrying visitors along its unusual structure in 1889. The direction of travel matters when drawing the force boundary for such a system.
:::

In [[machines/lift]] a descending mass contributes some of the energy for the ascent. To find the motor’s work we will include both moving masses.

:::summary
- Draw the boundary around everything that rises.
- Count the upward strands crossing it.
- Divide the weight and multiply the travel by that count.
- Check work at both ends of the machine.
:::

## Exercises

:::exercise Three moving wheels {level=1 check="6"}
In this Lab arrangement, how many strands support three moving wheels?
:::solution
Each contributes two, so the count is $3(2)=6$.
:::
:::

:::exercise An ideal pull {level=1 check="100"}
Six vertical strands share 600 N equally. Give the tension in newtons.
:::solution
Divide $600/6=100$ N.
:::
:::

:::exercise Half a metre {level=1 check="3"}
A six-strand block rises 0.5 m. How many metres pass the free end?
:::solution
Each strand shortens by 0.5 m, totalling 3 m.
:::
:::

:::exercise Energy delivered {level=2 check="900"}
Raise the 600 N moon through 1.5 m in the drawing. Give its gain in potential energy in joules.
:::solution
Weight times height gives $600(1.5)=900$ J.
:::
:::

:::exercise Work backwards {level=2 check="8"}
A block rises 0.75 m as 6 m is hauled. How many vertical supporting strands are implied?
:::solution
The distance ratio is $6/0.75=8$.
:::
:::

:::exercise Timing {level=2 check="10"}
A four-strand block rises 1.5 m with rope passing at 0.6 m/s. How many seconds elapse?
:::solution
Hauled length is 6 m. Time is $6/0.6=10$ s.
:::
:::

:::exercise A heavier moving frame {level=3}
A 600 N painted moon and an 80 N frame rise together. With four vertical strands, how much does ignoring the frame understate the ideal pull?
:::hint
Put the frame inside the dotted boundary.
:::
:::solution
The combined weight is 680 N, requiring $680/4=170$ N. Counting the moon alone gave 150 N, an underestimate of 20 N.
:::
:::

:::exercise Find the missing energy {level=3}
An abstract four-strand machine requires a measured 180 N pull for 4 m to raise 600 N through 1 m. Find the input, useful output and fraction delivered to the load.
:::hint
Use the two different travel distances.
:::
:::solution
Input is $180(4)=720$ J. The load gains 600 J. Its share is $600/720=5/6$, about 83%. The remaining 120 J can include frictional heating or work on uncounted moving parts.
:::
:::
