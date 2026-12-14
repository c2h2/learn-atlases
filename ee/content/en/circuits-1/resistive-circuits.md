The dashboard light of a car, the volume control of an amplifier, the heating element of a kettle and the temperature sensor in a battery pack have one thing in common: to a good approximation each is a resistor. Circuits made of resistors and sources are the simplest circuits there are, and they are also the most important ones to master, because almost every other circuit is analysed by turning it into a resistive one. Transistor amplifiers become resistive circuits with controlled sources, and AC circuits become resistive circuits with complex numbers.

Three laws are enough to solve all of them. Ohm's law says what a resistor does. Kirchhoff's current law and Kirchhoff's voltage law say what the connections do. In this lesson we state the three laws, use them directly, and then derive the shortcuts that engineers use every day: series and parallel combination, the voltage divider, the current divider and the wye–delta transformation. For each shortcut we also ask when it *fails*, since a shortcut used outside its conditions is the most common source of wrong answers after sign errors.

## Ohm's law and the resistor

In 1827 Georg Ohm reported that the current in a metal wire is proportional to the voltage across it. We use that experimental fact to define an ideal element.

::: definition Ohm's law and resistance {#def-ohm}
A **resistor** is a two-terminal element whose voltage and current satisfy

$$
v = R\,i,
$$ {#eq-ohm}

with the current arrow entering the $+$ terminal. The constant $R \ge 0$ is the **resistance**, in **ohms** ($1\,\Omega = 1\,\mathrm{V/A}$). Its reciprocal $G = 1/R$ is the **conductance**, in **siemens** (S), and $i = Gv$. The power absorbed by the resistor is

$$
p = vi = i^2R = \frac{v^2}{R} \ge 0.
$$ {#eq-resistorpower}
:::

Both forms $v = Ri$ and $i = Gv$ are useful. When one current is common to several resistors we work with $R$, and when one voltage is common we work with $G$. The power formulas follow by substituting Ohm's law into $p = vi$. They also explain two facts that look contradictory at first. At a given *current*, a larger resistance dissipates more ($i^2R$); at a given *voltage*, a larger resistance dissipates less ($v^2/R$). Always ask which of the two is fixed.

Two limits deserve names. A **short circuit** has $R = 0$: its voltage is zero whatever the current. An **open circuit** has $R \to \infty$, that is $G = 0$: its current is zero whatever the voltage. Note what is *not* said. The current through a short circuit and the voltage across an open circuit are decided by the rest of the circuit, and need not be zero. An unplugged wall socket is an open circuit with $230\,\mathrm V$ across it.

::: example Voltage and power from a current {#ex-ohm}
A $50\,\Omega$ resistor carries $0.2\,\mathrm A$. Find its voltage and the power it absorbs. What are the two values if the current reverses?
::: solution
$v = Ri = 50\times0.2 = 10\,\mathrm V$ and $p = i^2R = (0.2)^2(50) = 2\,\mathrm W$. Check: $vi = 10\times0.2 = 2\,\mathrm W$.

If the current reverses, $i = -0.2\,\mathrm A$, then $v = -10\,\mathrm V$, but $p = vi$ is still $+2\,\mathrm W$. A resistor heats up in either direction.
:::
:::

::: warning Ohm's law needs the passive sign convention {#warn-sign}
The formula $v = Ri$ is correct only if the arrow enters the $+$ terminal. If your references for a resistor have the arrow leaving the $+$ terminal, the law reads $v = -Ri$. Nothing has changed physically; the symbols have been defined differently. The safest practice is to choose the current directions first, and then put the $+$ of every resistor on the side where the current enters.
:::

### Where resistance comes from

In the previous lesson we found $i = neAv_d$ for a wire of cross-section $A$. In a metal the electrons collide constantly with the vibrating lattice, and the result is that their average drift speed is proportional to the electric field, $v_d = \mu E$, where $\mu$ is the **mobility**. In a uniform wire of length $L$ the field is $E = v/L$. Substituting,

$$
i = neA\mu\,\frac{v}{L} = \frac{A}{\rho L}\,v, \qquad \rho = \frac{1}{ne\mu},
$$

which is Ohm's law, and it tells us the resistance in terms of the material and the shape:

$$
R = \rho\,\frac{L}{A}.
$$ {#eq-resistivity}

The constant $\rho$ is the **resistivity** of the material, in $\Omega\cdot\mathrm m$. The formula agrees with intuition about water pipes: a longer pipe resists more, a wider one less. For metals $\rho$ rises with temperature, approximately linearly near room temperature,

$$
R(T) = R_{20}\left[1 + \alpha\,(T - 20\,^\circ\mathrm C)\right],
$$ {#eq-tempco}

where $\alpha \approx 0.0039\,\mathrm{K^{-1}}$ for copper.

| Material (at $20\,^\circ\mathrm C$) | Resistivity $\rho$ in $\Omega\cdot\mathrm m$ |
|---|---|
| Silver | $1.6\times10^{-8}$ |
| Copper | $1.7\times10^{-8}$ |
| Aluminium | $2.7\times10^{-8}$ |
| Nichrome (heating wire) | about $1.1\times10^{-6}$ |
| Glass | $10^{10}$ to $10^{14}$ |

::: example Resistance of a copper wire {#ex-wire}
Take $\rho = 1.68\times10^{-8}\,\Omega\cdot\mathrm m$ for copper. (a) Find the resistance of $10\,\mathrm m$ of wire with cross-section $1\,\mathrm{mm^2}$. (b) An appliance draws $16\,\mathrm A$ through a cable $25\,\mathrm m$ long with conductors of $2.5\,\mathrm{mm^2}$. Find the voltage lost in the cable and the heat produced in it.
::: solution
(a) With $A = 1\,\mathrm{mm^2} = 10^{-6}\,\mathrm{m^2}$, $R = (1.68\times10^{-8})(10)/10^{-6} = 0.168\,\Omega$.

(b) The current flows to the appliance *and back*, so the conductor length is $50\,\mathrm m$:

$$
R = \frac{(1.68\times10^{-8})(50)}{2.5\times10^{-6}} = 0.336\,\Omega.
$$

The lost voltage is $16\times0.336 = 5.4\,\mathrm V$, which is $2.3\%$ of $230\,\mathrm V$, and the heat is $i^2R = 256\times0.336 = 86\,\mathrm W$, spread along the cable. Leave the cable coiled on its drum and these $86\,\mathrm W$ cannot escape, which is why cable drums carry a lower current rating when wound up. In a small electronic circuit, by contrast, a few centimetres of wire have some milliohms, and treating wires as perfect conductors is an excellent approximation.
:::
:::

::: example Measuring the temperature of a motor {#ex-motortemp}
The copper winding of a motor has a resistance of $12.0\,\Omega$ at $20\,^\circ\mathrm C$. After an hour of operation it is $15.2\,\Omega$. Estimate the temperature of the winding.
::: solution
From [[#eq-tempco]] with $\alpha = 0.00393\,\mathrm{K^{-1}}$, $15.2/12.0 = 1.267 = 1 + \alpha\,\Delta T$, so $\Delta T = 0.267/0.00393 = 68\,\mathrm K$ and $T \approx 88\,^\circ\mathrm C$. The winding is its own thermometer. The same effect is undesirable in precision circuits, where alloys with a very small $\alpha$ are used.
:::
:::

::: warning Ohm's law describes a class of devices, not all devices {#warn-ohmic}
Ohm's law is not a law of nature like the conservation of charge. It is a good description of metals and of the resistors sold as components, as long as they are not overheated. A diode, a lamp filament over its full range, or a transistor does not obey it: the graph of $i$ against $v$ is not a straight line through the origin. Kirchhoff's laws, in contrast, hold for all lumped circuits, linear or not.
:::

::: widget plot
f: x/R; x^2/R
x: -6, 6
y: -6, 12
sliders: R=1:0.5:6:0.1
labels: i\ \text{(mA)}; p\ \text{(mW)}
caption: Current and power of a resistor of $R$ kilohms against its voltage in volts. The current is a straight line through the origin with slope $1/R$: that is what "ohmic" means. The power is a parabola that is never negative. Double the voltage and compare: the current doubles, the power becomes four times as large. Increase $R$ and both curves flatten.
:::

## Kirchhoff's laws

Ohm's law describes one element. To describe the connections we need some vocabulary.

::: definition Branches, nodes and loops {#def-topology}
A **branch** is a single two-terminal element. A **node** is a point where branches are connected, together with all points joined to it by ideal wires. A **loop** is a closed path through the circuit that passes through no node twice.
:::

When you count nodes, colour each connected piece of wire: everything of one colour is one node, however long the wire and however many corners and dots it has.

::: theorem Kirchhoff's current law (KCL) {#thm-kcl}
At every node, and at every instant, the sum of the currents leaving the node is zero, where currents entering are counted as negative:

$$
\sum_{k} i_k = 0.
$$ {#eq-kcl}

Equivalently, the sum of the currents entering equals the sum of the currents leaving.
:::

::: proof
The net current leaving a node is the rate at which its charge decreases, because charge is conserved. In the lumped model a node is an ideal wire that stores no charge, so this rate is zero.
:::

KCL applies not only to a single node but to any closed boundary drawn around part of a circuit. To see this, add up the KCL equations of all the nodes inside: a current between two inside nodes appears once with each sign and cancels, and only the currents that cross the boundary remain. Such a region is called a **supernode**. If just one wire leads into a region, the current in that wire is zero.

::: theorem Kirchhoff's voltage law (KVL) {#thm-kvl}
Around every loop, and at every instant, the sum of the voltage drops is zero:

$$
\sum_k v_k = 0.
$$ {#eq-kvl}
:::

::: proof
Give each node a potential with respect to a common ground. The voltage drop along a branch is the potential of the node where we enter it minus the potential of the node where we leave it. Going around a loop through nodes $1, 2, \dots, m$ and back to $1$, the sum of the drops is $(v_1 - v_2) + (v_2 - v_3) + \dots + (v_m - v_1) = 0$.
:::

Voltages that can be written as differences of node potentials exist because the work done on a charge does not depend on its path. That is true as long as no changing magnetic flux passes through the loop. A changing flux is concentrated inside an inductor or a transformer in the lumped model, and is included in the voltage of that element.

To apply KVL, walk around the loop in either direction. Write $+v$ if you enter an element at its $+$ terminal, and $-v$ if you enter at its $-$ terminal. Then set the sum to zero. With this rule you never have to think about which element "gives" and which "takes".

::: example Using KCL and KVL directly {#ex-kirchhoff}
In the circuit, $V_s = 12\,\mathrm V$, $R_1 = 2\,\mathrm{k\Omega}$, $R_2 = 4\,\mathrm{k\Omega}$, and a current source draws $I_s = 1\,\mathrm{mA}$ from node $a$ to ground. Find $v_a$ and all the currents, and check the power balance.

```text
             R1         a
      +----[====]-------o---------+
      |     i1 -->      |         |
     (+)               [ ] |     ( | )
     Vs                [ ] v i2  ( v ) Is
     (-)               [ ] R2    (   )
      |                 |         |
      +-----------------o---------+
                       gnd
```
::: solution
There are three unknowns, $i_1$, $i_2$ and $v_a$, so we need three equations.

KCL at node $a$: what enters must leave, $i_1 = i_2 + 1$ (in mA). KVL around the left loop, starting at ground and going up through the source: $-12 + 2i_1 + v_a = 0$. Ohm's law for $R_2$: $v_a = 4i_2$.

Substitute the last into KVL: $2i_1 + 4i_2 = 12$. With $i_1 = i_2 + 1$ this becomes $6i_2 + 2 = 12$, so

$$
i_2 = 1.667\,\mathrm{mA}, \qquad i_1 = 2.667\,\mathrm{mA}, \qquad v_a = 6.667\,\mathrm V.
$$

Power: the voltage source delivers $12\times2.667 = 32.0\,\mathrm{mW}$. The resistors absorb $2(2.667)^2 = 14.22\,\mathrm{mW}$ and $4(1.667)^2 = 11.11\,\mathrm{mW}$. The current enters the current source at its higher-potential end, so it *absorbs* $6.667\times1 = 6.67\,\mathrm{mW}$. The sum of the absorbed powers is $32.0\,\mathrm{mW}$, as it should be.
:::
:::

How many equations can we write? A connected circuit with $n$ nodes and $b$ branches gives $n - 1$ independent KCL equations, because the equation of the last node is minus the sum of the others, and $b - n + 1$ independent KVL equations. Together with the $b$ element laws that makes $2b$ equations for the $2b$ unknown branch voltages and currents. So a resistive circuit can always be solved in this way. The point of the following shortcuts, and of the next lesson, is to avoid handling $2b$ equations.

## Series and parallel combinations

Two elements are in **series** if they share a node to which *nothing else* is connected. KCL then forces the same current through both. Two elements are in **parallel** if they are connected between the *same two nodes*, and then they have the same voltage.

::: theorem Series and parallel resistance {#thm-series-parallel}
Resistors in series are equivalent to a single resistance equal to their sum,

$$
R_{\text{eq}} = R_1 + R_2 + \dots + R_n.
$$ {#eq-series}

Resistors in parallel are equivalent to a single conductance equal to the sum of their conductances,

$$
\frac1{R_{\text{eq}}} = \frac1{R_1} + \frac1{R_2} + \dots + \frac1{R_n}, \qquad\text{for two:}\quad R_1\parallel R_2 = \frac{R_1R_2}{R_1 + R_2}.
$$ {#eq-parallel}

**Equivalent** means that the combination and the single resistor have the same relation between terminal voltage and terminal current, so that nothing connected outside can tell them apart.
:::

::: proof
*Series.* One current $i$ flows through all the resistors. By KVL the terminal voltage is $v = R_1i + R_2i + \dots + R_ni = (R_1 + \dots + R_n)\,i$, which is Ohm's law for the sum.

*Parallel.* One voltage $v$ is across all the resistors. By KCL the terminal current is $i = v/R_1 + \dots + v/R_n = (1/R_1 + \dots + 1/R_n)\,v$, which is Ohm's law for a conductance equal to the sum.
:::

Three quick checks follow. A series combination is larger than its largest member. A parallel combination is smaller than its smallest member, because each extra path makes it easier for current to flow. And $n$ equal resistors give $nR$ in series and $R/n$ in parallel. When one resistor is much larger than another, say $1\,\mathrm{k\Omega}$ with $100\,\mathrm{k\Omega}$, the larger one dominates in series ($101\,\mathrm{k\Omega}$) and the smaller one in parallel ($0.990\,\mathrm{k\Omega}$). Engineers use this all the time to estimate results before calculating them.

::: example Reducing a network and working back {#ex-reduce}
A $4\,\mathrm{k\Omega}$ and a $6\,\mathrm{k\Omega}$ resistor in series form one branch. It is in parallel with a $10\,\mathrm{k\Omega}$ resistor, and a $20\,\mathrm V$ source is connected across the combination. Find the total resistance, the source current, and the current and voltage of each resistor.
::: solution
The series branch has $4 + 6 = 10\,\mathrm{k\Omega}$. In parallel with $10\,\mathrm{k\Omega}$ this gives $R_{\text{eq}} = 5\,\mathrm{k\Omega}$, so the source supplies $20/5 = 4\,\mathrm{mA}$.

Now work backwards. The voltage across both branches is $20\,\mathrm V$, so each $10\,\mathrm{k\Omega}$ path carries $20/10 = 2\,\mathrm{mA}$; together they make $4\,\mathrm{mA}$, as KCL requires. The $2\,\mathrm{mA}$ in the series branch produces $4\times2 = 8\,\mathrm V$ and $6\times2 = 12\,\mathrm V$, which add up to $20\,\mathrm V$, as KVL requires.

Note the two phases. On the way in we combine resistors, and the individual voltages and currents disappear. On the way out we restore them one by one.
:::
:::

::: example A ladder network {#ex-ladder}
A $12\,\mathrm V$ source feeds node $a$ through $2\,\mathrm{k\Omega}$. From node $a$ a $6\,\mathrm{k\Omega}$ resistor goes to ground, and a $1\,\mathrm{k\Omega}$ resistor goes to node $b$. From node $b$ two $4\,\mathrm{k\Omega}$ resistors go to ground. Find the source current, $v_a$ and $v_b$.

```text
        2k      a     1k      b
   +---[==]-----o----[==]-----o--------+
   |            |             |        |
  (+) 12 V     [ ] 6k        [ ] 4k   [ ] 4k
  (-)          [ ]           [ ]      [ ]
   |            |             |        |
   +------------o-------------o--------+
```
::: solution
Start at the end farthest from the source. The two $4\,\mathrm{k\Omega}$ resistors in parallel make $2\,\mathrm{k\Omega}$, in series with $1\,\mathrm{k\Omega}$ this is $3\,\mathrm{k\Omega}$, in parallel with $6\,\mathrm{k\Omega}$ it is $2\,\mathrm{k\Omega}$, and adding the first $2\,\mathrm{k\Omega}$ gives $R_{\text{eq}} = 4\,\mathrm{k\Omega}$.

The source current is $12/4 = 3\,\mathrm{mA}$. Then $v_a = 12 - 2\times3 = 6\,\mathrm V$. The $6\,\mathrm{k\Omega}$ resistor takes $1\,\mathrm{mA}$, so $2\,\mathrm{mA}$ goes on towards $b$, and $v_b = 6 - 1\times2 = 4\,\mathrm V$. Each $4\,\mathrm{k\Omega}$ resistor carries $1\,\mathrm{mA}$, and $1 + 1 = 2\,\mathrm{mA}$.

In this circuit, are the $2\,\mathrm{k\Omega}$ and the $1\,\mathrm{k\Omega}$ resistors in series? No: at node $a$ a third resistor takes part of the current. They share a node, but not a current.
:::
:::

::: quiz
Two resistors share a node, and a third resistor is also connected to that node. Are the first two in series?
- [ ] Yes, they are joined end to end
- [x] No, unless the third one carries no current
- [ ] Yes, if their resistances are equal
- [ ] They are in parallel
::: solution
Series means *the same current*. The third resistor takes some of the current at the shared node, so in general the first two carry different currents. If the far end of the third resistor is left unconnected, no current flows in it, and the first two are again in series. They would be in parallel only if *both* ends of each were joined.
:::
:::

## Voltage and current dividers

Two special cases occur so often that their results are worth knowing by heart.

::: proposition Voltage divider {#prop-vdiv}
If $R_1$ and $R_2$ are in series across a voltage $V$, the voltage across $R_2$ is

$$
V_2 = V\,\frac{R_2}{R_1 + R_2}.
$$ {#eq-vdiv}

This requires that the *same current* flows in $R_1$ and $R_2$: nothing else may draw current from the node between them.
:::

::: proof
The current is $I = V/(R_1 + R_2)$, and $V_2 = R_2I$.
:::

The voltage divides *in proportion to* the resistances, the larger resistance taking the larger share. A volume control is a divider whose ratio is set by turning a knob.

::: example Choosing a divider {#ex-vdiv}
Design a divider that gives $3.33\,\mathrm V$ (one third) from a $10\,\mathrm V$ supply, with $R_2 = 1\,\mathrm{k\Omega}$ as the lower resistor. If both resistors have a tolerance of $\pm5\%$, in what range can the output lie?
::: solution
We need $R_2/(R_1 + R_2) = 1/3$, so $R_1 + R_2 = 3R_2$ and $R_1 = 2R_2 = 2\,\mathrm{k\Omega}$. Only the ratio matters for the output voltage. The absolute values decide the current, here $10/3 = 3.33\,\mathrm{mA}$.

The output is largest when $R_2$ is at its upper limit and $R_1$ at its lower limit: $10\times1.05/(1.05 + 1.90) = 3.56\,\mathrm V$. The smallest value is $10\times0.95/(0.95 + 2.10) = 3.11\,\mathrm V$. So the output can be off by almost $7\%$ in either direction. When this matters one uses $1\%$ or $0.1\%$ resistors.
:::
:::

::: warning A load changes a divider {#warn-loading}
Equation [[#eq-vdiv]] is valid only for an *unloaded* divider. A load $R_L$ connected to the output is in parallel with $R_2$, so the lower resistance becomes $R_2\parallel R_L < R_2$ and the output voltage drops. The divider above, with $2\,\mathrm{k\Omega}$ and $1\,\mathrm{k\Omega}$ across $10\,\mathrm V$, gives $3.33\,\mathrm V$ unloaded, $3.13\,\mathrm V$ with a load of $10\,\mathrm{k\Omega}$, and only $2\,\mathrm V$ with a load of $1\,\mathrm{k\Omega}$. A rule of thumb: the load should be at least ten times larger than $R_2$, which keeps the error below $10\%$.
:::

::: widget plot
f: 10*(R*x/(R + x))/(2*R + R*x/(R + x))
x: 0, 20
y: 0, 4
sliders: R=1:0.2:5:0.1
hlines: 3.3333
labels: V_{\text{out}}\ \text{(V)}
caption: Output voltage of a divider with $R_1 = 2R$ and $R_2 = R$ across $10\,\mathrm V$, against the load resistance in kilohms. The dashed line is the unloaded value, $3.33\,\mathrm V$. A large load resistance leaves the output almost unchanged. Make $R$ larger and the curve sags: a divider of large resistors wastes less current but is more easily disturbed. Every divider design is a compromise between the two.
:::

::: example Designing a divider for a varying load {#ex-loaddesign}
A circuit needs $5\,\mathrm V$, within $\pm0.25\,\mathrm V$, and draws a current that varies between $0$ and $0.5\,\mathrm{mA}$. Only a $12\,\mathrm V$ supply is available. Choose $R_1$ and $R_2$, and comment on the result.
::: solution
Let $V$ be the output voltage and $I_L$ the load current. KCL at the output is $(12 - V)/R_1 = V/R_2 + I_L$, and solving for $V$,

$$
V = 12\,\frac{R_2}{R_1 + R_2} - I_L\,(R_1\parallel R_2).
$$

The first term is the unloaded output, and the second is a drop proportional to the load current. The variation between no load and full load, $0.5\,\mathrm{mA}\times(R_1\parallel R_2)$, may be at most $0.5\,\mathrm V$, so $R_1\parallel R_2 \le 1\,\mathrm{k\Omega}$.

Try the standard values $R_1 = 1.6\,\mathrm{k\Omega}$ and $R_2 = 1.2\,\mathrm{k\Omega}$. Unloaded: $12\times1.2/2.8 = 5.14\,\mathrm V$. Also $R_1\parallel R_2 = 0.686\,\mathrm{k\Omega}$, so at full load $V = 5.14 - 0.34 = 4.80\,\mathrm V$. Both values are inside the limits $4.75$ to $5.25\,\mathrm V$ (with ideal parts; tolerances use up what margin is left).

The price: the divider itself draws $12/2.8 = 4.3\,\mathrm{mA}$ even without a load and dissipates $51\,\mathrm{mW}$, to supply at most $2.4\,\mathrm{mW}$ to the load. Dividers are fine for producing reference *signals*, but poor *power supplies*. A voltage regulator is the proper part for this job.
:::
:::

::: proposition Current divider {#prop-cdiv}
If $R_1$ and $R_2$ are in parallel and the total current is $I$, the current in $R_1$ is

$$
I_1 = I\,\frac{R_2}{R_1 + R_2} = I\,\frac{G_1}{G_1 + G_2}.
$$ {#eq-cdiv}
:::

::: proof
The common voltage is $V = I\,R_1R_2/(R_1 + R_2)$, and $I_1 = V/R_1$.
:::

The *opposite* resistor is in the numerator, so the larger current flows through the smaller resistance. The form with conductances has the same pattern as the voltage divider, and it extends at once to more than two branches: $I_k = I\,G_k/\sum_j G_j$. The form with $R_2$ in the numerator does *not* extend; for three parallel resistors use conductances, or find the common voltage first.

::: example Splitting a current between two branches {#ex-cdiv}
A $20\,\mathrm V$ source is connected to $4\,\mathrm{k\Omega}$ and $6\,\mathrm{k\Omega}$ in parallel. Find the total current, and use the current divider to find the current in each branch.
::: solution
$R_{\text{eq}} = 24/10 = 2.4\,\mathrm{k\Omega}$ and $I = 20/2.4 = 8.33\,\mathrm{mA}$. Then

$$
I_{4\mathrm k} = 8.33\times\frac{6}{10} = 5\,\mathrm{mA}, \qquad I_{6\mathrm k} = 8.33\times\frac{4}{10} = 3.33\,\mathrm{mA}.
$$

Ohm's law gives the same directly, $20/4 = 5\,\mathrm{mA}$ and $20/6 = 3.33\,\mathrm{mA}$. With a voltage source across the branches the direct way is shorter. The divider is useful when the *total current* is what you know.
:::
:::

::: quiz
A current of $12\,\mathrm{mA}$ divides between $3\,\mathrm{k\Omega}$ and $6\,\mathrm{k\Omega}$ in parallel. How much flows in the $3\,\mathrm{k\Omega}$ resistor?
- [x] $8\,\mathrm{mA}$
- [ ] $4\,\mathrm{mA}$
- [ ] $6\,\mathrm{mA}$
- [ ] $12\,\mathrm{mA}$
::: solution
$I = 12\times6/(3 + 6) = 8\,\mathrm{mA}$: the opposite resistor goes in the numerator. The $6\,\mathrm{k\Omega}$ resistor carries the remaining $4\,\mathrm{mA}$. Twice the resistance, half the current. Check the common voltage: $3\times8 = 24\,\mathrm V$ and $6\times4 = 24\,\mathrm V$.
:::
:::

::: application Meters are part of the circuit {#app-meters}
An ideal voltmeter is an open circuit, and an ideal ammeter is a short circuit. Real ones are neither. A digital voltmeter has an input resistance of typically $10\,\mathrm{M\Omega}$. Two $1\,\mathrm{M\Omega}$ resistors across $10\,\mathrm V$ give exactly $5\,\mathrm V$ at their junction, but connect the meter and the lower resistance becomes $1\parallel10 = 0.909\,\mathrm{M\Omega}$, so the display shows $10\times0.909/1.909 = 4.76\,\mathrm V$. The meter is correct: that *is* the voltage while it is connected. In high-resistance circuits, always ask what the instrument does to the quantity it measures.
:::

## When series and parallel are not enough

Not every network can be reduced by series and parallel steps. The simplest example is the **bridge**:

```text
                 o t  (12 V)
                / \
        30 ohm /   \ 60 ohm
              /     \
           A o--10---o B
              \     /
        17 ohm \   / 24 ohm
                \ /
                 o gnd
```

Look for two resistors in series: there are none, since every node has three resistors. Look for two in parallel: there are none either. We need one more tool. It replaces a triangle of resistors by a star.

::: theorem Wye–delta transformation {#thm-wyedelta}
Let three terminals $1$, $2$, $3$ be connected by a **delta** (Δ) of resistors $R_{12}$, $R_{23}$, $R_{31}$. At its terminals the delta is equivalent to a **wye** (Y) in which terminal $k$ is connected through $R_k$ to a common centre point, with

$$
R_1 = \frac{R_{12}R_{31}}{R_{12} + R_{23} + R_{31}}, \qquad R_2 = \frac{R_{12}R_{23}}{R_{12} + R_{23} + R_{31}}, \qquad R_3 = \frac{R_{23}R_{31}}{R_{12} + R_{23} + R_{31}}.
$$ {#eq-deltawye}

In the other direction, with $S = R_1R_2 + R_2R_3 + R_3R_1$,

$$
R_{12} = \frac{S}{R_3}, \qquad R_{23} = \frac{S}{R_1}, \qquad R_{31} = \frac{S}{R_2}.
$$ {#eq-wyedelta}
:::

::: proof
If the two networks are equivalent, the resistance measured between any two terminals with the third left open must be the same in both. Write $\Sigma = R_{12} + R_{23} + R_{31}$. Between terminals $1$ and $2$ the wye shows $R_1 + R_2$, and the delta shows $R_{12}$ in parallel with $R_{23} + R_{31}$:

$$
R_1 + R_2 = \frac{R_{12}(R_{23} + R_{31})}{\Sigma}, \qquad R_2 + R_3 = \frac{R_{23}(R_{31} + R_{12})}{\Sigma}, \qquad R_3 + R_1 = \frac{R_{31}(R_{12} + R_{23})}{\Sigma}.
$$

Add the first and the third equation and subtract the second. The left side is $2R_1$, and the right side is $2R_{12}R_{31}/\Sigma$. This gives $R_1$, and the others follow by exchanging indices.

For the reverse direction, form the products: $R_1R_2 + R_2R_3 + R_3R_1 = R_{12}R_{23}R_{31}(R_{12} + R_{23} + R_{31})/\Sigma^2 = R_{12}R_{23}R_{31}/\Sigma$. Dividing by $R_3 = R_{23}R_{31}/\Sigma$ gives $R_{12}$.

These three measurements are sufficient because the networks are linear: the terminal behaviour of a linear three-terminal resistive network without sources is fixed by three numbers (see [[circuits-1/network-theorems]]).
:::

Memory aid: each wye resistor is the product of the two delta resistors *adjacent* to its terminal, divided by the sum of all three. For equal resistors, $R_\Delta = 3R_Y$.

::: example An unbalanced bridge {#ex-bridge}
In the bridge drawn above, find the current supplied by the $12\,\mathrm V$ source, the potentials of $A$ and $B$, and the current in the $10\,\Omega$ resistor.
::: solution
The upper triangle $t$–$A$–$B$ is a delta with $R_{tA} = 30$, $R_{tB} = 60$ and $R_{AB} = 10\,\Omega$, whose sum is $100\,\Omega$. The equivalent wye has

$$
R_t = \frac{30\times60}{100} = 18\,\Omega, \qquad R_A = \frac{30\times10}{100} = 3\,\Omega, \qquad R_B = \frac{60\times10}{100} = 6\,\Omega.
$$

Now the circuit can be reduced. From the centre point, $3 + 17 = 20\,\Omega$ and $6 + 24 = 30\,\Omega$ go to ground in parallel, which makes $12\,\Omega$. The total is $18 + 12 = 30\,\Omega$, and the source supplies $12/30 = 0.4\,\mathrm A$.

The centre point is at $0.4\times12 = 4.8\,\mathrm V$, so the branch currents are $4.8/20 = 0.24\,\mathrm A$ and $4.8/30 = 0.16\,\mathrm A$. They flow in the $17\,\Omega$ and $24\,\Omega$ resistors, which were not changed by the transformation:

$$
v_A = 17\times0.24 = 4.08\,\mathrm V, \qquad v_B = 24\times0.16 = 3.84\,\mathrm V, \qquad i_{AB} = \frac{4.08 - 3.84}{10} = 24\,\mathrm{mA}.
$$

Check with KCL at $A$ in the *original* circuit: $(12 - 4.08)/30 = 0.264\,\mathrm A$ enters, and $0.24 + 0.024 = 0.264\,\mathrm A$ leaves.
:::
:::

The bridge is more than an exercise. If no current flows in the middle resistor, then $A$ and $B$ are at the same potential. Each side is then an unloaded divider, and equal outputs require $R_3/(R_1 + R_3) = R_4/(R_2 + R_4)$, where $R_1$ and $R_3$ are the upper and lower resistors on the left and $R_2$ and $R_4$ those on the right. Simplifying,

$$
R_1R_4 = R_2R_3.
$$ {#eq-balancebridge}

This is the **balance condition** of the **Wheatstone bridge**. It does not depend on the supply voltage or on the meter in the middle, which need only be able to detect zero. Hence a bridge can compare resistances very precisely. Strain gauges and pressure sensors are still connected this way: a change of one part in a thousand in one arm of a balanced bridge is easily seen as a departure from zero, whereas it would be lost in the reading of a single resistor.

::: algorithm Solving a resistive circuit by reduction {#alg-reduction}
1. Redraw the circuit so that its nodes are clear. Choose reference directions.
2. Look for resistors in series (same current) and in parallel (same two nodes), beginning far from the source. Replace each group by its equivalent.
3. If nothing can be combined, apply a wye–delta transformation, or change to the systematic methods of [[circuits-1/nodal-mesh]].
4. Find the source current from the final single resistance.
5. Work back through the steps, using the divider formulas, to the voltage and current you want.
6. Check KCL at one node and KVL around one loop that you have not used, or check the power balance.
:::

## Where this leads

Reduction works for circuits with one source and a convenient structure. With several sources, or with a bridge, it becomes clumsy or impossible, and [[circuits-1/nodal-mesh]] gives two methods that always work. In [[circuits-1/network-theorems]] the loaded divider of this lesson returns as the model for *every* linear source, and the term $R_1\parallel R_2$ that appeared in the design example gets a name. The same rules for combinations hold for impedances in [[circuits-2/ac-analysis]].

::: history
Georg Ohm, a schoolteacher in Cologne, measured the currents in wires of different lengths using a thermocouple as a steady source, and published his law in full in 1827 in *Die galvanische Kette, mathematisch bearbeitet*. It was received coolly in Germany at first; recognition came with the Copley Medal of the Royal Society in 1841. Gustav Kirchhoff formulated his two laws in 1845, while still a student at Königsberg. The bridge was described by Samuel Hunter Christie in 1833 and made popular by Charles Wheatstone in 1843; Wheatstone gave Christie the credit, but the circuit has carried his own name ever since. Arthur Kennelly published the wye–delta transformation in 1899.
:::

::: summary
- Ohm's law $v = Ri$ holds with the arrow entering the $+$ terminal. It describes a class of components, not all of them. A uniform wire has $R = \rho L/A$.
- KCL: the currents at a node add up to zero, because a node stores no charge. KVL: the voltages around a loop add up to zero, because they are differences of potentials. Both hold for linear and non-linear elements.
- Series means the same *current*, and resistances add. Parallel means the same *two nodes*, and conductances add; for two resistors, $R_1R_2/(R_1 + R_2)$.
- Voltage divider: $V_2 = V R_2/(R_1 + R_2)$, valid only if no current is drawn from the junction. Current divider: $I_1 = I R_2/(R_1 + R_2)$, with the opposite resistor on top.
- A load in parallel with part of a divider lowers its output. Keep the load at least ten times larger than the resistor it is connected across.
- If no two resistors are in series or parallel, use the wye–delta transformation or a systematic method.
- A bridge is balanced when $R_1R_4 = R_2R_3$, whatever the supply voltage.
:::

## Exercises

::: exercise Series combination {level=1 check="14"}
Three resistors of $2\,\Omega$, $4\,\Omega$ and $8\,\Omega$ are connected in series. What is the total resistance, in ohms?
::: solution
The same current flows in all three, so the resistances add: $2 + 4 + 8 = 14\,\Omega$.
:::
:::

::: exercise Parallel combination of two {level=1 check="2.4"}
Find the equivalent resistance, in ohms, of $4\,\Omega$ in parallel with $6\,\Omega$.
::: solution
$R_{\text{eq}} = \dfrac{4\times6}{4 + 6} = 2.4\,\Omega$, which is smaller than either resistor, as it must be.
:::
:::

::: exercise Unloaded voltage divider {level=1 check="10/3"}
A $10\,\mathrm V$ source is connected to a divider with $2\,\mathrm{k\Omega}$ at the top and $1\,\mathrm{k\Omega}$ at the bottom. What is the open-circuit output voltage?
::: solution
$V_{\text{out}} = 10\times\dfrac{1}{2 + 1} = 3.33\,\mathrm V$.
:::
:::

::: exercise Parallel combination of three {level=1 check="1.5"}
Two $6\,\Omega$ resistors are in parallel, and the combination is in parallel with a $3\,\Omega$ resistor. What is the total resistance, in ohms?
::: solution
Two equal resistors in parallel give half: $3\,\Omega$. Again in parallel with $3\,\Omega$: $1.5\,\Omega$. With conductances: $1/6 + 1/6 + 1/3 = 2/3\,\mathrm S$, so $R = 1.5\,\Omega$.
:::
:::

::: exercise A series circuit {level=2 check="15"}
A $20\,\mathrm V$ source feeds $5\,\mathrm{k\Omega}$ in series with $15\,\mathrm{k\Omega}$. Find the current, and the voltage across the $15\,\mathrm{k\Omega}$ resistor. Enter the voltage in volts.
::: solution
$I = 20/20 = 1\,\mathrm{mA}$, and $V_{15\mathrm k} = 15\times1 = 15\,\mathrm V$. The other resistor has $5\,\mathrm V$, and $15 + 5 = 20\,\mathrm V$. The voltages are in the ratio $3:1$ of the resistances.
:::
:::

::: exercise Power in a branch {level=2 check="0.024"}
In the network of [[#ex-reduce]], what power does the $6\,\mathrm{k\Omega}$ resistor absorb, in watts? Which resistor of that network absorbs the most?
::: solution
$p = i^2R = (2\times10^{-3})^2(6\times10^3) = 0.024\,\mathrm W = 24\,\mathrm{mW}$. The $4\,\mathrm{k\Omega}$ resistor absorbs $16\,\mathrm{mW}$ and the $10\,\mathrm{k\Omega}$ resistor $20^2/10 = 40\,\mathrm{mW}$, the most. Check: the source delivers $20\times4 = 80\,\mathrm{mW} = 24 + 16 + 40$.
:::
:::

::: exercise A resistor for an LED {level=2 check="300"}
A light-emitting diode has a nearly constant voltage of $2.0\,\mathrm V$ when it conducts. It is to carry $10\,\mathrm{mA}$ from a $5\,\mathrm V$ supply. What series resistance is needed, in ohms, and what power do the resistor and the diode absorb?
::: hint
Use KVL to find the voltage across the resistor. Ohm's law does *not* apply to the diode.
:::
::: solution
KVL: the resistor has $5 - 2 = 3\,\mathrm V$, so $R = 3/0.010 = 300\,\Omega$. The resistor absorbs $3\times10 = 30\,\mathrm{mW}$ and the diode $2\times10 = 20\,\mathrm{mW}$; the supply delivers $50\,\mathrm{mW}$. KVL and KCL hold although the diode is not ohmic.
:::
:::

::: exercise Sizing a divider {level=2 check="2000"}
A $9\,\mathrm V$ supply is to be divided to give $3\,\mathrm V$ at an unloaded output, with a lower resistor of $1\,\mathrm{k\Omega}$. What upper resistor is required, in ohms? What does the output become if a $2\,\mathrm{k\Omega}$ load is connected?
::: solution
$R_2/(R_1 + R_2) = 1/3$ gives $R_1 = 2R_2 = 2000\,\Omega$. With the load, the lower resistance is $1\parallel2 = 0.667\,\mathrm{k\Omega}$, and the output is $9\times0.667/2.667 = 2.25\,\mathrm V$, a quarter less.
:::
:::

::: exercise Current divider {level=2 check="6e-3"}
A total current of $9\,\mathrm{mA}$ flows into $2\,\mathrm{k\Omega}$ in parallel with $4\,\mathrm{k\Omega}$. What is the current in the $2\,\mathrm{k\Omega}$ resistor, in amperes?
::: solution
$I = 9\times\dfrac{4}{2 + 4} = 6\,\mathrm{mA}$. The $4\,\mathrm{k\Omega}$ resistor carries $3\,\mathrm{mA}$. Both have $12\,\mathrm V$ across them.
:::
:::

::: exercise A mixed network {level=2 check="0.0225"}
A $30\,\mathrm V$ source feeds $5\,\mathrm{k\Omega}$ in series with two $10\,\mathrm{k\Omega}$ resistors in parallel. Find the source current and the power in each resistor. Enter the power of one $10\,\mathrm{k\Omega}$ resistor, in watts.
::: solution
The parallel pair is $5\,\mathrm{k\Omega}$, so the total is $10\,\mathrm{k\Omega}$ and $I = 3\,\mathrm{mA}$. It divides equally, $1.5\,\mathrm{mA}$ in each $10\,\mathrm{k\Omega}$ resistor, with $15\,\mathrm V$ across them. Each absorbs $15\times1.5 = 22.5\,\mathrm{mW}$, and the $5\,\mathrm{k\Omega}$ resistor absorbs $5\times3^2 = 45\,\mathrm{mW}$. The sum is $90\,\mathrm{mW} = 30\,\mathrm V\times3\,\mathrm{mA}$.
:::
:::

::: exercise Two lamps in series {level=3}
Two lamps are marked $60\,\mathrm W$, $230\,\mathrm V$ and $25\,\mathrm W$, $230\,\mathrm V$. Treat them as constant resistances. (a) Find the resistances. (b) Which one is brighter if they are connected in *series* to $230\,\mathrm V$? Find both powers. (c) A real filament has a much lower resistance when it is cold. Does this make the difference in (b) larger or smaller?
::: hint
In series the current is common, so compare $i^2R$.
:::
::: solution
(a) $R = V^2/P$: $R_{60} = 230^2/60 = 882\,\Omega$ and $R_{25} = 230^2/25 = 2116\,\Omega$. The weaker lamp has the larger resistance.

(b) $I = 230/(882 + 2116) = 76.7\,\mathrm{mA}$. The powers are $P_{60} = (0.0767)^2(882) = 5.2\,\mathrm W$ and $P_{25} = (0.0767)^2(2116) = 12.5\,\mathrm W$. The $25\,\mathrm W$ lamp is brighter. In parallel the order is the usual one.

(c) The $60\,\mathrm W$ lamp runs at less than a tenth of its rated power, so it stays relatively cool and its resistance falls well below $882\,\Omega$, while the other lamp runs at half its rated power and falls less. The larger share of the voltage goes to the $25\,\mathrm W$ lamp, so the difference becomes larger.
:::
:::

::: exercise An infinite ladder {level=3 check="(1+sqrt(5))/2"}
An infinite ladder consists of $1\,\Omega$ series resistors and $1\,\Omega$ shunt resistors: from the input terminal a $1\,\Omega$ resistor leads to a node, from which a $1\,\Omega$ resistor goes to the common wire, and then the same section repeats for ever. Find the input resistance, in ohms.
::: hint
Remove the first section. What does the remaining network look like?
:::
::: solution
What is left after removing the first section is the same infinite ladder, with the same input resistance $R$. So the whole ladder is $1\,\Omega$ in series with the parallel combination of $1\,\Omega$ and $R$:

$$
R = 1 + \frac{R}{1 + R} \quad\Longrightarrow\quad R + R^2 = 1 + 2R \quad\Longrightarrow\quad R^2 - R - 1 = 0.
$$

The positive root is $R = (1 + \sqrt5)/2 = 1.618\,\Omega$, the golden ratio. The negative root has no physical meaning. Finite ladders approach this value quickly: one, two and three sections, each ending in an open circuit, give $2$, $1.667$ and $1.625\,\Omega$.
:::
:::

::: exercise A strain gauge bridge {level=3}
A Wheatstone bridge has a supply $V$ and four arms with equal resistance $R$. One arm, the lower one on the left, is a strain gauge whose resistance changes to $R(1 + x)$ with $\abs x \ll 1$. Nothing is connected between the middle nodes $A$ and $B$. (a) Derive the voltage $v_{AB}$ as a function of $x$. (b) Show that $v_{AB} \approx Vx/4$ for small $x$. (c) Evaluate it for $V = 5\,\mathrm V$, $R = 350\,\Omega$ and a change of $0.7\,\Omega$.
::: solution
(a) Both sides are unloaded dividers:

$$
v_A = V\,\frac{1 + x}{2 + x}, \qquad v_B = \frac V2, \qquad v_{AB} = V\left(\frac{1 + x}{2 + x} - \frac12\right) = V\,\frac{x}{2(2 + x)}.
$$

(b) For $\abs x \ll 1$ the denominator is approximately $4$, so $v_{AB} \approx Vx/4$, proportional to the strain.

(c) $x = 0.7/350 = 0.002$, and $v_{AB} = 5\times0.002/(2\times2.002) = 2.498\,\mathrm{mV}$, against $2.5\,\mathrm{mV}$ from the approximation. The single divider output $v_A$ changes by the same $2.5\,\mathrm{mV}$, but on top of $2.5\,\mathrm V$. The bridge subtracts the large constant part, and what remains can be amplified. The amplifier for it is designed in [[circuits-1/operational-amplifiers]].
:::
:::
