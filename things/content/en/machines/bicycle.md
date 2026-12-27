Two cyclists turn their pedals in time with the same beat. Their tyres are the same size. Yet one rider pulls steadily ahead, while the other can push up a slope with less force on the pedals. Follow a painted mark on the chain and you can explain both observations.

In the drawing the crank turns the front toothed wheel, called the chainring. The chain carries motion to a smaller or larger sprocket at the rear. Imagine the drive engaged throughout, with the rear sprocket and road wheel turning together. Ignore losses, changes in speed during a single pedal stroke and any slipping of the tyre on the ground.

## Count the teeth passing one point

:::definition Chain pitch
A **chain pitch** is the distance from one chain pin to the next. Matching sprocket teeth engage successive pitches. When a chainring with $F$ teeth makes one full turn it advances the chain by $F$ pitches.
:::

:::definition Cadence and development
**Cadence** is the number of complete crank turns per minute. **Development** is the distance the bicycle travels per crank turn. To get distance per minute, multiply the two.
:::

:::theorem The tooth-count rule
With $F$ front teeth, $R$ rear teeth and a wheel circumference $C$, the wheel makes $G=F/R$ turns per crank turn. The bicycle travels $CG$ per crank turn.
:::

:::proof
One revolution of the rear sprocket takes $R$ pitches of chain. The front sends $F$ pitches in one turn, enough for $F/R$ revolutions at the rear. Each revolution of the rolling tyre advances the bicycle by one circumference.
:::

:::example Count a single turn
A 42-tooth chainring drives a 21-tooth sprocket. The tyre rolls 2.1 m in one wheel revolution. How far does one pedal turn carry the rider?
:::solution
The chain advances by 42 pitches. That uses the 21 teeth at the rear twice. The wheel turns twice and the distance is $2(2.1)=4.2$ m.
:::
:::

:::widget bicycle
title: What changes when you shift gear?
front: 42
rear: 21
rpm: 60
caption: Press Play at 42 front teeth, 21 rear teeth and 60 rpm. Count rear turns against a full crank turn in the slowed animation. Choose Compare, change only the rear to 28 teeth and read the saved and current speeds.
:::

:::example A minute of pedalling
Find the two speeds in the experiment. Why does changing the rear sprocket have this effect?
:::solution
At 60 rpm the first gear covers $60(4.2)=252$ m per minute. Multiply by 60 and divide by 1,000 for 15.12 km/h. With 28 rear teeth the ratio is 1.5, so the bicycle covers 189 m per minute or 11.34 km/h. Each rear turn now needs more chain.
:::
:::

## Why the slower gear feels easier

:::definition Torque
A **torque** describes a turning effect. A tangential force $P$ at crank radius $r$ produces torque $\tau=Pr$ in newton metres. A constant torque acting through one turn does work $2\pi\tau$ joules because the point of application travels a circle.
:::

In an ideal steady transmission the work entering during one crank turn leaves through $G$ turns at the rear. The rear torque must therefore be the crank torque divided by $G$. Power measures work per second. Turning more quickly at a proportionally lower torque transfers the same power.

$$
2\pi\tau_{\rm crank}=2\pi G\tau_{\rm rear}
$$

:::example Compare the same effort
For a steady 30 N·m at the crank, what torque reaches the wheel in each gear?
:::solution
With a ratio of 2 the wheel receives $30/2=15$ N·m. At 1.5 the same effort gives $30/1.5=20$ N·m. For the same required wheel torque the second gear would need less crank torque.
:::
:::

:::quiz
What stays fixed when only the rear tooth count changes at a fixed cadence?
- [ ] Distance per crank turn
- [x] Chain pitches passing per minute
- [ ] Rear turns per minute
:::solution
The front tooth count and cadence set the chain travel each minute. The rear sprocket divides that travel into revolutions.
:::
:::

:::example Recover the original speed
What cadence in the 42 to 28 gear matches the original 252 m per minute?
:::solution
Each crank turn advances $2.1(1.5)=3.15$ m. Divide $252/3.15=80$ rpm. At the same required wheel torque the rider can push more gently and turn faster.
:::
:::

:::warning A gear sets a ratio
The diagram assumes a rolling circumference of 2.1 m. A freewheel allows the wheel to turn while the rider coasts. Tyre deformation, transmission losses, wind, slope and available rider power all affect real motion. The result describes an engaged gear at the chosen cadence.
:::

:::history A rear chain drive in 1885
The Science Museum Group’s [Rover safety bicycle](https://collection.sciencemuseumgroup.org.uk/objects/co25833/rover-safety-bicycle-1885-bicycle) shows a chain running from the crank to the rear axle. Tooth counts gave designers a way to change distance per turn without enlarging the road wheel.
:::

In [[machines/pulley]] one long rope replaces the chain. Counting its moving lengths reveals another exchange between force and distance.

:::summary
- Count chain pitches at both sprockets.
- Multiply wheel turns by rolling circumference.
- Use the inverse ratio for ideal torque.
- Combine work per turn with turns per second to find power.
:::

## Exercises

:::exercise Wheel turns {level=1 check="3"}
With 48 front teeth and 16 rear teeth, how many wheel turns follow one crank turn?
:::solution
The chain carries 48 pitches. Each rear turn uses 16, giving $48/16=3$.
:::
:::

:::exercise Ground travel {level=1 check="6.3"}
A wheel with circumference 2.1 m makes three turns. Give the travel in metres.
:::solution
Multiply $2.1(3)=6.3$ m.
:::
:::

:::exercise A minute of turns {level=1 check="120"}
At cadence 60 rpm and ratio 2, how many wheel turns occur in a minute?
:::solution
Two wheel turns for each of 60 crank turns give 120.
:::
:::

:::exercise Find the hidden sprocket {level=2 check="24"}
A 36-tooth front ring gives 1.5 wheel turns per crank turn. How many rear teeth are engaged around a full rear revolution?
:::solution
Rearrange $G=F/R$ to get $R=36/1.5=24$.
:::
:::

:::exercise Pedal force {level=2 check="18"}
A 120 N tangential force acts at radius 0.15 m. Give crank torque in N·m.
:::solution
The force is perpendicular to the crank. Multiply $120(0.15)=18$ N·m.
:::
:::

:::exercise Output torque {level=2 check="12"}
With 18 N·m at the crank and ratio 1.5, find ideal rear torque in N·m.
:::solution
Divide by the speed ratio to get $18/1.5=12$ N·m.
:::
:::

:::exercise Same ratio, different chain speed {level=3}
Compare 36 to 18 with 48 to 24 at 60 rpm. Which quantities agree and which chain moves faster?
:::hint
Count pitches before dividing by rear teeth.
:::
:::solution
Both give two wheel turns per crank turn and the same torque ratio. The first chain advances $36(60)=2160$ pitches per minute and the second 2,880. With equal pitch the second chain moves one third faster.
:::
:::

:::exercise Power at two shafts {level=3}
A steady 30 N·m turns the crank once per second. Calculate crank power and verify it at the wheel for a ratio of 2.
:::hint
Find work per revolution at each shaft first.
:::
:::solution
The crank transfers $2\pi(30)=60\pi$ joules each second, about 188.5 W. The wheel gets 15 N·m and turns twice per second, giving $2(2\pi)(15)=60\pi$ W as well.
:::
:::
