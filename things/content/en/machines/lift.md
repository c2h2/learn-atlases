A mostly empty lift climbs towards the roof. The car gains height, so its gravitational potential energy increases. Yet a display on the drive shows energy flowing back out of the machine. To settle the apparent contradiction, look for a second object moving the other way.

In the simplified traction lift, a rope passes over a driven wheel called a sheave. The car hangs on one side, a counterweight on the other. If the car rises 12 m, the counterweight falls 12 m. Count both changes before asking what the motor must supply.

## Account for the two masses

:::definition Payload and counterweight
The **payload** $p$ is the mass added to the empty car. The **counterweight** is a separate mass moving opposite the car. Here the empty car has mass 1,000 kg and the counterweight has mass $1000+c$ kg. The second slider gives the extra mass $c$ alone.
:::

:::definition Gravitational potential energy
For a mass $m$ moving up through height $h$ near the Earth’s surface, the change in **gravitational potential energy** is $mgh$. Use $g=9.81$ m/s². The same mass descending through that distance loses $mgh$ joules.
:::

:::theorem Net work for an ascent
Suppose the rope is massless, both bodies start and finish at rest, and losses are negligible. For an ascent of height $h$ the work done by the drive on the two masses is $(p-c)gh$.
:::

:::proof
The car gains $(1000+p)gh$ and the counterweight loses $(1000+c)gh$. The two equal 1,000 kg contributions cancel in the sum. With no net change in kinetic energy, the drive supplies or absorbs the remaining energy.
:::

$$
\Delta U=(1000+p)gh-(1000+c)gh=(p-c)gh
$$

:::example Interpret the labels
The payload is 300 kg and the counterweight extra is 400 kg. Which side is heavier and by how much?
:::solution
Car plus payload has mass 1,300 kg. The counterweight has mass 1,400 kg. The signed difference, car side minus counterweight side, is $1300-1400=-100$ kg.
:::
:::

:::widget lift
title: Why is there a second weight in a lift shaft?
cargo: 300
offset: 400
height: 12
caption: Set the car rise to 12 m. Use Compare at the initial masses. Raise the payload through 400 kg to 500 kg. Follow the sign of the net energy change and the description of the drive. Then take the height to zero.
:::

:::example The car gains while the pair loses
For the initial masses and 12 m ascent, calculate both energy changes separately.
:::solution
The rising car gains $1300(9.81)(12)=153036$ J. The falling weight loses $1400(9.81)(12)=164808$ J. Together they lose 11,772 J, or 11.772 kJ. The ideal drive absorbs this surplus during the ascent.
:::
:::

## Read the sign before the size

:::example Balance the two sides
What happens with a 400 kg payload and the original counterweight?
:::solution
Both sides now have mass 1,400 kg. Every joule gained by one side comes from the other. The net ideal work is zero. Both sides still have inertia, so changing their speed requires forces and a temporary exchange of kinetic energy.
:::
:::

:::quiz
With a positive rise, which setting makes the drive add energy in this model?
- [ ] Payload smaller than the counterweight extra
- [ ] Payload equal to the extra
- [x] Payload greater than the extra
:::solution
A positive mass difference makes the car gain more energy than the counterweight releases.
:::
:::

:::example The busier trip
Now carry a 500 kg payload up the same 12 m. If the trip takes 15 seconds, what average ideal power does the drive provide?
:::solution
The difference is positive 100 kg. The work is 11,772 J, equal in magnitude to the earlier surplus. Divide by elapsed time to obtain $11772/15=784.8$ W. The power during acceleration may differ from this average.
:::
:::

:::warning Mechanical work and electricity at the meter
Bearings, motors and power electronics have losses. Some drives can return electrical energy during a generating phase, while others dissipate it. Lights and controls also consume power. An ideal negative work value cannot predict a building’s electricity bill or establish the capacity of a lift.
:::

:::history A separate stopping mechanism (1854)
In New York in 1854 [Elisha Otis demonstrated an arresting device](https://www.asme.org/topics-resources/content/elisha-graves-otis) that could stop a platform when its hoisting rope failed. The energy balance of normal travel says little about how that separate mechanism worked.
:::

Compare the freely turning wheels in [[machines/pulley]] with the driven sheave here. The drive applies torque, so the tensions on its two sides can differ. In [[cars/regen]] a vehicle’s motor also changes the direction of energy transfer.

:::summary
- Add the payload to the empty car mass.
- Include the drop of the counterweight.
- A negative work value means the drive absorbs mechanical energy.
- Power depends on the time taken.
:::

## Exercises

:::exercise Read total mass {level=1 check="1560"}
Add 560 kg to the 1,000 kg empty car. Give total mass in kg.
:::solution
The total is $1000+560=1560$ kg.
:::
:::

:::exercise Signed difference {level=1 check="-200"}
Payload is 200 kg and counterweight extra 400 kg. Give car-side mass minus counterweight mass in kg.
:::solution
The common empty-car mass cancels, leaving $200-400=-200$ kg.
:::
:::

:::exercise No travel {level=1 check="0"}
If the car stays at its starting height, how many joules of gravitational potential energy does the pair gain in this diagram?
:::solution
Both height changes are zero. Net gain is zero.
:::
:::

:::exercise Convert to kilojoules {level=2 check="19.62"}
The car side is 200 kg heavier and rises 10 m. Give net ideal work in kJ.
:::solution
Multiply $200(9.81)(10)=19620$ J. Divide by 1,000 for 19.62 kJ.
:::
:::

:::exercise Recover height {level=2 check="8"}
The drive supplies 7,848 J with a positive imbalance of 100 kg. How many metres does the car rise?
:::solution
Solve $h=7848/(100\times9.81)=8$ m.
:::
:::

:::exercise Average power {level=2 check="2"}
A drive adds 30 kJ over 15 s. Give mean power in kW.
:::solution
One kilojoule per second equals one kilowatt. Divide $30/15=2$ kW.
:::
:::

:::exercise Reverse the ride {level=3}
Keep the original 300 kg payload and 400 kg extra. The car now descends 12 m. What changes in the work calculation?
:::hint
Use a signed displacement outside the ascent-only slider range.
:::
:::solution
The signed height change is negative. Multiplying $(-100)(9.81)(-12)$ gives positive 11,772 J. The drive must raise the heavier counterweight while the lighter car descends.
:::
:::

:::exercise A round trip with a parcel {level=3}
Carry a 200 kg parcel up 10 m, unload it and return empty. With $c=400$ kg, find the sum of ideal drive work over the two legs.
:::hint
Compare initial and final positions of all three objects.
:::
:::solution
On ascent the drive absorbs 19,620 J. On descent it supplies $(-400)(9.81)(-10)=39240$ J. The sum is positive 19,620 J, exactly the parcel’s energy gain. The car and counterweight end at their original heights.
:::
:::
