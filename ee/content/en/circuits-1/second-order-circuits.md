Drop a glass ball into a bowl. It does not go straight to the bottom and stop. It overshoots, climbs the other side, comes back, and settles after several swings. If the bowl is filled with honey, the ball creeps down and never overshoots. Circuits can do both. Connect a step of $10\,\mathrm V$ to a coil and a capacitor, and the capacitor voltage may shoot up to $13.5\,\mathrm V$ and ring like a bell before it settles; with more resistance in the circuit it rises calmly to $10\,\mathrm V$.

The circuits of the previous lesson could not do this. With one storage element the response always moves directly towards its final value. Ringing requires *two* stores of different kinds, between which energy can swing to and fro: the electric field of a capacitor and the magnetic field of an inductor. Sometimes the ringing is what we want, as in the tuned circuit of a radio. More often it is a nuisance: it destroys transistors by overvoltage, makes digital signals cross a threshold twice, and makes a power supply overshoot.

In this lesson we derive the differential equation of the series and the parallel $RLC$ circuit, solve it completely, and learn to read the behaviour from two numbers. One says how fast the circuit *wants* to oscillate, and the other how strongly it is damped.

## The differential equation

### A series circuit

```text
            R            L
   +------[===]-------[uuuu]-----+
   |       i -->                 |  +
  (+) Vs                        ===   v
  (-)                            |  C -
   |                             |
   +-----------------------------+
```

The source $V_s$ is constant for $t > 0$. KVL around the loop says

$$
Ri + L\,\frac{\mathrm di}{\mathrm dt} + v = V_s.
$$

The current charges the capacitor, $i = C\,\mathrm dv/\mathrm dt$. Insert this, and $\mathrm di/\mathrm dt = C\,\mathrm d^2v/\mathrm dt^2$:

$$
LC\,\frac{\mathrm d^2v}{\mathrm dt^2} + RC\,\frac{\mathrm dv}{\mathrm dt} + v = V_s.
$$ {#eq-seriesode}

::: definition Second-order circuit {#def-soc}
A **second-order circuit** is a linear circuit with two independent storage elements. Each of its voltages and currents $x$ satisfies a differential equation of the form

$$
\frac{\mathrm d^2x}{\mathrm dt^2} + 2\alpha\,\frac{\mathrm dx}{\mathrm dt} + \omega_0^2\,x = \omega_0^2\,x(\infty)
$$ {#eq-standard}

if the sources are constant. The constant $\alpha$ is the **damping coefficient** (or neper frequency), and $\omega_0$ is the **undamped natural frequency**, also called the resonant frequency. Both are in $\mathrm s^{-1}$.
:::

"Independent" means that the two elements cannot be combined into one. Two capacitors in parallel are only one store.

Dividing [[#eq-seriesode]] by $LC$ and comparing, we find for the **series** circuit

$$
\alpha = \frac{R}{2L}, \qquad \omega_0 = \frac{1}{\sqrt{LC}}.
$$ {#eq-seriesparams}

Two storage elements need two initial values. From the continuity of $v$ and $i$ we have

$$
v(0^+) = v(0^-), \qquad \frac{\mathrm dv}{\mathrm dt}(0^+) = \frac{i(0^+)}{C} = \frac{i(0^-)}{C}.
$$ {#eq-initial}

### The oscillation without resistance

Let us first set $R = 0$ and leave out the source. Then $\ddot v = -\omega_0^2v$: the second derivative is proportional to the negative of the function itself, which is the property of sine and cosine. A capacitor charged to $V_0$ and connected to a coil gives

$$
v(t) = V_0\cos\omega_0t, \qquad i(t) = C\dot v = -V_0\sqrt{\frac CL}\,\sin\omega_0t.
$$ {#eq-lossless}

The story behind the formula: the capacitor begins to discharge into the coil. When it is empty, the current has reached its maximum, and all the energy is in the magnetic field. But the current cannot stop suddenly, so it goes on and charges the capacitor with the opposite polarity, until the coil has given up all its energy. Then the process runs backwards. This is an electrical pendulum, and the total energy $\tfrac12Cv^2 + \tfrac12Li^2 = \tfrac12CV_0^2$ stays the same.

::: example A lossless LC circuit {#ex-lc}
A $10\,\mathrm{\mu F}$ capacitor charged to $10\,\mathrm V$ is connected to a $10\,\mathrm{mH}$ coil. Find the frequency of the oscillation and the maximum current, if losses are neglected.
::: solution
$\omega_0 = 1/\sqrt{10^{-2}\times10^{-5}} = 1/\sqrt{10^{-7}} = 3162\,\mathrm{rad/s}$, and $f_0 = \omega_0/2\pi = 503\,\mathrm{Hz}$.

Maximum current from the energy: $\tfrac12LI^2 = \tfrac12CV_0^2$, so $I = V_0\sqrt{C/L} = 10\times\sqrt{10^{-3}} = 0.316\,\mathrm A$. The quantity $\sqrt{L/C} = 31.6\,\Omega$ plays the part of a resistance, the ratio of the peak voltage to the peak current. It is called the **characteristic impedance** of the $LC$ circuit, and we shall see that it is the yardstick for every resistance in it.
:::
:::

## The characteristic equation

Now the general case. Let $y = x - x(\infty)$ be the deviation from the final value. It satisfies

$$
\ddot y + 2\alpha\,\dot y + \omega_0^2\,y = 0.
$$ {#eq-homogeneous}

In the first-order case the solution was an exponential, so we try $y = Ae^{st}$. Each derivative gives a factor $s$, and $Ae^{st}(s^2 + 2\alpha s + \omega_0^2) = 0$.

::: theorem The characteristic equation {#thm-char}
The function $e^{st}$ solves [[#eq-homogeneous]] exactly when $s$ satisfies the **characteristic equation**

$$
s^2 + 2\alpha s + \omega_0^2 = 0, \qquad s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}.
$$ {#eq-char}

The roots are called the **natural frequencies** of the circuit. The character of the response depends only on the **damping ratio**

$$
\zeta = \frac{\alpha}{\omega_0}.
$$ {#eq-zeta}

For $\zeta > 1$ the roots are real and different, for $\zeta = 1$ they are equal, and for $0 \le \zeta < 1$ they are complex conjugates. For the series $RLC$ circuit, $\zeta = \dfrac R2\sqrt{\dfrac CL}$.
:::

::: proof
The factor $e^{st}$ is never zero, so the bracket must be zero. The quadratic formula gives the roots, and the sign of $\alpha^2 - \omega_0^2$ distinguishes the cases. For the series circuit, $\zeta = \dfrac{R}{2L}\sqrt{LC} = \dfrac R2\sqrt{\dfrac CL}$.
:::

The equation is linear, so if $e^{s_1t}$ and $e^{s_2t}$ are solutions, every combination $A_1e^{s_1t} + A_2e^{s_2t}$ is one too. It has two free constants, which the two initial conditions determine. The [course on ordinary differential equations of Maths Atlas](/a/maths/course.php?c=ode) proves that there are no other solutions.

::: proposition The three damping regimes {#prop-damp}
The solutions of [[#eq-homogeneous]] are:

- **Overdamped**, $\zeta > 1$: $y = A_1e^{s_1t} + A_2e^{s_2t}$ with two negative real roots. It is a sum of two decays and does not oscillate.
- **Critically damped**, $\zeta = 1$: $y = (A_1 + A_2t)\,e^{-\alpha t}$.
- **Underdamped**, $\zeta < 1$: $y = e^{-\alpha t}(B_1\cos\omega_dt + B_2\sin\omega_dt)$, an oscillation with the **damped frequency** $\omega_d = \sqrt{\omega_0^2 - \alpha^2} = \omega_0\sqrt{1 - \zeta^2}$ inside an envelope that decays as $e^{-\alpha t}$.
:::

::: proof
*Overdamped:* shown above. Both roots are negative, since $\sqrt{\alpha^2 - \omega_0^2} < \alpha$.

*Critically damped:* the two roots coincide, and we have only one exponential. Try $y = te^{-\alpha t}$: $\dot y = (1 - \alpha t)e^{-\alpha t}$ and $\ddot y = (\alpha^2t - 2\alpha)e^{-\alpha t}$. Then $\ddot y + 2\alpha\dot y + \alpha^2y = \left[\alpha^2t - 2\alpha + 2\alpha - 2\alpha^2t + \alpha^2t\right]e^{-\alpha t} = 0$, so this is the second solution.

*Underdamped:* the roots are $s = -\alpha \pm j\omega_d$, and by Euler's formula $e^{(-\alpha \pm j\omega_d)t} = e^{-\alpha t}(\cos\omega_dt \pm j\sin\omega_dt)$. The sum and the difference of the two, suitably scaled, are the real solutions $e^{-\alpha t}\cos\omega_dt$ and $e^{-\alpha t}\sin\omega_dt$.
:::

::: widget plot
f: 1 - if(z < 1, exp(-z*x)*(cos(sqrt(abs(1 - z^2) + 1e-9)*x) + z*sin(sqrt(abs(1 - z^2) + 1e-9)*x)/sqrt(abs(1 - z^2) + 1e-9)), exp(-z*x)*(cosh(sqrt(abs(1 - z^2) + 1e-9)*x) + z*sinh(sqrt(abs(1 - z^2) + 1e-9)*x)/sqrt(abs(1 - z^2) + 1e-9))); 1
x: 0, 20
y: 0, 2
sliders: z=0.3:0.02:3:0.02
labels: v_C/V_s; \text{final value}
caption: Step response of the capacitor voltage for a damping ratio $\zeta = z$, against the dimensionless time $\omega_0t$. Begin with $z$ near zero, where the voltage swings to almost twice the source voltage, and increase it. The overshoot shrinks and disappears at $z = 1$. Continue to $z = 3$: the response becomes slow again. Both too little and too much damping delay the arrival at the final value.
:::

::: quiz
A series $RLC$ circuit is critically damped. Which change makes it ring?
- [x] Reducing $R$
- [ ] Reducing $L$
- [ ] Increasing $C$
- [ ] Increasing the source voltage
::: solution
$\zeta = \frac R2\sqrt{C/L}$, so $\zeta < 1$ results from a smaller $R$, a larger $L$ or a smaller $C$. The middle options change it in the wrong direction. The source voltage scales the whole response but does not affect its shape, since the circuit is linear.
:::
:::

## The underdamped response

::: theorem Step response of the underdamped series circuit {#thm-udamp}
Let the series $RLC$ circuit be at rest, $v = 0$ and $i = 0$, and let the voltage $V_s$ be connected at $t = 0$. If $\zeta < 1$,

$$
v(t) = V_s\left[1 - e^{-\alpha t}\left(\cos\omega_dt + \frac{\alpha}{\omega_d}\sin\omega_dt\right)\right], \qquad i(t) = \frac{V_s}{\omega_dL}\,e^{-\alpha t}\sin\omega_dt.
$$ {#eq-udamp}

The first and highest maximum of $v$ is at $t_p = \pi/\omega_d$, and it exceeds the final value by the relative **overshoot**

$$
\frac{v(t_p) - V_s}{V_s} = e^{-\alpha\pi/\omega_d} = e^{-\pi\zeta/\sqrt{1 - \zeta^2}}.
$$ {#eq-overshoot}
:::

::: proof
The final value is $v(\infty) = V_s$, since at DC no current flows. So $v = V_s + e^{-\alpha t}(B_1\cos\omega_dt + B_2\sin\omega_dt)$. From $v(0) = 0$ we get $B_1 = -V_s$. The derivative at $t = 0$ is $-\alpha B_1 + \omega_dB_2$, and it must be $i(0)/C = 0$, so $B_2 = \alpha B_1/\omega_d = -\alpha V_s/\omega_d$. This gives $v(t)$.

For the current, differentiate. The cosine terms cancel, and what is left is $\dot v = V_se^{-\alpha t}\left(\omega_d + \dfrac{\alpha^2}{\omega_d}\right)\sin\omega_dt = V_s\,\dfrac{\omega_0^2}{\omega_d}\,e^{-\alpha t}\sin\omega_dt$. Multiply by $C$ and use $\omega_0^2C = 1/L$.

The voltage has its extrema where $\dot v = 0$, that is $\omega_dt = \pi, 2\pi, 3\pi, \dots$ At the first one, $\cos\pi = -1$ and $\sin\pi = 0$, so $v(t_p) = V_s(1 + e^{-\alpha\pi/\omega_d})$.
:::

The overshoot depends on $\zeta$ alone. Some values: $\zeta = 0.2$ gives $53\%$, $0.4$ gives $25\%$, $0.6$ gives $9.5\%$ and $0.7$ gives $4.6\%$.

::: example Ringing after a step {#ex-udamp}
A series circuit has $R = 20\,\Omega$, $L = 10\,\mathrm{mH}$ and $C = 10\,\mathrm{\mu F}$. At $t = 0$ a $10\,\mathrm V$ source is connected, and everything is zero before. Find the response, the maximum voltage and the time at which it occurs.
::: solution
$$
\alpha = \frac{20}{2\times0.01} = 1000\,\mathrm{s^{-1}}, \qquad \omega_0 = 3162\,\mathrm{rad/s}, \qquad \zeta = 0.316, \qquad \omega_d = \sqrt{10^7 - 10^6} = 3000\,\mathrm{rad/s}.
$$

The circuit is underdamped. With $\alpha/\omega_d = \tfrac13$,

$$
v(t) = 10\left[1 - e^{-1000t}\left(\cos3000t + \tfrac13\sin3000t\right)\right]\mathrm V, \qquad i(t) = 0.333\,e^{-1000t}\sin3000t\ \mathrm A.
$$

The maximum is at $t_p = \pi/3000 = 1.047\,\mathrm{ms}$. The overshoot is $e^{-\pi/3} = 0.351$, so $v_{\max} = 13.5\,\mathrm V$. A capacitor rated at $12\,\mathrm V$ would not be safe in this $10\,\mathrm V$ circuit.

The next extremum, a minimum at $2t_p$, is $12.3\%$ *below* the final value ($0.351^2 = 0.123$), and each further one is smaller by the same factor. The envelope $e^{-1000t}$ falls to $1\%$ in $4.6\,\mathrm{ms}$, and by then about two full periods of $2.09\,\mathrm{ms}$ can be seen.
:::
:::

::: widget plot
f: 10*(1 - exp(-x)*(cos(3*x) + sin(3*x)/3)); 10*(1 + 1.0541*exp(-x)); 10*(1 - 1.0541*exp(-x)); 33.33*exp(-x)*sin(3*x)
x: 0, 6
y: -9, 22
labels: v\ \text{(V)}; \text{upper envelope}; \text{lower envelope}; i\ \text{(10 mA)}
caption: The example in detail, with time in milliseconds. The voltage swings between two envelopes that close in on the final value of $10\,\mathrm V$ with the time constant $1/\alpha = 1\,\mathrm{ms}$. The current is drawn in units of $10\,\mathrm{mA}$. Compare the two: whenever the current passes through zero, the voltage has a maximum or minimum, because $i = C\,\mathrm dv/\mathrm dt$. At such instants the inductor holds no energy.
:::

::: warning Small damping means many rings {#warn-rings}
The envelope decays as $e^{-\zeta\omega_0t}$ and one period lasts $2\pi/\omega_d$, so the number of periods before the ringing has decayed to $1\%$ is about $\dfrac{\ln100}{2\pi}\cdot\dfrac{\sqrt{1 - \zeta^2}}{\zeta} \approx \dfrac{0.73}{\zeta}$ for small $\zeta$. With $\zeta = 0.3$ there are two periods, with $\zeta = 0.01$ more than seventy. A circuit in which you have not *intended* any inductance may still ring: ten centimetres of wire have about $100\,\mathrm{nH}$, which together with the input capacitance of a transistor make an $RLC$ circuit with very little resistance.
:::

In the laboratory the direction is often reversed. You see the ringing on the screen and want to know the circuit.

::: example Reading an oscilloscope trace {#ex-scope}
A voltage step of unknown circuitry settles at $5\,\mathrm V$. Its first two maxima, $50\,\mathrm{\mu s}$ apart, are at $9\,\mathrm V$ and $6\,\mathrm V$. Find $\omega_d$, $\alpha$, $\zeta$ and $\omega_0$.
::: solution
Two successive maxima are one period apart: $\omega_d = 2\pi/50\,\mathrm{\mu s} = 1.257\times10^5\,\mathrm{rad/s}$. What decays is the *deviation from the final value*, which is $4\,\mathrm V$ and then $1\,\mathrm V$. Hence $e^{-\alpha T_d} = 1/4$, and $\alpha = \ln4/(50\,\mathrm{\mu s}) = 2.77\times10^4\,\mathrm{s^{-1}}$.

Then $\omega_0 = \sqrt{\omega_d^2 + \alpha^2} = 1.287\times10^5\,\mathrm{rad/s}$ and $\zeta = \alpha/\omega_0 = 0.215$. The quantity $\ln4$ is called the **logarithmic decrement**. If one adds a known capacitor and measures again, the change in frequency reveals $L$ and $C$ separately.
:::
:::

## Critical damping and overdamping

::: proposition Step responses without overshoot {#prop-crit}
For a series $RLC$ circuit initially at rest, with $V_s$ applied at $t = 0$:

$$
\zeta = 1:\quad v = V_s\left[1 - (1 + \omega_0t)\,e^{-\omega_0t}\right], \qquad
\zeta > 1:\quad v = V_s\left[1 - \frac{s_2e^{s_1t} - s_1e^{s_2t}}{s_2 - s_1}\right].
$$ {#eq-crit}

Neither response exceeds $V_s$. For fixed $\omega_0$, among all the responses with $\zeta \ge 1$ the critically damped one rises fastest.
:::

::: proof
*Critical:* $v = V_s + (A_1 + A_2t)e^{-\omega_0t}$ with $v(0) = 0$ gives $A_1 = -V_s$, and $\dot v(0) = A_2 - \omega_0A_1 = 0$ gives $A_2 = -\omega_0V_s$.

*Overdamped:* $A_1 + A_2 = -V_s$ and $s_1A_1 + s_2A_2 = 0$ have the solution $A_1 = -V_ss_2/(s_2 - s_1)$ and $A_2 = V_ss_1/(s_2 - s_1)$.

The derivative is $\dot v = V_s\omega_0^2\,te^{-\omega_0t} > 0$ in the first case, and $\dot v = V_s\dfrac{s_1s_2}{s_1 - s_2}\left(e^{s_1t} - e^{s_2t}\right) > 0$ in the second, where $s_1$ is the root closer to zero. So $v$ rises steadily to $V_s$ and cannot exceed it. For the last statement, differentiate the differential equation with respect to $\zeta$ at fixed $\omega_0$. The function $u = \partial v/\partial\zeta$ starts from rest and obeys $\ddot u + 2\zeta\omega_0\dot u + \omega_0^2u = -2\omega_0\dot v$, whose right side is negative. A circuit with $\zeta \ge 1$ answers a negative drive with a negative response, since its response to a short pulse never changes sign. So $u < 0$: at every instant, more damping means a lower voltage. For large $t$ the reason is visible in the roots: the term with $s_1$ dominates, and $\abs{s_1} = \omega_0(\zeta - \sqrt{\zeta^2 - 1})$ decreases as $\zeta$ increases, so the tail gets longer.
:::

::: example The three regimes compared {#ex-compare}
Keep $L = 10\,\mathrm{mH}$, $C = 10\,\mathrm{\mu F}$ and $V_s = 10\,\mathrm V$. (a) Which $R$ gives critical damping? (b) Find the response for $R = 120\,\Omega$. (c) Compare the times after which the voltage stays within $1\%$ of the final value.
::: solution
(a) $\zeta = 1$ requires $R = 2\sqrt{L/C} = 2\times31.62 = 63.2\,\Omega$.

(b) $\alpha = 120/0.02 = 6000\,\mathrm{s^{-1}}$ and $\sqrt{\alpha^2 - \omega_0^2} = \sqrt{3.6\times10^7 - 10^7} = 5099\,\mathrm{s^{-1}}$, so $s_1 = -901$ and $s_2 = -11\,099\,\mathrm{s^{-1}}$. By [[#eq-crit]],

$$
v(t) = 10 - 10.88\,e^{-901t} + 0.88\,e^{-11\,099t}\ \mathrm V.
$$

Check: $v(0) = 10 - 10.88 + 0.88 = 0$, and $\dot v(0) = 10.88\times901 - 0.88\times11\,099 \approx 0$. The fast term is gone after $0.4\,\mathrm{ms}$, and then the circuit behaves like a first-order circuit with the time constant $1/901 = 1.11\,\mathrm{ms}$. This is close to $RC = 1.2\,\mathrm{ms}$: with a large resistance the inductor hardly matters.

(c) A numerical evaluation gives $4.5\,\mathrm{ms}$ for $R = 20\,\Omega$, $2.1\,\mathrm{ms}$ for critical damping and $5.2\,\mathrm{ms}$ for $120\,\Omega$.
:::
:::

Is critical damping then the best? It is the fastest response *without overshoot*. If a small overshoot is allowed, a slightly underdamped circuit is faster still: with $\zeta = 0.83$ the overshoot is below $1\%$, and the $1\%$ band is reached after $1.3\,\mathrm{ms}$ instead of $2.1\,\mathrm{ms}$. Control engineers usually aim for $\zeta$ between $0.6$ and $0.8$.

::: example Design: limiting the overshoot {#ex-overshoot}
For the same $L$ and $C$, choose a series resistor so that the overshoot is (a) about $35\%$, (b) at most $10\%$.
::: solution
Solve [[#eq-overshoot]] for $\zeta$. With $\delta = \ln(1/\text{overshoot})$ we have $\pi\zeta/\sqrt{1 - \zeta^2} = \delta$, so

$$
\zeta = \frac{\delta}{\sqrt{\pi^2 + \delta^2}}, \qquad R = 2\zeta\sqrt{\frac LC}.
$$ {#eq-zetafromos}

(a) $\delta = \ln(1/0.35) = 1.050$, $\zeta = 0.317$ and $R = 2\times0.317\times31.62 = 20.0\,\Omega$, which is the circuit of [[#ex-udamp]].

(b) $\delta = \ln10 = 2.303$, $\zeta = 0.591$ and $R = 37.4\,\Omega$. The next larger standard value, $39\,\Omega$, gives $\zeta = 0.617$ and an overshoot of $8.5\%$. The resistance of the coil itself counts towards the $39\,\Omega$. A small resistor in series with the output of a fast logic gate does this job on almost every digital circuit board.
:::
:::

## The parallel circuit

Connect $R$, $L$ and $C$ in parallel to a current source $I_s$. KCL gives $\dfrac vR + i_L + C\,\dfrac{\mathrm dv}{\mathrm dt} = I_s$, with $v = L\,\mathrm di_L/\mathrm dt$, so

$$
LC\,\frac{\mathrm d^2i_L}{\mathrm dt^2} + \frac LR\,\frac{\mathrm di_L}{\mathrm dt} + i_L = I_s.
$$ {#eq-parallelode}

This is the dual of [[#eq-seriesode]], with $v \to i_L$, $R \to 1/R$ and $L \leftrightarrow C$.

::: definition Parameters of the parallel RLC circuit {#def-parallel}
For $R$, $L$ and $C$ in **parallel**,

$$
\alpha = \frac{1}{2RC}, \qquad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad \zeta = \frac{1}{2R}\sqrt{\frac LC}.
$$ {#eq-parallelparams}

Every formula derived for the series circuit holds, with the voltage across $C$ replaced by the current in $L$, and the current in the loop replaced by the common voltage.
:::

The natural frequency is the same, but the resistance acts the other way round. In the *series* circuit a *large* $R$ damps, because the common current must flow through it. In the *parallel* circuit a *small* $R$ damps, because it draws a large current from the common voltage. Without any loss we have $R = 0$ in series, but $R = \infty$ in parallel.

::: example A parallel circuit {#ex-parallel}
$R = 20\,\Omega$, $L = 10\,\mathrm{mH}$ and $C = 10\,\mathrm{\mu F}$ are connected in parallel, and a current source supplies $0.5\,\mathrm A$ from $t = 0$. Classify the response, find the overshoot of the inductor current, and the resistance for critical damping.
::: solution
$\alpha = 1/(2\times20\times10^{-5}) = 2500\,\mathrm{s^{-1}}$ and $\omega_0 = 3162\,\mathrm{rad/s}$, so $\zeta = 0.791$: underdamped, with $\omega_d = \sqrt{10^7 - 6.25\times10^6} = 1936\,\mathrm{rad/s}$.

The overshoot is $e^{-\pi\times2500/1936} = 1.7\%$. The inductor current rises to about $0.509\,\mathrm A$ and settles at $0.5\,\mathrm A$, when the inductor, a short circuit at DC, carries all the current of the source, and $v = 0$.

Critical damping requires $R = \tfrac12\sqrt{L/C} = 15.8\,\Omega$. The same three elements in series had $\zeta = 0.316$. Always settle the topology before using a formula for $\alpha$.
:::
:::

::: quiz
In a *parallel* $RLC$ circuit the resistance is doubled. What happens to the ringing?
- [x] It lasts longer, because $\alpha$ is halved
- [ ] It dies out faster, because more resistance means more damping
- [ ] Its frequency $\omega_0$ is halved
- [ ] Nothing changes
::: solution
$\alpha = 1/(2RC)$ is halved, so the envelope decays half as fast. A larger parallel resistor takes less current at a given voltage, and so it removes less energy. $\omega_0$ does not depend on $R$. The second answer is right for a series circuit.
:::
:::

## Damping, quality and energy

Radio engineers use the **quality factor** instead of the damping ratio,

$$
Q = \frac{\omega_0}{2\alpha} = \frac{1}{2\zeta}.
$$ {#eq-q}

In the series circuit $Q = \frac1R\sqrt{L/C}$, the characteristic impedance divided by the resistance, and in the parallel circuit it is the inverse, $Q = R\sqrt{C/L}$. Critical damping corresponds to $Q = \tfrac12$. $Q$ has an energy meaning: for light damping the energy falls as $e^{-2\alpha t}$, so in one radian of the oscillation the fraction $2\alpha/\omega_0 = 1/Q$ is lost. A quartz crystal has a $Q$ of $10^5$ and rings for a long time, and a good coil and capacitor reach about $100$. How $Q$ decides the selectivity of a filter is shown in [[circuits-2/frequency-response]].

The equations are those of a mass on a spring with friction. The inductance corresponds to the mass, the resistance to the friction, $1/C$ to the stiffness of the spring, the charge to the displacement and the current to the velocity. This analogy is complete, and it was once used in analogue computers to design car suspensions with electrical circuits.

::: widget oscillator
m: 1
c: 2
k: 10
F: 0
x0: 1
v0: 0
caption: The mechanical twin of our example. With time in milliseconds, the deviation of the capacitor voltage from its final value obeys $\ddot y + 2\dot y + 10y = 0$, the equation of a mass $m = 1$ with friction $c = 2$ and spring constant $k = 10$. Increase $c$ to $2\sqrt{10} = 6.32$, which corresponds to $63.2\,\Omega$, and the motion just stops oscillating.
:::

## Solving any second-order circuit

::: algorithm The method {#alg-second}
1. **Before switching:** find $v_C(0^-)$ and $i_L(0^-)$. Both are continuous.
2. **Final values** in the new circuit, with the capacitor open and the inductor shorted.
3. **Parameters:** set the independent sources to zero. If the circuit becomes a series or parallel $RLC$ circuit, use [[#eq-seriesparams]] or [[#eq-parallelparams]]. If not, derive the differential equation from KCL and KVL.
4. **Regime:** compare $\alpha$ with $\omega_0$, and write the general solution from [[#prop-damp]] plus the final value.
5. **Constants:** use the value *and the derivative* at $0^+$. The derivative follows from $\mathrm dv_C/\mathrm dt = i_C/C$ or $\mathrm di_L/\mathrm dt = v_L/L$, where $i_C(0^+)$ and $v_L(0^+)$ are found from the circuit at $t = 0^+$.
6. **Check** the initial value, the final value and the regime.
:::

::: example Discharge through a coil {#ex-natural}
The capacitor of [[#ex-udamp]] has been charged to $10\,\mathrm V$. At $t = 0$ the source is replaced by a short circuit. Find $v(t)$ and $i(t)$, and the largest magnitude of the current.
::: solution
Initial values: $v(0) = 10\,\mathrm V$ and $i(0) = 0$, so $\dot v(0) = 0$. The final value is $0$. The parameters are unchanged: $\alpha = 1000$, $\omega_d = 3000$. From $v = e^{-\alpha t}(B_1\cos\omega_dt + B_2\sin\omega_dt)$ we get $B_1 = 10$, and $-\alpha B_1 + \omega_dB_2 = 0$ gives $B_2 = 10/3$. So

$$
v(t) = 10\,e^{-1000t}\left(\cos3000t + \tfrac13\sin3000t\right)\,\mathrm V, \qquad i(t) = -0.333\,e^{-1000t}\sin3000t\ \mathrm A.
$$

The voltage is $10\,\mathrm V$ minus the step response, as superposition demands. The current is largest when its derivative is zero, $\tan\omega_dt = \omega_d/\alpha = 3$, at $t = 0.416\,\mathrm{ms}$, and there its magnitude is $0.209\,\mathrm A$. The lossless estimate of [[#ex-lc]] was $0.316\,\mathrm A$. In a first-order circuit with the same capacitor and $20\,\Omega$ the current would have jumped to $0.5\,\mathrm A$ at once. The coil does not allow that.
:::
:::

::: application Ringing in power electronics {#app-snubber}
When the transistor of a switching converter turns off, the current in the stray inductance of the wiring, perhaps $50\,\mathrm{nH}$, flows into the capacitance of the transistor, perhaps $200\,\mathrm{pF}$. This is an $LC$ circuit with $\omega_0 = 3.2\times10^8\,\mathrm{rad/s}$, about $50\,\mathrm{MHz}$, and a characteristic impedance of $16\,\Omega$. The voltage rings far above the supply, stresses the transistor, and the ringing is radiated as radio interference. The cure is a **snubber**: a resistor of about the characteristic impedance in series with a small capacitor, placed across the transistor. It is an application of [[#eq-zetafromos]] found in practically every power supply.
:::

## Where this leads

Two storage elements brought the oscillation. With three or more nothing essentially new happens: the response is still a sum of exponentials and damped oscillations, but the characteristic equation must be solved numerically, and [[circuits-1/circuit-simulation]] shows how a computer does it directly in the time domain. If the source itself oscillates with a frequency near $\omega_0$, the response becomes very large: this is **resonance**, studied in [[circuits-2/frequency-response]]. The characteristic roots return as the *poles* of [[circuits-2/laplace-circuit-analysis]], and the damping ratio as the central design parameter of [[control-systems]].

::: history
Joseph Henry concluded in 1842, from the irregular way in which the discharge of a Leyden jar magnetised steel needles, that the discharge swings to and fro. William Thomson, later Lord Kelvin, gave the theory in 1853 in his paper "On transient electric currents", with the condition that separates the oscillating from the non-oscillating discharge. A few years later Berend Feddersen photographed the light of the spark with a rotating mirror and saw the separate flashes. Heinrich Hertz used sparks in oscillating circuits from 1886 onwards to produce the electromagnetic waves that Maxwell had predicted, and Oliver Lodge and others tuned transmitter and receiver to the same $\omega_0$. Radio was built on this equation.
:::

::: summary
- Two independent storage elements give $\ddot x + 2\alpha\dot x + \omega_0^2x = \omega_0^2x(\infty)$, with $\omega_0 = 1/\sqrt{LC}$.
- Series circuit: $\alpha = R/(2L)$. Parallel circuit: $\alpha = 1/(2RC)$. In series a large resistance damps, in parallel a small one.
- The damping ratio $\zeta = \alpha/\omega_0$ decides: $\zeta > 1$ two decays, $\zeta = 1$ critical, $\zeta < 1$ a decaying oscillation with $\omega_d = \omega_0\sqrt{1 - \zeta^2}$.
- Two initial conditions are needed: $x(0^+)$ and $\dot x(0^+)$, from the continuous quantities $v_C$ and $i_L$.
- Overshoot of the step response: $e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$ at $t_p = \pi/\omega_d$. It depends on $\zeta$ alone.
- Critical damping is the fastest response without overshoot. $\zeta \approx 0.6$–$0.8$ is often faster if a small overshoot can be accepted.
- $Q = 1/(2\zeta)$ measures how long the circuit rings. $\sqrt{L/C}$ is the scale to which resistances are compared.
:::

## Exercises

::: exercise Damping ratio {level=1 check="10*sqrt(1e-3)"}
A series $RLC$ circuit has $R = 20\,\Omega$, $L = 10\,\mathrm{mH}$ and $C = 10\,\mathrm{\mu F}$. What is its damping ratio, and which regime is it in?
::: solution
$\zeta = \frac R2\sqrt{C/L} = 10\times\sqrt{10^{-3}} = 0.316 < 1$: underdamped.
:::
:::

::: exercise Natural frequency {level=1 check="1/sqrt(1e-7)"}
Find $\omega_0$, in radians per second, for $L = 10\,\mathrm{mH}$ and $C = 10\,\mathrm{\mu F}$. By what factor must $C$ be changed to double it?
::: solution
$\omega_0 = 1/\sqrt{10^{-7}} = 3162\,\mathrm{rad/s}$. Because of the square root, $C$ must be reduced to a quarter.
:::
:::

::: exercise Critical resistance {level=1 check="2*sqrt(1000)"}
Which series resistance, in ohms, makes a circuit with $L = 10\,\mathrm{mH}$ and $C = 10\,\mathrm{\mu F}$ critically damped?
::: solution
$R = 2\sqrt{L/C} = 2\sqrt{1000} = 63.2\,\Omega$.
:::
:::

::: exercise Time of the first peak {level=2 check="pi/3000"}
In [[#ex-udamp]], at what time, in seconds, does the capacitor voltage reach its maximum? When does it cross the final value of $10\,\mathrm V$ for the first time?
::: solution
$t_p = \pi/\omega_d = \pi/3000 = 1.05\times10^{-3}\,\mathrm s$. It crosses $10\,\mathrm V$ when $\cos3000t + \tfrac13\sin3000t = 0$, that is $\tan3000t = -3$, so $3000t = \pi - 1.249 = 1.893$ and $t = 0.631\,\mathrm{ms}$.
:::
:::

::: exercise Roots of an overdamped circuit {level=2}
Find the natural frequencies for $R = 120\,\Omega$, $L = 10\,\mathrm{mH}$ and $C = 10\,\mathrm{\mu F}$ in series. Verify that their product is $\omega_0^2$ and their sum is $-2\alpha$. Why is this always the case?
::: solution
$s_1 = -6000 + 5099 = -901\,\mathrm{s^{-1}}$ and $s_2 = -11\,099\,\mathrm{s^{-1}}$. The product is $(901.0)(11\,099) = 1.00\times10^7 = \omega_0^2$, and the sum is $-12\,000 = -2\alpha$. The characteristic polynomial is $(s - s_1)(s - s_2) = s^2 - (s_1 + s_2)s + s_1s_2$, and comparing coefficients gives both statements. This is a quick check for any pair of roots.
:::
:::

::: exercise A parallel circuit {level=2 check="0.25"}
$R = 40\,\Omega$, $L = 10\,\mathrm{mH}$ and $C = 25\,\mathrm{\mu F}$ are connected in parallel. Find $\omega_0$, $\alpha$ and $\omega_d$. Enter the damping ratio.
::: solution
$\omega_0 = 1/\sqrt{2.5\times10^{-7}} = 2000\,\mathrm{rad/s}$, $\alpha = 1/(2\times40\times25\times10^{-6}) = 500\,\mathrm{s^{-1}}$ and $\omega_d = \sqrt{2000^2 - 500^2} = 1936\,\mathrm{rad/s}$. $\zeta = 500/2000 = 0.25$.
:::
:::

::: exercise Damping from the overshoot {level=2 check="ln(5)/sqrt(pi^2+ln(5)^2)"}
A step response has an overshoot of $20\%$. What is the damping ratio? What is $Q$?
::: solution
$\delta = \ln5 = 1.609$ and $\zeta = 1.609/\sqrt{9.870 + 2.590} = 0.456$. $Q = 1/(2\zeta) = 1.10$.
:::
:::

::: exercise Energy at the first peak {level=2 check="0"}
In [[#ex-udamp]], find the energy in the inductor and in the capacitor at $t = t_p$, and compare the latter with its final value. Enter the energy in the inductor, in joules.
::: solution
At the maximum of $v$ the current is $C\dot v = 0$, so the inductor energy is $0$. The capacitor has $\tfrac12(10^{-5})(13.51)^2 = 0.912\,\mathrm{mJ}$, against $0.5\,\mathrm{mJ}$ in the end. The surplus flows back through the coil, partly into the source and partly into the resistor.
:::
:::

::: exercise Initial conditions after switching {level=3 check="5000"}
A series circuit with $R = 30\,\Omega$, $L = 20\,\mathrm{mH}$ and $C = 50\,\mathrm{\mu F}$ carries the current $i(0) = 0.25\,\mathrm A$, and the capacitor voltage is $v(0) = 4\,\mathrm V$, when at $t = 0$ the source in the loop becomes $V_s = 12\,\mathrm V$. Find $\mathrm dv/\mathrm dt$, in volts per second, and $\mathrm di/\mathrm dt$ at $t = 0^+$. Is the circuit underdamped?
::: hint
$i_C = i$ in a series circuit. Find the inductor voltage from KVL.
:::
::: solution
$\mathrm dv/\mathrm dt = i/C = 0.25/(50\times10^{-6}) = 5000\,\mathrm{V/s}$. KVL at $0^+$: $v_L = 12 - 30\times0.25 - 4 = 0.5\,\mathrm V$, so $\mathrm di/\mathrm dt = 0.5/0.020 = 25\,\mathrm{A/s}$.

$\alpha = 30/0.04 = 750\,\mathrm{s^{-1}}$ and $\omega_0 = 1/\sqrt{10^{-6}} = 1000\,\mathrm{rad/s}$, so $\zeta = 0.75$ and the circuit is underdamped.
:::
:::

::: exercise Why two RC sections cannot ring {level=3 check="(3+sqrt(5))/2"}
A voltage source feeds a first capacitor $C$ through $R$, and from there a second capacitor $C$ through another $R$. (a) Derive the characteristic equation in terms of $\tau = RC$. (b) Show that both roots are real. (c) Explain in terms of energy why a circuit of resistors and capacitors can never ring by itself. Enter the ratio of the faster decay rate to $1/\tau$.
::: hint
Write KCL at both capacitors with the source set to zero, and insert $v_1 = A e^{st}$, $v_2 = B e^{st}$.
:::
::: solution
(a) With the source at zero: $\tau\dot v_1 = -v_1 - (v_1 - v_2) = -2v_1 + v_2$ and $\tau\dot v_2 = v_1 - v_2$. Inserting the exponentials, $(s\tau + 2)A = B$ and $(s\tau + 1)B = A$, so $(s\tau + 2)(s\tau + 1) = 1$, or

$$
(s\tau)^2 + 3(s\tau) + 1 = 0.
$$

(b) $s\tau = \dfrac{-3 \pm \sqrt5}{2} = -0.382$ and $-2.618$: both real and negative. The ratio asked for is $2.618$. (The damping ratio is $\zeta = 1.5$.)

(c) Ringing requires energy that is handed back and forth between two forms, like potential and kinetic energy. A capacitor can pass its charge on only through a resistor, from higher to lower voltage, and then the flow simply stops when the voltages are equal. Nothing carries it beyond this point; that would need the inertia of an inductor, or an active element.
:::
:::

::: exercise Critical damping as a limit {level=3}
Show that the overdamped step response in [[#eq-crit]] becomes the critically damped one when $\zeta \to 1$.
::: hint
Write $s_{1,2} = -\alpha \pm \varepsilon$, and let $\varepsilon \to 0$.
:::
::: solution
With $s_1 = -\alpha + \varepsilon$ and $s_2 = -\alpha - \varepsilon$ we have $s_2 - s_1 = -2\varepsilon$, and

$$
\frac{s_2e^{s_1t} - s_1e^{s_2t}}{s_2 - s_1} = e^{-\alpha t}\,\frac{(\alpha + \varepsilon)e^{\varepsilon t} - (\alpha - \varepsilon)e^{-\varepsilon t}}{2\varepsilon} = e^{-\alpha t}\left[\alpha\,\frac{e^{\varepsilon t} - e^{-\varepsilon t}}{2\varepsilon} + \frac{e^{\varepsilon t} + e^{-\varepsilon t}}{2}\right].
$$

When $\varepsilon \to 0$, the first fraction tends to $t$ and the second to $1$, so the expression tends to $(1 + \alpha t)e^{-\alpha t}$ with $\alpha = \omega_0$, as in [[#eq-crit]]. The factor $t$ of critical damping, which looked like a trick in the proof of [[#prop-damp]], arises naturally: it is the difference of two almost equal exponentials divided by their small distance.
:::
:::

::: exercise Design of a snubber resistor {level=3 check="sqrt(250)"}
A current in a stray inductance $L = 50\,\mathrm{nH}$ flows into a capacitance $C = 200\,\mathrm{pF}$. (a) Find the ringing frequency in hertz and the characteristic impedance. (b) A resistor $R$ is placed in *parallel* with the capacitor. Which $R$ gives $\zeta = 0.5$? (c) Why is a capacitor of several times $200\,\mathrm{pF}$ connected in series with the resistor in practice? Enter $R$ in ohms.
::: solution
(a) $\omega_0 = 1/\sqrt{10^{-17}} = 3.16\times10^8\,\mathrm{rad/s}$ and $f_0 = 50.3\,\mathrm{MHz}$. $\sqrt{L/C} = \sqrt{250} = 15.8\,\Omega$.

(b) With the sources set to zero this is a parallel circuit, $\zeta = \frac{1}{2R}\sqrt{L/C}$, so $\zeta = \tfrac12$ requires $R = \sqrt{L/C} = 15.8\,\Omega$.

(c) The resistor alone would be connected to the full supply voltage whenever the transistor is off, and would dissipate a large power: at $100\,\mathrm V$ more than $600\,\mathrm W$. The series capacitor blocks the direct current and lets the resistor act only during the fast transient. It must be clearly larger than $C$, so that at the ringing frequency it is nearly a short circuit.
:::
:::
