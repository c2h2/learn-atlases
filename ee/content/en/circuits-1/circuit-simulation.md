A modern processor contains tens of billions of transistors, and nobody builds one to see whether it works. Long before the first chip is made, every critical circuit on it has been *simulated*: a program has computed the voltages at all its nodes, picosecond by picosecond. The same kind of program runs on the laptop of a student who wants to check an amplifier before soldering it. It has become so easy to use that one may forget to ask what it is doing.

It is worth knowing, for two reasons. First, the method is beautiful, and you already understand most of it. A circuit simulator does nodal analysis, very slightly modified, and repeats it many times. Second, a simulator always answers with many digits, even when the question was wrong. It will happily simulate a resistor of $1\,\mathrm{m\Omega}$ where you meant $1\,\mathrm{M\Omega}$, or show a smooth curve that has little to do with the solution of the differential equation because the time step was too large. Someone who knows how the numbers are made knows when to distrust them.

In this lesson we build a simulator in three steps: linear DC circuits, non-linear DC circuits, and transients. At the end there are thirty lines of Python that reproduce the ringing $RLC$ circuit of the previous lesson.

## What a simulator does

::: definition Circuit simulation {#def-sim}
**Circuit simulation** is the numerical solution of the equations of a circuit: Kirchhoff's laws together with a mathematical **model** of each element. The circuit is described by a **netlist**, a list of the elements with the nodes to which they are connected and their values.
:::

The common ancestor of nearly all circuit simulators is the program **SPICE**, and its netlist format is still in use. A drawing in a graphical program is translated into such a list before anything is calculated. Here is the two-node circuit of [[circuits-1/nodal-mesh#ex-nodal]]:

```text
Two-node example
V1  1  0  10
R1  1  2  2k
R2  2  0  5k
R3  2  3  4k
R4  3  0  5k
I1  0  3  2m
.op
.end
```

Each line contains the name, whose first letter gives the type of element, the two nodes and the value. Node `0` is always the reference. For a current source the current flows from the first node through the source to the second, so `I1` drives $2\,\mathrm{mA}$ *into* node 3. The line `.op` asks for the DC operating point. The other important analyses are `.dc` (repeat the DC analysis while a source is varied), `.tran` (transient, as a function of time) and `.ac` (small sinusoidal signals, as a function of frequency; see [[circuits-2/frequency-response]]).

::: warning The simulator solves the circuit you typed {#warn-netlist}
Errors in the netlist are far more common than errors in the simulator, and most of them produce no message. Typical ones:

- **Prefixes.** In SPICE, upper and lower case are the same, so `1M` is one *milli*ohm. One megohm is `1MEG`.
- **Wrong nodes.** A resistor connected to node 12 instead of 2 may be a legal circuit.
- **Polarity** of current sources, diodes and controlled sources.
- **Models.** A "diode" without further data is a generic ideal diode, not the part you are going to buy.

Before you look at the interesting results, check the operating point against an estimate by hand.
:::

## Modified nodal analysis

### Why nodal analysis must be modified

Nodal analysis is ideal for a computer. The unknowns are the same for every circuit, the node voltages, and the matrix can be filled by going through the list of elements once. But it has one weakness: it needs the current of every element as a function of the node voltages. For an ideal voltage source there is no such function. By hand we used supernodes, which requires a good look at the circuit. The computer does something simpler. It accepts the unknown current as an additional unknown, and adds the equation of the source as an additional equation.

::: definition Modified nodal analysis {#def-mna}
In **modified nodal analysis** (MNA) the unknowns are the node voltages and the currents of all elements whose current cannot be expressed by their voltage, above all voltage sources (and usually inductors). The equations are KCL at every node except the reference, and one element equation for each of these additional currents:

$$
\begin{bmatrix} \mathbf G & \mathbf B\\ \mathbf C & \mathbf D\end{bmatrix}\begin{bmatrix} \mathbf v\\ \mathbf i\end{bmatrix} = \begin{bmatrix} \mathbf i_s\\ \mathbf v_s\end{bmatrix}.
$$ {#eq-mna}
:::

Current sources need no additional unknown: their current is known and goes to the right side. Resistors need none, since $i = Gv$.

### Stamps

Each element contributes to only a few matrix entries, always in the same pattern, called its **stamp**.

| Element between nodes $a$ and $b$ | Stamp |
|---|---|
| Resistor, $G = 1/R$ | $+G$ at $(a,a)$ and $(b,b)$; $-G$ at $(a,b)$ and $(b,a)$ |
| Current source $I$ from $a$ to $b$ through the source | $-I$ in row $a$ and $+I$ in row $b$ of the right side |
| Voltage source $V$, $+$ at $a$, additional unknown $i_k$ | $+1$ at $(a,k)$ and $(k,a)$; $-1$ at $(b,k)$ and $(k,b)$; $V$ in row $k$ of the right side |
| Controlled current source $g\,v_{cd}$ from $a$ to $b$ | $+g$ at $(a,c)$, $-g$ at $(a,d)$, $-g$ at $(b,c)$, $+g$ at $(b,d)$ |

Rows and columns that belong to node $0$ are left out.

::: theorem The MNA matrix is a sum of stamps {#thm-mna}
Begin with a matrix and a right side filled with zeros, and add the stamp of each element, in any order. The result is the system [[#eq-mna]], in which row $a$ is KCL at node $a$ (currents leaving through the elements on the left, source currents entering on the right) and row $k$ is the equation of voltage source $k$.
:::

::: proof
KCL at node $a$ is a sum over the elements connected to it. A resistor from $a$ to $b$ contributes the leaving current $G(v_a - v_b)$ to row $a$ and $G(v_b - v_a)$ to row $b$: these are the four entries of its stamp. A voltage source contributes its unknown current $i_k$, which leaves node $a$ and enters node $b$, so the coefficients are $+1$ and $-1$ in column $k$. Its own equation is $v_a - v_b = V$, which is row $k$. A current source contributes a known current, which is moved to the right side with the opposite sign. Since each equation is a sum over elements, the order does not matter. The reference node has the voltage zero, so its column has no effect, and its KCL equation is not needed.
:::

::: example Building the matrix {#ex-mna}
Build the MNA system for the netlist above, with conductances in $\mathrm{mS}$ and currents in $\mathrm{mA}$, and solve it.
::: solution
There are three node voltages, $v_1$, $v_2$, $v_3$, and the current $i_V$ of the source, which flows from node 1 into its $+$ terminal. Stamping $R_1$ ($0.5\,\mathrm{mS}$), $R_2$ ($0.2$), $R_3$ ($0.25$), $R_4$ ($0.2$), and the two sources:

$$
\begin{bmatrix} 0.5 & -0.5 & 0 & 1\\ -0.5 & 0.95 & -0.25 & 0\\ 0 & -0.25 & 0.45 & 0\\ 1 & 0 & 0 & 0\end{bmatrix}\begin{bmatrix} v_1\\ v_2\\ v_3\\ i_V\end{bmatrix} = \begin{bmatrix} 0\\ 0\\ 2\\ 10\end{bmatrix}.
$$

The last row says $v_1 = 10$. The solution is $v_1 = 10\,\mathrm V$, $v_2 = 7.534\,\mathrm V$, $v_3 = 8.630\,\mathrm V$ and $i_V = -1.233\,\mathrm{mA}$.

By hand we had two equations, and here there are four. The computer does not mind, and it never had to notice that node 1 was "already known". The minus sign of $i_V$ is correct: the current is counted *into* the $+$ terminal, following the passive sign convention, and the source delivers power. Every SPICE user wonders about this sign once.
:::
:::

::: widget rowreduce
matrix: 1/2,-1/2,0,1,0; -1/2,19/20,-1/4,0,0; 0,-1/4,9/20,0,2; 1,0,0,0,10
caption: The same system, solved step by step. The last column ends with $v_1 = 10$, $v_2 = 550/73 = 7.534$, $v_3 = 630/73 = 8.630$ volts and $i_V = -90/73 = -1.233$ milliamperes. A simulator performs the elimination with floating-point numbers and stores the steps, the so-called LU factorisation, so that it can solve for another right side at little cost.
:::

For a circuit with $n$ nodes, elimination with a full matrix needs about $n^3/3$ multiplications. For $10^5$ nodes this would take days. But a node is connected to only a few others, so nearly all the entries are zero. Programs that store and process only the non-zero entries need a time that grows only a little faster than $n$, and it is this *sparsity* that makes the simulation of large circuits possible.

### When the matrix is singular

Some circuits have no unique solution, and the simulator reports a "singular matrix". You know the reasons from the earlier lessons.

- **A floating node**, for example between two capacitors in a DC analysis: no DC path to ground, so its voltage is undetermined. Connect a large resistor, $1\,\mathrm{G\Omega}$, from the node to ground.
- **A loop of voltage sources** (or of voltage sources and inductors at DC): the current around it is undetermined, or there is a contradiction. Insert a small series resistance.
- **Current sources in series**, the dual case.
- **No connection to node 0 at all.**

## Non-linear circuits

The current in a diode is approximately $i = I_S\left(e^{v/V_T} - 1\right)$, with $V_T \approx 25.85\,\mathrm{mV}$ at $300\,\mathrm K$. KCL with such a term is no longer a linear equation. The simulator solves it by a repetition of linear problems.

::: algorithm Newton's method as a circuit {#alg-newton}
1. Guess a voltage $v_0$ for each non-linear element.
2. Replace its characteristic by the tangent at the guess, $i \approx i_0 + g_0(v - v_0)$ with $g_0 = \mathrm di/\mathrm dv$ at $v_0$. As a circuit, this is a conductance $g_0$ in parallel with a current source $i_0 - g_0v_0$.
3. Solve the resulting *linear* circuit by MNA, and take its solution as the next guess.
4. Repeat until the voltages and currents change by less than a tolerance.
:::

The pair of conductance and current source is called the **companion model** of the element. The method is Newton's method for systems of equations. Close to the solution, the number of correct digits roughly doubles in each step.

::: example A diode and a resistor {#ex-diode}
A $5\,\mathrm V$ source feeds a diode with $I_S = 10^{-14}\,\mathrm A$ through $1\,\mathrm{k\Omega}$. Find the diode voltage with Newton's method, starting from $0.75\,\mathrm V$.
::: solution
KCL in $\mathrm{mA}$: $f(v) = (5 - v) - 10^{-11}\left(e^{v/0.02585} - 1\right) = 0$. At $v = 0.75$ the diode current is $39.8\,\mathrm{mA}$ and the conductance $g_0 = 1542\,\mathrm{mS}$. Newton's step is $v \to v - f(v)/f'(v)$:

| Step | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $v$ (V) | $0.7500$ | $0.7269$ | $0.7079$ | $0.6963$ | $0.6928$ | $0.6925$ | $0.6925$ |

The result is $v = 0.692\,\mathrm V$ and $i = 4.31\,\mathrm{mA}$. The estimate by hand, "a diode has $0.7\,\mathrm V$", gives $4.3\,\mathrm{mA}$.

If we start from $0.6\,\mathrm V$, the first step lands at $1.36\,\mathrm V$, where the formula gives an absurd current, and from there each step reduces the voltage by only about $26\,\mathrm{mV}$. Programs therefore limit how far the voltage of a diode may change in one step. If the iteration still fails, they try tricks such as raising all the sources slowly from zero ("source stepping"). The message "no convergence" means that all this has failed, and it often points to an error in the netlist.
:::
:::

::: widget newton
f: (5 - x) - 1e-11*(exp(x/0.02585) - 1)
x0: 0.75
steps: 6
x: 0.64, 0.76
y: -38, 10
caption: Newton's method for the diode circuit, $f(v)$ in milliamperes against the diode voltage. Each tangent is one linear circuit, and its zero is the next guess. From the right the method approaches the solution safely. A starting point on the flat part on the left would throw the next guess far to the right, which is why simulators limit the step.
:::

## Transient analysis: from derivatives to resistors

### Discretising time

In a transient analysis the simulator computes the voltages at times $0, h, 2h, \dots$ The derivative in $i = C\,\mathrm dv/\mathrm dt$ must be replaced by an expression in values at these times. For an equation $\dot x = f(x)$ there are three simple rules, depending on which slope is used for the step from $t_n$ to $t_{n+1} = t_n + h$:

$$
\begin{aligned}
\text{forward Euler:}\quad & x_{n+1} = x_n + h\,f(x_n),\\
\text{backward Euler:}\quad & x_{n+1} = x_n + h\,f(x_{n+1}),\\
\text{trapezoidal rule:}\quad & x_{n+1} = x_n + \tfrac h2\left[f(x_n) + f(x_{n+1})\right].
\end{aligned}
$$ {#eq-methods}

Forward Euler is **explicit**: the new value is computed directly from the old one. The other two are **implicit**: the new value appears on both sides, and an equation has to be solved. Why would anyone accept this extra work? The answer is stability.

::: proposition Accuracy and stability of the three methods {#prop-int}
Apply the methods to $\dot x = -x/\tau$ with $\tau > 0$, whose solution is multiplied by $e^{-h/\tau}$ in each step. With $z = h/\tau$, the numerical solution is multiplied in each step by

$$
\underbrace{1 - z}_{\text{forward Euler}}, \qquad \underbrace{\frac{1}{1 + z}}_{\text{backward Euler}}, \qquad \underbrace{\frac{1 - z/2}{1 + z/2}}_{\text{trapezoidal}}.
$$ {#eq-factors}

1. The accumulated error at a fixed time is proportional to $h$ for both Euler methods and to $h^2$ for the trapezoidal rule.
2. Forward Euler is stable only for $h < 2\tau$. The two implicit methods are stable for every $h > 0$.
:::

::: proof
Insert $f = -x/\tau$ in [[#eq-methods]] and solve for $x_{n+1}$ to obtain the factors.

*Accuracy.* Compare with $e^{-z} = 1 - z + \tfrac12z^2 - \tfrac16z^3 + \dots$ Forward Euler gives $1 - z$ and backward Euler $1 - z + z^2 - \dots$, so in each step they are wrong by about $\tfrac12z^2$. The trapezoidal factor is $1 - z + \tfrac12z^2 - \tfrac14z^3 + \dots$, wrong by about $\tfrac1{12}z^3$. To reach a fixed time we need a number of steps proportional to $1/h$, so one power of $h$ is lost in the sum.

*Stability.* The numerical solution decays if the factor has a magnitude below $1$. $\abs{1 - z} < 1$ requires $z < 2$. The other two factors have a magnitude below $1$ for all $z > 0$.
:::

::: example Three methods, one RC circuit {#ex-int}
An uncharged capacitor is connected through a resistor to a $10\,\mathrm V$ source, with $\tau = 10\,\mathrm{ms}$. Compute the voltage at $t = 20\,\mathrm{ms}$ with the three methods and step sizes of $4$, $2$, $1$ and $0.2\,\mathrm{ms}$, and compare with the exact value.
::: solution
The exact value is $10(1 - e^{-2}) = 8.6466\,\mathrm V$. With the factor $r$ from [[#eq-factors]] the numerical value after $n$ steps is $10(1 - r^n)$. For example, forward Euler with $h = 2\,\mathrm{ms}$ has $r = 0.8$ and $n = 10$: $10(1 - 0.8^{10}) = 8.926\,\mathrm V$.

| $h$ | Forward Euler | Backward Euler | Trapezoidal |
|---|---|---|---|
| $4\,\mathrm{ms}$ | $9.222$ ($+6.7\%$) | $8.141$ ($-5.9\%$) | $8.6831$ ($+0.42\%$) |
| $2\,\mathrm{ms}$ | $8.926$ ($+3.2\%$) | $8.385$ ($-3.0\%$) | $8.6557$ ($+0.10\%$) |
| $1\,\mathrm{ms}$ | $8.784$ ($+1.6\%$) | $8.514$ ($-1.5\%$) | $8.6489$ ($+0.026\%$) |
| $0.2\,\mathrm{ms}$ | $8.674$ ($+0.31\%$) | $8.620$ ($-0.31\%$) | $8.6467$ ($+0.001\%$) |

Halving the step halves the error of the Euler methods and quarters that of the trapezoidal rule, as the proposition says. With $0.2\,\mathrm{ms}$ the trapezoidal rule is three hundred times more accurate than the Euler methods, with practically the same work per step.
:::
:::

::: widget odesolver
f: 10 - y
y0: 0
t: 0, 4
exact: 10*(1 - exp(-t))
h: 0.5
methods: euler; heun
caption: The charging curve with time in units of $\tau$, computed with forward Euler and with Heun's method, an explicit relative of the trapezoidal rule. Reduce the step and compare the global errors: that of Euler falls in proportion to $h$, that of Heun in proportion to $h^2$. Now increase the step. Near $h = 2$ the explicit methods begin to fail: the points jump around the solution instead of following it.
:::

### Companion models for C and L

The implicit rules fit the circuit view wonderfully. Take a capacitor and the trapezoidal rule, $v_{n+1} = v_n + \dfrac{h}{2C}(i_n + i_{n+1})$, and solve for the new current:

$$
i_{n+1} = \frac{2C}{h}\,v_{n+1} - \left(\frac{2C}{h}\,v_n + i_n\right).
$$ {#eq-ccompanion}

The first term is a *conductance* $2C/h$, and the bracket is a *current source* with a value known from the previous step. So within one time step a capacitor is a resistor in parallel with a current source. With backward Euler the conductance is $C/h$ and the source is $(C/h)v_n$. For an inductor the trapezoidal rule gives $v_{n+1} = \dfrac{2L}{h}i_{n+1} - \left(\dfrac{2L}{h}i_n + v_n\right)$, a resistance $2L/h$ in series with a voltage source.

This closes the circle. A **transient analysis is a sequence of resistive DC analyses**, one for each time step, in which the sources that represent the capacitors and inductors are updated. If there are non-linear elements, Newton's method runs within each step. Everything rests on the solution of $\mathbf G\mathbf v = \mathbf i$ from [[circuits-1/nodal-mesh]].

::: example One step by hand {#ex-companion}
A $1\,\mathrm{\mu F}$ capacitor is charged from a $10\,\mathrm V$ source through $10\,\mathrm{k\Omega}$, beginning at zero. Compute the first step of $h = 2\,\mathrm{ms}$ with the backward Euler companion model.
::: solution
The conductance is $C/h = 10^{-6}/0.002 = 0.5\,\mathrm{mS}$, and the source current is $(C/h)\times0 = 0$. The resistor has $0.1\,\mathrm{mS}$. KCL at the capacitor node: $0.1(v_1 - 10) + 0.5v_1 = 0$, so $v_1 = 1/0.6 = 1.667\,\mathrm V$. The formula agrees: $10\left(1 - \dfrac{1}{1.2}\right) = 1.667$. The exact value is $10(1 - e^{-0.2}) = 1.813\,\mathrm V$.

For the second step only the source changes, to $0.5\times1.667 = 0.833\,\mathrm{mA}$. The matrix remains the same as long as $h$ does.
:::
:::

### A complete simulator

The following Python program simulates the series $RLC$ circuit of [[circuits-1/second-order-circuits#ex-udamp]] with stamps and trapezoidal companion models. The unknowns are three node voltages, the source current and the inductor current.

```python
import numpy as np

def simulate(R, L, C, Vs, h, steps):
    # node 1 = source, node 2 = between R and L, node 3 = capacitor
    # unknowns: v1, v2, v3, iV (source current), iL (inductor current)
    G, gC, rL = 1 / R, 2 * C / h, 2 * L / h
    A = np.zeros((5, 5))
    A[0, 0] += G;  A[1, 1] += G;  A[0, 1] -= G;  A[1, 0] -= G   # R from 1 to 2
    A[2, 2] += gC                                               # C from 3 to 0
    A[0, 3] += 1;  A[3, 0] += 1                                 # V from 1 to 0
    A[1, 4] += 1;  A[2, 4] -= 1                                 # L from 2 to 3: KCL
    A[4, 1] += 1;  A[4, 2] -= 1;  A[4, 4] -= rL                 # L: v2 - v3 - rL*iL
    vC, iC, iL, vL = 0.0, 0.0, 0.0, Vs                          # state at t = 0+
    out = [vC]
    for n in range(steps):
        b = np.array([0, 0, gC * vC + iC, Vs, -rL * iL - vL])
        x = np.linalg.solve(A, b)
        iC = gC * (x[2] - vC) - iC
        vC, iL, vL = x[2], x[4], x[1] - x[2]
        out.append(vC)
    return np.array(out)

v = simulate(20, 10e-3, 10e-6, 10, 10e-6, 500)
print(v.max(), v.argmax() * 10e-6)      # 13.5097 at 1.05 ms
```

With $h = 10\,\mathrm{\mu s}$ it finds a maximum of $13.5097\,\mathrm V$ at $1.05\,\mathrm{ms}$. The exact values are $13.5092\,\mathrm V$ at $1.047\,\mathrm{ms}$. The time can only be as precise as the grid. With $h = 100\,\mathrm{\mu s}$ the maximum is $13.534\,\mathrm V$, still within $0.2\%$, although there are only about twenty points per period.

What separates this from a real simulator? It would read a netlist and place the stamps automatically, choose the step size itself, iterate for non-linear devices and contain transistor models with hundreds of parameters. The core would remain recognisable.

## Choosing the step

::: proposition The step follows the fastest change you want to see {#prop-step}
Let $\tau_{\min}$ be the smallest time constant of the circuit and $T_{\min}$ the shortest period of an oscillation that matters.

- With an *explicit* method, stability demands $h < 2\tau_{\min}$ for a circuit with real time constants, even when the fastest mode has long since decayed.
- With an *implicit* method, only accuracy limits $h$. Steps of $\tau/50$, or $50$ points per period, keep the error of the trapezoidal rule well below $1\%$ for the process concerned.
:::

::: example Choosing a step size {#ex-step}
A circuit has a time constant of $10\,\mathrm{\mu s}$, and we want to observe it for $100\,\mathrm{\mu s}$. Which step does the rule suggest, and how many steps are needed? What if a stray capacitance adds a time constant of $10\,\mathrm{ns}$?
::: solution
$h = 10\,\mathrm{\mu s}/50 = 0.2\,\mathrm{\mu s}$, which makes $500$ steps.

With the stray capacitance an explicit method needs $h < 20\,\mathrm{ns}$, at least $5000$ steps, although the effect of the $10\,\mathrm{ns}$ mode is invisible after the first $50\,\mathrm{ns}$. An implicit method can keep $0.2\,\mathrm{\mu s}$, unless we are interested in those first nanoseconds.
:::
:::

::: warning Stiff circuits {#warn-stiff}
A circuit whose time constants differ by many orders of magnitude is called **stiff**. Electronic circuits are nearly always stiff: picofarads of stray capacitance are found next to a power supply capacitor of a millifarad. Explicit methods are then hopeless, and this is the reason why all general circuit simulators use implicit ones.

The trapezoidal rule has a weakness of its own here. For $h \gg \tau$ its factor in [[#eq-factors]] is close to $-1$, and a disturbance changes sign in each step and hardly decays. On the screen you see a voltage that zigzags between successive points, **trapezoidal ringing**, which is not present in the real circuit. The test is simple: real ringing keeps its period when you halve the step, and numerical ringing does not. The remedy is a smaller step or a method with more damping, such as backward Euler or the *Gear* methods that most programs offer.
:::

Real programs choose the step automatically. They estimate the error of each step, for example from the difference between the result and a prediction, reject the step if the error is too large, and increase it when nothing much is happening. You control this process by the tolerance and by a *maximum step*, which you should set yourself if a signal contains short events.

::: quiz
A simulated voltage in a circuit with a switch shows an oscillation whose period is exactly two time steps. What should you do first?
- [x] Reduce the maximum time step and see whether the oscillation changes
- [ ] Add a snubber to the circuit
- [ ] Report the resonant frequency in the design document
- [ ] Switch to forward Euler, which is simpler
::: solution
A period of two steps is the signature of trapezoidal ringing. If the period follows the step size, the oscillation comes from the method and not from the circuit. A snubber would treat a problem that does not exist. Forward Euler would make things worse, since in a stiff circuit it is unstable. If the oscillation keeps its period with a much smaller step, it is real, and the snubber should be considered.
:::
:::

## Tolerances: sensitivity and Monte Carlo

A simulator can do cheaply what is expensive in the laboratory: build the circuit ten thousand times with slightly different parts.

::: definition Sensitivity and Monte Carlo analysis {#def-mc}
The **sensitivity** of an output $y$ to a parameter $p$ is the ratio of their relative changes for small changes, $S = \dfrac py\,\dfrac{\partial y}{\partial p}$. In a **Monte Carlo analysis** the circuit is simulated many times with parameter values drawn at random from their tolerance distributions, and the distribution of the output is examined. A **worst-case analysis** looks for the combination of extreme parameter values that gives the largest deviation.
:::

::: example Tolerances of a divider {#ex-mc}
A divider of two $1\,\mathrm{k\Omega}$ resistors is connected to $10\,\mathrm V$. (a) Only $R_2$ has a tolerance of $\pm5\%$. In what range is the output? (b) Find the sensitivities to $R_1$ and $R_2$. (c) Both resistors are distributed uniformly within $\pm5\%$, independently of each other. What does a Monte Carlo analysis show?
::: solution
(a) $10\times0.95/1.95 = 4.872\,\mathrm V$ to $10\times1.05/2.05 = 5.122\,\mathrm V$, about $\pm2.5\%$.

(b) With $y = VR_2/(R_1 + R_2)$, differentiation gives $S_{R_2} = \dfrac{R_1}{R_1 + R_2} = 0.5$ and $S_{R_1} = -0.5$. A change of $5\%$ in one resistor changes the output by $2.5\%$, which explains (a). If both resistors rise together, the effects cancel. This is why resistors that are made together on one chip make excellent dividers although each of them is imprecise.

(c) The worst case is $4.75$ to $5.25\,\mathrm V$, when the errors are opposite. In a run with a million samples the mean is $5.00\,\mathrm V$ and the standard deviation $0.102\,\mathrm V$. $96\%$ of the circuits are within $\pm0.2\,\mathrm V$ and $84\%$ within $\pm0.15\,\mathrm V$. Only very few come close to the worst case, since both resistors would have to be at opposite limits.

The standard deviation can be checked by hand. A uniform distribution of half-width $5\%$ has the standard deviation $5\%/\sqrt3 = 2.89\%$. Each resistor contributes $0.5\times2.89\%$ of $5\,\mathrm V$, or $0.0722\,\mathrm V$, and independent contributions add as squares: $0.0722\times\sqrt2 = 0.102\,\mathrm V$.
:::
:::

Is the worst case or the statistics the right measure? If a failure endangers lives, design for the worst case. If it costs one rejected part in a thousand, the statistics may be more economical, but only if you know the true distribution of the parts, which is seldom uniform.

## How to trust a simulation

::: algorithm A checking routine {#alg-check}
1. **Estimate first.** Before you start the program, write down what you expect, to within $20\%$.
2. **Check the operating point.** Are the supply voltages right? Is each diode and transistor in the state you expected?
3. **Check one law.** Does KCL hold at one node, or the power balance for the circuit?
4. **Check the limits.** Compare with a case you can solve: a capacitor removed, a resistor very large, the final steady state.
5. **Halve the maximum step.** If the result changes visibly, it was not yet accurate.
6. **Ask what is missing.** Lead inductance, the resistance of the coil, the temperature, the saturation of a core. A simulation contains only what you have put into it.
:::

The sixth point is the most important. Steps one to five test whether the program has solved the equations correctly. Only a measurement can show whether they were the right equations.

::: application Simulation in the design of chips {#app-chips}
The mask set for a modern chip costs millions, and a mistake is discovered only months later. So every cell of a digital library, such as a NAND gate, is simulated with a SPICE-type program at different temperatures, supply voltages and extreme process parameters, thousands of runs in total. The results are condensed into tables of delay and power, which faster programs use to check the whole chip with its billions of transistors. For memory cells, of which there are hundreds of millions on one chip, even a failure in one of a million is too much, and special Monte Carlo methods concentrate on the rare cases. See [[digital-ic]].
:::

::: quiz
Which statement about the trapezoidal companion model of a capacitor is correct?
- [ ] The capacitor is replaced by an open circuit in each time step
- [x] The capacitor is replaced by a conductance $2C/h$ and a current source that depends on the previous step
- [ ] The conductance becomes smaller when the time step is reduced
- [ ] The model is exact for every time step
::: solution
See [[#eq-ccompanion]]. The conductance $2C/h$ becomes *larger* for a smaller $h$: in a very short time the capacitor voltage can hardly change, and the model behaves more and more like a voltage source, which expresses the continuity of the voltage. The open circuit is the model for DC, $h \to \infty$. Exact the model is only if the current changes linearly during the step.
:::
:::

## Where this leads

You have now completed the first circuits course: from charge and Kirchhoff's laws to the program that applies them for you. [[circuits-2/sinusoids-phasors]] begins the second, on sinusoidal signals, where the `.ac` analysis has its place. You will need the simulator most in the courses on electronics, beginning with [[electronics-1]], where hand calculation gives the design and the simulator tests it. The numerical methods themselves, with careful treatment of errors and stability, are the subject of the [numerical analysis course of Maths Atlas](/a/maths/course.php?c=numerical-analysis).

::: history
In the 1960s programs such as IBM's ECAP could already analyse circuits. SPICE, "Simulation Program with Integrated Circuit Emphasis", grew out of student work at the University of California, Berkeley, around 1970. Laurence Nagel wrote it under the direction of Donald Pederson, who presented it in 1973. Pederson insisted that it be given away freely, and graduates took it along to their companies, which made it the standard of the whole industry. SPICE2 followed in 1975, the year in which Chung-Wen Ho, Albert Ruehli and Pierce Brennan published modified nodal analysis, and it adopted the new method. Implicit methods for stiff equations were developed by C. William Gear and others around 1970. The Monte Carlo method was named in the 1940s in Los Alamos by Stanislaw Ulam, John von Neumann and Nicholas Metropolis.
:::

::: summary
- A simulator solves Kirchhoff's laws with models of the elements. It solves the circuit in the netlist, whether or not it is the one you meant.
- Modified nodal analysis: unknowns are the node voltages and the currents of voltage sources. Each element adds its stamp to the matrix.
- Non-linear elements are replaced by their tangent, a conductance with a current source, and the linear circuit is solved repeatedly (Newton's method).
- In a transient analysis each capacitor and inductor is replaced in every time step by a resistor with a source. A transient is a sequence of DC analyses.
- Forward Euler is unstable for $h > 2\tau_{\min}$. Backward Euler and the trapezoidal rule are always stable, and the trapezoidal rule is more accurate, with an error proportional to $h^2$.
- Circuits are usually stiff, so implicit methods are used. A zigzag with a period of two steps is a numerical artefact.
- Sensitivities tell which tolerance matters, the worst case gives the limits, and Monte Carlo gives the distribution.
- Estimate first, check the operating point, halve the step, and ask what the model leaves out.
:::

## Exercises

::: exercise A one-node circuit {level=1 check="5"}
A netlist contains `I1 0 1 1m` and `R1 1 0 5k`. What is the voltage of node 1, in volts? Write the MNA system.
::: solution
The source drives $1\,\mathrm{mA}$ into node 1. The system has one equation, $0.2\,v_1 = 1$ (in $\mathrm{mS}$ and $\mathrm{mA}$), so $v_1 = 5\,\mathrm V$.
:::
:::

::: exercise Stamping a divider {level=1 check="20/3"}
Write the MNA system for a $10\,\mathrm V$ source at node 1, $10\,\mathrm{k\Omega}$ from node 1 to node 2 and $20\,\mathrm{k\Omega}$ from node 2 to ground. Find $v_2$, in volts, and the source current.
::: solution
With $0.1$ and $0.05\,\mathrm{mS}$:

$$
\begin{bmatrix} 0.1 & -0.1 & 1\\ -0.1 & 0.15 & 0\\ 1 & 0 & 0\end{bmatrix}\begin{bmatrix} v_1\\ v_2\\ i_V\end{bmatrix} = \begin{bmatrix} 0\\ 0\\ 10\end{bmatrix}.
$$

The last row gives $v_1 = 10$, the second $v_2 = 1/0.15 = 6.67\,\mathrm V$, and the first $i_V = -0.1(10 - 6.67) = -0.333\,\mathrm{mA}$.
:::
:::

::: exercise One step of forward Euler {level=1 check="1"}
Solve $\dot x = 10 - x$ with $x(0) = 0$ by one step of forward Euler with $h = 0.1$. Compare with the exact value.
::: solution
$x_1 = 0 + 0.1\times(10 - 0) = 1$. The exact value is $10(1 - e^{-0.1}) = 0.952$. The method uses the initial slope for the whole step, although the slope decreases, so the result is too large by $5\%$.
:::
:::

::: exercise One trapezoidal step {level=2 check="1/1.05"}
Do the same with the trapezoidal rule.
::: solution
$x_1 = 0 + 0.05\left[(10 - 0) + (10 - x_1)\right]$, so $1.05\,x_1 = 1$ and $x_1 = 0.95238$. The exact value is $0.95163$, so the error is $0.08\%$ instead of $5\%$.
:::
:::

::: exercise A step for a millisecond process {level=2 check="1e-5"}
The fastest process of interest in a circuit has the time constant $1\,\mathrm{ms}$. Which step, in seconds, corresponds to one hundredth of it? Estimate the relative error of the trapezoidal rule after one time constant.
::: hint
From the proof of [[#prop-int]], the error per step is about $z^3/12$, relative to the current value of the decaying solution.
:::
::: solution
$h = 10\,\mathrm{\mu s} = 10^{-5}\,\mathrm s$ and $z = 0.01$. One time constant takes $100$ steps, each with the relative error $z^3/12 = 8.3\times10^{-8}$, together about $8\times10^{-6}$, less than a thousandth of a percent.
:::
:::

::: exercise Worst case of a divider {level=2 check="5.25"}
Both resistors of a $10\,\mathrm V$ divider of two equal resistors have a tolerance of $\pm5\%$. What is the largest possible output voltage, in volts? What is it if both deviate in the *same* direction?
::: solution
The output is largest with $R_2$ high and $R_1$ low: $10\times1.05/(1.05 + 0.95) = 5.25\,\mathrm V$. If both are $5\%$ high or both $5\%$ low, the ratio and hence the output of $5\,\mathrm V$ do not change.
:::
:::

::: exercise Finding errors in a netlist {level=2}
A student wants to simulate a $9\,\mathrm V$ battery charging a $100\,\mathrm{nF}$ capacitor through $1\,\mathrm{M\Omega}$ and types:

```text
V1  in  0   9
R1  in  out 1M
C1  out 0   100n
.tran 1u 10u
```

The output is at $9\,\mathrm V$ almost immediately. Find two errors.
::: solution
`1M` means $1\,\mathrm{m\Omega}$, so the time constant is $10^{-3}\times10^{-7} = 10^{-10}\,\mathrm s$, and the capacitor charges at once. It should be `1MEG`.

With the right value, $\tau = 10^6\times10^{-7} = 0.1\,\mathrm s$, and a simulation that ends at $10\,\mathrm{\mu s}$ would show nothing but zero. One should simulate for about $0.5\,\mathrm s$. (There is a third trap: many programs begin with the DC operating point, in which the capacitor is already charged to $9\,\mathrm V$. To see the charging, one must specify the initial condition or use a source that steps from $0$ to $9\,\mathrm V$.)
:::
:::

::: exercise When forward Euler explodes {level=2}
Forward Euler is applied to a discharging capacitor with $\tau = 1\,\mathrm{ms}$ and $v(0) = 1\,\mathrm V$. Write down the first four values for $h = 0.5$, $1.5$ and $2.5\,\mathrm{ms}$, and describe the behaviour in each case.
::: solution
The factor is $1 - h/\tau$.

- $h = 0.5\,\mathrm{ms}$: factor $0.5$, giving $0.5$, $0.25$, $0.125$, $0.0625$. A decay, too fast compared with $e^{-0.5} = 0.607$.
- $h = 1.5\,\mathrm{ms}$: factor $-0.5$, giving $-0.5$, $0.25$, $-0.125$, $0.0625$. It decays, but with a change of sign that the real circuit does not have.
- $h = 2.5\,\mathrm{ms}$: factor $-1.5$, giving $-1.5$, $2.25$, $-3.375$, $5.06$. It grows without limit, although the circuit contains no source at all.
:::
:::

::: exercise A non-linear operating point {level=3}
A one-port with $V_{\text{th}} = 5\,\mathrm V$ and $R_{\text{th}} = 1\,\mathrm{k\Omega}$ feeds a diode with $I_S = 10^{-14}\,\mathrm A$ and $V_T = 25.85\,\mathrm{mV}$. (a) Construct the companion model at $v_0 = 0.75\,\mathrm V$ and perform the first Newton step with it. (b) A simple alternative is the iteration $v \to V_T\ln\left(1 + \dfrac{5 - v}{R_{\text{th}}I_S}\right)$. Start at $0.75\,\mathrm V$ and do two steps. Why does it converge so well here?
::: solution
(a) The diode current at $0.75\,\mathrm V$ is $39.85\,\mathrm{mA}$ and $g_0 = 1542\,\mathrm{mS}$. The current source is $i_0 - g_0v_0 = 39.85 - 1156.2 = -1116.3\,\mathrm{mA}$. KCL in $\mathrm{mA}$: $(v - 5)/1 + 1541.6v - 1116.3 = 0$, so $v = 1121.3/1542.6 = 0.7269\,\mathrm V$, as in [[#ex-diode]].

(b) $v_1 = 0.02585\ln(1 + 4.25\times10^{11}) = 0.6921\,\mathrm V$ and $v_2 = 0.02585\ln(1 + 4.308\times10^{11}) = 0.6925\,\mathrm V$. The logarithm reacts very weakly to an error in $v$: an error $\delta$ becomes $V_T\delta/(5 - v) \approx 0.006\,\delta$ in the next step. Solving the diode equation for the *voltage* turns a steep function into a flat one.
:::
:::

::: exercise The stamp of an op-amp {level=3}
An ideal op-amp has the inputs $p$ (non-inverting) and $m$ (inverting) and the output $o$. Its output current $i_o$, counted from node $o$ into the output, is an additional unknown. (a) Find its stamp. (b) Build the MNA system for the inverting amplifier with $R_1$ from node 1 (the source $V$) to node 2 (the inverting input) and $R_f$ from node 2 to node 3 (the output). To save space, treat $v_1 = V$ as known. (c) Solve it. What would the matrix look like without the op-amp equation?
::: hint
What does the virtual short say as an equation? At which node does $i_o$ appear in KCL?
:::
::: solution
(a) The additional equation is $v_p - v_m = 0$: $+1$ at $(k,p)$, $-1$ at $(k,m)$, and $0$ on the right side. The current $i_o$ appears only in KCL at the output: $+1$ at $(o,k)$. No entries are made at $p$ and $m$, since no current flows into the inputs.

(b) With $G_1 = 1/R_1$ and $G_f = 1/R_f$ and the non-inverting input at ground,

$$
\begin{bmatrix} G_1 + G_f & -G_f & 0\\ -G_f & G_f & 1\\ -1 & 0 & 0\end{bmatrix}\begin{bmatrix} v_2\\ v_3\\ i_o\end{bmatrix} = \begin{bmatrix} G_1V\\ 0\\ 0\end{bmatrix}.
$$

(c) The last row gives $v_2 = 0$, the first $v_3 = -(G_1/G_f)V = -(R_f/R_1)V$, and the second $i_o = -G_fv_3 = (R_f/R_1)V/R_f = V/R_1$, the current that the op-amp output takes in. Without the last row there would be two equations for three unknowns. The op-amp brings an unknown, its output current, *and* a condition on two voltages elsewhere in the circuit. A symmetric matrix is not to be expected.
:::
:::

::: exercise Energy in the numerical LC circuit {level=3}
A lossless $LC$ circuit, $\dot v = i/C$ and $\dot i = -v/L$, is integrated with a step $h$. Let $w = \tfrac12Cv^2 + \tfrac12Li^2$ and $\omega_0 = 1/\sqrt{LC}$. Show that in each step (a) forward Euler multiplies $w$ by $1 + (\omega_0h)^2$, (b) backward Euler divides it by the same factor, and (c) the trapezoidal rule leaves it unchanged. What follows for the simulation of oscillators?
::: hint
For (a), insert the new values in $w$. For (c), multiply the equation for $v$ by $C(v_{n+1} + v_n)$ and the one for $i$ by $L(i_{n+1} + i_n)$.
:::
::: solution
(a) $v_{n+1} = v_n + \dfrac{h}{C}i_n$ and $i_{n+1} = i_n - \dfrac hLv_n$. Then

$$
w_{n+1} = \tfrac12C\left(v_n + \tfrac hCi_n\right)^2 + \tfrac12L\left(i_n - \tfrac hLv_n\right)^2 = w_n + \underbrace{hv_ni_n - hi_nv_n}_{0} + \tfrac{h^2}{2C}i_n^2 + \tfrac{h^2}{2L}v_n^2 = w_n\left(1 + \tfrac{h^2}{LC}\right).
$$

(b) Backward Euler is forward Euler with the direction of time reversed, $v_n = v_{n+1} - \frac hCi_{n+1}$ and $i_n = i_{n+1} + \frac hLv_{n+1}$. The same calculation gives $w_n = w_{n+1}(1 + \omega_0^2h^2)$.

(c) The trapezoidal rule is $C(v_{n+1} - v_n) = \frac h2(i_n + i_{n+1})$ and $L(i_{n+1} - i_n) = -\frac h2(v_n + v_{n+1})$. Multiply the first by $v_{n+1} + v_n$ and the second by $i_{n+1} + i_n$, and add. The right sides cancel, and the left side is $2(w_{n+1} - w_n)$. So $w_{n+1} = w_n$.

Forward Euler makes every oscillator grow, and backward Euler damps it: with $50$ points per period, $\omega_0h = 0.126$, and $1.6\%$ of the energy is lost per step, more than half per period. A simulated oscillator may refuse to start for this reason alone. The trapezoidal rule preserves the amplitude exactly and has only a small error in frequency, which is the main reason why it is the default method for circuits.
:::
:::
