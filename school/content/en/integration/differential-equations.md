A cup of tea left on the table cools quickly at first and then more and more slowly, creeping towards the temperature of the room. A colony of bacteria in a dish grows faster the bigger it gets. A radioactive sample loses half of its atoms in a fixed time, whatever the amount you start with. In each case we know a rule for **how fast** something changes, and the rule depends on how much of it there is right now. What we want is a formula for the quantity itself at any time.

An equation that connects a function with its derivative is called a **differential equation**. Differential equations are the language in which science states its laws of change: Newton's laws of motion, the laws of electric circuits, the spread of diseases and the flow of heat are all differential equations. This lesson solves the simplest and most useful kind, using the integration of the previous chapters, and applies it to growth, decay and cooling. You will see that a model of a real situation, a differential equation and its solution together make a powerful way of thinking.

## What is a differential equation?

::: definition Differential equation {#def-de}
A **differential equation** is an equation involving an unknown function and one or more of its derivatives. Its **order** is the order of the highest derivative it contains. A **solution** is a function that makes the equation true for every value of the variable in some interval.
:::

For example, $\dfrac{dy}{dx} = 3x^2$, $\dfrac{dy}{dx} = 2y$ and $\dfrac{dT}{dt} = -0.1(T - 20)$ are first-order differential equations, while $\dfrac{d^2y}{dx^2} = -y$ is second order. In this lesson every equation is first order.

The simplest case, $\dfrac{dy}{dx} = f(x)$, is already familiar: it is solved by integrating, as in [[integration/antiderivatives]]. Its solutions $y = \displaystyle\int f(x)\,dx$ form a family with one arbitrary constant. The same is true of every first-order equation in this lesson.

::: definition General and particular solutions {#def-solutions}
The **general solution** of a first-order differential equation is a formula, containing one arbitrary constant, that gives all its solutions. A **particular solution** is the one solution picked out by an extra condition, such as the value of $y$ at a given $x$ — an **initial condition** when the variable is time.
:::

Checking that a function is a solution needs only differentiation: substitute it into both sides and see whether they agree.

::: example Checking a solution {#ex-check}
Show that $y = Ae^{2x}$ is a solution of $\dfrac{dy}{dx} = 2y$ for every constant $A$, and find the particular solution with $y = 5$ when $x = 0$.
::: solution
If $y = Ae^{2x}$ then $\dfrac{dy}{dx} = 2Ae^{2x}$. The right-hand side of the equation is $2y = 2Ae^{2x}$. The two sides agree for every $x$, so $y = Ae^{2x}$ is a solution whatever the value of $A$.

The condition $y = 5$ at $x = 0$ gives $5 = Ae^0 = A$. The particular solution is $y = 5e^{2x}$.
:::
:::

::: intuition A field of directions
A first-order equation $\dfrac{dy}{dx} = F(x, y)$ tells you the gradient of the solution curve through every point of the plane. Imagine a small arrow drawn at each point, pointing in that direction. A solution curve is a path that follows the arrows everywhere, like a leaf floating on a stream. Through each starting point there is one such path, which is why one condition picks out one particular solution, and the general solution is the whole family of paths. The figure below shows several members of one family; they never cross, because at a crossing point the curves would need two different gradients at once.
:::

## Separating the variables

Many equations have the form "a function of $x$ times a function of $y$", such as $\dfrac{dy}{dx} = xy$ or $\dfrac{dy}{dx} = \dfrac{2x}{y}$. They can be solved by collecting everything involving $y$ on one side and everything involving $x$ on the other, then integrating both sides.

::: theorem Separation of variables {#thm-separate}
If $\dfrac{dy}{dx} = f(x)\,g(y)$ and $g(y) \ne 0$, then the solutions satisfy

$$
\int \frac{1}{g(y)}\,dy = \int f(x)\,dx.
$$ {#eq-separate}
:::

::: proof
Divide by $g(y)$: $\dfrac{1}{g(y)}\dfrac{dy}{dx} = f(x)$. Let $H$ be an antiderivative of $\dfrac1g$. By the chain rule, $\dfrac{d}{dx}H(y) = H'(y)\dfrac{dy}{dx} = \dfrac{1}{g(y)}\dfrac{dy}{dx}$. So the equation says that $\dfrac{d}{dx}H(y) = f(x)$, and integrating with respect to $x$ gives $H(y) = \displaystyle\int f(x)\,dx$, which is [[#eq-separate]]. The single constant of integration can be put on the side with $x$.
:::

In practice we write it as if $dy$ and $dx$ were numbers that can be moved across: from $\dfrac{dy}{dx} = f(x)g(y)$ write $\dfrac{1}{g(y)}\,dy = f(x)\,dx$, then put an integral sign in front of each side. The proof shows that this shorthand, another gift of Leibniz's notation, always gives the right answer. The steps are:

1. Separate: all the $y$ terms (with $dy$) on one side, all the $x$ terms (with $dx$) on the other.
2. Integrate both sides; add a single constant $c$ on one side.
3. Use the initial condition to find $c$, if one is given.
4. Rearrange to give $y$ in terms of $x$, if possible.

::: example A Gaussian curve {#ex-xy}
Solve $\dfrac{dy}{dx} = xy$, given that $y = 2$ when $x = 0$.
::: solution
**Separate.** $\dfrac1y\,dy = x\,dx$.

**Integrate.** $\displaystyle\int\frac1y\,dy = \int x\,dx$ gives $\ln\lvert y\rvert = \dfrac{x^2}{2} + c$.

**Rearrange.** Take exponentials: $\lvert y\rvert = e^{x^2/2 + c} = e^c e^{x^2/2}$. Write $A = \pm e^c$ to absorb the sign, so the general solution is $y = Ae^{x^2/2}$.

**Condition.** $y = 2$ at $x = 0$ gives $A = 2$. So $y = 2e^{x^2/2}$.

Check: $\dfrac{dy}{dx} = 2e^{x^2/2} \cdot x = xy$.
:::
:::

::: widget plot
f: 2e^(x^2/2); e^(x^2/2); 0.5e^(x^2/2); -e^(x^2/2); 0
x: -2.5, 2.5
y: -6, 10
labels: A = 2; A = 1; A = \tfrac12; A = -1; A = 0
tangent: 1
caption: Members of the family $y = Ae^{x^2/2}$, the general solution of $\dfrac{dy}{dx} = xy$. Drag the tangent along the curve with $A = 2$: at every point its gradient equals $x$ times the height $y$. Different initial conditions pick out different curves, and no two curves cross. The line $y = 0$ is also a solution ($A = 0$).
:::

::: warning Where the constant goes, and what happens to it
Add the constant when you integrate, not afterwards. A common error in [[#ex-xy]] is to write $\ln y = \dfrac{x^2}{2}$, take exponentials to get $y = e^{x^2/2}$, and *then* add $c$, giving $y = e^{x^2/2} + c$. That function is not a solution: its derivative is $xe^{x^2/2}$, which is not $x\bigl(e^{x^2/2} + c\bigr)$. The constant must be added at the moment of integrating; after taking exponentials it becomes a *multiplying* constant $A$, not an added one.
:::

::: example An implicit solution {#ex-implicit}
Find the particular solution of $\dfrac{dy}{dx} = \dfrac{2x}{y}$ with $y = 3$ when $x = 1$, and find $y$ when $x = 3$.
::: solution
Separate: $y\,dy = 2x\,dx$. Integrate: $\dfrac{y^2}{2} = x^2 + c$. At $(1, 3)$: $\tfrac92 = 1 + c$, so $c = \tfrac72$. Multiply by $2$:

$$
y^2 = 2x^2 + 7.
$$

This is the solution in **implicit** form. Since $y = 3 > 0$ at the start, and $y$ cannot pass through $0$ while $y^2 = 2x^2 + 7 \ge 7$, the solution keeps the positive sign: $y = \sqrt{2x^2 + 7}$. At $x = 3$, $y = \sqrt{18 + 7} = 5$.
:::
:::

::: quiz
Which is the general solution of $\dfrac{dy}{dx} = \dfrac{y}{x}$ for $x > 0$?
- [ ] $y = x + c$
- [x] $y = Ax$
- [ ] $y = \ln x + c$
- [ ] $y = e^{x} + c$
::: solution
Separate: $\dfrac1y\,dy = \dfrac1x\,dx$, so $\ln\lvert y\rvert = \ln x + c$. Taking exponentials, $\lvert y\rvert = e^c x$, so $y = Ax$ with $A = \pm e^c$ (and $A = 0$ also works). Check: if $y = Ax$, then $\dfrac{dy}{dx} = A = \dfrac yx$. The solutions are straight lines through the origin.
:::
:::

## Exponential growth and decay

The simplest model of change says: **the rate of change is proportional to the amount present**. If there is twice as much, it changes twice as fast. In symbols, $\dfrac{dN}{dt} = kN$ for a constant $k$: $k > 0$ for growth, $k < 0$ for decay. "Proportional to" always becomes "equals a constant times".

::: theorem Exponential growth and decay {#thm-growth}
The solution of $\dfrac{dN}{dt} = kN$ with $N = N_0$ at $t = 0$ is

$$
N = N_0e^{kt}.
$$ {#eq-growth}
:::

::: proof
Separate: $\dfrac1N\,dN = k\,dt$. Integrate: $\ln\lvert N\rvert = kt + c$. Take exponentials: $N = Ae^{kt}$, with $A = \pm e^c$. At $t = 0$: $N_0 = Ae^0 = A$. So $N = N_0e^{kt}$. (If $N_0 = 0$, the solution is $N = 0$ for all $t$, which also fits the formula. In an exercise you can show that there are no other solutions.)
:::

So exponential functions, met in [[exponentials-and-logarithms/exponential-growth]] as repeated multiplication, appear here for a deeper reason: they are exactly the functions whose rate of change is proportional to their size. This is why they describe so many natural processes.

::: example Bacteria in a dish {#ex-bacteria}
A culture of bacteria grows at a rate proportional to the number present. At first there are $500$ bacteria; three hours later there are $4000$. Find a formula for the number $N$ after $t$ hours, and find when the number first exceeds one million.
::: solution
By [[#thm-growth]], $N = 500e^{kt}$. At $t = 3$: $4000 = 500e^{3k}$, so $e^{3k} = 8$ and $k = \tfrac13\ln 8 = \ln 2 \approx 0.693$. So

$$
N = 500e^{t\ln 2} = 500 \times 2^t.
$$

The population doubles every hour. It exceeds $1\,000\,000$ when $2^t > 2000$, that is $t > \dfrac{\ln 2000}{\ln 2} \approx 10.97$ hours — just under eleven hours. (In reality the food would run out before then; the model only works while nothing limits the growth.)
:::
:::

::: example Radioactive decay {#ex-decay}
A radioactive isotope of iodine used in medicine decays at a rate proportional to the mass present, and has a half-life of $8$ days: half of any sample decays in $8$ days. A hospital receives a $100$ mg sample. How long is it until only $10$ mg remain?
::: solution
$\dfrac{dm}{dt} = -km$ with $k > 0$, so $m = 100e^{-kt}$. After $8$ days $m = 50$: $e^{-8k} = \tfrac12$, so $k = \dfrac{\ln 2}{8} \approx 0.0866$ per day.

Set $m = 10$: $e^{-kt} = \tfrac1{10}$, so $kt = \ln 10$ and

$$
t = \frac{\ln 10}{k} = \frac{8\ln 10}{\ln 2} \approx 26.6 \text{ days}.
$$

As a check, $10$ mg is a little less than $\tfrac18$ of $100$ mg, which would take three half-lives, $24$ days; so a little more than $24$ days is right.
:::
:::

::: application Half-lives and doubling times
For decay, the time to halve, $T_{1/2} = \dfrac{\ln 2}{k}$, does not depend on the amount: $100$ mg halves to $50$ mg in the same time as $2$ mg halves to $1$ mg. This is why every radioactive isotope has a definite half-life, from fractions of a second to billions of years, and why radiocarbon dating works: carbon-14 has a half-life of about $5700$ years, so measuring the fraction that remains in old wood or bone tells how long ago it stopped taking in fresh carbon. In the same way, anything growing exponentially has a fixed doubling time $\dfrac{\ln 2}{k}$; savings growing at about $7\%$ a year double in about ten years.
:::

## Newton's law of cooling

A hot object does not cool towards $0$ °C, but towards the temperature of its surroundings, so a pure exponential model cannot be right. Newton's law of cooling says: **the rate at which the temperature falls is proportional to the difference between the object's temperature and the temperature of its surroundings**.

::: theorem Newton's law of cooling {#thm-cooling}
If $\dfrac{dT}{dt} = -k(T - T_s)$, where $T_s$ is the constant temperature of the surroundings and $k > 0$, and $T = T_0$ at $t = 0$, then

$$
T = T_s + (T_0 - T_s)e^{-kt}.
$$ {#eq-cooling}
:::

::: proof
Let $D = T - T_s$, the temperature difference. Since $T_s$ is constant, $\dfrac{dD}{dt} = \dfrac{dT}{dt} = -kD$. By [[#thm-growth]] with $N = D$ and growth constant $-k$, $D = D_0e^{-kt}$, where $D_0 = T_0 - T_s$. So $T = T_s + (T_0 - T_s)e^{-kt}$. (Separating the variables in the original equation gives the same result: $\displaystyle\int\frac{dT}{T - T_s} = -\int k\,dt$, so $\ln\lvert T - T_s\rvert = -kt + c$.)
:::

The difference from the room temperature decays exponentially: the object gets closer and closer to $T_s$ but, in the model, never reaches it. If the object starts colder than its surroundings, the same formula describes it warming up.

::: example A cup of tea {#ex-tea}
A cup of tea at $90$ °C is placed in a room at $20$ °C. After $5$ minutes its temperature is $60$ °C. Assuming Newton's law of cooling, find the temperature after $10$ minutes and the time when the tea reaches $40$ °C.
::: solution
By [[#thm-cooling]], $T = 20 + 70e^{-kt}$. At $t = 5$: $60 = 20 + 70e^{-5k}$, so $e^{-5k} = \dfrac{40}{70} = \dfrac47$ and $k = \tfrac15\ln\tfrac74 \approx 0.112$ per minute.

After $10$ minutes, $e^{-10k} = \left(e^{-5k}\right)^2 = \dfrac{16}{49}$, so $T = 20 + 70 \times \dfrac{16}{49} = 20 + \dfrac{160}{7} \approx 42.9$ °C.

For $T = 40$: $70e^{-kt} = 20$, so $e^{-kt} = \dfrac27$ and

$$
t = \frac{\ln(7/2)}{k} = \frac{5\ln 3.5}{\ln 1.75} \approx 11.2 \text{ minutes}.
$$

The first $30$ degrees of cooling took $5$ minutes; the next $20$ take a further $6.2$ minutes, because the closer the tea is to room temperature, the more slowly it cools.
:::
:::

::: widget plot
f: 20 + (T0 - 20)e^(-k x); 20
sliders: T0=90:0:100:1; k=0.11:0.02:0.5:0.01
x: 0, 40
y: 0, 100
labels: T = 20 + (T_0 - 20)e^{-kt}; T_s = 20
caption: Newton's law of cooling with room temperature $20$ °C (the horizontal axis is time in minutes). With $T_0 = 90$ and $k = 0.11$ this is the tea of [[#ex-tea]]. Increase $k$ for a thin cup that loses heat quickly. Set $T_0$ below $20$: the same law describes a cold drink warming up.
:::

::: warning Read "proportional to" carefully
Modelling questions are mostly won or lost at the first line. "The rate of decrease of $T$ is proportional to $T - 20$" means $\dfrac{dT}{dt} = -k(T - 20)$ with $k > 0$: the minus sign shows a *decrease*, and the derivative is with respect to time. "Inversely proportional to $x$" means a constant divided by $x$; "proportional to the square root of $h$" means $k\sqrt h$. State clearly what each letter stands for and whether $k$ is positive, and check that your equation gives the right sign of change in the situation described.
:::

::: example Forming and solving a model {#ex-tank}
Water leaks from a tank through a hole in the bottom. The depth of water $h$ cm decreases at a rate proportional to $\sqrt h$. Initially the depth is $100$ cm, and after $10$ minutes it is $64$ cm. How long does the tank take to empty?
::: solution
**Model.** $\dfrac{dh}{dt} = -k\sqrt h$ with $k > 0$.

**Separate and integrate.** $h^{-1/2}\,dh = -k\,dt$, so $2\sqrt h = -kt + c$.

**Conditions.** At $t = 0$, $h = 100$: $c = 20$. At $t = 10$, $h = 64$: $16 = -10k + 20$, so $k = 0.4$. Therefore $2\sqrt h = 20 - 0.4t$, that is, $\sqrt h = 10 - 0.2t$.

**Empty.** $h = 0$ when $10 - 0.2t = 0$, that is, after $t = 50$ minutes. Unlike the exponential models, this one predicts that the tank empties completely in a finite time, which matches what happens in practice; the physical reason, that water flows out faster under greater depth, is a result called Torricelli's law.
:::
:::

::: quiz
A population $P$ of fish in a lake is harvested at a constant rate of $200$ fish per year, and otherwise grows at a rate proportional to $P$. Which equation models this?
- [ ] $\dfrac{dP}{dt} = kP + 200$
- [x] $\dfrac{dP}{dt} = kP - 200$
- [ ] $\dfrac{dP}{dt} = -200kP$
- [ ] $\dfrac{dP}{dt} = k(P - 200)t$
::: solution
The natural growth contributes $kP$ to the rate of change, and the harvesting removes $200$ fish per year, contributing $-200$. Rates add, so $\dfrac{dP}{dt} = kP - 200$. This equation can also be solved by separating the variables: $\displaystyle\int\frac{dP}{kP - 200} = \int dt$.
:::
:::

::: history
Newton stated his law of cooling in an anonymous paper published in 1701, in which he used it to estimate temperatures far too high for the thermometers of his day: he measured how long a red-hot iron took to cool. The method of separating the variables was developed in the 1690s by Leibniz and by the Bernoulli brothers, Jacob and Johann, in the first years of the calculus. In 1798 Thomas Malthus argued that a population left unchecked grows in a geometric ratio, the idea behind the exponential model; in 1838 Pierre-François Verhulst proposed the logistic equation, in which growth slows as the population approaches a limit.
:::

## Where this leads

Most differential equations cannot be solved by separating the variables. At university you will meet equations of higher order, such as $\dfrac{d^2x}{dt^2} = -\omega^2x$ for a vibrating spring, linear equations solved with an integrating factor, and systems of equations for predators and prey or for the spread of an infection. Many important equations have no formula for their solution at all and are solved numerically by computer, stepping along the direction field a little at a time. In mechanics, Newton's second law $F = ma$ is a differential equation, and [[mechanics/variable-acceleration]] solves the simplest cases by direct integration, as in [[integration/antiderivatives]].

::: summary
- A differential equation links a function and its derivatives; a first-order equation has a general solution with one constant, and an initial condition gives a particular solution.
- Check a solution by substituting it into the equation.
- Separation of variables: from $\dfrac{dy}{dx} = f(x)g(y)$, write $\displaystyle\int\frac{dy}{g(y)} = \int f(x)\,dx$, adding the constant when you integrate.
- After $\ln\lvert y\rvert = \ldots + c$, taking exponentials turns $c$ into a multiplying constant $A$.
- $\dfrac{dN}{dt} = kN$ gives $N = N_0e^{kt}$: growth for $k > 0$, decay for $k < 0$; half-life and doubling time are $\dfrac{\ln 2}{\lvert k\rvert}$.
- Newton's law of cooling $\dfrac{dT}{dt} = -k(T - T_s)$ gives $T = T_s + (T_0 - T_s)e^{-kt}$.
- In modelling, "proportional to" means "equals a constant times"; take care with signs.
:::

## Exercises

::: exercise Direct integration {level=1}
Find the general solution of $\dfrac{dy}{dx} = 6x^2 - 4$, and the particular solution with $y = 1$ when $x = 1$.
::: solution
$y = 2x^3 - 4x + c$. At $x = 1$: $1 = 2 - 4 + c$, so $c = 3$ and $y = 2x^3 - 4x + 3$.
:::
:::

::: exercise Exponential growth {level=1 check="2*e^3"}
Solve $\dfrac{dy}{dx} = 3y$ with $y = 2$ when $x = 0$, and give the exact value of $y$ when $x = 1$.
::: solution
By [[#thm-growth]], $y = 2e^{3x}$. At $x = 1$, $y = 2e^3 \approx 40.2$.
:::
:::

::: exercise Separating the variables {level=1 check="5"}
Solve $\dfrac{dy}{dx} = \dfrac{x}{y}$, given that $y = 4$ when $x = 0$ and $y > 0$. Find $y$ when $x = 3$.
::: solution
$y\,dy = x\,dx$, so $\dfrac{y^2}{2} = \dfrac{x^2}{2} + c$, that is $y^2 = x^2 + C$. At $(0, 4)$, $C = 16$. So $y = \sqrt{x^2 + 16}$, and at $x = 3$, $y = \sqrt{25} = 5$.
:::
:::

::: exercise A shifted exponential {level=2 check="e - 1"}
Solve $\dfrac{dy}{dx} = 2x(y + 1)$ with $y = 0$ when $x = 0$, and find $y$ when $x = 1$.
::: solution
$\dfrac{1}{y + 1}\,dy = 2x\,dx$, so $\ln\lvert y + 1\rvert = x^2 + c$. At $x = 0$, $y + 1 = 1$, so $c = 0$. Then $y + 1 = e^{x^2}$ and $y = e^{x^2} - 1$. At $x = 1$: $y = e - 1 \approx 1.72$.
:::
:::

::: exercise Doubling time {level=2 check="20*ln(2)"}
A town's population grows at a rate proportional to its size, with $\dfrac{dP}{dt} = 0.05P$, where $t$ is in years. Find the exact time it takes the population to double.
::: solution
$P = P_0e^{0.05t}$. Doubling: $e^{0.05t} = 2$, so $t = \dfrac{\ln 2}{0.05} = 20\ln 2 \approx 13.9$ years, whatever the starting population.
:::
:::

::: exercise A cooling cake {level=2 check="60"}
A cake comes out of the oven at $180$ °C into a kitchen at $20$ °C. Ten minutes later it is at $100$ °C. Assuming Newton's law of cooling, find its temperature after $20$ minutes.
::: solution
$T = 20 + 160e^{-kt}$. At $t = 10$: $100 = 20 + 160e^{-10k}$, so $e^{-10k} = \tfrac12$. After $20$ minutes, $e^{-20k} = \tfrac14$, so $T = 20 + 160 \times \tfrac14 = 60$ °C. The temperature *difference* halves every $10$ minutes: $160$, $80$, $40$.
:::
:::

::: exercise A draining tank {level=2 check="8"}
The depth $h$ m of water in a tank satisfies $\dfrac{dh}{dt} = -k\sqrt h$, where $t$ is in hours. The depth is $16$ m at $t = 0$ and $9$ m at $t = 2$. When is the tank empty?
::: solution
$h^{-1/2}\,dh = -k\,dt$ gives $2\sqrt h = -kt + c$. At $t = 0$: $c = 8$. At $t = 2$: $6 = -2k + 8$, so $k = 1$. So $\sqrt h = 4 - \tfrac t2$, which is $0$ when $t = 8$ hours.
:::
:::

::: exercise Logistic growth {level=3 check="ln(3)/2"}
A quantity $x$ satisfies $\dfrac{dx}{dt} = x(2 - x)$ with $x = 1$ when $t = 0$. Use partial fractions to solve the equation, show that $x = \dfrac{2}{1 + e^{-2t}}$, and find the exact time at which $x = 1.5$.
::: hint
$\dfrac{1}{x(2 - x)} = \dfrac12\left(\dfrac1x + \dfrac{1}{2 - x}\right)$, as in [[integration/standard-integrals]].
:::
::: solution
Separate: $\displaystyle\int \frac{dx}{x(2 - x)} = \int dt$. With the partial fractions in the hint, for $0 < x < 2$,

$$
\frac12\bigl(\ln x - \ln(2 - x)\bigr) = t + c, \qquad\text{so}\qquad \frac12\ln\frac{x}{2 - x} = t + c.
$$

At $t = 0$, $x = 1$: $\tfrac12\ln 1 = c$, so $c = 0$. Then $\dfrac{x}{2 - x} = e^{2t}$, so $x = 2e^{2t} - xe^{2t}$, $x\bigl(1 + e^{2t}\bigr) = 2e^{2t}$ and

$$
x = \frac{2e^{2t}}{1 + e^{2t}} = \frac{2}{1 + e^{-2t}}.
$$

For $x = 1.5$: $\dfrac{x}{2 - x} = 3 = e^{2t}$, so $t = \tfrac12\ln 3 \approx 0.549$. As $t \to \infty$, $x \to 2$: the growth levels off at $2$, the logistic limit.
:::
:::

::: exercise Uniqueness of exponential growth {level=3}
Suppose $\dfrac{dy}{dx} = ky$ for all $x$. Show that $\dfrac{d}{dx}\bigl(ye^{-kx}\bigr) = 0$, and deduce that $y = Ae^{kx}$ for some constant $A$. (This proves that there are no other solutions, including ones that might pass through $y = 0$, which the separation method divides by.)
::: hint
Use the product rule, then [[integration/antiderivatives#thm-constant]].
:::
::: solution
By the product rule,

$$
\frac{d}{dx}\bigl(ye^{-kx}\bigr) = \frac{dy}{dx}e^{-kx} - kye^{-kx} = kye^{-kx} - kye^{-kx} = 0.
$$

A function whose derivative is zero on an interval is constant, so $ye^{-kx} = A$ for some constant $A$, that is, $y = Ae^{kx}$. The argument never divides by $y$, so it covers every solution, including $y = 0$ (the case $A = 0$).
:::
:::

::: exercise A trigonometric equation {level=3 check="4"}
Solve $\dfrac{dy}{dx} = y\tan x$ for $-\tfrac\pi2 < x < \tfrac\pi2$, given that $y = 2$ when $x = 0$, and find $y$ when $x = \tfrac\pi3$.
::: solution
$\dfrac1y\,dy = \tan x\,dx$. By [[integration/standard-integrals#thm-trig]], $\ln\lvert y\rvert = \ln\lvert\sec x\rvert + c$, so $y = A\sec x$. At $x = 0$, $\sec 0 = 1$, so $A = 2$ and $y = 2\sec x$. At $x = \tfrac\pi3$, $\sec\tfrac\pi3 = 2$, so $y = 4$.

Check: $\dfrac{dy}{dx} = 2\sec x\tan x = y\tan x$.
:::
:::
