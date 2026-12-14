You plug a pair of headphones into a laptop. Behind the socket are a digital-to-analogue converter, an amplifier with dozens of transistors, resistors, capacitors and a power supply. To predict the voltage at the headphones, do you need to know all of that? You do not. However complicated the circuit behind the socket may be, as long as it is linear, two numbers tell you everything that any load can ever find out: the voltage with nothing connected, and one resistance.

That is Thévenin's theorem, the most useful result in this course. It is why a data sheet can describe a signal generator by "$5\,\mathrm V$, $50\,\Omega$", and it lets engineers design a system in blocks without carrying the inside of every block in their heads. This lesson derives it from a single property, **linearity**, together with its companions: superposition, source transformation, Norton's theorem and the maximum power transfer theorem. They do not replace nodal and mesh analysis. They let you see *why* a circuit behaves as it does, and answer questions such as "what happens if I change the load?" without solving everything again.

## Linearity and superposition

### What linear means

The nodal equations of a resistive circuit have the form $\mathbf G\mathbf v = \mathbf i_s$, where the right side contains the sources and the matrix contains the resistors and the gains of the dependent sources (see [[circuits-1/nodal-mesh#prop-inspection]]). The solution is $\mathbf v = \mathbf G^{-1}\mathbf i_s$: each node voltage is a *weighted sum of the source values*, with weights that depend only on the resistors and gains.

::: definition Linear circuit {#def-linear}
A circuit is **linear** if it consists of linear resistors, linear dependent sources and independent sources. Let $y$ be any voltage or current in it, and let $x_1, \dots, x_N$ be the values of the independent sources. Then

$$
y = a_1x_1 + a_2x_2 + \dots + a_Nx_N,
$$ {#eq-linear}

with constants $a_k$ that do not depend on the sources. Two properties follow: **homogeneity**, if all the sources are multiplied by $k$, every voltage and current is multiplied by $k$; and **additivity**, the response to several sources is the sum of the responses to each of them.
:::

Dependent sources belong to the *circuit* and not to the list of sources $x_k$. They change the coefficients $a_k$, but they are not stimuli.

Homogeneity is already useful on its own. If a $5\,\mathrm V$ source produces $2\,\mathrm{mA}$ in some branch of a circuit with no other source, then $15\,\mathrm V$ produces $6\,\mathrm{mA}$, and no new calculation is needed.

::: example Working backwards from the output {#ex-unitoutput}
In the ladder of [[circuits-1/resistive-circuits#ex-ladder]], a source feeds node $a$ through $2\,\mathrm{k\Omega}$, node $a$ has $6\,\mathrm{k\Omega}$ to ground, $1\,\mathrm{k\Omega}$ leads to node $b$, and node $b$ has $2\,\mathrm{k\Omega}$ to ground. Find $v_b$ for a $12\,\mathrm V$ source by *assuming* that $v_b = 1\,\mathrm V$.
::: solution
If $v_b = 1\,\mathrm V$, the current to ground at $b$ is $0.5\,\mathrm{mA}$, and it comes through the $1\,\mathrm{k\Omega}$ resistor, so $v_a = 1.5\,\mathrm V$. The $6\,\mathrm{k\Omega}$ resistor draws $0.25\,\mathrm{mA}$, so $0.75\,\mathrm{mA}$ flows in the $2\,\mathrm{k\Omega}$ resistor, and the source must be $1.5 + 1.5 = 3\,\mathrm V$.

So $3\,\mathrm V$ produces $1\,\mathrm V$. By homogeneity $12\,\mathrm V$, four times as much, produces $v_b = 4\,\mathrm V$, the value found before. We never had to combine resistors, and the same calculation tells us the answer for every source voltage: $v_b = V_s/3$.
:::
:::

### Superposition

::: theorem Superposition {#thm-supp}
In a linear circuit, any voltage or current is the sum of the contributions of the independent sources acting one at a time, with all the other independent sources set to zero. A voltage source set to zero is a **short circuit**, and a current source set to zero is an **open circuit**. Dependent sources stay in place in every step.
:::

::: proof
Set all the sources except $x_k$ to zero in [[#eq-linear]]. What is left is $y_k = a_kx_k$, the contribution of source $k$. The sum of these contributions over all $k$ is [[#eq-linear]] itself. A voltage source with value zero keeps its terminals at the same potential, which is what a short circuit does. A current source with value zero passes no current, like an open circuit.
:::

::: example Superposition at a node {#ex-supp}
A node is connected to ground through $1\,\mathrm{k\Omega}$, to a $5\,\mathrm V$ source through $2\,\mathrm{k\Omega}$ and to a $3\,\mathrm V$ source through $3\,\mathrm{k\Omega}$. Find the node voltage by superposition, and check by nodal analysis.
::: solution
*Only the $5\,\mathrm V$ source.* The $3\,\mathrm V$ source is a short circuit, so the $3\,\mathrm{k\Omega}$ resistor goes to ground, in parallel with the $1\,\mathrm{k\Omega}$ resistor: $1\parallel3 = 0.75\,\mathrm{k\Omega}$. The divider gives $v' = 5\times0.75/2.75 = 1.364\,\mathrm V$.

*Only the $3\,\mathrm V$ source.* Now the $2\,\mathrm{k\Omega}$ resistor goes to ground: $1\parallel2 = 0.667\,\mathrm{k\Omega}$, and $v'' = 3\times0.667/3.667 = 0.545\,\mathrm V$.

*Both.* $v = 1.364 + 0.545 = 1.909\,\mathrm V$.

Nodal analysis: $\dfrac{v - 5}{2} + \dfrac{v - 3}{3} + \dfrac v1 = 0$, so $11v = 21$ and $v = 1.909\,\mathrm V$.

For the total alone, nodal analysis was faster. What superposition adds is the *breakdown*: $v = 0.273\,V_1 + 0.182\,V_2$. If the first source is a signal and the second is a disturbance, this is exactly what you want to know.
:::
:::

::: warning Superposition does not apply to power {#warn-supp-power}
Power is $i^2R$, a quadratic expression, and $(i' + i'')^2 = i'^2 + i''^2 + 2i'i''$. The cross term is lost if you add the powers of the separate contributions. Add the currents or voltages first, and then compute the power once from the total.
:::

::: quiz
In a linear circuit with a voltage source and a current source, the current in a resistor is $3\,\mathrm{mA}$ with the voltage source acting alone and $-1\,\mathrm{mA}$ with the current source acting alone. The voltage source is now doubled and the current source is unchanged. What is the current?
- [x] $5\,\mathrm{mA}$
- [ ] $4\,\mathrm{mA}$
- [ ] $7\,\mathrm{mA}$
- [ ] $2\,\mathrm{mA}$
::: solution
The contribution of the voltage source doubles to $6\,\mathrm{mA}$, and that of the current source remains $-1\,\mathrm{mA}$. The sum is $5\,\mathrm{mA}$. Doubling the original total, $2\times2 = 4\,\mathrm{mA}$, would be correct only if *both* sources were doubled. Dropping the sign gives $7\,\mathrm{mA}$.
:::
:::

## Thévenin's theorem

### Statement and proof

A **one-port** is a circuit of which only two terminals, $a$ and $b$, are accessible. What can an outside observer learn about it? Only how the terminal voltage $v$ depends on the terminal current. For a linear circuit this dependence is a straight line, and a straight line is described by two numbers.

::: definition Thévenin equivalent {#def-thevenin}
The **Thévenin equivalent** of a one-port is an ideal voltage source $V_{\text{th}}$ in series with a resistance $R_{\text{th}}$ that has the same relation between terminal voltage and terminal current as the original circuit.
:::

::: theorem Thévenin's theorem {#thm-thevenin}
Every linear one-port of resistors, independent sources and dependent sources controlled from within it, which has a unique solution for any current drawn at its terminals, has a Thévenin equivalent. The voltage $V_{\text{th}}$ is the **open-circuit voltage** at the terminals. The resistance $R_{\text{th}}$ is the resistance seen at the terminals with all *independent* sources set to zero. If the load draws the current $i$ from terminal $a$,

$$
v = V_{\text{th}} - R_{\text{th}}\,i.
$$ {#eq-thevenin}
:::

::: proof
Replace the load by a current source that draws the current $i$ from terminal $a$ and returns it at $b$. The rest of the circuit cannot notice the difference, since the same current flows. Now the circuit is linear, with the independent sources inside and the source $i$ outside, and superposition applies.

*Internal sources only*, with $i = 0$: the terminals are open, and the terminal voltage is by definition $V_{\text{th}}$.

*External source only*, with all the internal independent sources set to zero: the one-port has become a linear circuit without stimuli, so its terminal voltage is proportional to the current *injected* into it. The constant of proportionality is the resistance $R_{\text{th}}$ seen from the terminals. The injected current is $-i$, so the contribution is $-R_{\text{th}}i$.

The sum is [[#eq-thevenin]]. But this is also what KVL gives for a source $V_{\text{th}}$ in series with $R_{\text{th}}$. The two circuits have the same terminal relation, so no load, not even a non-linear one, can distinguish them.
:::

The last remark deserves emphasis. The *one-port* must be linear, but the *load* may be anything: a diode, a motor, a battery.

### Finding the equivalent

::: example The Thévenin equivalent of a divider {#ex-thevenin}
A $12\,\mathrm V$ source is connected to a divider with $4\,\mathrm{k\Omega}$ at the top and $2\,\mathrm{k\Omega}$ at the bottom. Find the Thévenin equivalent at the output, and use it to find the output voltage with a load of $1\,\mathrm{k\Omega}$.
::: solution
*Open-circuit voltage:* $V_{\text{th}} = 12\times2/6 = 4\,\mathrm V$.

*Resistance:* set the source to zero, that is, replace it by a short circuit. Seen from the output, both resistors now go to ground, so they are in *parallel*:

$$
R_{\text{th}} = \frac{4\times2}{4 + 2} = 1.333\,\mathrm{k\Omega}.
$$

```text
        4k                              1.333k
   +---[==]---o-----o a            +----[==]-----o a
   |          |                    |
  (+)        [ ] 2k         =     (+)
  12 V       [ ]                  4 V
  (-)         |                   (-)
   |          |                    |
   +----------o-----o b            +-------------o b
```

With the load, $v = 4\times1/(1.333 + 1) = 1.714\,\mathrm V$. Check in the original circuit: $2\parallel1 = 0.667\,\mathrm{k\Omega}$ and $12\times0.667/4.667 = 1.714\,\mathrm V$.

Now suppose you want the voltage for ten different loads. With the original circuit you would reduce the network ten times. With the equivalent you apply a one-line formula ten times.
:::
:::

This solves a small puzzle from the previous lessons. The output of a loaded divider was $V = V_{\text{open}} - I_L(R_1\parallel R_2)$ in [[circuits-1/resistive-circuits#ex-loaddesign]]. The parallel combination appeared there out of the algebra, although the two resistors are not in parallel in the drawing. Now we see what it is: the Thévenin resistance of the divider.

::: example The bridge, for the last time {#ex-bridge-th}
In the bridge of [[circuits-1/resistive-circuits#ex-bridge]] the detector between $A$ and $B$ had a resistance of $10\,\Omega$. Find the Thévenin equivalent of the bridge seen by the detector. What current flows in detectors of $10\,\Omega$ and $100\,\Omega$?
::: solution
Remove the detector. What remains is two independent dividers across $12\,\mathrm V$:

$$
v_A = 12\times\frac{17}{47} = 4.340\,\mathrm V, \qquad v_B = 12\times\frac{24}{84} = 3.429\,\mathrm V, \qquad V_{\text{th}} = v_A - v_B = 0.912\,\mathrm V.
$$

Set the source to zero. The top node and ground become the same node, so seen from $A$ to $B$ there are two parallel pairs in series:

$$
R_{\text{th}} = (30\parallel17) + (60\parallel24) = 10.85 + 17.14 = 27.99\,\Omega.
$$

With $10\,\Omega$ the current is $0.912/37.99 = 24.0\,\mathrm{mA}$, as we have now found for the third time and with the least work. With $100\,\Omega$ it is $0.912/127.99 = 7.12\,\mathrm{mA}$, at the cost of one more division. Removing the awkward element first is often the whole trick.
:::
:::

There are three ways to find $R_{\text{th}}$. Choose according to the circuit.

::: algorithm Finding the Thévenin resistance {#alg-rth}
1. **No dependent sources:** set the independent sources to zero (voltage sources shorted, current sources opened) and combine the resistors as seen from the terminals.
2. **Open and short circuit:** find the open-circuit voltage $V_{\text{oc}}$ and the short-circuit current $I_{\text{sc}}$, flowing from $a$ to $b$ through the short. Then $R_{\text{th}} = V_{\text{oc}}/I_{\text{sc}}$. This works also with dependent sources, provided that not both quantities are zero.
3. **Test source:** set the independent sources to zero, leave the dependent ones in place, apply a test voltage $v_t$ at the terminals, and find the current $i_t$ that it supplies. Then $R_{\text{th}} = v_t/i_t$. This always works.
:::

Method 2 follows from [[#eq-thevenin]]: with a short circuit $v = 0$, so $I_{\text{sc}} = V_{\text{th}}/R_{\text{th}}$.

::: example A one-port with a dependent source {#ex-depthevenin}
A source $V_s = 11\,\mathrm V$ feeds node $a$ through $R_B = 10\,\mathrm{k\Omega}$, and the current in this resistor, towards $a$, is called $i_b$. A dependent source supplies $\beta i_b$ with $\beta = 99$ into node $a$. From $a$ a resistor $R_E = 1\,\mathrm{k\Omega}$ goes to ground. Find the Thévenin equivalent between $a$ and ground.
::: solution
*Open circuit.* The current into $R_E$ is $i_b + 99i_b = 100i_b$, so $v = 1\times100i_b$ with $i_b = (11 - v)/10$ in mA. Hence $v = 10(11 - v)$, $11v = 110$ and $V_{\text{th}} = 10\,\mathrm V$.

*Short circuit.* With $v = 0$, $i_b = 1.1\,\mathrm{mA}$, and no current flows in $R_E$, so $I_{\text{sc}} = 100\times1.1 = 110\,\mathrm{mA}$. Then

$$
R_{\text{th}} = \frac{10\,\mathrm V}{110\,\mathrm{mA}} = 90.9\,\Omega.
$$

*Check with a test source.* Set $V_s = 0$ and apply $v_t$. Now $i_b = -v_t/10$, and KCL gives $i_t = v_t/1 - 100i_b = v_t + 10v_t = 11v_t$ (in mA), so $R_{\text{th}} = 1/11\,\mathrm{k\Omega} = 90.9\,\Omega$.

If we had switched off the dependent source, we would have obtained $10\parallel1 = 909\,\Omega$, ten times too much. The result is remarkable: the source resistance of $10\,\mathrm{k\Omega}$ appears at the output divided by $\beta + 1 = 100$, in parallel with $R_E$. This circuit is the model of an *emitter follower*, and reducing the source resistance is its purpose.
:::
:::

::: example Finding the equivalent of a battery by measurement {#ex-cell}
A battery cell shows $1.58\,\mathrm V$ with nothing connected and $1.45\,\mathrm V$ with a $5\,\Omega$ load. Find its Thévenin equivalent, and estimate the short-circuit current.
::: solution
A voltmeter draws almost no current, so $V_{\text{th}} = 1.58\,\mathrm V$. With the load, $I = 1.45/5 = 0.29\,\mathrm A$, and the lost voltage is $0.13\,\mathrm V$, so $R_{\text{th}} = 0.13/0.29 = 0.45\,\Omega$, the **internal resistance**. The predicted short-circuit current is $1.58/0.45 = 3.5\,\mathrm A$.

No one has opened the cell. Two measurements at the terminals are enough, which is the practical face of the theorem. (The prediction of $3.5\,\mathrm A$ is an extrapolation far beyond the measured range. Chemistry is not perfectly linear, and you should not test it: shorted cells overheat.)
:::
:::

::: warning Equivalent outside, not inside {#warn-thevenin}
The equivalent reproduces what happens *at the terminals* and nothing else. With the terminals open, the equivalent of the divider in [[#ex-thevenin]] dissipates no power at all, while the real divider dissipates $12^2/6 = 24\,\mathrm{mW}$. Never use the equivalent to find voltages, currents or the power loss inside the original circuit. Return to the original circuit with the terminal voltage you have found.
:::

### A non-linear load

Because the load may be non-linear, the theorem helps with diodes and transistors as well. Equation [[#eq-thevenin]] is a straight line in the $v$–$i$ plane, the **load line**, from $V_{\text{th}}$ on the voltage axis to $V_{\text{th}}/R_{\text{th}}$ on the current axis. The device has its own curve. Both conditions must hold, so the operating point is where the two curves cross.

::: widget plot
f: (V - x)/1.3333; exp((x - 1.8)/0.06)
x: 0, 6
y: 0, 5
sliders: V=4:0:6:0.1
labels: i = (V_{\text{th}} - v)/R_{\text{th}}; \text{LED}
caption: A light-emitting diode connected to a one-port with $R_{\text{th}} = 1.333\,\mathrm{k\Omega}$; voltage in volts, current in milliamperes. The LED is modelled by $i = e^{(v - 1.8)/0.06}\,\mathrm{mA}$. With $V_{\text{th}} = 4\,\mathrm V$ the curves cross at $1.83\,\mathrm V$ and $1.63\,\mathrm{mA}$. Move $V_{\text{th}}$: the line shifts parallel to itself, the current changes a good deal and the LED voltage hardly at all. Below about $1.7\,\mathrm V$ practically no current flows.
:::

## Norton's theorem and source transformation

The straight line [[#eq-thevenin]] can also be solved for the current, $i = V_{\text{th}}/R_{\text{th}} - v/R_{\text{th}}$. Read as KCL, this describes a different circuit with the same behaviour.

::: proposition Norton equivalent and source transformation {#prop-norton}
A linear one-port with $R_{\text{th}} \ne 0$ is equivalent at its terminals to a current source $I_{\text{N}}$ in *parallel* with $R_{\text{N}}$, where

$$
I_{\text{N}} = I_{\text{sc}} = \frac{V_{\text{th}}}{R_{\text{th}}}, \qquad R_{\text{N}} = R_{\text{th}}.
$$ {#eq-norton}

In particular, a voltage source $V$ in series with $R$ may be replaced by a current source $V/R$ in parallel with the same $R$, and vice versa. The arrow of the current source points towards the terminal at which the $+$ of the voltage source was.
:::

::: proof
KCL at terminal $a$ of the Norton circuit gives $i = I_{\text{N}} - v/R_{\text{N}}$. With the values stated, this is [[#eq-thevenin]] solved for $i$. Two circuits with the same terminal relation are equivalent.
:::

An ideal voltage source has $R_{\text{th}} = 0$ and no Norton equivalent. An ideal current source has no Thévenin equivalent.

::: example From Thévenin to Norton {#ex-norton}
Convert the equivalent of [[#ex-thevenin]] to Norton form, and find the voltage across a $1\,\mathrm{k\Omega}$ load again.
::: solution
$R_{\text{N}} = 1.333\,\mathrm{k\Omega}$ and $I_{\text{N}} = 4/1.333 = 3\,\mathrm{mA}$. In the original circuit, a short across the output removes the $2\,\mathrm{k\Omega}$ resistor from play, and the current is $12/4 = 3\,\mathrm{mA}$, in agreement.

The current divider gives the load current, $3\times1.333/2.333 = 1.714\,\mathrm{mA}$, so the load voltage is $1.714\,\mathrm V$, as before.
:::
:::

Source transformation is a fast tool for simplifying circuits by redrawing: voltage sources in series add, current sources in parallel add, and each transformation may bring resistors into series or parallel.

::: example Simplifying by repeated transformation {#ex-sourcetransform}
Solve [[#ex-supp]] by source transformation: $5\,\mathrm V$ with $2\,\mathrm{k\Omega}$, $3\,\mathrm V$ with $3\,\mathrm{k\Omega}$ and $1\,\mathrm{k\Omega}$ to ground, all at one node.
::: solution
The two sources become current sources of $5/2 = 2.5\,\mathrm{mA}$ and $3/3 = 1\,\mathrm{mA}$, in parallel with $2\,\mathrm{k\Omega}$ and $3\,\mathrm{k\Omega}$. Now everything is in parallel: the total current is $3.5\,\mathrm{mA}$, the total conductance is $0.5 + 0.333 + 1 = 1.833\,\mathrm{mS}$, and

$$
v = \frac{3.5}{1.833} = 1.909\,\mathrm V.
$$

For $N$ branches, each with a source $V_k$ and a conductance $G_k$, connected to one node, the same steps give **Millman's theorem**, $v = \sum G_kV_k/\sum G_k$: the node voltage is the average of the source voltages, weighted by the conductances.
:::
:::

::: warning What you may not transform {#warn-transform}
The resistor of a source transformation changes its place, so its own voltage and current change. If you are asked for the current in a resistor, do not include that resistor in a transformation. The same applies to a resistor that carries the controlling current of a dependent source: transform it, and the controlling variable is gone.
:::

::: quiz
A one-port has an open-circuit voltage of $10\,\mathrm V$ and a short-circuit current of $5\,\mathrm{mA}$. What is its terminal voltage with a $2\,\mathrm{k\Omega}$ load?
- [x] $5\,\mathrm V$
- [ ] $10\,\mathrm V$
- [ ] $6.67\,\mathrm V$
- [ ] $2.5\,\mathrm V$
::: solution
$R_{\text{th}} = 10/5 = 2\,\mathrm{k\Omega}$, equal to the load, so the voltage is halved to $5\,\mathrm V$. This suggests a way of measuring $R_{\text{th}}$ without ever short-circuiting anything: connect a variable resistor and adjust it until the voltage is half the open-circuit value. The resistor is then equal to $R_{\text{th}}$.
:::
:::

## Maximum power transfer

A given source, with fixed $V_{\text{th}}$ and $R_{\text{th}}$, feeds a load that we may choose. Which load receives the most power? If $R_L$ is very small, the current is large but the load voltage is almost zero. If $R_L$ is very large, the voltage is large but hardly any current flows. Somewhere in between is the best value.

::: theorem Maximum power transfer {#thm-mpt}
A one-port with the Thévenin equivalent $V_{\text{th}}$, $R_{\text{th}} > 0$ delivers the most power to a resistive load when $R_L = R_{\text{th}}$. This maximum, the **available power**, is

$$
P_{\max} = \frac{V_{\text{th}}^2}{4R_{\text{th}}}.
$$ {#eq-mpt}
:::

::: proof
The load power is $P(R_L) = \left(\dfrac{V_{\text{th}}}{R_{\text{th}} + R_L}\right)^2R_L$. Differentiate:

$$
\frac{\mathrm dP}{\mathrm dR_L} = V_{\text{th}}^2\,\frac{(R_{\text{th}} + R_L)^2 - 2R_L(R_{\text{th}} + R_L)}{(R_{\text{th}} + R_L)^4} = V_{\text{th}}^2\,\frac{R_{\text{th}} - R_L}{(R_{\text{th}} + R_L)^3}.
$$

This is positive for $R_L < R_{\text{th}}$ and negative for $R_L > R_{\text{th}}$, so $R_L = R_{\text{th}}$ is the maximum. Substituting, $P_{\max} = V_{\text{th}}^2R_{\text{th}}/(2R_{\text{th}})^2 = V_{\text{th}}^2/(4R_{\text{th}})$.
:::

A load equal to the source resistance is said to be **matched**. The maximum is flat. With $R_L = kR_{\text{th}}$ the fraction of the available power is $4k/(1 + k)^2$, so a load wrong by a factor of two still receives $89\%$.

::: example Matching a load to the divider {#ex-mpt}
For the one-port of [[#ex-thevenin]], $V_{\text{th}} = 4\,\mathrm V$ and $R_{\text{th}} = 1.333\,\mathrm{k\Omega}$, find the matched load, the maximum power, and the efficiency as seen from the equivalent and in the real circuit.
::: solution
$R_L = 1.333\,\mathrm{k\Omega}$ and $P_{\max} = 4^2/(4\times1.333) = 3.0\,\mathrm{mW}$. The load has half the open-circuit voltage, $2\,\mathrm V$, and $1.5\,\mathrm{mA}$.

In the equivalent circuit the source delivers $4\times1.5 = 6\,\mathrm{mW}$, so the efficiency seems to be $50\%$. But the real $12\,\mathrm V$ source supplies the current $(12 - 2)/4 = 2.5\,\mathrm{mA}$, so it delivers $30\,\mathrm{mW}$. The true efficiency is only $3/30 = 10\%$, because the divider wastes power even without a load. This illustrates [[#warn-thevenin]]: the internal losses of the equivalent are not those of the circuit.
:::
:::

::: widget plot
f: 12*x/(1.3333 + x)^2*1.3333; 3*x/(1.3333 + x)
x: 0, 10
y: 0, 3.5
vlines: 1.3333
labels: P_L\ \text{(mW)}; 3\eta
caption: Load power of the $4\,\mathrm V$, $1.333\,\mathrm{k\Omega}$ source against the load resistance in kilohms, and the efficiency $\eta = R_L/(R_{\text{th}} + R_L)$, scaled so that $100\%$ is at height $3$. The power has a flat maximum at the matched value. The efficiency is $50\%$ there and keeps rising with $R_L$. Maximum power and maximum efficiency are different goals, with different answers.
:::

::: warning Matching is not a universal aim {#warn-matching}
The theorem answers the question "for a fixed source, which *load* is best?". If instead the load is fixed and the source resistance can be chosen, the best choice is $R_{\text{th}} = 0$, not $R_{\text{th}} = R_L$. And at the match half the power is lost. A power station matched to its city would turn as much power into heat as it delivered, and so power engineers make $R_{\text{th}}$ as small as they can. Matching is right when the signal is weak and every microwatt counts, as with an antenna, or when reflections on a cable have to be avoided.
:::

### Three design situations

The Thévenin view gives a simple classification of the interfaces between blocks.

- **Voltage transfer**, $R_L \gg R_{\text{th}}$. The load sees nearly the full $V_{\text{th}}$. This is the usual case between amplifier stages, and for measuring instruments.
- **Current transfer**, $R_L \ll R_{\text{th}}$. The load receives nearly the full $I_{\text{N}}$. This is used for photodiodes and for industrial $4$–$20\,\mathrm{mA}$ current loops, where the signal does not depend on the resistance of the cable.
- **Power transfer**, $R_L = R_{\text{th}}$. This is used for antennas, radio-frequency amplifiers and transmission lines.

::: example Design: the input resistance of an amplifier {#ex-inputdesign}
A sensor produces $50\,\mathrm{mV}$ and has an internal resistance of $10\,\mathrm{k\Omega}$. What input resistance must an amplifier have if the loading error is to stay below $1\%$? What would happen with a "matched" amplifier?
::: solution
The fraction that reaches the amplifier is $R_{\text{in}}/(R_{\text{in}} + R_{\text{th}}) \ge 0.99$, so $R_{\text{in}} \ge 99R_{\text{th}} = 990\,\mathrm{k\Omega}$. In practice one specifies $1\,\mathrm{M\Omega}$, an easy value for an op-amp circuit.

A matched input of $10\,\mathrm{k\Omega}$ would receive the most power, $(0.05)^2/(4\times10^4) = 62.5\,\mathrm{nW}$, but only $25\,\mathrm{mV}$, half the signal. Moreover the error would change whenever the resistance of the sensor changed. An amplifier that measures voltage should not be matched.
:::
:::

::: application Why lights dim when the fridge starts {#app-mains}
A wall socket is also a one-port. Its Thévenin voltage is about $230\,\mathrm V$, and its source impedance, made up of the house wiring, the street cable and the transformer, is a fraction of an ohm. When a compressor motor starts and draws $20\,\mathrm A$ for a moment, a source resistance of $0.4\,\Omega$ costs $8\,\mathrm V$, and the lamps on the same line flicker. Electricians measure this quantity, the *loop impedance*, for another reason: the short-circuit current $V_{\text{th}}/R_{\text{th}}$ must be large enough to trip the circuit breaker quickly.
:::

## Where the theorems stop

All these theorems need linearity. A circuit with a diode inside the one-port has no Thévenin equivalent in the sense used here. Two remedies exist, and both are in daily use. One can keep the non-linear element *outside*, as the load, as we did with the LED. Or one can consider only small changes about an operating point, for which every smooth curve is nearly straight. That is the idea of the *small-signal model*, on which the amplifier courses, beginning with [[electronics-1]], are built.

## Where this leads

Thévenin equivalents appear in almost every later lesson. In [[circuits-1/operational-amplifiers]] we build circuits whose output resistance is practically zero. In [[circuits-1/first-order-circuits]] the time constant of *any* circuit with one capacitor is $R_{\text{th}}C$, where $R_{\text{th}}$ is the resistance seen by the capacitor. In [[circuits-2/ac-analysis]] the theorems return with impedances, and in [[circuits-2/two-port-networks]] they are extended to networks with two pairs of terminals.

::: history
Hermann von Helmholtz published the theorem of the equivalent voltage source in 1853, in a paper on currents in animal tissue, together with the principle of superposition. His paper was forgotten by engineers, and in 1883 the French telegraph engineer Léon Charles Thévenin found the result again. The current-source form was published in 1926 independently by Edward Lawry Norton at Bell Laboratories, in an internal report, and by Hans Ferdinand Mayer at Siemens & Halske. Moritz von Jacobi, who built some of the earliest electric motors, recognised around 1840 that a battery delivers the most power when the external resistance equals the internal one. For some decades this was misread as saying that no electric machine could be more than $50\%$ efficient.
:::

::: summary
- In a linear circuit every voltage and current is a weighted sum of the independent source values. Scaling all sources scales all responses.
- Superposition: add the responses to one independent source at a time, with voltage sources shorted and current sources opened. Dependent sources stay in place. It does not hold for power.
- Thévenin: at its terminals a linear one-port is a source $V_{\text{th}} = V_{\text{oc}}$ in series with $R_{\text{th}}$. The load may be non-linear.
- $R_{\text{th}}$: combine resistors with the sources off, or use $V_{\text{oc}}/I_{\text{sc}}$, or a test source. With dependent sources only the last two work.
- Norton: $I_{\text{N}} = V_{\text{th}}/R_{\text{th}}$ in parallel with the same resistance. Source transformation applies this to single branches.
- The equivalent says nothing about voltages, currents or losses inside the original circuit.
- Maximum power goes to the load $R_L = R_{\text{th}}$ and is $V_{\text{th}}^2/(4R_{\text{th}})$, with $50\%$ efficiency in the equivalent. For voltage transfer make $R_L \gg R_{\text{th}}$ instead.
:::

## Exercises

::: exercise Source transformation {level=1 check="6e-3"}
Convert a $12\,\mathrm V$ source in series with $2\,\mathrm{k\Omega}$ to its Norton form. What is the value of the current source, in amperes?
::: solution
$I_{\text{N}} = 12/2000 = 6\,\mathrm{mA}$, in parallel with $2\,\mathrm{k\Omega}$.
:::
:::

::: exercise Thévenin resistance of a divider {level=1 check="750"}
A $9\,\mathrm V$ source is connected to a divider with $3\,\mathrm{k\Omega}$ at the top and $1\,\mathrm{k\Omega}$ at the bottom. Find the Thévenin resistance at the output, in ohms, and the Thévenin voltage.
::: solution
With the source shorted the two resistors are in parallel: $3\times1/(3 + 1) = 0.75\,\mathrm{k\Omega} = 750\,\Omega$. The voltage is $9\times1/4 = 2.25\,\mathrm V$.
:::
:::

::: exercise The best load {level=1 check="1500"}
A source has $V_{\text{th}} = 6\,\mathrm V$ and $R_{\text{th}} = 1.5\,\mathrm{k\Omega}$. Which load resistance, in ohms, receives the most power, and how much is that?
::: solution
$R_L = R_{\text{th}} = 1500\,\Omega$, and $P_{\max} = 36/(4\times1500) = 6\,\mathrm{mW}$.
:::
:::

::: exercise A loaded equivalent {level=2 check="5"}
A $15\,\mathrm V$ source is connected to a divider of two $5\,\mathrm{k\Omega}$ resistors. Find the Thévenin equivalent at the output, and the output voltage, in volts, with a load of $5\,\mathrm{k\Omega}$.
::: solution
$V_{\text{th}} = 7.5\,\mathrm V$ and $R_{\text{th}} = 2.5\,\mathrm{k\Omega}$. With the load, $v = 7.5\times5/7.5 = 5\,\mathrm V$. Check: $5\parallel5 = 2.5\,\mathrm{k\Omega}$, and $15\times2.5/7.5 = 5\,\mathrm V$.
:::
:::

::: exercise Norton current {level=2 check="4e-3"}
A one-port has an open-circuit voltage of $8\,\mathrm V$, and its voltage falls to $6\,\mathrm V$ when it supplies $1\,\mathrm{mA}$. Find its Norton current, in amperes.
::: hint
First find $R_{\text{th}}$ from the voltage drop.
:::
::: solution
$R_{\text{th}} = (8 - 6)/1 = 2\,\mathrm{k\Omega}$, and $I_{\text{N}} = 8/2 = 4\,\mathrm{mA}$.
:::
:::

::: exercise Superposition with a current source {level=2 check="22/3"}
A node is connected to ground through $4\,\mathrm{k\Omega}$ and to a $9\,\mathrm V$ source through $2\,\mathrm{k\Omega}$, and a current source supplies $1\,\mathrm{mA}$ into it. Find the node voltage by superposition, in volts.
::: solution
*Voltage source only* (current source open): $v' = 9\times4/6 = 6\,\mathrm V$. *Current source only* (voltage source shorted): the current flows into $2\parallel4 = 1.333\,\mathrm{k\Omega}$, so $v'' = 1.333\,\mathrm V$. The total is $7.33\,\mathrm V = 22/3\,\mathrm V$. Nodal check: $(v - 9)/2 + v/4 = 1$ gives $3v = 22$.
:::
:::

::: exercise Power at the match {level=2 check="4.5e-3"}
A source with $V_{\text{th}} = 6\,\mathrm V$ and $R_{\text{th}} = 2\,\mathrm{k\Omega}$ feeds a matched load. Find the load power, in watts. How much power does the load receive if it is replaced by $6\,\mathrm{k\Omega}$?
::: solution
$P_{\max} = 36/(4\times2000) = 4.5\,\mathrm{mW}$. With $6\,\mathrm{k\Omega}$, $I = 6/8 = 0.75\,\mathrm{mA}$ and $P = 0.75^2\times6 = 3.375\,\mathrm{mW}$, which is $75\%$ of the maximum, as $4k/(1 + k)^2$ predicts for $k = 3$.
:::
:::

::: exercise Why superposition fails for power {level=2}
A $1\,\mathrm{k\Omega}$ resistor is fed by two current sources in parallel, $2\,\mathrm{mA}$ and $1\,\mathrm{mA}$, in the same direction. Compare the power in the resistor with the sum of the powers for each source alone. In which case would the two be equal?
::: solution
Alone, the sources give $2^2\times1 = 4\,\mathrm{mW}$ and $1^2\times1 = 1\,\mathrm{mW}$, together $5\,\mathrm{mW}$. With both, the current is $3\,\mathrm{mA}$ and the power is $9\,\mathrm{mW}$. The difference of $4\,\mathrm{mW}$ is the cross term $2i'i''R = 2\times2\times1\times1$.

At one instant the two are equal only if one of the contributions is zero. *On average over time* they can also be equal, if the average of the product $i'i''$ is zero. This happens for a DC and an AC source, or for sinusoids of different frequencies, as [[circuits-2/ac-analysis]] shows.
:::
:::

::: exercise Two measurements with an imperfect meter {level=3 check="10"}
A voltmeter has an input resistance of $1\,\mathrm{M\Omega}$. Connected to an unknown source it shows $5.0\,\mathrm V$. With an additional $1\,\mathrm{M\Omega}$ resistor in parallel with the meter it shows $3.333\,\mathrm V$. Find $R_{\text{th}}$ and the true open-circuit voltage. Enter the voltage in volts.
::: hint
Write the voltage divider for both measurements, with loads of $1\,\mathrm{M\Omega}$ and $0.5\,\mathrm{M\Omega}$.
:::
::: solution
With resistances in $\mathrm{M\Omega}$: $5 = V\,\dfrac{1}{R + 1}$ and $\dfrac{10}{3} = V\,\dfrac{0.5}{R + 0.5}$. From the first, $V = 5(R + 1)$. Insert this in the second: $\frac{10}{3}(R + 0.5) = 2.5(R + 1)$, so $0.8333R = 0.8333$ and $R = 1\,\mathrm{M\Omega}$. Then $V = 10\,\mathrm V$. The first reading, without any warning, was wrong by a factor of two.
:::
:::

::: exercise A negative Thévenin resistance {level=3 check="-1000"}
A one-port consists of a $1\,\mathrm{k\Omega}$ resistor between its terminals, in parallel with a dependent source that supplies the current $g\,v$ *into* terminal $a$, where $v$ is the terminal voltage and $g = 2\,\mathrm{mS}$. Find $R_{\text{th}}$, in ohms. Where can the energy come from that such a value implies? What happens if a $1\,\mathrm{k\Omega}$ resistor is connected?
::: solution
There are no independent sources, so $V_{\text{th}} = 0$. Apply $v_t$: $i_t = v_t/1 - 2v_t = -v_t$ (mA), so $R_{\text{th}} = -1\,\mathrm{k\Omega} = -1000\,\Omega$. A positive voltage makes current flow *out* of the one-port, so it delivers power. The energy comes from the supply of the device that the dependent source models.

With $R_L = 1\,\mathrm{k\Omega}$, KCL gives $v/(-1) + v/1 = 0$, which is true for every $v$: the circuit has no unique solution, and the voltage is undetermined. With capacitors or inductors present, this borderline case is where oscillation begins. Oscillators use a negative resistance to make up for losses.
:::
:::

::: exercise An R–2R ladder {level=3 check="1000"}
In an $R$–$2R$ network, a one-port with $V_{\text{th}}$ and $R_{\text{th}} = 2R$ is connected to a node which has $2R$ to ground, and a series resistor $R$ leads from this node to the output. (a) Find the Thévenin equivalent at the output. (b) Explain why the same step can be repeated for ever. Enter the resistance at the output, in ohms, after a load of $2R$ has been connected across it, for $R = 1\,\mathrm{k\Omega}$.
::: solution
(a) At the node the $2R$ source resistance and the $2R$ to ground form a divider with ratio $\tfrac12$ and resistance $2R\parallel2R = R$. The series resistor $R$ adds to this: the output has $V_{\text{th}}/2$ and $2R$.

(b) The output is again a one-port with resistance $2R$, so another section ($2R$ to ground and $R$ in series) halves the voltage again and leaves the resistance at $2R$. Each section divides by two, which is just what is needed to weight the bits of a binary number. This is how many digital-to-analogue converters work.

With an additional load of $2R$ across the output, the resistance seen there is $2R\parallel2R = R = 1000\,\Omega$.
:::
:::

::: exercise A proof of the maximum without calculus {level=3}
Show that the load power can be written as $P = P_{\max} - R_{\text{th}}\left(i - \dfrac{V_{\text{th}}}{2R_{\text{th}}}\right)^2$, where $i$ is the load current. Deduce the maximum power theorem, and show that it holds for *every* kind of load, not only for resistors.
::: hint
Begin with $P = vi$ and [[#eq-thevenin]], and complete the square.
:::
::: solution
$P = vi = V_{\text{th}}i - R_{\text{th}}i^2$. Completing the square,

$$
P = \frac{V_{\text{th}}^2}{4R_{\text{th}}} - R_{\text{th}}\left(i - \frac{V_{\text{th}}}{2R_{\text{th}}}\right)^2.
$$

For $R_{\text{th}} > 0$ the second term never increases $P$, so $P \le V_{\text{th}}^2/(4R_{\text{th}})$, with equality exactly when $i = V_{\text{th}}/(2R_{\text{th}})$ and therefore $v = V_{\text{th}}/2$. We used only the equation of the one-port and nothing about the load. Whatever it is, a resistor, a motor or a battery being charged, it receives the most power when it pulls the terminal voltage down to half the open-circuit value. For a resistor this means $R_L = v/i = R_{\text{th}}$.
:::
:::
