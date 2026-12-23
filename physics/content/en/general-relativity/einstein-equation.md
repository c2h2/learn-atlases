Take a rigid box with mirrored walls and fill it with light of total energy $E$. By [[relativity/velocity-energy]] the box is harder to push: its inertia has grown by $E/c^2$. Does its gravitational pull grow by the same amount? Newton's equation $\nabla^2\Phi = 4\pi G\rho$ cannot say, because light has no rest mass to enter as $\rho$. The answer, which we shall reach in this chapter, has a twist. Pebbles floating *inside* the light are drawn together twice as strongly as the same energy in the form of cold matter would draw them, because the pressure of the light gravitates as well as its energy. Yet from outside, the box pulls exactly like a mass $E/c^2$, because the walls that hold the light in are under tension, and tension gravitates with the opposite sign.

To make such statements we need two things. The first is the right description of matter: a tensor that contains energy, momentum and stress together. The second is an equation that says how this tensor curves spacetime. [[general-relativity/curvature]] has prepared the left-hand side of that equation. Here we build the right-hand side, argue for the equation, fix its one constant from Newton's theory, and then derive it a second time from an action. Signature and curvature conventions are those of the earlier chapters: $\eta_{\mu\nu} = \diag(-1,1,1,1)$, $x^0 = ct$, $u_\mu u^\mu = -c^2$.

## Energy, momentum and their flow {#source}

The simplest matter is **dust**: a cloud of particles of mass $m$ that near any point all move with the same four-velocity $u^\mu$, and exert no forces on each other. Let $n$ be the number per unit volume in the frame in which they are locally at rest. In another frame the volume is Lorentz-contracted, so the density of particles is $\gamma n$ and their flux is $\gamma n\mathbf v$. Together these make the four-vector $N^\mu = nu^\mu = \gamma n(c, \mathbf v)$. Every particle carries four-momentum $p^\mu = mu^\mu$. The flow of four-momentum therefore needs two indices, one for what is carried and one for the direction in which it is carried:

$$
T^{\mu\nu} = p^\mu N^\nu = \rho\,u^\mu u^\nu, \qquad \rho = mn.
$$ {#eq-dust}

In a frame where the dust moves with speed $v$ the energy density is $T^{00} = \gamma^2\rho c^2$. One factor $\gamma$ is the energy of each particle, the other is the contraction of the volume. This is why no scalar and no vector will do as a relativistic source of gravity: energy density is one component of a tensor of rank two, and we have to take all of it.

::: definition Stress–energy tensor {#def-stress-energy}
The **stress–energy tensor** of matter is the symmetric tensor $T^{\mu\nu}$ whose components in a local inertial frame are

- $T^{00}$, the energy density;
- $T^{0i}$, the energy crossing unit area normal to $x^i$ per unit time, divided by $c$;
- $T^{i0}$, the density of the $i$ component of momentum, times $c$;
- $T^{ij}$, the $i$ component of momentum crossing unit area normal to $x^j$ per unit time: the pressures for $i = j$ and the shear stresses for $i \neq j$.

All components have the unit $\mathrm{J/m^3} = \mathrm{Pa}$.
:::

Symmetry is a physical statement. $T^{0i} = T^{i0}$ says that a flow of energy $\mathbf S$ carries momentum of density $\mathbf S/c^2$. $T^{ij} = T^{ji}$ says that a small cube is not spun up by its own stresses: the torque on a cube of side $L$ would be $L^3(T^{ij} - T^{ji})$ while its moment of inertia shrinks as $L^5$, the argument of [[continuum/stress-strain]].

A **perfect fluid** is matter with no heat flow and no shear stress in its rest frame, so that an observer moving with it sees the same in all directions: $T^{\mu\nu} = \diag(\rho c^2, p, p, p)$. Here $\rho c^2$ is the *total* proper energy density, rest energy and internal energy together. The tensor with these rest-frame components is

$$
T^{\mu\nu} = \Bigl(\rho + \frac{p}{c^2}\Bigr)u^\mu u^\nu + p\,g^{\mu\nu}.
$$ {#eq-perfect-fluid}

To check it, put $u^\mu = (c, 0, 0, 0)$ and $g^{\mu\nu} = \eta^{\mu\nu}$: the $00$ component is $(\rho c^2 + p) - p = \rho c^2$ and the $ij$ components are $p\,\delta^{ij}$. Both sides are tensors, so agreement in one frame is agreement in all. The invariants are $T_{\mu\nu}u^\mu u^\nu = \rho c^4$ and the trace

$$
T \equiv g_{\mu\nu}T^{\mu\nu} = -\rho c^2 + 3p.
$$ {#eq-trace}

::: example A fluid that moves past you {#ex-moving-fluid}
A fluid has proper density $\rho$ and pressure $p = w\rho c^2$. Find the energy density and the energy flux measured by an observer past whom it moves with speed $v = \beta c$ along $x$. For which $w$ does every observer measure the same energy density?
::: solution
Put $u^\mu = \gamma c(1, \beta, 0, 0)$ in [[#eq-perfect-fluid]]:

$$
T^{00} = (\rho c^2 + p)\gamma^2 - p = \gamma^2(\rho c^2 + \beta^2p) = \rho c^2\,\frac{1 + w\beta^2}{1 - \beta^2},
$$

$$
T^{0x} = (\rho c^2 + p)\gamma^2\beta = \rho c^2\,\frac{(1 + w)\beta}{1 - \beta^2},
$$

where the first line uses $\gamma^2 - 1 = \gamma^2\beta^2$. Energy density, energy flux and pressure are components of one tensor, and a change of frame mixes them.

The energy density is independent of $\beta$ only if $1 + w\beta^2 = 1 - \beta^2$ for all $\beta$, that is for $w = -1$. Then $T^{0x} = 0$ too, and $T^{\mu\nu} = -\rho c^2\,g^{\mu\nu}$: a substance with no rest frame at all. We shall meet it again as the energy of the vacuum.
:::
:::

::: widget plot
f: (1 + w*x^2)/(1 - x^2); (1 + w)*x/(1 - x^2)
x: 0, 0.95
y: -3, 9
sliders: w=0:-1.5:1:0.05
labels: energy density $T^{00}/\rho c^2$; energy flux $T^{0x}/\rho c^2$
caption: What an observer measures when a fluid with $p = w\rho c^2$ goes past at speed $\beta$ (horizontal axis). At $w = 0$ (dust) the energy density is $\gamma^2\rho c^2$. Slide $w$ down to $-1$: both curves become flat, and motion through the fluid cannot be detected. Go down to $-1.5$ and an observer faster than $0.82c$ finds a negative energy density. That is what the weak energy condition at the end of this chapter forbids.
:::

::: example Hot gas gravitates more than cold gas {#ex-gas}
A gas has $n$ particles of mass $m$ per unit volume, all with speed $v = \beta c$ in random directions. Find $\rho$ and $p$, and the combination $\rho + 3p/c^2$, which will turn out to be the source of the Newtonian potential.
::: solution
Add up [[#eq-dust]] over the particles. A particle has energy $\gamma mc^2$ and momentum $\gamma m\mathbf v$, and carries it with velocity $\mathbf v$, so

$$
\rho c^2 = T^{00} = n\gamma mc^2, \qquad T^{ij} = n\gamma m\,\langle v^iv^j\rangle = \tfrac13n\gamma mv^2\,\delta^{ij},
$$

since $\langle v_x^2\rangle = \langle v_y^2\rangle = \langle v_z^2\rangle = v^2/3$ and the mixed averages vanish. Hence $p = \tfrac13\rho v^2$, that is $w = \beta^2/3$, and

$$
\rho + \frac{3p}{c^2} = n\gamma m\,(1 + \beta^2).
$$

For slow particles this is $nm(1 + \tfrac32\beta^2)$. For particles at the speed of light, $p = \tfrac13\rho c^2$ and $\rho + 3p/c^2 = 2\rho$. The trace [[#eq-trace]] is $T = -n\gamma mc^2(1 - \beta^2) = -nmc^2/\gamma$, which goes to zero for light.
:::
:::

### The electromagnetic field

The field has the tensor $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ of [[electrodynamics/relativistic-fields]]. That course uses the signature $(+,-,-,-)$. In ours $A_\mu = (-V/c, \mathbf A)$, so $F_{0i} = -E_i/c$ and $F_{ij} = \varepsilon_{ijk}B_k$; the components $F^{\mu\nu}$ with upper indices are minus those listed there, and Maxwell's equations with sources read $\nabla_\nu F^{\mu\nu} = \mu_0J^\mu$. The stress–energy tensor is

$$
T^{\mu\nu} = \frac{1}{\mu_0}\Bigl(F^{\mu\alpha}F^\nu{}_\alpha - \frac14g^{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\Bigr),
$$ {#eq-em}

and we derive it from the action in [[#ex-em-action]]. In an inertial frame $F_{\alpha\beta}F^{\alpha\beta} = 2(B^2 - E^2/c^2)$ and

$$
T^{00} = \frac{\varepsilon_0E^2}{2} + \frac{B^2}{2\mu_0}, \qquad T^{0i} = \frac{(\mathbf E\times\mathbf B)_i}{\mu_0c}, \qquad T^{ij} = T^{00}\delta^{ij} - \varepsilon_0E_iE_j - \frac{B_iB_j}{\mu_0}.
$$

These are the energy density, the Poynting vector over $c$, and minus the Maxwell stress tensor. The trace vanishes, since $g_{\mu\nu}g^{\mu\nu} = 4$ in [[#eq-em]]. A field with $\mathbf E$ along $x$ has $T^{xx} = -\tfrac12\varepsilon_0E^2$ and $T^{yy} = T^{zz} = +\tfrac12\varepsilon_0E^2$: a tension along the field lines and a pressure across them.

::: example The stress–energy of sunlight {#ex-sunlight}
Sunlight arrives at the Earth with intensity $S = 1361\,\mathrm{W/m^2}$. Write down its stress–energy tensor for propagation along $x$.
::: solution
The energy flux gives $T^{0x} = S/c = 1361/(2.998\times 10^{8}) = 4.54\times 10^{-6}\,\mathrm{J/m^3}$. A beam moves at $c$, so its energy density is $S/c$ as well, and the momentum it carries across unit area per second, the radiation pressure on a black surface, is again $S/c$. All other components vanish:

$$
T^{\mu\nu} = 4.54\times 10^{-6}\,\mathrm{Pa}\begin{pmatrix}1 & 1 & 0 & 0\\ 1 & 1 & 0 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\end{pmatrix}.
$$

This is $T^{\mu\nu} \propto k^\mu k^\nu$ with the null vector $k^\mu = (1,1,0,0)$: dust of particles moving at the speed of light. Light in a box is an average of such tensors over all directions, which turns the single pressure $S/c$ into one third of the energy density on every axis.
:::
:::

## Conservation, and what it says {#conservation}

In flat spacetime the loss of energy from a volume equals the flux through its surface, and the same is true of each component of momentum. For a closed system that is $\partial_\mu T^{\mu\nu} = 0$. The equivalence principle carries this to curved spacetime. In a local inertial frame ([[general-relativity/tensors#thm-local-frame]]) the Christoffel symbols vanish at the chosen event, so $\partial_\mu$ and $\nabla_\mu$ agree there. The tensor equation that reduces to the flat one is

$$
\nabla_\mu T^{\mu\nu} = 0.
$$ {#eq-conservation}

Here $T^{\mu\nu}$ is the total for all matter and non-gravitational fields. If one part of it acts on another, only the sum is conserved: for a charged fluid in a field, $\nabla_\mu T^{\mu\nu}_{\mathrm{em}} = -F^{\nu\lambda}J_\lambda$, minus the Lorentz force density.

::: theorem Motion of a perfect fluid {#thm-fluid}
For a perfect fluid, [[#eq-conservation]] is equivalent to the energy equation and the **relativistic Euler equation**

$$
u^\mu\nabla_\mu\rho + \Bigl(\rho + \frac{p}{c^2}\Bigr)\nabla_\mu u^\mu = 0, \qquad \Bigl(\rho + \frac{p}{c^2}\Bigr)u^\mu\nabla_\mu u^\nu = -\Bigl(g^{\mu\nu} + \frac{u^\mu u^\nu}{c^2}\Bigr)\nabla_\mu p.
$$ {#eq-fluid-motion}
:::

::: proof
Write $q = \rho + p/c^2$. Since $\nabla_\mu g^{\mu\nu} = 0$,

$$
\nabla_\mu T^{\mu\nu} = \nabla_\mu(qu^\mu)\,u^\nu + q\,u^\mu\nabla_\mu u^\nu + \nabla^\nu p = 0.
$$ {#eq-fluid-div}

Differentiating $u_\nu u^\nu = -c^2$ gives $u_\nu\nabla_\mu u^\nu = 0$, so contracting [[#eq-fluid-div]] with $u_\nu$ kills the middle term:

$$
-c^2\nabla_\mu(qu^\mu) + u^\nu\nabla_\nu p = 0.
$$

Expand $\nabla_\mu(qu^\mu) = u^\mu\nabla_\mu\rho + u^\mu\nabla_\mu p/c^2 + q\nabla_\mu u^\mu$. The two pressure gradients cancel and the first equation is left. Now put $\nabla_\mu(qu^\mu) = u^\mu\nabla_\mu p/c^2$ back into [[#eq-fluid-div]]; that is the second equation. Conversely, the first equation times $u^\nu$ plus the second reproduces [[#eq-fluid-div]].
:::

The first equation is the first law of thermodynamics for a fluid element: $\nabla_\mu u^\mu$ is the rate at which its volume $V$ grows, relative to $V$, so $\dd(\rho c^2V) = -p\,\dd V$. In the second, the inertia per unit volume is $\rho + p/c^2$, and the tensor in brackets projects the pressure gradient onto the fluid's rest space. At low speed and low pressure in the weak-field metric of [[gravitation/equivalence]], $u^\mu\nabla_\mu u^i$ becomes $\partial_t v_i + (\mathbf v\cdot\nabla)v_i + \partial_i\Phi$, and we recover Euler's equation of [[continuum/ideal-flow]].

Two special cases matter most. For dust, $p = 0$ and the second equation says $u^\mu\nabla_\mu u^\nu = 0$, which is the geodesic equation [[general-relativity/geodesics#eq-geodesic]]. *Free particles follow geodesics because energy and momentum are conserved*; it need not be postulated separately.

For a fluid at rest in a static metric with $g_{00} = -e^{2\alpha}$, the four-velocity is $u^0 = ce^{-\alpha}$, $u^i = 0$, and its acceleration is $\Gamma^i{}_{00}(u^0)^2 = -\tfrac12g^{ij}\partial_jg_{00}\,c^2e^{-2\alpha} = c^2g^{ij}\partial_j\alpha$. The Euler equation becomes the law of hydrostatic equilibrium

$$
\partial_ip = -(\rho c^2 + p)\,\partial_i\alpha .
$$ {#eq-static-fluid}

::: warning Covariant conservation does not conserve the total energy
[[#eq-conservation]] looks like a conservation law, but it does not provide a conserved number. Written out for one lower index it is

$$
\frac{1}{\sqrt{-g}}\,\partial_\mu\bigl(\sqrt{-g}\,T^\mu{}_\nu\bigr) = \frac12\,(\partial_\nu g_{\alpha\beta})\,T^{\alpha\beta}.
$$

Gauss's theorem turns the left-hand side into a balance of contents and fluxes, but the right-hand side is a source: matter exchanges energy and momentum with the gravitational field. Light in an expanding universe is redshifted and its energy simply falls. A conserved total exists when the metric has a Killing vector $\xi^\nu$ ([[general-relativity/geodesics#def-killing]]), because then $J^\mu = T^{\mu\nu}\xi_\nu$ satisfies $\nabla_\mu J^\mu = T^{\mu\nu}\nabla_{(\mu}\xi_{\nu)} = 0$. There is no local tensor for the energy of the gravitational field itself: at any event a local inertial frame makes the field vanish.
:::

::: quiz
In a certain frame a stretch of steel wire under tension $\tau$ (a force) and of cross-section $A$ lies at rest along $x$. What is $T^{xx}$?
- [ ] $+\tau/A$
- [x] $-\tau/A$
- [ ] $0$, because the wire is at rest and carries no momentum
- [ ] $\tau c/A$
::: solution
$T^{xx}$ is the flux of $x$ momentum in the $+x$ direction. In a pushed rod the left part gives the right part momentum in the $+x$ direction, so momentum flows to the right and $T^{xx}$ is positive, a pressure. In a stretched wire the left part pulls the right part towards $-x$, so $x$ momentum flows to the left: $T^{xx} = -\tau/A$. A momentum *flux* can be present although the momentum *density* $T^{x0}/c$ is zero.
:::
:::

## The field equation {#field-equation}

Newton's $\nabla^2\Phi = 4\pi G\rho$ has second derivatives of the potential on the left and the density of matter on the right. We now know that $g_{00} = -(1 + 2\Phi/c^2)$ in a weak field and that the density is a component of $T_{\mu\nu}$. So we look for

$$
(\text{symmetric tensor made from } g \text{ and its first two derivatives})_{\mu\nu} = \kappa\,T_{\mu\nu}
$$

with $\kappa$ a constant. The first candidate is the Ricci tensor.

::: proposition Why $R_{\mu\nu} = \kappa T_{\mu\nu}$ fails {#prop-ricci-fails}
If $R_{\mu\nu} = \kappa T_{\mu\nu}$ and $\nabla^\mu T_{\mu\nu} = 0$, then the trace $T$ has the same value everywhere in spacetime.
:::

::: proof
The contracted Bianchi identity [[general-relativity/curvature#eq-contracted-bianchi]] is $\nabla^\mu R_{\mu\nu} = \tfrac12\partial_\nu R$, for every metric. The proposed equation has trace $R = \kappa T$. Taking its divergence gives $\tfrac12\kappa\,\partial_\nu T = \kappa\nabla^\mu T_{\mu\nu} = 0$.
:::

For cold matter $T = -\rho c^2$, so the density inside a star would have to equal the density outside. No universe with a lump in it could satisfy the equation. The cure is in the same identity: the combination $G_{\mu\nu} = R_{\mu\nu} - \tfrac12Rg_{\mu\nu}$ has $\nabla^\mu G_{\mu\nu} = 0$ identically. **Einstein's equation** is

$$
G_{\mu\nu} \equiv R_{\mu\nu} - \frac12R\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}.
$$ {#eq-einstein}

The constant is fixed in the next section. Notice the logic: the conservation law [[#eq-conservation]] is no longer an extra assumption. It *follows* from the field equation, as charge conservation follows from Maxwell's equations. How much freedom was there in the choice of the left-hand side?

::: theorem Lovelock's theorem {#thm-lovelock}
In four spacetime dimensions, let $D^{\mu\nu}$ be a tensor constructed from the metric and its first and second partial derivatives only, with $\nabla_\mu D^{\mu\nu} = 0$ for every metric. Then

$$
D^{\mu\nu} = a\,G^{\mu\nu} + b\,g^{\mu\nu}
$$

with constants $a$ and $b$.
:::

::: proof
We prove the case in which $D^{\mu\nu}$ is linear in the second derivatives; the general proof is in D. Lovelock, *J. Math. Phys.* **12** (1971) 498 and **13** (1972) 874. At any event choose a local inertial frame. There $g = \eta$, the first derivatives vanish, and the second derivatives that no change of coordinates can remove are the components of the Riemann tensor. So $D^{\mu\nu}$ is a constant multiple of $g^{\mu\nu}$ plus terms linear in $R_{\rho\sigma\lambda\kappa}$ with its other indices contracted by the metric. (Contractions with $\varepsilon^{\mu\nu\rho\sigma}$ give nothing. They antisymmetrise either three indices of the Riemann tensor, which gives zero by its cyclic symmetry, or the two indices of the symmetric Ricci tensor.) The symmetries of the Riemann tensor leave only two linear contractions, so

$$
D^{\mu\nu} = a\,R^{\mu\nu} + a'R\,g^{\mu\nu} + b\,g^{\mu\nu}, \qquad \nabla_\mu D^{\mu\nu} = \bigl(\tfrac12a + a'\bigr)\nabla^\nu R.
$$

This vanishes for every metric only if $a' = -\tfrac12a$.
:::

So if gravity is geometry, if the equations are of second order like those of the rest of physics, and if matter is conserved, the only choices left are the number $\kappa$ and one more constant $b$, which becomes the cosmological constant below. This is an argument and not a proof that nature uses [[#eq-einstein]]. That is for experiment.

## The Newtonian limit fixes the constant {#newtonian}

It helps to solve [[#eq-einstein]] for the Ricci tensor. With $\kappa$ for the constant, the trace of $R_{\mu\nu} - \tfrac12Rg_{\mu\nu} = \kappa T_{\mu\nu}$ is $R - 2R = \kappa T$, so $R = -\kappa T$. Put this back:

$$
R_{\mu\nu} = \kappa\Bigl(T_{\mu\nu} - \frac12T\,g_{\mu\nu}\Bigr), \qquad \kappa = \frac{8\pi G}{c^4}.
$$ {#eq-trace-reversed}

This **trace-reversed form** is equivalent to the original. In empty space it is simply $R_{\mu\nu} = 0$. The Weyl part of the curvature ([[general-relativity/curvature#def-weyl]]) does not appear in it and need not vanish, which is why there can be a gravitational field where there is no matter.

::: theorem The Newtonian limit {#thm-newtonian}
Let a static, weak field $g_{\mu\nu} = \eta_{\mu\nu} + h_{\mu\nu}$, $\abs{h_{\mu\nu}} \ll 1$, be produced by matter at rest with $p \ll \rho c^2$, and let it obey [[#eq-trace-reversed]] with some constant $\kappa$. Then slow particles accelerate as $\ddot{\mathbf x} = -\nabla\Phi$ with

$$
h_{00} = -\frac{2\Phi}{c^2}, \qquad \nabla^2\Phi = \tfrac12\kappa c^4\rho .
$$

Agreement with Newton's $\nabla^2\Phi = 4\pi G\rho$ requires $\kappa = 8\pi G/c^4$. With this value the metric

$$
\dd s^2 = -\Bigl(1 + \frac{2\Phi}{c^2}\Bigr)c^2\dd t^2 + \Bigl(1 - \frac{2\Phi}{c^2}\Bigr)(\dd x^2 + \dd y^2 + \dd z^2)
$$

satisfies all ten equations to first order.
:::

::: proof
*Motion.* A slow particle has $\dd x^0/\dd\tau \approx c$ and $\dd x^i/\dd\tau \ll c$, so the geodesic equation is $\ddot x^i = -c^2\Gamma^i{}_{00}$. In a static field

$$
\Gamma^i{}_{00} = \tfrac12g^{i\sigma}(2\partial_0g_{\sigma0} - \partial_\sigma g_{00}) = -\tfrac12\partial_ih_{00}
$$

to first order. Then $\ddot x^i = \tfrac12c^2\partial_ih_{00}$, which is $-\partial_i\Phi$ if $h_{00} = -2\Phi/c^2$. (A constant could be added; it is zero if both sides vanish far away.)

*Curvature.* In $R_{00} = \partial_\lambda\Gamma^\lambda{}_{00} - \partial_0\Gamma^\lambda{}_{\lambda0} + \Gamma\Gamma - \Gamma\Gamma$ the time derivative vanishes and the products are of second order. Hence

$$
R_{00} = \partial_i\Gamma^i{}_{00} = -\tfrac12\nabla^2h_{00} = \frac{\nabla^2\Phi}{c^2}.
$$

*Source.* $T_{00} = \rho c^2$ and $T = -\rho c^2$, up to small corrections, and $g_{00} \approx -1$. So

$$
T_{00} - \tfrac12Tg_{00} = \rho c^2 - \tfrac12\rho c^2 = \tfrac12\rho c^2 .
$$

The $00$ equation is $\nabla^2\Phi/c^2 = \tfrac12\kappa\rho c^2$, as claimed, and $\tfrac12\kappa c^4 = 4\pi G$ gives $\kappa$.

*The other components.* Try $g_{ij} = (1 - 2\Psi/c^2)\delta_{ij}$ with $\Psi$ a second static function. To first order

$$
\Gamma^0{}_{0i} = \frac{\partial_i\Phi}{c^2}, \qquad \Gamma^i{}_{jk} = -\frac{1}{c^2}\bigl(\delta_{ij}\partial_k\Psi + \delta_{ik}\partial_j\Psi - \delta_{jk}\partial_i\Psi\bigr), \qquad \Gamma^\lambda{}_{\lambda k} = \frac{\partial_k(\Phi - 3\Psi)}{c^2}.
$$

Then $R_{0i} = 0$, and

$$
R_{jk} = \partial_i\Gamma^i{}_{jk} - \partial_j\Gamma^\lambda{}_{\lambda k} = \frac{1}{c^2}\bigl[\delta_{jk}\nabla^2\Psi + \partial_j\partial_k(\Psi - \Phi)\bigr].
$$

The source is $\kappa(T_{jk} - \tfrac12Tg_{jk}) = \tfrac12\kappa\rho c^2\,\delta_{jk} = (4\pi G\rho/c^2)\,\delta_{jk}$. Both sides agree when $\Psi = \Phi$.
:::

The metric that [[gravitation/equivalence]] had to quote is now derived. The equal coefficients in its time and space parts, which double the deflection of light, come from the $jk$ equations.

::: example How stiff is spacetime? {#ex-stiff}
Find the numerical value of $\kappa$, and the curvature scalar inside the Earth, of mean density $5514\,\mathrm{kg/m^3}$. What length does it define?
::: solution
$$
\kappa = \frac{8\pi\times 6.674\times 10^{-11}}{(2.998\times 10^{8})^4} = 2.08\times 10^{-43}\,\mathrm{N^{-1}}.
$$

Read as a law of elasticity, curvature $= \kappa\,\times$ stress, this says that spacetime is extremely stiff. For cold matter $R = -\kappa T = \kappa\rho c^2 = 8\pi G\rho/c^2$, so

$$
R = 1.866\times 10^{-26}\,\mathrm{m/kg}\times 5514\,\mathrm{kg/m^3} = 1.03\times 10^{-22}\,\mathrm{m^{-2}}.
$$

The corresponding length is $R^{-1/2} = 9.9\times 10^{10}\,\mathrm m$, two thirds of the distance to the Sun. The Earth is far smaller than that, and the geometry inside it is Euclidean to about a part in $10^9$. Yet this tiny curvature is all there is to the weight of an apple: with the Earth's radius $r_\oplus$, $\tfrac16c^2R\,r_\oplus = \tfrac43\pi G\rho\,r_\oplus = 9.8\,\mathrm{m/s^2}$.
:::
:::

## What the equation says {#meaning}

Einstein's equation has a meaning that can be told without indices. Release a small ball of test particles at rest relative to one another and let them fall freely.

::: proposition The shrinking ball {#prop-ball}
In the local inertial frame of the centre of the ball, where the matter has density $\rho$ and pressures $p_x, p_y, p_z$ along the axes, the volume $V$ of the ball obeys, at the moment of release,

$$
\frac{\ddot V}{V} = -4\pi G\Bigl(\rho + \frac{p_x + p_y + p_z}{c^2}\Bigr).
$$ {#eq-ball}
:::

::: proof
The separation $\xi^i$ of a particle from the centre obeys the equation of geodesic deviation [[general-relativity/curvature#eq-deviation]], which for $u^\mu = (c, 0, 0, 0)$ reads $\ddot\xi^i = -c^2R^i{}_{0j0}\,\xi^j$. After a short time $t$ the ball has been mapped linearly, $\xi^i(t) = (\delta^i_j - \tfrac12c^2t^2R^i{}_{0j0})\,\xi^j(0)$, and its volume has been multiplied by the determinant of the matrix, $1 - \tfrac12c^2t^2R^i{}_{0i0}$ to this order. Since $R^0{}_{000} = 0$, the trace is $R^\lambda{}_{0\lambda0} = R_{00}$, and $\ddot V/V = -c^2R_{00}$. From [[#eq-trace-reversed]] with $g_{00} = -1$ and $T = -T_{00} + \sum_iT_{ii}$,

$$
R_{00} = \frac{8\pi G}{c^4}\Bigl(T_{00} + \tfrac12T\Bigr) = \frac{4\pi G}{c^4}\Bigl(T_{00} + \sum_iT_{ii}\Bigr) = \frac{4\pi G}{c^2}\Bigl(\rho + \frac{p_x + p_y + p_z}{c^2}\Bigr).
$$
:::

The statement contains the whole theory. If [[#eq-ball]] holds for freely falling observers of every velocity, then $R_{\mu\nu}u^\mu u^\nu$ equals the corresponding source for every timelike $u^\mu$, and that determines the symmetric tensor $R_{\mu\nu}$ completely. In empty space the ball keeps its volume to this order while tides change its shape.

The bracket in [[#eq-ball]] is the **density of active gravitational mass**. The calculation of $R_{00}$ in [[#thm-newtonian]], repeated without neglecting $p$, gives for a static fluid in a weak field

$$
\nabla^2\Phi = 4\pi G\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$ {#eq-active-mass}

For the light of our box, $p = \rho c^2/3$, the source is $2\rho$. The walls supply the difference: in any static isolated body the integrals of the stresses over all space vanish ([[#exr-laue]]), so tension in the walls contributes $-E/c^2$ and the pull at a distance is that of the energy alone.

::: widget plot
f: 1/sqrt(1 - x^2); (1 + x^2)/sqrt(1 - x^2)
x: 0, 0.95
y: 0, 6
labels: energy density / $nmc^2$; active gravitational mass density / $nm$
caption: The gas of [[#ex-gas]]: $n$ particles per unit volume, all with speed $\beta$ (horizontal axis). The lower curve is the total energy per unit rest energy; the upper one adds three times the pressure. They separate slowly at first: at $\beta = 0.1$ the active mass is only $1\%$ larger than the energy, at $\beta = 0.5$ it is $25\%$ larger. As $\beta \to 1$ the ratio tends to $2$, the value for light.
:::

::: example Does pressure matter in real stars? {#ex-real-pressure}
Compare $3p/c^2$ with $\rho$ (a) at the centre of the Sun, with $\rho = 1.5\times 10^{5}\,\mathrm{kg/m^3}$ and $p = 2.5\times 10^{16}\,\mathrm{Pa}$; (b) in the core of a neutron star, for which typical models have $\rho = 8\times 10^{17}\,\mathrm{kg/m^3}$ and $p = 1.3\times 10^{34}\,\mathrm{Pa}$.
::: solution
(a) $\rho c^2 = 1.35\times 10^{22}\,\mathrm{J/m^3}$, so $3p/(\rho c^2) = 7.5\times 10^{16}/1.35\times 10^{22} = 5.6\times 10^{-6}$. Newtonian stellar structure is safe.

(b) $\rho c^2 = 7.19\times 10^{34}\,\mathrm{J/m^3}$, so $3p/(\rho c^2) = 3.9\times 10^{34}/7.19\times 10^{34} = 0.54$. The pressure that holds the star up adds half as much again to the pull at the centre. This is the seed of the collapse that ends the sequence of neutron stars, in [[general-relativity/spherical-spacetimes]].
:::
:::

::: quiz
Which of these has $R = 0$ but $R_{\mu\nu} \neq 0$?
- [ ] The empty space outside a star
- [x] A region filled with a static electric field
- [ ] A cloud of cold dust
- [ ] Flat spacetime
::: solution
By [[#eq-trace-reversed]], $R = -\kappa T$, so $R$ vanishes wherever the trace of $T_{\mu\nu}$ does. The electromagnetic tensor [[#eq-em]] is traceless but not zero, so $R = 0$ while $R_{\mu\nu} = \kappa T_{\mu\nu} \neq 0$. Outside a star $R_{\mu\nu} = 0$ altogether (the curvature there is all Weyl curvature). Dust has $T = -\rho c^2$, so $R \neq 0$.
:::
:::

## The cosmological constant {#lambda}

Lovelock's theorem allows one more term. The general equation is

$$
G_{\mu\nu} + \Lambda\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu},
$$ {#eq-lambda}

with the **cosmological constant** $\Lambda$, in $\mathrm{m^{-2}}$. The trace is now $-R + 4\Lambda = \kappa T$, and the trace-reversed form becomes $R_{\mu\nu} = \kappa(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}) + \Lambda g_{\mu\nu}$. Repeating the weak-field calculation for the $00$ component gives

$$
\nabla^2\Phi = 4\pi G\Bigl(\rho + \frac{3p}{c^2}\Bigr) - \Lambda c^2, \qquad \text{so outside a mass } M\colon\quad \ddot r = -\frac{GM}{r^2} + \frac{\Lambda c^2}{3}\,r .
$$ {#eq-lambda-newton}

A positive $\Lambda$ is a repulsion that grows with distance. Moved to the right-hand side of [[#eq-lambda]], the new term is a stress–energy tensor $T^{\Lambda}_{\mu\nu} = -(\Lambda c^4/8\pi G)\,g_{\mu\nu}$, that of a perfect fluid with

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2 .
$$

This is the $w = -1$ fluid of [[#ex-moving-fluid]]. A vacuum that looks the same to all inertial observers can have no other stress–energy than a multiple of $g_{\mu\nu}$, so the energy of the vacuum and the cosmological constant are the same thing as far as gravity can tell. Its active mass density $\rho_\Lambda + 3p_\Lambda/c^2 = -2\rho_\Lambda$ is negative, which is the origin of the repulsion.

::: widget plot
f: -1/x^2 + L*x; -1/x^2
x: 0.3, 2.5
y: -6, 6
sliders: L=1:0:4:0.05
labels: with $\Lambda$; Newton
caption: The radial acceleration [[#eq-lambda-newton]] near a mass $M$, with $r$ in units of $r_0 = (3GM/\Lambda_0c^2)^{1/3}$ and $L = \Lambda/\Lambda_0$. At $L = 1$ attraction and repulsion balance at $x = 1$. Raise $L$ to $4$ and the balance moves in only to $x = 0.63$; lower it to $0.2$ and it moves out to $1.71$. A body at rest at the balance point is in unstable equilibrium. Einstein's static universe of 1917 had the same defect.
:::

::: example The measured vacuum energy {#ex-lambda-size}
The Planck satellite's parameters are $H_0 = 67.4\,\mathrm{km\,s^{-1}\,Mpc^{-1}} = 2.184\times 10^{-18}\,\mathrm{s^{-1}}$ and $\Omega_\Lambda = 0.685$, where $\Omega_\Lambda = \Lambda c^2/(3H_0^2)$ ([[gravitation/cosmology]]). Find $\Lambda$ and $\rho_\Lambda$, and compare with the zero-point energy of a massless quantum field whose modes are counted up to the Planck wavenumber $1/\ell_P$, $\ell_P = 1.616\times 10^{-35}\,\mathrm m$.
::: solution
$$
\Lambda = \frac{3\Omega_\Lambda H_0^2}{c^2} = \frac{3\times 0.685\times(2.184\times 10^{-18})^2}{8.988\times 10^{16}} = 1.09\times 10^{-52}\,\mathrm{m^{-2}},
$$

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G} = 5.84\times 10^{-27}\,\mathrm{kg/m^3}, \qquad \rho_\Lambda c^2 = 5.25\times 10^{-10}\,\mathrm{J/m^3}.
$$

That is the rest mass of three or four protons per cubic metre. The length $\Lambda^{-1/2} = 9.6\times 10^{25}\,\mathrm m$ is ten billion light years: $\Lambda$ matters only for the universe as a whole.

A mode of wavenumber $k$ has zero-point energy $\tfrac12\hbar ck$, and there are $\dd^3k/(2\pi)^3$ modes per unit volume. Up to a cut-off $K$ the energy density is

$$
\int_0^K\frac{4\pi k^2\,\dd k}{(2\pi)^3}\,\frac{\hbar ck}{2} = \frac{\hbar cK^4}{16\pi^2}.
$$

With $K = 1/\ell_P$ this is $2.9\times 10^{111}\,\mathrm{J/m^3}$, larger than the measured value by a factor $6\times 10^{120}$. To match the observation the sum would have to stop at $K^{-1} = 0.025\,\mathrm{mm}$, a length at which electrodynamics is well tested. The estimate is naive, and in quantum field theory the vacuum energy is a parameter to be renormalised, not predicted. But nobody has a convincing reason why the total should be so small and yet not zero. This is the **cosmological constant problem**.
:::
:::

::: quiz
A cylinder contains nothing but vacuum energy of density $\rho_\Lambda c^2 > 0$; outside it there is none. You pull the piston out slowly, so that the volume grows by $\Delta V$. What happens?
- [ ] The vacuum pushes the piston out, and its energy density falls.
- [ ] No work is done, because the cylinder is empty.
- [x] You do work $\rho_\Lambda c^2\,\Delta V$: the vacuum pulls the piston inwards.
- [ ] You do work $\tfrac13\rho_\Lambda c^2\,\Delta V$.
::: solution
The energy density of the vacuum is fixed, so the energy inside grows by $\rho_\Lambda c^2\,\Delta V$, and you have to supply it. Work $-p\,\Delta V$ is done on the contents, so $p = -\rho_\Lambda c^2$: the vacuum is under tension. This does not make $\Lambda$ attractive. A uniform tension exerts no net force on anything, and what acts on the expansion of a ball of particles is its negative active mass density, $-2\rho_\Lambda$.
:::
:::

## Ten equations, six of them dynamical {#counting}

Einstein's equation has ten components for the ten functions $g_{\mu\nu}$. It ought not to determine all ten, because coordinates are free: four functions $x'^\mu(x)$ can be chosen at will without changing the physics. The Bianchi identity makes the count come out right.

::: proposition Constraint equations {#prop-constraints}
The four components $G^{0\nu}$ contain no second time derivatives of the metric.
:::

::: proof
Written out, $\nabla_\mu G^{\mu\nu} = 0$ is

$$
\partial_0G^{0\nu} = -\partial_iG^{i\nu} - \Gamma^\mu{}_{\mu\lambda}G^{\lambda\nu} - \Gamma^\nu{}_{\mu\lambda}G^{\mu\lambda}.
$$

The right-hand side contains at most second time derivatives of the metric, since $G$ contains second derivatives, $\Gamma$ first derivatives, and $\partial_i$ adds no time derivative. This is an identity, true for every metric. If $G^{0\nu}$ contained a second time derivative, the left-hand side would contain a third one with nothing to cancel it.
:::

So the four equations $G^{0\nu} = \kappa T^{0\nu}$ are **constraints**: they restrict the initial values of $g_{\mu\nu}$ and $\partial_0g_{\mu\nu}$, like Gauss's law $\nabla\cdot\mathbf E = \rho/\varepsilon_0$ in electrodynamics. The remaining six, $G^{ij} = \kappa T^{ij}$, govern the evolution. The same identity shows that if the constraints hold at one time and the evolution equations always, then the constraints hold for ever. Of the ten functions, four can be prescribed by the choice of coordinates and four more are tied down by the constraints. Two are left at each point, the two polarisations of gravitational waves in [[general-relativity/gravitational-radiation]].

## Einstein's equation from an action {#action}

The other route to the field equation starts from a variational principle, as in [[analytical-mechanics/lagrangian]]. The action must be a scalar, so its integrand is a scalar times the invariant volume element $\sqrt{-g}\,\dd^4x$ [[general-relativity/tensors#eq-volume]]. The simplest scalar made from second derivatives of the metric is $R$. The **Einstein–Hilbert action** with matter is

$$
S = \frac{c^3}{16\pi G}\int(R - 2\Lambda)\sqrt{-g}\,\dd^4x + S_M, \qquad S_M = \frac1c\int\mathcal L_M\sqrt{-g}\,\dd^4x,
$$ {#eq-action}

where $\dd^4x = c\,\dd t\,\dd^3x$ and $\mathcal L_M$ is the Lagrangian density of matter in $\mathrm{J/m^3}$. The stress–energy tensor is *defined* by the response of $S_M$ to a change of the metric:

$$
\delta S_M = -\frac{1}{2c}\int T_{\mu\nu}\,\delta g^{\mu\nu}\sqrt{-g}\,\dd^4x, \qquad\text{that is}\qquad T_{\mu\nu} = -\frac{2}{\sqrt{-g}}\,\frac{\delta(\sqrt{-g}\,\mathcal L_M)}{\delta g^{\mu\nu}}.
$$ {#eq-stress-from-action}

It is symmetric by construction, and it is conserved because the action does not depend on the coordinates ([[#exr-diffeo]]).

::: theorem Hilbert's variational principle {#thm-hilbert}
The action [[#eq-action]] is stationary under all variations $\delta g^{\mu\nu}$ that vanish, with their first derivatives, on the boundary of the region of integration, if and only if Einstein's equation [[#eq-lambda]] holds.
:::

::: proof
The integrand is $\sqrt{-g}\,(g^{\mu\nu}R_{\mu\nu} - 2\Lambda)$. Three things vary: $g^{\mu\nu}$, $\sqrt{-g}$ and $R_{\mu\nu}$.

*The determinant.* For any invertible matrix, $\delta\ln\abs{\det g} = \tr(g^{-1}\delta g)$, so $\delta g = g\,g^{\mu\nu}\delta g_{\mu\nu}$. From $g^{\mu\nu}g_{\mu\nu} = 4$ we have $g^{\mu\nu}\delta g_{\mu\nu} = -g_{\mu\nu}\delta g^{\mu\nu}$. Hence

$$
\delta\sqrt{-g} = \frac{-\delta g}{2\sqrt{-g}} = -\tfrac12\sqrt{-g}\,g_{\mu\nu}\,\delta g^{\mu\nu}.
$$ {#eq-delta-det}

*The Ricci tensor.* The change of the connection $\delta\Gamma^\rho{}_{\mu\nu}$ is the difference of two connections, in which the inhomogeneous term of the transformation law cancels, so it is a tensor. At any event use coordinates in which $\Gamma = 0$. There

$$
\delta R^\rho{}_{\sigma\mu\nu} = \partial_\mu\delta\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\delta\Gamma^\rho{}_{\mu\sigma} = \nabla_\mu\delta\Gamma^\rho{}_{\nu\sigma} - \nabla_\nu\delta\Gamma^\rho{}_{\mu\sigma},
$$ {#eq-palatini}

because the products $\Gamma\,\delta\Gamma$ vanish at that event. The two ends are tensors, so they are equal in all coordinates and at every event. This is the **Palatini identity**. Contract $\rho$ with $\mu$, multiply by $g^{\sigma\nu}$, and use $\nabla g = 0$ to move the metric inside:

$$
g^{\sigma\nu}\delta R_{\sigma\nu} = \nabla_\rho v^\rho, \qquad v^\rho = g^{\sigma\nu}\delta\Gamma^\rho{}_{\nu\sigma} - g^{\sigma\rho}\delta\Gamma^\lambda{}_{\lambda\sigma}.
$$

Since $\sqrt{-g}\,\nabla_\rho v^\rho = \partial_\rho(\sqrt{-g}\,v^\rho)$, its integral is a surface term. It involves $\delta g$ and $\partial\delta g$ on the boundary, which vanish by assumption.

*Assembly.* What remains is

$$
\delta S = \int\Bigl[\frac{c^3}{16\pi G}\Bigl(R_{\mu\nu} - \tfrac12Rg_{\mu\nu} + \Lambda g_{\mu\nu}\Bigr) - \frac{1}{2c}T_{\mu\nu}\Bigr]\delta g^{\mu\nu}\sqrt{-g}\,\dd^4x .
$$

The variation $\delta g^{\mu\nu}$ is arbitrary inside the region, and the bracket is symmetric, so $\delta S = 0$ for all variations exactly when the bracket vanishes. Multiplied by $16\pi G/c^3$, that is [[#eq-lambda]].
:::

::: remark The boundary term
It is unusual to have to fix the first derivatives on the boundary. The reason is that $R$ contains second derivatives of the metric. If only the metric is held fixed on the boundary, the action must be supplemented by the Gibbons–Hawking–York term, $\frac{c^3}{8\pi G}\oint\epsilon K\sqrt{\abs h}\,\dd^3y$, where $K$ is the trace of the extrinsic curvature of the boundary, $h$ the determinant of its induced metric and $\epsilon = \pm1$ according to whether its normal is spacelike or timelike. It cancels the normal derivatives of $\delta g$ and does not affect the field equation. Poisson's *A Relativist's Toolkit*, chapter 4, has the calculation.
:::

::: example Maxwell's stress–energy from the action {#ex-em-action}
The free electromagnetic field has $\mathcal L = -\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}$. Derive [[#eq-em]] from [[#eq-stress-from-action]].
::: solution
Write out the metrics: $\mathcal L = -\frac{1}{4\mu_0}g^{\mu\alpha}g^{\nu\beta}F_{\mu\nu}F_{\alpha\beta}$. The field $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ with lower indices does not contain the metric, since the Christoffel symbols cancel in the antisymmetric combination. The two inverse metrics contribute equally:

$$
\delta\mathcal L = -\frac{1}{2\mu_0}F_{\mu\alpha}F_\nu{}^\alpha\,\delta g^{\mu\nu}.
$$

With [[#eq-delta-det]],

$$
\delta(\sqrt{-g}\,\mathcal L) = \sqrt{-g}\Bigl(-\frac{1}{2\mu_0}F_{\mu\alpha}F_\nu{}^\alpha - \tfrac12g_{\mu\nu}\mathcal L\Bigr)\delta g^{\mu\nu}.
$$

Multiplying by $-2/\sqrt{-g}$,

$$
T_{\mu\nu} = \frac{1}{\mu_0}F_{\mu\alpha}F_\nu{}^\alpha + g_{\mu\nu}\mathcal L = \frac{1}{\mu_0}\Bigl(F_{\mu\alpha}F_\nu{}^\alpha - \tfrac14g_{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\Bigr).
$$

The sign can be checked on a pure electric field: $T_{00} = \frac{1}{\mu_0}(E^2/c^2) - \frac{1}{2\mu_0}(E^2/c^2) = \tfrac12\varepsilon_0E^2$, positive as it must be.
:::
:::

## Energy conditions {#energy-conditions}

Einstein's equation by itself forbids nothing: write down any metric, compute $G_{\mu\nu}$, and call the result $\kappa T_{\mu\nu}$. General theorems about black holes and singularities need some property that reasonable matter shares.

::: definition Energy conditions {#def-energy-conditions}
At every event, for all timelike vectors $t^\mu$ and all null vectors $k^\mu$:

- **null** (NEC): $T_{\mu\nu}k^\mu k^\nu \geq 0$;
- **weak** (WEC): $T_{\mu\nu}t^\mu t^\nu \geq 0$, so no observer measures a negative energy density;
- **strong** (SEC): $\bigl(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}\bigr)t^\mu t^\nu \geq 0$;
- **dominant** (DEC): the WEC holds and $-T^\mu{}_\nu t^\nu$ is timelike or null and points to the future when $t^\mu$ does, so no observer sees energy flow faster than light.
:::

By [[#eq-trace-reversed]] the SEC with $\Lambda = 0$ says $R_{\mu\nu}t^\mu t^\nu \geq 0$: by [[#prop-ball]], gravity never pushes a ball of particles apart. This is the form used in [[general-relativity/horizons]]. For a perfect fluid each condition is an inequality between $\rho c^2$ and $p$, proved in [[#exr-energy]]:

| condition | perfect fluid | cold matter | radiation | vacuum, $\rho_\Lambda > 0$ |
|---|---|---|---|---|
| NEC | $\rho c^2 + p \geq 0$ | yes | yes | yes, just |
| WEC | $\rho \geq 0$ and $\rho c^2 + p \geq 0$ | yes | yes | yes |
| SEC | $\rho c^2 + p \geq 0$ and $\rho c^2 + 3p \geq 0$ | yes | yes | **no** |
| DEC | $\rho c^2 \geq \abs p$ | yes | yes | yes |

The DEC implies the WEC, and the WEC implies the NEC. The SEC also implies the NEC, but in spite of its name it does not imply the WEC. Dark energy and the field that drove inflation violate the strong condition, and that is how they accelerate the expansion. Quantum fields can violate all four locally, for instance between the plates of a Casimir experiment, so the conditions are properties of ordinary matter and not laws of nature.

::: history November 1915
Einstein and Marcel Grossmann considered the Ricci tensor for the left-hand side of the field equations in Zurich in 1912–13. They rejected it, believing that it could not give Newton's theory in the limit, and published the *Entwurf* ("outline") theory, whose equations were not generally covariant. Einstein defended it for more than two years, and lectured on it at Göttingen in the summer of 1915 at David Hilbert's invitation. By the autumn he had lost faith in it: it gave the wrong perihelion advance for Mercury and failed for rotating frames.

He then presented four papers to the Prussian Academy on four successive Thursdays. On 4 November he went back to the Riemann tensor, but with equations covariant only under transformations of unit determinant. On 11 November he proposed $R_{\mu\nu} \propto T_{\mu\nu}$, the equation of [[#prop-ricci-fails]]. It requires $T$ to be constant, and he supposed that $T = 0$ because all matter might be electromagnetic at bottom. On 18 November he obtained the $43''$ of Mercury, for which only the vacuum equations are needed. On 25 November he added the trace term and had the final equations, in the form [[#eq-trace-reversed]]. He did not know the contracted Bianchi identity, and showed conservation by a direct argument.

Hilbert was working on the same problem, with a variational principle for gravity and electromagnetism together, and the two exchanged letters throughout that month. He presented his paper in Göttingen on 20 November, five days before Einstein's last. The version printed in 1916 contains the field equations explicitly. The surviving printer's proofs, dated 6 December 1915 and analysed by Leo Corry, Jürgen Renn and John Stachel in 1997, have the action but not the explicit equations; part of one sheet has been cut away, so what stood there is not known. Hilbert himself credited Einstein with the theory. Einstein added the cosmological term in 1917, and Attilio Palatini published the identity named after him in 1919.
:::

## Where this leads {#leads}

[[general-relativity/spherical-spacetimes]] solves the equation with spherical symmetry, outside a star, inside it, and around a charge. The energy conditions return in [[general-relativity/horizons]], where they imply that light rays focus and singularities form. [[general-relativity/gravitational-radiation]] linearises the equation and finds waves, and [[general-relativity/cosmological-spacetimes]] applies it to the whole universe, with $\Lambda$ in the leading role.

::: summary
- The stress–energy tensor $T^{\mu\nu}$ holds the density and flow of energy and momentum. A perfect fluid has $T^{\mu\nu} = (\rho + p/c^2)u^\mu u^\nu + pg^{\mu\nu}$.
- $\nabla_\mu T^{\mu\nu} = 0$ gives the equations of motion: the relativistic Euler equation for a fluid, geodesics for dust. It gives a conserved total only when there is a Killing vector.
- $G_{\mu\nu} + \Lambda g_{\mu\nu} = (8\pi G/c^4)T_{\mu\nu}$. The left-hand side is divergence-free, and by Lovelock's theorem it is the only second-order choice in four dimensions. $R_{\mu\nu} \propto T_{\mu\nu}$ would force $T$ to be constant.
- The Newtonian limit fixes the constant. In trace-reversed form, $R_{\mu\nu} = (8\pi G/c^4)(T_{\mu\nu} - \tfrac12Tg_{\mu\nu})$, and $R_{\mu\nu} = 0$ in vacuum.
- Pressure gravitates: a ball of free particles shrinks as $\ddot V/V = -4\pi G(\rho + 3p/c^2)$.
- $\Lambda$ is equivalent to a vacuum energy with $p = -\rho c^2$. It is measured to be $1.1\times 10^{-52}\,\mathrm{m^{-2}}$, some $10^{120}$ times less than naive estimates.
- Four of the ten equations are constraints on the initial data, and four functions are coordinate choices. Two degrees of freedom remain.
- The action $\frac{c^3}{16\pi G}\int(R - 2\Lambda)\sqrt{-g}\,\dd^4x$ yields the same equation, and $T_{\mu\nu}$ is the response of the matter action to the metric.
:::

## Exercises {#exercises}

::: exercise Curvature inside water {level=1 check="1.87"}
Find the curvature scalar $R$ inside a tank of water, of density $1000\,\mathrm{kg/m^3}$ and negligible pressure, in units of $10^{-23}\,\mathrm{m^{-2}}$. Give three significant figures.
::: solution
Einstein's equation with $\Lambda = 0$ has trace $R = -\kappa T$, and for $p \ll \rho c^2$ the trace is $T = -\rho c^2$. So

$$
R = \frac{8\pi G}{c^4}\,\rho c^2 = \frac{8\pi G\rho}{c^2} = \frac{8\pi\times 6.6743\times 10^{-11}\times 1000}{8.98755\times 10^{16}}\,\mathrm{m^{-2}} = 1.87\times 10^{-23}\,\mathrm{m^{-2}}.
$$

The atmospheric pressure on the water, $10^5\,\mathrm{Pa}$, changes this by $3p/(\rho c^2) \approx 3\times 10^{-15}$.
:::
:::

::: exercise Vacuum energy inside the Earth {level=1 check="6.3"}
How much mass, in milligrams, does the vacuum energy density $\rho_\Lambda = 5.84\times 10^{-27}\,\mathrm{kg/m^3}$ contribute inside the volume of the Earth, a sphere of radius $6371\,\mathrm{km}$? Give two significant figures.
::: solution
The volume is $\tfrac43\pi(6.371\times 10^{6})^3 = 1.083\times 10^{21}\,\mathrm{m^3}$, so the mass is

$$
5.84\times 10^{-27}\times 1.083\times 10^{21}\,\mathrm{kg} = 6.3\times 10^{-6}\,\mathrm{kg},
$$

that is $6.3$ milligrams, against $6\times 10^{24}\,\mathrm{kg}$ of rock and iron.
:::
:::

::: exercise A photon gas on the move {level=1 check="7/4"}
A box full of isotropic radiation, $p = \tfrac13\rho c^2$, passes you at $0.6c$. What is the ratio of the energy density you measure to the proper energy density $\rho c^2$?
::: solution
From [[#ex-moving-fluid]] with $w = \tfrac13$ and $\beta^2 = 0.36$,

$$
\frac{T^{00}}{\rho c^2} = \frac{1 + w\beta^2}{1 - \beta^2} = \frac{1 + 0.12}{0.64} = 1.75 = \frac74 .
$$

Dust would have given $1/0.64 = 1.5625$. The extra part comes from the pressure.
:::
:::

::: exercise Where the vacuum balances the Sun {level=2 check="3.63e2"}
At what distance from the Sun, in light years ($1\,\mathrm{ly} = 9.461\times 10^{15}\,\mathrm m$) and to three significant figures, would the repulsion of $\Lambda = 1.09\times 10^{-52}\,\mathrm{m^{-2}}$ equal the Sun's attraction, if there were nothing else in the Galaxy?
::: solution
Set $\ddot r = 0$ in [[#eq-lambda-newton]]: $r^3 = 3GM_\odot/(\Lambda c^2)$. Then

$$
r = \left(\frac{3\times 1.327124\times 10^{20}}{1.09\times 10^{-52}\times 8.98755\times 10^{16}}\right)^{1/3}\mathrm m = (4.064\times 10^{55})^{1/3}\,\mathrm m = 3.44\times 10^{18}\,\mathrm m = 363\,\mathrm{ly}.
$$

At the Earth's orbit the ratio of repulsion to attraction is $(1.496\times 10^{11}/3.44\times 10^{18})^3 = 8\times 10^{-23}$, which is why $\Lambda$ has never been noticed in the solar system. For a cluster of galaxies of $10^{15}M_\odot$ the distance is $10^5$ times larger, $11\,\mathrm{Mpc}$: larger systems are pulled apart by the expansion.
:::
:::

::: exercise Heat has weight {level=2 check="32.7"}
(a) Show that a photon gas in equilibrium in a static metric with $g_{00} = -e^{2\alpha}$ has $Te^{\alpha} = \text{const}$, where $T$ is now the temperature measured by local thermometers. (b) By how many picokelvin ($10^{-12}\,\mathrm K$) is the bottom of a $1000\,\mathrm m$ column in thermal equilibrium at $300\,\mathrm K$ hotter than the top, near the surface of the Earth?
::: hint
$p = \tfrac13\rho c^2$ and $\rho c^2 \propto T^4$ in [[#eq-static-fluid]].
:::
::: solution
(a) With $\rho c^2 = 3p$, [[#eq-static-fluid]] reads $\partial_ip = -4p\,\partial_i\alpha$, so $pe^{4\alpha}$ is constant. Since $p \propto T^4$, $Te^\alpha$ is constant. This is the **Tolman–Ehrenfest law**. It must hold for any body in contact with the radiation, whatever it is made of, since otherwise heat could be made to flow in a perpetual cycle. It is the gravitational redshift: photons that climb arrive redder, and equilibrium requires them to match the colder gas at the top.

(b) In a weak field $e^\alpha \approx 1 + gh/c^2$, so

$$
\Delta T = T\,\frac{gh}{c^2} = 300\,\mathrm K\times\frac{9.80\times 1000}{8.98755\times 10^{16}} = 3.27\times 10^{-11}\,\mathrm K = 32.7\,\mathrm{pK}.
$$
:::
:::

::: exercise The box of light from outside {level=2 #exr-laue}
Prove **von Laue's theorem**: for a static, isolated body in flat spacetime, $\int T^{ij}\,\dd^3x = 0$ for all $i, j$. Deduce that to first order in the field, the box of light of the introduction, walls included, attracts distant bodies like a mass equal to its total energy over $c^2$.
::: hint
Consider $\partial_k(x^iT^{kj})$.
:::
::: solution
For a static body $\partial_0T^{0j} = 0$, so conservation gives $\partial_kT^{kj} = 0$. Then

$$
\partial_k(x^iT^{kj}) = \delta^i_kT^{kj} + x^i\partial_kT^{kj} = T^{ij}.
$$

Integrate over a volume larger than the body. By Gauss's theorem the left-hand side becomes a surface integral of $x^iT^{kj}$ over a surface where $T^{kj} = 0$. Hence $\int T^{ij}\,\dd^3x = 0$.

In a weak static field the potential obeys $\nabla^2\Phi = 4\pi G(\rho + \sum_iT^{ii}/c^2)$, the form of [[#eq-active-mass]] for unequal pressures; the calculation is the one in [[#prop-ball]]. At a large distance $\Phi = -GM/r$ with

$$
M = \int\Bigl(\rho + \frac1{c^2}\sum_iT^{ii}\Bigr)\dd^3x = \int\rho\,\dd^3x + 0 .
$$

The integral of $\rho c^2$ is the total energy of light and walls. The light contributes $\int\sum_iT^{ii}\,\dd^3x = 3pV = E$ to the second term, so the stresses in the walls contribute exactly $-E$: they are under tension. The doubled attraction can be felt only by bodies inside the light.
:::
:::

::: exercise A scalar field as a fluid {level=2 #exr-scalar}
A scalar field has $\mathcal L = -\tfrac12g^{\mu\nu}\partial_\mu\varphi\,\partial_\nu\varphi - U(\varphi)$. (a) Find $T_{\mu\nu}$. (b) Show that a homogeneous field $\varphi(t)$ in an inertial frame is a perfect fluid, find $\rho$ and $p$, and show that $-1 \leq w \leq 1$ if $U \geq 0$. (c) When does it violate the strong energy condition?
::: solution
(a) $\varphi$ and $\partial_\mu\varphi$ do not involve the metric, so $\delta\mathcal L = -\tfrac12\partial_\mu\varphi\,\partial_\nu\varphi\,\delta g^{\mu\nu}$. With [[#eq-delta-det]] and [[#eq-stress-from-action]],

$$
T_{\mu\nu} = \partial_\mu\varphi\,\partial_\nu\varphi + g_{\mu\nu}\mathcal L .
$$

(b) With $\partial_0\varphi = \dot\varphi/c$ and $\partial_i\varphi = 0$ we have $\mathcal L = \dot\varphi^2/(2c^2) - U$. Then $T_{00} = \dot\varphi^2/c^2 - \mathcal L$ and $T_{ij} = \mathcal L\,\delta_{ij}$, so

$$
\rho c^2 = \frac{\dot\varphi^2}{2c^2} + U, \qquad p = \frac{\dot\varphi^2}{2c^2} - U .
$$

Write $K = \dot\varphi^2/(2c^2) \geq 0$. For $U \geq 0$, not both zero, $w = (K - U)/(K + U)$ lies between $-1$ (at $K = 0$) and $1$ (at $U = 0$).

(c) $\rho c^2 + p = 2K \geq 0$ always, and $\rho c^2 + 3p = 4K - 2U$. The SEC is violated when $U > 2K$, that is when the potential energy is more than twice the kinetic energy. A field that rolls slowly in its potential then gravitates repulsively, which is the mechanism of inflation in [[general-relativity/cosmological-spacetimes]].
:::
:::

::: exercise Energy conditions for a perfect fluid {level=3 #exr-energy}
Prove the second column of the table in the section on energy conditions.
::: hint
In the rest frame of the fluid every timelike unit vector is $t^\mu = \gamma(u^\mu/c + \beta n^\mu)$ with $n^\mu$ a spacelike unit vector orthogonal to $u^\mu$ and $0 \leq \beta < 1$. An expression linear in $\beta^2$ is non-negative on an interval if and only if it is so at both ends.
:::
::: solution
Scaling $t^\mu$ or $k^\mu$ by a constant does not change any of the signs, nor does the sense of $t^\mu$ matter in the first three conditions, so the vectors in the hint suffice. Put $\varepsilon = \rho c^2$. We have $T_{\mu\nu}u^\mu u^\nu = \varepsilon c^2$, $T_{\mu\nu}u^\mu n^\nu = 0$ and $T_{\mu\nu}n^\mu n^\nu = p$.

*NEC.* A null vector is proportional to $k^\mu = u^\mu/c + n^\mu$, and $T_{\mu\nu}k^\mu k^\nu = \varepsilon + p$.

*WEC.* $T_{\mu\nu}t^\mu t^\nu = \gamma^2(\varepsilon + \beta^2p)$. This is non-negative for all $0 \leq \beta < 1$ exactly when the linear function $\varepsilon + \beta^2p$ is non-negative at $\beta^2 = 0$ and, by continuity, at $\beta^2 = 1$: $\varepsilon \geq 0$ and $\varepsilon + p \geq 0$.

*SEC.* Since $g_{\mu\nu}t^\mu t^\nu = -1$, the expression is $\gamma^2(\varepsilon + \beta^2p) + \tfrac12(3p - \varepsilon)$. Multiplied by $2/\gamma^2 = 2(1 - \beta^2)$ it is

$$
2\varepsilon + 2\beta^2p + (1 - \beta^2)(3p - \varepsilon) = (\varepsilon + 3p) + \beta^2(\varepsilon - p),
$$

linear in $\beta^2$, with the values $\varepsilon + 3p$ at $\beta = 0$ and $2(\varepsilon + p)$ at $\beta = 1$.

*DEC.* From [[#eq-perfect-fluid]] with $u_\nu t^\nu = -\gamma c$,

$$
-T^\mu{}_\nu t^\nu = \gamma\Bigl(\varepsilon + p\Bigr)\frac{u^\mu}{c} - p\gamma\Bigl(\frac{u^\mu}{c} + \beta n^\mu\Bigr) = \gamma\Bigl(\varepsilon\,\frac{u^\mu}{c} - \beta p\,n^\mu\Bigr).
$$

This points to the future and is not spacelike if and only if $\varepsilon \geq \beta\abs p$. Requiring it for all $\beta < 1$ gives $\varepsilon \geq \abs p$. This contains $\varepsilon \geq 0$ and $\varepsilon + p \geq 0$, the WEC.
:::
:::

::: exercise Coordinate invariance implies conservation {level=3 #exr-diffeo}
Let $S_M$ be a matter action that is a scalar, and let the matter fields satisfy their equations of motion. Prove that the tensor defined by [[#eq-stress-from-action]] satisfies $\nabla^\mu T_{\mu\nu} = 0$, without using Einstein's equation.
::: hint
Move everything by a small displacement $\xi^\mu(x)$ that vanishes on the boundary. The metric changes by $\delta g_{\mu\nu} = \nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu$, as in the derivation of Killing's equation [[general-relativity/geodesics#eq-killing]].
:::
::: solution
A scalar action has the same value when the metric and the matter fields are both carried along by the map $x^\mu \to x^\mu + \xi^\mu(x)$, because this is a change of coordinates read as a displacement. To first order the metric changes by the expression in the hint, up to a common sign that depends on which way we read the map. From $\delta g^{\mu\nu} = -g^{\mu\alpha}g^{\nu\beta}\delta g_{\alpha\beta}$,

$$
\delta g^{\mu\nu} = -(\nabla^\mu\xi^\nu + \nabla^\nu\xi^\mu).
$$

The total change of $S_M$ is the sum of the change due to the matter fields and that due to the metric. The first is zero for any variation, because the fields satisfy their equations of motion. So the second is zero too:

$$
0 = -\frac{1}{2c}\int T_{\mu\nu}\,\delta g^{\mu\nu}\sqrt{-g}\,\dd^4x = \frac1c\int T_{\mu\nu}\nabla^\mu\xi^\nu\sqrt{-g}\,\dd^4x,
$$

where the symmetry of $T_{\mu\nu}$ combined the two terms. Now $T_{\mu\nu}\nabla^\mu\xi^\nu = \nabla^\mu(T_{\mu\nu}\xi^\nu) - \xi^\nu\nabla^\mu T_{\mu\nu}$. The first term is a divergence and integrates to a boundary term, which vanishes because $\xi$ does. Hence

$$
\int\xi^\nu\,\nabla^\mu T_{\mu\nu}\,\sqrt{-g}\,\dd^4x = 0
$$

for every $\xi^\nu$ that vanishes on the boundary, so $\nabla^\mu T_{\mu\nu} = 0$. The same argument applied to $\int R\sqrt{-g}\,\dd^4x$, which contains no matter fields, gives $\nabla^\mu G_{\mu\nu} = 0$: the contracted Bianchi identity expresses the freedom to choose coordinates.
:::
:::

::: exercise A cosmological constant from nowhere {level=3}
Suppose that only the trace-free part of Einstein's equation is assumed,

$$
R_{\mu\nu} - \tfrac14Rg_{\mu\nu} = \kappa\bigl(T_{\mu\nu} - \tfrac14Tg_{\mu\nu}\bigr),
$$

together with $\nabla^\mu T_{\mu\nu} = 0$. Show that [[#eq-lambda]] follows, with $\Lambda$ a constant of integration.
::: solution
Take the divergence. By the contracted Bianchi identity $\nabla^\mu R_{\mu\nu} = \tfrac12\partial_\nu R$, so the left-hand side gives $\tfrac12\partial_\nu R - \tfrac14\partial_\nu R = \tfrac14\partial_\nu R$. The right-hand side gives $-\tfrac14\kappa\,\partial_\nu T$. Hence $\partial_\nu(R + \kappa T) = 0$, and $R + \kappa T$ is a constant. Call it $4\Lambda$ and substitute $\kappa T = 4\Lambda - R$ into the trace term on the right:

$$
R_{\mu\nu} - \tfrac14Rg_{\mu\nu} = \kappa T_{\mu\nu} - \tfrac14(4\Lambda - R)g_{\mu\nu} = \kappa T_{\mu\nu} - \Lambda g_{\mu\nu} + \tfrac14Rg_{\mu\nu}.
$$

Collecting terms, $R_{\mu\nu} - \tfrac12Rg_{\mu\nu} + \Lambda g_{\mu\nu} = \kappa T_{\mu\nu}$. In this formulation, known as unimodular gravity, a vacuum energy added to $T_{\mu\nu}$ drops out of the starting equation, because $g_{\mu\nu}$ has no trace-free part. The value of $\Lambda$ is then fixed by the initial conditions. The puzzle of its size is moved, not solved.
:::
:::
