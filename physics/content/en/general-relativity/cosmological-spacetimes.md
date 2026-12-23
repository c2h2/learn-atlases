Point a radio dish at a galaxy of redshift $3$ and send it a message. The galaxy is $21$ billion light years away, measured today, and nothing stands in between. The message travels at the speed of light and is never absorbed. It will not arrive, ever. The last chance to write to that galaxy passed $3.9$ billion years ago, although we see it perfectly well through a telescope tonight.

How can a signal that moves at the speed of light for an unlimited time fail to cover a finite distance? The answer lies in the causal structure of an expanding spacetime, and it has a counterpart in the past: when we look at the microwave background in two opposite directions we see two regions that, in the standard picture of the hot Big Bang, have never exchanged a signal, and yet have the same temperature to a few parts in $10^5$. One of these facts is a prediction. The other is a puzzle, and the best explanation we have for it is that the very early universe expanded in the same manner as the far future will.

The chapter [[gravitation/cosmology]] wrote down the metric of a uniform universe, found the Friedmann equation by a Newtonian argument, and used it to compute ages and distances. Here we derive both from [[general-relativity/einstein-equation]] and then ask what the spacetimes look like as a whole. The scale factor $a(t)$ is dimensionless with $a = 1$ today, $k$ is in $\mathrm{m^{-2}}$, $H = \dot a/a$, and a dot is $\dd/\dd t$. For numbers we use the [[gravitation/cosmology#eq-planck|Planck 2018 parameters]]: $H_0 = 67.4\,\mathrm{km\,s^{-1}\,Mpc^{-1}}$, $\Omega_{m,0} = 0.315$, $\Omega_{r,0} = 9.2\times 10^{-5}$, and a cosmological constant that makes it flat, $\Omega_{\Lambda,0} = 0.685$.

## The metric that symmetry allows {#symmetry}

Averaged over a few hundred megaparsecs, the universe looks the same in all directions to an observer who moves with the matter. If our position is not special, every such observer sees the same. We turn this into a condition on the metric.

::: definition Spatial isotropy {#def-isotropic}
A spacetime is **spatially isotropic** if it is filled by a family of worldlines with four-velocity $u^\mu$, the **comoving observers**, such that at every event any rotation of the space orthogonal to $u^\mu$ is a symmetry of the spacetime. No vector orthogonal to $u^\mu$, and no preferred axis of any kind, can then be constructed from the geometry or the matter.
:::

::: theorem The Friedmann–Lemaître–Robertson–Walker metric {#thm-flrw}
In a spatially isotropic spacetime there are, locally, coordinates in which

$$
\dd s^2 = -c^2\,\dd t^2 + a(t)^2\,\tilde\gamma_{ij}\,\dd x^i\,\dd x^j, \qquad \tilde\gamma_{ij}\,\dd x^i\,\dd x^j = \frac{\dd r^2}{1 - kr^2} + r^2\bigl(\dd\theta^2 + \sin^2\theta\,\dd\phi^2\bigr),
$$ {#eq-flrw}

with $k$ a constant. The comoving observers have fixed $r, \theta, \phi$, and $t$ is their proper time.
:::

::: proof
*Step 1: the observers move alike.* The acceleration $u^\nu\nabla_\nu u^\mu$ is orthogonal to $u^\mu$, so it must vanish: the observers fall freely. The rest of $\nabla_\nu u_\mu$ acts in the space orthogonal to $u^\mu$. Its antisymmetric part is equivalent to a vector there, the axis of rotation of neighbouring observers, so it is zero. Its symmetric trace-free part would have principal axes, so it is zero as well. What is left is the trace,

$$
\nabla_\nu u_\mu = H\Bigl(g_{\mu\nu} + \frac{u_\mu u_\nu}{c^2}\Bigr), \qquad \nabla_\mu u^\mu = 3H .
$$ {#eq-congruence}

*Step 2: a common time.* The right-hand side is symmetric, so $\partial_\nu u_\mu = \partial_\mu u_\nu$, and locally $u_\mu = -c^2\partial_\mu t$ for some function $t$. Along each worldline $u^\mu\partial_\mu t = -u^\mu u_\mu/c^2 = 1$, so $t$ is proper time. Label each worldline by three numbers $x^i$. In the coordinates $(t, x^i)$ the vector $u^\mu$ is $\partial_t$, hence $g_{tt} = -c^2$ and $g_{ti} = u_i = -c^2\partial_it = 0$:

$$
\dd s^2 = -c^2\dd t^2 + \gamma_{ij}(t, x)\,\dd x^i\,\dd x^j .
$$

*Step 3: a common expansion.* In these coordinates $\nabla_iu_j = -\Gamma^t{}_{ij}u_t = c^2\Gamma^t{}_{ij} = \tfrac12\partial_t\gamma_{ij}$, so [[#eq-congruence]] says $\partial_t\gamma_{ij} = 2H\gamma_{ij}$. The gradient of $H$ within a slice of constant $t$ would be a preferred vector, so $H$ depends on $t$ only. Integrate: $\gamma_{ij} = a(t)^2\,\tilde\gamma_{ij}(x)$ with $\dot a/a = H$.

*Step 4: constant curvature.* In three dimensions a pair of antisymmetric indices is equivalent to a vector index, so the Riemann tensor of $\tilde\gamma_{ij}$ is equivalent to a symmetric matrix $M_{mn}$. By isotropy this matrix has no preferred axes and is a multiple of the unit matrix, which means

$$
\tilde R_{ijkl} = k\,(\tilde\gamma_{ik}\tilde\gamma_{jl} - \tilde\gamma_{il}\tilde\gamma_{jk}), \qquad \tilde R_{ij} = 2k\,\tilde\gamma_{ij} .
$$

The gradient of $k$ would again be a preferred vector, so $k$ is constant. This is the maximally symmetric form [[general-relativity/curvature#eq-max-symmetric]].

*Step 5: coordinates on the slice.* Isotropy about the origin allows $\tilde\gamma = B(r)\,\dd r^2 + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$, where $4\pi r^2$ is the area of a sphere. The Ricci tensor of this metric has

$$
\tilde R_{rr} = \frac{B'}{rB}, \qquad \tilde R_{\theta\theta} = 1 - \frac1B + \frac{rB'}{2B^2} .
$$

The equation $\tilde R_{rr} = 2kB$ gives $(1/B)' = -2kr$, so $1/B = C - kr^2$. The equation $\tilde R_{\theta\theta} = 2kr^2$ becomes $1 - C + 2kr^2 = 2kr^2$, so $C = 1$.
:::

Isotropy about every point has given us homogeneity for nothing: $H$ and $k$ came out the same everywhere in a slice. The proper radial distance is a better coordinate for what follows. With $\dd\chi = \dd r/\sqrt{1 - kr^2}$,

$$
\tilde\gamma = \dd\chi^2 + S_k(\chi)^2\bigl(\dd\theta^2 + \sin^2\theta\,\dd\phi^2\bigr), \qquad S_k(\chi) = \begin{cases} \sin(\sqrt k\,\chi)/\sqrt k & k > 0\\ \chi & k = 0\\ \sinh(\sqrt{-k}\,\chi)/\sqrt{-k} & k < 0 .\end{cases}
$$ {#eq-chi}

For $k > 0$ this is a three-sphere of radius $a/\sqrt k$, finite and without edge; the coordinate $r$ covers only half of it. For $k = 0$ it is Euclidean space and for $k < 0$ hyperbolic space. The theorem is local. Space with $k = 0$ may still be finite, for example a torus, and such a universe would be isotropic to every local measurement.

::: warning Curved space and curved spacetime
"The universe is flat" means $k = 0$: the three-dimensional slices of constant $t$ are Euclidean. The spacetime is still curved, since its curvature also contains $\dot a$ and $\ddot a$. Conversely, flat spacetime can have curved slices. With $a = ct\sqrt{-k}$ and $k < 0$, [[#eq-flrw]] is the inside of a light cone in Minkowski space, seen by observers who all left one point at the same instant.
:::

## Einstein's equation for a uniform universe {#dynamics}

The Christoffel symbols of [[#eq-flrw]], with $x^0 = ct$, are

$$
\Gamma^0{}_{ij} = \frac{a\dot a}{c}\,\tilde\gamma_{ij}, \qquad \Gamma^i{}_{0j} = \frac{\dot a}{ca}\,\delta^i_j, \qquad \Gamma^i{}_{jk} = \tilde\Gamma^i{}_{jk},
$$ {#eq-flrw-gamma}

where a tilde marks quantities of $\tilde\gamma_{ij}$. In particular $\Gamma^\mu{}_{00} = 0$, the statement that observers at rest in these coordinates are in free fall. For the Ricci tensor, first

$$
R^i{}_{0j0} = -\partial_0\Gamma^i{}_{j0} - \Gamma^i{}_{0k}\Gamma^k{}_{j0} = -\frac{1}{c^2}\bigl(\dot H + H^2\bigr)\delta^i_j = -\frac{\ddot a}{c^2a}\,\delta^i_j ,
$$

and its trace is $R_{00}$. For the spatial components, collect the terms with a time index and leave the rest to the slice:

$$
R_{ij} = \partial_0\Gamma^0{}_{ij} + \Gamma^k{}_{k0}\Gamma^0{}_{ij} - 2\,\Gamma^0{}_{ik}\Gamma^k{}_{0j} + \tilde R_{ij} = \Bigl[\frac{(a\ddot a + \dot a^2) + 3\dot a^2 - 2\dot a^2}{c^2} + 2k\Bigr]\tilde\gamma_{ij} .
$$

So

$$
R_{00} = -\frac{3}{c^2}\,\frac{\ddot a}{a}, \qquad R_{ij} = \frac{1}{c^2}\Bigl(\frac{\ddot a}{a} + 2H^2 + \frac{2kc^2}{a^2}\Bigr)g_{ij}, \qquad R = \frac{6}{c^2}\Bigl(\frac{\ddot a}{a} + H^2 + \frac{kc^2}{a^2}\Bigr).
$$ {#eq-flrw-ricci}

Isotropy restricts the matter as well. $T_{0i}$ would be a preferred vector and $T_{ij}$ can only be a multiple of $g_{ij}$, so $T_{\mu\nu}$ is that of a perfect fluid at rest, [[general-relativity/einstein-equation#eq-perfect-fluid]], whatever the matter consists of: $T_{00} = \rho c^2$, $T_{ij} = p\,g_{ij}$.

::: theorem The Friedmann equations {#thm-friedmann}
A spatially isotropic universe satisfies Einstein's equation with a cosmological constant, [[general-relativity/einstein-equation#eq-lambda]], if and only if

$$
H^2 = \frac{8\pi G}{3}\,\rho - \frac{kc^2}{a^2} + \frac{\Lambda c^2}{3}
$$ {#eq-friedmann}

and

$$
\frac{\ddot a}{a} = -\frac{4\pi G}{3}\Bigl(\rho + \frac{3p}{c^2}\Bigr) + \frac{\Lambda c^2}{3} .
$$ {#eq-acceleration}

They imply the **fluid equation**

$$
\dot\rho = -3H\Bigl(\rho + \frac{p}{c^2}\Bigr).
$$ {#eq-fluid}
:::

::: proof
From [[#eq-flrw-ricci]], $G_{00} = R_{00} + \tfrac12R = \frac{3}{c^2}(H^2 + kc^2/a^2)$: the second derivatives cancel, as they must in a constraint equation. The $00$ component, $G_{00} - \Lambda = \frac{8\pi G}{c^4}\rho c^2$, is [[#eq-friedmann]]. For the second equation use the trace-reversed form $R_{\mu\nu} = \frac{8\pi G}{c^4}(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}) + \Lambda g_{\mu\nu}$. With $T = -\rho c^2 + 3p$ its $00$ component is

$$
-\frac{3}{c^2}\,\frac{\ddot a}{a} = \frac{4\pi G}{c^4}\bigl(\rho c^2 + 3p\bigr) - \Lambda .
$$

By isotropy the $ij$ components are one equation. It is a combination of these two, because $g^{ij}R_{ij} = 2G_{00} - R_{00}$. The fluid equation is energy conservation, [[general-relativity/einstein-equation#eq-conservation]]. With [[#eq-flrw-gamma]],

$$
0 = \nabla_\mu T^{\mu0} = \partial_0(\rho c^2) + \Gamma^i{}_{i0}\,\rho c^2 + \Gamma^0{}_{ij}T^{ij} = \frac1c\bigl(\dot\rho c^2 + 3H\rho c^2 + 3Hp\bigr).
$$
:::

As long as $\dot a \neq 0$, any two of the three equations imply the third, apart from a constant of integration when [[#eq-friedmann]] is the one derived. For a static universe the condition matters: [[#eq-friedmann]] and [[#eq-fluid]] alone do not say that $\ddot a = 0$.

::: remark What the Newtonian argument got right
The [[gravitation/cosmology#thm-friedmann|Newtonian derivation]] in [[gravitation/cosmology]] found [[#eq-friedmann]] from the energy of a ball of matter. It works because a small ball can be described by Newton's theory, and by homogeneity every ball obeys the same equation as a small one. Three things were beyond it. The energy constant is the curvature of space. The density includes every form of energy. And pressure gravitates, with a weight that no Newtonian argument supplies.
:::

::: example Einstein's static universe {#ex-static}
In 1917 Einstein looked for a universe of dust that neither expands nor contracts. Find $\Lambda$ and the radius of space in terms of $\rho$. Evaluate them for the present mean density of matter, $2.69\times 10^{-27}\,\mathrm{kg/m^3}$. Is the solution stable?
::: solution
With $p = 0$, $\ddot a = 0$ requires $\Lambda c^2 = 4\pi G\rho$ by [[#eq-acceleration]]. Then [[#eq-friedmann]] with $H = 0$ gives $kc^2/a^2 = \tfrac{8\pi G}{3}\rho + \tfrac{4\pi G}{3}\rho = 4\pi G\rho$. So $k/a^2 = \Lambda$: space is a three-sphere of radius $\Lambda^{-1/2}$. Numerically

$$
\Lambda = \frac{4\pi G\rho}{c^2} = 2.51\times 10^{-53}\,\mathrm{m^{-2}}, \qquad \Lambda^{-1/2} = 2.0\times 10^{26}\,\mathrm{m} = 21\ \text{billion light years}.
$$

Now set $a = 1 + \delta$ with $\delta \ll 1$, normalised to the static value. Dust dilutes as $\rho(1 - 3\delta)$ and [[#eq-acceleration]] becomes

$$
\ddot\delta = -\frac{4\pi G\rho}{3}(1 - 3\delta) + \frac{\Lambda c^2}{3} = 4\pi G\rho\,\delta = \Lambda c^2\,\delta .
$$

The solution grows as $\exp(\sqrt\Lambda\,ct)$, by a factor $e$ in $21$ billion years. A slightly larger universe expands for ever and a slightly smaller one collapses. Eddington pointed this out in 1930, when the expansion was already known from observation.
:::
:::

::: widget expansion
Om: 0.31
OL: 0.69
Or: 0
caption: The solutions of [[#eq-friedmann]] as histories $a(t)$, with the present densities as controls. Start near our universe, then set $\Omega_\Lambda = 0$ and raise $\Omega_m$ above $1$ (or drag the point in the plane of densities): the curve turns over and the universe ends in a collapse. Raise $\Omega_\Lambda$ instead and the end is always exponential growth. For large enough $\Omega_\Lambda$ the past changes too: the curve no longer comes from $a = 0$ but from a contraction and a bounce. On the border of that region the past approaches the static universe of [[#ex-static]].
:::

## Was there a beginning? {#singularity}

Suppose $\Lambda = 0$ and $\rho + 3p/c^2 \geq 0$. Then $\ddot a \leq 0$, and the graph of $a(t)$ lies below its tangent at the present moment. The tangent reaches zero at a time $1/H_0$ ago, so $a$ reached zero more recently than that, and by [[#eq-fluid]] the density, if there is any matter at all, was infinite there. One could hope that this is an artefact of perfect symmetry, that in a lumpy universe the matter misses itself in the past, as billiard balls run backwards need not collide in one point. Hawking showed that it is not.

The tool is the timelike version of Raychaudhuri's equation [[general-relativity/horizons#eq-raychaudhuri]]. Take freely falling observers whose worldlines are orthogonal to a slice $\Sigma$, with $B_{\mu\nu} = \nabla_\nu u_\mu$ symmetric and expansion $\theta = \nabla_\mu u^\mu$. The commutator [[general-relativity/curvature#eq-commutator]] gives $u^\nu\nabla_\nu\nabla_\mu u^\mu = u^\nu\nabla_\mu\nabla_\nu u^\mu - R_{\mu\nu}u^\mu u^\nu$, and since $u^\nu\nabla_\nu u^\mu = 0$ the first term is $-B_{\mu\nu}B^{\mu\nu}$. A symmetric $3\times3$ matrix with trace $\theta$ satisfies $B_{\mu\nu}B^{\mu\nu} \geq \tfrac13\theta^2$, so

$$
\deriv{\theta}{\tau} = -B_{\mu\nu}B^{\mu\nu} - R_{\mu\nu}u^\mu u^\nu \leq -\tfrac13\theta^2 \quad\text{if}\quad R_{\mu\nu}u^\mu u^\nu \geq 0 .
$$ {#eq-timelike-raychaudhuri}

By Einstein's equation the condition on the right, required for every timelike vector, is the strong energy condition ([[general-relativity/einstein-equation#def-energy-conditions]]). For a fluid it says $\rho + 3p/c^2 \geq 0$ and $\rho + p/c^2 \geq 0$.

::: theorem Hawking's singularity theorem {#thm-hawking}
Let a spacetime be globally hyperbolic, with $R_{\mu\nu}t^\mu t^\nu \geq 0$ for all timelike $t^\mu$. If on a Cauchy surface $\Sigma$ the observers orthogonal to it have $\theta \geq \theta_0 > 0$ everywhere, then no past-directed timelike curve starting on $\Sigma$ has a proper time longer than $3/\theta_0$.
:::

::: proof
(Sketch; the full proof is in Wald (1984), §9.5.) From [[#eq-timelike-raychaudhuri]], $\dd(1/\theta)/\dd\tau \geq \tfrac13$. Going into the past, $1/\theta$ falls from at most $1/\theta_0$ to zero within a proper time $3/\theta_0$, where neighbouring geodesics meet in a focal point. Beyond a focal point a geodesic is no longer the longest curve back to $\Sigma$. But in a globally hyperbolic spacetime every event $q$ to the past of $\Sigma$ is joined to $\Sigma$ by a longest timelike curve, and this must be a geodesic orthogonal to $\Sigma$ without focal points. So no event lies further back than $3/\theta_0$.
:::

No symmetry is assumed, only expansion everywhere on one slice. For the uniform universe $\theta = 3H$, and the bound is $1/H_0 = 14.5$ billion years. The theorem says that worldlines end, not what happens there. It also names its own way out: a period in which $\rho + 3p/c^2 < 0$. The present universe is in such a period, but that began only at $z = 0.63$ and does not help the past. An early one is another matter, as we shall see in [[#inflation]].

## Freely moving particles {#motion}

Light from distant galaxies is redshifted, and freely moving matter slows down. Both follow from one property of the metric. Define **conformal time** by $\dd\eta = \dd t/a(t)$. Then

$$
\dd s^2 = a(\eta)^2\bigl[-c^2\dd\eta^2 + \dd\chi^2 + S_k(\chi)^2\,\dd\Omega^2\bigr],
$$ {#eq-conformal}

a time-dependent factor times a static metric. For the metric in brackets $\partial_\eta$ is a Killing vector. For the full metric it is not, since $\partial_\eta g_{\mu\nu} = 2(a'/a)g_{\mu\nu}$ with $a' = \dd a/\dd\eta$. In covariant form

$$
\nabla_\mu K_\nu + \nabla_\nu K_\mu = 2\psi\,g_{\mu\nu}, \qquad K = \partial_\eta, \quad \psi = a'/a .
$$ {#eq-conformal-killing}

A vector field with this property is a **conformal Killing vector**. For light it is as good as a Killing vector.

::: proposition Momentum in an expanding universe {#prop-redshift}
(a) The energy of a photon measured by comoving observers falls as $1/a$, so $1 + z = a_{\mathrm{rec}}/a_{\mathrm{em}}$. (b) The momentum of a freely moving massive particle, measured by comoving observers, also falls as $1/a$.
:::

::: proof
(a) Along an affinely parametrised null geodesic with tangent $p^\mu$,

$$
\deriv{}{\lambda}(K_\mu p^\mu) = p^\mu p^\nu\nabla_\nu K_\mu = \psi\,g_{\mu\nu}p^\mu p^\nu = 0 .
$$

Now $\partial_\eta = a\,\partial_t$, so $K^\mu = a\,u^\mu$, and the conserved quantity is $-K_\mu p^\mu = a\,(-u_\mu p^\mu) = aE$.

(b) Put the origin on the particle's path. By isotropy it then moves radially. The component $p_\chi$ changes along a geodesic as $\dd p_\chi/\dd\lambda = \tfrac12(\partial_\chi g_{\alpha\beta})p^\alpha p^\beta$, and the only components that depend on $\chi$ are $g_{\theta\theta}$ and $g_{\phi\phi}$, which are multiplied by $p^\theta = p^\phi = 0$. So $p_\chi = a^2p^\chi$ is constant. The momentum that a comoving observer measures is $\sqrt{g_{\chi\chi}}\,p^\chi = p_\chi/a$.
:::

Part (b) covers part (a) for photons. It also shows that nothing drags the particle. It keeps moving inertially, and arrives among observers who recede from its starting point and are themselves moving in its direction.

::: example When did the relic neutrinos slow down? {#ex-neutrino}
The cosmic neutrinos decoupled when they were relativistic, and today have the momentum distribution that belongs to $T_\nu = 1.945\,\mathrm{K}$, with mean momentum $3.15\,k_BT_\nu/c$. For a species of mass $0.05\,\mathrm{eV}/c^2$ find the typical speed today and the redshift at which it stopped being relativistic, $p = mc$.
::: solution
Today $k_BT_\nu = 1.676\times 10^{-4}\,\mathrm{eV}$, so $pc = 5.28\times 10^{-4}\,\mathrm{eV}$, about one hundredth of $mc^2$. The speed is $v/c = pc/\sqrt{(pc)^2 + (mc^2)^2} = 0.0106$, that is $3.2\times 10^3\,\mathrm{km/s}$.

By [[#prop-redshift]] the momentum was larger by $1 + z$ in the past, so $p = mc$ at $1 + z = 0.05/(5.28\times 10^{-4}) = 95$. Before that these neutrinos counted as radiation, and since then as matter. They are still too fast to be held by galaxies, which is why they cannot be the dark matter there.
:::
:::

## Horizons {#horizons}

In [[#eq-conformal]] the factor $a^2$ cancels from $\dd s^2 = 0$. Radial light rays are straight lines at $45^\circ$ in the plane of $\chi$ and $c\eta$, whatever $a(t)$ does. All questions about who can signal to whom reduce to one: how much conformal time is there?

::: definition Particle horizon and event horizon {#def-horizons}
For a comoving observer at cosmic time $t$, the comoving distances to the particle horizon and to the event horizon are

$$
\chi_{\mathrm p}(t) = c\int_0^t\frac{\dd t'}{a(t')}, \qquad \chi_{\mathrm e}(t) = c\int_t^\infty\frac{\dd t'}{a(t')} .
$$ {#eq-horizons}

Signals sent since the beginning have reached her from comoving distances up to $\chi_{\mathrm p}$. Signals sent now, at $t$, will reach her at some time in the future if they start within $\chi_{\mathrm e}$. Multiplied by $a(t)$ these are proper distances. A horizon does not exist if its integral diverges.
:::

::: proposition Which universes have horizons {#prop-which}
In a flat universe with one fluid, $p = w\rho c^2$ with constant $w > -1$, the particle horizon exists if and only if $w > -\tfrac13$, and then

$$
\chi_{\mathrm p} = \frac{2}{1 + 3w}\,\frac{c}{aH} .
$$

The event horizon exists if and only if $w < -\tfrac13$.
:::

::: proof
[[#eq-fluid]] gives $\rho \propto a^{-3(1+w)}$ and so $aH = H_1a^{-(1+3w)/2}$ with a constant $H_1$. Since $\dd t/a = \dd a/(a^2H)$,

$$
\int\frac{c\,\dd t}{a} = \frac{c}{H_1}\int a^{(1+3w)/2}\,\frac{\dd a}{a} = \frac{2}{1 + 3w}\,\frac{c}{H_1}\,a^{(1+3w)/2} = \frac{2}{1 + 3w}\,\frac{c}{aH} .
$$

For $w > -\tfrac13$ this vanishes as $a \to 0$ and grows without limit as $a \to \infty$; for $w < -\tfrac13$ it is the other way round. At $w = -\tfrac13$ the integral is logarithmic and diverges at both ends.
:::

By [[#eq-acceleration]], $w = -\tfrac13$ is also the border between deceleration and acceleration. A decelerating universe hides its past from us. An accelerating one will hide its future.

::: warning The Hubble sphere is not a horizon
The distance $c/H$, where the recession speed equals $c$, is a rate and not a causal boundary. We receive light today from galaxies that have been outside our Hubble sphere at all times: in the matter era the sphere grew in comoving terms and overtook light that had at first been carried away from us. Only the integrals [[#eq-horizons]] know about the whole history.
:::

::: example Who can still be reached? {#ex-reach}
For the Planck model compute both horizons today. To which redshift can a message sent now still travel, and when was the last chance to reach a galaxy seen at $z = 3$?
::: solution
Write $a = 1/(1 + z)$ and $\dd t/a = \dd a/(a^2H)$. Numerically

$$
\chi_{\mathrm p} = \frac{c}{H_0}\int_0^1\frac{\dd a}{\sqrt{\Omega_{r,0} + \Omega_{m,0}a + \Omega_{\Lambda,0}a^4}} = 4448\,\mathrm{Mpc}\times 3.180 = 14.1\,\mathrm{Gpc},
$$

$46.1$ billion light years. The same integral from $1$ to $\infty$ is $1.150$, so $\chi_{\mathrm e} = 5.11\,\mathrm{Gpc}$, or $16.7$ billion light years. The comoving distance $\chi(z)$ equals this at $z = 1.87$. Galaxies beyond that redshift, which make up $95\%$ of the volume we can see, are out of reach for good.

A galaxy at $z = 3$ has $\chi = 6.50\,\mathrm{Gpc}$, or $21.2$ billion light years. It was on our event horizon when $\chi_{\mathrm e}(t) = 6.50\,\mathrm{Gpc}$, which was at $a = 0.746$, or $3.9$ billion years ago. This answers the question at the start. There is a finite amount of conformal time left, $16.7$ billion years of it, and the message covers one comoving light year per year of conformal time. We shall go on seeing the galaxy, ever redder and dimmer, as it was before it crossed.
:::
:::

::: widget plot
f: 14.507*sum(2*(k - 0.5)/100*10^x/100/sqrt(9.2e-5 + 0.315*((k - 0.5)/100)^2*10^x + 0.685*(((k - 0.5)/100)^2*10^x)^4), k, 1, 100); 62.81 - 14.507*sum(2*(k - 0.5)/100*10^x/100/sqrt(9.2e-5 + 0.315*((k - 0.5)/100)^2*10^x + 0.685*(((k - 0.5)/100)^2*10^x)^4), k, 1, 100); 14.507/(10^x*sqrt(9.2e-5*10^(-4*x) + 0.315*10^(-3*x) + 0.685))
x: -4, 1.5
y: 0, 66
labels: particle horizon $\chi_{\mathrm p}$; event horizon $\chi_{\mathrm e}$; Hubble radius $c/aH$
caption: Comoving distances in billions of light years against $\log_{10}a$ for the Planck model. Today is $x = 0$: read off $46.1$, $16.7$ and $14.5$. The first two curves add up to $62.8$ at all times, the total conformal time of this universe. The Hubble radius grows as long as the expansion decelerates, has its maximum of $16.5$ at $x = -0.21$, where the acceleration began, and then shrinks. The microwave background was released at $x = -3.04$, where the particle horizon was only $0.9$.
:::

### Penrose diagrams of a universe

For $k = 0$ the bracket in [[#eq-conformal]] is Minkowski space, so the Penrose diagram ([[general-relativity/horizons#def-penrose-diagram]]) of a flat universe is a piece of the triangle that represents Minkowski space. The range of $\eta$ decides which piece.

| Flat universe | Conformal time | Begins at | Ends at | Horizons |
|---|---|---|---|---|
| matter and radiation | $0 < \eta < \infty$ | a spacelike singularity | future null infinity | particle |
| matter, radiation and $\Lambda$ | $0 < \eta < 62.8\,\mathrm{Gyr}$ | a spacelike singularity | a spacelike future infinity | both |
| $\Lambda$ only | $-\infty < \eta < 0$ | a null surface, not singular | a spacelike future infinity | event |

The Big Bang is a horizontal line and not a point. Every comoving observer starts at a different place on it, and at first their past light cones, cut off by the line, do not overlap. An infinite future is a horizontal line too if $\Lambda > 0$: each observer ends at a different point of it, and the past light cone of that point is her event horizon.

::: quiz
A universe contains only radiation. As time goes on, what does a comoving observer find?
- [ ] An event horizon that closes in on her.
- [x] A growing number of galaxies in view, and every one of them can be reached by a signal sent now.
- [ ] No horizon of any kind.
- [ ] A fixed set of visible galaxies, because comoving distances do not change.
::: solution
For $w = \tfrac13$, [[#prop-which]] gives a particle horizon $\chi_{\mathrm p} = c/aH \propto a$, which grows without limit, and no event horizon. More and more of the universe comes into view. In our own universe the first statement will hold in the far future.
:::
:::

## De Sitter space {#de-sitter}

As matter dilutes, a universe with $\Lambda > 0$ approaches a vacuum. The solution of $G_{\mu\nu} + \Lambda g_{\mu\nu} = 0$ with the greatest possible symmetry can be described without coordinates. In five-dimensional Minkowski space with $\dd s^2 = -\dd X_0^2 + \dd X_1^2 + \dots + \dd X_4^2$ take the hyperboloid

$$
-X_0^2 + X_1^2 + X_2^2 + X_3^2 + X_4^2 = \ell^2, \qquad \ell = \sqrt{\frac3\Lambda} .
$$ {#eq-de-sitter}

This is **de Sitter space**. The Lorentz transformations of the five coordinates map it to itself and can carry any point of it to any other. There are ten of them, as many as Minkowski space has symmetries, and the most a four-dimensional spacetime can have. The curvature therefore has the form $R_{\mu\nu\rho\sigma} = K(g_{\mu\rho}g_{\nu\sigma} - g_{\mu\sigma}g_{\nu\rho})$ with constant $K$, and $R_{\mu\nu} = 3Kg_{\mu\nu}$. Vacuum with $\Lambda$ requires $R_{\mu\nu} = \Lambda g_{\mu\nu}$. We shall find $K = 1/\ell^2$, which gives $\Lambda = 3/\ell^2$.

Different families of observers in this one spacetime give it very different looks.

::: proposition Three pictures of de Sitter space {#prop-slicings}
On the hyperboloid, with unit vectors $n_a$ in four and $n_i$ in three dimensions,

1. $X_0 = \ell\sinh(ct/\ell)$, $X_a = \ell\cosh(ct/\ell)\,n_a$ gives the closed form

$$
\dd s^2 = -c^2\dd t^2 + \ell^2\cosh^2\frac{ct}{\ell}\,\bigl(\dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr);
$$ {#eq-ds-closed}

2. $X_0 + X_4 = \ell e^{ct/\ell}$, $X_i = e^{ct/\ell}x_i$ gives the flat form

$$
\dd s^2 = -c^2\dd t^2 + e^{2ct/\ell}\,\bigl(\dd x^2 + \dd y^2 + \dd z^2\bigr);
$$ {#eq-ds-flat}

3. $X_0 = \sqrt{\ell^2 - r^2}\sinh(ct/\ell)$, $X_4 = \sqrt{\ell^2 - r^2}\cosh(ct/\ell)$, $X_i = rn_i$ gives the static form

$$
\dd s^2 = -\Bigl(1 - \frac{r^2}{\ell^2}\Bigr)c^2\dd t^2 + \Bigl(1 - \frac{r^2}{\ell^2}\Bigr)^{-1}\dd r^2 + r^2\,\dd\Omega^2 .
$$ {#eq-ds-static}

The time $t$ is a different coordinate in each case.
:::

::: proof
In the first case $\dd X_0 = \cosh(ct/\ell)\,c\,\dd t$, and $\dd X_a\dd X_a = \sinh^2(ct/\ell)\,c^2\dd t^2 + \ell^2\cosh^2(ct/\ell)\,\dd n_a\dd n_a$, because $n_a\dd n_a = 0$. The metric $\dd n_a\dd n_a$ is that of the unit three-sphere.

In the second case put $s = ct/\ell$. The constraint reads $(X_4 + X_0)(X_4 - X_0) = \ell^2 - e^{2s}\mathbf x^2$, so $X_4 - X_0 = \ell e^{-s} - e^s\mathbf x^2/\ell$. Then

$$
\dd X_4^2 - \dd X_0^2 = \dd(X_4 + X_0)\,\dd(X_4 - X_0) = -\ell^2\dd s^2 - e^{2s}\bigl(\mathbf x^2\dd s^2 + 2\,\mathbf x\cdot\dd\mathbf x\,\dd s\bigr),
$$

while $\dd X_i\dd X_i = e^{2s}(\dd\mathbf x^2 + 2\,\mathbf x\cdot\dd\mathbf x\,\dd s + \mathbf x^2\dd s^2)$. The sum is $-\ell^2\dd s^2 + e^{2s}\dd\mathbf x^2$.

In the third case put $q = \sqrt{\ell^2 - r^2}$, so $\dd q = -r\,\dd r/q$. Then $\dd X_4^2 - \dd X_0^2 = \dd q^2 - q^2\dd s^2$ and $\dd X_i\dd X_i = \dd r^2 + r^2\dd\Omega^2$, and $\dd q^2 + \dd r^2 = \ell^2\dd r^2/(\ell^2 - r^2)$.
:::

In the flat form $a = e^{ct/\ell}$, so $R^i{}_{0j0} = -(\ddot a/c^2a)\delta^i_j = -\delta^i_j/\ell^2$. The maximally symmetric form gives $K\delta^i_jg_{00} = -K\delta^i_j$. Hence $K = 1/\ell^2$, as claimed.

So the same spacetime is a closed universe that contracts, bounces and expands; a flat universe that expands exponentially for ever; and a space that does not expand at all. There is an open form as well, with $a \propto \sinh(ct/\ell)$. The closed, flat and open forms solve [[#eq-friedmann]] with $\rho = 0$ and $k > 0$, $k = 0$ and $k < 0$. Without matter nobody's motion is distinguished, and "expansion" is a property of the chosen observers.

The flat form covers only half of the hyperboloid, $X_0 + X_4 > 0$, and the static form a quarter of it, $X_4 > \abs{X_0}$. To see how they fit together, define $T$ by $\cosh(ct/\ell) = 1/\cos T$ in [[#eq-ds-closed]]. Then

$$
\dd s^2 = \frac{\ell^2}{\cos^2T}\bigl(-\dd T^2 + \dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr), \qquad -\tfrac\pi2 < T < \tfrac\pi2, \quad 0 \leq \chi \leq \pi .
$$ {#eq-ds-conformal}

The Penrose diagram is a square.

::: widget plot
f: acos(min(1, sin(x)/r) + 2*heaviside(sin(x) - 1.02*r) + 2*heaviside(x - pi/2)) + 0*sqrt(x*(pi - x)); atan(exp(s)) - asin(cos(x)/sqrt(1 + exp(2*s))) + 0*sqrt(x*(pi - x)); x - pi/2 + 0*sqrt(x*(pi - x)); pi/2 - x + 0*sqrt(x*(pi - x)); -acos(min(1, sin(x)/r) + 2*heaviside(sin(x) - 1.02*r) + 2*heaviside(x - pi/2)) + 0*sqrt(x*(pi - x))
x: 0, pi
y: -pi/2, pi/2
equal: true
piticks: true
sliders: s=0:-3:3:0.1; r=0.6:0.1:0.95:0.05
labels: static observer at $r$; flat slice at $t = s\ell/c$; past horizon; future horizon
caption: The Penrose diagram of de Sitter space, $T$ upwards and $\chi$ to the right. We live on the left edge, $\chi = 0$; light moves at $45^\circ$. The top edge is the infinite future. The two diagonals are our horizons, and the triangle between them and the left edge is the static patch. Raise $r$ towards $1$ (in units of $\ell$): the worldline of an observer who keeps a fixed distance from us bends out to the diagonals. Lower $s$: the slices of the flat form crowd against the past horizon and never go below it. The lower right half of the square is missing from the flat picture.
:::

A comoving observer at the origin of [[#eq-ds-flat]] has an event horizon at the proper distance $e^{ct/\ell}\,c\int_t^\infty e^{-ct'/\ell}\dd t' = \ell$, which never changes. In [[#eq-ds-static]] it is the surface $r = \ell$, where the Killing vector $\partial_t$ becomes null: a Killing horizon like that of a black hole, but seen from the inside. For a metric with $g_{tt} = -f(r)c^2$ and $g_{rr} = 1/f$ the surface gravity, defined in [[general-relativity/horizons#def-killing-horizon]] and [[general-relativity/horizons#eq-surface-gravity]], is $\tfrac12c^2\abs{f'}$, here $\kappa = c^2/\ell$. The reasoning that gives a black hole its temperature, [[general-relativity/rotating-black-holes#eq-hawking-kerr]], applies unchanged:

$$
T_{\mathrm{dS}} = \frac{\hbar\kappa}{2\pi ck_B} = \frac{\hbar c}{2\pi k_B\ell} .
$$ {#eq-ds-temperature}

::: example The far future {#ex-far-future}
Find $\ell$, the time in which distances grow by a factor $e$, and the temperature of the horizon in the final state of our universe.
::: solution
When only $\Lambda$ is left, $H = c/\ell = H_0\sqrt{\Omega_{\Lambda,0}}$. With $1/H_0 = 14.51$ billion years, $\ell/c = 14.51/0.8276 = 17.5$ billion years, so $\ell = 17.5$ billion light years, or $1.66\times 10^{26}\,\mathrm{m}$. Distances grow by $e$ in every $17.5$ billion years. From [[#eq-ds-temperature]]

$$
T_{\mathrm{dS}} = \frac{1.055\times 10^{-34}\times 2.998\times 10^8}{2\pi\times 1.381\times 10^{-23}\times 1.66\times 10^{26}}\,\mathrm{K} = 2.2\times 10^{-30}\,\mathrm{K}.
$$

The typical wavelength of this radiation is longer than the horizon is wide. Clusters of galaxies that are bound today will still be bound, each alone inside its horizon.
:::
:::

::: remark Anti-de Sitter space
For $\Lambda < 0$ replace $\ell^2$ by $-\ell^2$ in [[#eq-ds-static]]. The result, **anti-de Sitter space**, has constant negative curvature and no horizon. Its boundary at $r \to \infty$ is timelike, and light reaches it and returns in the finite proper time $\pi\ell/c$ of an observer at the centre. It behaves like a box. It does not describe our universe, but it is the setting of the holographic correspondence between gravity in the box and a quantum field theory on its boundary, proposed by Juan Maldacena in 1997.
:::

## Two puzzles and inflation {#inflation}

### The horizon problem

::: example Patches on the sky {#ex-patches}
In the Planck model, followed back to $t = 0$, what angle does the particle horizon at last scattering, $z = 1090$, subtend on our sky? How many separate patches are there?
::: solution
The integral of [[#ex-reach]] up to $a = 1/1091$ gives $\chi_{\mathrm p} = 280\,\mathrm{Mpc}$. The last-scattering surface is at $\chi = 13\,860\,\mathrm{Mpc}$. The angle is $280/13\,860 = 0.0202\,\mathrm{rad} = 1.2^\circ$. A disc of that radius has solid angle $\pi(0.0202)^2$, and the sky holds $4\pi/\pi(0.0202)^2 \approx 10^4$ of them. Two points more than $2.3^\circ$ apart had no common past at all. The sky should be a patchwork of ten thousand unrelated temperatures.
:::
:::

### The flatness problem

::: theorem Flatness is unstable {#thm-flatness}
Let $\Omega = 8\pi G\rho/3H^2$, with $\Lambda$ counted as part of $\rho$, and $w = p/\rho c^2$. Then

$$
\deriv{\ln\abs{\Omega - 1}}{\ln a} = (1 + 3w)\,\Omega .
$$ {#eq-flatness}

A small deviation from $\Omega = 1$ grows if the expansion decelerates and dies away if it accelerates.
:::

::: proof
[[#eq-friedmann]] divided by $H^2$ says $\Omega - 1 = kc^2/(aH)^2 = kc^2/\dot a^2$. So $\dd\ln\abs{\Omega - 1} = -2\,\dd\ln\abs{\dot a}$. Since $\dd\ln a = H\,\dd t$ and by [[#eq-acceleration]],

$$
\deriv{\ln\abs{\dot a}}{\ln a} = \frac{\ddot a}{\dot aH} = \frac{\ddot a/a}{H^2} = -\frac{4\pi G\rho(1 + 3w)}{3H^2} = -\tfrac12(1 + 3w)\,\Omega .
$$
:::

In the radiation era the deviation grows as $a^2$ and in the matter era as $a$. Today $\abs{\Omega - 1}$ is below about $0.002$. One second after the beginning it must have been below $10^{-18}$ ([[#exr-flat]]).

### One cure for both

Both puzzles involve the comoving Hubble radius $c/aH = c/\dot a$. From the first second until the recent onset of acceleration it has grown, so that ever larger regions came into contact, and $\abs{\Omega - 1} \propto (c/aH)^2$ grew with it. Suppose that it was once shrinking, $\ddot a > 0$. This is **inflation**. By [[#prop-which]] the integral for $\chi_{\mathrm p}$ is then dominated by its early part, and a region much larger than what we see today can have been in contact before. By [[#thm-flatness]] curvature is driven to zero. In the conformal picture inflation adds time below the line $\eta = 0$ of the Big Bang.

::: example How much inflation is needed? {#ex-efolds}
Suppose that $H$ is nearly constant during inflation and that at its end the energy density, $(10^{16}\,\mathrm{GeV})^4/(\hbar c)^3 = 2.1\times 10^{101}\,\mathrm{J/m^3}$, turns into radiation. By what factor must $a$ grow for the present Hubble radius to have been inside the Hubble radius when inflation began?
::: solution
We need $a_iH_i \leq a_0H_0$ at the start. With constant $H$ the number of **e-folds** is $N = \ln(a_e/a_i) = \ln(a_eH_e/a_iH_i) \geq \ln(a_eH_e/a_0H_0)$.

Radiation dilutes as $a^{-4}$ and today has $\rho_{r,0}c^2 = 7.05\times 10^{-14}\,\mathrm{J/m^3}$. Ignoring the changes in the number of particle species, $a_e = (7.05\times 10^{-14}/2.1\times 10^{101})^{1/4} = 2.4\times 10^{-29}$. In the radiation era $H = H_0\sqrt{\Omega_{r,0}}\,a^{-2}$, so

$$
\frac{a_eH_e}{a_0H_0} = \frac{\sqrt{\Omega_{r,0}}}{a_e} = \frac{9.6\times 10^{-3}}{2.4\times 10^{-29}} = 4.0\times 10^{26}, \qquad N \geq 61 .
$$

The result depends only logarithmically on the energy scale: at $10^3\,\mathrm{GeV}$ one needs $31$. With $N$ larger by $5$, the curvature that is left today is smaller by $e^{-10}$, which is why inflation predicts $\Omega = 1$ to high accuracy.
:::
:::

### A scalar field that rolls slowly

Inflation needs $p < -\tfrac13\rho c^2$, and it has to end, which a true cosmological constant would not allow. A scalar field $\varphi$ with potential energy density $V(\varphi)$ can do both. From the Lagrangian $\mathcal L = -\tfrac12g^{\mu\nu}\partial_\mu\varphi\,\partial_\nu\varphi - V$ the rule [[general-relativity/einstein-equation#eq-stress-from-action]] gives $T_{\mu\nu} = \partial_\mu\varphi\,\partial_\nu\varphi + g_{\mu\nu}\mathcal L$. For a uniform field

$$
\rho c^2 = \frac{\dot\varphi^2}{2c^2} + V, \qquad p = \frac{\dot\varphi^2}{2c^2} - V .
$$

Put this in [[#eq-fluid]] and divide by $\dot\varphi/c^2$:

$$
\ddot\varphi + 3H\dot\varphi + c^2V'(\varphi) = 0 ,
$$ {#eq-klein-gordon}

the equation of a ball that rolls in the potential $V$ with friction $3H$. Since $\rho c^2 + 3p = 2(\dot\varphi^2/c^2 - V)$, the expansion accelerates as long as $\dot\varphi^2 < c^2V$. If friction is strong, the field soon reaches a terminal velocity at which $\ddot\varphi$ and the kinetic energy are negligible. This is **slow roll**:

$$
3H\dot\varphi \approx -c^2V', \qquad H^2 \approx \frac{8\pi G}{3c^2}\,V .
$$ {#eq-slow-roll}

::: proposition Conditions for slow roll {#prop-slow-roll}
Let $\varphi_{\mathrm P}^2 = c^4/8\pi G$. In the approximation [[#eq-slow-roll]],

$$
\eps \equiv -\frac{\dot H}{H^2} = \frac{\varphi_{\mathrm P}^2}{2}\Bigl(\frac{V'}{V}\Bigr)^2, \qquad N = \int H\,\dd t = \frac{1}{\varphi_{\mathrm P}^2}\int_{\varphi_e}^{\varphi_i}\frac{V}{V'}\,\dd\varphi .
$$ {#eq-efolds}

Inflation lasts while $\eps < 1$. The approximation is consistent if $\eps \ll 1$ and $\varphi_{\mathrm P}^2\abs{V''/V} \ll 1$.
:::

::: proof
From $\ddot a/a = \dot H + H^2 = H^2(1 - \eps)$, acceleration means $\eps < 1$. The time derivative of [[#eq-friedmann]] with [[#eq-fluid]] is $\dot H = -4\pi G(\rho + p/c^2) = -4\pi G\dot\varphi^2/c^4$ for $k = 0$. Insert $\dot\varphi = -c^2V'/3H$ and then $H^2$ twice:

$$
\eps = \frac{4\pi GV'^2}{9H^4} = \frac{4\pi GV'^2}{9}\cdot\frac{9c^4}{64\pi^2G^2V^2} = \frac{c^4}{16\pi G}\Bigl(\frac{V'}{V}\Bigr)^2 .
$$

For the e-folds, $\dd N = H\,\dd t = (H/\dot\varphi)\,\dd\varphi = -(3H^2/c^2V')\,\dd\varphi = -(V/\varphi_{\mathrm P}^2V')\,\dd\varphi$. Finally, $\dot\varphi^2/2c^2V = \eps/3$, and differentiating $3H\dot\varphi = -c^2V'$ gives $\ddot\varphi/3H\dot\varphi = \tfrac13(\eps - \varphi_{\mathrm P}^2V''/V)$, so both neglected terms are small under the stated conditions.
:::

For $V \propto \varphi^2$, $\eps = 2\varphi_{\mathrm P}^2/\varphi^2$, inflation ends at $\varphi_e = \sqrt2\,\varphi_{\mathrm P}$, and $N = (\varphi_i^2 - \varphi_e^2)/4\varphi_{\mathrm P}^2$. Sixty e-folds need $\varphi_i = 15.6\,\varphi_{\mathrm P}$. Integrating [[#eq-klein-gordon]] numerically from that value gives $61.4$, so slow roll is a good guide.

The strongest argument for inflation came as a surprise. Quantum fluctuations of $\varphi$, of the kind that give de Sitter space its temperature, are stretched beyond the Hubble radius and become variations in density with nearly the same strength on all scales. The microwave background shows just such a spectrum, with a slight tilt of the size that slow roll gives. Inflation should also have made gravitational waves, in proportion to $\eps$. They have not been seen, and the limits already exclude $V \propto \varphi^2$. What the field was, and what came before, is not known.

::: quiz
During inflation a region contracts in one sense and expands in another. Which statements are correct? (More than one may be.)
- [x] The proper distance between two comoving points grows by at least $e^{60}$.
- [x] The comoving Hubble radius $c/aH$ shrinks.
- [ ] The proper Hubble radius $c/H$ shrinks by $e^{60}$.
- [x] Two comoving points separated by the Hubble radius $c/H$ at the start can no longer exchange signals at the end.
::: solution
$H$ is almost constant, so $c/H$ hardly changes and $c/aH$ falls as $1/a$. Comoving points are carried across the fixed distance $c/H$, just as galaxies will be in the far future. After inflation the comoving Hubble radius grows again, and they come back into contact. Regions seen on opposite sides of our sky are such old acquaintances.
:::
:::

::: history From de Sitter's world to inflation
Willem de Sitter found the vacuum solution in 1917, and for years it was debated in its static form, with the "horizon" at $r = \ell$ taken by some for a singularity or a belt of hidden matter. Georges Lemaître rewrote it in the flat, expanding form in 1925, and Howard Robertson independently in 1928. Robertson and Arthur Walker showed in 1935–36 that [[#eq-flrw]] follows from symmetry alone, without Einstein's equation. Hawking proved his first cosmological singularity theorems in 1965–67, and the general version with Penrose in 1970. The notions of particle and event horizon were sorted out by Wolfgang Rindler in 1956.

In 1977 Gary Gibbons and Hawking found the temperature of the de Sitter horizon. Alexei Starobinsky proposed in 1980 that the universe began in a de Sitter phase, and Alan Guth in 1981 saw that such a phase would solve the horizon and flatness problems, and gave it its name. His version ended badly, in a froth of bubbles. Andrei Linde, and independently Andreas Albrecht and Paul Steinhardt, replaced it in 1982 by a field that rolls slowly. Viatcheslav Mukhanov and Gennady Chibisov had by then, in 1981, calculated the fluctuations.
:::

## Where this leads {#leads}

The uniform universe is a background. Small density contrasts $\delta$ in matter grow on it, according to $\ddot\delta + 2H\dot\delta = 4\pi G\rho_m\delta$ on scales well inside the Hubble radius; in the matter era $\delta \propto a$, and after $\Lambda$ takes over growth stops. That equation starts the theory of galaxies and of the microwave background, for which see Mukhanov, *Physical Foundations of Cosmology* (2005), or Dodelson and Schmidt, *Modern Cosmology* (2020). Waves on this background obey the equations of [[general-relativity/gravitational-radiation]] with an extra friction term. The observations are in [[gravitation/cosmology]], and the particle physics that an inflaton would have to extend is in [[particles/standard-model]].

::: summary
- Isotropy around every comoving observer forces free fall, a common time, a common expansion rate and slices of constant curvature: the FLRW metric [[#eq-flrw]], with one function $a(t)$ and one constant $k$.
- Einstein's equation gives $H^2 = \tfrac{8\pi G}{3}\rho - kc^2/a^2 + \Lambda c^2/3$ and $\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3p/c^2) + \Lambda c^2/3$; conservation gives $\dot\rho = -3H(\rho + p/c^2)$.
- If the strong energy condition holds, a universe that expands everywhere is at most $3/\theta_0$ old along any worldline (Hawking), with or without symmetry.
- The metric is $a^2(\eta)$ times a static one. This gives the redshift, the decay of momenta as $1/a$, and light rays at $45^\circ$.
- A finite conformal past means a particle horizon ($46.1$ billion light years today), a finite conformal future an event horizon ($16.7$). Decelerating universes have the first, accelerating ones the second; ours has both.
- De Sitter space is a hyperboloid with $\ell = \sqrt{3/\Lambda}$. It can be sliced as a closed, a flat or a static world, and every observer has a horizon at $\ell$ with temperature $\hbar c/2\pi k_B\ell$.
- Deceleration makes flatness unstable and leaves $10^4$ unconnected patches on the microwave sky. Some $60$ e-folds of accelerated expansion, driven by a slowly rolling field, would cure both.
:::

## Exercises {#exercises}

::: exercise The size of a young universe {level=1 check="3"}
In a flat universe of matter only, $a \propto t^{2/3}$. Find the proper distance to the particle horizon at time $t$ in units of $ct$. Why is it more than $1$?
::: solution
By [[#eq-horizons]] the proper distance is

$$
a\chi_{\mathrm p} = ct^{2/3}\int_0^t\frac{\dd t'}{t'^{2/3}} = ct^{2/3}\cdot3t^{1/3} = 3ct .
$$

The light covered only $ct$ as measured by the observers it passed, but the stretches it had already covered went on growing. With radiation, $a \propto t^{1/2}$, the same calculation gives $2ct$.
:::
:::

::: exercise A stray cloud {level=1 check="300"}
A cloud of gas left a cluster at $z = 1$ with a velocity of $600\,\mathrm{km/s}$ relative to the comoving observers there. It has moved freely since. What is its velocity relative to the local comoving observers today, in $\mathrm{km/s}$?
::: solution
By [[#prop-redshift]] momentum falls as $1/a$. The cloud is non-relativistic, so $v \propto 1/a$ as well, and $a$ has doubled: $v = 300\,\mathrm{km/s}$. This is why large peculiar velocities have to be explained by nearby masses that accelerate the galaxies now.
:::
:::

::: exercise The temperature of inflation {level=1 check="4.38e25"}
During inflation at an energy scale of $10^{16}\,\mathrm{GeV}$ the Hubble rate is $H = 3.6\times 10^{37}\,\mathrm{s^{-1}}$. Find the de Sitter temperature in kelvin, to three significant figures.
::: solution
With $\ell = c/H$, [[#eq-ds-temperature]] is

$$
T = \frac{\hbar H}{2\pi k_B} = \frac{1.0546\times 10^{-34}\times 3.6\times 10^{37}}{2\pi\times 1.3806\times 10^{-23}}\,\mathrm{K} = 4.38\times 10^{25}\,\mathrm{K},
$$

or $k_BT \approx 3.8\times 10^{12}\,\mathrm{GeV}$. The same quantity that is $10^{-30}\,\mathrm{K}$ in our future set the size of the first density fluctuations.
:::
:::

::: exercise How flat at one second? {level=2 #exr-flat check="6.3e-19"}
Suppose $\abs{\Omega - 1} = 0.002$ today. Find it when the scale factor was $a = 1.7\times 10^{-10}$, about one second after the beginning, to two significant figures. Use $\Omega_{r,0} = 9.2\times 10^{-5}$.
::: hint
$\abs{\Omega - 1} = \abs kc^2/(aH)^2$, and in the radiation era $H = H_0\sqrt{\Omega_{r,0}}\,a^{-2}$.
:::
::: solution
The ratio of the two values is

$$
\frac{\abs{\Omega - 1}}{\abs{\Omega_0 - 1}} = \frac{H_0^2}{a^2H^2} = \frac{a^2}{\Omega_{r,0}} = \frac{(1.7\times 10^{-10})^2}{9.2\times 10^{-5}} = 3.14\times 10^{-16},
$$

so $\abs{\Omega - 1} = 6.3\times 10^{-19}$. If the density at that moment had been larger than critical by one part in $10^{14}$ instead, the universe would have recollapsed after some eighty million years, before the first galaxies.
:::
:::

::: exercise Once around the universe {level=2}
A closed universe contains only dust. Show that $a = \tfrac12a_{\max}\bigl(1 - \cos(\sqrt k\,c\eta)\bigr)$, and that light which starts at the Big Bang travels exactly once around space by the time of the final collapse.
::: solution
For dust $\tfrac{8\pi G}{3}\rho = B/a^3$ with constant $B$, and [[#eq-friedmann]] reads $\dot a^2 = B/a - kc^2$. The maximum is $a_{\max} = B/kc^2$. In conformal time $\dd a/\dd\eta = a\dot a$, so

$$
\Bigl(\deriv{a}{\eta}\Bigr)^2 = a^2\dot a^2 = kc^2\,(a_{\max}a - a^2).
$$

With the proposed solution and $\alpha = \sqrt k\,c\eta$, the left side is $\tfrac14a_{\max}^2kc^2\sin^2\alpha$. The right side is $kc^2a(a_{\max} - a) = kc^2\cdot\tfrac14a_{\max}^2(1 - \cos\alpha)(1 + \cos\alpha)$, the same. The universe exists for $0 < \alpha < 2\pi$, that is for a conformal time $2\pi/(\sqrt k\,c)$. In that time light covers the comoving distance $2\pi/\sqrt k$, which is the circumference of the three-sphere. An observer sees her antipode for the first time at the moment of greatest expansion, $\alpha = \pi$, and could see the back of her own head only at the end.
:::
:::

::: exercise A galaxy leaves {level=2 check="69.8"}
In de Sitter space with $\ell/c = 17.53$ billion years, a galaxy comoving in the flat form [[#eq-ds-flat]] is at present $100\,\mathrm{Mpc} = 0.3262$ billion light years away. After how many billion years does it cross our horizon? What does the static time of [[#eq-ds-static]] do as it crosses?
::: solution
The proper distance is the static radius, $r = \sqrt{X_iX_i} = e^{ct/\ell}\lvert\mathbf x\rvert$. It reaches $\ell$ after

$$
t = \frac\ell c\,\ln\frac{\ell}{r_0} = 17.53\times\ln\frac{17.53}{0.3262} = 17.53\times 3.984 = 69.8
$$

billion years, a finite proper time for the galaxy. For the static time $t_s$, $\tanh(ct_s/\ell) = X_0/X_4$, and at $r = \ell$ we have $X_4^2 - X_0^2 = 0$, so $t_s \to \infty$. We see the galaxy fade and freeze at the horizon, as we would see it at the horizon of a black hole. (In the real universe matter still contributes to $H$, and the numbers are a little different.)
:::
:::

::: exercise Acceleration bounds the age {level=2}
Prove that in a universe with $\rho + 3p/c^2 \geq 0$ and $\Lambda = 0$ that is expanding now, the age satisfies $t_0 \leq 1/H_0$. In which universe does equality hold?
::: solution
By [[#eq-acceleration]], $\ddot a \leq 0$, so $\dot a(t) \geq \dot a(t_0) = H_0$ for all $t \leq t_0$, with $a(t_0) = 1$. Integrate from $t$ to $t_0$: $1 - a(t) \geq H_0(t_0 - t)$, that is $a(t) \leq 1 - H_0(t_0 - t)$. Since $a > 0$, the time $t$ cannot be earlier than $t_0 - 1/H_0$. Counting time from $a = 0$, $t_0 \leq 1/H_0$. Equality requires $\ddot a = 0$ throughout, so $\rho + 3p/c^2 = 0$ at all times. The empty universe with $k < 0$ and $a = H_0t$ is the example; it is part of Minkowski space.
:::
:::

::: exercise Exponential potential {level=3}
Show that a flat universe with $V(\varphi) = V_0\exp\bigl(-\sqrt{2/q}\,\varphi/\varphi_{\mathrm P}\bigr)$, $q > \tfrac13$, has the exact solution $a \propto t^q$, without the slow-roll approximation. Find $V_0$ in terms of the time scale $t_1$ in $\varphi = \sqrt{2q}\,\varphi_{\mathrm P}\ln(t/t_1)$. For which $q$ does the universe inflate, and what is $\eps$?
::: hint
Use $\dot H = -\dot\varphi^2/2\varphi_{\mathrm P}^2$ to find $\dot\varphi$, then the Friedmann equation $H^2 = \frac{c^2}{3\varphi_{\mathrm P}^2}\bigl(\frac{\dot\varphi^2}{2c^2} + V\bigr)$ to find $V$.
:::
::: solution
With $a \propto t^q$, $H = q/t$ and $\dot H = -q/t^2$. Since $4\pi G/c^4 = 1/2\varphi_{\mathrm P}^2$, the equation for $\dot H$ gives $\dot\varphi^2 = 2q\varphi_{\mathrm P}^2/t^2$, so $\dot\varphi = \sqrt{2q}\,\varphi_{\mathrm P}/t$, which integrates to the given $\varphi$. The Friedmann equation then requires

$$
V = \frac{3\varphi_{\mathrm P}^2H^2}{c^2} - \frac{\dot\varphi^2}{2c^2} = \frac{\varphi_{\mathrm P}^2}{c^2}\,\frac{q(3q - 1)}{t^2} .
$$

From $\ln(t/t_1) = \varphi/(\sqrt{2q}\,\varphi_{\mathrm P})$ we get $t^{-2} = t_1^{-2}\exp\bigl(-2\varphi/(\sqrt{2q}\,\varphi_{\mathrm P})\bigr)$, and $2/\sqrt{2q} = \sqrt{2/q}$. This is the stated potential with $V_0 = q(3q - 1)\varphi_{\mathrm P}^2/(c^2t_1^2)$, positive for $q > \tfrac13$. The Friedmann equation and the equation for $\dot H$ hold, and together they imply [[#eq-klein-gordon]]: differentiate the first and divide by $\dot\varphi$.

The universe accelerates for $q > 1$. Exactly, $\eps = -\dot H/H^2 = 1/q$, and [[#eq-efolds]] gives $\tfrac12\varphi_{\mathrm P}^2\cdot\frac{2}{q\varphi_{\mathrm P}^2} = 1/q$ too. Such a field never stops inflating, so a real model has to change its potential somewhere.
:::
:::

::: exercise Eternal expansion had a beginning {level=3}
In the flat form [[#eq-ds-flat]] of de Sitter space $t$ runs from $-\infty$. Show that comoving observers have existed for an infinite proper time, but that a freely falling observer who moves with momentum $p_1 \neq 0$ relative to them at $t = 0$ has existed, in these coordinates, only for the proper time $\frac\ell c\operatorname{arsinh}(mc/p_1)$. What does this say about the flat form?
::: hint
$\dd t/\dd\tau = \sqrt{1 + (p/mc)^2}$ with $p = p_1/a$.
:::
::: solution
For comoving observers $\tau = t$, and nothing ends. For the other, comoving observers measure the Lorentz factor $\dd t/\dd\tau = \sqrt{1 + (p/mc)^2}$, and by [[#prop-redshift]] $p = p_1e^{-ct/\ell}$. With $q = p_1/mc$ and $y = e^{ct/\ell}$,

$$
\tau = \int_{-\infty}^0\frac{\dd t}{\sqrt{1 + q^2e^{-2ct/\ell}}} = \frac\ell c\int_0^1\frac{\dd y}{\sqrt{y^2 + q^2}} = \frac\ell c\,\operatorname{arsinh}\frac1q ,
$$

which is finite. As $t \to -\infty$ the momentum grows without limit and the worldline runs into the edge of the region covered by the coordinates, after a finite proper time. Nothing is singular there: the curvature is the same everywhere on the hyperboloid. The worldline leaves through the past horizon $X_0 + X_4 = 0$ into the half that the flat form does not cover. So exponential expansion for all time is not a complete spacetime. Arvind Borde, Alan Guth and Alexander Vilenkin showed in 2003 that this is general: a universe that has been expanding on average is incomplete to the past, whatever its energy content.
:::
:::
