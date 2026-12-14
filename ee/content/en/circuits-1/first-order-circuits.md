A camera flash needs a few seconds to recharge. A touch-sensitive lamp decides in a few microseconds whether your finger is there. A microprocessor waits a tenth of a second after power-on before it starts, so that its supply voltage can settle. In each case a *time* is set by two components: one that stores energy and one that limits how quickly the energy can flow. Multiply a resistance by a capacitance, or divide an inductance by a resistance, and you obtain a number of seconds.

In this lesson we study circuits with a single energy-storage element. Their behaviour is governed by a first-order differential equation, and the solution is always the same curve, an **exponential** that leaves an initial value and approaches a final value. We derive it carefully once. After that you will not have to solve any differential equation for such circuits: three numbers, found by resistive circuit analysis, determine everything.

We need two results of [[circuits-1/capacitors-inductors]]. Capacitor voltage and inductor current cannot jump, and at DC steady state a capacitor is an open circuit and an inductor a short circuit. The first gives the beginning of the response and the second its end. What remains is the way between them.

## The natural response

### An RC circuit without a source

A capacitor $C$ has been charged to the voltage $V_0$. At $t = 0$ it is connected to a resistor $R$. What happens?

The resistor has the same voltage $v$ as the capacitor and carries the current $v/R$ away from the positive plate. By KCL the current *into* the capacitor is the negative of this:

$$
C\,\frac{\mathrm dv}{\mathrm dt} + \frac vR = 0, \qquad\text{or}\qquad \frac{\mathrm dv}{\mathrm dt} = -\frac{1}{RC}\,v.
$$ {#eq-rcnatural}

Before we solve this equation, let us read it. The voltage falls at a rate that is proportional to the voltage itself. At first the voltage is high, so the current is large and the voltage falls fast. Later there is less voltage, therefore less current and a slower fall. The process slows down as it goes, and never quite finishes. Processes of this kind, such as radioactive decay or a cup of coffee cooling, are exponential.

To solve it, separate the variables and integrate from $0$ to $t$:

$$
\int_{V_0}^{v(t)} \frac{\mathrm dv}{v} = -\int_0^t\frac{\mathrm d\tau}{RC} \quad\Longrightarrow\quad \ln\frac{v(t)}{V_0} = -\frac{t}{RC} \quad\Longrightarrow\quad v(t) = V_0\,e^{-t/RC}.
$$ {#eq-rcdecay}

The initial value is $V_0$ because the capacitor voltage cannot jump when the resistor is connected. This is the **natural response**: what the circuit does with its stored energy when it is left to itself.

### The time constant

The quantity $\tau = RC$ is the **time constant**. Its unit is $\Omega\cdot\mathrm F = (\mathrm V/\mathrm A)(\mathrm A\,\mathrm s/\mathrm V) = \mathrm s$. A large $R$ lets only little current flow, and a large $C$ holds a lot of charge, so either one makes the process slower. The table shows how much is left after some multiples of $\tau$.

| $t/\tau$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $e^{-t/\tau}$ | $0.368$ | $0.135$ | $0.050$ | $0.018$ | $0.007$ |

Two facts are worth remembering. After one time constant $37\%$ is left, so $63\%$ of the way has been covered. After **five time constants** less than $1\%$ is left, and for most purposes the process is finished.

There is also a geometric meaning. The initial slope of $V_0e^{-t/\tau}$ is $-V_0/\tau$. If the voltage kept falling at its initial rate, it would reach zero at exactly $t = \tau$. On an oscilloscope, draw the tangent at the start and see where it meets the final value; that is the time constant.

::: example Discharging a capacitor {#ex-discharge}
A $10\,\mathrm{\mu F}$ capacitor charged to $12\,\mathrm V$ is discharged through $1\,\mathrm{k\Omega}$. Find the time constant, the voltage after one time constant, the time at which the voltage has fallen to $1\,\mathrm V$, and the total heat produced.
::: solution
$\tau = RC = 10^3\times10^{-5} = 10\,\mathrm{ms}$, and $v(t) = 12\,e^{-t/10\,\mathrm{ms}}\,\mathrm V$. After one time constant $v = 12\times0.368 = 4.41\,\mathrm V$.

For $1\,\mathrm V$: $e^{-t/\tau} = 1/12$, so $t = \tau\ln12 = 2.485\,\tau = 24.8\,\mathrm{ms}$. Solving for a time always ends with a logarithm of a *ratio of voltages*.

Heat: the power in the resistor is $v^2/R = 0.144\,e^{-2t/\tau}\,\mathrm W$, with half the time constant of the voltage. Its integral is $0.144\times\tau/2 = 0.72\,\mathrm{mJ}$. This equals the initially stored energy $\tfrac12(10^{-5})(144) = 0.72\,\mathrm{mJ}$, as it must.
:::
:::

::: quiz
A capacitor discharges through a resistor from $8\,\mathrm V$. After $3\,\mathrm{ms}$ the voltage is $4\,\mathrm V$. What is it after $6\,\mathrm{ms}$?
- [ ] $0\,\mathrm V$
- [x] $2\,\mathrm V$
- [ ] $1\,\mathrm V$
- [ ] $2.94\,\mathrm V$
::: solution
In equal times an exponential falls by equal *factors*, not by equal amounts. It halves in $3\,\mathrm{ms}$, so it halves again in the next $3\,\mathrm{ms}$, to $2\,\mathrm V$. The answer $0\,\mathrm V$ assumes a straight line. The time constant is $3/\ln2 = 4.33\,\mathrm{ms}$: the time for halving is $0.693\,\tau$ and not $\tau$. The value $2.94 = 8e^{-1}$ confuses the two.
:::
:::

## The general first-order circuit

Now let there be sources and any number of resistors.

::: definition First-order circuit {#def-foc}
A **first-order circuit** is a linear circuit that contains one capacitor or one inductor (or several that can be combined into one), together with resistors and sources. Its **state variable** is $x = v_C$ or $x = i_L$, the quantity that cannot jump. Its **time constant** is

$$
\tau = R_{\text{th}}C \qquad\text{or}\qquad \tau = \frac{L}{R_{\text{th}}},
$$ {#eq-tau}

where $R_{\text{th}}$ is the Thévenin resistance of the rest of the circuit, as seen from the terminals of the storage element.
:::

Here the theorem of Thévenin pays off. Everything except the storage element is a linear resistive one-port, however complicated. Replace it by $V_{\text{th}}$ and $R_{\text{th}}$. KVL for a capacitor connected to this equivalent is $R_{\text{th}}C\,\dfrac{\mathrm dv_C}{\mathrm dt} + v_C = V_{\text{th}}$. For an inductor, use the Norton form: KCL gives $\dfrac{L}{R_{\text{th}}}\,\dfrac{\mathrm di_L}{\mathrm dt} + i_L = I_{\text{N}}$. Both have the form

$$
\tau\,\frac{\mathrm dx}{\mathrm dt} + x = x_F.
$$ {#eq-firstorder}

::: theorem The first-order response {#thm-foc}
Let the sources be constant for $t > 0$. Then the state variable of a first-order circuit with $\tau > 0$ is

$$
x(t) = x(\infty) + \left[x(0^+) - x(\infty)\right]e^{-t/\tau}, \qquad t \ge 0,
$$ {#eq-foc}

where $x(0^+) = x(0^-)$ is the value at the moment of switching, and $x(\infty) = x_F$ is the DC steady-state value.
:::

::: proof
The final value $x_F$ is constant, so the deviation $y = x - x_F$ has the derivative $\dot y = \dot x$. Equation [[#eq-firstorder]] becomes $\tau\dot y = -y$, which is the equation of the natural response [[#eq-rcnatural]], with the solution $y(t) = y(0)e^{-t/\tau}$. Writing $x$ again, $x(t) - x_F = [x(0^+) - x_F]\,e^{-t/\tau}$. As $t \to \infty$ the exponential vanishes, so $x_F = x(\infty)$. Continuity of the state variable gives $x(0^+) = x(0^-)$ by [[circuits-1/capacitors-inductors#thm-continuity]].
:::

The proof contains the main idea: *the distance from the final value decays exponentially*. Charging and discharging are the same process, seen from different final values.

The response can be divided in two ways, and you will meet both in books. The first is **natural plus forced**: $x(0^+)e^{-t/\tau}$ is what would happen without sources, and $x(\infty)(1 - e^{-t/\tau})$ is what the sources do with zero initial state. The second is **transient plus steady state**: $[x(0^+) - x(\infty)]\,e^{-t/\tau}$ dies out, and $x(\infty)$ remains.

### Charging a capacitor

::: example Charging through a resistor {#ex-charge}
At $t = 0$ an uncharged $100\,\mathrm{\mu F}$ capacitor is connected through $10\,\mathrm{k\Omega}$ to a $10\,\mathrm V$ source. Find the voltage and the current as functions of time, and their values at $t = 0.5\,\mathrm s$.
::: solution
$\tau = RC = (10^4)(10^{-4}) = 1\,\mathrm s$. The initial voltage is $0$ and the final voltage $10\,\mathrm V$, so

$$
v_C(t) = 10 + (0 - 10)e^{-t/1\,\mathrm s} = 10\left(1 - e^{-t}\right)\,\mathrm V \quad (t\text{ in seconds}).
$$

The current is $i = (10 - v_C)/R = 1.0\,e^{-t}\,\mathrm{mA}$. It jumps from zero to $1\,\mathrm{mA}$ at the instant of switching, because the uncharged capacitor has no voltage and acts like a short circuit for a moment. Then it decays.

At $t = 0.5\,\mathrm s$: $e^{-0.5} = 0.6065$, so $v_C = 3.93\,\mathrm V$ and $i = 0.607\,\mathrm{mA}$. Check with KVL: $3.93 + 0.607\times10 = 10\,\mathrm V$.
:::
:::

::: example Time to reach a fraction of the final value {#ex-frac}
In the same circuit, when does the voltage reach $90\%$ and $99\%$ of its final value? How long does it take to rise from $10\%$ to $90\%$?
::: solution
The voltage reaches the fraction $f$ when $1 - e^{-t/\tau} = f$, so

$$
t_f = \tau\ln\frac{1}{1 - f}.
$$ {#eq-fraction}

For $f = 0.9$: $t = \ln10\;\tau = 2.30\,\mathrm s$. For $f = 0.99$: $t = \ln100\;\tau = 4.61\,\mathrm s$. Every further factor of ten in accuracy costs another $2.3\,\tau$.

The **rise time** from $10\%$ to $90\%$ is $\tau(\ln10 - \ln\tfrac{1}{0.9}) = \tau\ln9 = 2.20\,\tau$, here $2.20\,\mathrm s$. It is easily read from an oscilloscope, and $\tau = t_r/2.2$ is a common way of measuring a time constant.
:::
:::

::: widget plot
f: F + (S - F)*exp(-x/T); F + (S - F)*(1 - x/T)
x: 0, 10
y: -2, 12
sliders: S=0:0:10:0.5; F=10:0:10:0.5; T=1:0.2:4:0.1
labels: x(t); \text{tangent at } t = 0
caption: The only curve in this lesson. $S$ is the starting value, $F$ the final value and $T$ the time constant $\tau$. The tangent at $t = 0$ reaches the final value at $t = \tau$. With $S = 0$, $F = 10$ you see a capacitor charging, with $S = 10$, $F = 0$ one discharging, and with $S = 10$, $F = 4$ the circuit of a later example. Change $T$ and only the time axis is stretched.
:::

### Half of the energy is lost

When a capacitor is charged from zero to $V$ by a constant source, the source moves the charge $CV$ at the constant voltage $V$ and delivers $CV^2$. The capacitor stores $\tfrac12CV^2$. The other half is heat in the resistor:

$$
w_R = \int_0^\infty i^2R\,\mathrm dt = \frac{V^2}{R}\int_0^\infty e^{-2t/RC}\,\mathrm dt = \frac{V^2}{R}\cdot\frac{RC}{2} = \tfrac12CV^2.
$$ {#eq-halfloss}

The resistance has cancelled. A smaller $R$ gives a larger current for a shorter time, with the same total loss. This resolves the puzzle of [[circuits-1/capacitors-inductors#ex-chargeshare]], and it has large consequences. Each time a logic gate in a processor switches a small capacitance from $0$ to $V$ and back, the energy $CV^2$ is turned into heat, no matter how good the transistors are. The way out is to lower $V$, or not to charge from a constant voltage.

## The RL circuit

::: proposition Rise and decay of an inductor current {#prop-rl}
An inductor $L$, initially without current, is connected at $t = 0$ in series with $R$ to a source $V$. Then

$$
i_L(t) = \frac VR\left(1 - e^{-t/\tau}\right), \qquad v_L(t) = V e^{-t/\tau}, \qquad \tau = \frac LR.
$$ {#eq-rlrise}

If an inductor with the current $I_0$ is left with a total resistance $R$ in its loop and no source, $i_L(t) = I_0\,e^{-t/\tau}$.
:::

::: proof
Use [[#thm-foc]] with $x = i_L$. The current cannot jump, so $i_L(0^+) = 0$. At DC the inductor is a short circuit, so $i_L(\infty) = V/R$. The voltage is $v_L = L\,\mathrm di_L/\mathrm dt = L\cdot\dfrac VR\cdot\dfrac1\tau\,e^{-t/\tau} = Ve^{-t/\tau}$. For the decay, the final value is zero.
:::

Note that $R$ is in the *denominator* of this time constant. In an $RC$ circuit a large resistance makes the process slow. In an $RL$ circuit it makes it fast, because a large resistance uses up the energy $\tfrac12LI^2$ of a given current more quickly.

::: example Current in a relay-like coil {#ex-rl}
A $20\,\mathrm{mH}$ inductor is connected in series with $100\,\Omega$ to a $12\,\mathrm V$ source at $t = 0$. Find the time constant, the final current, and the current and inductor voltage at $t = 100\,\mathrm{\mu s}$.
::: solution
$\tau = 0.020/100 = 200\,\mathrm{\mu s}$, and $i(\infty) = 12/100 = 120\,\mathrm{mA}$. At $t = 100\,\mathrm{\mu s} = \tau/2$:

$$
i = 120\left(1 - e^{-0.5}\right) = 47.2\,\mathrm{mA}, \qquad v_L = 12\,e^{-0.5} = 7.28\,\mathrm V.
$$

KVL: the resistor has $100\times0.0472 = 4.72\,\mathrm V$, and $4.72 + 7.28 = 12\,\mathrm V$.
:::
:::

::: warning What is continuous and what is not {#warn-continuity}
Only the capacitor *voltage* and the inductor *current* are certain to be the same just before and just after switching. Resistor currents, the capacitor current and the inductor voltage may jump. A very common mistake is to take a current from the circuit *before* the switch operates and use it as the initial value afterwards. The safe route is: find $v_C(0^-)$ or $i_L(0^-)$ from the old circuit, carry only this number over, and calculate everything else in the new circuit at $t = 0^+$.
:::

### Switching off an inductor

::: example A relay with and without a diode {#ex-relay}
A relay coil has $R = 120\,\Omega$ and $L = 0.6\,\mathrm H$ and is fed from $12\,\mathrm V$. (a) Find the steady current and the stored energy. (b) The switch opens, and the only remaining path is a leakage resistance of $10\,\mathrm{k\Omega}$ across the coil. What is the voltage across the coil just afterwards? (c) Now a diode is connected across the coil so that it conducts when the switch opens, with a constant voltage of $0.7\,\mathrm V$. How long does the current last?
::: solution
(a) $I_0 = 12/120 = 0.1\,\mathrm A$, and $w = \tfrac12(0.6)(0.1)^2 = 3\,\mathrm{mJ}$.

(b) The coil current is still $0.1\,\mathrm A$, and it must flow through $10\,\mathrm{k\Omega}$: $0.1\times10^4 = 1000\,\mathrm V$. The switch, which has the supply voltage in addition, sees more than $1000\,\mathrm V$. It will arc, and a transistor in its place would be destroyed.

(c) With the diode, the coil resistance and the diode are in the loop. KVL: $L\,\mathrm di/\mathrm dt + Ri + 0.7 = 0$. This is a first-order equation with $\tau = 0.6/120 = 5\,\mathrm{ms}$ and the "final value" $-0.7/120 = -5.83\,\mathrm{mA}$:

$$
i(t) = -5.83 + 105.83\,e^{-t/5\,\mathrm{ms}}\ \mathrm{mA}.
$$

The current heads for a negative value but stops at zero, because the diode does not conduct backwards. Zero is reached at $t = 5\ln(105.83/5.83) = 14.5\,\mathrm{ms}$. The switch now sees only $12.7\,\mathrm V$.
:::
:::

::: warning The inductive kick {#warn-fly}
Never open the only current path of an inductor. The current continues at its previous value for the first instant, and the voltage rises to whatever is necessary to drive it, with a polarity *opposite* to that during the build-up. Every relay, motor or solenoid that is switched by a transistor needs a **flyback diode** or another path for the current. The diode must be connected so that it *blocks* during normal operation.
:::

The price of the simple diode is a slow release, $15\,\mathrm{ms}$ in the example. A resistor in series with the diode speeds it up, since $\tau = L/(R + R_d)$, but the voltage on the switch increases to $I_0R_d$ above the supply. Fast *and* gentle is not possible: the energy has to go somewhere, and fast means high power.

## The universal method

In practice we want not only the state variable but any voltage or current in the circuit.

::: theorem Every variable has the same form {#thm-universal}
In a first-order circuit with constant sources for $t > t_0$, *every* voltage and current $y$ is

$$
y(t) = y(\infty) + \left[y(t_0^+) - y(\infty)\right]e^{-(t - t_0)/\tau}, \qquad t > t_0,
$$ {#eq-universal}

with the same time constant $\tau$ for all of them.
:::

::: proof
Replace the capacitor by a voltage source of value $v_C(t)$, or the inductor by a current source of value $i_L(t)$. The other voltages and currents in the circuit are unchanged. The circuit is now resistive and linear, so by [[circuits-1/network-theorems#def-linear]] $y(t) = a\,x(t) + b$, with constants $a$ and $b$, where $b$ collects the constant sources. Insert [[#eq-foc]], shifted to the starting time $t_0$:

$$
y(t) = \left[a\,x(\infty) + b\right] + a\left[x(t_0) - x(\infty)\right]e^{-(t - t_0)/\tau}.
$$

The first bracket is $y(\infty)$. At $t = t_0^+$ the equation says that the coefficient of the exponential is $y(t_0^+) - y(\infty)$.
:::

::: algorithm The three-number method {#alg-three}
1. **Before switching:** in the old circuit, normally in DC steady state, find $v_C(t_0^-)$ or $i_L(t_0^-)$.
2. **Just after:** draw the *new* circuit at $t_0^+$, with the capacitor replaced by a voltage source $v_C(t_0^-)$ or the inductor by a current source $i_L(t_0^-)$. Find $y(t_0^+)$.
3. **Long after:** in the new circuit, replace the capacitor by an open circuit or the inductor by a short circuit. Find $y(\infty)$.
4. **Time constant:** set the independent sources of the new circuit to zero, and find $R_{\text{th}}$ at the terminals of the storage element.
5. Insert the numbers in [[#eq-universal]]. Check the units, the limits, and one Kirchhoff equation.
:::

::: example A switched circuit {#ex-universal}
A $3\,\mathrm{\mu F}$ capacitor has been charged to $10\,\mathrm V$. It is in parallel with $R_2 = 2\,\mathrm{k\Omega}$ from the instant $t = 0$, when a switch also connects the pair through $R_1 = 4\,\mathrm{k\Omega}$ to a $12\,\mathrm V$ source. Find the capacitor voltage and the current $i_1$ in $R_1$.

```text
       t=0     4k
   +---o/o----[==]----o---------+
   |          i1 -->  |         |
  (+) 12 V           === 3u    [ ] 2k
  (-)                 |        [ ]
   |                  |         |
   +------------------o---------+
```
::: solution
*Initial values:* $v_C(0^+) = 10\,\mathrm V$, by continuity. Then $i_1(0^+) = (12 - 10)/4 = 0.5\,\mathrm{mA}$. Before switching it was zero, so it jumps.

*Final values:* with the capacitor open, the resistors form a divider: $v_C(\infty) = 12\times2/6 = 4\,\mathrm V$, and $i_1(\infty) = 12/6 = 2\,\mathrm{mA}$.

*Time constant:* with the source shorted, the capacitor sees $4\parallel2 = 1.333\,\mathrm{k\Omega}$, so $\tau = 1.333\times3 = 4\,\mathrm{ms}$ (kilohms times microfarads give milliseconds).

$$
v_C(t) = 4 + 6\,e^{-t/4\,\mathrm{ms}}\ \mathrm V, \qquad i_1(t) = 2 - 1.5\,e^{-t/4\,\mathrm{ms}}\ \mathrm{mA}.
$$

Check KVL at all times: $4i_1 + v_C = 8 - 6e^{-t/\tau} + 4 + 6e^{-t/\tau} = 12\,\mathrm V$. The capacitor *discharges* although a $12\,\mathrm V$ source has been connected, since its final voltage is below its initial one. Note also that $\tau$ is neither $R_1C$ nor $R_2C$.
:::
:::

When there are several switching times, apply the method repeatedly. The final value of the state variable in one interval, at the moment when the next switch operates, is the initial value for the next. It does not matter if the steady state has not been reached.

::: example A voltage pulse {#ex-pulse}
A series circuit of $R = 1\,\mathrm{k\Omega}$ and $C = 1\,\mathrm{\mu F}$, initially uncharged, receives a pulse of $5\,\mathrm V$ that lasts for $2\,\mathrm{ms}$. After that the source is at $0\,\mathrm V$. Find the capacitor voltage at $t = 2\,\mathrm{ms}$ and at $t = 5\,\mathrm{ms}$.
::: solution
$\tau = 1\,\mathrm{ms}$ in both intervals, because a source at zero volts is a short circuit and the resistor is still in the loop.

For $0 < t < 2\,\mathrm{ms}$: $v_C = 5(1 - e^{-t/\tau})$, which reaches $5(1 - e^{-2}) = 4.32\,\mathrm V$. The capacitor "wanted" to go to $5\,\mathrm V$ but did not get there.

For $t > 2\,\mathrm{ms}$: the initial value is $4.32\,\mathrm V$, the final value $0$, and the time is counted from $2\,\mathrm{ms}$. At $t = 5\,\mathrm{ms}$, $v_C = 4.32\,e^{-3} = 0.215\,\mathrm V$.
:::
:::

::: widget plot
f: if(x<0, 0, if(x<2, 5, 0)); if(x<0, 0, if(x<2, 5*(1-exp(-x/T)), 5*(1-exp(-2/T))*exp(-(x-2)/T)))
x: -0.5, 10
y: -0.5, 6
sliders: T=1:0.1:5:0.1
labels: v_s\ \text{(V)}; v_C\ \text{(V)}
caption: The response of an $RC$ circuit to a $2\,\mathrm{ms}$ pulse, with the time constant $T$ in milliseconds. With $T = 0.1$ the capacitor follows the pulse and only the corners are rounded. With $T = 5$ it has hardly begun to charge when the pulse ends, and the voltage looks like a small triangle. A digital signal on a long wire suffers in the same way: if the pulses are shorter than a few time constants, they do not arrive.
:::

::: quiz
In a first-order circuit $v_C$ has the time constant $5\,\mathrm{ms}$. What is the time constant of the *current* in one of the resistors of that circuit?
- [x] $5\,\mathrm{ms}$
- [ ] $2.5\,\mathrm{ms}$
- [ ] It depends on the value of that resistor
- [ ] A current in a resistor has no time constant
::: solution
By [[#thm-universal]] all the voltages and currents in the circuit share one time constant. It belongs to the circuit and not to an element. The *power* in a resistor, which is proportional to the square of the current, contains the exponent $-2t/\tau$ and can decay with $2.5\,\mathrm{ms}$, but power is not a linear variable.
:::
:::

## Design with time constants

::: example A power-on reset {#ex-reset}
A microcontroller with a $3.3\,\mathrm V$ supply is held in reset until the voltage at its reset pin reaches $70\%$ of the supply. The reset must last at least $100\,\mathrm{ms}$. Design an $RC$ circuit. The capacitor has a tolerance of $\pm20\%$ and the resistor $\pm1\%$.
::: solution
By [[#eq-fraction]] with $f = 0.7$, $t = \tau\ln(1/0.3) = 1.204\,\tau$. The supply voltage has cancelled, which is convenient.

In the worst case $\tau$ is smaller than nominal by the factor $0.8\times0.99 = 0.792$. So the nominal time must be $100/0.792 = 126\,\mathrm{ms}$, and $\tau \ge 126/1.204 = 105\,\mathrm{ms}$.

Choose $C = 1\,\mathrm{\mu F}$ and $R = 120\,\mathrm{k\Omega}$: $\tau = 120\,\mathrm{ms}$, the nominal time is $144\,\mathrm{ms}$, and the worst case is $114\,\mathrm{ms}$. The resistor should not be much larger, because the leakage current of the pin would then shift the voltage. With $100\,\mathrm{k\Omega}$ the nominal time is $120\,\mathrm{ms}$, which looks sufficient, but the worst case is $95\,\mathrm{ms}$: some of the boards would start too early.
:::
:::

### Op-amp circuits with one capacitor

The integrator of [[circuits-1/operational-amplifiers#def-integrator]] is a first-order circuit of a special kind: its output is a ramp, which never reaches a final value. Place a resistor $R_f$ in parallel with the capacitor $C$, and the usual exponential returns.

::: example A leaky integrator {#ex-leaky}
An inverting amplifier has $R_1 = 10\,\mathrm{k\Omega}$, and in its feedback path $R_f = 100\,\mathrm{k\Omega}$ in parallel with $C = 1\,\mathrm{\mu F}$. At $t = 0$ the input jumps from $0$ to $0.5\,\mathrm V$. Find the output.
::: solution
KCL at the virtual ground: $\dfrac{v_{\text{in}}}{R_1} = -\dfrac{v_{\text{out}}}{R_f} - C\,\dfrac{\mathrm dv_{\text{out}}}{\mathrm dt}$, or

$$
R_fC\,\frac{\mathrm dv_{\text{out}}}{\mathrm dt} + v_{\text{out}} = -\frac{R_f}{R_1}\,v_{\text{in}}.
$$

This has the standard form, with $\tau = R_fC = 0.1\,\mathrm s$ and the final value $-10\times0.5 = -5\,\mathrm V$. The capacitor voltage cannot jump, so the output starts at zero:

$$
v_{\text{out}}(t) = -5\left(1 - e^{-t/0.1\,\mathrm s}\right)\,\mathrm V.
$$

The initial slope is $-5/0.1 = -50\,\mathrm{V/s}$, the same as for the pure integrator, $-v_{\text{in}}/(R_1C)$. For times much shorter than $\tau$ the circuit integrates. For times much longer it is an amplifier with gain $-10$. The resistor $R_f$ limits the drift that made the pure integrator impractical.
:::
:::

::: remark When the exponential grows {#rem-unstable}
With dependent sources $R_{\text{th}}$ can be negative (see the exercises of [[circuits-1/network-theorems]]). Then $\tau < 0$, and $e^{-t/\tau}$ *grows*. The voltage increases until some element leaves its linear range. The circuit is **unstable**. Positive feedback around an op-amp does exactly this, and it is used on purpose in memory cells and switches. Formula [[#eq-foc]] remains valid while the circuit is linear, but $x(\infty)$ then is a point that the circuit runs away *from*.
:::

::: application Time constants around us {#app-timeconstants}
A touch sensor measures the time in which a small capacitance charges through a resistor: the finger adds a few picofarads and makes the time longer. A defibrillator charges a capacitor of about $100\,\mathrm{\mu F}$ to some $2000\,\mathrm V$ in several seconds and discharges it through the chest, about $50\,\Omega$, with $\tau \approx 5\,\mathrm{ms}$. The same stored energy, taken in slowly and released fast. And the membrane of a nerve cell is a capacitor in parallel with ion channels that act as resistors, with a time constant of about ten milliseconds, which limits how quickly neurons react.
:::

## Where this leads

With two storage elements that cannot be combined, the equation becomes second-order. If both are of the same kind, the response is a sum of two exponentials, and if one is a capacitor and the other an inductor, it can oscillate. That is the subject of [[circuits-1/second-order-circuits]]. The time constant has a second life in the frequency domain: the circuit that needs the time $RC$ to respond is a low-pass filter with the corner frequency $1/(RC)$, as [[circuits-2/frequency-response]] shows. For sources that are neither constant nor sinusoidal, [[circuits-2/laplace-circuit-analysis]] provides a general method.

::: history
Hermann von Helmholtz derived the exponential rise and decay of the current in a circuit with self-induction in 1851, in a study of brief induced currents that he needed for his experiments on nerves. William Thomson, later Lord Kelvin, analysed in 1855 how the resistance and capacitance of a submarine telegraph cable spread out the signals, a problem of great commercial interest when the Atlantic cable was being planned. In the 1930s Harold Edgerton at MIT used the slow charging and fast discharging of capacitors to take his famous flash photographs of splashes and bullets. The 555 timer, designed by Hans Camenzind and sold by Signetics from 1972, turns the exponential of one capacitor into a precise time, and is still manufactured in enormous numbers.
:::

::: summary
- A circuit with one capacitor or inductor obeys $\tau\dot x + x = x_F$, where $x$ is $v_C$ or $i_L$.
- The time constant is $\tau = R_{\text{th}}C$ or $\tau = L/R_{\text{th}}$, where $R_{\text{th}}$ is the resistance seen by the storage element with the sources off.
- Every voltage and current is $y(t) = y(\infty) + [y(0^+) - y(\infty)]\,e^{-t/\tau}$. Find the initial value, the final value and $\tau$.
- Only $v_C$ and $i_L$ carry over from before the switching to after it. Everything else is calculated anew at $t = 0^+$.
- After one $\tau$ $63\%$ of the change has taken place, after five more than $99\%$. The time to reach the fraction $f$ is $\tau\ln\frac{1}{1 - f}$, and the $10$–$90\%$ rise time is $2.2\,\tau$.
- Charging a capacitor from a constant voltage source wastes $\tfrac12CV^2$, whatever the resistance.
- Interrupting an inductor current creates a large voltage. Provide a path for the current, such as a flyback diode.
:::

## Exercises

::: exercise Time constant of an RC circuit {level=1 check="0.1"}
Find the time constant, in seconds, of a $2\,\mathrm{k\Omega}$ resistor with a $50\,\mathrm{\mu F}$ capacitor. After what time is the response practically complete?
::: solution
$\tau = 2000\times50\times10^{-6} = 0.1\,\mathrm s$. After $5\tau = 0.5\,\mathrm s$.
:::
:::

::: exercise Voltage after one time constant {level=1 check="10*(1-exp(-1))"}
An uncharged capacitor is charged from a $10\,\mathrm V$ source with $\tau = 1\,\mathrm{ms}$. What is its voltage at $t = 1\,\mathrm{ms}$?
::: solution
$v = 10(1 - e^{-1}) = 6.32\,\mathrm V$.
:::
:::

::: exercise Time constant of an RL circuit {level=1 check="5e-5"}
Find the time constant, in seconds, of a $100\,\mathrm{mH}$ inductor with a $2\,\mathrm{k\Omega}$ resistor. What happens to it if the resistance is doubled?
::: solution
$\tau = 0.1/2000 = 5\times10^{-5}\,\mathrm s = 50\,\mathrm{\mu s}$. With twice the resistance it is halved to $25\,\mathrm{\mu s}$, the opposite of an $RC$ circuit.
:::
:::

::: exercise Discharge {level=1 check="10*exp(-1)"}
A $1\,\mathrm{\mu F}$ capacitor charged to $10\,\mathrm V$ is discharged through $10\,\mathrm{k\Omega}$. What is its voltage after $10\,\mathrm{ms}$?
::: solution
$\tau = 10^4\times10^{-6} = 10\,\mathrm{ms}$, so $v = 10e^{-1} = 3.68\,\mathrm V$.
:::
:::

::: exercise Inductor current at a given time {level=2 check="0.05*(1-exp(-1.5))"}
At $t = 0$ a $30\,\mathrm{mH}$ inductor without current is connected through $300\,\Omega$ to $15\,\mathrm V$. Find the current at $t = 150\,\mathrm{\mu s}$, in amperes, and the voltage across the inductor at that time.
::: solution
$\tau = 0.030/300 = 100\,\mathrm{\mu s}$ and $i(\infty) = 50\,\mathrm{mA}$. With $t/\tau = 1.5$, $i = 0.05(1 - e^{-1.5}) = 0.05\times0.7769 = 38.8\,\mathrm{mA}$, and $v_L = 15e^{-1.5} = 3.35\,\mathrm V$. KVL: $300\times0.0388 = 11.65\,\mathrm V$, and $11.65 + 3.35 = 15\,\mathrm V$.
:::
:::

::: exercise Time to a given accuracy {level=2 check="ln(1000)"}
An analogue-to-digital converter charges an internal capacitor through the resistance of the source. The voltage must come within $0.1\%$ of its final value before the conversion begins. How many time constants must it wait?
::: solution
$e^{-t/\tau} = 0.001$, so $t/\tau = \ln1000 = 6.91$. For $1\%$ it would be $4.61$. The familiar five time constants are not enough for precise converters.
:::
:::

::: exercise Energy lost in charging {level=2 check="5e-5"}
A $1\,\mathrm{\mu F}$ capacitor is charged from $0$ to $10\,\mathrm V$ by a $10\,\mathrm V$ source through a resistor. How much energy is lost as heat, in joules? What changes if the resistance is ten times larger?
::: solution
The source delivers $CV^2 = 100\,\mathrm{\mu J}$, and the capacitor stores $\tfrac12CV^2 = 50\,\mathrm{\mu J}$, so $50\,\mathrm{\mu J} = 5\times10^{-5}\,\mathrm J$ is lost. A larger resistance makes the process ten times slower, but the energy lost is the same.
:::
:::

::: exercise Initial values after switching {level=2 check="-0.005"}
A $10\,\mathrm V$ source has been connected for a long time through $1\,\mathrm{k\Omega}$ to a capacitor. At $t = 0$ the source and its resistor are removed, and a $2\,\mathrm{k\Omega}$ resistor is connected across the capacitor. Find the capacitor current, with the arrow entering its $+$ terminal, at $t = 0^-$ and at $t = 0^+$. Enter the value at $0^+$ in amperes.
::: solution
At $0^-$ the circuit is in DC steady state, so the current is zero and $v_C = 10\,\mathrm V$. At $0^+$ the voltage is still $10\,\mathrm V$, and the $2\,\mathrm{k\Omega}$ resistor draws $5\,\mathrm{mA}$ out of the capacitor: $i_C(0^+) = -5\,\mathrm{mA}$. The voltage is continuous and the current jumps.
:::
:::

::: exercise A switched RL circuit {level=2 check="0.1*exp(-1)"}
A $24\,\mathrm V$ source feeds a $40\,\mathrm{mH}$ inductor through $240\,\Omega$, and the circuit is in steady state. At $t = 0$ the source is disconnected, and at the same moment the inductor is connected across a $400\,\Omega$ resistor. Find the current after $100\,\mathrm{\mu s}$, in amperes, and the largest voltage across the resistor.
::: solution
$i(0^-) = 24/240 = 0.1\,\mathrm A = i(0^+)$. In the new circuit $\tau = 0.040/400 = 100\,\mathrm{\mu s}$ and the final value is zero, so $i(100\,\mathrm{\mu s}) = 0.1e^{-1} = 36.8\,\mathrm{mA}$. The largest voltage is at $t = 0^+$: $400\times0.1 = 40\,\mathrm V$, more than the source ever supplied.
:::
:::

::: exercise Why can the current not jump? {level=3}
(a) Show with an energy argument that the current in an inductor cannot jump if all powers are finite. (b) A student says: "In the relay example the diode prevents the voltage from jumping." Correct the statement.
::: solution
(a) The stored energy is $w = \tfrac12Li^2$. A jump of $i$ from $I_1$ to $I_2$ with $I_1^2 \ne I_2^2$ changes $w$ by a finite amount in zero time, which requires infinite power. If $I_2 = -I_1$, the energy is the same, but then use $v = L\,\mathrm di/\mathrm dt$: a jump of $i$ would need an infinite voltage, and this covers every case.

(b) The inductor voltage *does* jump, with or without the diode: from $0$ in steady state to $-(0.7 + Ri)$ measured across the ideal inductor, or from $+12\,\mathrm V$ to $-0.7\,\mathrm V$ across the coil with its resistance. The diode *limits the size* of the jump by offering a path with a low voltage. What does not jump is the current.
:::
:::

::: exercise A circuit with a dependent source {level=3 check="0.001"}
A $1\,\mathrm{\mu F}$ capacitor with the voltage $v$ is connected in parallel with a $2\,\mathrm{k\Omega}$ resistor and a voltage-controlled current source that draws the current $gv$ from the same node, with $g = 0.5\,\mathrm{mS}$. (a) Find the time constant, in seconds. (b) For which values of $g$ is the circuit unstable?
::: solution
(a) A test voltage $v_t$ draws $v_t/2 + 0.5v_t = v_t$ (mA), so $R_{\text{th}} = 1\,\mathrm{k\Omega}$ and $\tau = 1\,\mathrm{ms}$.

(b) In general $1/R_{\text{th}} = 1/R + g$, and KCL gives $C\dot v = -(1/R + g)v$. The response decays if $1/R + g > 0$ and grows if $g < -1/R = -0.5\,\mathrm{mS}$, when the dependent source supplies more current than the resistor draws.
:::
:::

::: exercise A relaxation oscillator {level=3 check="2*0.001*ln(3)"}
The output of an op-amp with positive feedback is either $+V_0$ or $-V_0$. It switches from $+V_0$ to $-V_0$ when the voltage of a capacitor reaches $+V_0/2$, and back when it reaches $-V_0/2$. The capacitor, $C = 100\,\mathrm{nF}$, is connected to the output through $R = 10\,\mathrm{k\Omega}$. Find the period of the oscillation, in seconds, and show that it does not depend on $V_0$.
::: hint
Consider one half period. The capacitor starts at $-V_0/2$ and heads for $+V_0$, but is stopped at $+V_0/2$.
:::
::: solution
During a half period with the output at $+V_0$,

$$
v(t) = V_0 + \left(-\tfrac12V_0 - V_0\right)e^{-t/\tau} = V_0\left(1 - \tfrac32e^{-t/\tau}\right).
$$

It reaches $\tfrac12V_0$ when $\tfrac32e^{-t/\tau} = \tfrac12$, that is $t = \tau\ln3$. The other half period is the same by symmetry, so

$$
T = 2RC\ln3 = 2\times10^{-3}\times1.0986 = 2.20\,\mathrm{ms},
$$

a frequency of $455\,\mathrm{Hz}$. $V_0$ cancels, because all the voltages are proportional to it. The circuit never settles: each time it comes near a steady state, the target is changed.
:::
:::
