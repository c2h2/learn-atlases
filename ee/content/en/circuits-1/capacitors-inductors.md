Pull the plug of a laptop charger from the wall and watch its small lamp. It does not go out at once; it glows for a second or so and then fades. Switch off a large motor and you may see a spark at the switch, as if the current refused to stop. Neither effect can be explained with resistors and sources. In a resistive circuit every voltage and current depends only on what the sources are doing *now*, and if the source is switched off, everything is zero in the same instant.

The lamp and the spark show that circuits can have *memory*. Two elements provide it. The **capacitor** stores energy in an electric field, and its voltage records the charge it has received. The **inductor** stores energy in a magnetic field, and its current records the voltage that has been applied to it. With these two the equations of a circuit become differential equations, and the responses become functions of time: smooth rises, decays and oscillations, which are the subject of the next two lessons.

In this lesson we get to know the elements themselves: where their laws come from, what they do with energy, why some of their quantities cannot jump, how they combine, and how they behave when everything has come to rest.

## The capacitor

### Charge, voltage and capacitance

Take two metal plates that face each other, separated by an insulator. Move a charge $q$ from one plate to the other. One plate now has the charge $+q$ and the other $-q$, there is an electric field between them, and so there is a voltage $v$ between the plates. The field is proportional to the charge, and the voltage is proportional to the field, so $q$ and $v$ are proportional.

::: definition The capacitor {#def-cap}
A **capacitor** is a two-terminal element whose charge is proportional to its voltage, $q = Cv$. The constant $C$ is the **capacitance**, in **farads** ($1\,\mathrm F = 1\,\mathrm{C/V}$). With the current arrow entering the $+$ terminal,

$$
i = C\,\frac{\mathrm dv}{\mathrm dt},
$$ {#eq-capi}

and, conversely,

$$
v(t) = v(t_0) + \frac1C\int_{t_0}^{t} i(\tau)\,\mathrm d\tau.
$$ {#eq-capv}
:::

The first formula is $i = \mathrm dq/\mathrm dt$ with $q = Cv$ inserted, for constant $C$. The second is its integral. No charge crosses the insulator. What flows into one plate is matched by an equal charge flowing out of the other, so the current *through the element*, as seen from its terminals, is continuous.

For two plates of area $A$ at a distance $d$, filled with a material of permittivity $\varepsilon = \varepsilon_r\varepsilon_0$, the capacitance is (derived in [[electromagnetics]])

$$
C = \frac{\varepsilon A}{d}, \qquad \varepsilon_0 = 8.854\times10^{-12}\,\mathrm{F/m}.
$$ {#eq-plate}

Two plates of one square centimetre, a tenth of a millimetre apart in air, have only $8.9\,\mathrm{pF}$. The farad is a very large unit. To reach microfarads, manufacturers use insulators with a high $\varepsilon_r$, make the distance a micrometre or less, and stack or roll up large areas.

Read the law $i = C\,\mathrm dv/\mathrm dt$ in words. The current depends on how fast the voltage *changes*, and not on how large it is.

- A constant voltage, even $1000\,\mathrm V$, gives **no current**. For DC a capacitor is an open circuit.
- A fast change gives a large current, even if the voltage itself is small.
- A constant current makes the voltage rise in a straight line, with slope $i/C$.

::: example Current and energy for a voltage ramp {#ex-cap}
The voltage across a $100\,\mathrm{\mu F}$ capacitor rises linearly from $0$ to $5\,\mathrm V$ in $10\,\mathrm{ms}$ and then stays constant. Find the current.
::: solution
During the rise $\mathrm dv/\mathrm dt = 5/0.010 = 500\,\mathrm{V/s}$, so $i = 100\times10^{-6}\times500 = 50\,\mathrm{mA}$. Afterwards $\mathrm dv/\mathrm dt = 0$, and the current is zero although the voltage is $5\,\mathrm V$.

Check with the charge: $q = Cv = 500\,\mathrm{\mu C}$, and $it = 0.050\times0.010 = 500\,\mathrm{\mu C}$. Note that the *current* jumps from $50\,\mathrm{mA}$ to zero at the corner of the voltage graph. That is allowed. We shall see in a moment that the voltage may not jump.
:::
:::

### Energy in a capacitor

Moving charge onto a plate against the field requires work, and this work is stored.

::: proposition Energy stored in a capacitor {#prop-capenergy}
A capacitor with the voltage $v$ stores the energy

$$
w_C = \tfrac12Cv^2 = \frac{q^2}{2C}.
$$ {#eq-capenergy}

It depends only on the present voltage, and not on how that voltage was reached.
:::

::: proof
The absorbed power is $p = vi = Cv\,\dfrac{\mathrm dv}{\mathrm dt} = \dfrac{\mathrm d}{\mathrm dt}\left(\tfrac12Cv^2\right)$. Integrating from a moment when $v = 0$ gives the result. With $v = q/C$ it takes the second form.
:::

The power is positive while $\abs v$ increases and negative while it decreases: the capacitor takes energy and returns *all* of it. An ideal capacitor dissipates nothing. Why the factor $\tfrac12$? The first bit of charge is moved at nearly zero voltage, the last at the full voltage $v$, and the average is $v/2$.

::: example A trapezoidal voltage {#ex-trapezoid}
The voltage across a $2\,\mathrm{\mu F}$ capacitor rises linearly from $0$ to $10\,\mathrm V$ in $2\,\mathrm{ms}$, stays there for $2\,\mathrm{ms}$, and falls linearly to zero in $1\,\mathrm{ms}$. Find the current, the largest absorbed and delivered power, and the maximum stored energy.
::: solution
In the three intervals $\mathrm dv/\mathrm dt$ is $5000$, $0$ and $-10\,000\,\mathrm{V/s}$, so the current is $10\,\mathrm{mA}$, $0$ and $-20\,\mathrm{mA}$.

The absorbed power is largest at the end of the rise, $10\,\mathrm V\times10\,\mathrm{mA} = 100\,\mathrm{mW}$. At the beginning of the fall it is $10\times(-20) = -200\,\mathrm{mW}$, so the capacitor delivers $200\,\mathrm{mW}$.

The maximum energy is $\tfrac12(2\times10^{-6})(10)^2 = 100\,\mathrm{\mu J}$. Check: the power rises linearly from $0$ to $100\,\mathrm{mW}$ in $2\,\mathrm{ms}$, and the area of the triangle is $\tfrac12\times0.1\times0.002 = 100\,\mathrm{\mu J}$. During the fall it is $\tfrac12\times0.2\times0.001 = 100\,\mathrm{\mu J}$, all returned.
:::
:::

::: widget plot
f: if(x<0, 0, if(x<2, 5*x, if(x<4, 10, if(x<5, 10*(5-x), 0)))); if(x<0, 0, if(x<2, 10, if(x<4, 0, if(x<5, -20, 0)))); if(x<0, 0, if(x<2, 2.5*x^2, if(x<4, 10, if(x<5, 10*(5-x)^2, 0))))
x: -0.5, 6
y: -22, 14
labels: v\ \text{(V)}; i\ \text{(mA)}; w\ \text{(units of } 10\,\mathrm{\mu J)}
caption: Voltage, current and stored energy of the $2\,\mathrm{\mu F}$ capacitor of the example, against time in milliseconds. The current is the slope of the voltage, so it is a step function: positive while the capacitor charges, zero while the voltage is constant, and twice as large and negative during the fall, which is twice as fast. Voltage and energy are continuous, and the energy returns to zero: nothing has been lost.
:::

::: example Design: a capacitor that bridges a power failure {#ex-holdup}
A device uses $5\,\mathrm W$ from a $12\,\mathrm V$ supply and keeps working as long as the voltage is at least $9\,\mathrm V$. It must survive an interruption of $20\,\mathrm{ms}$. How large a capacitor is needed?
::: solution
During the interruption the device needs $5\times0.020 = 0.1\,\mathrm J$. The capacitor gives this energy while its voltage falls from $12$ to $9\,\mathrm V$:

$$
\tfrac12C\left(12^2 - 9^2\right) = 0.1 \quad\Longrightarrow\quad C = \frac{0.2}{144 - 81} = 3.17\times10^{-3}\,\mathrm F.
$$

The next standard value is $3300\,\mathrm{\mu F}$. Electrolytic capacitors have a tolerance of $\pm20\%$ and lose capacitance with age, so a careful designer takes $4700\,\mathrm{\mu F}$. Note that the capacitor still holds $81/144 = 56\%$ of its energy at the end. It is of no use, because the voltage is too low.
:::
:::

## The inductor

### Flux, current and inductance

A current in a coil produces a magnetic field, and the flux of this field through the turns of the coil is proportional to the current. If the current changes, the flux changes, and by Faraday's law a voltage appears at the terminals.

::: definition The inductor {#def-ind}
An **inductor** is a two-terminal element whose **flux linkage** $\lambda$ (the total flux through all its turns) is proportional to its current, $\lambda = Li$. The constant $L$ is the **inductance**, in **henrys** ($1\,\mathrm H = 1\,\mathrm{V\,s/A}$). With the current arrow entering the $+$ terminal,

$$
v = L\,\frac{\mathrm di}{\mathrm dt},
$$ {#eq-indv}

and, conversely,

$$
i(t) = i(t_0) + \frac1L\int_{t_0}^{t} v(\tau)\,\mathrm d\tau.
$$ {#eq-indi}
:::

For a long coil with $N$ turns, length $\ell$ and cross-section $A$, the inductance is $L = \mu N^2A/\ell$. For $100$ turns, $1\,\mathrm{cm^2}$ and $5\,\mathrm{cm}$ in air ($\mu_0 = 4\pi\times10^{-7}\,\mathrm{H/m}$) this is $25\,\mathrm{\mu H}$. An iron or ferrite core increases it by a factor of hundreds or thousands. The $N^2$ has a simple reason: twice as many turns produce twice the flux, *and* this flux passes through twice as many turns.

The law reads like that of the capacitor with the roles exchanged.

- A constant current, even $100\,\mathrm A$, gives **no voltage**. For DC an inductor is a short circuit.
- A fast change of current produces a large voltage, whose polarity opposes the change (Lenz's law).
- A constant voltage makes the current rise in a straight line, with slope $v/L$.

Mechanics offers a good picture. The inductor law is Newton's second law, with voltage as force, current as velocity and inductance as mass. A heavy wagon cannot be stopped in an instant, and neither can the current in a large coil.

::: example Voltage for a current ramp {#ex-ind}
The current in a $10\,\mathrm{mH}$ inductor rises linearly from $0$ to $2\,\mathrm A$ in $5\,\mathrm{ms}$. Find the voltage and the energy stored at the end. What is the voltage if this current is then interrupted within $10\,\mathrm{\mu s}$?
::: solution
$\mathrm di/\mathrm dt = 2/0.005 = 400\,\mathrm{A/s}$, so $v = 0.010\times400 = 4\,\mathrm V$. The stored energy is $\tfrac12(0.010)(2)^2 = 20\,\mathrm{mJ}$, from the formula that follows.

During the interruption $\mathrm di/\mathrm dt = -2/10^{-5} = -2\times10^5\,\mathrm{A/s}$, and $v = -2000\,\mathrm V$. A circuit with a $4\,\mathrm V$ supply produces two thousand volts. This explains the spark at the switch. It is also how the ignition coil of a petrol engine works.
:::
:::

::: proposition Energy stored in an inductor {#prop-indenergy}
An inductor with the current $i$ stores the energy

$$
w_L = \tfrac12Li^2 = \frac{\lambda^2}{2L}.
$$ {#eq-indenergy}
:::

::: proof
$p = vi = Li\,\dfrac{\mathrm di}{\mathrm dt} = \dfrac{\mathrm d}{\mathrm dt}\left(\tfrac12Li^2\right)$, and we integrate from a moment with zero current.
:::

There is a practical difference between the two. A charged capacitor can be put on a shelf, where it keeps its energy for minutes or days (so discharge large ones before touching them). An inductor keeps its energy only as long as its current flows, and the resistance of its wire uses that energy up, usually within a fraction of a second.

::: quiz
At a certain instant the current in an inductor is zero, but its voltage is $5\,\mathrm V$. Is this possible?
- [x] Yes; the current is changing at the rate $5\,\mathrm V/L$
- [ ] No; without a current there is no voltage
- [ ] Only if the inductor is defective
- [ ] Yes, and the stored energy is $\tfrac12L\cdot5^2$
::: solution
The voltage depends on the *rate of change* of the current, and not on its value. This is exactly the situation just after a switch connects an inductor to a source: the current is still zero and starts to rise. The stored energy is $\tfrac12Li^2 = 0$ at that instant. "No current, no voltage" is true for resistors only.
:::
:::

## Quantities that cannot jump

::: theorem Continuity of capacitor voltage and inductor current {#thm-continuity}
If the current in a capacitor is finite, its voltage is a continuous function of time. If the voltage across an inductor is finite, its current is a continuous function of time. In particular, at an instant $t_0$ when a switch operates,

$$
v_C(t_0^+) = v_C(t_0^-), \qquad i_L(t_0^+) = i_L(t_0^-),
$$ {#eq-continuity}

where $t_0^-$ and $t_0^+$ are the instants just before and just after.
:::

::: proof
By [[#eq-capv]], the change of $v_C$ in a short interval of length $h$ is at most $I_{\max}h/C$, where $I_{\max}$ bounds the current. This tends to zero with $h$. For the inductor use [[#eq-indi]] in the same way.

There is also an energy argument. A jump of $v_C$ or $i_L$ would change the stored energy by a finite amount in zero time, which would need infinite power.
:::

This theorem is the key to the next two lessons, because it tells us what the circuit "remembers" at the instant of switching. Remember equally well what it does *not* say. The *current* of a capacitor and the *voltage* of an inductor can jump, and so can everything in a resistor.

::: warning Idealised circuits can violate the assumption {#warn-jump}
If you connect a charged capacitor directly to an uncharged one, or to an ideal voltage source, the model demands a jump in voltage and thus an infinite current. In reality a very large current flows for a very short time, limited by the small resistance of the wires. Switch contacts have been welded together in this way. Similarly, to open the only path of an inductor current demands an infinite voltage, and reality replies with a spark.
:::

::: example Where does half the energy go? {#ex-chargeshare}
A $10\,\mathrm{\mu F}$ capacitor charged to $10\,\mathrm V$ is connected in parallel with an identical uncharged one. Find the final voltage and compare the energy before and after.
::: solution
Charge is conserved: $q = 100\,\mathrm{\mu C}$ is now on $20\,\mathrm{\mu F}$, so the voltage is $5\,\mathrm V$.

Before: $\tfrac12(10)(10)^2 = 500\,\mathrm{\mu J}$. After: $\tfrac12(20)(5)^2 = 250\,\mathrm{\mu J}$. Half the energy has gone, although we put no resistor in the circuit. It has been turned into heat in the resistance of the wires, however small, and partly into a spark and radiation. The loss does not depend on the resistance; [[circuits-1/first-order-circuits]] shows why. Conservation of charge and conservation of energy both hold. It is the *stored* energy alone that is not conserved.
:::
:::

## Series and parallel combinations

::: proposition Combinations of capacitors and inductors {#prop-comb}
Capacitors in parallel add, and capacitors in series add reciprocally:

$$
C_{\text{par}} = C_1 + C_2 + \dots, \qquad \frac1{C_{\text{ser}}} = \frac1{C_1} + \frac1{C_2} + \dots
$$ {#eq-ccomb}

Uncoupled inductors behave like resistors: they add in series, and add reciprocally in parallel:

$$
L_{\text{ser}} = L_1 + L_2 + \dots, \qquad \frac1{L_{\text{par}}} = \frac1{L_1} + \frac1{L_2} + \dots
$$ {#eq-lcomb}
:::

::: proof
*Capacitors in parallel* have the same voltage, and by KCL $i = C_1\dot v + C_2\dot v + \dots = (C_1 + C_2 + \dots)\,\dot v$, where the dot means $\mathrm d/\mathrm dt$. *In series* they have the same current, and by KVL $\dot v = \dot v_1 + \dot v_2 + \dots = i/C_1 + i/C_2 + \dots$

*Inductors in series* have the same current, and $v = L_1\dot i + L_2\dot i + \dots$ *In parallel* they have the same voltage, and $\dot i = v/L_1 + v/L_2 + \dots$
:::

The geometry makes the capacitor rules plausible. Capacitors in parallel are like one with a larger plate area. Capacitors in series are like one with a larger distance between the plates.

::: example Capacitors in parallel and in series {#ex-cap-comb}
Find the capacitance of $100\,\mathrm{\mu F}$ and $200\,\mathrm{\mu F}$ in parallel and in series. How does a voltage of $12\,\mathrm V$ divide in the series case, if both were uncharged at first?
::: solution
Parallel: $300\,\mathrm{\mu F}$. Series: $\dfrac{100\times200}{300} = 66.7\,\mathrm{\mu F}$.

In series the same current has flowed into both, so both have the same charge, $q = 66.7\,\mathrm{\mu F}\times12\,\mathrm V = 800\,\mathrm{\mu C}$. The voltages are $800/100 = 8\,\mathrm V$ and $800/200 = 4\,\mathrm V$. The *smaller* capacitor has the *larger* voltage, the opposite of the resistive divider. If you connect capacitors in series to withstand a higher voltage, check the smallest one. (In practice leakage currents also disturb the division, and equalising resistors are added.)
:::
:::

::: example Parallel inductors and their energy {#ex-ind-comb}
Two uncoupled $20\,\mathrm{mH}$ inductors, both without current at first, are connected in parallel, and the total current rises to $1\,\mathrm A$. Find the equivalent inductance and the energy, and compare with a single $20\,\mathrm{mH}$ inductor that carries $1\,\mathrm A$.
::: solution
$L = \dfrac{20\times20}{40} = 10\,\mathrm{mH}$. By symmetry each inductor carries $0.5\,\mathrm A$ and stores $\tfrac12(0.020)(0.5)^2 = 2.5\,\mathrm{mJ}$, together $5\,\mathrm{mJ}$. The equivalent gives the same: $\tfrac12(0.010)(1)^2 = 5\,\mathrm{mJ}$.

A single $20\,\mathrm{mH}$ inductor with $1\,\mathrm A$ stores $10\,\mathrm{mJ}$. At a given *current*, the larger inductance stores more energy.
:::
:::

::: warning Coupled coils {#warn-mutual}
The rules for inductors assume that the magnetic field of one coil does not pass through the other. If it does, the coils have a **mutual inductance** $M$, and a change of current in either one induces a voltage in both. In series each coil then has the voltage $L_k\dot i \pm M\dot i$, so

$$
L_{\text{ser}} = L_1 + L_2 \pm 2M,
$$ {#eq-mutual}

with $+$ if the two fields support each other and $-$ if they oppose each other. The transformer is based on this effect; see [[circuits-2/magnetically-coupled-circuits]]. If you want coils *not* to influence each other, mount them far apart or at right angles.
:::

::: quiz
Two $4\,\mathrm{\mu F}$ capacitors are connected in series, and this pair is in parallel with a third $4\,\mathrm{\mu F}$ capacitor. What is the total capacitance?
- [x] $6\,\mathrm{\mu F}$
- [ ] $2.67\,\mathrm{\mu F}$
- [ ] $12\,\mathrm{\mu F}$
- [ ] $1.33\,\mathrm{\mu F}$
::: solution
Two equal capacitors in series give half, $2\,\mathrm{\mu F}$. In parallel with $4\,\mathrm{\mu F}$ they add to $6\,\mathrm{\mu F}$. If you treat capacitors like resistors, you get $8\parallel4 = 2.67\,\mathrm{\mu F}$, which is the standard mistake.
:::
:::

## Duality

The two halves of this lesson have been almost the same text. That is no coincidence.

::: theorem Duality of capacitor and inductor {#thm-dual}
If in any valid equation relating $v$, $i$, $q$, $\lambda$, $C$, $L$, $R$ and $G$ for circuit elements one makes the exchanges

$$
v \leftrightarrow i, \qquad q \leftrightarrow \lambda, \qquad C \leftrightarrow L, \qquad R \leftrightarrow G,
$$

and also exchanges series with parallel, KVL with KCL and open circuit with short circuit, the result is again a valid equation.
:::

::: proof
It is enough to check the basic laws, since everything else is derived from them. The exchange turns $i = C\,\mathrm dv/\mathrm dt$ into $v = L\,\mathrm di/\mathrm dt$, turns $q = Cv$ into $\lambda = Li$, and $v = Ri$ into $i = Gv$. A series connection (equal currents, voltages add) becomes a parallel connection (equal voltages, currents add), and KVL becomes KCL. Every basic law goes over into another basic law, so every derivation goes over into another valid derivation.
:::

| | Capacitor | Inductor |
|---|---|---|
| Law | $i = C\,\mathrm dv/\mathrm dt$ | $v = L\,\mathrm di/\mathrm dt$ |
| Stored quantity | $q = Cv$ | $\lambda = Li$ |
| Energy | $\tfrac12Cv^2$ | $\tfrac12Li^2$ |
| Cannot jump | voltage | current |
| At DC | open circuit | short circuit |
| Series | reciprocals add | values add |
| Parallel | values add | reciprocals add |

Learn one column, and produce the other by exchanging the words.

## DC steady state

If all the sources are constant and we wait long enough, most circuits come to rest: no voltage or current changes any more. This is the **DC steady state**.

::: proposition Capacitors and inductors in DC steady state {#prop-dc}
In DC steady state a capacitor carries no current and may be replaced by an **open circuit**, and an inductor has no voltage and may be replaced by a **short circuit**. What remains is a resistive circuit, which gives all the voltages and currents, including the capacitor voltages and inductor currents.
:::

::: proof
All derivatives are zero, so $i = C\,\mathrm dv/\mathrm dt = 0$ and $v = L\,\mathrm di/\mathrm dt = 0$.
:::

::: example A circuit at rest {#ex-dcsteady}
A $12\,\mathrm V$ source feeds node $a$ through $2\,\mathrm{k\Omega}$. A $10\,\mathrm{\mu F}$ capacitor is connected from $a$ to ground, and in parallel with it a series connection of $4\,\mathrm{k\Omega}$ and $50\,\mathrm{mH}$. Find the capacitor voltage, the inductor current and the stored energies in DC steady state.

```text
        2k       a
   +---[==]------o--------+
   |             |        |
  (+) 12 V      === 10u  [ ] 4k
  (-)            |       [ ]
   |             |        3  50 mH
   |             |        3
   +-------------o--------+
```
::: solution
Remove the capacitor and replace the inductor by a wire. The $2\,\mathrm{k\Omega}$ and $4\,\mathrm{k\Omega}$ resistors are in series: $i_L = 12/6 = 2\,\mathrm{mA}$ and $v_a = 4\times2 = 8\,\mathrm V = v_C$.

The energies are $w_C = \tfrac12(10^{-5})(8)^2 = 320\,\mathrm{\mu J}$ and $w_L = \tfrac12(0.050)(0.002)^2 = 0.1\,\mathrm{\mu J}$. Although no current flows in the capacitor and no voltage is across the inductor, both store energy. This "state" is the starting point when a switch is operated.
:::
:::

## Real capacitors and inductors

::: warning Parasitics {#warn-cap-real}
A real capacitor has a series resistance (called **ESR**) and a small series inductance from its leads, and a large parallel resistance through which it slowly discharges. At high enough frequency the lead inductance dominates, and the "capacitor" behaves as an inductor. A real inductor has the resistance of its wire, capacitance between its turns, and a core that **saturates**: above a certain current the inductance collapses. Every component also has a maximum voltage or current. An electrolytic capacitor connected with the wrong polarity can burst.
:::

| Type | Typical range | Remarks |
|---|---|---|
| Ceramic capacitor | $1\,\mathrm{pF}$–$100\,\mathrm{\mu F}$ | small, fast; capacitance may fall with voltage |
| Film capacitor | $1\,\mathrm{nF}$–$10\,\mathrm{\mu F}$ | precise, low losses |
| Electrolytic capacitor | $1\,\mathrm{\mu F}$–$0.1\,\mathrm F$ | polarised, $\pm20\%$, ages |
| Supercapacitor | $0.1$–$3000\,\mathrm F$ | only about $2.7\,\mathrm V$ per cell |
| Air-core coil | $1\,\mathrm{nH}$–$100\,\mathrm{\mu H}$ | radio circuits |
| Ferrite or iron core | $1\,\mathrm{\mu H}$–$10\,\mathrm H$ | power supplies, filters; saturates |

::: application Decoupling capacitors {#app-decoupling}
Beside every digital chip on a circuit board sits a ceramic capacitor, often $100\,\mathrm{nF}$. When the logic switches, the chip needs perhaps $1\,\mathrm A$ for $2\,\mathrm{ns}$. The supply is several centimetres away, and the inductance of the wires, some tens of nanohenrys, would not allow the current to change so quickly without a large voltage: $20\,\mathrm{nH}\times1\,\mathrm A/1\,\mathrm{ns} = 20\,\mathrm V$. The capacitor next to the chip supplies the charge of $2\,\mathrm{nC}$, and its voltage falls by only $2\,\mathrm{nC}/100\,\mathrm{nF} = 20\,\mathrm{mV}$. Both laws of this lesson are at work within two nanoseconds.
:::

::: example Supercapacitor against battery {#ex-supercap}
Compare the energy in a $100\,\mathrm F$ supercapacitor at $2.7\,\mathrm V$ with that of an AA cell ($1.5\,\mathrm V$, $2.5\,\mathrm{Ah}$). How much of the energy in the capacitor has been used when its voltage has fallen to half?
::: solution
Capacitor: $\tfrac12(100)(2.7)^2 = 365\,\mathrm J$. Cell: $1.5\times2.5\times3600 = 13\,500\,\mathrm J$, about $37$ times as much. But the capacitor can deliver its energy in seconds and can be charged hundreds of thousands of times.

At half the voltage a quarter of the energy is left, so $75\%$ has been used, $273\,\mathrm J$. The quadratic law helps here: most of the energy is in the upper half of the voltage range.
:::
:::

## Where this leads

We now have elements whose equations contain derivatives. In [[circuits-1/first-order-circuits]] we connect one of them to resistors and sources, and find the exponential response, with the continuity theorem supplying the initial value and the DC steady state the final value. With one of each, energy can swing back and forth between the electric and the magnetic field, which is the subject of [[circuits-1/second-order-circuits]]. For sinusoidal signals both elements obey a generalised Ohm's law, as [[circuits-2/sinusoids-phasors]] explains.

::: history
The first capacitor was the Leyden jar, discovered independently by Ewald von Kleist in 1745 and by Pieter van Musschenbroek in Leiden in 1746, who received a violent shock from it. Alessandro Volta studied the relation between charge, capacity and tension around 1780. Michael Faraday discovered electromagnetic induction in 1831 and later investigated how the insulator between the plates increases the capacitance; the farad is named after him. Joseph Henry, working in Albany, New York, described self-induction in 1832, after noticing the strong sparks that appeared when he interrupted the current in a long coil. The unit of inductance received his name in 1893.
:::

::: summary
- Capacitor: $q = Cv$, $i = C\,\mathrm dv/\mathrm dt$, energy $\tfrac12Cv^2$. Inductor: $\lambda = Li$, $v = L\,\mathrm di/\mathrm dt$, energy $\tfrac12Li^2$.
- Both store energy and return it. Ideal ones dissipate nothing.
- Capacitor voltage and inductor current cannot jump. Capacitor current and inductor voltage can.
- Capacitors in parallel add, in series they add reciprocally. Uncoupled inductors behave like resistors.
- In series, the smallest capacitor has the largest voltage.
- The two elements are dual: exchange voltage with current, $C$ with $L$, series with parallel, open with short.
- In DC steady state, replace capacitors by open circuits and inductors by short circuits, and solve the resistive circuit.
- Interrupting an inductor current produces a large voltage; connecting a charged capacitor to a low resistance produces a large current.
:::

## Exercises

::: exercise Capacitor current {level=1 check="0.02"}
The voltage across a $10\,\mathrm{\mu F}$ capacitor rises linearly by $2\,\mathrm V$ in $1\,\mathrm{ms}$. What is the current, in amperes?
::: solution
$i = C\,\Delta v/\Delta t = 10^{-5}\times2/10^{-3} = 0.02\,\mathrm A = 20\,\mathrm{mA}$.
:::
:::

::: exercise Inductor voltage {level=1 check="0.5"}
The current in a $5\,\mathrm{mH}$ inductor rises linearly by $1\,\mathrm A$ in $10\,\mathrm{ms}$. What is the voltage, in volts?
::: solution
$v = L\,\Delta i/\Delta t = 0.005\times1/0.010 = 0.5\,\mathrm V$.
:::
:::

::: exercise Energy in a capacitor {level=1 check="1.25e-4"}
How much energy, in joules, is stored in a $10\,\mathrm{\mu F}$ capacitor at $5\,\mathrm V$?
::: solution
$w = \tfrac12\times10^{-5}\times25 = 1.25\times10^{-4}\,\mathrm J = 125\,\mathrm{\mu J}$.
:::
:::

::: exercise Series inductance {level=1 check="0.04"}
Two uncoupled $20\,\mathrm{mH}$ inductors are connected in series. What is the total inductance, in henrys?
::: solution
Inductors in series add: $20 + 20 = 40\,\mathrm{mH} = 0.04\,\mathrm H$.
:::
:::

::: exercise DC steady state with a capacitor {level=2 check="10"}
A $1\,\mathrm{k\Omega}$ resistor and a capacitor are in series with a $10\,\mathrm V$ DC source. Find the current and the capacitor voltage, in volts, a long time after connection. Does the answer depend on $R$ or $C$?
::: solution
The capacitor is an open circuit, so $i = 0$. There is no voltage across the resistor, and the capacitor has the full $10\,\mathrm V$. The final values depend on neither $R$ nor $C$. These decide only how long it takes.
:::
:::

::: exercise DC steady state with an inductor {level=2 check="2e-3"}
A $5\,\mathrm{k\Omega}$ resistor and a $10\,\mathrm{mH}$ inductor are in series with a $10\,\mathrm V$ DC source. Find the steady current, in amperes, and the stored energy.
::: solution
The inductor is a short circuit, so $i = 10/5000 = 2\,\mathrm{mA}$ and $w = \tfrac12(0.010)(0.002)^2 = 2\times10^{-8}\,\mathrm J = 20\,\mathrm{nJ}$.
:::
:::

::: exercise Inductance from energy {level=2 check="0.025"}
An inductor carries $2\,\mathrm A$ and stores $50\,\mathrm{mJ}$. What is its inductance, in henrys?
::: solution
$L = 2w/i^2 = 2\times0.050/4 = 0.025\,\mathrm H = 25\,\mathrm{mH}$.
:::
:::

::: exercise Current ripple in a switching converter {level=2 check="14/47"}
In a step-down converter the switch connects a $47\,\mathrm{\mu H}$ inductor between $12\,\mathrm V$ and the output at $5\,\mathrm V$ for $2\,\mathrm{\mu s}$. By how much does the inductor current rise, in amperes? Afterwards the inductor has $-5\,\mathrm V$ across it. How long does it take for the current to return to its starting value?
::: hint
The voltage is constant in each interval, so the current changes linearly.
:::
::: solution
During the first interval the inductor has $12 - 5 = 7\,\mathrm V$, so $\Delta i = v\,\Delta t/L = 7\times2/47 = 0.298\,\mathrm A$. To return, the product of voltage and time must be the same: $5\,\Delta t = 7\times2$, so $\Delta t = 2.8\,\mathrm{\mu s}$. This "volt-second balance" is the starting point of the analysis in [[power-electronics]].
:::
:::

::: exercise The dual circuit {level=3}
A current source $i_s$ feeds a resistor $R$ and a capacitor $C$ in parallel. (a) Write the differential equation for the voltage $v$. (b) Apply the duality exchange to find the dual circuit and its equation. (c) The time constant of the original is $RC$. What is it for the dual, in terms of its own resistance?
::: solution
(a) KCL: $i_s = v/R + C\,\mathrm dv/\mathrm dt = Gv + C\,\mathrm dv/\mathrm dt$.

(b) Exchange $i \leftrightarrow v$, $G \leftrightarrow R$, $C \leftrightarrow L$, parallel $\leftrightarrow$ series: a voltage source $v_s$ in series with a resistor and an inductor, with $v_s = R'i + L\,\mathrm di/\mathrm dt$. The numerical value of the new resistance is the *conductance* of the old resistor: $R' = 1/R$ (in ohms, if $R$ is in ohms). Note that the resistor is not left as it is.

(c) $RC = C/G$ becomes $L/R'$, the time constant of an $RL$ circuit in the next lesson.
:::
:::

::: exercise Measuring mutual inductance {level=3 check="0.005"}
Two coils have a total inductance of $30\,\mathrm{mH}$ when connected in series in one way and $10\,\mathrm{mH}$ when one of them is reversed. Find the mutual inductance, in henrys. If the coils are identical, what is the inductance of each?
::: solution
From [[#eq-mutual]], $L_1 + L_2 + 2M = 30$ and $L_1 + L_2 - 2M = 10\,\mathrm{mH}$. The difference gives $4M = 20$, so $M = 5\,\mathrm{mH} = 0.005\,\mathrm H$. The sum gives $L_1 + L_2 = 20\,\mathrm{mH}$, so each coil has $10\,\mathrm{mH}$.
:::
:::

::: exercise Charge sharing in general {level=3}
A capacitor $C_1$ at voltage $V_1$ is connected in parallel with $C_2$ at voltage $V_2$. Show that the energy lost is

$$
\Delta w = \frac12\,\frac{C_1C_2}{C_1 + C_2}\,(V_1 - V_2)^2,
$$

and interpret the result. What is the dual statement for two inductors?
::: hint
Find the common voltage from the conservation of charge.
:::
::: solution
The common voltage is $V = (C_1V_1 + C_2V_2)/(C_1 + C_2)$. The energy lost is

$$
\Delta w = \tfrac12C_1V_1^2 + \tfrac12C_2V_2^2 - \tfrac12\frac{(C_1V_1 + C_2V_2)^2}{C_1 + C_2}.
$$

Bring everything over the common denominator $2(C_1 + C_2)$. The numerator is $(C_1 + C_2)(C_1V_1^2 + C_2V_2^2) - (C_1V_1 + C_2V_2)^2 = C_1C_2(V_1^2 + V_2^2 - 2V_1V_2) = C_1C_2(V_1 - V_2)^2$.

The loss is zero only if the voltages were equal, and it is the energy of the series combination of the capacitors charged to the voltage *difference*. For [[#ex-chargeshare]]: $\tfrac12\times5\,\mathrm{\mu F}\times100 = 250\,\mathrm{\mu J}$, in agreement.

Dual: if two inductors with currents $I_1$ and $I_2$ are suddenly forced into series, the flux linkage is conserved and the loss is $\tfrac12\dfrac{L_1L_2}{L_1 + L_2}(I_1 - I_2)^2$.
:::
:::
