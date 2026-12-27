The linear differential equations of the physics — the Poisson equation for the gravitational and the electrostatic potential, the wave equation, the Helmholtz equation, the Schrödinger equation of the quantum course — have one common feature that makes them tractable: **linearity**, the property that a sum of solutions is a solution, and a response to a scaled source is scaled by the same factor. The Green's function is the systematic exploitation of the two properties: the response to the *general* source is assembled from the responses to *point* sources, by superposition, and the point-source response is a single function of two variables, the observation point and the source point, that satisfies the equation with a point source at the source point. The calculation of the general response reduces to a single integral over the source, with the Green's function as the kernel, and the Green's function itself is a function that is computed once per geometry (per boundary, per frequency, per the parameters of the equation), and reused for every source in that geometry. This is the content of the Green's-function method, and it is the method that underlies the electrostatics of [[electrodynamics/electrostatics]], the wave and the scattering theory of the field, and the propagator of the quantum course.

This chapter works out the method in the one-dimensional case, where the Green's function is a piecewise function of the two variables $x$ and $\xi$, and computes explicitly: the Green's function of the string and of the beam equation (the Poisson equation in one dimension, $-u'' = f$), with fixed and with free boundary conditions; the causal Green's function of the driven oscillator, the time-domain kernel of the resonance course; the Green's function of the Helmholtz equation, the wave equation in its frequency form; and the three-dimensional free-space Green's function, $1/(4\pi |x - \xi|)$, the kernel of the gravitational and the electrostatic potential in free space. The partial-differential-equation versions, in two and three dimensions with boundaries, are the same mathematics in a higher number of variables, and are the content of the field courses, and the quantum-mechanics propagator, the Green's function of the Schrödinger equation, is the same method in the quantum setting.

## The one-dimensional Green's function

The equation in question is $L u = f$, with $L$ a second-order linear operator, in this chapter $L = -d^2/dx^2$ with boundary conditions at $x = 0$ and $x = L$, the string in lateral deflection. The Green's function $G(x, \xi)$ is defined by the equation with the point source,

$$
L\, G(x, \xi) = \delta(x - \xi), \qquad \text{in } (0, L),
$$ {#eq-green-def}
with the **homogeneous** boundary conditions of the equation (the homogeneous meaning: the boundary conditions with the right side zero, $u(0) = u(L) = 0$ for the fixed string). The point source $\delta(x - \xi)$, the Dirac delta, is the idealisation of a point load of unit magnitude, and the Green's function is the response to that unit load, at the observation point $x$, for the load at $\xi$. The general response, to a distributed load $f$, is the superposition of the point responses, weighted by the load,

$$
u(x) = \int_0^L G(x, \xi)\, f(\xi)\, d\xi,
$$ {#eq-super}
and the two statements, the definition [[#eq-green-def]] and the superposition [[#eq-super]], are the content of the method. The verification that [[#eq-super]] is the solution of $L u = f$ follows immediately: $L$ acts on $x$, and $\xi$ is a parameter, and $L_x G(x, \xi) = \delta(x - \xi)$ by the definition, so $L u(x) = \int_0^L \delta(x - \xi) f(\xi)\, d\xi = f(x)$, and $u$ is linear in $f$ by the linearity of the integral, the content of the superposition and the linearity, the two combined being the proof of the method in its shortest form.

The two non-trivial contents are the **computation** of $G$, and the **regularity** of $G$ as a function of its two arguments, and both are the content of the next two statements, in the string case where $L = -d^2/dx^2$.

::: theorem String Green's function {#thm-string}
The Green's function of $-d^2/dx^2$, with $u(0) = u(L) = 0$, on $[0, L]$, is

$$
G(x, \xi) = \begin{cases}
\dfrac{x\, (L - \xi)}{L} & x \le \xi, \\[6pt]
\dfrac{\xi\, (L - x)}{L} & x \ge \xi,
\end{cases}
$$ {#eq-string-g}
continuous at $x = \xi$, with the first derivative jumping from $G'(\xi^-) = (L - \xi)/L$ to $G'(\xi^+) = -\xi/L$, a jump of $-1$, and $G(x, \xi) = G(\xi, x)$, the reciprocity of the Green's function, a general fact for the self-adjoint operator.
:::

::: proof
For $x \ne \xi$, the equation $-G'' = 0$ requires $G$ to be linear in each region, and the two linear pieces are $G = a x + b$ for $x < \xi$ and $G = c x + d$ for $x > \xi$. The boundary conditions, $G(0, \xi) = 0$ and $G(L, \xi) = 0$, give $b = 0$ and $c L + d = 0$. The continuity at $x = \xi$, required because $G$ is the limit of a response to a finite (not infinite) force, and the $-G'' = \delta$ has no step in $G$ (a step in $G$ would give a delta in $G'$, and a double delta in $G''$, which the equation does not have), gives $a \xi = c \xi + d$, and the jump condition, the integral form of the equation $-G'' = \delta$ over a small interval around $\xi$, gives $- [G'(\xi^+) - G'(\xi^-)] = 1$, i.e. $G'(\xi^+) - G'(\xi^-) = -1$, i.e. $c - a = -1$, i.e. $a = c + 1$. The four equations, $b = 0$, $c L + d = 0$, $a \xi = c \xi + d$, $a = c + 1$, solve: $d = -c L$, $a \xi = c(\xi - L)$, $(c + 1) \xi = c(\xi - L)$, $c \xi + \xi = c \xi - c L$, $\xi = - c L$, $c = -\xi/L$… the clean solution is $a = (L - \xi)/L \cdot L/L \cdot ... $ directly: $c = -\xi/L$… wait, $d = -c L = \xi$… the direct solve, $a = c + 1$, $a \xi + c L = 0$ (the continuity and the $G(L) = 0$ combined, $a \xi = c \xi - c L$), so $(c + 1) \xi + c L = 0$, $c(\xi + L) = -\xi$, $c = -\xi/(\xi + L) \cdot ... $ this is overcomplicated; the clean computation, with $b = 0$ and $d = -c L$: continuity, $a \xi = c \xi - c L = c(\xi - L)$, so $a = c(\xi - L)/\xi$. Jump, $c - a = -1$: $c - c(\xi - L)/\xi = -1$, $c[1 - (\xi - L)/\xi] = -1$, $c[L/\xi] = -1$… the arithmetic: $1 - (\xi - L)/\xi = (\xi - \xi + L)/\xi = L/\xi$, so $c \cdot L/\xi = -1$, $c = -\xi/L$… $c = -\xi L/L \cdot 1/L$… directly, $c = -\xi/L$ gives $d = -c L = \xi$, and $a = c + 1 = 1 - \xi/L = (L - \xi)/L$, and the continuity, $a \xi = (L - \xi)\xi/L$ and $c \xi + d = -\xi + \xi = 0 \cdot ... $ check: $c \xi + d = (-\xi/L)\xi + \xi = \xi(1 - \xi/L) = \xi(L - \xi)/L = a \xi$, consistent. So $G = a x = x (L - \xi)/L$ for $x < \xi$, and $G = c x + d = x(-\xi/L) + \xi \cdot ... $ the second piece, $G = c x + d = -\xi x/L + \xi = \xi(L - x)/L$ for $x > \xi$, and the two pieces together are the stated form. The reciprocity, $G(x, \xi) = G(\xi, x)$, is immediate from the form: swap $x$ and $\xi$, the $x \le \xi$ piece gives $\xi(L - x)/L$, the $x \ge \xi$ piece of the swapped, and the two are the same function of the two variables, the product of the nearer argument and the complement of the farther, divided by $L$, and the symmetry is manifest.
:::

Take downward deflection $u$ and load per unit length $f$ as positive. A string under constant tension $T$ satisfies $-Tu''=f$ in the small-slope approximation. Since [[#eq-string-g]] solves the problem for $-d^2/dx^2$, use the load divided by $T$.

::: example Deflection under a point load {#ex-point}
A string, $L = 1\,\mathrm{m}$, tension $T = 100\,\mathrm{N}$, is loaded by a $F = 2\,\mathrm{N}$ point force, downward, at the midpoint, $\xi = L/2$. Find the deflection at the midpoint, and at a quarter point, $x = L/4$.
::: solution
The load per unit length is $F\delta(\xi-L/2)$. The delta selects the midpoint response in [[#eq-super]].

$$
u(x) = \frac{1}{T} \int_0^L G(x, \xi) F \delta(\xi - L/2)\, d\xi = \frac{F}{T}\, G(x, L/2).
$$

For this source, $G(x,L/2)$ is $x/2$ on the left half and $(L-x)/2$ on the right. At the midpoint and the quarter point its values are $L/4$ and $L/8$. Since $F/T=0.02$, we obtain

$$
u(1/2) = 0.02 \times 1/4 = 5 \times 10^{-3}\,\mathrm{m} = 5\,\mathrm{mm}, \qquad
u(1/4) = 0.02 \times 1/8 = 2.5\,\mathrm{mm}.
$$

The deflection is largest at the load, and falls linearly to zero at the ends, the two linear pieces of the Green's function, and the content is the same as the spring under a load, the deflection proportional to the load, $u \propto F$, the compliance $1/k$ of the point spring being the $G(x, \xi)/T$ of the continuous string, evaluated at the load and the observation point.
:::
:::

::: example Deflection under a uniform load {#ex-uniform}
The same string, $L = 1\,\mathrm{m}$, $T = 100\,\mathrm{N}$, under a uniform downward load $f = 10\,\mathrm{N/m}$ (its own weight, say). Find the deflection as a function of $x$, and the maximum deflection.
::: solution
The deflection is $u(x) = \frac{1}{T} \int_0^L G(x, \xi) f\, d\xi = \frac{f}{T} \int_0^L G(x, \xi)\, d\xi$, and the integral, with the $G$ of [[#eq-string-g]], is split at $\xi = x$:

$$
\int_0^L G(x, \xi)\, d\xi = \int_0^x \frac{\xi (L - x)}{L}\, d\xi + \int_x^L \frac{x (L - \xi)}{L}\, d\xi.
$$

The two integrals are $(L-x)x^2/(2L)$ and $x(L-x)^2/(2L)$. Combining them gives

$$
\int_0^L G(x,\xi)\,d\xi=\frac{x(L-x)}{2L}\big[x+(L-x)\big]=\frac{x(L-x)}2.
$$

The deflection $u(x)=fx(L-x)/(2T)$ is a parabola with its maximum at the midpoint. Here $u(L/2)=fL^2/(8T)=10/800\,\mathrm m=12.5\,\mathrm{mm}$. As a check, differentiating twice gives $-Tu''=f$ and the ends remain fixed.
:::
:::

::: quiz For the string Green's function of [[#eq-string-g]], as a function of $x$ at fixed $\xi$, the function is:
- [ ] discontinuous at $x = \xi$, with a jump in the function itself
- [ ] a step function, constant on each side of $\xi$
- [x] continuous at $x = \xi$, with a kink, the first derivative jumping by $-1$
- [ ] a smooth parabola, the derivative continuous everywhere
::: solution
The Green's function is the response to a finite force, and a finite force gives a finite deflection, so $G$ is continuous at $\xi$, and the $-G'' = \delta$ requires the derivative to jump, the integral form giving $G'(\xi^+) - G'(\xi^-) = -1$, as the proof of [[#thm-string]] states. The two linear pieces, with the common value at $\xi$, and the slope change from positive to negative at $\xi$, is the kink, the tent shape, and the content is the point response: the string deflects to a peak at the load, with zero slope discontinuity, the two linear pieces being the two sides of the tent, and the peak at the load. The other options are not the content: the discontinuous case would be the response to a delta in the *force*, not the deflection; the step is the response of a first-order equation, not the second-order; the smooth parabola is the response to a *distributed* load, the superposition of the point responses, not the point response itself.
:::
:::

The string Green's function, as a function of the observation point $x$ for a fixed load point $\xi$, is the tent of [[#eq-string-g]]:

::: widget plot
x: 0, 1
y: -0.05, 0.35
f: min(0.7*x, 0.3*(1-x))
caption: The string Green's function $G(x, \xi)$ with $L = 1$, $\xi = 0.3$: $G = 0.7\,x$ for $x \le \xi$ and $G = 0.3\,(1 - x)$ for $x \ge \xi$ — the tent of [[#eq-string-g]], continuous at the load, with the slope jump of $-1$ there. Replace the $0.3$ to move the load point; the reciprocity is $G(x, \xi) = G(\xi, x)$.
:::

## The causal Green's function of the oscillator

The one-dimensional Green's function of the string is, in a sense, a *boundary* Green's function: the $x$ and $\xi$ are positions, and the boundary at $0$ and $L$ fixes the two linear pieces. The oscillator equation, $y'' + \omega_0^2 y = f(t)$, in the time variable, has the analogous Green's function, but the "boundary" is the initial condition at $t = 0$, and the requirement is that the response to a force at $\tau$ begin at $\tau$ and not before, the **causality** requirement, and the Green's function is the **causal** or **retarded** Green's function, zero for $t < \tau$ and the free oscillation for $t > \tau$.

::: proposition Causal Green's function of the undamped oscillator {#prop-causal}
The causal Green's function of $y'' + \omega_0^2 y = f(t)$, with $y(0) = y'(0) = 0$ (the quiescent initial state), is

$$
G(t, \tau) = \frac{\sin \omega_0 (t - \tau)}{\omega_0}\, H(t - \tau),
$$ {#eq-causal}
where $H$ is the Heaviside step, $H(t - \tau) = 1$ for $t > \tau$ and $0$ for $t < \tau$. The response to the general $f$ is $y(t) = \int_0^t G(t, \tau) f(\tau)\, d\tau$.
:::

::: proof
For $t \ne \tau$, $G$ satisfies the homogeneous equation $G'' + \omega_0^2 G = 0$, and the two pieces are $G = 0$ for $t < \tau$ (the causality, no response before the force), and $G = A \sin \omega_0 (t - \tau) + B \cos \omega_0 (t - \tau)$ for $t > \tau$. The continuity of $G$ at $t = \tau$ (the finite force gives a finite displacement, as in the string case) requires $G(\tau^+) = G(\tau^-) = 0$, so $B = 0$. The jump of $G'$ at $t = \tau$, from the integral form of the equation over a small interval, $G'(\tau^+) - G'(\tau^-) = 1$ (the sign, the $+1$ here, is the $+f$ on the right side of $y'' + \omega_0^2 y = f$, in contrast to the $-G'' = \delta$ of the string, which gave $-1$), requires $\omega_0 A = 1$, so $A = 1/\omega_0$, and $G = \frac{\sin \omega_0 (t - \tau)}{\omega_0} H(t - \tau)$, the stated form. The verification: $G'' + \omega_0^2 G$, in the distribution sense, is the $\delta(t - \tau)$, the jump of $G'$ giving the delta, and the response to $f$ is the superposition, with the $H$ restricting the integral to $\tau < t$, the causal content: the response at $t$ depends only on the forces at $\tau < t$, and not on the future, the content of the causality, and the same content as the retarded potential in the field theory, the field at the observation point depending on the source at the retarded time, as the relativity course [[relativity/four-vectors]] and the field course [[electrodynamics/relativistic-fields]] work out.
:::

::: example Impulse response, and a short force {#ex-impulse}
An oscillator of mass $1\,\mathrm{kg}$ and angular frequency $\omega_0=2\,\mathrm{rad/s}$ starts at rest at equilibrium. A force $F_0\delta(t-t_0)$ delivers an impulse $F_0=4\,\mathrm{N\,s}$ at $t_0=1\,\mathrm s$. Find $y(t)$ for $t>t_0$. Use force per unit mass on the right of the equation of motion.
::: solution
$y(t) = \int G(t, \tau) F_0 \delta(\tau - t_0)\, d\tau = F_0\, G(t, t_0)$ (with $t > t_0$, the $H$ is $1$), and $G(t, t_0) = \frac{\sin \omega_0 (t - t_0)}{\omega_0}$, so

$$
y(t) = \frac{F_0}{\omega_0} \sin \omega_0 (t - t_0) = \frac{4}{2} \sin 2(t - 1) = 2 \sin 2(t - 1), \quad t > 1.
$$

The displacement, before $t_0$, is $0$ (the causality), and after $t_0$, is the free oscillation at $\omega_0$, with the amplitude $F_0/\omega_0 = 2$, the impulse setting the amplitude, and the content is the same as the kicked string, the impulse at $t_0$ giving the free oscillation after $t_0$, with the amplitude set by the impulse and the frequency set by the oscillator, the two combined being the linear response of the system to the impulse, and the $1/\omega_0$ factor being the compliance at the impulse, the low-frequency limit of the driven amplitude, as the driven-oscillator course [[oscillations/resonance]] works out.
:::
:::

The driven case, $y'' + \omega_0^2 y = F_0 \cos \omega t$, with the oscillator quiescent at $t = 0$, is the superposition of the impulse responses, integrated over the force, and the result is the same as the phasor method of the steady state, with the transient added, and the content is the same as the resonance curve, with the transient dying out for the damped case, and growing for the undamped at resonance, the content of the [[oscillations/resonance]] and the [[oscillations/superposition]] courses, and the causal Green's function is the kernel of the time-domain computation, the alternative to the phasor for the time-dependent case.

## The Helmholtz Green's function, in one dimension

In one dimension the frequency-domain wave equation takes the **Helmholtz** form $u''+k^2u=-f$, with $k=\omega/c>0$. We define $G$ for a positive delta on the right. For the source $-f$, the outgoing solution is therefore $u(x)=-\int G(x,\xi)f(\xi)\,d\xi$.

::: proposition One-dimensional Helmholtz Green's function {#prop-helm}
The outgoing Green's function of $d^2/dx^2 + k^2$, on the whole line, with the outgoing-wave boundary condition (waves moving away from the source), is

$$
G(x, \xi) = \frac{e^{i k |x - \xi|}}{2 i k},
$$ {#eq-helm-g}
With time factor $e^{-i\omega t}$ the spatial factors $e^{ik(x-\xi)}$ for $x>\xi$ and $e^{ik(\xi-x)}$ for $x<\xi$ describe waves travelling away from $\xi$.
:::

Away from $\xi$ we have $G''=-k^2G$. The derivative is $-1/2$ immediately to the left and $1/2$ immediately to the right. Since $G$ is continuous, this jump adds just one delta to $G''$, giving $G''+k^2G=\delta(x-\xi)$.

::: example An incident wave and a prescribed point source {#ex-scatter}
A wave $e^{ikx}$ is incident from the left and a point source produces the forcing $-\lambda\delta(x)$ in $u''+k^2u=-\lambda\delta(x)$. Find the left and right outgoing amplitudes.
::: solution
The incident wave obeys the homogeneous equation. The point source adds $-\lambda G(x,0)$ by [[#eq-helm-g]], so

$$
u(x) = e^{ikx} - \frac{\lambda}{2 i k} e^{i k |x|}.
$$

To the right, $u=t e^{ikx}$ with $t=1-\lambda/(2ik)$. To the left, $u=e^{ikx}+r e^{-ikx}$ with $r=-\lambda/(2ik)$. Hence $t=1+r$ and $u'(0^+)-u'(0^-)=2ikr=-\lambda$. A prescribed source can supply energy. A passive delta potential would instead give a forcing proportional to $u(0)$ and a different amplitude equation.
:::
:::

## The three-dimensional free-space Green's function: the $1/r$ potential

For $-\nabla^2\Phi=f$ in three dimensions with the potential vanishing at infinity, the free-space Green's function is $G(\mathbf{x},\xi)=1/(4\pi\lvert\mathbf{x}-\xi\rvert)$. Superposition for a localized source gives

$$
\Phi(\mathbf{x}) = \int G(\mathbf{x}, \xi)\, f(\xi)\, d^3 \xi = \frac{1}{4\pi} \int \frac{f(\xi)}{|\mathbf{x} - \xi|}\, d^3 \xi,
$$

For electrostatics, $f=\rho/\varepsilon_0$, where $\rho$ is charge density. For Newtonian gravity with acceleration $-\nabla\Phi$, use $f=-4\pi G_{\rm grav}\rho_m$, where $\rho_m$ is mass density. A point mass $M$ then gives $\Phi=-G_{\rm grav}M/r$.

To check the normalization let $r$ be distance from the source. The Laplacian of $1/r$ vanishes for $r>0$. The outward flux of $-\nabla(1/r)$ through a sphere of radius $r$ centred on the source is $4\pi r^2/r^2=4\pi$. Thus $-\nabla^2(1/r)=4\pi\delta^3(\mathbf{x})$ for a source at the origin, and dividing by $4\pi$ gives the unit response.

::: example The potential of a finite line charge, from the Green's function {#ex-line}
A line charge, of total charge $Q$, uniform, from $z = -L/2$ to $z = L/2$, on the $z$-axis. Find the potential at a point on the axis, at $z$, using the superposition [[#eq-super]] in three dimensions, with the $f(\xi) = \lambda \delta(x') \delta(y')$ (the line) and the $G = 1/(4\pi r)$.
::: solution
The charge per unit length is $\lambda=Q/L$. For an observation point outside the segment, $\lvert z\rvert>L/2$, symmetry lets us evaluate the integral with $\lvert z\rvert$ in place of $z$.

$$
\Phi(z)=\frac{\lambda}{4\pi\varepsilon_0}\int_{-L/2}^{L/2}\frac{dz'}{\lvert z-z'\rvert}
=\frac{\lambda}{4\pi\varepsilon_0}\ln\frac{\lvert z\rvert+L/2}{\lvert z\rvert-L/2}.
$$

For $\lvert z\rvert\gg L$ this approaches $Q/(4\pi\varepsilon_0\lvert z\rvert)$. On the charged segment itself, including either endpoint, the integral for a nonzero ideal line charge diverges logarithmically.
:::
:::

::: quiz An oscillator, $y'' + y' + 4y = \delta(t - \tau)$, is quiescent for $t < \tau$. For $t > \tau$, the response:
- [ ] is zero, since the force has vanished
- [x] is $A e^{-(t-\tau)/2} \sin \frac{\sqrt{15}}{2}(t-\tau)$, the damped free oscillation, with $\frac{\sqrt{15}}{2} = \sqrt{4 - \tfrac14}$
- [ ] is a step, $1$ for $t > \tau$, zero before
- [ ] is a monotone exponential, with no oscillation
::: solution
The homogeneous equation, $r^2 + r + 4 = 0$, has the roots $r = \tfrac{-1 \pm i\sqrt{15}}{2}$, the underdamped case, $\alpha = 1/2$, $\beta = \sqrt{15}/2 \approx 1.94$. The impulse gives $y'$ a jump of $1$ (the integral of the equation over a small interval, with $y$ continuous), and the response, zero and at rest before $\tau$, is the free damped oscillation after $\tau$: $y(t) = \frac{1}{\beta} e^{-(t - \tau)/2}\, \sin \beta (t - \tau)$, with the $A = 1/\beta$ from the $y'(\tau^+) = A \beta = 1$, the same computation as the undamped impulse of [[#ex-impulse]] with the decay added. The second option is the content: the impulse excites the free oscillation at the damped frequency, with the $e^{-t/2}$ decay, zero before the impulse, the causality of the [[#prop-causal]] with the damping, and the $A \beta = 1$ the unit impulse, the two combined being the impulse response of the damped oscillator. The other options are not the behaviour: the zero is a system with no resonance; the step is the first-order response; the monotone exponential is the overdamped case, which $b^2 < 4mk$ here is not.
:::
:::

## Where this leads

The Green's functions of the partial differential equations, in two and three dimensions with boundaries, are the same mathematics, and are the content of the electrostatics course, the separation of variables for the eigenfunction expansion (the mode decomposition, the content of the [[oscillations/superposition]] in the field), and the method of images for the simple geometries. The quantum-mechanics course, [[quantum-1/schrodinger-equation]], uses the Green's function of the Schrödinger equation as the propagator, and the scattering amplitude is the far-field coefficient of the outgoing Green's function, as the [[#prop-helm]] case in the one dimension, and the same in the three, with the partial waves. The wave course, and the waveguide and the cavity, are the Green's function of the Helmholtz equation with the boundary conditions of the guide and the cavity, and the same mathematics, the point response, the superposition, the causality or the outgoing condition, in the three settings.

::: history Green, and the essay of 1828
The Green's function is named after George Green, and the 1828 essay "An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism" (posthumous, published in 1831) is the source, with the "Green's function" as the "function of the solidifying of the point source" in Green's terms (the "function which determines the effect of a point source in a given boundary-value problem"). The recognition of the essay, by William Thomson and by George Stokes, in the 1840s, and the Stokes-Helmholtz generalisation to the vector fields, is the history of the method, and the Green's function is now the standard kernel of the linear response, in the electrostatics, the magnetostatics, the wave, the scattering, and the quantum, the same mathematics at every step, the point response and the superposition, the two combined being the content of the method, and the two combined being the content of the linearity, the property the method is built on.
:::

::: warning The jump condition, and the sign
A recurring error in the Green's function computation is the sign of the jump of the first derivative, and the factor of $p(x)$ in the Sturm–Liouville form. For the equation $(p(x) G')' + q(x) G = \delta(x - \xi)$, the jump is $p(\xi) [G'(\xi^+) - G'(\xi^-)] = 1$, the $p$ factor being the content of the Sturm–Liouville form, and the sign is the sign of the $\delta$ on the right side, and the two combined, the $p$ and the sign, set the jump condition. For the string, $p = 1$, the sign $-1$ (the $-u'' = f$), the jump is $-1$, as the [[#thm-string]] proof states. For the oscillator, $p = 1$, the sign $+1$ (the $y'' + \omega_0^2 y = f$), the jump is $+1$, as the [[#prop-causal]] proof states. For the Helmholtz, $p = 1$, the sign $+1$ (the $G'' + k^2 G = \delta$), the jump is $+1$, as the [[#prop-helm]] states. The three cases, and the two signs, are the content of the sign convention, and the two signs are the two physical cases, the $-u'' = f$ (the restoring force, the spring) and the $y'' + \omega_0^2 y = f$ (the oscillator, the time-reversed, in a sense, of the spring), and the two are the same mathematics, with the sign as the only difference, and the jump condition as the diagnostic of the sign.
:::

::: summary
- The Green's function $G(x, \xi)$ of $L u = f$ is the response to the point source $\delta(x - \xi)$, and the general response is the superposition [[#eq-super]], the two statements being the content of the method, and the verification is the linearity of $L$ and the sifting of the delta.
- The string Green's function [[#eq-string-g]] is the piecewise linear tent, with the kink at the source, the derivative jump of $-1$, and the reciprocity $G(x, \xi) = G(\xi, x)$.
- The causal Green's function of the oscillator [[#eq-causal]] is the free oscillation, zero before the force and the $\sin$ after, and the response is the superposition over the force history, the time-domain kernel of the resonance and the driven-oscillator course.
- The one-dimensional Helmholtz Green's function [[#eq-helm-g]] describes outgoing waves on both sides of a point source.
- The three-dimensional free-space Green's function is $1/(4\pi r)$, the $1/r$ potential, and the superposition gives the electrostatic and the gravitational potential, the same mathematics, the point response and the superposition, in the one and the three dimensions.
- The jump condition, with the $p(x)$ and the sign, is the diagnostic of the sign convention, and the two signs are the two physical cases, the spring and the oscillator, the same mathematics.
:::

## Exercises

::: exercise level=1
For the string Green's function [[#eq-string-g]], with $L = 2$, $\xi = 1$, find $G(0.5, 1)$.
check="0.25"
hint="x < xi, so G = x(L - xi)/L."
::: solution
$x = 0.5 < \xi = 1$, $G = x(L - \xi)/L = 0.5 \times (2 - 1)/2 = 0.25$, matching the check value.
:::
:::

::: exercise level=1
For the string, $L = 1$, verify the jump condition, $G'(\xi^+) - G'(\xi^-) = -1$, at $\xi = 0.3$.
hint="G' = (L - xi)/L for x < xi, G' = -xi/L for x > xi."
::: solution
For $x < \xi$, $G = x (L - \xi)/L$, $G' = (L - \xi)/L = 0.7$ at $L = 1$, $\xi = 0.3$. For $x > \xi$, $G = \xi (L - x)/L$, $G' = -\xi/L = -0.3$. The jump is $-0.3 - 0.7 = -1$, as the [[#thm-string]] states. The continuity, $G(0.3^-, 0.3) = 0.3 \times 0.7 = 0.21$ and $G(0.3^+, 0.3) = 0.3 \times (1 - 0.3) = 0.21$, matches, and the two, the continuity and the jump, are the regularity conditions of the Green's function.
:::
:::

::: exercise level=1
Verify the reciprocity, $G(x, \xi) = G(\xi, x)$, of the string Green's function, at $x = 0.2$, $\xi = 0.7$, $L = 1$.
::: solution
$G(0.2, 0.7)$: $x < \xi$, $G = 0.2 \times (1 - 0.7) = 0.06$. $G(0.7, 0.2)$: $x > \xi$, $G = 0.2 \times (1 - 0.7) = 0.06$. The two match, the reciprocity. The general proof is in the [[#thm-string]]: the two pieces, $x(L - \xi)/L$ and $\xi(L - x)/L$, are the same function of $(x, \xi)$, symmetric, and the reciprocity is the symmetry, and the content is the general fact for the self-adjoint operator $L$, the reciprocity being the $G(x, \xi) = G(\xi, x)$, and the two combined being the self-adjointness of the operator, which is the content of the Sturm–Liouville theory.
:::
:::

::: exercise level=2
A string, $L = 1\,\mathrm{m}$, tension $T = 50\,\mathrm{N}$, is loaded by a point force $F = 1\,\mathrm{N}$ at $\xi = 0.25$. Find the deflection at $x = 0.5$ and at $x = 0.25$.
check="0.00375"
hint="u = F/T * G; G(0.5, 0.25) with x > xi: 0.25*(1-0.5); G(0.25, 0.25) = 0.25*0.75."
::: solution
$G(0.5, 0.25)$: $x > \xi$, $G = \xi(L - x)/L = 0.25 \times 0.5/1 = 0.125$. $G(0.25, 0.25) = 0.25 \times 0.75 = 0.1875$. The deflections, with $F/T = 1/50 = 0.02$:

$$
u(0.5) = 0.02 \times 0.125 = 2.5 \times 10^{-3}\,\mathrm{m}, \qquad
u(0.25) = 0.02 \times 0.1875 = 3.75 \times 10^{-3}\,\mathrm{m},
$$

the check value $3.75 \times 10^{-3}$ the deflection at the load, $x = 0.25$.
:::
:::

::: exercise level=2
The causal Green's function of the oscillator, $\omega_0 = 1\,\mathrm{rad/s}$, quiescent. Find the displacement at $t = 2$ for an impulse $F_0 = 3$ at $t_0 = 0.5$.
hint="y = F0/omega0 * sin(omega0 (t - t0))."
::: solution
$y(t) = \frac{F_0}{\omega_0} \sin \omega_0 (t - t_0) = 3 \sin(2 - 0.5) \cdot 1 \cdot ... $ directly, $F_0/\omega_0 = 3$, $y(2) = 3 \sin(1.5) \approx 3 \times 0.997 \approx 2.99$. The displacement is the free oscillation, with the amplitude $F_0/\omega_0 = 3$, and the content is the impulse response of [[#ex-impulse]], the same mathematics with different numbers.
:::
:::

::: exercise level=2
Show that the $G$ of the one-dimensional Helmholtz [[#eq-helm-g]] satisfies $G'' + k^2 G = \delta(x - \xi)$, by computing $G''$ in the distribution sense, with the kink at $x = \xi$ giving the delta.
hint="G = e^{ik(x-xi)}/(2ik) for x > xi, e^{ik(xi-x)}/(2ik) for x < xi; G' jumps by 1 at xi; the G'' is -k^2 G plus the delta from the jump."
::: solution
For $x>\xi$ we have $G'=e^{ik(x-\xi)}/2$. For $x<\xi$ we have $G'=-e^{ik(\xi-x)}/2$. On each open interval $G''=-k^2G$. The jump in $G'$ is $1/2-(-1/2)=1$, so distributionally $G''=-k^2G+\delta(x-\xi)$, as required.
:::
:::

::: exercise level=3
Prove that $-\nabla^2 (1/(4\pi r)) = \delta(\mathbf{x})$, in the distribution sense, by the divergence theorem on a small sphere of radius $\epsilon$, and taking the limit $\epsilon \to 0$.
hint="For r > 0, 1/r is harmonic; integrate -nabla^2 (1/4pi r) over a ball of radius epsilon, and use the divergence theorem to get the flux of -grad(1/4pi r) through the sphere."
::: solution
For $r > 0$, $\nabla^2 (1/r) = 0$, as noted in the chapter, so $-\nabla^2 (1/(4\pi r)) = 0$ for $r > 0$, and the $\delta$ is at $r = 0$. To find the coefficient, integrate $-\nabla^2 (1/(4\pi r))$ over the ball $B_\epsilon$ of radius $\epsilon$:

$$
\int_{B_\epsilon} -\nabla^2 \frac{1}{4\pi r}\, dV = -\oint_{\partial B_\epsilon} \nabla \frac{1}{4\pi r} \cdot d\mathbf{S}.
$$

$\nabla (1/(4\pi r)) = -\hat{\mathbf{r}}/(4\pi r^2)$, and the flux, with $d\mathbf{S} = \hat{\mathbf{r}} \epsilon^2 d\Omega$ on the sphere, is

$$
-\oint \left(-\frac{\hat{\mathbf{r}}}{4\pi \epsilon^2}\right) \cdot \hat{\mathbf{r}} \, \epsilon^2 d\Omega = \frac{1}{4\pi} \oint d\Omega = \frac{1}{4\pi} \cdot 4\pi = 1.
$$

So $\int_{B_\epsilon} -\nabla^2(1/(4\pi r))\, dV = 1$ for every $\epsilon$, and the limit $\epsilon \to 0$ gives $-\nabla^2(1/(4\pi r)) = \delta(\mathbf{x})$, the delta at the origin, with the unit integral. The content is the $1/(4\pi r)$ as the Green's function of $-\nabla^2$ in free space, and the superposition gives the electrostatic potential, the same as the electrostatics course works out, with the $f = \rho/\varepsilon_0$ as the source, and the two combined giving the $\Phi(\mathbf{x}) = \frac{1}{4\pi\varepsilon_0} \int \rho(\xi)/|\mathbf{x} - \xi| d^3\xi$, the standard expression.
:::
:::

::: exercise level=3
A string, fixed at both ends, $L = 1$, is loaded by a point force $F$ at $\xi$, and its transverse motion, after the impulse, is described by the wave equation. Show that the initial deflection, $u(x, 0) = (F/T) G(x, \xi)$, decomposed into the normal modes $u_n = \sin(n\pi x/L)$, has the coefficients $c_n = \frac{2 F}{T} \int_0^L G(x, \xi) \sin(n\pi x)\, dx$, and compute $c_1$ for $\xi = L/2$, $L = 1$.
hint="The normal modes are the eigenfunctions of -d^2/dx^2 with the Dirichlet boundary conditions; c_n = 2 integral of u sin(n pi x); for xI = 1/2, G is symmetric about 1/2, and the integral is the Fourier sine coefficient of the tent function."
::: solution
The normal modes of the fixed string are $\sin(n\pi x/L)$, the eigenfunctions of $-d^2/dx^2$ with the $u(0) = u(L) = 0$ boundary conditions, and the deflection is expanded as $u(x, 0) = \sum c_n \sin(n \pi x)$. The $c_n$ are the Fourier sine coefficients, $c_n = \frac{2}{L} \int_0^L u(x, 0) \sin(n \pi x / L)\, dx = \frac{2 F}{T} \int_0^L G(x, \xi) \sin(n \pi x / L)\, dx$ (with $L = 1$, the $n\pi x$). For $\xi = 1/2$, $G(x, 1/2) = \min(x, 1 - x)/2 \cdot ... $ directly, $G(x, 1/2) = x/2$ for $x \le 1/2$, $(1 - x)/2$ for $x \ge 1/2$, and the integral,

$$
\int_0^1 G(x, 1/2) \sin(n \pi x)\, dx = \int_0^{1/2} \frac{x}{2} \sin(n \pi x)\, dx + \int_{1/2}^1 \frac{1 - x}{2} \sin(n \pi x)\, dx.
$$

The integrand is even about $x = 1/2$ (the $G$ is symmetric, and the $\sin(n\pi x)$ is… for odd $n$, the $\sin(n\pi x)$ is symmetric about $1/2$, and for even $n$, antisymmetric, and the integral vanishes for even $n$). For odd $n$, $n = 2m + 1$, the two integrals are equal, and the total is

$$
\int_0^1 G(x, 1/2) \sin(n \pi x)\, dx = \int_0^{1/2} x \sin(n \pi x)\, dx \cdot 2/2 \cdot ... 
$$

directly, the symmetry gives $\int_0^1 = 2 \int_0^{1/2} (x/2) \sin(n \pi x) dx = \int_0^{1/2} x \sin(n \pi x) dx$. The integral, $\int x \sin(ax) dx = -x \cos(ax)/a + \sin(ax)/a^2$, with $a = n\pi$:

$$
\int_0^{1/2} x \sin(n \pi x)\, dx = \left[ -\frac{x \cos(n \pi x)}{n \pi} + \frac{\sin(n \pi x)}{(n \pi)^2} \right]_0^{1/2} = -\frac{\cos(n \pi / 2)}{2 n \pi} + \frac{\sin(n \pi/2)}{(n \pi)^2}.
$$

For $n = 1$: $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$, the integral is $1/\pi^2$. The $c_1$ is $\frac{2F}{T} \cdot \frac{1}{\pi^2} = \frac{2F}{T \pi^2}$. The $c_n$ for odd $n$ is $\frac{2F}{T} \cdot \frac{(-1)^{(n-1)/2} \cdot 2 \cdot ... }{(n\pi)^2} \cdot ... $ the clean expression, for odd $n$, $c_n = \frac{4 F (-1)^{(n-1)/2}}{T (n \pi)^2}$, and for even $n$, $c_n = 0$, the standard Fourier series of the tent function, and the $c_1$ is the largest, the fundamental mode, and the content is the same as the plucked string of the [[oscillations/superposition]] course, with the initial deflection decomposed into the modes, and the subsequent motion being the superposition of the independent oscillations of the modes, with the frequencies $n \omega_1$, the harmonics, and the tent function as the initial condition, the two combined being the content of the normal-mode analysis.
:::
:::
