The two neutron stars of the Hulse–Taylor system, PSR B1913+16, go round each other every $7.75$ hours, and after each circuit their orbit is $3.1\,\mathrm{mm}$ smaller. The orbital energy that disappears amounts to $7.8\times 10^{24}\,\mathrm{W}$, two per cent of the luminosity of the Sun. No telescope sees it. The course on gravitation, in [[gravitation/gravitational-waves]], named the carrier and quoted a formula that reproduces the loss to a fraction of a per cent. Two questions were left open. Where does that formula come from, with its odd coefficient $G/5c^5$? And how can empty space carry energy, when Einstein's equation puts zero on the right-hand side of a vacuum?

This chapter answers both. We expand Einstein's equation to first order in a small disturbance of flat spacetime, find out which part of the disturbance is physical and which is only a choice of coordinates, and solve the resulting wave equation for a source that moves slowly. The answer to the second question needs one more order: the energy of a wave is hidden in the terms that the linear theory throws away.

You need the curvature tensor of [[general-relativity/curvature]], the field equation of [[general-relativity/einstein-equation]], and the retarded potentials of [[electrodynamics/radiation]], which are the pattern for much of what follows. Indices on the small field are raised and lowered with $\eta_{\mu\nu} = \diag(-1,1,1,1)$, $\partial_0 = \frac1c\partial_t$, and

$$
\Box = \partial^\mu\partial_\mu = -\frac{1}{c^2}\frac{\partial^2}{\partial t^2} + \nabla^2 .
$$

A dot is a derivative with respect to $t$.

## Curvature to first order {#linear}

Suppose that coordinates exist in which the metric is close to that of Minkowski,

$$
g_{\mu\nu} = \eta_{\mu\nu} + h_{\mu\nu}, \qquad \lvert h_{\mu\nu}\rvert \ll 1 .
$$ {#eq-weak}

**Linearised gravity** keeps the first power of $h_{\mu\nu}$ and of its derivatives. The inverse metric is then $g^{\mu\nu} = \eta^{\mu\nu} - h^{\mu\nu}$, and the Christoffel symbols [[general-relativity/geodesics#eq-christoffel]] are already of first order, because they contain only derivatives of $h$:

$$
\Gamma^\rho{}_{\mu\nu} = \tfrac12\bigl(\partial_\mu h^\rho{}_\nu + \partial_\nu h^\rho{}_\mu - \partial^\rho h_{\mu\nu}\bigr).
$$ {#eq-linear-gamma}

In the Riemann tensor [[general-relativity/curvature#eq-riemann]] the products $\Gamma\Gamma$ are of second order and drop out. What is left is $R_{\rho\sigma\mu\nu} = \partial_\mu\Gamma_{\rho\nu\sigma} - \partial_\nu\Gamma_{\rho\mu\sigma}$. The terms $\pm\tfrac12\partial_\mu\partial_\nu h_{\rho\sigma}$ cancel, and

$$
R_{\rho\sigma\mu\nu} = \tfrac12\bigl(\partial_\sigma\partial_\mu h_{\rho\nu} + \partial_\rho\partial_\nu h_{\sigma\mu} - \partial_\rho\partial_\mu h_{\sigma\nu} - \partial_\sigma\partial_\nu h_{\rho\mu}\bigr).
$$ {#eq-linear-riemann}

Contract $\rho$ with $\mu$ to get the Ricci tensor, and once more for the scalar. With $h = \eta^{\mu\nu}h_{\mu\nu}$,

$$
R_{\mu\nu} = \tfrac12\bigl(\partial_\mu\partial^\alpha h_{\alpha\nu} + \partial_\nu\partial^\alpha h_{\alpha\mu} - \Box h_{\mu\nu} - \partial_\mu\partial_\nu h\bigr), \qquad R = \partial^\alpha\partial^\beta h_{\alpha\beta} - \Box h .
$$ {#eq-linear-ricci}

The combination $R_{\mu\nu} - \tfrac12\eta_{\mu\nu}R$ looks better in terms of the **trace-reversed** field

$$
\bar h_{\mu\nu} = h_{\mu\nu} - \tfrac12\eta_{\mu\nu}h, \qquad h_{\mu\nu} = \bar h_{\mu\nu} - \tfrac12\eta_{\mu\nu}\bar h, \qquad \bar h = -h .
$$

::: proposition The linearised Einstein tensor {#prop-linear-einstein}
To first order in $h_{\mu\nu}$,

$$
G_{\mu\nu} = -\tfrac12\bigl(\Box\bar h_{\mu\nu} + \eta_{\mu\nu}\,\partial^\alpha\partial^\beta\bar h_{\alpha\beta} - \partial_\mu\partial^\alpha\bar h_{\alpha\nu} - \partial_\nu\partial^\alpha\bar h_{\alpha\mu}\bigr),
$$ {#eq-linear-einstein}

and $\partial^\mu G_{\mu\nu} = 0$ identically.
:::

::: proof
Put $h_{\alpha\nu} = \bar h_{\alpha\nu} - \tfrac12\eta_{\alpha\nu}\bar h$ into [[#eq-linear-ricci]]. The two divergence terms contribute $-\tfrac12\partial_\mu\partial_\nu\bar h$ each inside the bracket, and $-\partial_\mu\partial_\nu h = +\partial_\mu\partial_\nu\bar h$ cancels them. So

$$
R_{\mu\nu} = \tfrac12\bigl(\partial_\mu\partial^\alpha\bar h_{\alpha\nu} + \partial_\nu\partial^\alpha\bar h_{\alpha\mu} - \Box\bar h_{\mu\nu} + \tfrac12\eta_{\mu\nu}\Box\bar h\bigr), \qquad R = \partial^\alpha\partial^\beta\bar h_{\alpha\beta} + \tfrac12\Box\bar h .
$$

In $R_{\mu\nu} - \tfrac12\eta_{\mu\nu}R$ the two terms with $\Box\bar h$ cancel, which leaves [[#eq-linear-einstein]]. For the divergence, apply $\partial^\mu$: the first and third terms give $\Box\partial^\mu\bar h_{\mu\nu} - \Box\partial^\alpha\bar h_{\alpha\nu} = 0$, and the second and fourth give $\partial_\nu\partial^\alpha\partial^\beta\bar h_{\alpha\beta} - \partial_\nu\partial^\mu\partial^\alpha\bar h_{\alpha\mu} = 0$.
:::

The identity is what remains of the contracted Bianchi identity [[general-relativity/curvature#eq-contracted-bianchi]]. It has a price. Einstein's equation at this order, $G_{\mu\nu} = \frac{8\pi G}{c^4}T_{\mu\nu}$, forces

$$
\partial^\mu T_{\mu\nu} = 0 ,
$$ {#eq-flat-conservation}

with ordinary derivatives: in the linear theory matter exchanges no energy or momentum with the field it creates. We come back to that in [[#source]], because it seems to exclude the binaries we care about most.

::: example A ripple that travels at any speed {#ex-ripple}
In the metric

$$
\dd s^2 = -c^2\dd t^2 - 2\eps v\cos\psi\,\dd t\,\dd z + \dd x^2 + \dd y^2 + (1 + 2\eps\cos\psi)\,\dd z^2, \qquad \psi = \kappa(z - vt),
$$

with $\eps \ll 1$, a disturbance runs along $z$ at speed $v$. Nothing restricts $v$; take $v = 10c$ if you like. Is it a gravitational wave?
::: solution
Here $h_{zz} = 2\eps\cos\psi$ and $h_{0z} = -\eps(v/c)\cos\psi$, since $2h_{0z}\,c\,\dd t\,\dd z$ is the cross term. Both depend only on $t$ and $z$, so the one curvature component that could survive in [[#eq-linear-riemann]] is

$$
R_{0z0z} = \tfrac12\bigl(2\,\partial_0\partial_zh_{0z} - \partial_0^2h_{zz} - \partial_z^2h_{00}\bigr).
$$

With $\partial_0\partial_z\cos\psi = \kappa^2(v/c)\cos\psi$ and $\partial_0^2\cos\psi = -\kappa^2(v/c)^2\cos\psi$, the first term is $-2\eps\kappa^2(v/c)^2\cos\psi$, the second is $+2\eps\kappa^2(v/c)^2\cos\psi$, and the third is zero. The curvature vanishes. This is flat spacetime in rippled coordinates: with $z' = z + (\eps/\kappa)\sin\psi$ one finds $\dd z'^2 = (1 + 2\eps\cos\psi)\dd z^2 - 2\eps v\cos\psi\,\dd t\,\dd z$ to first order, and the metric is $-c^2\dd t^2 + \dd x^2 + \dd y^2 + \dd z'^2$.

An oscillating metric is no evidence for a wave. Arthur Eddington made this point in 1922 about some of the solutions in Einstein's first paper on the subject: they travel, he remarked, at the speed of thought. The evidence is in the curvature.
:::
:::

## Coordinates and gauge {#gauge}

[[#ex-ripple]] shows that $h_{\mu\nu}$ contains a part that means nothing. We now separate it off.

::: theorem Gauge transformations of the weak field {#thm-gauge}
Under a change of coordinates $x'^\mu = x^\mu + \xi^\mu(x)$ with $\partial_\mu\xi_\nu$ as small as $h_{\mu\nu}$, the perturbation becomes

$$
h'_{\mu\nu} = h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu ,
$$ {#eq-gauge}

and the linearised Riemann tensor [[#eq-linear-riemann]] is unchanged.
:::

::: proof
The tensor law [[general-relativity/tensors#eq-tensor-law]] reads $g_{\mu\nu} = (\partial x'^\alpha/\partial x^\mu)(\partial x'^\beta/\partial x^\nu)\,g'_{\alpha\beta}$ with $\partial x'^\alpha/\partial x^\mu = \delta^\alpha_\mu + \partial_\mu\xi^\alpha$. To first order

$$
\eta_{\mu\nu} + h_{\mu\nu} = \eta_{\mu\nu} + h'_{\mu\nu} + \partial_\mu\xi_\nu + \partial_\nu\xi_\mu ,
$$

which is [[#eq-gauge]]; whether $h'$ is evaluated at $x$ or at $x'$ matters only at second order. The change of the Riemann tensor is [[#eq-linear-riemann]] with $h_{\mu\nu}$ replaced by $-(\partial_\mu\xi_\nu + \partial_\nu\xi_\mu)$. That gives eight terms with three derivatives each. For instance $\partial_\sigma\partial_\mu h_{\rho\nu}$ contributes $-\partial_\sigma\partial_\mu\partial_\rho\xi_\nu - \partial_\sigma\partial_\mu\partial_\nu\xi_\rho$. The first cancels against the $\xi_\nu$ part of $-\partial_\rho\partial_\mu h_{\sigma\nu}$ and the second against the $\xi_\rho$ part of $-\partial_\sigma\partial_\nu h_{\rho\mu}$. The same happens with $\xi_\mu$ and $\xi_\sigma$, because partial derivatives commute.
:::

This is the structure of electromagnetism. There $A_\mu \to A_\mu + \partial_\mu\chi$ changes the potential and leaves $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ alone. Here $h_{\mu\nu}$ is the potential, $\xi_\mu$ plays the part of $\chi$, and the curvature is the field strength. The converse is also true and is an exercise ([[#exr-converse]]): where the linear Riemann tensor vanishes, $h_{\mu\nu}$ is pure gauge. A gauge transformation that changes nothing at all has $\partial_\mu\xi_\nu + \partial_\nu\xi_\mu = 0$, which is Killing's equation [[general-relativity/geodesics#eq-killing]] in flat spacetime.

Four free functions $\xi_\mu$ allow four conditions. Those of the **Lorenz gauge**,

$$
\partial^\mu\bar h_{\mu\nu} = 0 ,
$$ {#eq-lorenz}

remove three of the four terms of [[#eq-linear-einstein]].

::: proposition The wave equation {#prop-wave}
Every weak field can be brought to the Lorenz gauge. In that gauge Einstein's equation, to first order, is

$$
\Box\bar h_{\mu\nu} = -\frac{16\pi G}{c^4}\,T_{\mu\nu} .
$$ {#eq-wave}
:::

::: proof
The trace of [[#eq-gauge]] is $h' = h - 2\partial^\alpha\xi_\alpha$, so $\bar h'_{\mu\nu} = \bar h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu + \eta_{\mu\nu}\partial^\alpha\xi_\alpha$. Take the divergence; the last two terms cancel, and

$$
\partial^\mu\bar h'_{\mu\nu} = \partial^\mu\bar h_{\mu\nu} - \Box\xi_\nu .
$$ {#eq-divergence-change}

Choose $\xi_\nu$ to solve $\Box\xi_\nu = \partial^\mu\bar h_{\mu\nu}$, a wave equation with a given source, which always has solutions. Then [[#eq-lorenz]] holds for $\bar h'$, and [[#eq-linear-einstein]] reduces to $G_{\mu\nu} = -\tfrac12\Box\bar h_{\mu\nu}$.
:::

Each component obeys a wave equation with speed $c$. The gauge is not yet used up: a further change with $\Box\xi_\nu = 0$ preserves [[#eq-lorenz]], and we shall need this **residual freedom** below.

::: quiz
A metric perturbation $h_{\mu\nu}$ oscillates in time everywhere in some region. Which finding would prove that a gravitational wave is passing through it?
- [ ] Some component $h_{\mu\nu}$ is larger than $10^{-20}$.
- [ ] $\bar h_{\mu\nu}$ satisfies $\Box\bar h_{\mu\nu} = 0$.
- [x] The linear Riemann tensor computed from it oscillates.
- [ ] It cannot be brought to the Lorenz gauge.
::: solution
Only the curvature is independent of the coordinates, by [[#thm-gauge]]. Components of any size can be pure gauge, as in [[#ex-ripple]]; with $v = c$ that ripple even satisfies the wave equation. And every weak field can be brought to the Lorenz gauge.
:::
:::

## Steady sources: gravity's magnetism {#steady}

Before letting anything oscillate, solve [[#eq-wave]] for a source that does not change: a star or planet that rotates steadily. Then $\Box = \nabla^2$ and each component is a Poisson problem. For slow matter $T_{00} = \rho c^2$ and $T_{0i} = -\rho cv_i$, while $T_{ij}$ is smaller by $v^2/c^2$ and we drop it.

The first component gives $\bar h_{00} = -4\Phi/c^2$, with $\Phi$ the Newtonian potential. With $\bar h_{ij} = 0$ the trace is $\bar h = 4\Phi/c^2$, so $h_{00} = -2\Phi/c^2$ and $h_{ij} = -2\Phi\,\delta_{ij}/c^2$, the static weak field of [[general-relativity/einstein-equation#thm-newtonian]]. The new part is

$$
h_{0i}(\mathbf x) = -\frac{4G}{c^3}\int\frac{\rho v_i(\mathbf x')}{\lvert\mathbf x - \mathbf x'\rvert}\,\dd^3x' .
$$

Mass currents make a vector potential, as charge currents do in [[electrodynamics/magnetostatics]], and the expansion for large $r$ is the same as for a magnetic dipole. The total momentum $\int\rho v_i$ is zero, and for steady flow $\int\rho(x_jv_i + x_iv_j)\,\dd^3x = 0$, being the rate of change of $\int\rho x_ix_j$. So only the antisymmetric part of $\int\rho x_jv_i$ is left, and that is the angular momentum $\mathbf J$:

$$
h_{0i} = -\frac{2G}{c^3}\,\frac{(\mathbf J\times\mathbf x)_i}{r^3} .
$$ {#eq-gravitomagnetic}

::: proposition The Lense–Thirring metric {#prop-lense-thirring}
Far from a slowly rotating body of mass $M$ and angular momentum $J$ along $z$, to first order in $G$,

$$
\dd s^2 = -\Bigl(1 - \frac{2GM}{c^2r}\Bigr)c^2\dd t^2 + \Bigl(1 + \frac{2GM}{c^2r}\Bigr)\bigl(\dd r^2 + r^2\dd\theta^2 + r^2\sin^2\theta\,\dd\phi^2\bigr) - \frac{4GJ}{c^2r}\sin^2\theta\,\dd t\,\dd\phi .
$$ {#eq-lense-thirring}
:::

::: proof
Insert $\Phi = -GM/r$, and $2h_{0i}\,c\,\dd t\,\dd x^i$ with $(\mathbf J\times\mathbf x)\cdot\dd\mathbf x = J(x\,\dd y - y\,\dd x) = Jr^2\sin^2\theta\,\dd\phi$.
:::

The last term agrees with the large-$r$ limit of the Kerr metric [[general-relativity/rotating-black-holes#eq-kerr]], and it is what identifies the Kerr parameter $a$ with $J/(Mc)$. A slow particle feels it as a magnetic force. With $\Gamma^i{}_{00} = \partial_i\Phi/c^2$ and $\Gamma^i{}_{0j} = \tfrac12(\partial_jh_{0i} - \partial_ih_{0j})$, the geodesic equation is

$$
\ddot{\mathbf x} = -\nabla\Phi + \mathbf v\times\mathbf B_g, \qquad \mathbf B_g = c\,\nabla\times\mathbf h_0 = -\frac{2G}{c^2r^3}\bigl[3(\mathbf J\cdot\mathbf n)\mathbf n - \mathbf J\bigr], \qquad \mathbf n = \frac{\mathbf x}{r},
$$ {#eq-gravitomagnetic-force}

where $\mathbf h_0$ has components $h_{0i}$. The minus sign says that parallel mass currents repel, against their Newtonian attraction, where parallel electric currents attract. The effect on a satellite is a slow turning of its orbital plane, $31$ milliarcseconds a year for LAGEOS ([[#exr-lageos]]).

## Waves in vacuum: the transverse-traceless gauge {#tt}

Now take $T_{\mu\nu} = 0$ and a plane wave,

$$
\bar h_{\mu\nu} = A_{\mu\nu}\,e^{ik_\lambda x^\lambda},
$$

with the real part understood. The wave equation requires $k_\mu k^\mu = 0$: gravitational waves travel at the speed of light. The Lorenz gauge requires $k^\mu A_{\mu\nu} = 0$. The symmetric matrix $A_{\mu\nu}$ has ten components, and four conditions leave six. Four of those are still gauge.

::: theorem Transverse-traceless gauge {#thm-tt}
Let $\bar h_{\mu\nu} = A_{\mu\nu}e^{ik_\lambda x^\lambda}$ be a vacuum plane wave in the Lorenz gauge, travelling along $z$ with $k^\mu = (\kappa, 0, 0, \kappa)$, $\kappa = \omega/c$. There is exactly one residual gauge transformation $\xi_\mu = -iB_\mu e^{ik_\lambda x^\lambda}$ after which $h_{0\mu} = 0$ and $h = 0$. Then $h_{\mu\nu} = \bar h_{\mu\nu}$ and

$$
h^{\mathrm{TT}}_{ij} = \begin{pmatrix} h_+ & h_\times & 0\\ h_\times & -h_+ & 0\\ 0 & 0 & 0\end{pmatrix}e^{ik_\lambda x^\lambda}, \qquad h_+ = \tfrac12(A_{11} - A_{22}), \quad h_\times = A_{12} .
$$ {#eq-tt}
:::

::: proof
Since $k_\lambda k^\lambda = 0$, $\Box\xi_\mu = 0$ and the Lorenz gauge is kept. With lowered index $k_\mu = (-\kappa, 0, 0, \kappa)$, so $k^\mu A_{\mu\nu} = 0$ says $A_{0\nu} = -A_{3\nu}$. All components with a zero index are therefore fixed by the six spatial ones. From $\partial_\mu\xi_\nu = k_\mu B_\nu e^{ik_\lambda x^\lambda}$ and the transformation of $\bar h$ in the proof of [[#prop-wave]],

$$
A'_{\mu\nu} = A_{\mu\nu} - k_\mu B_\nu - k_\nu B_\mu + \eta_{\mu\nu}\,\kappa(B_0 + B_3).
$$

Written out for the six,

$$
\begin{aligned}
A'_{11} &= A_{11} + \kappa(B_0 + B_3), & A'_{22} &= A_{22} + \kappa(B_0 + B_3), & A'_{12} &= A_{12},\\
A'_{13} &= A_{13} - \kappa B_1, & A'_{23} &= A_{23} - \kappa B_2, & A'_{33} &= A_{33} + \kappa(B_0 - B_3).
\end{aligned}
$$

We need $A'_{3\nu} = 0$, equivalent to $A'_{0\nu} = 0$, and zero trace. The conditions $A'_{13} = A'_{23} = A'_{33} = 0$ fix $B_1$, $B_2$ and $B_0 - B_3$, and $A'_{11} + A'_{22} = 0$ fixes $B_0 + B_3 = -(A_{11} + A_{22})/2\kappa$. All four $B_\mu$ are determined, uniquely. What remains is $A'_{12} = A_{12}$ and $A'_{11} = -A'_{22} = \tfrac12(A_{11} - A_{22})$. With zero trace, $\bar h_{\mu\nu} = h_{\mu\nu}$.
:::

Ten components, minus four, minus four: a gravitational wave has **two polarisations**. A general vacuum wave is a sum of plane waves, each of which can be treated in this way. Inside matter the argument fails, because $\Box\bar h_{\mu\nu} \neq 0$ there cannot be removed by a $\xi_\mu$ with $\Box\xi_\mu = 0$.

The two amplitudes are not just what is left over in a convenient gauge. In TT gauge [[#eq-linear-riemann]] gives

$$
R_{0i0j} = -\frac{1}{2c^2}\,\ddot h^{\mathrm{TT}}_{ij},
$$ {#eq-wave-curvature}

and the left-hand side is the same in every gauge.

### The projection operator

For a wave in direction $\mathbf n$, the TT part of any symmetric $S_{ij}$ is found by projecting both indices onto the plane perpendicular to $\mathbf n$ and removing the trace:

$$
S^{\mathrm{TT}}_{ij} = \Lambda_{ij,kl}\,S_{kl}, \qquad \Lambda_{ij,kl} = P_{ik}P_{jl} - \tfrac12P_{ij}P_{kl}, \qquad P_{ij} = \delta_{ij} - n_in_j .
$$ {#eq-lambda}

For $\mathbf n = \hat{\mathbf z}$ this returns $\tfrac12(S_{11} - S_{22})$ and $S_{12}$, exactly [[#eq-tt]]. So for a plane wave known in any Lorenz gauge, the physical field is $\Lambda_{ij,kl}\bar h_{kl}$, and no gauge vector has to be computed. The operator annihilates $\delta_{kl}$, since $\Lambda_{ij,kl}\delta_{kl} = P_{ij} - \tfrac12P_{ij}\cdot2 = 0$; so it does not matter whether we apply it to $h_{kl}$, to $\bar h_{kl}$, or to a tensor whose trace has been removed.

### Rotating the wave

Turn the $x$ and $y$ axes by an angle $\psi$ about the direction of travel. The components change as $h'_{ij} = \mathsf R_{ik}\mathsf R_{jl}h_{kl}$, and with $\mathsf R = \begin{pmatrix}\cos\psi & \sin\psi\\ -\sin\psi & \cos\psi\end{pmatrix}$,

$$
h'_+ = h_+\cos2\psi + h_\times\sin2\psi, \qquad h'_\times = -h_+\sin2\psi + h_\times\cos2\psi .
$$ {#eq-spin-two}

For the complex amplitudes that multiply $e^{ik_\lambda x^\lambda}$, two combinations only change phase: if $h_\times = \pm ih_+$, then $h'_+ = e^{\pm2i\psi}h_+$. These are the circularly polarised states. A wave whose amplitude picks up $e^{\pm is\psi}$ when the axes are turned by $\psi$ has **helicity** $\pm s$. For light $s = 1$; here $s = 2$, and in a quantum theory these would be the two states of a massless particle of spin $2$.

::: widget gwring
pol: circular
h: 0.4
caption: A ring of free masses while a wave travels through the page, with the strain enlarged by about twenty powers of ten. In circular polarisation the ellipse keeps its shape and turns, but watch one mass: it goes round a small circle about its mean place, and no mass travels round the ring. The ellipse makes half a turn in one period of the wave, the mark of helicity $2$. Switch to plus and to cross, and check that one pattern is the other turned by $45^\circ$.
:::

## What free masses do {#masses}

In TT gauge $\Gamma^i{}_{00} = \tfrac12(2\partial_0h_{i0} - \partial_ih_{00}) = 0$, so a mass at rest stays at its coordinates. That does not mean that nothing happens. The course on gravitation [[gravitation/gravitational-waves#thm-effect|computed the changing proper distance]] between two such masses. Here is the same physics as seen in a laboratory, where positions are measured with rulers.

In the **proper frame** of a freely falling observer the coordinates $x^i$ are proper distances from her, and the metric is that of flat spacetime up to terms of order $x^2$ times the curvature ([[general-relativity/tensors#thm-local-frame]]). A mass at rest at small $\xi^i$ obeys the equation of geodesic deviation [[general-relativity/curvature#eq-deviation]] with $u^\mu = (c, 0, 0, 0)$:

$$
\ddot\xi^i = -c^2R_{i0j0}\,\xi^j .
$$

The curvature component is that of [[#eq-wave-curvature]]. It was computed in a different gauge, but the linear Riemann tensor is the same in all of them. Hence

$$
\ddot\xi^i = \tfrac12\,\ddot h^{\mathrm{TT}}_{ij}\,\xi^j .
$$ {#eq-tidal}

To first order $\xi^j$ on the right may be replaced by its rest value, and $\xi^i(t) = \xi^i_0 + \tfrac12h^{\mathrm{TT}}_{ij}(t)\,\xi^j_0$, in agreement with the TT calculation. In this frame the wave is a Newtonian tidal force, traceless and transverse. The description holds while $\lvert\xi\rvert$ is small compared with $\lambda/2\pi$; the TT coordinates have no such limit.

::: example The tidal pull on a LIGO mirror {#ex-tidal}
A plus-polarised wave with $h = 1.0\times 10^{-21}$ and $f = 150\,\mathrm{Hz}$ falls at right angles on a detector with $4.0\,\mathrm{km}$ arms along $x$ and $y$. Find the curvature amplitude and the relative acceleration of the two mirrors of one arm. Compare it with the tidal acceleration the Moon produces over the same distance, and explain why the Moon does not drown the signal.
::: solution
From [[#eq-wave-curvature]] the amplitude is

$$
\lvert R_{0x0x}\rvert = \frac{(2\pi f)^2h}{2c^2} = \frac{(942.5\,\mathrm{s^{-1}})^2\times 10^{-21}}{2\times(2.998\times 10^8\,\mathrm{m/s})^2} = 4.9\times 10^{-33}\,\mathrm{m^{-2}},
$$

and from [[#eq-tidal]] the relative acceleration is

$$
c^2\lvert R_{0x0x}\rvert L = \tfrac12(2\pi f)^2hL = 1.8\times 10^{-12}\,\mathrm{m/s^2}.
$$

The Moon's tidal field stretches along the line to the Moon by $2GM_{\text{Moon}}L/d^3 = 2\times 4.90\times 10^{12}\times 4000/(3.844\times 10^8)^3 = 6.9\times 10^{-10}\,\mathrm{m/s^2}$, four hundred times more. But the lunar tide changes over hours and the wave in milliseconds. The two are separated by frequency, not by size, and the mirrors, hanging from pendulums with resonances near $1\,\mathrm{Hz}$, are free masses only for motions much faster than that. The size of an arm, $4\,\mathrm{km}$, is small compared with $\lambda/2\pi = c/2\pi f = 318\,\mathrm{km}$, so the proper-frame description is safe.
:::
:::

## Waves from a moving source {#source}

The wave equation [[#eq-wave]] has the same form as the equation for the electromagnetic potentials in Lorenz gauge, and the same solution with no incoming waves, the retarded potential of [[electrodynamics/radiation]]:

$$
\bar h_{\mu\nu}(t, \mathbf x) = \frac{4G}{c^4}\int\frac{T_{\mu\nu}\bigl(t - \lvert\mathbf x - \mathbf x'\rvert/c,\ \mathbf x'\bigr)}{\lvert\mathbf x - \mathbf x'\rvert}\,\dd^3x' .
$$ {#eq-retarded}

It respects the Lorenz gauge because $\partial^\mu T_{\mu\nu} = 0$ ([[#exr-lorenz]]).

Let the source have size $d$ and internal speeds $v$, and observe it at $r \gg d$ in direction $\mathbf n$. Then $\lvert\mathbf x - \mathbf x'\rvert = r - \mathbf n\cdot\mathbf x' + O(d^2/r)$. In the denominator we may put $r$. In the retarded time the correction $\mathbf n\cdot\mathbf x'/c$ is at most $d/c$, while the source changes on the time scale $d/v$. If $v \ll c$ it is negligible, all parts of the source are seen at the same retarded time, and

$$
\bar h_{ij}(t, \mathbf x) = \frac{4G}{c^4r}\int T_{ij}\bigl(t - r/c, \mathbf x'\bigr)\,\dd^3x' .
$$ {#eq-far-field}

We need only the spatial components, since the TT part is built from them. Conservation turns their integral into something easy.

::: lemma Stress from the second moment of mass {#lem-virial}
If $T^{\mu\nu}$ vanishes outside a bounded region and $\partial_\mu T^{\mu\nu} = 0$, then

$$
\int T^{ij}\,\dd^3x = \frac12\,\frac{\dd^2}{\dd t^2}I_{ij}, \qquad I_{ij}(t) = \frac{1}{c^2}\int T^{00}x^ix^j\,\dd^3x .
$$ {#eq-virial}
:::

::: proof
The two conservation laws are $\partial_0T^{00} = -\partial_kT^{k0}$ and $\partial_0T^{0k} = -\partial_lT^{lk}$. Differentiate the first and use the second: $\partial_0^2T^{00} = \partial_k\partial_lT^{kl}$. Multiply by $x^ix^j$ and integrate by parts twice. The surface terms vanish outside the source, and $\partial_k\partial_l(x^ix^j) = \delta^i_k\delta^j_l + \delta^i_l\delta^j_k$, so

$$
\frac{1}{c^2}\frac{\dd^2}{\dd t^2}\int T^{00}x^ix^j\,\dd^3x = \int T^{kl}\,\partial_k\partial_l(x^ix^j)\,\dd^3x = 2\int T^{ij}\,\dd^3x .
$$
:::

For slow matter $T^{00} = \rho c^2$ and $I_{ij} = \int\rho\,x_ix_j\,\dd^3x$ is the **second mass moment**. Its trace-free part is the [[gravitation/gravitational-waves#def-quadrupole|reduced quadrupole moment]] of [[gravitation/gravitational-waves]],

$$
Q_{ij} = I_{ij} - \tfrac13\delta_{ij}I_{kk} = \int\rho\,\bigl(x_ix_j - \tfrac13\delta_{ij}\lvert\mathbf x\rvert^2\bigr)\,\dd^3x .
$$

::: theorem The quadrupole formula {#thm-quadrupole}
A source with internal speeds $v \ll c$, seen from a distance $r$ large compared with its size and with the wavelength, in direction $\mathbf n$, produces the field

$$
h^{\mathrm{TT}}_{ij}(t) = \frac{2G}{c^4r}\,\Lambda_{ij,kl}(\mathbf n)\,\ddot Q_{kl}\Bigl(t - \frac rc\Bigr).
$$ {#eq-quadrupole}
:::

::: proof
Put [[#eq-virial]] into [[#eq-far-field]]: $\bar h_{ij} = \frac{2G}{c^4r}\ddot I_{ij}(t - r/c)$. Far away this is locally a plane wave in Lorenz gauge travelling along $\mathbf n$, since derivatives of the factor $1/r$ are smaller by $\lambda/2\pi r$. By [[#thm-tt]] and [[#eq-lambda]] its TT part is $\Lambda_{ij,kl}\bar h_{kl}$, and $\Lambda_{ij,kl}\delta_{kl} = 0$ lets us replace $I_{kl}$ by $Q_{kl}$.
:::

The factor $2$ is thus $16\pi$ from Einstein's equation, divided by the $4\pi$ of the Green function and by the $2$ of [[#eq-virial]].

### Why there is no monopole or dipole radiation

The other components of the field tell why nothing comes before the quadrupole. To the lowest orders in $v/c$, [[#eq-retarded]] gives

$$
\bar h_{00} \approx \frac{4G}{c^4r}\Bigl[Mc^2 + c\,\mathbf n\cdot\mathbf P + \dots\Bigr], \qquad \bar h_{0i} \approx -\frac{4G}{c^3r}\bigl[P_i + \dots\bigr],
$$

where $\mathbf P = \int\rho\mathbf v\,\dd^3x$ is the rate of change of the mass dipole $\int\rho\mathbf x\,\dd^3x$. Integrals of [[#eq-flat-conservation]] over the source say that $M$ and $\mathbf P$ are constant. These terms are static: they are the Newtonian field of the source and of its uniform motion. In electromagnetism the charge is conserved too, but nothing conserves $\int\rho_{\mathrm{el}}\mathbf x\,\dd^3x$ or its derivative, because particles have different ratios of charge to mass. For gravity the "charge" is the mass itself, and the dipole's second derivative is the total force on an isolated body. The next moment of electromagnetism, the magnetic dipole, corresponds to $\int\rho\,\mathbf x\times\mathbf v\,\dd^3x = \mathbf J$, and that is conserved as well.

::: warning Leaving out the forces
For a binary it is tempting to skip [[#lem-virial]] and put $T^{ij} = \sum mv^iv^j$ of the two stars directly into [[#eq-far-field]]. The answer comes out too small by a factor of $2$. For a circular orbit the oscillating part of $\mu\dot x^2$ is $-\tfrac12\mu a^2\omega^2\cos2\omega t$, and that of $\tfrac12\ddot I_{xx}$ is $-\mu a^2\omega^2\cos2\omega t$. The difference is the stress that holds the orbit together. For two weights on a rod it is the tension in the rod. For two stars it is the stress of their gravitational field, which is of second order in $h$ and does not appear in the linear equation at all. The form with $\ddot I_{ij}$ needs only $T^{00} \approx \rho c^2$ and is right in both cases.
:::

::: remark Sources held together by gravity
Strictly, [[#eq-flat-conservation]] forbids a binary: with it, free stars move on straight lines. The repair is to write the exact Einstein equation in the form $\Box\bar h^{\mu\nu} = -\frac{16\pi G}{c^4}(T^{\mu\nu} + t^{\mu\nu})$, with every nonlinear term collected in $t^{\mu\nu}$, in coordinates where $\partial_\mu\bar h^{\mu\nu} = 0$. Then $\partial_\mu(T^{\mu\nu} + t^{\mu\nu}) = 0$ exactly, and [[#lem-virial]] applies to the sum. In a slow, weakly bound source $t^{00}$ is smaller than $\rho c^2$ by $v^2/c^2$, so $I_{ij}$ is still the second mass moment and the orbit may be taken from Newton. The field $t^{\mu\nu}$ is not confined to the source, and handling its slow fall-off takes care; Poisson and Will, *Gravity* (2014), chapters 6 to 11, do this in full.
:::

::: example An eclipsing binary for LISA {#ex-lisa}
ZTF J1539+5027 is a pair of white dwarfs of $0.610$ and $0.210\,M_\odot$ that orbit each other in $414.8\,\mathrm{s}$, about $2.34\,\mathrm{kpc}$ away. They eclipse, because the orbit is seen nearly edge-on: the inclination is $\iota = 84.2^\circ$. Find the two polarisations at the Earth for a circular orbit of any inclination, then the numbers for this one.
::: solution
Let the orbit lie in the $xy$-plane, with relative position $a(\cos\omega t, \sin\omega t, 0)$ and reduced mass $\mu$. Then $I_{xx} = \tfrac12\mu a^2(1 + \cos2\omega t)$, $I_{yy} = \tfrac12\mu a^2(1 - \cos2\omega t)$, $I_{xy} = \tfrac12\mu a^2\sin2\omega t$, and

$$
\ddot I_{xx} = -\ddot I_{yy} = -2\mu a^2\omega^2\cos2\omega t, \qquad \ddot I_{xy} = -2\mu a^2\omega^2\sin2\omega t .
$$

The observer is in the direction $\mathbf n = (\sin\iota, 0, \cos\iota)$. Two unit vectors perpendicular to $\mathbf n$ are $\mathbf p = (\cos\iota, 0, -\sin\iota)$ and $\mathbf q = (0, 1, 0)$. By [[#eq-lambda]] in this basis, $h_+ = \frac{G}{c^4r}(\ddot I_{pp} - \ddot I_{qq})$ and $h_\times = \frac{2G}{c^4r}\ddot I_{pq}$, with $I_{pp} = I_{ij}p_ip_j$ and so on. Here $\ddot I_{pp} = \cos^2\iota\,\ddot I_{xx}$, $\ddot I_{qq} = \ddot I_{yy}$ and $\ddot I_{pq} = \cos\iota\,\ddot I_{xy}$, hence

$$
h_+ = -h_0\,\frac{1 + \cos^2\iota}{2}\cos2\omega t_r, \qquad h_\times = -h_0\cos\iota\,\sin2\omega t_r, \qquad h_0 = \frac{4G\mu a^2\omega^2}{c^4r},
$$ {#eq-binary-pattern}

with $t_r = t - r/c$. Kepler's law turns $h_0$ into the [[gravitation/gravitational-waves#eq-binary-strain|formula with the chirp mass]] of [[gravitation/gravitational-waves]].

For the numbers, $\omega = 2\pi/414.8\,\mathrm{s} = 0.01515\,\mathrm{s^{-1}}$ and $a = (GM/\omega^2)^{1/3} = 7.80\times 10^7\,\mathrm{m}$, a fifth of the distance to the Moon. The relative speed is $a\omega = 1.18\times 10^6\,\mathrm{m/s} = 0.0039c$, so the slow-motion formula is excellent. With $\mu = 0.1562\,M_\odot$, $G\mu = 2.073\times 10^{19}\,\mathrm{m^3/s^2}$, and $r = 7.22\times 10^{19}\,\mathrm{m}$,

$$
h_0 = \frac{4\times 2.073\times 10^{19}\times(1.181\times 10^6)^2}{(2.998\times 10^8)^4\times 7.22\times 10^{19}} = 1.98\times 10^{-22}.
$$

Edge-on, $\cos\iota = 0.101$, so the plus amplitude is $1.00\times 10^{-22}$ and the cross amplitude only $2.0\times 10^{-23}$. The waves arrive at $2/P = 4.8\,\mathrm{mHz}$, in the middle of the band of the space detector LISA.
:::
:::

::: widget plot
f: (1 + cos(inc*pi/180)^2)/2*cos(2*x); cos(inc*pi/180)*sin(2*x)
x: 0, 2pi
y: -1.2, 1.2
piticks: true
sliders: inc=60:0:180:1
labels: $h_+/h_0$; $h_\times/h_0$
caption: The two polarisations of [[#eq-binary-pattern]], up to a common sign, against orbital phase over one orbit; the slider is the inclination $\iota$ in degrees. Two full waves fit in one orbit. At $\iota = 0$ the amplitudes are equal and a quarter of a wave apart: circular polarisation. At $90^\circ$ the cross wave is gone and the plus wave has half its face-on size. Past $90^\circ$ the cross wave changes sign, because the orbit is now seen to turn the other way. A detector that measures both polarisations measures the inclination.
:::

::: quiz
A perfectly spherical star pulsates violently, its radius changing by ten per cent every millisecond. What does the quadrupole formula predict for a distant detector?
- [ ] A strong signal at $1\,\mathrm{kHz}$.
- [ ] A strong signal at $2\,\mathrm{kHz}$, twice the pulsation frequency.
- [x] No signal at any frequency.
- [ ] A signal from the poles only.
::: solution
By symmetry $I_{ij} = \tfrac13\delta_{ij}I_{kk}$ at every moment, so $Q_{ij} = 0$. The trace $I_{kk}$ does oscillate, but $\Lambda_{ij,kl}$ removes it. The exact theory agrees: by Birkhoff's theorem, [[general-relativity/spherical-spacetimes#thm-birkhoff]], the outside of the star is the static Schwarzschild metric.
:::
:::

## The energy of a wave {#energy}

Does the wave carry energy? In the linear theory the question has no answer. The Riemann tensor of the wave is of first order and the Ricci tensor is zero. Nor can there be a local energy density built from first derivatives of the metric, since those can be made to vanish at any chosen point. But a wave extends over many wavelengths, and an average over several of them cannot be removed by a choice of coordinates at a point.

::: intuition The sticky bead
Two beads slide, with a little friction, on a stiff rod that lies across the path of a wave. The rod holds its length by its elastic forces; the beads try to follow [[#eq-tidal]]. They rub back and forth, and rod and beads get warm. The heat came from somewhere. This argument, put forward by Richard Feynman and Hermann Bondi in 1957, settled for most physicists whether the waves are real. It remained to say how much energy there is.
:::

Write the metric as a slowly varying **background** plus a wave, $g_{\mu\nu} = g^{\mathrm B}_{\mu\nu} + h_{\mu\nu}$, and expand the vacuum equation in powers of $h$:

$$
0 = R_{\mu\nu}[g] = R_{\mu\nu}[g^{\mathrm B}] + R^{(1)}_{\mu\nu} + R^{(2)}_{\mu\nu} + \dots
$$

Average over a region several wavelengths across, on which the background hardly changes. The linear term averages to zero, because it oscillates. (There are second-order corrections to the oscillating part of the metric; they average to zero for the same reason.) What is left says that the wave curves the background:

$$
R_{\mu\nu}[g^{\mathrm B}] = -\bigl\langle R^{(2)}_{\mu\nu}\bigr\rangle .
$$ {#eq-averaged}

We need one rule for averages. The mean of a total derivative is the difference of boundary values divided by the size of the region, so it is negligible, and we may integrate by parts: $\langle A\,\partial_\mu B\rangle = -\langle B\,\partial_\mu A\rangle$.

::: theorem The energy–momentum of gravitational waves {#thm-isaacson}
Averaged over several wavelengths, a wave in vacuum acts on the background as if it had the stress–energy tensor

$$
t_{\mu\nu} = \frac{c^4}{32\pi G}\bigl\langle\partial_\mu h^{\mathrm{TT}}_{ij}\,\partial_\nu h^{\mathrm{TT}}_{ij}\bigr\rangle, \qquad G_{\mu\nu}[g^{\mathrm B}] = \frac{8\pi G}{c^4}\,t_{\mu\nu} .
$$ {#eq-isaacson}
:::

::: proof
On the scale of a few wavelengths the background is flat, and we use TT gauge: $h = 0$, $\partial^\alpha h_{\alpha\beta} = 0$, $\Box h_{\alpha\beta} = 0$. To second order the connection is $\Gamma^\rho{}_{\mu\nu} = \Gamma^{(1)\rho}{}_{\mu\nu} - h^{\rho\sigma}\Gamma^{(1)}_{\sigma\mu\nu}$, with $\Gamma^{(1)}$ from [[#eq-linear-gamma]]. The Ricci tensor is

$$
R_{\mu\nu} = \partial_\lambda\Gamma^\lambda{}_{\mu\nu} - \partial_\nu\Gamma^\lambda{}_{\lambda\mu} + \Gamma^\lambda{}_{\lambda\sigma}\Gamma^\sigma{}_{\mu\nu} - \Gamma^\lambda{}_{\nu\sigma}\Gamma^\sigma{}_{\lambda\mu} .
$$

The second-order parts of the first two terms are total derivatives, and average to zero. In the third, $\Gamma^{(1)\lambda}{}_{\lambda\sigma} = \tfrac12\partial_\sigma h = 0$. Only the last survives:

$$
\bigl\langle R^{(2)}_{\mu\nu}\bigr\rangle = -\bigl\langle\Gamma^{(1)\lambda}{}_{\nu\sigma}\,\Gamma^{(1)\sigma}{}_{\mu\lambda}\bigr\rangle .
$$

Split each factor into its symmetric and antisymmetric parts,

$$
2\Gamma^{(1)}_{\lambda\nu\sigma} = \partial_\nu h_{\lambda\sigma} + \bigl(\partial_\sigma h_{\lambda\nu} - \partial_\lambda h_{\sigma\nu}\bigr), \qquad 2\Gamma^{(1)}_{\sigma\mu\lambda} = \partial_\mu h_{\sigma\lambda} + \bigl(\partial_\lambda h_{\sigma\mu} - \partial_\sigma h_{\lambda\mu}\bigr),
$$

where the brackets are antisymmetric in $\lambda\sigma$. Cross terms between a symmetric and an antisymmetric factor vanish. The product of the two brackets is

$$
2\,\partial_\sigma h_{\lambda\nu}\,\partial^\lambda h^\sigma{}_\mu - 2\,\partial_\sigma h_{\lambda\nu}\,\partial^\sigma h^\lambda{}_\mu ,
$$

and integration by parts turns its average into $-2\langle h_{\lambda\nu}\,\partial^\lambda\partial_\sigma h^\sigma{}_\mu\rangle + 2\langle h_{\lambda\nu}\,\Box h^\lambda{}_\mu\rangle$, which is zero in this gauge. So

$$
\bigl\langle R^{(2)}_{\mu\nu}\bigr\rangle = -\tfrac14\bigl\langle\partial_\mu h_{\alpha\beta}\,\partial_\nu h^{\alpha\beta}\bigr\rangle .
$$ {#eq-second-order}

Its trace is $-\tfrac14\langle\partial_\mu h_{\alpha\beta}\,\partial^\mu h^{\alpha\beta}\rangle = \tfrac14\langle h_{\alpha\beta}\Box h^{\alpha\beta}\rangle = 0$. By [[#eq-averaged]] the background then has $R[g^{\mathrm B}] = 0$ and $G_{\mu\nu}[g^{\mathrm B}] = \tfrac14\langle\partial_\mu h_{\alpha\beta}\partial_\nu h^{\alpha\beta}\rangle$. In TT gauge only spatial components contribute; multiply by $c^4/8\pi G$.
:::

This is the **Isaacson tensor**. It is conserved, $\partial^\mu t_{\mu\nu} = 0$, by the same two rules. Although we computed in TT gauge, the average is gauge invariant to this order (Isaacson 1968; Misner, Thorne and Wheeler, §35.15). For a wave along $z$, $h_{ij}$ depends on $t - z/c$, and $t^{00} = t^{0z}$: the energy moves at the speed of light. The energy per unit area and time is

$$
F = c\,t^{00} = \frac{c^3}{32\pi G}\bigl\langle\dot h^{\mathrm{TT}}_{ij}\,\dot h^{\mathrm{TT}}_{ij}\bigr\rangle = \frac{c^3}{16\pi G}\bigl\langle\dot h_+^2 + \dot h_\times^2\bigr\rangle .
$$ {#eq-flux}

::: example How bright was GW150914? {#ex-flux}
Shortly before its peak the first detected signal had a strain of about $1.0\times 10^{-21}$ at $150\,\mathrm{Hz}$. Find the energy flux at the Earth for one polarisation, and the electric field amplitude of a radio wave with the same flux.
::: solution
For $h_+ = h\cos2\pi ft$ the average $\langle\dot h_+^2\rangle$ is $\tfrac12(2\pi f)^2h^2$. The prefactor is $c^3/16\pi G = 8.03\times 10^{33}\,\mathrm{J\,s/m^2}$, so

$$
F = 8.03\times 10^{33}\times\tfrac12\times(942.5)^2\times 10^{-42}\,\mathrm{W/m^2} = 3.6\times 10^{-3}\,\mathrm{W/m^2},
$$

comparable with the light of the full Moon, from an event over a billion light years away. A radio wave with this flux has $\tfrac12E^2/(\mu_0c) = F$, that is $E = \sqrt{2\times 376.7\times 3.6\times 10^{-3}} = 1.6\,\mathrm{V/m}$, which any receiver would register. The gravitational wave moved a $4\,\mathrm{km}$ arm by $2\times 10^{-18}\,\mathrm{m}$. The energy is ordinary; the coupling is tiny, because $c^3/G$ is large.
:::
:::

## The power of a source {#power}

Everything is now in place for the formula with which we began.

::: theorem Quadrupole luminosity {#thm-luminosity}
A slowly moving source radiates in gravitational waves the power

$$
P = \frac{G}{5c^5}\bigl\langle\dddot Q_{ij}\,\dddot Q_{ij}\bigr\rangle .
$$ {#eq-luminosity}
:::

::: proof
Put [[#eq-quadrupole]] into [[#eq-flux]] and integrate over a sphere of radius $r$. The operator $\Lambda$ is a projection, $\Lambda_{ij,kl}\Lambda_{ij,mn}S_{kl}S_{mn} = \Lambda_{kl,mn}S_{kl}S_{mn}$ for symmetric $S$, so

$$
P = r^2\,\frac{c^3}{32\pi G}\Bigl(\frac{2G}{c^4r}\Bigr)^2\int\Lambda_{ij,kl}(\mathbf n)\,\dd\Omega\,\bigl\langle\dddot Q_{ij}\dddot Q_{kl}\bigr\rangle = \frac{G}{8\pi c^5}\int\Lambda_{ij,kl}(\mathbf n)\,\dd\Omega\,\bigl\langle\dddot Q_{ij}\dddot Q_{kl}\bigr\rangle .
$$

Expand $\Lambda$ with $P_{ij} = \delta_{ij} - n_in_j$. For a symmetric trace-free $S_{ij}$,

$$
\Lambda_{ij,kl}S_{ij}S_{kl} = S_{ij}S_{ij} - 2n_jn_kS_{ij}S_{ik} + \tfrac12n_in_jn_kn_l\,S_{ij}S_{kl} .
$$

The angular integrals follow from symmetry. The integral of $n_in_j$ must be a multiple of $\delta_{ij}$, with trace $4\pi$. The integral of $n_in_jn_kn_l$ must be totally symmetric, and contracting two pairs gives $4\pi$ again:

$$
\int n_in_j\,\dd\Omega = \frac{4\pi}{3}\delta_{ij}, \qquad \int n_in_jn_kn_l\,\dd\Omega = \frac{4\pi}{15}\bigl(\delta_{ij}\delta_{kl} + \delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}\bigr).
$$

Since $S$ has no trace, the three terms integrate to

$$
4\pi\Bigl(1 - \frac23 + \frac12\cdot\frac{2}{15}\Bigr)S_{ij}S_{ij} = \frac{8\pi}{5}\,S_{ij}S_{ij},
$$

and $\frac{G}{8\pi c^5}\cdot\frac{8\pi}{5} = \frac{G}{5c^5}$.
:::

The $5$ is geometry: two fifths of the squared quadrupole survives the projection, on average over directions. The constant $G/c^5 = 2.76\times 10^{-53}\,\mathrm{W^{-1}}$ makes every laboratory source hopeless.

### Binaries

For the circular binary of [[#ex-lisa]], $\dddot Q_{ij}\dddot Q_{ij} = 32\,\mu^2a^4\omega^6$, and

$$
P = \frac{32}{5}\,\frac{G}{c^5}\,\mu^2a^4\omega^6 .
$$ {#eq-circular-power}

What this loss does to the orbit is the [[gravitation/gravitational-waves#thm-chirp|chirp]] of [[gravitation/gravitational-waves]]. The radiation is not isotropic. With [[#eq-binary-pattern]] in [[#eq-flux]],

$$
\deriv{P}{\Omega} = \frac{2G\mu^2a^4\omega^6}{\pi c^5}\Bigl[\Bigl(\frac{1 + \cos^2\iota}{2}\Bigr)^2 + \cos^2\iota\Bigr].
$$ {#eq-angular-power}

The bracket is $2$ along the axis, $\tfrac14$ in the orbital plane and $\tfrac45$ on average. A binary seen face-on is eight times brighter than the same one seen edge-on, so catalogues of detections contain more face-on systems than a random sample would.

On an eccentric orbit the stars move fastest at periastron, and $\dddot Q_{ij}$ depends on high powers of the speed. Averaging [[#eq-luminosity]] over a Kepler ellipse of eccentricity $e$ and semi-major axis $a$, Peters and Mathews (1963) found

$$
P = \frac{32}{5}\,\frac{G^4}{c^5}\,\frac{m_1^2m_2^2M}{a^5}\,F(e), \qquad F(e) = \frac{1 + \frac{73}{24}e^2 + \frac{37}{96}e^4}{(1 - e^2)^{7/2}} .
$$ {#eq-peters}

The average is an elementary integral over the eccentric anomaly; it is done in Maggiore (2007), §4.1.2. Check it numerically for one value of $e$ with the methods of [[computation/integrating-motion]] if you want to be sure of the fractions.

::: widget plot
f: log10((1 + 73/24*x^2 + 37/96*x^4)/(1 - x^2)^3.5); log10((1 + 7/8*x^2)/(1 - x^2)^2)
x: 0, 0.95
y: 0, 4.2
labels: energy, $\log_{10}F(e)$; angular momentum, $\log_{10}\bigl[(1 + \tfrac78e^2)/(1 - e^2)^2\bigr]$
caption: How eccentricity $e$ (horizontal axis) enhances the losses [[#eq-peters]] and [[#eq-peters-j]] at fixed semi-major axis, on a logarithmic scale. Read off $e = 0.617$, the Hulse–Taylor orbit: $1.07$, a factor of $12$. At $e = 0.9$ the energy loss is up by more than a thousand, the angular momentum loss by only $47$. That gap is why orbits become circular: near periastron, where most of the radiation is emitted, the orbit loses much energy and little angular momentum.
:::

::: example Three millimetres per orbit {#ex-hulse-taylor}
PSR B1913+16 has masses $1.438$ and $1.390\,M_\odot$, period $27\,907\,\mathrm{s}$ and $e = 0.6171$. Find the radiated power and the change of the semi-major axis in one orbit.
::: solution
Kepler's law gives $a = (GMP_b^2/4\pi^2)^{1/3} = 1.949\times 10^9\,\mathrm{m}$, less than three solar radii. A circular orbit of this size would radiate

$$
\frac{32}{5}\,\frac{(GM_\odot)^5}{G\,c^5a^5}\,(1.438\times 1.390)^2\times 2.828 = 6.55\times 10^{23}\,\mathrm{W},
$$

and $F(0.6171) = 11.85$ raises this to $P = 7.76\times 10^{24}\,\mathrm{W}$. The orbital energy is $E = -Gm_1m_2/2a = -1.353\times 10^{41}\,\mathrm{J}$. Since $a \propto 1/\lvert E\rvert$,

$$
\frac{\dot a}{a} = -\frac{P}{\lvert E\rvert} = -5.74\times 10^{-17}\,\mathrm{s^{-1}}, \qquad \Delta a = -5.74\times 10^{-17}\times 1.949\times 10^9\times 27\,907\,\mathrm{m} = -3.1\,\mathrm{mm}
$$

per orbit, or $3.5\,\mathrm{m}$ a year. This is the number at the start of the chapter, now traced back to Einstein's equation. It is seen through the period, which falls by $2.4\times 10^{-12}$ seconds per second, the [[gravitation/gravitational-waves#ex-hulse-taylor|value that is compared with the timing data]] in [[gravitation/gravitational-waves]].
:::
:::

### Angular momentum and the reaction on the source

The energy must come out of the source. To lowest order the reaction of the field on a slow source is a Newtonian force with the potential (derived by William Burke and by Kip Thorne; see Misner, Thorne and Wheeler, ch. 36)

$$
\Phi_{\mathrm{RR}} = \frac{G}{5c^5}\,\frac{\dd^5Q_{ij}}{\dd t^5}\,x_ix_j .
$$ {#eq-reaction}

It resembles the self-force on an accelerated charge: an odd number of time derivatives, so that it changes sign when time is reversed.

::: proposition Loss of angular momentum {#prop-angular}
A slow source loses angular momentum at the mean rate

$$
\deriv{J_i}{t} = -\frac{2G}{5c^5}\,\varepsilon_{ijk}\bigl\langle\ddot Q_{jl}\,\dddot Q_{kl}\bigr\rangle .
$$ {#eq-angular-loss}
:::

::: proof
Accept [[#eq-reaction]] and check it against the energy first. The power of the force on the matter is

$$
-\int\rho\,v_i\,\partial_i\Phi_{\mathrm{RR}}\,\dd^3x = -\frac{2G}{5c^5}\,Q^{(5)}_{ij}\int\rho\,v_ix_j\,\dd^3x = -\frac{G}{5c^5}\,Q^{(5)}_{ij}\,\dot Q_{ij},
$$

since $\int\rho(v_ix_j + x_iv_j) = \dot I_{ij}$ and the trace drops out. Two integrations by parts give $-\frac{G}{5c^5}\langle\dddot Q_{ij}\dddot Q_{ij}\rangle$, minus the luminosity. The torque is

$$
-\varepsilon_{ijk}\int\rho\,x_j\,\partial_k\Phi_{\mathrm{RR}}\,\dd^3x = -\frac{2G}{5c^5}\,\varepsilon_{ijk}\,Q^{(5)}_{kl}I_{jl} ,
$$

where the trace part of $I_{jl}$ gives $\varepsilon_{ijk}Q^{(5)}_{kj} = 0$. Move two derivatives from $Q^{(5)}_{kl}$ to $Q_{jl}$.
:::

For a circular binary the result is $\dot J = -P/\omega$, as it must be for a pattern that rotates rigidly at angular velocity $\omega$. For an ellipse the average is

$$
\deriv{J}{t} = -\frac{32}{5}\,\frac{G^{7/2}}{c^5}\,\frac{m_1^2m_2^2M^{1/2}}{a^{7/2}}\,\frac{1 + \frac78e^2}{(1 - e^2)^2},
$$ {#eq-peters-j}

and from it and [[#eq-peters]] follows that eccentricity decays with the orbit ([[#exr-circular]]).

## Where the linear theory ends {#beyond}

Two assumptions went in: weak fields and slow motion. For a bound system they are one, because $v^2/c^2 \sim GM/c^2a$. The Hulse–Taylor stars have $x \equiv (GM\omega/c^3)^{2/3} \approx 2\times 10^{-6}$ and the corrections are far below anything measured in the decay. For GW150914, at a wave frequency of only $35\,\mathrm{Hz}$, $x = 0.113$ and $v/c = 0.34$. The **post-Newtonian** expansion supplies the corrections. For a circular orbit of masses with $\nu = \mu/M$ the frequency grows as

$$
\dot\omega = \frac{96}{5}\,\nu\,\Bigl(\frac{GM\omega}{c^3}\Bigr)^{5/3}\omega^2\Bigl[1 - \Bigl(\frac{743}{336} + \frac{11}{4}\nu\Bigr)x + 4\pi\,x^{3/2} + \dots\Bigr].
$$

With $x = 0.113$ and $\nu = \tfrac14$ the second and third terms are $-0.33$ and $+0.48$: the series is hardly useful, and it gets worse as the frequency rises. The term $4\pi x^{3/2}$ is a new effect, the **tail**: part of the wave is scattered by the curvature around the source and arrives late, inside the light cone. Terms up to $x^{9/2}$ are known. The last orbits and the merger need the full equations on a computer. After decades of unstable codes, Frans Pretorius evolved a black-hole binary through merger in 2005, and two other groups followed within months. The signal ends in the damped oscillation of a Kerr black hole ([[general-relativity/rotating-black-holes]]), and the energy of the whole event can be checked against the area theorem [[general-relativity/rotating-black-holes#thm-area]].

::: history Forty years of doubt
Einstein obtained waves from the linearised equations in 1916, with a mistake that made spherical sources radiate. In 1918 he corrected it and gave the quadrupole formula, still wrong by a factor of $2$, which Eddington put right in 1922. Also in 1918, Josef Lense and Hans Thirring worked out the field of a rotating body. Whether the waves are more than coordinates remained in dispute. In 1936 Einstein himself, with Nathan Rosen, briefly thought he had proved that they do not exist.

The question was settled at a time when no one could hope to detect anything. In 1956 Felix Pirani pointed out that the Riemann tensor, through geodesic deviation, is what a detector measures. At a conference in Chapel Hill in January 1957 Feynman used that result for the sticky-bead argument, which Bondi published in the same year. In 1962 Bondi, M. G. J. van der Burg and A. W. K. Metzner, and Rainer Sachs, showed in the full nonlinear theory that an isolated source which emits waves loses mass. Philip Peters and Jon Mathews treated the binary in 1963, and Richard Isaacson gave the averaged stress–energy tensor in 1968, six years before the binary pulsar was found.
:::

## Where this leads {#leads}

The split into background and wave used here is also the way to study small disturbances of black holes and of the expanding universe. In [[general-relativity/cosmological-spacetimes]] the background is the FLRW metric, and inflation is expected to have left gravitational waves on it. The detectors, sources and the measured decay of binary pulsars are in [[gravitation/gravitational-waves]]. For a full treatment of post-Newtonian theory see Poisson and Will (2014); for detectors and sources, Maggiore (2007).

::: summary
- To first order in $h_{\mu\nu}$ the curvature is a sum of second derivatives, [[#eq-linear-riemann]], unchanged by $h_{\mu\nu} \to h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu$. An oscillating metric is a wave only if its curvature oscillates.
- In Lorenz gauge, $\partial^\mu\bar h_{\mu\nu} = 0$, Einstein's equation is $\Box\bar h_{\mu\nu} = -(16\pi G/c^4)T_{\mu\nu}$. Steady rotation gives $h_{0i} = -(2G/c^3r^3)(\mathbf J\times\mathbf x)_i$, gravitomagnetism.
- A vacuum wave has $10 - 4 - 4 = 2$ polarisations, transverse and traceless, with helicity $\pm2$. The projector $\Lambda_{ij,kl}$ extracts them, and $R_{0i0j} = -\ddot h^{\mathrm{TT}}_{ij}/2c^2$ is what detectors feel.
- Conservation gives $\int T^{ij}\dd^3x = \tfrac12\ddot I_{ij}$ and hence $h^{\mathrm{TT}}_{ij} = (2G/c^4r)\,\ddot Q^{\mathrm{TT}}_{ij}(t - r/c)$. Conservation of mass, momentum and angular momentum forbids the lower multipoles.
- The averaged second-order Ricci tensor gives waves the stress–energy tensor $t_{\mu\nu} = (c^4/32\pi G)\langle\partial_\mu h_{ij}\partial_\nu h_{ij}\rangle$ and the flux $(c^3/16\pi G)\langle\dot h_+^2 + \dot h_\times^2\rangle$.
- The power is $(G/5c^5)\langle\dddot Q_{ij}\dddot Q_{ij}\rangle$. A circular binary emits $(32/5)(G/c^5)\mu^2a^4\omega^6$, most strongly along its axis; eccentricity multiplies this by $F(e)$.
- The formula needs $v \ll c$. Compact binaries near merger need post-Newtonian corrections and numerical relativity.
:::

## Exercises {#exercises}

::: exercise A rotated detector {level=1 check="0.5"}
A wave has $h_+ = h$ and $h_\times = 0$ with respect to axes $x$, $y$. A detector's arms lie along axes turned by $30^\circ$ about the direction of travel. What is the plus amplitude in the detector's axes, as a multiple of $h$?
::: solution
From [[#eq-spin-two]], $h'_+ = h\cos60^\circ = 0.5\,h$. The rest appears as $h'_\times = -h\sin60^\circ = -0.866\,h$, to which these arms are blind. At $45^\circ$ the detector would see nothing at all.
:::
:::

::: exercise The flux from a white-dwarf binary {level=1 check="3.8e-14"}
Use the amplitudes of [[#ex-lisa]], $h_+ = 1.00\times 10^{-22}$ and $h_\times = 2.0\times 10^{-23}$ at $4.82\,\mathrm{mHz}$, to find the energy flux at the Earth in $\mathrm{W/m^2}$, to two significant figures.
::: solution
Both polarisations are sinusoidal, so $\langle\dot h_+^2 + \dot h_\times^2\rangle = \tfrac12(2\pi f)^2(h_+^2 + h_\times^2)$. With $2\pi f = 0.03028\,\mathrm{s^{-1}}$ and $h_+^2 + h_\times^2 = 1.04\times 10^{-44}$, [[#eq-flux]] gives

$$
F = 8.03\times 10^{33}\times\tfrac12\times 9.17\times 10^{-4}\times 1.04\times 10^{-44}\,\mathrm{W/m^2} = 3.8\times 10^{-14}\,\mathrm{W/m^2}.
$$
:::
:::

::: exercise A mountain on a pulsar {level=2 check="7.3e27"}
The Crab pulsar turns $29.6$ times a second. Suppose its moments of inertia about the two axes in its equator differ by $\eps I$, where $I = 1.0\times 10^{38}\,\mathrm{kg\,m^2}$ is the moment about the spin axis and $\eps = 1.0\times 10^{-5}$. Find the power radiated in gravitational waves, in watts, to two significant figures. The pulsar loses $4.3\times 10^{31}\,\mathrm{W}$ of rotational energy; what $\eps$ would explain that?
::: hint
Moments of inertia and second mass moments along the body axes are related by $I^{\mathrm{inertia}}_x - I^{\mathrm{inertia}}_y = -(I_{xx} - I_{yy})$. Compare the rotating $I_{ij}$ with that of a binary.
:::
::: solution
In the body the second mass moments along the two equatorial axes differ by $\eps I$. Rotation at $\Omega$ makes $I_{xx} = \text{const} + \tfrac12\eps I\cos2\Omega t$, $I_{yy} = \text{const} - \tfrac12\eps I\cos2\Omega t$ and $I_{xy} = \tfrac12\eps I\sin2\Omega t$. This is the binary with $\mu a^2$ replaced by $\eps I$, so [[#eq-circular-power]] becomes

$$
P = \frac{32}{5}\,\frac{G}{c^5}\,\eps^2I^2\Omega^6 .
$$

With $\Omega = 186.0\,\mathrm{s^{-1}}$, $\Omega^6 = 4.138\times 10^{13}\,\mathrm{s^{-6}}$ and

$$
P = 6.4\times 2.756\times 10^{-53}\times 10^{-10}\times 10^{76}\times 4.138\times 10^{13}\,\mathrm{W} = 7.3\times 10^{27}\,\mathrm{W}.
$$

To carry away all of the spin-down power one would need $\eps = 10^{-5}\sqrt{4.3\times 10^{31}/7.3\times 10^{27}} = 7.7\times 10^{-4}$. Searches with LIGO and Virgo have found no signal, and show that gravitational waves take at most about a ten-thousandth of the spin-down power, so $\eps$ is below about $10^{-5}$.
:::
:::

::: exercise A mass on a spring {level=2}
Two equal masses oscillate along the $z$-axis about their common centre. Only $I_{zz}(t)$ is non-zero. Show that an observer at angle $\theta$ from the axis receives a purely plus-polarised wave with $h_+ = \frac{G}{c^4r}\ddot I_{zz}\sin^2\theta$ (with the sign that belongs to the axis $\mathbf p$ in the plane of $\mathbf n$ and $z$). Integrate the flux over directions and confirm [[#eq-luminosity]].
::: solution
With $\mathbf n = (\sin\theta, 0, \cos\theta)$, $\mathbf p = (\cos\theta, 0, -\sin\theta)$ and $\mathbf q = (0, 1, 0)$, the only non-zero projection is $I_{pp} = \sin^2\theta\,I_{zz}$. So $h_+ = \frac{G}{c^4r}(\ddot I_{pp} - \ddot I_{qq}) = \frac{G}{c^4r}\sin^2\theta\,\ddot I_{zz}$ and $h_\times = \frac{2G}{c^4r}\ddot I_{pq} = 0$. Nothing is sent along the axis, from where the motion is seen end-on. From [[#eq-flux]],

$$
P = r^2\int F\,\dd\Omega = \frac{c^3}{16\pi G}\,\frac{G^2}{c^8}\,\langle\dddot I_{zz}^2\rangle\int\sin^4\theta\,\dd\Omega = \frac{G}{16\pi c^5}\cdot\frac{32\pi}{15}\,\langle\dddot I_{zz}^2\rangle = \frac{2G}{15c^5}\langle\dddot I_{zz}^2\rangle,
$$

using $\int_0^\pi\sin^5\theta\,\dd\theta = 16/15$. On the other hand $Q_{ij} = I_{zz}\diag(-\tfrac13, -\tfrac13, \tfrac23)$, so $\dddot Q_{ij}\dddot Q_{ij} = \tfrac69\dddot I_{zz}^2 = \tfrac23\dddot I_{zz}^2$, and [[#eq-luminosity]] gives $\frac{G}{5c^5}\cdot\frac23\langle\dddot I_{zz}^2\rangle$, the same.
:::
:::

::: exercise From the pattern to 32/5 {level=2 check="32/5"}
Integrate [[#eq-angular-power]] over all directions. What number multiplies $G\mu^2a^4\omega^6/c^5$?
::: solution
With $u = \cos\iota$,

$$
\int\Bigl[\frac{(1 + u^2)^2}{4} + u^2\Bigr]\dd\Omega = 2\pi\int_{-1}^{1}\Bigl(\frac14 + \frac32u^2 + \frac14u^4\Bigr)\dd u = 2\pi\Bigl(\frac12 + 1 + \frac{1}{10}\Bigr) = \frac{16\pi}{5}.
$$

Multiplied by $2/\pi$ this is $32/5$, in agreement with [[#eq-circular-power]]. The mean of the bracket is $\frac{16\pi}{5}/4\pi = \tfrac45$, so an observer on the axis sees $2.5$ times the average.
:::
:::

::: exercise The turning plane of a satellite {level=2 #exr-lageos check="30.7"}
Show that the force [[#eq-gravitomagnetic-force]] makes the plane of a circular orbit of radius $a$ precess about $\mathbf J$ with angular velocity $2GJ/c^2a^3$. Evaluate it for the LAGEOS satellite, $a = 1.2270\times 10^7\,\mathrm{m}$, with $J = 5.86\times 10^{33}\,\mathrm{kg\,m^2/s}$ for the Earth, in milliarcseconds per year.
::: hint
Compute the torque per unit mass $\mathbf x\times(\mathbf v\times\mathbf B_g)$ and average over one orbit, with $\mathbf v = \omega\,\hat{\boldsymbol\ell}\times\mathbf x$ and $\langle n_in_j\rangle = \tfrac12(\delta_{ij} - \hat\ell_i\hat\ell_j)$.
:::
::: solution
On a circular orbit $\mathbf x\cdot\mathbf v = 0$, so $\mathbf x\times(\mathbf v\times\mathbf B_g) = \mathbf v(\mathbf x\cdot\mathbf B_g)$, and $\mathbf x\cdot\mathbf B_g = -\frac{2G}{c^2a^2}(3 - 1)\,\mathbf J\cdot\mathbf n = -\frac{4G}{c^2a^2}\,\mathbf J\cdot\mathbf n$. With $\mathbf v = a\omega\,\hat{\boldsymbol\ell}\times\mathbf n$ the average is

$$
\langle\mathbf v\,(\mathbf J\cdot\mathbf n)\rangle = a\omega\,\hat{\boldsymbol\ell}\times\langle\mathbf n(\mathbf n\cdot\mathbf J)\rangle = \tfrac12a\omega\,\hat{\boldsymbol\ell}\times\mathbf J ,
$$

because the part of $\langle n_in_j\rangle J_j$ along $\hat{\boldsymbol\ell}$ drops out of the cross product. The orbital angular momentum per unit mass is $\boldsymbol\ell = a^2\omega\,\hat{\boldsymbol\ell}$, so

$$
\dot{\boldsymbol\ell} = -\frac{4G}{c^2a^2}\cdot\frac{a\omega}{2}\,\hat{\boldsymbol\ell}\times\mathbf J = \frac{2G}{c^2a^3}\,\mathbf J\times\boldsymbol\ell ,
$$

a precession about $\mathbf J$ in the direction of the Earth's rotation. Numerically $2GJ/c^2a^3 = 4.71\times 10^{-15}\,\mathrm{rad/s}$, which is $30.7$ milliarcseconds per year. The node of the orbit moves $1.8\,\mathrm{m}$ in a year. Laser ranging to the two LAGEOS satellites has confirmed the effect to some ten per cent; the difficulty is to separate it from the precession caused by the Earth's flattening, which is ten million times larger.
:::
:::

::: exercise The retarded field is in Lorenz gauge {level=2 #exr-lorenz}
Prove that the retarded solution [[#eq-retarded]] satisfies $\partial^\mu\bar h_{\mu\nu} = 0$ if $T_{\mu\nu}$ is conserved and vanishes outside a bounded region.
::: hint
Substitute $\mathbf x' = \mathbf x - \mathbf s$ so that the derivatives act on $T_{\mu\nu}$ only.
:::
::: solution
Change the integration variable to $\mathbf s = \mathbf x - \mathbf x'$:

$$
\bar h_{\mu\nu}(t, \mathbf x) = \frac{4G}{c^4}\int\frac{1}{\lvert\mathbf s\rvert}\,T_{\mu\nu}\bigl(t - \lvert\mathbf s\rvert/c,\ \mathbf x - \mathbf s\bigr)\,\dd^3s .
$$

Now $t$ and $\mathbf x$ occur only in the arguments of $T_{\mu\nu}$, and for fixed $\mathbf s$ a derivative with respect to $t$ or $\mathbf x$ is the derivative of $T_{\mu\nu}$ with respect to its own first or second argument. Because the integrand vanishes outside a bounded region of $\mathbf s$, and $1/\lvert\mathbf s\rvert$ is integrable at the origin, we may differentiate under the integral:

$$
\partial^\mu\bar h_{\mu\nu}(t, \mathbf x) = \frac{4G}{c^4}\int\frac{1}{\lvert\mathbf s\rvert}\,(\partial^\mu T_{\mu\nu})\bigl(t - \lvert\mathbf s\rvert/c,\ \mathbf x - \mathbf s\bigr)\,\dd^3s = 0 .
$$
:::
:::

::: exercise No curvature, no wave {level=3 #exr-converse}
Prove the converse of [[#thm-gauge]]: if the linear Riemann tensor of $h_{\mu\nu}$ vanishes throughout Minkowski space, there is a $\xi_\mu$ with $h_{\mu\nu} = -\partial_\mu\xi_\nu - \partial_\nu\xi_\mu$.
::: hint
Write the curvature as $\partial_\mu\Gamma_{\rho\nu\sigma} - \partial_\nu\Gamma_{\rho\mu\sigma}$ and use, twice, that a field $w_\nu$ on all of $\R^4$ with $\partial_\mu w_\nu = \partial_\nu w_\mu$ is a gradient.
:::
::: solution
Let $\Gamma_{\rho\nu\sigma} = \tfrac12(\partial_\nu h_{\rho\sigma} + \partial_\sigma h_{\rho\nu} - \partial_\rho h_{\nu\sigma})$. Zero curvature means $\partial_\mu\Gamma_{\rho\nu\sigma} = \partial_\nu\Gamma_{\rho\mu\sigma}$. For each fixed pair $\rho$, $\sigma$ this says that $w_\nu = \Gamma_{\rho\nu\sigma}$ has zero curl, so there are functions $M_{\rho\sigma}$ with

$$
\Gamma_{\rho\nu\sigma} = \partial_\nu M_{\rho\sigma} .
$$

Adding the definition of $\Gamma$ to itself with $\rho$ and $\sigma$ exchanged gives $\Gamma_{\rho\nu\sigma} + \Gamma_{\sigma\nu\rho} = \partial_\nu h_{\rho\sigma}$. Hence $\partial_\nu(h_{\rho\sigma} - M_{\rho\sigma} - M_{\sigma\rho}) = 0$, and since each $M_{\rho\sigma}$ is defined only up to a constant we can choose the constants so that

$$
h_{\rho\sigma} = M_{\rho\sigma} + M_{\sigma\rho} .
$$

Next, $\Gamma_{\rho\nu\sigma}$ is symmetric in $\nu$ and $\sigma$, so $\partial_\nu M_{\rho\sigma} = \partial_\sigma M_{\rho\nu}$. For fixed $\rho$ this is again zero curl, now of $w_\sigma = M_{\rho\sigma}$, and $M_{\rho\sigma} = -\partial_\sigma\xi_\rho$ for some function $\xi_\rho$. Then $h_{\rho\sigma} = -\partial_\sigma\xi_\rho - \partial_\rho\xi_\sigma$. By [[#thm-gauge]] the coordinates $x'^\mu = x^\mu + \xi^\mu$ remove $h$ altogether.
:::
:::

::: exercise Why LIGO's orbits are circular {level=3 #exr-circular check="6.8e-5"}
From [[#eq-peters]] and [[#eq-peters-j]] show that for small eccentricity $e \propto a^{19/12}$ as a binary shrinks. A binary has $e = 0.10$ when its semi-major axis is $a_1$. What is its eccentricity when $a = a_1/100$, to two significant figures?
::: hint
Use $E = -Gm_1m_2/2a$ and $J^2 = GM\mu^2a(1 - e^2)$. Find $\dd\ln(1 - e^2)/\dd\ln a$.
:::
::: solution
From $\lvert E\rvert \propto 1/a$, $\dot a/a = -P/\lvert E\rvert$, so with $K = \frac{G^3m_1m_2M}{c^5a^4}$

$$
\deriv{\ln a}{t} = -\frac{64}{5}K\,\frac{1 + \frac{73}{24}e^2 + \frac{37}{96}e^4}{(1 - e^2)^{7/2}} .
$$

Dividing [[#eq-peters-j]] by $J = \mu\sqrt{GMa(1 - e^2)}$ and using $\mu M = m_1m_2$,

$$
\deriv{\ln J}{t} = -\frac{32}{5}K\,\frac{1 + \frac78e^2}{(1 - e^2)^{5/2}} .
$$

Since $1 - e^2 \propto J^2/a$, $\dd\ln(1 - e^2) = 2\,\dd\ln J - \dd\ln a$, and

$$
\deriv{\ln(1 - e^2)}{\ln a} = \frac{(1 + \frac78e^2)(1 - e^2)}{1 + \frac{73}{24}e^2 + \frac{37}{96}e^4} - 1 = \Bigl(\frac78 - 1 - \frac{73}{24}\Bigr)e^2 + O(e^4) = -\frac{19}{6}e^2 + O(e^4).
$$

To lowest order $\ln(1 - e^2) = -e^2$, so $-2e\,\dd e/\dd\ln a = -\tfrac{19}{6}e^2$ and

$$
\deriv{\ln e}{\ln a} = \frac{19}{12}, \qquad e \propto a^{19/12} .
$$

For a shrinkage by $100$, $e = 0.10\times 100^{-19/12} = 0.10/1468 = 6.8\times 10^{-5}$. The Hulse–Taylor pair, with $e = 0.62$ today, will have $e \approx 5\times 10^{-6}$ when its waves reach $10\,\mathrm{Hz}$. An eccentric signal in a ground-based detector would mean that the binary formed recently, for instance by capture in a dense star cluster.
:::
:::
