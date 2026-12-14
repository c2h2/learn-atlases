Plug in a phone charger and a great deal happens that you cannot see. Charge moves in the cable, the battery takes in energy, and the charger becomes slightly warm. An electrical engineer looking at the same scene asks four questions. How much charge is moving, and how fast? How much energy does each unit of charge carry? How quickly is energy being transferred? And which parts give energy, and which parts take it? The answers are four quantities, **charge**, **current**, **voltage** and **power**, together with a rule for their signs.

This lesson builds those quantities from scratch. You may have met them in a physics course, but there the emphasis is usually on formulas. Here the emphasis is on two habits that the rest of electrical engineering depends on. The first is to give every current a *reference direction* and every voltage a *reference polarity* before computing anything, so that a minus sign in the answer carries information. The second is to check every result with an energy balance. Most mistakes in a first circuits course are sign mistakes, and these two habits catch nearly all of them.

## What a circuit is

A **circuit** is an interconnection of elements that contains at least one closed path along which charge can flow. A battery, a switch, a lamp and two wires form the simplest useful one:

```text
        a        S           b
   +----o-------o o----------o----+
   |                              |
  (+)                            [ ]
  Vs                             [ ] lamp
  (-)                            [ ]
   |                              |
   +--------------o---------------+
                  c
```

Open the switch and the path is broken, so the current stops everywhere in the loop, not just at the switch. Charge must be able to come back to where it started, which is why every appliance needs two conductors, and why a bird standing on one high-voltage wire is safe.

The drawing is a **schematic**. It shows *what is connected to what*, and nothing about size, position or wire length. The lines are ideal conductors, and all points joined by such lines are electrically the same point, called a **node**. The circuit above has three nodes when the switch is open: $a$, $b$ and $c$.

Each element is a **lumped element**: we describe it only by what can be measured at its terminals, and ignore how the fields are distributed inside it. This is a modelling assumption, and it deserves a precise statement, because all of circuit theory rests on it.

::: remark When the lumped model is valid {#rem-lumped}
Electrical disturbances travel along a cable at a large fraction of the speed of light, typically about $2\times10^8\,\mathrm{m/s}$. If a circuit is so small that this travel time is negligible compared with the time in which the signals change, then at any instant the current entering one terminal of an element equals the current leaving the other, and circuit theory applies. For a signal of frequency $f$, a common rule is that the circuit should be smaller than about a tenth of the wavelength $\lambda = u/f$. At $50\,\mathrm{Hz}$ the wavelength is $4000\,\mathrm{km}$, so a house is tiny. At $1\,\mathrm{GHz}$ it is $20\,\mathrm{cm}$, and a circuit board of $10\,\mathrm{cm}$ is *not* small. The tools for that case belong to [[electromagnetics]].
:::

## Charge and current

### Charge

Charge is the property of matter that produces electric forces. It comes in two kinds, positive and negative; like charges repel and unlike charges attract. The unit is the **coulomb** (C). In a metal the mobile carriers are electrons, each with charge $-e$, where

$$
e = 1.602\times10^{-19}\,\mathrm{C}
$$ {#eq-e}

is the **elementary charge**. Other materials have other carriers: ions in a battery electrolyte or a nerve cell, and in semiconductors both electrons and **holes**, which behave like particles of charge $+e$.

::: definition Electric charge {#def-charge}
**Charge** $q$ is a scalar quantity measured in coulombs. It is *quantised*, occurring in whole multiples of $e$, and *conserved*: the total charge of an isolated system never changes. Charge can be moved from one body to another, but it can be neither created nor destroyed.
:::

One coulomb is the charge of $1/(1.602\times10^{-19}) = 6.24\times10^{18}$ elementary charges. This number is so large that the graininess of charge does not matter in ordinary circuits, and we treat $q(t)$ as a smooth function of time. Conservation is the property that matters most. It will become Kirchhoff's current law.

### Current

What carries signals and energy is charge in motion.

::: definition Electric current {#def-current}
The **electric current** $i(t)$ through a surface, in a chosen reference direction, is the rate at which positive charge crosses the surface in that direction,

$$
i(t) = \frac{\mathrm dq}{\mathrm dt}.
$$ {#eq-current}

The unit is the **ampere** (A), one coulomb per second. The charge that crosses between $t_0$ and $t_1$ is

$$
q = \int_{t_0}^{t_1} i(t)\,\mathrm dt.
$$ {#eq-chargeint}

A current that is constant in time is a **direct current** (DC). A current that varies sinusoidally with time, reversing its direction twice per period, is an **alternating current** (AC).
:::

The definition counts *positive* charge. What if the carriers are electrons? A negative charge that moves to the left leaves the region on the right more positive and the region on the left more negative, exactly as if positive charge had moved to the right. The two descriptions have the same electrical effect. So **conventional current** points in the direction in which positive charge would move, which in a metal is opposite to the motion of the electrons. From here on "current" always means conventional current, and you need the electrons only when you study what happens inside a device.

::: example Current from a time-varying charge {#ex-current}
The charge that has crossed a surface since $t = 0$ is $q(t) = 4t^2 + 2t$ coulombs, with $t$ in seconds. Find the current at $t = 1\,\mathrm s$ and the charge that crosses between $t = 0$ and $t = 1\,\mathrm s$.
::: solution
The current is the derivative, $i(t) = \mathrm dq/\mathrm dt = 8t + 2$ amperes, so $i(1) = 10\,\mathrm A$. The charge crossing in the first second is $q(1) - q(0) = 6 - 0 = 6\,\mathrm C$.

Check by integrating the current: $\int_0^1 (8t + 2)\,\mathrm dt = \left[4t^2 + 2t\right]_0^1 = 6\,\mathrm C$. Notice that the charge is *not* $i(1)\times1\,\mathrm s = 10\,\mathrm C$. The product $q = i\,t$ holds only for a constant current. When the current changes, you must integrate.
:::
:::

In practice a current is often known as a graph, from an oscilloscope or a data sheet. Then the integral in [[#eq-chargeint]] is an area.

::: example Charge as the area under a current graph {#ex-area}
A motor current rises linearly from $0$ to $6\,\mathrm A$ in $2\,\mathrm s$, stays at $6\,\mathrm A$ for $3\,\mathrm s$, and falls linearly to zero in $1\,\mathrm s$. Find the total charge and the average current.
::: solution
Add the areas of a triangle, a rectangle and another triangle:

$$
q = \tfrac12(2)(6) + (3)(6) + \tfrac12(1)(6) = 6 + 18 + 3 = 27\,\mathrm C.
$$

The whole pulse lasts $6\,\mathrm s$, so the average current is $27/6 = 4.5\,\mathrm A$. A battery that supplies this pulse loses the same charge as if it had supplied a steady $4.5\,\mathrm A$ for $6\,\mathrm s$.
:::
:::

::: widget plot
f: if(x<0, 0, if(x<2, 3*x, if(x<5, 6, if(x<6, 6*(6-x), 0)))); if(x<0, 0, if(x<2, 1.5*x^2, if(x<5, 6+6*(x-2), if(x<6, 24+6*(x-5)-3*(x-5)^2, 27))))
x: 0, 7
y: 0, 30
labels: i(t)\ \text{(A)}; q(t)\ \text{(C)}
caption: The motor current of the example and the charge it has delivered, against time in seconds. Read the two curves together: where $i$ is constant, $q$ rises in a straight line; where $i$ is larger, $q$ is steeper; where $i$ returns to zero, $q$ stops changing but does *not* return to zero. The height of $q$ at any time is the area under $i$ up to that time.
:::

### Reference directions

In a circuit with several sources you usually cannot tell in advance which way a current flows. You do not need to. Draw an arrow in either direction, call the current $i$, and compute. If the result is positive, the current flows along the arrow. If it is negative, it flows the other way.

::: warning Choose a reference direction once, then keep it {#warn-conventional}
The arrow is part of the definition of the symbol $i$. A current of $-2\,\mathrm A$ to the right *is* a current of $+2\,\mathrm A$ to the left; both statements are complete and correct. What goes wrong is to turn the arrow around halfway through a calculation because the first number came out negative. Then some equations use the old meaning of $i$ and some the new one. Keep the arrow, keep the minus sign, and interpret the sign at the end.
:::

The same warning explains a common confusion about electrons. If the reference arrow points to the right and the electrons drift to the left, the conventional current is to the right, along the arrow, and $i$ is *positive*.

### How fast does charge actually move?

Suppose a wire of cross-section $A$ contains $n$ free electrons per cubic metre, which drift with average speed $v_d$. In a time $\Delta t$ every electron within a distance $v_d\,\Delta t$ of a cross-section passes through it. Those electrons fill a volume $A\,v_d\,\Delta t$, so their number is $nAv_d\,\Delta t$ and their total charge has the magnitude $\Delta q = neAv_d\,\Delta t$. Dividing by $\Delta t$ gives

$$
i = n e A v_d.
$$ {#eq-drift}

::: example Electrons in a house cable {#ex-drift}
A copper wire of cross-section $1.5\,\mathrm{mm^2}$ carries $10\,\mathrm A$. Copper has $n = 8.5\times10^{28}\,\mathrm{m^{-3}}$ free electrons. Find the drift speed, and the time an electron would need to drift along $5\,\mathrm m$ of cable.
::: solution
From [[#eq-drift]],

$$
v_d = \frac{i}{neA} = \frac{10}{(8.5\times10^{28})(1.602\times10^{-19})(1.5\times10^{-6})} = 4.9\times10^{-4}\,\mathrm{m/s},
$$

about half a millimetre per second. To travel $5\,\mathrm m$ takes $5/(4.9\times10^{-4}) \approx 1.02\times10^4\,\mathrm s$, or $2.8$ hours. (With $50\,\mathrm{Hz}$ AC the electrons do not travel at all; they oscillate about a fixed position.)
:::
:::

And yet the lamp lights at once. The reason is that the wire is full of electrons already. Closing the switch launches an electromagnetic disturbance that travels along the cable at about $2\times10^8\,\mathrm{m/s}$, covering $5\,\mathrm m$ in $25\,\mathrm{ns}$, and it sets all the electrons drifting almost simultaneously. A full garden hose behaves in the same way: water leaves the far end as soon as you open the tap, although the water at the tap needs a while to get there.

::: quiz
A battery supplies a constant $2\,\mathrm A$ for $30$ seconds. How much charge passes through it, and about how many electrons is that?
- [x] $60\,\mathrm C$, about $3.7\times10^{20}$ electrons
- [ ] $60\,\mathrm C$, about $6.2\times10^{19}$ electrons
- [ ] $15\,\mathrm C$, about $9.4\times10^{19}$ electrons
- [ ] $1800\,\mathrm C$, about $1.1\times10^{22}$ electrons
::: solution
The current is constant, so $q = it = 2\times30 = 60\,\mathrm C$. Dividing by the elementary charge gives $60/(1.602\times10^{-19}) = 3.7\times10^{20}$ electrons. Fifteen coulombs comes from dividing by $i$ instead of multiplying, and $1800\,\mathrm C$ from confusing seconds with minutes.
:::
:::

## Voltage and energy

A charge in an electric field experiences a force, so energy is exchanged whenever it moves. Voltage measures this energy per unit of charge.

::: definition Voltage {#def-voltage}
The **voltage** $v_{AB}$ between two points $A$ and $B$ is the energy per unit charge given up by positive charge in moving from $A$ to $B$,

$$
v_{AB} = \frac{\mathrm dw}{\mathrm dq}.
$$ {#eq-voltage}

The unit is the **volt** (V), one joule per coulomb. If $v_{AB} > 0$, point $A$ is at the higher potential, and positive charge loses energy in going from $A$ to $B$. Voltage is also called **potential difference**.
:::

Height in a gravitational field is the right picture. A mass that falls from a shelf to the floor gives up an amount of energy that depends on the height *difference*, not on the path. Similarly $v_{AB}$ depends only on the two points. Three consequences follow at once.

- **Voltage needs two points.** "The voltage at $A$" has no meaning until a second point is named. Usually one node is chosen as the common reference, called **ground**, and $v_A$ is shorthand for the voltage between $A$ and ground.
- **Reversing the points reverses the sign.** $v_{BA} = -v_{AB}$: what is lost on the way down is gained on the way up.
- **Voltages are differences of potentials.** If $v_A$ and $v_B$ are measured from the same ground, then $v_{AB} = v_A - v_B$.

On a schematic, a voltage is marked by a $+$ and a $-$ beside an element. These marks are a *reference polarity*, the counterpart of the current arrow. They say "the symbol $v$ means the potential at $+$ minus the potential at $-$". They do not claim that the $+$ end is really the higher one; if it is not, $v$ is negative.

::: example Three nodes and a reference {#ex-potentials}
Measured from ground, three nodes of a circuit are at $v_A = 9\,\mathrm V$, $v_B = 4\,\mathrm V$ and $v_C = -1.5\,\mathrm V$. Find $v_{AB}$, $v_{BC}$ and $v_{CA}$. What changes if node $C$ is chosen as ground instead?
::: solution
$$
v_{AB} = 9 - 4 = 5\,\mathrm V, \qquad v_{BC} = 4 - (-1.5) = 5.5\,\mathrm V, \qquad v_{CA} = -1.5 - 9 = -10.5\,\mathrm V.
$$

Their sum is $5 + 5.5 - 10.5 = 0$. That is no accident: going from $A$ to $B$ to $C$ and back to $A$ returns the charge to its original potential.

If $C$ becomes the reference, every node potential increases by $1.5\,\mathrm V$, giving $v_A = 10.5\,\mathrm V$, $v_B = 5.5\,\mathrm V$ and $v_C = 0$. The *differences* $v_{AB}$, $v_{BC}$ and $v_{CA}$ do not change. Ground is a bookkeeping choice, like measuring altitude from sea level rather than from the street.
:::
:::

::: intuition "Through" and "across" {#int-through}
Current flows *through* an element; voltage appears *across* it. To measure a current you must break the circuit and insert the ammeter, so that the charge passes through the meter. To measure a voltage you touch two points with the voltmeter and leave the circuit intact. If you ever write "the voltage through the resistor", stop and rephrase, because the wrong preposition usually hides a wrong idea.
:::

## Power and the passive sign convention

### Power is voltage times current

Combining the two definitions gives the most useful product in electrical engineering. In a time $\mathrm dt$ the charge $\mathrm dq = i\,\mathrm dt$ passes through the element, and it gives up the energy $\mathrm dw = v\,\mathrm dq$. Hence, by the chain rule,

$$
p = \frac{\mathrm dw}{\mathrm dt} = \frac{\mathrm dw}{\mathrm dq}\,\frac{\mathrm dq}{\mathrm dt} = v\,i.
$$ {#eq-power}

::: definition Power and energy {#def-power}
The **power** $p$ of an element is the rate at which it exchanges energy with the rest of the circuit, $p = vi$. The unit is the **watt** (W), one joule per second. The energy exchanged between $t_0$ and $t_1$ is

$$
w = \int_{t_0}^{t_1} p(t)\,\mathrm dt = \int_{t_0}^{t_1} v(t)\,i(t)\,\mathrm dt,
$$ {#eq-energy}

in joules. Electricity is sold in **kilowatt-hours**: $1\,\mathrm{kWh} = 1000\,\mathrm W\times3600\,\mathrm s = 3.6\,\mathrm{MJ}$.
:::

But does the element *receive* the energy or *give* it? That depends on how the arrow and the polarity marks have been drawn. Charge that goes from the $+$ terminal through the element to the $-$ terminal drops by $v$ in potential, and the energy it loses is received by the element. This observation fixes the convention.

::: intuition The passive sign convention {#psc}
Draw the current arrow so that it **enters the terminal marked $+$**. With this choice,

$$
p = +vi \quad\text{is the power absorbed by the element.}
$$

A positive $p$ means that the element takes energy from the circuit (a resistor, a lamp, a battery being charged). A negative $p$ means that it delivers energy (a battery in use, a generator, a solar cell). If the arrow has been drawn *leaving* the $+$ terminal, the absorbed power is $p = -vi$.
:::

```text
     i -->                       i <--
   o------[ element ]------o   o------[ element ]------o
      +       v       -           +       v       -

    arrow enters +:             arrow leaves +:
    absorbed power = +v i       absorbed power = -v i
```

The convention is called *passive* because passive elements, those that can only consume or store energy, then come out with natural signs: a resistor always has $p \ge 0$.

::: example Power in a resistor {#ex-resistor}
A $4.7\,\mathrm{k\Omega}$ resistor has $5\,\mathrm V$ across it. Find the current, the power it dissipates and the energy released in five minutes. (A resistor obeys Ohm's law $v = Ri$, which the next lesson discusses in detail.)
::: solution
With the arrow entering the $+$ terminal, $i = v/R = 5/4700 = 1.064\times10^{-3}\,\mathrm A = 1.064\,\mathrm{mA}$. The absorbed power is

$$
p = vi = (5)(1.064\times10^{-3}) = 5.32\,\mathrm{mW},
$$

which is positive, as it must be for a resistor. In $5\times60 = 300\,\mathrm s$ the resistor converts $w = pt = 5.32\times10^{-3}\times300 = 1.60\,\mathrm J$ into heat.
:::
:::

::: example Energy delivered by a battery {#ex-battery}
A $12\,\mathrm V$ car battery supplies $2\,\mathrm A$ for $5$ hours. Find the power it delivers, the energy it loses and the charge that passes through it.
::: solution
In normal use the current *leaves* the $+$ terminal of a battery, so the absorbed power is $-vi = -24\,\mathrm W$: the battery delivers $24\,\mathrm W$. In $5\times3600 = 18\,000\,\mathrm s$ it loses

$$
w = 24\times18\,000 = 4.32\times10^5\,\mathrm J = 432\,\mathrm{kJ}.
$$

The charge is $2\times18\,000 = 36\,000\,\mathrm C$. Battery makers prefer **ampere-hours**: $2\,\mathrm A\times5\,\mathrm h = 10\,\mathrm{Ah}$. Multiplying by the voltage gives the energy in watt-hours, $10\,\mathrm{Ah}\times12\,\mathrm V = 120\,\mathrm{Wh}$, and $120\times3600 = 432\,000\,\mathrm J$, in agreement. An ampere-hour is a unit of *charge*; only together with a voltage does it tell you an energy.
:::
:::

When voltage and current change with time, the power changes too, and it can even change sign.

::: example Energy from a decaying voltage and current {#ex-decay}
For $t \ge 0$ the voltage across an element is $v(t) = 10e^{-500t}\,\mathrm V$, and the current entering its $+$ terminal is $i(t) = 2e^{-500t}\,\mathrm{mA}$. Find the absorbed power and the total energy absorbed from $t = 0$ onwards.
::: solution
$p(t) = vi = 20\,e^{-1000t}\,\mathrm{mW}$. The exponents add, so the power decays twice as fast as the voltage. The total energy is

$$
w = \int_0^\infty 0.020\,e^{-1000t}\,\mathrm dt = \frac{0.020}{1000} = 20\times10^{-6}\,\mathrm J = 20\,\mathrm{\mu J}.
$$

The power is positive at every instant, so the element absorbs all the time. The ratio $v/i = 5\,\mathrm{k\Omega}$ is constant: the element could simply be a resistor. Voltages and currents of exactly this form appear in [[circuits-1/first-order-circuits]].
:::
:::

::: widget plot
f: 10*cos(x); 4*cos(x - phi); 40*cos(x)*cos(x - phi)
x: 0, 4pi
y: -42, 42
sliders: phi=0.6:0:3.14:0.02
labels: v\ \text{(V)}; i\ \text{(A)}; p = vi\ \text{(W)}
piticks: true
caption: A sinusoidal voltage, a current shifted by the angle $\varphi$, and their product, the absorbed power. With $\varphi = 0$ the power is never negative: the element is a pure absorber, like a resistor. Increase $\varphi$ and the power dips below zero for part of each cycle, when the element returns energy to the circuit. At $\varphi = \pi/2$ it returns everything it takes, as ideal capacitors and inductors do, and near $\varphi = \pi$ the element is a source.
:::

### Power balance

Energy is conserved, so whatever some elements of a circuit deliver, the others must absorb at the same instant.

::: theorem Conservation of power {#thm-balance}
In any circuit, at every instant, the sum of the absorbed powers of all the elements, with signs according to the passive convention, is zero:

$$
\sum_k v_k\,i_k = 0.
$$ {#eq-balance}

Equivalently, the total power delivered equals the total power absorbed.
:::

::: proof
Choose a ground node. Let element $k$ be connected from node $a_k$ (its $+$ terminal, which the current enters) to node $b_k$. Its voltage is the difference of node potentials, $v_k = v_{a_k} - v_{b_k}$, so

$$
\sum_k v_k i_k = \sum_k \left(v_{a_k} i_k - v_{b_k} i_k\right).
$$

Collect the terms that contain the potential $v_n$ of one particular node $n$. An element whose current leaves the node contributes $+v_n i_k$, and one whose current enters it contributes $-v_n i_k$. Together they give $v_n\times(\text{currents leaving } n - \text{currents entering } n)$. A node cannot store charge, so the bracket is zero for every node, and hence the whole sum is zero.
:::

This result, known in its general form as **Tellegen's theorem**, makes no assumption about what the elements are. It is the best check of a finished circuit calculation that exists: compute all the powers, add them, and look for zero.

::: example A power balance with a battery being charged {#ex-balance}
In the circuit below, a source $E_1$ and an element $E_2$ are in series, and they feed the elements $E_3$ and $E_4$ in parallel. The measured values are $12\,\mathrm V$ across $E_1$, $4\,\mathrm V$ across $E_2$ and $8\,\mathrm V$ across both $E_3$ and $E_4$. The current in $E_1$ and $E_2$ is $3\,\mathrm A$, in $E_3$ it is $1\,\mathrm A$ and in $E_4$ it is $2\,\mathrm A$. Find the power of each element and check the balance.

```text
          3 A -->     +  4 V  -
      +--------------[   E2   ]-------+-----------+
      |                               |           |
    + |                             + | 1 A |   + | 2 A |
  [ E1 ] 12 V                     [ E3 ]    v [ E4 ]    v
    - |                             - | 8 V     - | 8 V
      |                               |           |
      +-------------------------------+-----------+
```
::: solution
The current of $3\,\mathrm A$ leaves the $+$ terminal of $E_1$, so $p_1 = -(12)(3) = -36\,\mathrm W$. In the other three elements the current enters the $+$ terminal:

$$
p_2 = (4)(3) = 12\,\mathrm W, \qquad p_3 = (8)(1) = 8\,\mathrm W, \qquad p_4 = (8)(2) = 16\,\mathrm W.
$$

The sum is $-36 + 12 + 8 + 16 = 0$, as [[#thm-balance]] requires. Nothing in the calculation told us what the elements are. $E_4$ might well be an $8\,\mathrm V$ battery: the current enters its $+$ terminal, so it is absorbing $16\,\mathrm W$, which means it is being charged. A battery is not always a source of power, and the sign of $p$ tells you which role it is playing.
:::
:::

::: quiz
An element has $v = 4\,\mathrm V$ and $i = -3\,\mathrm A$, where the arrow of $i$ enters the $+$ terminal. Is it absorbing or delivering power, and how much?
- [ ] Absorbing $12\,\mathrm W$
- [x] Delivering $12\,\mathrm W$
- [ ] Absorbing $7\,\mathrm W$
- [ ] The question cannot be answered without knowing what the element is
::: solution
The arrow enters the $+$ terminal, so the absorbed power is $p = vi = (4)(-3) = -12\,\mathrm W$. A negative absorbed power means that the element delivers $12\,\mathrm W$. Positive charge is really moving through the element from $-$ to $+$, being raised in potential, which is what a source does. You never need to know what is inside the element.
:::
:::

## Ideal sources

Something has to push the charge around the loop. Circuit theory describes it by two idealised elements, and by controlled versions of both.

::: definition Independent and dependent sources {#def-source}
An ideal **independent voltage source** maintains a specified voltage $v_s(t)$ between its terminals, *whatever the current through it*. An ideal **independent current source** maintains a specified current $i_s(t)$, *whatever the voltage across it*.

A **dependent** (or **controlled**) source does the same, except that its value is set by a voltage or current elsewhere in the circuit. There are four types: voltage-controlled voltage source ($v = \mu v_x$), current-controlled voltage source ($v = r i_x$), voltage-controlled current source ($i = g v_x$) and current-controlled current source ($i = \beta i_x$). The gains $\mu$ and $\beta$ are pure numbers, $r$ is in ohms, and $g$ in siemens. Independent sources are drawn as circles, dependent sources as diamonds.
:::

Notice what each source leaves open. A voltage source fixes its voltage and says nothing about its current, which is decided by the rest of the circuit. A $12\,\mathrm V$ source may deliver $1\,\mathrm{mA}$, deliver $100\,\mathrm A$, or absorb power while being charged. Likewise the voltage across a current source is whatever the rest of the circuit makes it, and it is *not* zero in general. Forgetting this is one of the most common errors in the next two lessons.

Some connections of ideal sources are contradictory. Two ideal voltage sources of $9\,\mathrm V$ and $12\,\mathrm V$ cannot be connected in parallel, since the same pair of nodes cannot have two different voltages. Two ideal current sources of different values cannot be connected in series. An ideal voltage source may not be short-circuited, and an ideal current source may not be left open. If you try any of these with real parts, something gives way, usually with smoke, because the non-ideal properties take over.

No real source is ideal. The voltage of a real battery falls as the current increases, as though a small resistance were in series with an ideal source. We meet that model in [[circuits-1/network-theorems]]. The ideal source is a good approximation as long as the current stays well below what the device can supply.

Dependent sources are not things you can buy. They are models of devices in which one quantity controls another, above all transistors and amplifiers.

::: example A dependent source as a model of a transistor {#ex-dependent}
In a bipolar transistor the collector current is approximately proportional to the much smaller base current, so it can be modelled by a current-controlled current source $i_C = \beta i_B$ with $\beta = 150$. The base current is $i_B = 20\,\mathrm{\mu A}$. The collector is connected to a $10\,\mathrm V$ supply through a $2\,\mathrm{k\Omega}$ resistor, and the emitter is at ground. Find the collector current, the voltage $v_{CE}$ across the dependent source, and the power of the source, the resistor and the supply.
::: solution
The collector current is $i_C = 150\times20\,\mathrm{\mu A} = 3\,\mathrm{mA}$. It flows through the resistor, where the voltage drop is $(2\,\mathrm{k\Omega})(3\,\mathrm{mA}) = 6\,\mathrm V$. What is left of the $10\,\mathrm V$ is across the dependent source: $v_{CE} = 10 - 6 = 4\,\mathrm V$.

The current enters the $+$ terminal of the dependent source, so it *absorbs* $p = (4)(3\,\mathrm{mA}) = 12\,\mathrm{mW}$. The resistor absorbs $(6)(3\,\mathrm{mA}) = 18\,\mathrm{mW}$, and the supply delivers $(10)(3\,\mathrm{mA}) = 30\,\mathrm{mW}$. The balance is $12 + 18 - 30 = 0$. The word "source" in "dependent source" refers to the way its value is set, not to the direction of the energy: this transistor is heated by the supply.
:::
:::

## Conservation laws for circuits

Two facts used in this lesson are important enough to have their own names. A node cannot store charge, so the currents entering it must equal the currents leaving it. And a charge carried once around a closed path returns to the same potential, so the voltages around the path add up to zero, as in [[#ex-potentials]]:

$$
\sum_{\text{node}} i_k = 0, \qquad \sum_{\text{loop}} v_k = 0.
$$

These are **Kirchhoff's current law** and **Kirchhoff's voltage law**. They follow from the lumped-element model alone and hold for elements of every kind. In [[circuits-1/resistive-circuits]] we state them carefully and put them to work.

## Units, prefixes and choosing parts

Electrical quantities span an enormous range, so you must be fluent with the prefixes. The table gives typical magnitudes, and it is worth some effort to remember them: an answer of $300\,\mathrm A$ in a pocket calculator should alarm you before you look for the error.

| Prefix | Factor | Typical example |
|---|---|---|
| pico, p | $10^{-12}$ | $10\,\mathrm{pF}$: capacitance of an oscilloscope probe |
| nano, n | $10^{-9}$ | $50\,\mathrm{nA}$: input current of an ordinary op-amp |
| micro, μ | $10^{-6}$ | $5\,\mathrm{\mu A}$: current of a quartz watch |
| milli, m | $10^{-3}$ | $10\,\mathrm{mA}$: current of an indicator LED |
| (none) | $1$ | $10\,\mathrm A$: current of a kettle |
| kilo, k | $10^{3}$ | $10\,\mathrm{k\Omega}$: the commonest resistor on a signal board |
| mega, M | $10^{6}$ | $10\,\mathrm{M\Omega}$: input resistance of a digital voltmeter |

A convenient trick for electronics: volts, milliamperes and kilohms form a consistent set, because $1\,\mathrm{mA}\times1\,\mathrm{k\Omega} = 1\,\mathrm V$, and volts times milliamperes gives milliwatts. We use it constantly.

::: example Choosing a resistance and its power rating {#ex-design}
You need $0.5\,\mathrm A$ to flow from a $12\,\mathrm V$ supply through a single resistor. Which resistance is required, and what power rating should the part have?
::: solution
$R = v/i = 12/0.5 = 24\,\Omega$, which is a standard value. The power is $p = vi = 12\times0.5 = 6\,\mathrm W$. A part rated at exactly $6\,\mathrm W$ would run at its maximum temperature. With the usual safety factor of at least $1.5$ we want $9\,\mathrm W$ or more, so we choose a standard $10\,\mathrm W$ power resistor and give it room to cool. Note that the ordinary small resistors on a circuit board are rated at $0.25\,\mathrm W$; one of those would burn within seconds.
:::
:::

::: warning Power is a rate, and a rating is a limit {#warn-power}
Power is not an amount of energy but the rate of transferring it: $10\,\mathrm W$ for an hour and $60\,\mathrm W$ for ten minutes are the same energy. And the rating printed on a part is the *maximum* power it can dissipate continuously at a stated ambient temperature, not the power it will dissipate. The circuit decides the actual power; the designer must make sure that it stays well below the rating.
:::

::: example How long will the battery last? {#ex-phone}
A phone battery is marked $3.85\,\mathrm V$, $4000\,\mathrm{mAh}$. The phone uses $2\,\mathrm W$ on average while in use. Estimate the running time, and the cost of charging the phone once a day for a year at $0.30$ euros per kilowatt-hour, if charging is $80\%$ efficient.
::: solution
The stored energy is $4.0\,\mathrm{Ah}\times3.85\,\mathrm V = 15.4\,\mathrm{Wh}$, that is, $15.4\times3600 = 55.4\,\mathrm{kJ}$. At $2\,\mathrm W$ it lasts $15.4/2 = 7.7$ hours.

Each charge takes $15.4/0.80 = 19.25\,\mathrm{Wh}$ from the wall, and $365$ charges take $365\times19.25 = 7026\,\mathrm{Wh} \approx 7.03\,\mathrm{kWh}$, which costs about $2.11$ euros a year. For comparison, a $2\,\mathrm{kW}$ kettle uses the same $7\,\mathrm{kWh}$ in three and a half hours. Estimates like this, with nothing but $p = vi$ and $w = pt$, settle many arguments about energy.
:::
:::

::: application Where the sign of the power matters {#app-sign}
In an electric car the same battery delivers perhaps $+60\,\mathrm{kW}$ during acceleration and receives power while the car brakes. The battery management computer measures $v$ and $i$ with a fixed reference direction, multiplies them, and integrates: positive and negative contributions are added automatically, and the result is the state of charge on the dashboard. Adding up the current alone in this way is called *coulomb counting*, and it is [[#eq-chargeint]] running in software.
:::

## Where this leads

You can now label any circuit: an arrow for each current, a $+$ and a $-$ for each voltage, and for each element a power whose sign says who gives and who takes. In [[circuits-1/resistive-circuits]] we add the law of the resistor and Kirchhoff's two laws, and from then on the voltages and currents are *computed* rather than given. Sources with a controlled value return in [[circuits-1/operational-amplifiers]], and energy storage in [[circuits-1/capacitors-inductors]].

::: history
In the 1740s Benjamin Franklin described electricity as a single fluid, of which a body could have an excess, "positive", or a deficit, "negative". His choice of which was which is the one we still use, made a century and a half before J. J. Thomson identified the electron in 1897 and found that the carriers in a metal are the negative kind. Alessandro Volta's pile of 1800 gave the first steady current. André-Marie Ampère, in the 1820s, was the first to distinguish clearly between current and tension, our voltage. James Prescott Joule showed in 1841 that the heat produced by a current in a resistor is proportional to the square of the current. The names volt, ampere, ohm, coulomb and farad were agreed internationally at the Paris electrical congress of 1881. Bernard Tellegen published the theorem behind the power balance in 1952, and since 2019 the ampere has been defined by fixing the value of the elementary charge $e$ exactly.
:::

::: summary
- Charge is conserved and is carried in multiples of $e = 1.602\times10^{-19}\,\mathrm C$. Current is its rate of flow, $i = \mathrm dq/\mathrm dt$; charge is the area under the current graph.
- Conventional current points in the direction in which positive charge would move, opposite to the electrons in a metal. Electrons drift at fractions of a millimetre per second; signals travel at a large fraction of the speed of light.
- Voltage is energy per unit charge *between two points*: $v_{AB} = v_A - v_B$. Ground is an arbitrary reference.
- Arrows and polarity marks are references that define the symbols. Choose them once and let the signs carry the information.
- Passive sign convention: if the arrow enters the $+$ terminal, $p = vi$ is the *absorbed* power. A negative value means that the element delivers power.
- The absorbed powers of all the elements in a circuit add up to zero. Use this as the final check.
- A voltage source fixes its voltage but not its current; a current source fixes its current but not its voltage; a dependent source takes its value from another voltage or current.
- Volts, milliamperes, kilohms and milliwatts form a consistent set. Choose power ratings well above the computed power.
:::

## Exercises

::: exercise Charge from a steady current {level=1 check="45"}
A conductor carries a steady current of $3\,\mathrm A$. How many coulombs cross a section in $15\,\mathrm s$?
::: solution
The current is constant, so $q = it = 3\times15 = 45\,\mathrm C$.
:::
:::

::: exercise Average current of a pulse {level=1 check="5"}
A charge of $10\,\mathrm C$ passes a surface in $2\,\mathrm s$. What is the average current, in amperes?
::: solution
$i = \Delta q/\Delta t = 10/2 = 5\,\mathrm A$. If the rate was not constant, the instantaneous current was sometimes larger and sometimes smaller than this.
:::
:::

::: exercise Power from voltage and current {level=1 check="9"}
An element has $9\,\mathrm V$ across it, and $1\,\mathrm A$ enters its $+$ terminal. What power does it absorb, in watts?
::: solution
The arrow enters the $+$ terminal, so $p = vi = 9\times1 = 9\,\mathrm W$, absorbed.
:::
:::

::: exercise Delivering or absorbing, with a negative voltage {level=1 check="-4"}
An element has $v = -2\,\mathrm V$, and $i = 2\,\mathrm A$ enters the terminal marked $+$. What is the absorbed power, in watts, and is the element absorbing or delivering?
::: solution
Keep both signs: $p = vi = (-2)(2) = -4\,\mathrm W$. The element delivers $4\,\mathrm W$. The terminal marked $+$ is in fact $2\,\mathrm V$ *below* the other one, so the charge gains energy on its way through the element.
:::
:::

::: exercise Signs and electron flow {level=2}
The reference arrow on a wire points to the right, and the electrons in the wire drift to the left. Is the current $i$ positive or negative? What would it be if the wire were replaced by a tube of salt water in which positive ions drift to the right and negative ions to the left?
::: hint
Conventional current is opposite to the motion of negative carriers.
:::
::: solution
Negative charge moving to the left is equivalent to positive charge moving to the right, so the conventional current is along the arrow and $i$ is **positive**. In the salt water both kinds of ion contribute a current to the *right*: the positive ions because they move to the right, and the negative ions because they are negative and move to the left. The two contributions add; they do not cancel. So $i$ is again positive.
:::
:::

::: exercise Energy of a small load {level=2 check="1080"}
A device draws a constant $100\,\mathrm{mA}$ at $3\,\mathrm V$ for one hour. How many joules does it consume?
::: hint
Find the power first, and then multiply by the time in seconds.
:::
::: solution
$p = vi = 3\times0.1 = 0.3\,\mathrm W$, and $w = pt = 0.3\times3600 = 1080\,\mathrm J$. An answer of $18\,\mathrm J$ comes from using minutes instead of seconds, and $1.08\times10^6\,\mathrm J$ from forgetting the "milli" in milliamperes.
:::
:::

::: exercise Resistor current and power {level=2}
A $2\,\mathrm{k\Omega}$ resistor has $4\,\mathrm V$ across it. Find the current in milliamperes and the power in milliwatts. What happens to both if the voltage is doubled?
::: solution
In volts, kilohms and milliamperes: $i = 4/2 = 2\,\mathrm{mA}$ and $p = vi = 4\times2 = 8\,\mathrm{mW}$. If the voltage is doubled to $8\,\mathrm V$, the current doubles to $4\,\mathrm{mA}$, and the power becomes $8\times4 = 32\,\mathrm{mW}$, four times as much, because both factors have doubled.
:::
:::

::: exercise A two-element loop {level=2}
A $10\,\mathrm V$ source, with its $+$ terminal at the top, and a resistor form a single loop. A current of $2\,\mathrm A$ leaves the top terminal of the source. Find the power of each element and check the balance. How much energy does the source deliver in one minute?
::: solution
The current leaves the $+$ terminal of the source, so the source absorbs $-(10)(2) = -20\,\mathrm W$, that is, it delivers $20\,\mathrm W$. The same current enters the top terminal of the resistor, which is at the higher potential, so the resistor absorbs $+20\,\mathrm W$. The sum is zero. In one minute the source delivers $20\times60 = 1200\,\mathrm J$.
:::
:::

::: exercise Find the missing power {level=2 check="-6"}
A circuit consists of five elements. Four of them absorb $p_1 = -20\,\mathrm W$, $p_2 = 8\,\mathrm W$, $p_3 = 3\,\mathrm W$ and $p_4 = 15\,\mathrm W$. Find $p_5$, in watts. The voltage across element $5$ is $3\,\mathrm V$; which way does its current flow?
::: hint
Use the balance [[#eq-balance]].
:::
::: solution
The sum must be zero: $-20 + 8 + 3 + 15 + p_5 = 0$, so $p_5 = -6\,\mathrm W$. Element $5$ delivers $6\,\mathrm W$. With the arrow entering its $+$ terminal, $i = p/v = -6/3 = -2\,\mathrm A$, so a current of $2\,\mathrm A$ leaves its $+$ terminal, as is usual for a source.
:::
:::

::: exercise Drift speed in a thin wire {level=3}
Copper has the free-electron density $n = 8.5\times10^{28}\,\mathrm{m^{-3}}$. A wire of cross-section $1\,\mathrm{mm^2}$ carries $1\,\mathrm A$. (a) Derive the relation $i = neAv_d$. (b) Find the drift speed. (c) How does it change if the same current flows in a wire of half the diameter?
::: solution
(a) In a time $\Delta t$ the electrons within a distance $v_d\Delta t$ of a cross-section pass through it. They occupy the volume $Av_d\Delta t$, so the charge has the magnitude $ne\,Av_d\Delta t$, and dividing by $\Delta t$ gives $i = neAv_d$.

(b) $v_d = \dfrac{1}{(8.5\times10^{28})(1.602\times10^{-19})(10^{-6})} = 7.3\times10^{-5}\,\mathrm{m/s}$, less than a tenth of a millimetre per second.

(c) Half the diameter means a quarter of the area, so the drift speed is four times as large, $2.9\times10^{-4}\,\mathrm{m/s}$. The same charge per second has to pass through a narrower cross-section.
:::
:::

::: exercise A battery that is charged and discharged {level=3 check="14400"}
The current entering the $+$ terminal of a $12\,\mathrm V$ battery is $i(t) = 5 - 0.01t$ amperes, with $t$ in seconds, for $0 \le t \le 800\,\mathrm s$. The voltage may be taken as constant. (a) When does the battery change from charging to discharging? (b) Find the net energy it has absorbed at $t = 400\,\mathrm s$ and at $t = 800\,\mathrm s$. (c) What is the maximum net energy absorbed, and when is it reached? Enter the net energy absorbed at $t = 400\,\mathrm s$, in joules.
::: hint
Integrate the power, $w(t) = \int_0^t 12\,i\,\mathrm d\tau$. The stored energy is greatest when the power passes through zero.
:::
::: solution
(a) The arrow enters the $+$ terminal, so the battery charges while $i > 0$. The current is zero at $t = 500\,\mathrm s$, and after that it is negative and the battery discharges.

(b) $w(t) = 12\displaystyle\int_0^t (5 - 0.01\tau)\,\mathrm d\tau = 12\left(5t - 0.005t^2\right)$. At $t = 400\,\mathrm s$ this is $12(2000 - 800) = 14\,400\,\mathrm J$. At $t = 800\,\mathrm s$ it is $12(4000 - 3200) = 9600\,\mathrm J$.

(c) The maximum is at $t = 500\,\mathrm s$, where $w = 12(2500 - 1250) = 15\,000\,\mathrm J$. After that the battery gives some of the energy back, which is why the value at $800\,\mathrm s$ is smaller than at $400\,\mathrm s$.
:::
:::

::: exercise Power balance without knowing the elements {level=3}
Three nodes $a$, $b$ and $c$ are joined by three elements: element $1$ from $a$ to $b$, element $2$ from $b$ to $c$, and element $3$ from $c$ to $a$. Nothing else is connected. (a) Show that all three carry the same current $i$, directed $a \to b \to c \to a$. (b) Show, using only node potentials, that the absorbed powers add up to zero. (c) Can all three elements be resistors with $i \ne 0$?
::: solution
(a) At node $b$ the only elements are $1$ and $2$. Charge cannot accumulate at the node, so the current arriving through element $1$ leaves through element $2$. The same argument at $c$ and $a$ shows that all three currents are equal.

(b) With the current entering each element at its first-named node, the absorbed powers are $(v_a - v_b)i$, $(v_b - v_c)i$ and $(v_c - v_a)i$. Their sum is $(v_a - v_b + v_b - v_c + v_c - v_a)\,i = 0$.

(c) No. A resistor that carries a current always absorbs positive power, and three positive numbers cannot add up to zero. A circuit with a non-zero steady current must contain at least one element that delivers power.
:::
:::
