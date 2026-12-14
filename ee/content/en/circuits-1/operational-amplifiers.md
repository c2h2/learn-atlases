A thermocouple in an oven produces forty microvolts per degree. A microphone gives a few millivolts, a strain gauge bridge even less. The converter that turns such signals into numbers would like to see a few volts. Something has to multiply the signal by a hundred or a thousand, accurately, without loading the sensor and without depending on the temperature of the amplifier. Resistors alone cannot do it, since a passive divider can only make a voltage smaller.

The **operational amplifier**, or op-amp, solves this problem in a surprising way. It is an amplifier with an enormous but badly defined gain, perhaps $10^5$, perhaps $10^6$, different in every specimen. Used directly it is almost useless. But connect two resistors so that a part of the output is fed back to the input, and the gain of the whole circuit is set by the *ratio of the resistors*, to a precision of $1\%$ or better, while the gain of the op-amp hardly matters. With one such device and a few resistors you can multiply by a constant, add, subtract, and even integrate and differentiate.

You already have all the tools. In every circuit of this lesson we write Kirchhoff's current law at one or two nodes. What is new is the model of the device, and two simple rules that follow from it.

## The device and its model

An op-amp has two inputs and one output. The **non-inverting input** is marked $+$ and the **inverting input** is marked $-$. These marks do not say anything about the sign of the voltages there. They say in which direction the output moves. There are also two supply terminals, for example $+12\,\mathrm V$ and $-12\,\mathrm V$ (the **rails**), which are often omitted from schematics but supply all the output power.

```text
               |\  +Vcc
     v+  o-----|+\
               |  \____o  vout = A (v+ - v-)
               |  /
     v-  o-----|-/
               |/  -Vcc
```

Inside its working range an op-amp is a voltage-controlled voltage source. Its output is

$$
v_{\text{out}} = A\,(v_+ - v_-),
$$ {#eq-openloop}

where $A$ is the **open-loop gain**. An ordinary op-amp has $A \approx 10^5$ at low frequencies, an input resistance of megohms or much more, and an output resistance of some tens of ohms. All this can be idealised.

::: definition Ideal operational amplifier {#def-opamp}
An **ideal op-amp** has
- infinite open-loop gain, $A \to \infty$;
- infinite input resistance, so that *no current flows into either input*;
- zero output resistance, so that the output is an ideal voltage source with respect to ground.
:::

Since $v_{\text{out}}$ is at most some ten volts and $A$ is $10^5$, the input difference $v_+ - v_- = v_{\text{out}}/A$ is at most a tenth of a millivolt. In the ideal limit it is zero. But *what* makes it zero? Not the op-amp alone, but the feedback.

### What feedback does

Connect the output directly to the inverting input and apply $1\,\mathrm V$ to the non-inverting input. Suppose that the output is at $0\,\mathrm V$ at first. The input difference is $+1\,\mathrm V$, and the output is driven upwards as fast as the device allows. As it rises, $v_-$ rises with it, and the difference becomes smaller. If the output were to go *above* $1\,\mathrm V$, the difference would change sign and drive it down again. So the output settles where the difference is almost exactly zero, at $v_{\text{out}} \approx 1\,\mathrm V$. This is **negative feedback**: the output acts to reduce the input difference.

If the two inputs are exchanged, a rising output increases the difference, and that drives the output further up, until it hits the supply rail. This is **positive feedback**. The op-amp is then a switch with two states, not an amplifier.

::: theorem The virtual short {#thm-vshort}
For an ideal op-amp with negative feedback whose output is within its limits,

1. $v_+ = v_-$ (the **virtual short**), and
2. $i_+ = i_- = 0$ (no current flows into the inputs).

If the non-inverting input is grounded, the inverting input is at $0\,\mathrm V$ although it has no connection to ground. It is called a **virtual ground**.
:::

::: proof
Rule 2 is part of the definition of the ideal op-amp. For rule 1, the output voltage is finite, because it lies between the supply rails, and $v_+ - v_- = v_{\text{out}}/A$. When $A \to \infty$, this tends to zero. Negative feedback is needed for the circuit to settle at this point: a small disturbance of the output is then counteracted. With positive feedback the same equations have the same solution, but it is unstable, like a pencil balanced on its tip.
:::

The word "virtual" is well chosen. In a real short circuit the two points are at the same voltage *and* current can flow between them. Between the op-amp inputs the voltages are equal, but no current flows.

::: algorithm Analysing an ideal op-amp circuit {#alg-opamp}
1. Verify that there is a feedback path from the output to the *inverting* input.
2. Find $v_+$. Often it is ground or a source voltage.
3. Set $v_- = v_+$.
4. Write KCL at the inverting node, with no current into the op-amp, and solve for $v_{\text{out}}$.
5. Check that the result is within the supply rails.

Do *not* write KCL at the output node. The current supplied by the op-amp is unknown there.
:::

## The two basic amplifiers

### The inverting amplifier

```text
                      Rf
               +-----[===]-----+
        R1     |               |
  vin o-[==]---o----|-\        |
               x    |  >-------o---o vout
               +----|+/
               |
              gnd
```

::: proposition Inverting amplifier {#prop-inverting}
With the input connected through $R_1$ to the inverting input, $R_f$ from the output to the inverting input, and the non-inverting input grounded,

$$
\frac{v_{\text{out}}}{v_{\text{in}}} = -\frac{R_f}{R_1}.
$$ {#eq-inverting}

The input resistance of the circuit is $R_1$.
:::

::: proof
The non-inverting input is grounded, so the node $x$ is at $0\,\mathrm V$. KCL at $x$, with no current into the op-amp: $\dfrac{v_{\text{in}} - 0}{R_1} = \dfrac{0 - v_{\text{out}}}{R_f}$. Solve for $v_{\text{out}}$. The source delivers $v_{\text{in}}/R_1$, so it sees the resistance $R_1$.
:::

Think of it in two steps. $R_1$ converts the input voltage into a current, since its other end is held at zero volts. This current cannot enter the op-amp, so all of it flows on through $R_f$, where it is converted back into a voltage. The op-amp supplies whatever output voltage is needed to pull the current through.

::: example An inverting amplifier {#ex-inverting}
An inverting amplifier has $R_1 = 10\,\mathrm{k\Omega}$ and $R_f = 40\,\mathrm{k\Omega}$, and $v_{\text{in}} = 0.5\,\mathrm V$. Find the output voltage and the current that the op-amp output must handle if a load of $1\,\mathrm{k\Omega}$ is connected.
::: solution
The current in $R_1$ is $0.5/10 = 50\,\mathrm{\mu A}$. It flows on through $R_f$ from $x$ to the output and drops $50\,\mathrm{\mu A}\times40\,\mathrm{k\Omega} = 2\,\mathrm V$, so $v_{\text{out}} = 0 - 2 = -2\,\mathrm V$. The formula gives the same: $-4\times0.5$.

The load current is $2\,\mathrm V/1\,\mathrm{k\Omega} = 2\,\mathrm{mA}$, flowing from ground into the output node. Together with the $50\,\mathrm{\mu A}$ from $R_f$, $2.05\,\mathrm{mA}$ flows *into* the output of the op-amp and on to the negative supply. KCL is not violated anywhere; the missing path is the supply terminal that the schematic leaves out. Typical op-amps can handle about $20\,\mathrm{mA}$.
:::
:::

### The non-inverting amplifier

::: proposition Non-inverting amplifier {#prop-noninverting}
With the input connected directly to the non-inverting input, $R_f$ from the output to the inverting input, and $R_1$ from the inverting input to ground,

$$
\frac{v_{\text{out}}}{v_{\text{in}}} = 1 + \frac{R_f}{R_1}.
$$ {#eq-noninverting}

The input resistance of the circuit is infinite (ideally).
:::

::: proof
$v_- = v_+ = v_{\text{in}}$. No current flows into the inverting input, so $R_f$ and $R_1$ form an unloaded divider of the output voltage, and $v_{\text{in}} = v_{\text{out}}R_1/(R_1 + R_f)$. Solve for $v_{\text{out}}$.
:::

The feedback divider returns the fraction $\beta = R_1/(R_1 + R_f)$ of the output, and the op-amp adjusts the output until this fraction equals the input. The gain is therefore $1/\beta$. A passive, precise divider inside a feedback loop has been turned into a precise *multiplier*.

::: example A non-inverting amplifier {#ex-noninverting}
With the same $R_1 = 10\,\mathrm{k\Omega}$ and $R_f = 40\,\mathrm{k\Omega}$, find the gain of the non-inverting circuit, and the output voltage and feedback current for $v_{\text{in}} = 1\,\mathrm V$.
::: solution
The gain is $1 + 40/10 = 5$, so $v_{\text{out}} = 5\,\mathrm V$. The inverting input is at $1\,\mathrm V$, so $R_1$ carries $1/10 = 100\,\mathrm{\mu A}$ to ground. The same current flows in $R_f$: $(5 - 1)/40 = 100\,\mathrm{\mu A}$.

The inverting circuit with the same resistors has the gain $-4$. The extra one comes from the fact that the bottom of the feedback resistor is not at zero volts but at $v_{\text{in}}$.
:::
:::

::: widget plot
f: clamp(-G*x, -12, 12); clamp((1 + G)*x, -12, 12)
x: -5, 5
y: -14, 14
sliders: G=4:0.5:20:0.5
labels: \text{inverting, } -R_f/R_1; \text{non-inverting, } 1 + R_f/R_1
caption: Output against input voltage for both amplifiers, with the resistor ratio $G = R_f/R_1$ and an output range of $\pm12\,\mathrm V$. In the middle the graphs are straight lines, and their slope is the gain. At the rails the output saturates. Increase $G$ and the range of inputs that is amplified linearly shrinks: with $G = 20$ an input of $0.6\,\mathrm V$ is already too large.
:::

::: warning The output cannot pass the supply rails {#warn-rails}
The rules of [[#thm-vshort]] hold only while the output is within its range. If your calculation gives $18\,\mathrm V$ and the supply is $\pm12\,\mathrm V$, the output stays near $12\,\mathrm V$ (for many types one or two volts below the rail), the feedback can no longer do its work, and $v_- \ne v_+$. The op-amp is **saturated**, and the peaks of the signal are cut off. Always make the rail check the last line of your calculation.
:::

::: quiz
A non-inverting amplifier has $R_f = 20\,\mathrm{k\Omega}$ and $R_1 = 10\,\mathrm{k\Omega}$. What is its gain?
- [x] $3$
- [ ] $2$
- [ ] $-2$
- [ ] $1.5$
::: solution
$1 + R_f/R_1 = 1 + 20/10 = 3$. The value $-2$ belongs to the inverting circuit with the same resistors, and $2$ forgets the added one. The value $1.5$ comes from exchanging the resistors.
:::
:::

### How good is the ideal model?

Let us do the non-inverting amplifier again with a finite gain $A$. The inverting input is at $\beta v_{\text{out}}$, so $v_{\text{out}} = A(v_{\text{in}} - \beta v_{\text{out}})$, and

$$
\frac{v_{\text{out}}}{v_{\text{in}}} = \frac{A}{1 + A\beta} = \frac1\beta\cdot\frac{1}{1 + 1/(A\beta)} \approx \frac1\beta\left(1 - \frac{1}{A\beta}\right).
$$ {#eq-closedloop}

The relative error is about $1/(A\beta)$. The product $A\beta$ is called the **loop gain**, and it is the surplus of gain that has been given up in exchange for precision.

::: example The effect of finite gain {#ex-finitegain}
A non-inverting amplifier is designed for a gain of $10$. Find the actual gain for $A = 10^5$ and for $A = 10^3$, and comment.
::: solution
$\beta = 0.1$. For $A = 10^5$: $10^5/(1 + 10^4) = 9.9990$, an error of $0.01\%$. For $A = 10^3$: $10^3/(1 + 10^2) = 9.901$, an error of $1\%$.

When the gain of the op-amp falls by a factor of one hundred, the gain of the circuit changes by only $1\%$. This is the great achievement of feedback. The open-loop gain may vary with temperature, age and the individual device, and the result depends almost entirely on two resistors.
:::
:::

## Buffers, adders and subtractors

### The voltage follower

::: proposition Voltage follower {#prop-follower}
With the output connected directly to the inverting input and the signal applied to the non-inverting input, $v_{\text{out}} = v_{\text{in}}$. The circuit draws no current from the source and can supply a load with current. It is also called a **unity-gain buffer**.
:::

::: proof
$v_{\text{out}} = v_- = v_+ = v_{\text{in}}$. It is the non-inverting amplifier with $R_f = 0$ and $R_1 \to \infty$.
:::

What use is an amplifier with gain one? It changes the Thévenin equivalent. The voltage is the same before and after the buffer, but the source resistance before it may be a megohm, while after it, ideally, it is zero.

::: example Saving a signal with a buffer {#ex-buffer}
A sensor has $V_{\text{th}} = 1\,\mathrm V$ and $R_{\text{th}} = 100\,\mathrm{k\Omega}$. It is to drive a $10\,\mathrm{k\Omega}$ load. Find the load voltage and power without and with a buffer.
::: solution
Without a buffer: $1\times10/110 = 0.0909\,\mathrm V$. More than $90\%$ of the signal is lost, and the load receives $0.0909^2/10^4 = 0.83\,\mathrm{\mu W}$.

With a buffer no current is drawn from the sensor, so the full $1\,\mathrm V$ appears at the input and at the output. The load receives $1/10^4 = 100\,\mathrm{\mu W}$, and the sensor supplies none of it: the energy comes from the supply of the op-amp.
:::
:::

### The summing amplifier

Since the inverting input in [[#prop-inverting]] is a virtual ground, several inputs can be connected to it without noticing each other.

::: theorem Summing amplifier {#thm-summer}
If inputs $v_1, \dots, v_n$ are connected through $R_1, \dots, R_n$ to the inverting input of an op-amp, with $R_f$ from the output to that input and the non-inverting input grounded,

$$
v_{\text{out}} = -R_f\left(\frac{v_1}{R_1} + \frac{v_2}{R_2} + \dots + \frac{v_n}{R_n}\right).
$$ {#eq-summer}
:::

::: proof
The common node is at $0\,\mathrm V$, so input $k$ supplies the current $v_k/R_k$, whatever the other inputs do. The sum of these currents flows through $R_f$, which gives $0 - v_{\text{out}} = R_f\sum v_k/R_k$.
:::

Each weight $R_f/R_k$ can be chosen separately by one resistor. Compare this with a passive mixer of resistors only, where a change in one branch alters the contributions of all the others.

::: example A weighted sum {#ex-summer}
A summing amplifier has $R_f = 20\,\mathrm{k\Omega}$, $v_1 = 1\,\mathrm V$ through $10\,\mathrm{k\Omega}$ and $v_2 = 1\,\mathrm V$ through $20\,\mathrm{k\Omega}$. Find the output.
::: solution
The input currents are $100\,\mathrm{\mu A}$ and $50\,\mathrm{\mu A}$. Their sum, $150\,\mathrm{\mu A}$, flows through $20\,\mathrm{k\Omega}$, so $v_{\text{out}} = -3\,\mathrm V$. In terms of weights, $v_{\text{out}} = -(2v_1 + 1v_2)$. With a third input of weight $4$ this is a three-bit digital-to-analogue converter: three logic signals of $0$ or $1\,\mathrm V$ produce outputs from $0$ to $-7\,\mathrm V$ in steps of $1\,\mathrm V$.
:::
:::

::: example Design: shifting and scaling a signal {#ex-levelshift}
A signal varies between $-1\,\mathrm V$ and $+1\,\mathrm V$. A converter accepts $0$ to $5\,\mathrm V$. Design a one-op-amp circuit, with a reference voltage of $-5\,\mathrm V$ available.
::: solution
The output must have a range of $5\,\mathrm V$ for an input range of $2\,\mathrm V$, so the gain has magnitude $2.5$. The centre of the input, $0\,\mathrm V$, must go to the centre of the output, $2.5\,\mathrm V$. An inverting summer gives

$$
v_{\text{out}} = -\left(\frac{R_f}{R_1}v_{\text{in}} + \frac{R_f}{R_2}(-5)\right) = 2.5 - 2.5\,v_{\text{in}}.
$$

We need $R_f/R_1 = 2.5$ and $R_f/R_2 = 0.5$. Choose $R_f = 100\,\mathrm{k\Omega}$; then $R_1 = 40\,\mathrm{k\Omega}$ and $R_2 = 200\,\mathrm{k\Omega}$.

Check the ends: $v_{\text{in}} = -1$ gives $5\,\mathrm V$, and $v_{\text{in}} = +1$ gives $0\,\mathrm V$. The signal is inverted, which software can correct at no cost. ($40\,\mathrm{k\Omega}$ is not a standard value; two $20\,\mathrm{k\Omega}$ resistors in series will do.)
:::
:::

### The difference amplifier

::: definition Difference amplifier {#def-diff}
The **difference amplifier** has $R_1$ from input $v_1$ to the inverting input, $R_f$ from the output to the inverting input, $R_2$ from input $v_2$ to the non-inverting input, and $R_g$ from the non-inverting input to ground. Its output is

$$
v_{\text{out}} = \left(1 + \frac{R_f}{R_1}\right)\frac{R_g}{R_2 + R_g}\,v_2 - \frac{R_f}{R_1}\,v_1.
$$ {#eq-diffgeneral}

If the resistor ratios are equal, $R_g/R_2 = R_f/R_1$, this becomes

$$
v_{\text{out}} = \frac{R_f}{R_1}\,(v_2 - v_1).
$$ {#eq-diff}
:::

The general formula is a nice application of superposition. With $v_2 = 0$, the non-inverting input is at ground, because no current flows in $R_2$ and $R_g$, and the circuit is an inverting amplifier: $-(R_f/R_1)v_1$. With $v_1 = 0$, it is a non-inverting amplifier with the input $v_+ = v_2R_g/(R_2 + R_g)$. Add the two. If $R_g/R_2 = R_f/R_1 = k$, the first coefficient is $(1 + k)\cdot k/(1 + k) = k$, equal in size to the second.

Why is this important? Many signals are small differences on top of a large common voltage. In the strain gauge bridge of [[circuits-1/resistive-circuits]] the signal was $2.5\,\mathrm{mV}$, and both wires were at $2.5\,\mathrm V$. The difference amplifier removes the **common-mode** part, the average of the two inputs, and amplifies only the difference.

::: example Rejecting a common voltage {#ex-diff}
A difference amplifier has $R_1 = R_2 = 10\,\mathrm{k\Omega}$ and $R_f = R_g = 20\,\mathrm{k\Omega}$, with inputs $v_2 = 3\,\mathrm V$ and $v_1 = 1\,\mathrm V$. Find the output. What happens if $5\,\mathrm V$ is added to both inputs?
::: solution
The ratios are equal, and $v_{\text{out}} = 2(3 - 1) = 4\,\mathrm V$. With inputs of $8\,\mathrm V$ and $6\,\mathrm V$ the output is $2(8 - 6) = 4\,\mathrm V$, unchanged.

Check the second case node by node: $v_+ = 8\times20/30 = 5.333\,\mathrm V = v_-$. The current in $R_1$ is $(6 - 5.333)/10 = 66.7\,\mathrm{\mu A}$, and the output is $5.333 - 20\times0.0667 = 4.0\,\mathrm V$.
:::
:::

The rejection is only as good as the matching of the resistors. If one of four $10\,\mathrm{k\Omega}$ resistors is wrong by $1\%$, a common voltage of $5\,\mathrm V$ produces an error of about $25\,\mathrm{mV}$ at the output (see the exercises), ten times the strain gauge signal. And the inputs draw current, so the source resistances disturb the balance as well. Both problems are cured by the **instrumentation amplifier**, which puts two amplifiers with infinite input resistance in front of the subtraction.

::: proposition Instrumentation amplifier {#prop-inamp}
Two op-amps receive $v_1$ and $v_2$ at their non-inverting inputs. Each has a feedback resistor $R$ from its output to its inverting input, and the two inverting inputs are joined by a single resistor $R_G$. The difference of their output voltages is

$$
v_{o2} - v_{o1} = \left(1 + \frac{2R}{R_G}\right)(v_2 - v_1),
$$ {#eq-inamp}

while a common voltage passes with gain one.
:::

::: proof
By the virtual short, the ends of $R_G$ are at $v_1$ and $v_2$, so it carries $i = (v_2 - v_1)/R_G$. No current enters the inputs, so the same current flows in both resistors $R$. The total voltage across the chain $R$, $R_G$, $R$ is $i(2R + R_G)$, which is [[#eq-inamp]]. If $v_1 = v_2$, then $i = 0$, and both outputs equal the common input voltage.
:::

A difference amplifier then subtracts the two outputs. With $R = 50\,\mathrm{k\Omega}$ and $R_G = 1\,\mathrm{k\Omega}$ the first stage has a gain of $101$ for the difference and $1$ for the common part, which already improves their ratio a hundredfold. Such amplifiers are sold as single chips, with $R_G$ as the only external resistor; see [[instrumentation]].

## Integrators and differentiators

If the feedback element is a capacitor, the op-amp circuit performs calculus. The only fact we need is that the current in a capacitor is $i = C\,\mathrm dv/\mathrm dt$; the next lesson derives it.

::: definition Inverting integrator {#def-integrator}
The **inverting integrator** is an inverting amplifier in which $R_f$ has been replaced by a capacitor $C$. With input resistor $R$,

$$
v_{\text{out}}(t) = v_{\text{out}}(0) - \frac{1}{RC}\int_0^t v_{\text{in}}(\tau)\,\mathrm d\tau.
$$ {#eq-integrator}
:::

The derivation takes one line. The inverting input is a virtual ground, so the input current is $v_{\text{in}}/R$, and all of it flows into the capacitor, whose voltage from the virtual ground to the output is $-v_{\text{out}}$. Hence $v_{\text{in}}/R = -C\,\mathrm dv_{\text{out}}/\mathrm dt$, and integration gives [[#eq-integrator]].

::: example Integrating a constant {#ex-int}
An integrator has $R = 10\,\mathrm{k\Omega}$ and $C = 1\,\mathrm{\mu F}$ and starts from zero. The input is $1\,\mathrm V$ for $10\,\mathrm{ms}$ and then zero. Find the output. How long could the input have been $1\,\mathrm V$ before the output reached $-12\,\mathrm V$?
::: solution
$RC = 10\,\mathrm{ms}$. The current is $1/10 = 0.1\,\mathrm{mA}$, and the output falls at the rate $v_{\text{in}}/(RC) = 1/0.010 = 100\,\mathrm{V/s}$. After $10\,\mathrm{ms}$ it has reached $-1\,\mathrm V$. When the input returns to zero, no current flows, and the output *stays* at $-1\,\mathrm V$: an integrator remembers.

It would reach $-12\,\mathrm V$ after $12/100 = 0.12\,\mathrm s$, and then saturate.
:::
:::

::: widget plot
f: if(mod(x, 4) < 2, 1, -1); -if(mod(x, 4) < 2, mod(x, 4), 4 - mod(x, 4))/T
x: 0, 12
y: -4.2, 2
sliders: T=1:0.5:5:0.1
labels: v_{\text{in}}\ \text{(V)}; v_{\text{out}}\ \text{(V)}
caption: An integrator turns a square wave into a triangle wave. Time is in milliseconds, and $T = RC$ is in milliseconds as well. While the input is constant, the output moves in a straight line with slope $-v_{\text{in}}/RC$. A larger $RC$ gives a gentler slope and a smaller triangle. Simple function generators produced their triangle waves in this way.
:::

::: warning A real integrator drifts {#warn-drift}
An op-amp has a small **input offset voltage**, typically around a millivolt, which acts like an additional input. With $1\,\mathrm{mV}$ and $RC = 10\,\mathrm{ms}$ the output drifts at $0.1\,\mathrm{V/s}$ even with no input signal, and reaches the rail after two minutes. In practice one connects a large resistor across the capacitor, which limits the gain at zero frequency, or a switch that resets the integrator before each measurement.
:::

Exchange $R$ and $C$ and you have the **differentiator**, $v_{\text{out}} = -RC\,\mathrm dv_{\text{in}}/\mathrm dt$. It is rarely used as it stands, since it amplifies rapid changes the most, and noise consists of rapid changes.

## Real op-amps

Feedback hides the imperfections of the op-amp, but not all of them. When you choose a device, check at least the following.

| Limit | Typical value | Consequence |
|---|---|---|
| Output range | rails, or $1$–$2\,\mathrm V$ less | signals are clipped |
| Output current | $20\,\mathrm{mA}$ | cannot drive a loudspeaker directly |
| Offset voltage | $0.01$ to $5\,\mathrm{mV}$ | multiplied by the non-inverting gain |
| Input bias current | $1\,\mathrm{pA}$ to $100\,\mathrm{nA}$ | makes an error voltage in large resistors |
| Gain–bandwidth product | $1$ to $100\,\mathrm{MHz}$ | gain falls at high frequencies |
| Slew rate | $0.5$ to $50\,\mathrm{V/\mu s}$ | large fast signals are distorted |

The **gain–bandwidth product** $f_T$ is the most important after the rails. The open-loop gain falls in proportion to frequency, and a non-inverting amplifier of gain $G$ works properly up to about $f_T/G$. With $f_T = 1\,\mathrm{MHz}$ a gain of $100$ is available up to $10\,\mathrm{kHz}$ only. If you need more, use two stages of gain $10$, each good to $100\,\mathrm{kHz}$.

::: example Choosing resistor values {#ex-rchoice}
You need a gain of $-10$. The ratio could be $10\,\Omega$ and $100\,\Omega$, or $10\,\mathrm{M\Omega}$ and $100\,\mathrm{M\Omega}$. What is wrong with these choices, for outputs up to $10\,\mathrm V$ and an input bias current of $50\,\mathrm{nA}$?
::: solution
*Too small:* with $R_f = 100\,\Omega$ an output of $10\,\mathrm V$ drives $100\,\mathrm{mA}$ through the feedback resistor, more than the op-amp can supply. The source also sees only $10\,\Omega$.

*Too large:* the bias current must flow through $R_f$, and $50\,\mathrm{nA}\times100\,\mathrm{M\Omega} = 5\,\mathrm V$ of error appears at the output.

Good values lie between about $1\,\mathrm{k\Omega}$ and $1\,\mathrm{M\Omega}$. With $10\,\mathrm{k\Omega}$ and $100\,\mathrm{k\Omega}$ the feedback takes $0.1\,\mathrm{mA}$, and the bias current causes an error of $5\,\mathrm{mV}$.
:::
:::

::: quiz
In an inverting amplifier with gain $-10$ and $\pm12\,\mathrm V$ rails, $v_{\text{in}} = 2\,\mathrm V$. Which statement about the inverting input is true?
- [ ] It is at $0\,\mathrm V$, because it is a virtual ground
- [x] It is no longer at $0\,\mathrm V$, because the op-amp is saturated
- [ ] It is at $2\,\mathrm V$, because no current flows
- [ ] It is at $-12\,\mathrm V$, like the output
::: solution
The ideal output would be $-20\,\mathrm V$, which is beyond the rail. The output stays at about $-12\,\mathrm V$, and the node between $R_1$ and $R_f = 10R_1$ is simply a divider point: $v_- = 2 - (2 + 12)/11 = 0.73\,\mathrm V$. The virtual ground exists only while the feedback is able to work. A voltmeter on the inverting input is a quick test for saturation in the laboratory.
:::
:::

## Where this leads

The elements of this lesson are combined in almost every electronic system. [[circuits-1/capacitors-inductors]] supplies the capacitor that we borrowed for the integrator, and [[circuits-1/first-order-circuits]] studies what it does in time. With capacitors in the feedback network, op-amps make filters without inductors, in [[circuits-2/filters]]. How the device is built from transistors is the subject of [[electronics-2/operational-amplifier-design]], and the theory of feedback itself, with its dangers, of [[electronics-2/feedback]].

::: history
Harold Black of Bell Laboratories invented the negative feedback amplifier in 1927, while looking for a way to reduce distortion in long-distance telephone lines. The idea of throwing away gain on purpose met with disbelief at first. During the 1940s high-gain amplifiers with feedback were used to solve differential equations in analogue computers, and John Ragazzini and his colleagues named them "operational amplifiers" in a paper of 1947, because they performed mathematical *operations*. George Philbrick sold them as plug-in modules with vacuum tubes, the K2-W, from 1952. Robert Widlar designed the first widely used integrated op-amps at Fairchild, the µA702 and in 1965 the µA709, and David Fullagar's µA741 of 1968 became one of the most familiar integrated circuits of all.
:::

::: summary
- An op-amp is a voltage-controlled voltage source with a huge, imprecise gain. Negative feedback exchanges this gain for precision.
- Two rules for an ideal op-amp with negative feedback and an unsaturated output: $v_+ = v_-$, and no current flows into the inputs.
- Method: find $v_+$, set $v_- = v_+$, write KCL at the inverting node. Do not write KCL at the output.
- Inverting amplifier: $-R_f/R_1$, input resistance $R_1$. Non-inverting: $1 + R_f/R_1$, infinite input resistance. Follower: gain $1$, isolates source and load.
- Summing amplifier: $-R_f\sum v_k/R_k$, and the inputs do not affect each other. Difference amplifier: $(R_f/R_1)(v_2 - v_1)$ if the resistor ratios match.
- Integrator: $-\frac{1}{RC}\int v_{\text{in}}\,\mathrm dt$; it needs a reset or a parallel resistor in practice.
- The relative gain error is about $1/(A\beta)$. Check the output range, the output current and the bandwidth $f_T/G$.
:::

## Exercises

::: exercise Inverting gain {level=1 check="-3"}
An inverting amplifier has $R_1 = 5\,\mathrm{k\Omega}$ and $R_f = 15\,\mathrm{k\Omega}$. What is its gain?
::: solution
$-R_f/R_1 = -15/5 = -3$.
:::
:::

::: exercise Non-inverting gain {level=1 check="2"}
A non-inverting amplifier has $R_1 = R_f = 10\,\mathrm{k\Omega}$. What is its gain?
::: solution
$1 + R_f/R_1 = 1 + 1 = 2$.
:::
:::

::: exercise Output voltage and input current {level=1 check="-0.6"}
An inverting amplifier with $R_1 = 10\,\mathrm{k\Omega}$ and $R_f = 20\,\mathrm{k\Omega}$ receives $0.3\,\mathrm V$. Find the output voltage, in volts, and the current drawn from the source.
::: solution
$v_{\text{out}} = -2\times0.3 = -0.6\,\mathrm V$. The source supplies $0.3/10 = 30\,\mathrm{\mu A}$ into the virtual ground.
:::
:::

::: exercise Summing three inputs {level=1 check="-9"}
A summing amplifier has $R_f = 30\,\mathrm{k\Omega}$ and three inputs of $1\,\mathrm V$, each through $10\,\mathrm{k\Omega}$. Find the output, in volts. What is the output with supply rails of $\pm5\,\mathrm V$?
::: solution
Each input contributes $-3\,\mathrm V$, together $-9\,\mathrm V$. With $\pm5\,\mathrm V$ rails this is impossible, and the output saturates near $-5\,\mathrm V$.
:::
:::

::: exercise Why a follower? {level=2}
A student measures the output of a high-resistance sensor with a follower and says: "The gain is one, so I can leave out the op-amp and connect the wires directly." Explain the error, and say where the power in the load comes from.
::: hint
Compare the Thévenin equivalents on both sides of the follower.
:::
::: solution
The follower does not change the open-circuit voltage, but it reduces the source resistance from $R_{\text{th}}$ of the sensor to practically zero. Connected directly, the load and $R_{\text{th}}$ form a voltage divider, and a large part of the signal is lost. With the follower no current flows in $R_{\text{th}}$, so there is no voltage drop across it. The power in the load comes from the supply of the op-amp, and the sensor only controls it.
:::
:::

::: exercise Matching a difference amplifier {level=2 check="30000"}
A difference amplifier has $R_1 = 10\,\mathrm{k\Omega}$, $R_f = 30\,\mathrm{k\Omega}$ and $R_2 = 10\,\mathrm{k\Omega}$. Which $R_g$, in ohms, makes it reject the common-mode voltage? What is the output then for $v_2 = 2.1\,\mathrm V$ and $v_1 = 2.0\,\mathrm V$?
::: solution
$R_g/R_2 = R_f/R_1 = 3$, so $R_g = 30\,\mathrm{k\Omega}$. The output is $3(2.1 - 2.0) = 0.3\,\mathrm V$.
:::
:::

::: exercise A design with two gains {level=2 check="20000"}
Design a circuit with $v_{\text{out}} = -(5v_1 + 2v_2)$ and $R_f = 100\,\mathrm{k\Omega}$. Enter the resistor for $v_1$, in ohms. How could the minus sign be removed?
::: solution
$R_1 = R_f/5 = 20\,\mathrm{k\Omega}$ and $R_2 = R_f/2 = 50\,\mathrm{k\Omega}$. A second inverting amplifier with two equal resistors multiplies by $-1$ and removes the sign.
:::
:::

::: exercise Integrating a pulse {level=2 check="-2.5"}
An integrator has $R = 5\,\mathrm{k\Omega}$ and $C = 4\,\mathrm{\mu F}$ and starts at zero. Find $RC$, and the output after an input of $0.5\,\mathrm V$ has been applied for $100\,\mathrm{ms}$. Enter the output in volts.
::: solution
$RC = (5\times10^3)(4\times10^{-6}) = 20\,\mathrm{ms}$. The output changes at the rate $-0.5/0.020 = -25\,\mathrm{V/s}$, so after $0.1\,\mathrm s$ it is $-2.5\,\mathrm V$.
:::
:::

::: exercise Saturation {level=2}
An inverting amplifier with gain $-4$ ($R_1 = 10\,\mathrm{k\Omega}$, $R_f = 40\,\mathrm{k\Omega}$) and rails of $\pm5\,\mathrm V$ receives $1.5\,\mathrm V$. Find the output and the voltage at the inverting input, assuming that the output can reach the rail. What is the largest input that is amplified correctly?
::: solution
The ideal output of $-6\,\mathrm V$ is out of range, so $v_{\text{out}} = -5\,\mathrm V$. No current enters the op-amp, so the inverting input is at the divider voltage between $1.5\,\mathrm V$ and $-5\,\mathrm V$: the current is $6.5/50 = 0.13\,\mathrm{mA}$, and $v_- = 1.5 - 10\times0.13 = 0.2\,\mathrm V$. It is not a virtual ground any more. Correct operation requires $\abs{4v_{\text{in}}} \le 5$, so $\abs{v_{\text{in}}} \le 1.25\,\mathrm V$.
:::
:::

::: exercise Finite gain in the inverting amplifier {level=3 check="-100/(1+101/10000)"}
(a) Show that for an op-amp with finite gain $A$ the inverting amplifier has

$$
\frac{v_{\text{out}}}{v_{\text{in}}} = -\frac{R_f}{R_1}\cdot\frac{1}{1 + \frac1A\left(1 + \frac{R_f}{R_1}\right)}.
$$

(b) Evaluate it for $R_f/R_1 = 100$ and $A = 10^4$.
::: hint
The inverting input is now at $v_- = -v_{\text{out}}/A$, and not at zero.
:::
::: solution
(a) KCL at the inverting node: $(v_{\text{in}} - v_-)/R_1 = (v_- - v_{\text{out}})/R_f$. Insert $v_- = -v_{\text{out}}/A$ and multiply by $R_f$:

$$
\frac{R_f}{R_1}v_{\text{in}} = v_-\left(1 + \frac{R_f}{R_1}\right) - v_{\text{out}} = -v_{\text{out}}\left[1 + \frac1A\left(1 + \frac{R_f}{R_1}\right)\right].
$$

Dividing gives the result.

(b) $-100/(1 + 101/10^4) = -100/1.0101 = -99.0$. The error of $1\%$ is $1/(A\beta)$ with $\beta = 1/101$, the same feedback factor as in the non-inverting circuit with the same resistors.
:::
:::

::: exercise The cost of mismatched resistors {level=3 check="5*(2*10.1/20.1-1)"}
A difference amplifier is built with four nominal $10\,\mathrm{k\Omega}$ resistors, but $R_g$ is $10.1\,\mathrm{k\Omega}$. Both inputs are at $5\,\mathrm V$. (a) Find the output, in volts. (b) Compare it with the output caused by a difference signal of $2.5\,\mathrm{mV}$.
::: solution
(a) From [[#eq-diffgeneral]], $v_{\text{out}} = \left[2\times\dfrac{10.1}{20.1} - 1\right]\times5 = 0.004975\times5 = 24.9\,\mathrm{mV}$.

(b) The gain for the difference is about $1$, so the signal gives $2.5\,\mathrm{mV}$. The error is ten times the signal. One resistor that is $1\%$ off spoils the measurement, which is why precision difference amplifiers use resistors trimmed on the chip to $0.01\%$, or an instrumentation amplifier in which most of the gain comes *before* the subtraction.
:::
:::

::: exercise A current source made with an op-amp {level=3 check="0.005"}
In a non-inverting amplifier, the feedback resistor is replaced by a load of unknown resistance $R_L$, and $R_1 = 200\,\Omega$ goes from the inverting input to ground. The input is $1\,\mathrm V$. (a) Show that the load current does not depend on $R_L$, and find it in amperes. (b) What is the largest $R_L$ if the output can reach $10\,\mathrm V$? (c) Name an application.
::: solution
(a) The inverting input is at $1\,\mathrm V$, so $R_1$ carries $1/200 = 5\,\mathrm{mA}$. No current enters the op-amp, so the same $5\,\mathrm{mA}$ flows in the load, whatever $R_L$ is.

(b) $v_{\text{out}} = 0.005(R_L + 200) \le 10$, so $R_L \le 1800\,\Omega$.

(c) Driving an LED with a brightness that does not depend on its forward voltage, or feeding a resistance thermometer with a constant current so that its voltage is proportional to its resistance. The load is not connected to ground in this circuit, which is its main limitation.
:::
:::
