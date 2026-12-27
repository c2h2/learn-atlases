A small fan speeds up when switched on. It soon settles into a steady rotation, even though the power supply is still connected. The moving wires inside the motor generate a voltage of their own. As the fan accelerates, this voltage changes the very current that makes the fan turn.

## One coil, two effects

In a brushed permanent-magnet motor, current flows through a coil in a magnetic field. Forces on opposite sides of the coil produce a turning effect. A mechanical commutator changes the coil connections as it turns so the driving effect continues in one direction. The lab averages over the changes within each turn.

:::definition Torque and angular speed {#def-torque}
**Torque** $\tau$ measures the turning effect of a force about the shaft. The unit is the newton metre (N·m). **Angular speed** $\omega$ is measured here in radians per second. One revolution spans $2\pi$ radians. At fixed magnetic field, model the electromagnetic torque as $\tau=k_t I$ with $k_t=0.030$ N·m per ampere.
:::

:::definition Back electromotive force {#def-emf}
Rotation in the magnetic field generates an internal voltage called **back EMF** $E$. In the chosen forward direction it opposes the applied voltage $V$. In this motor $E=k_e\omega$, with $k_e=0.030$ volts per radian per second.
:::

The two coefficients have the same numerical value in these units. In an ideal electromechanical conversion the electrical power $EI$ equals mechanical power $\tau\omega$. Substituting the two relations gives the equality. Energy lost in the winding resistance is accounted for separately.

:::theorem What drives the current? {#the-current}
With winding resistance $R=2$ ohms and an imposed steady speed, the model gives $I=(V-E)/R$. Positive current produces forward torque. Negative current produces opposing torque.
:::

:::proof
In steady operation the applied voltage balances the resistive drop $IR$ plus the generated voltage $E$. Rearranging leaves $V-E$ across the resistance. Since the torque constant is positive, torque follows the sign of current.
:::

:::widget motor
title: What limits the speed of a motor?
supply: 9
speed: 200
caption: Press Play to follow the rotor marker in slow motion. Choose Compare at 9 V and 200 rad/s. Raise the speed to 300 rad/s, then lower the supply to 6 V. Watch the voltage bars exchange order and read the direction of the torque.
:::

:::example The initial reading
Find the current and torque at 9 V and 200 rad/s.
:::solution
Back EMF is $0.030\times200=6$ V. The remaining 3 V drives $3/2=1.5$ A. Torque is $0.030\times1.5=0.045$ N·m, shown as 45 mN·m.
:::
:::

:::example Account for the power
Where does the electrical input go at the initial setting?
:::solution
The supply delivers $VI=13.5$ W. The winding dissipates $I^2R=4.5$ W as heat. The remaining 9 W is converted to mechanical power, matching $0.045\times200=9$ W.
:::
:::

:::quiz
If the shaft slows at fixed positive supply, what happens to forward current in this model?
- [x] It increases
- [ ] It decreases
- [ ] It must fall to zero
:::solution
The generated voltage falls, leaving more of the supply voltage across the winding resistance.
:::
:::

## Which speed will it choose?

The lab lets you prescribe speed. A freely moving shaft accelerates while its driving torque exceeds the opposing torque of its load and friction. A fan blade pushes air, so it needs torque to keep going. The speed can settle where both torques balance even while the motor still draws current.

:::example A constant resisting torque
At 9 V, what steady speed supports a resisting torque of 0.030 N·m if other losses are negligible?
:::solution
The motor needs 1 A. This requires a 2 V resistive drop, so $E=9-2=7$ V and $\omega=7/0.030\approx233.3$ rad/s. The nearest lab settings bracket this value.
:::
:::

:::example Drive the shaft from outside
An external machine holds the shaft at 300 rad/s against a 6 V supply that can accept power. Which way does energy go?
:::solution
Here $E=9$ V and $I=-1.5$ A. Torque is −0.045 N·m. The shaft supplies 13.5 W mechanically. Of this, 4.5 W becomes winding heat and 9 W returns electrically to the supply.
:::
:::

:::warning A voltage balance has limits
The model omits inductive transients, brush losses and current limiting. At zero speed the predicted current can be large, yet mechanical power is zero. The reading describes an ideal steady electrical balance. Actual starting current and allowable loads depend on the motor and its controller.
:::

:::quiz
A forward-spinning shaft has negative torque. What does this mean?
- [ ] All winding losses disappear
- [x] The electromagnetic torque resists the motion
- [ ] The shaft has already reversed
:::solution
Torque describes a turning action. The current direction of rotation is an independent observation.
:::
:::

:::history Generating electricity by motion (1831)
The Royal Institution preserves [Faraday’s generator](https://www.rigb.org/explore-science/explore/collection/michael-faradays-generator). Its relationship between motion and electricity reappears in a [brushed DC motor](https://hades.mech.northwestern.edu/index.php/Brushed_DC_Motor_Theory) whenever the shaft turns.
:::

## Where this leads

Apply the energy balance to a moving car in [[cars/regen]] or follow magnetic forces in [[sound/speaker]].

:::summary
- Turning the coil generates a voltage proportional to speed.
- The voltage difference across the resistance determines steady current.
- The shaft can settle at a speed where driving and resisting torques balance.
- Negative current can return electrical power while the winding still heats.
:::

## Exercises

:::exercise Generated voltage {level=1 check="3"}
At 100 rad/s find the model back EMF in volts.
:::solution
Multiply 100 by 0.030 to get 3 V.
:::
:::

:::exercise Resistive current {level=1 check="2"}
The supply is 10 V and generated voltage is 6 V. Find current in amperes.
:::solution
The remaining 4 V across 2 ohms produces 2 A.
:::
:::

:::exercise Torque units {level=1 check="60"}
Find torque in mN·m at 2 A.
:::solution
The constant is 30 mN·m per ampere, giving 60 mN·m.
:::
:::

:::exercise Ideal unloaded speed {level=2 check="200"}
At 6 V, which angular speed in rad/s gives zero current?
:::solution
Set the generated voltage equal to 6 V. Divide by 0.030 to get 200 rad/s.
:::
:::

:::exercise Heat in a winding {level=2 check="8"}
Find the winding loss in watts at −2 A.
:::solution
Squaring the current makes $I^2R=4\times2=8$ W positive.
:::
:::

:::exercise Reverse the current {level=2 check="-1.5"}
With supply 3 V and speed 200 rad/s, give signed current in amperes.
:::solution
The generated voltage is 6 V. Current is $(3-6)/2=-1.5$ A.
:::
:::

:::exercise A stalled shaft {level=3}
In the ideal resistance model, where does the power go at 6 V and zero speed? Give current and power.
:::hint
Multiply torque by angular speed to find mechanical power.
:::
:::solution
Generated voltage vanishes, so current is 3 A. All 18 W of input goes into winding heat. A torque exists but the shaft does no work while stationary.
:::
:::

:::exercise Two speeds, one output {level=3}
Compare 100 and 200 rad/s at 9 V. Can they supply the same mechanical power with different losses?
:::hint
Compute $EI$ and $I^2R$ separately at each speed.
:::
:::solution
At 100 rad/s the motor draws 3 A and supplies $0.09\times100=9$ W, losing 18 W. At 200 rad/s it draws 1.5 A and supplies $0.045\times200=9$ W, losing 4.5 W.
:::
:::
