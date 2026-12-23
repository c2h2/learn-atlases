You are floating at rest in empty space. Far away, in every direction, a thin spherical shell of radiation is converging on you at the speed of light, carrying the rest energy of $4.3\times 10^{6}$ Suns. Inside the shell, by [[general-relativity/spherical-spacetimes#thm-birkhoff|Birkhoff's theorem]], there is no gravitational field at all: spacetime around you is exactly flat, and no experiment will reveal that anything is on its way. What is the last moment at which you, or a flash of light sent by you, can still get away?

The answer is $85$ seconds *before* the shell arrives. From then on you are inside a black hole, in a region of spacetime that is flat and in which nothing has happened yet. We derive this number in [[#ex-shell]]. It shows that a horizon is not a thing that sits at a place, like the surface of a star. It is a statement about which events can influence which others, and so about the whole spacetime.

In [[gravitation/black-holes]] we crossed the Schwarzschild horizon. Here we find coordinates that show the entire spacetime at once, draw it on a finite sheet of paper, and define event horizons, Killing horizons and trapped surfaces. Then we derive the equation that governs how light rays converge, and see why collapse ends in a singularity whether or not it is spherical. Throughout, $r_s = 2GM/c^2$, $f = 1 - r_s/r$, and $\dd\Omega^2 = \dd\theta^2 + \sin^2\theta\,\dd\phi^2$.

## Causal structure {#causal}

A worldline is **causal** if its tangent is everywhere timelike or null and never zero. We assume that spacetime is *time-oriented*: at each event one half of the light cone has been labelled "future", and the choice varies continuously.

::: definition Chronological and causal future {#def-causal-future}
The **chronological future** $I^+(p)$ of an event $p$ is the set of events that can be reached from $p$ along a future-directed timelike curve. The **causal future** $J^+(p)$ consists of $p$ and all events that can be reached from $p$ along a future-directed causal curve. For a set $S$ of events, $I^+(S)$ and $J^+(S)$ are the unions over $p \in S$. The **chronological past** $I^-$ and **causal past** $J^-$ are defined in the same way with past-directed curves.
:::

In Minkowski space $I^+(p)$ is the interior of the future light cone of $p$ and $J^+(p)$ is the cone together with its interior. In a curved spacetime two facts survive.

::: proposition The boundary of the future {#prop-boundary}
1. If $q \in J^+(p)$ but $q \notin I^+(p)$, every causal curve from $p$ to $q$ is a null geodesic.
2. Let $S$ be a closed set. No two points of the boundary $\partial I^+(S)$ can be joined by a timelike curve, and through every point of $\partial I^+(S)$ outside $S$ there passes a null geodesic that lies in $\partial I^+(S)$ and that, followed into the past, either ends on $S$ or never ends.
:::

::: proof Sketch
For (1), suppose a causal curve from $p$ to $q$ has a corner at which it switches from the null direction $k$ to a different null direction $l$. The displacement $\eps(k + l)$ has $(k + l)\cdot(k + l) = 2k\cdot l < 0$, so in a small local inertial frame a timelike segment cuts the corner. A null curve that is not a geodesic bends in every local inertial frame and can be cut in the same way, and a curve with a timelike piece can spread the slack over its whole length. Only an unbroken null geodesic resists.

For (2), note that $I^+(S)$ is open. If $x$ and $y$ are boundary points with $y \in I^+(x)$, then events of $I^+(S)$ close enough to $x$ can still reach $y$ by a timelike curve, so $y \in I^+(S)$, which is impossible for a boundary point of an open set. Now take $q \in \partial I^+(S)$ outside $S$ and events $q_n \to q$ in $I^+(S)$, each with a timelike curve back to $S$. These curves accumulate on a causal curve through $q$ (the technical part; see Wald, 1984, §8.1). It cannot enter $I^+(S)$, or $q$ would be in $I^+(S)$; so it lies in the boundary, and by (1) it is a null geodesic.
:::

So the frontier of what a set of events can influence is swept out by light rays.

::: definition Null hypersurface {#def-null-hypersurface}
A hypersurface $\Phi = \text{const}$ with normal $k_\mu = \partial_\mu\Phi \neq 0$ is **null** if $k_\mu k^\mu = 0$ everywhere on it.
:::

A vector $w^\mu$ is tangent to the hypersurface when $k_\mu w^\mu = 0$. Since $k_\mu k^\mu = 0$, the normal $k^\mu$ is *itself tangent* to a null hypersurface; every other tangent direction is spacelike. The integral curves of $k^\mu$ lie in the surface and are called its **generators**.

::: theorem Generators are null geodesics {#thm-generators}
On a null hypersurface $k^\nu\nabla_\nu k^\mu = \beta\,k^\mu$ for some function $\beta$, so each generator is a null geodesic, in general not affinely parametrised. If $\beta$ is a non-zero constant along a generator with parameter $s$, defined by $k^\mu = \dd x^\mu/\dd s$, then $\lambda = e^{\beta s}$ is an affine parameter.
:::

::: proof
Because $k_\mu = \partial_\mu\Phi$ and the connection is symmetric, $\nabla_\nu k_\mu = \nabla_\mu k_\nu$. Hence

$$
k^\nu\nabla_\nu k_\mu = k^\nu\nabla_\mu k_\nu = \tfrac12\,\partial_\mu\bigl(k_\nu k^\nu\bigr).
$$

The function $k_\nu k^\nu$ is zero everywhere on the hypersurface, so its gradient has no component along the surface: it is proportional to the normal $k_\mu$. This is the first claim, and by [[general-relativity/geodesics#eq-geodesic]] a curve whose tangent satisfies it is a geodesic up to its parametrisation.

Let $l^\mu = \dd x^\mu/\dd\lambda = h\,k^\mu$ with $h = \dd s/\dd\lambda$. Then

$$
l^\nu\nabla_\nu l^\mu = h\Bigl(h\beta + \deriv{h}{s}\Bigr)k^\mu,
$$

which vanishes when $h \propto e^{-\beta s}$, that is $\dd\lambda/\dd s \propto e^{\beta s}$. For constant $\beta \neq 0$ this integrates to $\lambda = e^{\beta s}$, up to an affine change.
:::

A null hypersurface is a one-way membrane. Choose the sign of $\Phi$ so that $k^\mu$ is future-directed. For every future-directed causal vector $u^\mu$ we have $k_\mu u^\mu \le 0$, with equality only if $u \propto k$. So $\Phi$ decreases along every causal worldline that crosses the surface, and all crossings go the same way.

::: example Which spheres are null? {#ex-r-surfaces}
In the ingoing Eddington–Finkelstein form $\dd s^2 = -f\,\dd v^2 + 2\,\dd v\,\dd r + r^2\dd\Omega^2$ of the Schwarzschild metric, determine whether the hypersurface $r = \text{const}$ is timelike, null or spacelike. For the null one, find the generators and an affine parameter along them.
::: solution
The $v$–$r$ block of the metric and its inverse are

$$
\begin{pmatrix} -f & 1 \\ 1 & 0 \end{pmatrix}, \qquad \begin{pmatrix} 0 & 1 \\ 1 & f \end{pmatrix}.
$$

The normal is $N_\mu = \partial_\mu r = (0, 1, 0, 0)$, so $N_\mu N^\mu = g^{rr} = f$. For $r > r_s$ the normal is spacelike and the surface timelike: a worldline can stay on it. For $r < r_s$ the normal is timelike and the surface spacelike: it is a *moment*, crossed once. At $r = r_s$ the surface is null.

There $N^\mu = g^{\mu r} = (1, 0, 0, 0)$, so the generators are the curves of constant $r = r_s$, $\theta$, $\phi$, with parameter $v$. They are the light rays that hover at the horizon. Along them $N^\nu\nabla_\nu N^\mu = \Gamma^\mu{}_{vv}$. From [[general-relativity/geodesics#eq-christoffel]],

$$
\Gamma^v{}_{vv} = \tfrac12 g^{vr}\bigl(2\partial_vg_{rv} - \partial_rg_{vv}\bigr) = \frac{f'(r)}{2} = \frac{r_s}{2r^2}, \qquad \Gamma^r{}_{vv} = \frac{f f'}{2}.
$$

At $r = r_s$ these are $1/(2r_s)$ and $0$. So $\beta = 1/(2r_s)$, and by [[#thm-generators]] an affine parameter is $\lambda = e^{v/(2r_s)}$. As $v \to -\infty$ it tends to the *finite* value $0$: these light rays arrive from a place that ingoing coordinates do not cover.
:::
:::

## The whole Schwarzschild spacetime {#kruskal}

[[gravitation/black-holes]] used the tortoise coordinate $r_* = r + r_s\ln\abs{r/r_s - 1}$, for which $\dd r_*/\dd r = 1/f$, and the ingoing null coordinate $v = ct + r_*$. By symmetry there is an outgoing one, $u = ct - r_*$. Using both, for $r > r_s$,

$$
\dd u\,\dd v = c^2\dd t^2 - \frac{\dd r^2}{f^2} \quad\Longrightarrow\quad \dd s^2 = -f\,\dd u\,\dd v + r^2\dd\Omega^2.
$$ {#eq-double-null}

Radial light has $u = \text{const}$ (outgoing) or $v = \text{const}$ (ingoing). But $f$ vanishes at the horizon, which lies at $r_* = (v - u)/2 \to -\infty$. [[#ex-r-surfaces]] tells us what to do about it: replace $v$ by the affine parameter $e^{v/(2r_s)}$, and treat $u$ likewise.

::: theorem Kruskal–Szekeres coordinates {#thm-kruskal}
Let $U = -e^{-u/(2r_s)}$ and $V = e^{v/(2r_s)}$ for $r > r_s$. The Schwarzschild metric becomes

$$
\dd s^2 = -\frac{4r_s^3}{r}\,e^{-r/r_s}\,\dd U\,\dd V + r^2\dd\Omega^2, \qquad UV = \Bigl(1 - \frac{r}{r_s}\Bigr)e^{r/r_s}.
$$ {#eq-kruskal}

It is regular and non-degenerate for all real $U$, $V$ with $UV < 1$, that is, for all $r > 0$. No exponent other than $1/(2r_s)$ gives a metric that is regular and non-degenerate at $r = r_s$.
:::

::: proof
Try $U = -e^{-\alpha u}$ and $V = e^{\alpha v}$ with $\alpha > 0$. Then $\dd U\,\dd V = \alpha^2e^{\alpha(v - u)}\,\dd u\,\dd v$ and $v - u = 2r_*$, so

$$
\dd s^2 = -\frac{f}{\alpha^2}\,e^{-2\alpha r_*}\,\dd U\,\dd V + r^2\dd\Omega^2.
$$

From the definition of $r_*$, for $r > r_s$,

$$
e^{-2\alpha r_*} = e^{-2\alpha r}\Bigl(\frac{r}{r_s} - 1\Bigr)^{-2\alpha r_s}, \qquad f = \frac{r_s}{r}\Bigl(\frac{r}{r_s} - 1\Bigr),
$$

and the coefficient of $\dd U\,\dd V$ is

$$
-\frac{r_s}{\alpha^2r}\,e^{-2\alpha r}\Bigl(\frac{r}{r_s} - 1\Bigr)^{1 - 2\alpha r_s}.
$$

It is finite and non-zero at $r = r_s$ only if the last exponent vanishes, that is if $\alpha = 1/(2r_s)$. The coefficient is then $-(4r_s^3/r)e^{-r/r_s}$. With the same $\alpha$,

$$
UV = -e^{(v - u)/(2r_s)} = -e^{r_*/r_s} = -\Bigl(\frac{r}{r_s} - 1\Bigr)e^{r/r_s}.
$$

The function $h(r) = (1 - r/r_s)e^{r/r_s}$ has $h'(r) = -(r/r_s^2)e^{r/r_s} < 0$ for $r > 0$. It falls from $1$ at $r = 0$ through $0$ at $r_s$ to $-\infty$, so for each value $UV < 1$ there is exactly one $r > 0$. It depends smoothly on $UV$, and all the metric components are smooth in $U$ and $V$. The metric solves the vacuum equation for $U < 0 < V$. Its components are analytic functions of $U$ and $V$, so it solves the equation everywhere.
:::

We started from the exterior, $U < 0 < V$, but nothing singular happens at $U = 0$ or $V = 0$, so we let both run over all values with $UV < 1$. With $T = \tfrac12(U + V)$ and $X = \tfrac12(V - U)$ we have $\dd U\,\dd V = \dd T^2 - \dd X^2$ and

$$
T^2 - X^2 = \Bigl(1 - \frac{r}{r_s}\Bigr)e^{r/r_s}, \qquad \frac{T}{X} = \tanh\frac{ct}{2r_s} \quad (r > r_s).
$$ {#eq-kruskal-tx}

In the $(X, T)$ plane radial light rays are lines at $45^\circ$ everywhere, curves of constant $r$ are hyperbolas, and lines of constant $t$ are straight lines through the origin. The two lines $U = 0$ and $V = 0$, both at $r = r_s$, divide the diagram into four regions.

| region | signs | what it is |
|---|---|---|
| I | $U < 0$, $V > 0$ | the exterior $r > r_s$ in which we live |
| II | $U > 0$, $V > 0$ | the black hole: $r < r_s$, with the singularity $r = 0$ in its future |
| III | $U > 0$, $V < 0$ | a second exterior, $r > r_s$, with its own infinity |
| IV | $U < 0$, $V < 0$ | the white hole: $r < r_s$, with a singularity in its past |

Time translation $t \to t + \delta t$ multiplies $V$ by $e^{c\,\delta t/(2r_s)}$ and $U$ by the inverse factor. The Killing vector is therefore

$$
\xi = \partial_0 = \frac1c\,\partial_t = \frac{1}{2r_s}\bigl(V\,\partial_V - U\,\partial_U\bigr), \qquad \xi_\mu\xi^\mu = -f.
$$ {#eq-kruskal-killing}

It acts like a Lorentz boost of the diagram. It is timelike in I and III, null on the lines $r = r_s$, zero at the crossing point, and *spacelike* in II and IV: the interior of a black hole is not static.

::: widget lightcones
coords: kruskal
r: 3
caption: Radial light rays, a movable light cone and a falling observer near a Schwarzschild black hole. Begin with Kruskal coordinates, where every radial light ray is at $45^\circ$, and move the cone from outside to inside $r = 2GM/c^2$: its shape does not change, and the horizon is just another light ray. Then switch to Schwarzschild coordinates, where the cones close up as the horizon is approached, and to Eddington–Finkelstein coordinates, where they tip over instead. The geometry is the same in all of them; only the labels differ.
:::

### The Einstein–Rosen bridge

On the slice $T = 0$, as $X$ runs from $-\infty$ to $\infty$, the radius $r$ falls from infinity to $r_s$ and grows to infinity again: two copies of the space outside a black hole, joined at a sphere of area $4\pi r_s^2$. This is the **Einstein–Rosen bridge**. It does not last. At $X = 0$ we have $(1 - r/r_s)e^{r/r_s} = T^2$, so the throat opens from $r = 0$ at $T = -1$, reaches $r_s$ at $T = 0$ and pinches off at $T = 1$. All this takes the proper time $\pi r_s/c$ along $X = 0$, which is $0.31\,\mathrm{ms}$ for $10\,M_\odot$.

::: proposition The bridge cannot be crossed {#prop-bridge}
No future-directed causal curve leads from region I to region III, or from III to I. One that leaves I enters II, and there $r$ decreases until $r = 0$.
:::

::: proof
Along a causal curve $\dd s^2 \le 0$, and by [[#eq-kruskal]] this requires $\dd U\,\dd V \ge 0$. The future direction is that of increasing $T = \tfrac12(U + V)$, so a future-directed causal curve has $\dd U \ge 0$ and $\dd V \ge 0$. A curve that starts in I has $V > 0$ and keeps it, while III has $V < 0$. Interchange $U$ and $V$ for the other direction. The curve can leave I only by $U$ becoming positive, which puts it in II. There $U$ and $V$ can only grow, so $UV$ grows and $r$ falls.
:::

::: example The last message {#ex-last-message}
Alice hovers at $r = 2r_s$ outside Sagittarius A* ($4.30\times 10^{6}\,M_\odot$, $r_s/c = 42.4\,\mathrm{s}$). At $t = 0$ she releases Bob from rest, and he falls freely along a radius. How long, by her clock, can she wait and still reach him with a radio message before he is destroyed? And how long if the message is to reach him before he crosses the horizon?
::: solution
Alice's message is an ingoing light ray, on which $v$ is constant. It reaches Bob if its $v$ is less than the value $v_{\mathrm{end}}$ at which he hits $r = 0$. So we need $v$ along Bob's path.

A particle dropped from rest at $r_0 = 2r_s$ has $e^2 = f(r_0) = \tfrac12$. In ingoing coordinates $f\,\dd v/\dd\tau - \dd r/\dd\tau = ce$ is conserved, and the normalisation gives $\dd r/\dd\tau = -c\sqrt{e^2 - f}$, as in [[gravitation/schwarzschild#eq-veff]] with $\ell = 0$. Put $r = r_s(1 + \cos\eta)$, so that $\eta$ runs from $0$ to $\pi$. Then

$$
e^2 - f = \frac{r_s}{r} - \frac12 = \frac{1 - \cos\eta}{2(1 + \cos\eta)} = \frac12\tan^2\frac\eta2, \qquad c\,\dd\tau = -\frac{\dd r}{\sqrt{e^2 - f}} = 2\sqrt2\,r_s\cos^2\frac\eta2\,\dd\eta.
$$

The equation for $v$ is $\dd v/\dd\tau = c(e - \sqrt{e^2 - f})/f = c/(e + \sqrt{e^2 - f})$. Hence

$$
\deriv{v}{\eta} = \frac{2\sqrt2\,r_s\cos^2(\eta/2)}{\tfrac{1}{\sqrt2}\bigl(1 + \tan(\eta/2)\bigr)} = 4r_s\,\frac{\cos^3(\eta/2)}{\cos(\eta/2) + \sin(\eta/2)}.
$$

With $\psi = \eta/2$ the integral is elementary. Differentiation confirms

$$
\int\frac{4\cos^3\psi}{\cos\psi + \sin\psi}\,\dd\psi = 2\psi + \sin\psi\cos\psi + \cos^2\psi + \ln(\cos\psi + \sin\psi).
$$

We have $\dd\eta = 2\,\dd\psi$, and at the start $v = r_*(2r_s) = 2r_s$, so no constant needs to be added:

$$
\frac{v}{r_s} = 4\psi + 2\sin\psi\cos\psi + 2\cos^2\psi + 2\ln(\cos\psi + \sin\psi).
$$

At the singularity, $\psi = \pi/2$, this is exactly $v_{\mathrm{end}} = 2\pi r_s$. At the horizon, $\psi = \pi/4$, it is $\pi + 2 + \ln2 = 5.83$.

Alice stays at $r_* = 2r_s$, so her signal sent at time $t$ has $v = ct + 2r_s$. It arrives in time if

$$
ct < (2\pi - 2)r_s = 4.28\,r_s, \qquad t < 4.28\times 42.4\,\mathrm{s} = 181\,\mathrm{s}.
$$

Her clock runs at $\sqrt{1 - r_s/r} = 1/\sqrt2$ of the rate of $t$, so she has $128\,\mathrm{s}$. To catch him outside the horizon she must send by $ct = (\pi + \ln2)r_s = 3.83\,r_s$, which is $162\,\mathrm{s}$ of $t$ and $115\,\mathrm{s}$ on her clock. For the last $13$ seconds she is talking to a man inside a black hole. He hears her, but he cannot answer.
:::
:::

::: quiz
Alice falls into the black hole from region I. Eve lives in region III and falls in from her side. Which statement is correct?
- [ ] They can never influence each other, because no causal curve joins regions I and III.
- [x] They can meet inside region II, but neither can bring or send the news home.
- [ ] They can meet on the bridge at $T = 0$ and then return to their own exteriors.
- [ ] They can meet only at the singularity.
::: solution
[[#prop-bridge]] forbids a curve *from I to III*. It does not forbid that the causal futures of I and III overlap, and in region II they do. Two observers who jump in early enough can shake hands there. After that $r$ decreases for both until $r = 0$.
:::
:::

## Infinity on a finite page {#penrose}

To say that light "escapes to infinity" we need to say what infinity is. Penrose's idea is to bring it to a finite distance by a rescaling that leaves light cones alone. If $\tilde g_{\mu\nu} = \omega^2g_{\mu\nu}$ with a positive function $\omega$, a vector is timelike, null or spacelike for $\tilde g$ exactly when it is so for $g$. The two metrics have the same causal structure, and even the same null geodesics up to parametrisation ([[#exr-conformal]]).

Take Minkowski space in spherical coordinates, with $u = ct - r$ and $v = ct + r$, so that $\dd s^2 = -\dd u\,\dd v + \tfrac14(v - u)^2\dd\Omega^2$ and $u \le v$. Choose any length $L$ and set $u = L\tan P$, $v = L\tan Q$ with $-\pi/2 < P \le Q < \pi/2$. Since

$$
\dd u\,\dd v = \frac{L^2\,\dd P\,\dd Q}{\cos^2P\cos^2Q}, \qquad \frac{v - u}{2} = \frac L2(\tan Q - \tan P) = \frac{L\sin(Q - P)}{2\cos P\cos Q},
$$

the metric is

$$
\dd s^2 = \frac{L^2}{4\cos^2P\cos^2Q}\bigl[-4\,\dd P\,\dd Q + \sin^2(Q - P)\,\dd\Omega^2\bigr].
$$ {#eq-compact}

The factor in front blows up at infinity, and we drop it. With $\bar T = P + Q$ and $\bar R = Q - P$ the bracket is $-\dd\bar T^2 + \dd\bar R^2 + \sin^2\bar R\,\dd\Omega^2$, regular even at the edges. All of Minkowski space fits into the triangle $0 \le \bar R < \pi$, $\abs{\bar T} < \pi - \bar R$.

| symbol | where | what ends or begins there |
|---|---|---|
| $i^+$, $i^-$ | top and bottom corners, $\bar T = \pm\pi$ | future and past ends of all timelike geodesics |
| $i^0$ | right corner, $\bar R = \pi$ | ends of all spacelike geodesics |
| $\mathscr I^+$ | edge $Q = \pi/2$ | **future null infinity**, where outgoing light rays end |
| $\mathscr I^-$ | edge $P = -\pi/2$ | **past null infinity**, where ingoing light rays begin |

::: definition Penrose diagram {#def-penrose-diagram}
A **Penrose diagram** of a spherically symmetric spacetime is a drawing of its time and radial directions, after a conformal rescaling and a choice of coordinates that keep radial light rays at $45^\circ$ and bring infinity to a finite distance. Each point of the drawing stands for a two-sphere, except on lines $r = 0$ at a regular centre.
:::

For Schwarzschild we start from [[#eq-kruskal]] and set $U = \tan P$, $V = \tan Q$. The horizons are the lines $P = 0$ and $Q = 0$. The singularity $UV = 1$ becomes $\tan P\tan Q = 1$, which is $\cos(P + Q) = 0$, or

$$
P + Q = \pm\frac{\pi}{2}.
$$

In the diagram each singularity is a straight *horizontal* line. It is spacelike: not a point at the centre of space but a moment. Regions I and III each have their own $\mathscr I^\pm$ and $i^0$. The whole diagram is a square standing on one corner, with its top and bottom corners cut off.

::: widget lightcones
coords: penrose
r: 1.5
caption: The same black hole with infinity drawn at a finite distance. In the Penrose diagram, put the light cone inside the horizon, at a radius below $2$ in units of $GM/c^2$. Both edges of the future cone run into the singularity, which is a horizontal line; there is no direction that avoids it. Move the cone outside: now one edge reaches future null infinity. The horizon is exactly the line that separates these two cases.
:::

### A star collapses {#collapse}

A real black hole was once a star, and the vacuum solution holds only outside it. J. Robert Oppenheimer and Hartland Snyder solved the simplest case in 1939: a uniform ball of pressureless dust released from rest.

*Outside*, the surface of the ball falls freely in the Schwarzschild metric. From rest at $R_0$ the radial equation is $(\dd R/\dd\tau)^2 = c^2(r_s/R - r_s/R_0)$, and its solution is a cycloid:

$$
R = \frac{R_0}{2}(1 + \cos\eta), \qquad \tau = \frac{R_0}{2c}\sqrt{\frac{R_0}{r_s}}\,(\eta + \sin\eta), \qquad 0 \le \eta \le \pi.
$$ {#eq-cycloid}

*Inside*, uniform dust that starts from rest is a piece of a closed matter-filled universe, running backwards from its moment of largest size:

$$
\dd s^2 = b(\eta)^2\bigl(-\dd\eta^2 + \dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr), \qquad b = \frac{b_0}{2}(1 + \cos\eta), \qquad c\tau = \frac{b_0}{2}(\eta + \sin\eta),
$$ {#eq-os-interior}

for $0 \le \chi \le \chi_0$ (see [[general-relativity/cosmological-spacetimes]]). The dust stays at constant $\chi$. At the surface the two descriptions must agree about the sphere's radius, $R = b\sin\chi_0$, and about proper time. Comparing with [[#eq-cycloid]], both hold for all $\eta$ if

$$
b_0 = R_0\sqrt{\frac{R_0}{r_s}}, \qquad \sin\chi_0 = \sqrt{\frac{r_s}{R_0}}.
$$ {#eq-os-match}

That the matching is smooth, with no layer of matter at the surface, is checked in Poisson (2004), §3.8. In the Penrose diagram the star covers the left-hand part, with its regular centre as the vertical left edge. The singularity is a horizontal line that runs from the top of this edge to the right and meets $\mathscr I^+$ at the corner $i^+$. The event horizon is the $45^\circ$ line that ends in that corner; followed backwards, it enters the star and reaches the centre. Regions III and IV, second exterior and white hole, are not there at all.

::: example Collapse of a ball of dust {#ex-collapse}
A uniform ball of dust of $10\,M_\odot$ is released from rest at $R_0 = 10r_s = 295\,\mathrm{km}$. Find the proper time, measured by the dust, (a) until the surface crosses $r_s$, (b) until the singularity, and (c) at which the last light ray that can escape leaves the *centre*.
::: solution
Here $r_s/c = 98.51\,\mathrm{\mu s}$, and the prefactor in [[#eq-cycloid]] is $\tfrac12\times 10\times\sqrt{10}\times 98.51\,\mathrm{\mu s} = 1.558\,\mathrm{ms}$. From [[#eq-os-match]], $\sin\chi_0 = 1/\sqrt{10}$, so $\chi_0 = 0.3218$.

(a) The surface is at $r_s$ when $\tfrac12(1 + \cos\eta) = \cos^2(\eta/2) = r_s/R_0 = \sin^2\chi_0$, that is at

$$
\eta_c = \pi - 2\chi_0 = 2.498, \qquad \tau_c = 1.558\,(2.498 + \sin2.498) = 4.826\,\mathrm{ms}.
$$

(b) The singularity is at $\eta = \pi$: $\tau = \pi\times 1.558 = 4.893\,\mathrm{ms}$. This equals the Newtonian free-fall time from $R_0$.

(c) In [[#eq-os-interior]] radial light rays satisfy $\dd\eta = \pm\dd\chi$. The outermost ray that fails to escape arrives at the surface just as the surface crosses $r_s$; afterwards it stays at $r_s$ for ever. It left the centre $\chi = 0$ at

$$
\eta_e = \eta_c - \chi_0 = \pi - 3\chi_0 = 2.176, \qquad \tau_e = 1.558\,(2.176 + \sin2.176) = 4.670\,\mathrm{ms}.
$$

So the horizon is born at the centre $155\,\mathrm{\mu s}$ before the surface crosses $r_s$, when the surface is still at $5(1 + \cos\eta_e)r_s = 2.15\,r_s$. It grows outwards through the dust at the speed of light and settles at $r_s$.
:::
:::

## The event horizon {#event}

::: definition Event horizon {#def-event-horizon}
In an asymptotically flat spacetime $\mathcal M$ with future null infinity $\mathscr I^+$, the **black-hole region** is the set of events from which no causal curve reaches $\mathscr I^+$,

$$
\mathcal B = \mathcal M \setminus J^-(\mathscr I^+),
$$

and the **event horizon** $\mathcal H^+$ is its boundary.
:::

Here "asymptotically flat" means that the spacetime has a conformal boundary like the $\mathscr I^\pm$ of Minkowski space. To know $J^-(\mathscr I^+)$ one must know the entire future. The horizon is **teleological**: fixed by where light rays end up, not by anything that is the case now.

::: proposition Structure of the horizon {#prop-horizon-structure}
An event horizon is a null hypersurface (wherever it is smooth), generated by null geodesics that, once on the horizon, never leave it towards the future.
:::

::: proof Sketch
Reverse the direction of time in [[#prop-boundary]] and apply it to the past of $\mathscr I^+$. Through each point $p$ of $\mathcal H^+$ passes a null geodesic that stays in the boundary towards the future and could end only on $\mathscr I^+$. But then all events near $p$ could signal to later points of $\mathscr I^+$, and $p$ would not be on the boundary. The precise conditions are in Wald (1984), §12.2.
:::

Generators may *begin*: in [[#ex-collapse]] they all begin at one event, at the centre of the star. None ever leaves.

A simple exact solution shows a horizon growing. Let the mass in the Eddington–Finkelstein form depend on the ingoing light ray:

$$
\dd s^2 = -\Bigl(1 - \frac{r_s(v)}{r}\Bigr)\dd v^2 + 2\,\dd v\,\dd r + r^2\dd\Omega^2, \qquad T_{vv} = \frac{c^4}{8\pi G}\,\frac{r_s'(v)}{r^2}.
$$ {#eq-vaidya}

This is the **Vaidya metric**, which satisfies Einstein's equation with radiation streaming inwards along the rays $v = \text{const}$. Outgoing radial light satisfies $\dd r/\dd v = \tfrac12\bigl(1 - r_s(v)/r\bigr)$.

::: example Eighty-five seconds {#ex-shell}
Solve the problem that opened this chapter. A thin shell of radiation with total energy $Mc^2$, where $M = 4.30\times 10^{6}\,M_\odot$, converges on the centre along $v = 0$. Space inside is empty. When does the event horizon reach an observer at the centre?
::: solution
In [[#eq-vaidya]] take $r_s(v) = 0$ for $v < 0$ and $r_s(v) = r_s$ for $v > 0$. For $v > 0$ the horizon is at $r = r_s$: outgoing rays with $r > r_s$ there have $\dd r/\dd v > 0$ and escape, and those with $r < r_s$ fall back. For $v < 0$ the metric is flat, and we follow the horizon ray backwards. It satisfies $\dd r/\dd v = \tfrac12$ and must be at $r = r_s$ when $v = 0$, so

$$
r_{\mathrm{hor}}(v) = \begin{cases} r_s + \tfrac12v, & -2r_s \le v \le 0,\\ r_s, & v \ge 0. \end{cases}
$$

The horizon starts at the centre, $r = 0$, at $v = -2r_s$. At the centre $v = ct$, and the shell arrives there at $v = 0$. The horizon therefore passes the observer at a time

$$
\Delta t = \frac{2r_s}{c} = 2\times 42.4\,\mathrm{s} = 84.7\,\mathrm{s}
$$

before the shell does. A flash emitted earlier than this meets the incoming shell at $r > r_s$ and escapes, delayed and redshifted. A flash emitted later meets it at $r < r_s$ and is lost.
:::
:::

::: widget plot
f: if(x <= s, 2*(x - s), if(s > 1, 2*(x - s + ln((x - 1)/(s - 1))), sqrt(-1))); if(s < 1, if(x < s, 2*(x - s + ln((1 - x)/(1 - s))), sqrt(-1)), sqrt(-1)); if(x < 1, 2*(x - 1), 1500*(x - 1))
x: 0, 2.4
y: -3, 5
sliders: s=1.1:0.6:1.6:0.02
labels: \text{a flash of light sent from the centre}; \text{the same flash falling back}; \text{event horizon}
caption: Radius $r$ (horizontal) against ingoing time $v$ (vertical), both in units of $r_s$. The shell of radiation arrives along the line $v = 0$. A flash sent from the centre at $v = -2s$ meets the shell at $r = s$. For $s > 1$ it escapes, but it lingers near $r = 1$ if $s$ is only just above $1$. Slide $s$ below $1$: after meeting the shell the flash turns round and falls to $r = 0$. The third curve is the event horizon. It starts at $v = -2$, in flat empty space, before anything has reached the region.
:::

::: warning Looking for the horizon with instruments
No local experiment detects an event horizon. In [[#ex-shell]] it passes through flat space, and it begins to grow *before* matter falls on it. This does not violate causality: the horizon does not cause anything. It is a line that we draw on the finished spacetime.
:::

::: quiz
A computer simulation follows two black holes as they merge. What is needed to draw the event horizon at a certain step?
- [ ] The metric and its first derivatives at that step.
- [ ] The metric at that step and the history of the matter up to it.
- [x] The rest of the simulation, up to a time when the final hole has settled down.
- [ ] Nothing: the horizon is where $g_{tt} = 0$.
::: solution
The horizon is $\partial J^-(\mathscr I^+)$, so its position at one time depends on the future. In practice one finds it at the end, where the hole is almost stationary, and traces light rays backwards. While they run, codes look for *trapped surfaces* ([[#trapped]]), which can be located on a single time slice. The criterion $g_{tt} = 0$ fails for a rotating hole.
:::
:::

## Killing horizons and surface gravity {#killing}

In a stationary spacetime symmetry supplies a preferred vector field, and the horizon can be found locally after all: it is where a Killing vector ([[general-relativity/geodesics#def-killing]]) becomes null.

::: definition Killing horizon {#def-killing-horizon}
A null hypersurface $\mathcal H$ is a **Killing horizon** of a Killing vector $\xi$ if on $\mathcal H$ the vector $\xi$ is non-zero, null and normal to $\mathcal H$, that is, tangent to its generators.
:::

On a Killing horizon the function $\xi_\nu\xi^\nu$ vanishes, so its gradient is normal to $\mathcal H$ and hence proportional to $\xi_\mu$.

::: definition Surface gravity {#def-surface-gravity}
The **surface gravity** $\kappa$ of a Killing horizon is defined by either of the equations, valid on $\mathcal H$,

$$
\partial_\mu(\xi_\nu\xi^\nu) = -\frac{2\kappa}{c^2}\,\xi_\mu \qquad\Longleftrightarrow\qquad \xi^\nu\nabla_\nu\xi^\mu = \frac{\kappa}{c^2}\,\xi^\mu.
$$ {#eq-surface-gravity}

For a black hole $\xi$ is normalised so that its time-translation part is $\partial_0$ with $g_{00} \to -1$ at infinity.
:::

The two forms agree by Killing's equation [[general-relativity/geodesics#eq-killing]]: $\partial_\mu(\xi_\nu\xi^\nu) = 2\xi^\nu\nabla_\mu\xi_\nu = -2\xi^\nu\nabla_\nu\xi_\mu$. The second form says that $\kappa/c^2$ is the number $\beta$ of [[#thm-generators]]. The factor $c^2$ makes $\kappa$ an acceleration.

::: theorem Surface gravity of a static horizon {#thm-static-kappa}
Let $\dd s^2 = -f(r)c^2\dd t^2 + \dd r^2/f(r) + r^2\dd\Omega^2$ with $f(r_h) = 0$ and $f'(r_h) > 0$. Then $r = r_h$ is a Killing horizon of $\xi = \partial_0$, with

$$
\kappa = \tfrac12c^2f'(r_h).
$$ {#eq-static-kappa}

For the Schwarzschild metric, $\kappa = \dfrac{c^2}{2r_s} = \dfrac{c^4}{4GM}$.
:::

::: proof
Use the ingoing coordinate $v = ct + \int\dd r/f$, in which $\dd s^2 = -f\,\dd v^2 + 2\,\dd v\,\dd r + r^2\dd\Omega^2$, as in [[gravitation/black-holes#prop-ef]]. Then $\xi = \partial_v$ and $\xi_\mu\xi^\mu = g_{vv} = -f$. The lowered components are $\xi_\mu = g_{\mu v} = (-f, 1, 0, 0)$, which at $r_h$ equal $\partial_\mu r$. So $\xi$ is null and normal to the surface there. Moreover $\partial_\mu(\xi_\nu\xi^\nu) = -f'(r_h)\,\partial_\mu r = -f'(r_h)\,\xi_\mu$ on the horizon. Comparison with [[#eq-surface-gravity]] gives $2\kappa/c^2 = f'(r_h)$. For Schwarzschild, $f' = r_s/r^2$.
:::

**Surface gravity is the force of holding on, measured from far away.** A static observer has $u^\mu = c\,\xi^\mu/\sqrt f$. Since $f$ is constant along her worldline, her acceleration is

$$
a_\mu = u^\nu\nabla_\nu u_\mu = \frac{c^2}{f}\,\xi^\nu\nabla_\nu\xi_\mu = -\frac{c^2}{2f}\,\partial_\mu(\xi_\nu\xi^\nu) = \frac{c^2}{2f}\,\partial_\mu f,
$$

with magnitude $a = \sqrt{g^{rr}}\,c^2f'/(2f) = c^2f'/(2\sqrt f)$. This diverges at the horizon. But suppose that she hangs from a long light rope. Raising her by a proper distance $\delta s$ takes the energy $ma\,\delta s$ locally, and energy sent from there to infinity is redshifted by $\sqrt f$. So the force at the far end, per unit mass, is $\sqrt f\,a = \tfrac12c^2f'$, which tends to $\kappa$. For one solar mass $\kappa = 1.52\times 10^{13}\,\mathrm{m/s^2}$, and it is *smaller* for heavier holes.

**It sets the geometry near every such horizon.** Let $\rho$ be the proper distance from the horizon at constant $t$. Near $r_h$, $f \approx (2\kappa/c^2)(r - r_h)$, so

$$
\rho = \int_{r_h}^r\frac{\dd r'}{\sqrt{f(r')}} \approx \sqrt{\frac{2c^2(r - r_h)}{\kappa}}, \qquad f \approx \Bigl(\frac{\kappa\rho}{c^2}\Bigr)^2,
$$

and the metric is approximately

$$
\dd s^2 \approx -\Bigl(\frac{\kappa\rho}{c^2}\Bigr)^2c^2\dd t^2 + \dd\rho^2 + r_h^2\,\dd\Omega^2.
$$ {#eq-near-horizon}

The first two terms are flat spacetime in disguise. With $c\hat T = \rho\sinh(\kappa t/c)$ and $\hat X = \rho\cosh(\kappa t/c)$ they become $-c^2\dd\hat T^2 + \dd\hat X^2$. A black-hole horizon, seen from close by, is the horizon of an accelerated observer in empty space.

::: example The horizon of a rocket {#ex-rindler}
A rocket in flat spacetime has constant proper acceleration $a$, so that $x = (c^2/a)\cosh(a\tau/c)$ and $ct = (c^2/a)\sinh(a\tau/c)$. Find the Killing horizon associated with its motion, its distance from the rocket for $a = 9.80\,\mathrm{m/s^2}$, and its surface gravity when $\xi$ is normalised to $\xi_\mu\xi^\mu = -1$ on the rocket.
::: solution
The worldline is an orbit of Lorentz boosts, generated by the Killing vector $\xi = (a/c^2)(x\,\partial_0 + ct\,\partial_x)$. Its norm is $\xi_\mu\xi^\mu = (a/c^2)^2(c^2t^2 - x^2)$, which equals $-1$ on the rocket and vanishes on the plane $x = ct > 0$. No signal from beyond this plane ever reaches the rocket. In the rocket's rest frame the distance to it is always $c^2/a = 9.2\times 10^{15}\,\mathrm{m}$, or $0.97$ light-years.

On $x = ct$ the components in the order $(ct, x)$ are

$$
\partial_\mu(\xi_\nu\xi^\nu) = \Bigl(\frac{a}{c^2}\Bigr)^2(2ct, -2x) = \frac{2a^2x}{c^4}(1, -1), \qquad \xi_\mu = \frac{a}{c^2}(-x, ct) = \frac{ax}{c^2}(-1, 1).
$$

So $\partial_\mu(\xi_\nu\xi^\nu) = -(2a/c^2)\xi_\mu$, and $\kappa = a$. The surface gravity of this **Rindler horizon** is the acceleration of the observer who normalises $\xi$.
:::
:::

::: remark Accelerated thermometers
In 1976 William Unruh showed that a detector with constant acceleration $a$ responds to the vacuum of a quantum field as if it were in thermal radiation of temperature $T = \hbar a/(2\pi ck_B)$. With [[#eq-near-horizon]] this suggests a temperature for every horizon with surface gravity; see [[general-relativity/rotating-black-holes#eq-hawking-kerr]].
:::

## Trapped surfaces and the focusing of light {#trapped}

The event horizon is global, and a Killing horizon needs a symmetry. For a star collapsing in a lopsided way we need something local.

Let every point of a closed convex surface in flat space flash at one instant. Two wavefronts leave it: the outer one grows in area, the inner one shrinks. Inside a black hole both shrink. To make this quantitative, consider a family of light rays, one through each event of some region: a **null congruence**, with affinely parametrised tangent $k^\mu = \dd x^\mu/\dd\lambda$, so $k_\mu k^\mu = 0$ and $k^\nu\nabla_\nu k^\mu = 0$. Its **expansion** is $\theta = \nabla_\mu k^\mu$.

The displacement $\zeta^\mu$ between neighbouring rays is carried along, so that $k^\nu\nabla_\nu\zeta^\mu = \zeta^\nu\nabla_\nu k^\mu$. Write $B_{\mu\nu} = \nabla_\nu k_\mu$. Differentiating $k_\mu k^\mu = 0$ gives $k^\mu B_{\mu\nu} = 0$, and the geodesic equation gives $B_{\mu\nu}k^\nu = 0$. So $B$ acts only in the two directions transverse to the ray. Let $e_1$, $e_2$ be an orthonormal pair of vectors orthogonal to $k$, parallelly transported along the ray. For displacements orthogonal to $k$ the components obey $\dd\zeta_A/\dd\lambda = B_{AB}\zeta_B$ with $A, B = 1, 2$. The area $\mathcal A$ spanned by two of them changes at the rate given by the trace,

$$
\theta = B_{11} + B_{22} = \frac{1}{\mathcal A}\deriv{\mathcal A}{\lambda}.
$$ {#eq-area-rate}

The expansion is the fractional rate of change of the cross-section of a thin beam.

::: theorem Raychaudhuri's equation for light rays {#thm-raychaudhuri}
Along an affinely parametrised null geodesic congruence

$$
\deriv{\theta}{\lambda} = -\tfrac12\theta^2 - \sigma_{\mu\nu}\sigma^{\mu\nu} + \omega_{\mu\nu}\omega^{\mu\nu} - R_{\mu\nu}k^\mu k^\nu,
$$ {#eq-raychaudhuri}

where the shear $\sigma$ and the rotation $\omega$ are the symmetric trace-free part and the antisymmetric part of $B_{AB}$. Both squares are non-negative. If the rays are orthogonal to a family of hypersurfaces $\Phi = \text{const}$, as when they leave a two-surface at right angles, then $\omega = 0$.
:::

::: proof
Differentiate $\theta = \nabla_\mu k^\mu$ along the ray and exchange the order of the derivatives, using the commutator [[general-relativity/curvature#eq-commutator]]:

$$
k^\lambda\nabla_\lambda\nabla_\mu k^\mu = k^\lambda\nabla_\mu\nabla_\lambda k^\mu + k^\lambda R^\mu{}_{\sigma\lambda\mu}k^\sigma.
$$

In the last term $R^\mu{}_{\sigma\lambda\mu} = -R^\mu{}_{\sigma\mu\lambda} = -R_{\sigma\lambda}$. In the first, move $k^\lambda$ inside the derivative:

$$
k^\lambda\nabla_\mu\nabla_\lambda k^\mu = \nabla_\mu\bigl(k^\lambda\nabla_\lambda k^\mu\bigr) - (\nabla_\mu k^\lambda)(\nabla_\lambda k^\mu) = 0 - B^\lambda{}_\mu B^\mu{}_\lambda.
$$

So far $\dd\theta/\dd\lambda = -B^\lambda{}_\mu B^\mu{}_\lambda - R_{\mu\nu}k^\mu k^\nu$. To evaluate the square, complete $k$, $e_1$, $e_2$ to a basis with a second null vector $n$ such that $k\cdot n = -1$ and $n\cdot e_A = 0$. The inverse metric is $g^{\mu\nu} = -k^\mu n^\nu - n^\mu k^\nu + e_1^\mu e_1^\nu + e_2^\mu e_2^\nu$. Insert it in $B_{\mu\nu}B_{\rho\sigma}g^{\mu\sigma}g^{\nu\rho}$. Every term with an $n$ has a $k$ in the partner slot, and $k$ contracted with either index of $B$ gives zero. Only the transverse part survives:

$$
B^\lambda{}_\mu B^\mu{}_\lambda = \sum_{A,B}B_{AB}B_{BA}.
$$

Decompose the $2\times2$ matrix as $B_{AB} = \tfrac12\theta\,\delta_{AB} + \sigma_{AB} + \omega_{AB}$. In the trace of its square the cross terms vanish, the symmetric part contributes $\tfrac12\theta^2 + \sigma_{AB}\sigma_{AB}$, and the antisymmetric part contributes $\omega_{AB}\omega_{BA} = -\omega_{AB}\omega_{AB}$. This is [[#eq-raychaudhuri]].

If $k_\mu = \partial_\mu\Phi$, then $B_{\mu\nu}$ is symmetric and $\omega = 0$.
:::

The equation was derived without Einstein's equation. Now use it. Contracting [[general-relativity/einstein-equation#eq-einstein]] twice with a null vector removes the terms proportional to $g_{\mu\nu}$, including $\Lambda$:

$$
R_{\mu\nu}k^\mu k^\nu = \frac{8\pi G}{c^4}\,T_{\mu\nu}k^\mu k^\nu.
$$

The right-hand side is non-negative if matter obeys the **null energy condition** ([[general-relativity/einstein-equation#def-energy-conditions]]), as ordinary classical matter does. Gravity then focuses light: when $\omega = 0$, every term on the right of [[#eq-raychaudhuri]] is negative or zero.

::: theorem Focusing {#thm-focusing}
Let $\omega = 0$ and $R_{\mu\nu}k^\mu k^\nu \ge 0$. If $\theta = \theta_0 < 0$ at some point of a ray, then $\theta \to -\infty$ within an affine distance $2/\abs{\theta_0}$, provided that the ray extends that far.
:::

::: proof
By [[#eq-raychaudhuri]], $\dd\theta/\dd\lambda \le -\tfrac12\theta^2$. So $\theta$ stays negative, and

$$
\deriv{}{\lambda}\Bigl(\frac1\theta\Bigr) = -\frac{1}{\theta^2}\deriv{\theta}{\lambda} \ge \frac12 \quad\Longrightarrow\quad \frac{1}{\theta(\lambda)} \ge -\frac{1}{\abs{\theta_0}} + \frac\lambda2.
$$

The left-hand side is negative and must reach zero from below at some $\lambda \le 2/\abs{\theta_0}$. There $\theta \to -\infty$ and neighbouring rays cross.
:::

The place where neighbouring rays cross is a **focal point**. By itself it is harmless: every lens makes one.

::: definition Trapped surface {#def-trapped}
A **trapped surface** is a closed (compact, without boundary) spacelike two-surface for which both families of future-directed null geodesics orthogonal to it have $\theta < 0$ at every point of the surface.
:::

::: example Spheres in the Schwarzschild spacetime {#ex-expansions}
Find the expansions of the two radial null congruences orthogonal to a sphere of radius $r$, outside and inside the horizon.
::: solution
A thin radial beam has cross-section $\mathcal A \propto r^2$, so by [[#eq-area-rate]] $\theta = (2/r)\,\dd r/\dd\lambda$. For a radial null geodesic the conserved energy fixes $\dd r/\dd\lambda = \pm E$ with $E$ constant, and we may scale $\lambda$ so that $E = 1$.

- *Outside*, one family has $\dd r/\dd\lambda = +1$ and $\theta = 2/r$, the other $\dd r/\dd\lambda = -1$ and $\theta = -2/r$, exactly as in flat space.
- *Inside* the black hole every future-directed null curve has $\dd r < 0$. Both families have $\theta = -2/r$, and every sphere with $r < r_s$ is trapped.
- *On the horizon* the "outgoing" rays are the generators, on which $r$ does not change: $\theta = 0$.

As a check, for $\theta = \pm2/r$ with $\dd r/\dd\lambda = \pm1$ we have $\dd\theta/\dd\lambda = -2/r^2 = -\tfrac12\theta^2$. This is [[#eq-raychaudhuri]] with $\sigma = \omega = 0$ and $R_{\mu\nu} = 0$. In the Vaidya metric outgoing light has $\dd r/\dd v < 0$ exactly when $r < r_s(v)$, so those are the trapped spheres. So in [[#ex-shell]] there are no trapped spheres for $v < 0$, although part of that region is behind the event horizon.
:::
:::

The outer boundary of the trapped region on a time slice is the **apparent horizon**. It can be computed from the data on that slice. Given the null energy condition and cosmic censorship it lies inside or on the event horizon (Wald, 1984, §12.2), and for a stationary black hole the two coincide.

The definition uses strict inequalities on a compact surface. So if a spherical collapse produces a trapped sphere, a slightly deformed collapse still produces a trapped surface. The next result does not depend on symmetry.

## Penrose's singularity theorem {#singularity}

Is the singularity at $r = 0$ an accident of perfect symmetry? Dust falling exactly towards one point must collide there, but real matter might swirl past and come out again. In 1965 Penrose showed that asymmetry does not help: once a trapped surface has formed, a singularity follows.

A spacetime is **null geodesically incomplete** to the future if some null geodesic cannot be extended to arbitrarily large values of its affine parameter: the history of a photon stops. A **Cauchy hypersurface** is one that every inextendible causal curve meets, and every timelike one exactly once, so that data on it determine the whole spacetime. A spacetime that has one is **globally hyperbolic**.

::: theorem Penrose's singularity theorem (1965) {#thm-penrose}
Let $(\mathcal M, g)$ be a connected, time-oriented spacetime such that

1. $R_{\mu\nu}k^\mu k^\nu \ge 0$ for every null vector $k$;
2. there is a Cauchy hypersurface $\Sigma$, and it is not compact;
3. there is a trapped surface $S$.

Choose the tangents $k$ of the two orthogonal families continuously on $S$, and let $\theta_0 < 0$ be the largest value of the two expansions. Then at least one future-directed null geodesic orthogonal to $S$ cannot be extended beyond affine parameter $2/\abs{\theta_0}$ from $S$. In particular, $\mathcal M$ is null geodesically incomplete.
:::

::: proof Sketch
Suppose that every future-directed null geodesic orthogonal to $S$ extends at least to affine parameter $\ell = 2/\abs{\theta_0}$. We derive a contradiction.

*Step 1: the boundary of the future of $S$ is compact.* By [[#prop-boundary]] and global hyperbolicity, $\partial J^+(S)$ consists of points on null geodesics that start on $S$. They start orthogonally, or a nearby point of $S$ would have a timelike route to the same event. A null geodesic leaves $\partial J^+(S)$ and enters $I^+(S)$ once it has passed a focal point. By hypothesis 1 and [[#thm-focusing]], each has a focal point within affine distance $\ell$. So $\partial J^+(S)$ lies in the image of the compact set $S\times\{\text{two directions}\}\times[0, \ell]$ under the continuous map that follows the geodesics. It is closed, and a closed subset of a compact set is compact.

*Step 2: but it cannot be.* The boundary $\partial J^+(S)$ is a three-dimensional topological manifold without edge, and no timelike curve meets it twice. Choose a smooth timelike vector field on $\mathcal M$. Each of its integral curves meets $\Sigma$ exactly once and $\partial J^+(S)$ at most once, so following the curves gives a continuous one-to-one map from $\partial J^+(S)$ into $\Sigma$. The image is compact, hence closed. It is also open, since a continuous one-to-one map between manifolds of the same dimension is open (Brouwer's invariance of domain). Because $\Sigma$ is connected, the image is all of $\Sigma$, and $\Sigma$ would be compact. This contradicts hypothesis 2.

The facts used without proof, that a geodesic leaves the boundary after a focal point and that the boundary is a topological manifold, are in Wald (1984), §§8.1, 9.3 and 9.5.
:::

In one sentence: the wavefronts from a trapped surface would close up into a finite wall without an edge, and an open universe has no room for one, so some of the rays must stop. Pressure does not help, because it only makes $T_{\mu\nu}k^\mu k^\nu$ larger and the focusing stronger.

The theorem says that a light ray ends, not that curvature becomes infinite there. It does not mention an event horizon: that the singularity is hidden is a separate matter. And its hypotheses can fail: Hawking radiation violates the null energy condition.

::: quiz
Ordinary flat Minkowski space contains no singularity. Which hypothesis of [[#thm-penrose]] fails?
- [ ] The null energy condition.
- [ ] The existence of a non-compact Cauchy hypersurface.
- [x] The existence of a trapped surface.
- [ ] None, since the theorem does not apply to flat space.
::: solution
Flat space has $R_{\mu\nu} = 0$, so the first condition holds, with equality. Any hyperplane $t = \text{const}$ is a non-compact Cauchy hypersurface. Since Minkowski space is complete, no closed surface in it is trapped, however one bends it in space and time. (The intersection of two past light cones has both wavefronts converging everywhere, but it extends to infinity.)
:::
:::

Are the singularities produced by collapse always hidden inside black holes? Penrose proposed in 1969 that they are. In modern form, **weak cosmic censorship** says that generic, regular, asymptotically flat initial data with reasonable matter produce no singularity visible from $\mathscr I^+$. The word "generic" is needed: Matthew Choptuik's simulations of 1993 showed that a collapsing scalar field tuned exactly to the threshold of black-hole formation does produce a visible singularity. There is no general proof. The area theorem of the next chapter assumes the conjecture.

::: history Through the horizon in slow motion
Arthur Eddington wrote down coordinates regular at $r_s$ in 1924 without remarking on it. Georges Lemaître stated in 1933 that the singularity there is apparent. Albert Einstein and Nathan Rosen introduced their bridge in 1935, hoping to model particles. Martin Kruskal worked out his coordinates in the 1950s, and John Wheeler wrote them up for him; the paper appeared in 1960, the year in which George Szekeres published the same construction independently.

Amal Kumar Raychaudhuri, working in Calcutta, published his equation in 1955 for the worldlines of matter; Rainer Sachs gave the version for light rays in 1961. Roger Penrose's three-page paper on collapse appeared in January 1965. Stephen Hawking soon applied the method, with time reversed, to the beginning of the universe.
:::

## Where this leads {#leads}

[[general-relativity/rotating-black-holes]] computes the surface gravity of a rotating hole, uses [[#thm-focusing]] to show that horizon areas never decrease, and turns [[#eq-near-horizon]] into a temperature. The expanding universe has horizons too: see [[general-relativity/cosmological-spacetimes#def-horizons]]. The timelike version of Raychaudhuri's equation, in [[#exr-timelike]], is the reason why a universe with ordinary matter must have had a beginning.

::: summary
- $I^+(S)$ and $J^+(S)$ collect the events that $S$ can influence. Their boundaries are swept out by null geodesics. A null hypersurface can be crossed in one direction only.
- Kruskal–Szekeres coordinates $U = -e^{-u/2r_s}$, $V = e^{v/2r_s}$ cover the whole vacuum solution: two exteriors, a black hole and a white hole. The bridge closes too fast for light to cross it.
- A Penrose diagram shows a spacetime with radial light rays at $45^\circ$ and infinity at a finite distance. The Schwarzschild singularity is a horizontal line: a moment, not a place.
- The event horizon is $\partial J^-(\mathscr I^+)$. It depends on the whole future and cannot be detected locally. In collapse it starts at the centre and grows.
- On a Killing horizon $\xi^\nu\nabla_\nu\xi^\mu = (\kappa/c^2)\xi^\mu$. For a static metric $\kappa = \tfrac12c^2f'(r_h)$, which is $c^4/(4GM)$ for Schwarzschild. Near the horizon the geometry is that of an accelerated observer in flat space.
- Raychaudhuri's equation, $\dd\theta/\dd\lambda = -\tfrac12\theta^2 - \sigma^2 + \omega^2 - R_{\mu\nu}k^\mu k^\nu$, and the null energy condition make converging light rays meet within an affine distance $2/\abs{\theta_0}$.
- Both wavefronts leaving a trapped surface shrink. Penrose's theorem: with the null energy condition and a non-compact Cauchy surface, a trapped surface implies that some light ray ends. That the singularity is hidden is a conjecture, cosmic censorship.
:::

## Exercises {#exercises}

::: exercise The surface gravity of Sagittarius A* {level=1 check="3.54e6"}
Find the surface gravity, in $\mathrm{m/s^2}$, of a Schwarzschild black hole of $4.30\times 10^{6}\,M_\odot$. 
::: solution
From [[#thm-static-kappa]],

$$
\kappa = \frac{c^4}{4GM} = \frac{(2.99792\times 10^{8})^4}{4\times 4.30\times 10^{6}\times 1.327124\times 10^{20}} = \frac{8.0776\times 10^{33}}{2.2827\times 10^{27}} = 3.54\times 10^{6}\,\mathrm{m/s^2}.
$$

:::
:::

::: exercise An event in Kruskal coordinates {level=1 check="1.688"}
Find the Kruskal coordinate $X$ of the event with $r = 1.5\,r_s$ and $ct = r_s$ in region I. Give also $T$.
::: solution
From [[#eq-kruskal-tx]], $X^2 - T^2 = (r/r_s - 1)e^{r/r_s} = 0.5\,e^{1.5} = 2.2408$ and $T/X = \tanh(0.5) = 0.46212$. So

$$
X = \sqrt{2.2408}\,\cosh0.5 = 1.4969\times 1.1276 = 1.688, \qquad T = 1.4969\times\sinh0.5 = 0.780.
$$

:::
:::

::: exercise A thermometer at one g {level=1 check="3.97e-20"}
Use the Unruh formula to find the temperature, in kelvin, registered by a detector with proper acceleration $9.80\,\mathrm{m/s^2}$. Take $\hbar = 1.054572\times 10^{-34}\,\mathrm{J\,s}$ and $k_B = 1.380649\times 10^{-23}\,\mathrm{J/K}$.
::: solution
$$
T = \frac{\hbar a}{2\pi ck_B} = \frac{1.054572\times 10^{-34}\times 9.80}{2\pi\times 2.99792\times 10^{8}\times 1.380649\times 10^{-23}} = \frac{1.03348\times 10^{-33}}{2.60066\times 10^{-14}} = 3.97\times 10^{-20}\,\mathrm{K}.
$$

:::
:::

::: exercise A charged black hole is colder {level=2 check="3/4"}
The Reissner–Nordström metric [[general-relativity/spherical-spacetimes#eq-reissner]] has $f = (r - r_+)(r - r_-)/r^2$, with $r_+ + r_- = r_s$. Show that $\kappa = c^2(r_+ - r_-)/(2r_+^2)$. Find the ratio of $\kappa$ to that of an uncharged black hole of the same mass when $r_- = \tfrac12r_+$. What happens when $r_- = r_+$?
::: solution
Differentiate $f$ and set $r = r_+$. Only the derivative of the factor $(r - r_+)$ survives:

$$
f'(r_+) = \frac{r_+ - r_-}{r_+^2}, \qquad \kappa = \tfrac12c^2f'(r_+) = \frac{c^2(r_+ - r_-)}{2r_+^2}.
$$

If $r_- = \tfrac12r_+$, then $r_s = \tfrac32r_+$, and $\kappa = c^2/(4r_+) = 3c^2/(8r_s)$. The uncharged value is $c^2/(2r_s)$. The ratio is $3/4$.

For $r_- = r_+$ the black hole is **extremal** and $\kappa = 0$. Then $f$ has a double zero, and the proper distance $\int\dd r/\sqrt f$ to the horizon at constant $t$ is infinite.
:::
:::

::: exercise A horizon that knows what is coming {level=2 check="4.785"}
A Schwarzschild black hole of horizon radius $r_1$ is hit, at $v = 0$, by a thin spherical shell of radiation that increases the horizon radius to $r_2 = 1.10\,r_1$. At what advanced time before the shell arrives, in units of $r_1/c$, was the event horizon at $1.01\,r_1$? Show that far in the past $r_{\mathrm{hor}} - r_1$ grew exponentially, and find the time constant in terms of the surface gravity.
::: hint
For $v < 0$ the horizon is the outgoing light ray in the metric with radius $r_1$ that arrives at $r_2$ when $v = 0$.
:::
::: solution
Before the shell, $\dd r/\dd v = \tfrac12(1 - r_1/r)$, so $\dd v = 2\,\dd r_*$ with $r_* = r + r_1\ln(r/r_1 - 1)$. The ray that reaches $r_2$ at $v = 0$ satisfies $v = 2\bigl[r_*(r) - r_*(r_2)\bigr]$. For $r = 1.01\,r_1$,

$$
-\frac{v}{r_1} = 2\Bigl[(1.10 - 1.01) + \ln\frac{0.10}{0.01}\Bigr] = 2\,(0.090 + 2.3026) = 4.785.
$$

Far in the past $r$ is close to $r_1$ and the logarithm dominates: $v \approx 2r_1\ln(r/r_1 - 1) + \text{const}$, so $r_{\mathrm{hor}} - r_1 \propto e^{v/(2r_1)}$. Since $\kappa = c^2/(2r_1)$, this is $e^{\kappa v/c^2}$, and the time constant is $c/\kappa$. The apparent horizon, by contrast, stays at $r_1$ until $v = 0$ and then jumps to $r_2$.
:::
:::

::: exercise A focus in flat space {level=2}
In flat space, light leaves a sphere of radius $R$ inwards, at right angles to the surface. Compute $\theta(\lambda)$, verify Raychaudhuri's equation, and show that the bound in [[#thm-focusing]] is attained. 
::: solution
With $\lambda$ the distance travelled, the wavefront is a sphere of radius $R - \lambda$, so

$$
\theta = \frac{1}{(R - \lambda)^2}\,\deriv{}{\lambda}(R - \lambda)^2 = -\frac{2}{R - \lambda}, \qquad \deriv{\theta}{\lambda} = -\frac{2}{(R - \lambda)^2} = -\tfrac12\theta^2.
$$

This is [[#eq-raychaudhuri]] with vanishing shear, rotation and curvature. Initially $\theta_0 = -2/R$, and $\theta$ diverges at $\lambda = R = 2/\abs{\theta_0}$. The bound is attained.

At a point of a convex surface with principal curvatures $k_1 > k_2 > 0$ the expansion starts at $-(k_1 + k_2)$, and neighbouring rays cross at $\lambda = 1/k_1$, sooner than $2/\abs{\theta_0}$: the shear helps the focusing.
:::
:::

::: exercise Light does not see a conformal factor {level=3 #exr-conformal}
Let $\tilde g_{\mu\nu} = \omega^2g_{\mu\nu}$ with $\omega > 0$. Prove that every null geodesic of $g$ is also a null geodesic of $\tilde g$, and that if $\lambda$ is an affine parameter for $g$ then $\tilde\lambda$ with $\dd\tilde\lambda/\dd\lambda = \omega^2$ is one for $\tilde g$. Why does the argument fail for timelike geodesics?
::: hint
Compute the difference $\tilde\Gamma^\rho{}_{\mu\nu} - \Gamma^\rho{}_{\mu\nu}$ from [[general-relativity/geodesics#eq-christoffel]].
:::
::: solution
Since $\tilde g^{\rho\sigma} = \omega^{-2}g^{\rho\sigma}$ and $\partial_\mu\tilde g_{\sigma\nu} = \omega^2\bigl(\partial_\mu g_{\sigma\nu} + 2g_{\sigma\nu}\partial_\mu\ln\omega\bigr)$, the Christoffel symbols are

$$
\tilde\Gamma^\rho{}_{\mu\nu} = \Gamma^\rho{}_{\mu\nu} + \delta^\rho{}_\nu\,\partial_\mu\ln\omega + \delta^\rho{}_\mu\,\partial_\nu\ln\omega - g_{\mu\nu}\,g^{\rho\sigma}\partial_\sigma\ln\omega.
$$

Let $k^\mu = \dd x^\mu/\dd\lambda$ be tangent to an affinely parametrised null geodesic of $g$. Contract with $k^\mu k^\nu$. The last term drops out because $g_{\mu\nu}k^\mu k^\nu = 0$:

$$
k^\nu\tilde\nabla_\nu k^\rho = k^\nu\nabla_\nu k^\rho + 2k^\rho\,k^\nu\partial_\nu\ln\omega = 2\,\deriv{\ln\omega}{\lambda}\,k^\rho.
$$

The curve is a geodesic of $\tilde g$, not affinely parametrised, and it is null for $\tilde g$ since $\tilde g_{\mu\nu}k^\mu k^\nu = 0$. By the calculation in the proof of [[#thm-generators]], a new parameter with $h = \dd\lambda/\dd\tilde\lambda$ is affine if $\dd h/\dd\lambda + 2h\,\dd\ln\omega/\dd\lambda = 0$, so $h \propto \omega^{-2}$ and $\dd\tilde\lambda/\dd\lambda = \omega^2$.

For a timelike geodesic $g_{\mu\nu}u^\mu u^\nu = -c^2$, and the last term contributes $c^2g^{\rho\sigma}\partial_\sigma\ln\omega$. In general this is not proportional to $u^\rho$. Massive particles notice the factor; light does not.
:::
:::

::: exercise Raychaudhuri's equation for matter {level=3 #exr-timelike}
Let $u^\mu$ be the four-velocity field of freely falling dust or of the particles of a uniform fluid, $u^\nu\nabla_\nu u^\mu = 0$, and $\theta = \nabla_\mu u^\mu$. Prove that

$$
\deriv{\theta}{\tau} = -\tfrac13\theta^2 - \sigma_{\mu\nu}\sigma^{\mu\nu} + \omega_{\mu\nu}\omega^{\mu\nu} - R_{\mu\nu}u^\mu u^\nu.
$$

Then apply it to a homogeneous, isotropic universe with $\theta = 3\dot a/a$ and perfect-fluid matter ($\Lambda = 0$), and recover the acceleration equation $\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3p/c^2)$.
::: solution
The first steps in the proof of [[#thm-raychaudhuri]] use only the geodesic equation and the commutator, so with $B_{\mu\nu} = \nabla_\nu u_\mu$

$$
\deriv{\theta}{\tau} = -B^\lambda{}_\mu B^\mu{}_\lambda - R_{\mu\nu}u^\mu u^\nu.
$$

Now $u^\mu B_{\mu\nu} = \tfrac12\partial_\nu(u_\mu u^\mu) = 0$ and $B_{\mu\nu}u^\nu = 0$, so $B$ acts only in the three-dimensional space orthogonal to $u$. In an orthonormal basis of that space write $B_{ij} = \tfrac13\theta\,\delta_{ij} + \sigma_{ij} + \omega_{ij}$, with a symmetric trace-free part and an antisymmetric part. The trace of the square is $\tfrac19\theta^2\cdot3 + \sigma_{ij}\sigma_{ij} - \omega_{ij}\omega_{ij}$, since the cross terms vanish. This proves the formula. The $\tfrac13$ replaces $\tfrac12$ because three directions are transverse, not two.

For the universe, isotropy gives $\sigma = \omega = 0$. From the trace-reversed equation [[general-relativity/einstein-equation#eq-trace-reversed]], with $T_{\mu\nu}u^\mu u^\nu = \rho c^4$ and $T = -\rho c^2 + 3p$,

$$
R_{\mu\nu}u^\mu u^\nu = \frac{8\pi G}{c^4}\Bigl(\rho c^4 + \tfrac12c^2(-\rho c^2 + 3p)\Bigr) = 4\pi G\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$

With $\theta = 3\dot a/a$, the left-hand side is $3\ddot a/a - 3\dot a^2/a^2$ and the first term on the right is $-3\dot a^2/a^2$. Hence

$$
\frac{\ddot a}{a} = -\frac{4\pi G}{3}\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$

If $\rho + 3p/c^2 \ge 0$ then, as in [[#thm-focusing]], an expanding universe followed into the past reaches $\theta \to \infty$ within a time $3/\theta_0 = 1/H_0$: it is younger than its Hubble time.
:::
:::

::: exercise Trapped spheres inside the collapsing star {level=3}
In the interior metric [[#eq-os-interior]] consider the sphere at $(\eta, \chi)$, whose radius is $r = b(\eta)\sin\chi$. Show that it is trapped exactly when $\eta > \pi - 2\chi$. Where do the first trapped spheres appear, and which way does the boundary of the trapped region move?
::: hint
Along a radial light ray the sign of $\theta$ is the sign of $\dd r$. Use half-angle formulas.
:::
::: solution
Radial light rays have $\dd\chi = \pm\dd\eta$, and $\theta$ has the sign of $\dd r/\dd\eta$ along the ray, since the affine parameter increases with $\eta$. With $b = b_0\cos^2(\eta/2)$ and $b' = -b_0\sin(\eta/2)\cos(\eta/2)$,

$$
\frac{\dd r}{\dd\eta}\Big|_\pm = b'\sin\chi \pm b\cos\chi = b_0\cos\frac\eta2\Bigl(\pm\cos\frac\eta2\cos\chi - \sin\frac\eta2\sin\chi\Bigr) = \pm b_0\cos\frac\eta2\,\cos\Bigl(\frac\eta2 \pm \chi\Bigr).
$$

Here $0 < \eta < \pi$ and $0 < \chi < \pi/2$. For the ingoing family (lower sign) $\cos(\eta/2 - \chi) > 0$, so $r$ always decreases. For the outgoing family $r$ decreases exactly when $\eta/2 + \chi > \pi/2$, that is $\eta > \pi - 2\chi$. Both expansions are then negative.

The condition is met first at the surface, at $\eta = \pi - 2\chi_0$, the moment $\eta_c$ of [[#ex-collapse]] at which the surface crosses $r_s$. The boundary $\chi = (\pi - \eta)/2$ then moves *inwards* and reaches the centre only at $\eta = \pi$, together with the singularity. The event horizon goes the other way: it starts at the centre, moves outwards, and meets the boundary of the trapped region at the surface. Before that, part of the star is inside the event horizon although it contains no trapped sphere.

On the boundary $r = b_0\cos^2(\eta/2)\sin\chi = b_0\sin^3\chi$. The mass inside $\chi$ is proportional to $\sin^3\chi$, and $b_0\sin^3\chi_0 = r_s$. So a sphere in the star becomes trapped when its radius falls below the Schwarzschild radius of the matter that it encloses.
:::
:::
