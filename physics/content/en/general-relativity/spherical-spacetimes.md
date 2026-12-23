The pulsar PSR J0740+6620 packs $2.08$ solar masses into a ball about $12\,\mathrm{km}$ in radius. Its Schwarzschild radius is $6.1\,\mathrm{km}$, half its size. Suppose we could squeeze it further. When its radius falls below $6.1\,\mathrm{km}$ it is a black hole. But could it stand still at $6.2\,\mathrm{km}$, held up by an extremely stiff core? In Newton's theory any star can be supported if the pressure is high enough. In general relativity the answer is no, and not because we know what neutron-star matter is made of. No fluid whatever, with density that does not increase outwards, can support a star smaller than $\tfrac98$ of its Schwarzschild radius. For this pulsar the limit is $6.9\,\mathrm{km}$.

This chapter derives that limit from Einstein's equation. We compute the curvature of the most general static spherical metric once, and then use it four times: in empty space, where it gives the Schwarzschild solution that [[gravitation/schwarzschild]] took as given; inside a star, where it gives the Tolman–Oppenheimer–Volkoff equation; around a charge; and in the presence of a cosmological constant. Along the way we prove Birkhoff's theorem, which says that the outside of a spherical body is static even when the body is not. The tools are the Christoffel symbols of [[general-relativity/geodesics]], the Ricci tensor of [[general-relativity/curvature]], and the field equation in the form [[general-relativity/einstein-equation#eq-trace-reversed]]. As before, $r_s = 2GM/c^2$.

## The static spherical metric {#static-metric}

A spacetime is **spherically symmetric** if every event lies on a sphere whose points are all equivalent. On each such sphere the metric is that of an ordinary sphere of some area, which we call $4\pi r^2$. This defines the coordinate $r$, the **areal radius**, without mentioning a centre. If the spacetime is also **static**, there is a time coordinate $t$ of which the metric is independent and whose reversal changes nothing. Terms such as $\dd t\,\dd r$ change sign under $t \to -t$, so they are absent. Terms such as $\dd r\,\dd\theta$ would single out a direction on the sphere, so they are absent too. If $r$ changes from sphere to sphere, so that it can serve as a coordinate, the most general form is

$$
\dd s^2 = -e^{2\alpha(r)}c^2\,\dd t^2 + e^{2\beta(r)}\,\dd r^2 + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2).
$$ {#eq-static-metric}

The exponentials only ensure the right signs. A clock at rest runs at the rate $\dd\tau/\dd t = e^{\alpha}$, and a radial ruler covers a proper length $e^{\beta}\,\dd r$.

### Christoffel symbols

With $g_{00} = -e^{2\alpha}$, $g_{rr} = e^{2\beta}$ and a diagonal metric, [[general-relativity/geodesics#eq-christoffel]] gives, with a prime for $\dd/\dd r$,

$$
\begin{aligned}
&\Gamma^0{}_{0r} = \alpha', \qquad \Gamma^r{}_{00} = e^{2(\alpha - \beta)}\alpha', \qquad \Gamma^r{}_{rr} = \beta', \\
&\Gamma^r{}_{\theta\theta} = -re^{-2\beta}, \qquad \Gamma^r{}_{\phi\phi} = -re^{-2\beta}\sin^2\theta, \qquad \Gamma^\theta{}_{r\theta} = \Gamma^\phi{}_{r\phi} = \frac1r, \\
&\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi{}_{\theta\phi} = \cot\theta,
\end{aligned}
$$ {#eq-gammas}

and all others vanish. For instance $\Gamma^r{}_{00} = -\tfrac12g^{rr}\partial_rg_{00} = \tfrac12e^{-2\beta}(e^{2\alpha})'$.

### Ricci tensor

There is a shortcut. The contracted symbol is a gradient, $\Gamma^\lambda{}_{\lambda\mu} = \partial_\mu\ln\sqrt{-g}$, so with $L = \ln\sqrt{-g}$ the Ricci tensor is

$$
R_{\mu\nu} = \partial_\lambda\Gamma^\lambda{}_{\mu\nu} + \Gamma^\lambda{}_{\mu\nu}\,\partial_\lambda L - \partial_\mu\partial_\nu L - \Gamma^\lambda{}_{\mu\sigma}\Gamma^\sigma{}_{\nu\lambda}.
$$ {#eq-ricci-shortcut}

Here $L = \alpha + \beta + 2\ln r + \ln\sin\theta$, so $\partial_rL = \alpha' + \beta' + 2/r$ and $\partial_\theta L = \cot\theta$. The $00$ component is

$$
\begin{aligned}
R_{00} &= (\Gamma^r{}_{00})' + \Gamma^r{}_{00}\,\partial_rL - 2\,\Gamma^0{}_{0r}\Gamma^r{}_{00} \\
&= e^{2(\alpha-\beta)}\Bigl[\alpha'' + 2\alpha'^2 - 2\alpha'\beta' + \alpha'\Bigl(\alpha' + \beta' + \frac2r\Bigr) - 2\alpha'^2\Bigr] \\
&= e^{2(\alpha-\beta)}\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' + \frac{2\alpha'}{r}\Bigr].
\end{aligned}
$$

For $R_{rr}$ the last term of [[#eq-ricci-shortcut]] is the sum of the squares of $\Gamma^0{}_{0r}$, $\Gamma^r{}_{rr}$, $\Gamma^\theta{}_{r\theta}$ and $\Gamma^\phi{}_{r\phi}$:

$$
\begin{aligned}
R_{rr} &= \beta'' + \beta'\Bigl(\alpha' + \beta' + \frac2r\Bigr) - \Bigl(\alpha'' + \beta'' - \frac{2}{r^2}\Bigr) - \Bigl(\alpha'^2 + \beta'^2 + \frac{2}{r^2}\Bigr) \\
&= -\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' - \frac{2\beta'}{r}\Bigr].
\end{aligned}
$$

And for $R_{\theta\theta}$ it is $2\Gamma^r{}_{\theta\theta}\Gamma^\theta{}_{r\theta} + (\Gamma^\phi{}_{\theta\phi})^2$:

$$
\begin{aligned}
R_{\theta\theta} &= -(re^{-2\beta})' - re^{-2\beta}\Bigl(\alpha' + \beta' + \frac2r\Bigr) + \frac{1}{\sin^2\theta} + 2e^{-2\beta} - \cot^2\theta \\
&= 1 - e^{-2\beta}\bigl[1 + r(\alpha' - \beta')\bigr].
\end{aligned}
$$

By symmetry $R_{\phi\phi} = \sin^2\theta\,R_{\theta\theta}$, and the off-diagonal components vanish. It is best to raise one index, because $R^\mu{}_\nu$ has the components that a static observer would measure. With the abbreviation $\mathcal A = \alpha'' + \alpha'^2 - \alpha'\beta'$,

$$
R^0{}_0 = -e^{-2\beta}\Bigl[\mathcal A + \frac{2\alpha'}{r}\Bigr], \qquad R^r{}_r = -e^{-2\beta}\Bigl[\mathcal A - \frac{2\beta'}{r}\Bigr], \qquad R^\theta{}_\theta = R^\phi{}_\phi = \frac{R_{\theta\theta}}{r^2}.
$$ {#eq-ricci-static}

The Einstein tensor follows. $G^0{}_0 = R^0{}_0 - \tfrac12R$ is $\tfrac12(R^0{}_0 - R^r{}_r) - R^\theta{}_\theta$, in which $\mathcal A$ cancels, and similarly for the others:

$$
\begin{aligned}
G^0{}_0 &= -\frac{1}{r^2}\,\frac{\dd}{\dd r}\Bigl[r\bigl(1 - e^{-2\beta}\bigr)\Bigr], \\
G^r{}_r &= \frac{1}{r^2}\Bigl[e^{-2\beta}(1 + 2r\alpha') - 1\Bigr], \\
G^\theta{}_\theta &= G^\phi{}_\phi = e^{-2\beta}\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' + \frac{\alpha' - \beta'}{r}\Bigr].
\end{aligned}
$$ {#eq-einstein-static}

Everything else in the chapter comes out of these three lines. The most useful is the first: it contains $\beta$ alone and is a total derivative.

## Empty space: Schwarzschild {#schwarzschild}

::: theorem The Schwarzschild solution {#thm-schwarzschild}
Every static, spherically symmetric solution of $R_{\mu\nu} = 0$ has, after a choice of the unit of $t$, the form

$$
\dd s^2 = -\Bigl(1 - \frac{r_s}{r}\Bigr)c^2\dd t^2 + \Bigl(1 - \frac{r_s}{r}\Bigr)^{-1}\dd r^2 + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)
$$

with a constant $r_s$. If it is the field of a body whose distant field is Newtonian with mass $M$, then $r_s = 2GM/c^2$.
:::

::: proof
From [[#eq-ricci-static]],

$$
0 = R^r{}_r - R^0{}_0 = \frac{2e^{-2\beta}}{r}(\alpha' + \beta'),
$$

so $\alpha + \beta$ is a constant. Replacing $t$ by $e^{\alpha + \beta}t$ makes it zero, and $\alpha = -\beta$. Then $R_{\theta\theta} = 0$ reads

$$
1 = e^{-2\beta}(1 - 2r\beta') = \bigl(re^{-2\beta}\bigr)' \quad\Longrightarrow\quad e^{-2\beta} = 1 - \frac{r_s}{r},
$$

with $-r_s$ the constant of integration. The equation still to be checked is $R_{00} = 0$. With $f = e^{2\alpha} = 1 - r_s/r$ we have $\alpha' = f'/2f$, and the bracket in $R_{00}$ becomes $(f'' + 2f'/r)/2f$. Since $f' = r_s/r^2$ and $f'' = -2r_s/r^3$, it vanishes.

Far away, $g_{00} = -(1 - r_s/r)$ must agree with $-(1 + 2\Phi/c^2)$ from [[general-relativity/einstein-equation#thm-newtonian]], where $\Phi = -GM/r$. Hence $r_s = 2GM/c^2$.
:::

The solution is asymptotically flat, although we did not ask for that. Its curvature is entirely Weyl curvature. The scalar $R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = 12r_s^2/r^6$ is finite at $r = r_s$, a first hint that nothing is wrong there except the coordinates. That is the subject of [[general-relativity/horizons]].

::: widget grorbit
mode: light
b: 5.6
caption: Light passing a mass $M$ in the geometry just derived, with lengths in units of $GM/c^2$. Reduce the impact parameter $b$ towards $3\sqrt3 = 5.196$: the ray winds round near $r = 3$ before it leaves, and below that value it is captured. The geometry holds down to the surface of the body. A star with $R < 3GM/c^2$ would have such light orbits outside its surface. We shall see that general relativity allows stars down to $R = 2.25\,GM/c^2$, but not smaller.
:::

## Birkhoff's theorem {#birkhoff}

We assumed a static field. The next theorem shows that we did not need to.

::: theorem Birkhoff's theorem {#thm-birkhoff}
In a region that is empty ($R_{\mu\nu} = 0$) and spherically symmetric, and in which the gradient of the areal radius $r$ is neither zero nor null, coordinates exist in which the metric is that of [[#thm-schwarzschild]] with some constant $r_s$. Where the gradient of $r$ is spacelike ($r > r_s$) the region is static.
:::

::: proof
*Choice of coordinates.* Spherical symmetry alone allows, with some coordinates $(\bar t, \bar r)$ labelling the spheres, any two-dimensional metric in $\bar t$ and $\bar r$ plus $r^2(\bar t, \bar r)\,\dd\Omega^2$, where $\dd\Omega^2 = \dd\theta^2 + \sin^2\theta\,\dd\phi^2$. Since $r$ has a non-zero gradient we can use $r$ itself as one of the two coordinates:

$$
\dd s^2 = -A\,c^2\dd\bar t^2 + 2B\,c\,\dd\bar t\,\dd r + C\,\dd r^2 + r^2\dd\Omega^2,
$$

with $A, B, C$ functions of $\bar t$ and $r$. The inverse metric has $g^{rr} = A/(AC + B^2)$, and the denominator is positive for a Lorentzian metric, so $A \neq 0$ because the gradient of $r$ is not null. Complete the square:

$$
-A\,c^2\dd\bar t^2 + 2B\,c\,\dd\bar t\,\dd r = -\frac1A\bigl(A\,c\,\dd\bar t - B\,\dd r\bigr)^2 + \frac{B^2}{A}\,\dd r^2.
$$

Any one-form in two dimensions is a multiple of a differential (it has an integrating factor), so $A\,c\,\dd\bar t - B\,\dd r = F\,c\,\dd t$ for some functions $F$ and $t$. In the coordinates $(t, r)$ the cross term is gone. Suppose first that $A > 0$. Then

$$
\dd s^2 = -e^{2\alpha(t,r)}c^2\dd t^2 + e^{2\beta(t,r)}\dd r^2 + r^2\dd\Omega^2 .
$$

*The field equations.* Write a dot for $\partial/\partial x^0 = c^{-1}\partial/\partial t$. In addition to [[#eq-gammas]] there are now

$$
\Gamma^0{}_{00} = \dot\alpha, \qquad \Gamma^r{}_{0r} = \dot\beta, \qquad \Gamma^0{}_{rr} = e^{2(\beta - \alpha)}\dot\beta .
$$

Use [[#eq-ricci-shortcut]] for the $0r$ component, where $\Gamma^0{}_{0r} = \alpha'$ and $\Gamma^r{}_{0r} = \dot\beta$, and $\partial_0L = \dot\alpha + \dot\beta$:

$$
\begin{aligned}
R_{0r} &= \dot\alpha' + \dot\beta' + \alpha'(\dot\alpha + \dot\beta) + \dot\beta\Bigl(\alpha' + \beta' + \frac2r\Bigr) - (\dot\alpha' + \dot\beta') \\
&\quad - \bigl(\Gamma^0{}_{00}\Gamma^0{}_{0r} + \Gamma^0{}_{0r}\Gamma^r{}_{0r} + \Gamma^r{}_{00}\Gamma^0{}_{rr} + \Gamma^r{}_{0r}\Gamma^r{}_{rr}\bigr).
\end{aligned}
$$

The last bracket is $\dot\alpha\alpha' + \alpha'\dot\beta + \alpha'\dot\beta + \dot\beta\beta'$, and all that survives is

$$
R_{0r} = \frac{2\dot\beta}{r}.
$$ {#eq-r0r}

So $R_{0r} = 0$ makes $\beta$ independent of time. The additional terms in $R_{00}$ and $R_{rr}$ all contain $\dot\beta$ or $\ddot\beta$, and $R_{\theta\theta}$ has none, since $\Gamma^\lambda{}_{\theta\theta}$ is non-zero only for $\lambda = r$. With $\dot\beta = 0$ the equations are therefore those of the static case at each $t$. They give $e^{-2\beta} = 1 - r_s/r$ with $r_s$ a constant, and $\alpha' + \beta' = 0$, so $\alpha = -\beta(r) + h(t)$. A new time coordinate with $\dd t_{\mathrm{new}} = e^{h(t)}\dd t$ absorbs $h$. Every coefficient is independent of $t$, and the solution is the static one, with $r > r_s$.

If $A < 0$, $r$ is the time coordinate and the signs of both $e^{2\alpha}$ and $e^{2\beta}$ are reversed. The algebra is unchanged, because the calculation never uses the signs, and leads to the same metric with $1 - r_s/r < 0$: the region inside the horizon. It is not static, since its geometry changes with the time $r$.
:::

The gradient of $r$ cannot be null or zero throughout an open empty region: the same kind of calculation gives $R_{\theta\theta} = 1$ there. So the condition excludes only surfaces such as the horizon.

The physical content is that spherical motion of matter sends no signal outwards. A star that pulsates, collapses or explodes, provided it stays spherical, has an unchanging field outside it. There are no spherical gravitational waves, as there are no spherical electromagnetic waves, and for the same kind of reason: the monopole of the source is a conserved quantity.

::: example A clock inside a hollow shell {#ex-cavity}
A thin spherical shell of mass $10\,M_\odot$ is momentarily at radius $R = 100\,\mathrm{km}$. What is the geometry in the empty cavity inside it, and at what rate does a clock at its centre run compared with a clock far away?
::: solution
The cavity is empty and spherically symmetric, so by [[#thm-birkhoff]] its metric is Schwarzschild's with some constant $r_s'$. It contains the centre $r = 0$, where the geometry must be regular, so $r_s' = 0$. The cavity is *flat*, even if the shell is moving. This is the relativistic form of Newton's result that a shell exerts no force inside. In its natural time $\bar t$ the metric inside is $-c^2\dd\bar t^2 + \dd r^2 + r^2\dd\Omega^2$.

But $\bar t$ is not the time $t$ of distant clocks. Take the shell to be held at rest. The time that passes on the shell must be the same computed from either side, so $\dd\bar t = \sqrt{1 - r_s/R}\;\dd t$. With $r_s = 10\times 2.953\,\mathrm{km} = 29.53\,\mathrm{km}$,

$$
\frac{\dd\bar t}{\dd t} = \sqrt{1 - 0.2953} = 0.839 .
$$

All clocks in the cavity run at $84\%$ of the distant rate, wherever they are placed. An observer inside feels no gravitational field at all, yet sees the distant stars blueshifted. The potential matters, not only its gradient.
:::
:::

::: quiz
A spherical star of mass $M$ collapses to a black hole, staying spherical and losing no matter or radiation. What happens to the orbit of a distant planet?
- [ ] It shrinks, because the black hole pulls harder.
- [ ] It is disturbed once, when the gravitational wave from the collapse passes.
- [x] Nothing.
- [ ] It expands, because part of the mass has disappeared behind the horizon.
::: solution
The planet moves in the empty region outside the star. By [[#thm-birkhoff]] the metric there is the Schwarzschild metric with a constant $r_s$ throughout the collapse. No gravitational wave is emitted by a spherical collapse. A real collapse is not exactly spherical and radiates mass in neutrinos and light, and only those departures would be felt.
:::
:::

## Inside a star: mass and binding energy {#interior}

Fill the interior with a perfect fluid at rest. Its stress–energy tensor [[general-relativity/einstein-equation#eq-perfect-fluid]] has $T^0{}_0 = -\rho c^2$ and $T^r{}_r = T^\theta{}_\theta = T^\phi{}_\phi = p$. By the first line of [[#eq-einstein-static]], the $00$ equation is

$$
\frac{1}{r^2}\frac{\dd}{\dd r}\Bigl[r\bigl(1 - e^{-2\beta}\bigr)\Bigr] = \frac{8\pi G}{c^2}\,\rho .
$$

Define the **mass function** $m(r)$ by $r(1 - e^{-2\beta}) = 2Gm/c^2$. Then

$$
e^{-2\beta} = 1 - \frac{2Gm(r)}{c^2r}, \qquad \deriv{m}{r} = 4\pi r^2\rho, \qquad m(0) = 0 .
$$ {#eq-mass-function}

The value at the centre is fixed by regularity: unless $e^{2\beta} \to 1$ as $r \to 0$, small spheres would not have the areas they have in flat space. At the surface $r = R$ the metric must join that of the vacuum, so the mass that rules the orbits of planets is

$$
M = m(R) = \int_0^R4\pi r^2\rho\,\dd r .
$$

This looks exactly like Newton's formula, and that is deceptive. The volume between $r$ and $r + \dd r$ is not $4\pi r^2\dd r$ but $4\pi r^2e^{\beta}\,\dd r$. If we cut the star into small pieces and add the energies that observers on the spot measure, we get the larger number

$$
M_{\mathrm p} = \int_0^R\frac{4\pi r^2\rho}{\sqrt{1 - 2Gm(r)/(c^2r)}}\,\dd r > M .
$$

The difference is the **gravitational binding energy** $E_b = (M_{\mathrm p} - M)c^2$. For a weak field, expand the root:

$$
E_b \approx \int_0^R\frac{Gm(r)}{r}\,4\pi r^2\rho\,\dd r = \int_0^M\frac{Gm\,\dd m}{r},
$$

the Newtonian work needed to carry the star, shell by shell, to infinity. Gravitational energy has no local density, but it weighs: it makes the star lighter than the sum of its parts.

::: example The binding energy of a neutron star {#ex-binding}
Estimate $M_{\mathrm p}$ and $E_b$ for a star of uniform density with $M = 1.40\,M_\odot$ and $R = 12.0\,\mathrm{km}$.
::: solution
With $\rho$ constant, $m = Mr^3/R^3$ and $2Gm/(c^2r) = r_sr^2/R^3$. Substitute $r = \sqrt{R^3/r_s}\,\sin\chi$, with $\sin\chi_R = \sqrt{r_s/R}$:

$$
\frac{M_{\mathrm p}}{M} = \frac{3}{R^3}\int_0^R\frac{r^2\,\dd r}{\sqrt{1 - r_sr^2/R^3}} = \frac{3}{\sin^3\chi_R}\int_0^{\chi_R}\sin^2\chi\,\dd\chi = \frac{3}{2}\,\frac{\chi_R - \sin\chi_R\cos\chi_R}{\sin^3\chi_R}.
$$

Here $r_s = 1.40\times 2.953 = 4.135\,\mathrm{km}$ and $r_s/R = 0.3445$, so $\chi_R = 0.627$ and $M_{\mathrm p}/M = 1.128$. The binding energy is

$$
E_b = 0.128\,Mc^2 = 0.18\,M_\odot c^2 = 3.2\times 10^{46}\,\mathrm J .
$$

Newton's $\tfrac35GM^2/R$ gives $2.6\times 10^{46}\,\mathrm J$. An energy of this order is released when the core of a massive star collapses to a neutron star. (Not all of $E_b$: a part stays behind as internal energy of the compressed matter, which $M_{\mathrm p}$ includes.) Nearly all of it leaves as neutrinos, and the two dozen neutrinos detected from supernova 1987A imply a total of about this size.
:::
:::

::: quiz
A neutron star forms from $N$ nucleons whose total mass, when they were far apart and at rest, was $M_0$. The star has cooled, and planets orbit it according to a mass $M$. How are $M$ and $M_0$ related?
- [ ] $M = M_0$, because the number of nucleons is conserved.
- [ ] $M > M_0$, because the pressure of the neutron matter gravitates too.
- [x] $M < M_0$, because the energy radiated during the formation has carried mass away.
- [ ] It depends on how far away the planets are.
::: solution
The metric at a great distance measures the total energy. Nothing can form a bound star without losing energy, here mostly to neutrinos, so $M_0 - M$ is the radiated energy divided by $c^2$, about $0.1$ to $0.2\,M_\odot$. The pressure does act as a source, but [[#exr-tolman]] shows that its contribution is part of $M$ and not an addition to it.
:::
:::

## The Tolman–Oppenheimer–Volkoff equation {#tov}

::: theorem Relativistic hydrostatic equilibrium {#thm-tov}
In a static, spherically symmetric star made of a perfect fluid, with $m(r)$ given by [[#eq-mass-function]],

$$
\deriv{\alpha}{r} = \frac{G\bigl(m + 4\pi r^3p/c^2\bigr)}{c^2r^2\bigl(1 - 2Gm/(c^2r)\bigr)},
$$ {#eq-alpha-prime}

$$
\deriv{p}{r} = -\frac{G\,\bigl(\rho + p/c^2\bigr)\bigl(m + 4\pi r^3p/c^2\bigr)}{r^2\bigl(1 - 2Gm/(c^2r)\bigr)} .
$$ {#eq-tov}

The second is the **Tolman–Oppenheimer–Volkoff (TOV) equation**.
:::

::: proof
The $rr$ equation $G^r{}_r = (8\pi G/c^4)p$ is, from [[#eq-einstein-static]],

$$
e^{-2\beta}(1 + 2r\alpha') = 1 + \frac{8\pi G}{c^4}\,r^2p .
$$

Insert $e^{-2\beta} = 1 - 2Gm/(c^2r)$ and solve for $\alpha'$:

$$
2r\alpha'\Bigl(1 - \frac{2Gm}{c^2r}\Bigr) = \frac{2Gm}{c^2r} + \frac{8\pi G}{c^4}\,r^2p ,
$$

which is [[#eq-alpha-prime]]. The fluid is at rest in a static metric, so conservation of its stress–energy tensor gives $p' = -(\rho c^2 + p)\,\alpha'$, equation [[general-relativity/einstein-equation#eq-static-fluid]]. Combining the two gives [[#eq-tov]]. The $\theta\theta$ equation holds automatically: by the contracted Bianchi identity it follows from the other two and the conservation law.
:::

As $c \to \infty$, [[#eq-tov]] becomes the Newtonian $p' = -Gm\rho/r^2$ of [[gravitation/stars]]. All three relativistic corrections make the pressure gradient steeper. The pressure adds to the inertia per unit volume in $\rho + p/c^2$. It adds to the source of gravity in $m + 4\pi r^3p/c^2$. And the curvature of space strengthens the field through $1/(1 - 2Gm/c^2r)$. Pressure is what holds a star up, and in relativity it also helps to pull the star down.

An **equation of state** $p(\rho)$ closes the system. One picks a central pressure $p_c$ and integrates $m$ and $p$ outwards from $r = 0$ until $p = 0$; that point is the surface $R$, and $M = m(R)$. Each equation of state gives a one-parameter family of stars, a curve in the $(R, M)$ plane.

### A star of uniform density {#uniform}

One case can be solved completely, as Schwarzschild did in 1916. Let $\rho$ be constant, write $\varepsilon = \rho c^2$, and define

$$
Y(r) = \sqrt{1 - \frac{r_sr^2}{R^3}}, \qquad Y_R = Y(R) = \sqrt{1 - \frac{r_s}{R}} .
$$

Then $m + 4\pi r^3p/c^2 = \frac{4\pi r^3}{3c^2}(\varepsilon + 3p)$, and since $\frac{4\pi G}{3c^2}\rho = \frac{r_s}{2R^3}$, [[#eq-tov]] separates:

$$
\frac{2\varepsilon\,\dd p}{(\varepsilon + p)(\varepsilon + 3p)} = -\frac{(r_s/R^3)\,r\,\dd r}{1 - r_sr^2/R^3} .
$$

By partial fractions the left-hand side is $\dd\ln\frac{\varepsilon + 3p}{\varepsilon + p}$, and the right-hand side is $\dd\ln Y$. At the surface $p = 0$, so

$$
\frac{\varepsilon + 3p}{\varepsilon + p} = \frac{Y}{Y_R} \quad\Longrightarrow\quad p(r) = \rho c^2\,\frac{Y(r) - Y_R}{3Y_R - Y(r)} .
$$ {#eq-uniform}

The clock rate follows from $\alpha' = -p'/(\varepsilon + p)$, that is $e^{\alpha}(\varepsilon + p) = \text{const} = \varepsilon Y_R$:

$$
e^{\alpha} = \frac{3Y_R - Y(r)}{2} .
$$ {#eq-uniform-alpha}

At the centre $Y = 1$ and

$$
\frac{p_c}{\rho c^2} = \frac{1 - Y_R}{3Y_R - 1} .
$$ {#eq-central-pressure}

This is finite only if $Y_R > \tfrac13$, that is $r_s/R < \tfrac89$. At that compactness the central pressure needed is infinite and clocks at the centre stop. No matter how stiff the material, a uniform star cannot be smaller than $\tfrac98r_s$, although it would not yet be inside its own horizon.

::: widget plot
f: (sqrt(1 - s*x^2) - sqrt(1 - s))/(3*sqrt(1 - s) - sqrt(1 - s*x^2)); (3*sqrt(1 - s) - sqrt(1 - s*x^2))/2
x: 0, 1
y: 0, 1.6
sliders: s=0.345:0.02:0.88:0.005
labels: pressure $p/\rho c^2$; clock rate $e^{\alpha}$
caption: Inside a star of uniform density, against $r/R$, for compactness $s = r_s/R$. At $s = 0.345$, a typical neutron star, the central pressure is $0.13\,\rho c^2$ and clocks at the centre run at $0.71$ of the distant rate. Increase $s$ slowly past $0.75$, where the central pressure reaches $\rho c^2$. At $s = 0.8$ it is already $1.62\,\rho c^2$, off the scale, and as $s \to 8/9 = 0.889$ it grows without limit while the central clock rate falls to zero. The change at the surface is unremarkable.
:::

::: example How much harder does relativity push? {#ex-central}
Find the central pressure of the uniform star of [[#ex-binding]], and compare it with Newton's theory.
::: solution
$Y_R = \sqrt{1 - 0.3445} = 0.8096$, so [[#eq-central-pressure]] gives

$$
\frac{p_c}{\rho c^2} = \frac{0.1904}{1.4288} = 0.133 .
$$

The density is $\rho = 1.40\times 1.988\times 10^{30}/(7.238\times 10^{12}) = 3.85\times 10^{17}\,\mathrm{kg/m^3}$ and $\rho c^2 = 3.46\times 10^{34}\,\mathrm{J/m^3}$, so $p_c = 4.6\times 10^{33}\,\mathrm{Pa}$.

The Newtonian value comes from expanding [[#eq-central-pressure]] for small $r_s/R$: $1 - Y_R \approx r_s/2R$ and $3Y_R - 1 \approx 2$, so $p_c \approx \rho c^2r_s/(4R) = GM\rho/(2R) = 3.0\times 10^{33}\,\mathrm{Pa}$. Relativity asks for half as much again.

It is instructive to see where the extra gradient comes from. Halfway out, at $r = R/2$, [[#eq-uniform]] gives $p = 0.099\,\rho c^2$. The three factors by which [[#eq-tov]] exceeds the Newtonian gradient are

$$
1 + \frac{p}{\rho c^2} = 1.099, \qquad 1 + \frac{4\pi r^3p}{mc^2} = 1 + \frac{3p}{\rho c^2} = 1.298, \qquad \frac{1}{1 - 2Gm/(c^2r)} = 1.094,
$$

with product $1.56$. The gravity of the pressure is the largest of them in the interior. Near the surface, where $p \to 0$, only the third is left, and there it is $1/(1 - 0.3445) = 1.53$.
:::
:::

## Buchdahl's bound {#buchdahl}

Real stars are not uniform. The bound survives, with a proof that uses nothing about the matter except that its density does not increase outwards.

::: theorem Buchdahl's theorem {#thm-buchdahl}
Let a static star be made of a perfect fluid with $\rho \geq 0$ and $\dd\rho/\dd r \leq 0$, and let its interior be regular. Then

$$
\frac{2GM}{c^2R} < \frac89, \qquad\text{that is}\qquad M < \frac{4Rc^2}{9G} .
$$ {#eq-buchdahl}

Light from its surface has a redshift $z < 2$.
:::

::: proof
*An equation without pressure.* A perfect fluid has the same pressure in all directions, so $G^r{}_r = G^\theta{}_\theta$. Write $\zeta = e^{\alpha}$, so that $\zeta' = \alpha'\zeta$ and $\zeta'' = (\alpha'' + \alpha'^2)\zeta$. Setting the second and third lines of [[#eq-einstein-static]] equal and multiplying by $\zeta$ gives

$$
e^{-2\beta}\Bigl[\zeta'' - \beta'\zeta' - \frac{\zeta'}{r}\Bigr] = \zeta\Bigl[e^{-2\beta}\Bigl(\frac{\beta'}{r} + \frac{1}{r^2}\Bigr) - \frac{1}{r^2}\Bigr].
$$

The left-hand side is $re^{-\beta}\,\frac{\dd}{\dd r}\bigl(e^{-\beta}\zeta'/r\bigr)$. On the right, put $e^{-2\beta} = 1 - 2\mu/r$ with $\mu = Gm/c^2$, so that $\beta'e^{-2\beta} = -\tfrac12(e^{-2\beta})' = \mu'/r - \mu/r^2$. The bracket becomes $\mu'/r^2 - 3\mu/r^3 = r(\mu/r^3)'$. Therefore

$$
\frac{\dd}{\dd r}\Bigl(\frac{e^{-\beta}\zeta'}{r}\Bigr) = \frac{G}{c^2}\,e^{\beta}\zeta\,\frac{\dd}{\dd r}\Bigl(\frac{m}{r^3}\Bigr).
$$ {#eq-buchdahl-ode}

*The density condition.* $m/(\tfrac43\pi r^3)$ is the mean density inside $r$. If $\rho$ does not increase outwards, the mean density is at least $\rho(r)$, and $(m/r^3)' = (3/r)(\tfrac43\pi\rho - m/r^3) \leq 0$. A static star has $\zeta > 0$ everywhere, so the right-hand side of [[#eq-buchdahl-ode]] is not positive. Hence $e^{-\beta}\zeta'/r$ does not increase outwards. (By [[#eq-alpha-prime]] it is continuous even where $\rho$ jumps.) Its value at $r$ is at least its value at the surface, where $\zeta = e^{-\beta} = Y_R$ and $\zeta' = r_s/(2R^2Y_R)$ from the exterior solution:

$$
\frac{e^{-\beta}\zeta'}{r} \geq \frac{r_s}{2R^3} \quad\Longrightarrow\quad \zeta' \geq \frac{r_s}{2R^3}\,\frac{r}{\sqrt{1 - 2Gm/(c^2r)}} .
$$

*Integration.* The mean density inside $r$ is at least that of the whole star, $m \geq Mr^3/R^3$, so the root is at most $\sqrt{1 - r_sr^2/R^3}$. Integrating from $0$ to $R$,

$$
\zeta(R) - \zeta(0) \geq \frac{r_s}{2R^3}\int_0^R\frac{r\,\dd r}{\sqrt{1 - r_sr^2/R^3}} = \frac12(1 - Y_R).
$$

With $\zeta(R) = Y_R$ this says

$$
\zeta(0) \leq \tfrac12(3Y_R - 1).
$$

A regular static interior needs $\zeta(0) = e^{\alpha(0)} > 0$, so $Y_R > \tfrac13$ and $r_s/R = 1 - Y_R^2 < \tfrac89$. The redshift from the surface is $1 + z = 1/Y_R < 3$.
:::

Equality in the last inequality holds for the uniform star, as [[#eq-uniform-alpha]] shows: no other star has so large a central clock rate for given $M$ and $R$, so none can come closer to the bound. But a uniform star is not realistic, because sound in it would travel infinitely fast. If the speed of sound may not exceed $c$, so that $\dd p/\dd\rho \leq c^2$, numerical integration gives the stricter limits $R > 2.82\,GM/c^2$ and $z < 0.85$ for stable stars. Many quasars have redshifts much larger than $2$. No static stellar surface could produce them.

::: example How close do real bodies come? {#ex-real-bodies}
Compute $r_s/R$ and the surface redshift $z$ for the Sun, for the white dwarf Sirius B ($1.018\,M_\odot$, $0.0081\,R_\odot$) and for PSR J0740+6620 ($2.08\,M_\odot$, $R \approx 12.4\,\mathrm{km}$).
::: solution
With $r_s = 2.953\,\mathrm{km}$ per solar mass and $1 + z = (1 - r_s/R)^{-1/2}$:

| body | $r_s$ (km) | $R$ (km) | $r_s/R$ | $z$ |
|---|---|---|---|---|
| Sun | $2.953$ | $695\,700$ | $4.2\times 10^{-6}$ | $2.1\times 10^{-6}$ |
| Sirius B | $3.006$ | $5635$ | $5.3\times 10^{-4}$ | $2.7\times 10^{-4}$ |
| PSR J0740+6620 | $6.143$ | $12.4$ | $0.495$ | $0.41$ |
| causal limit | | | $0.708$ | $0.85$ |
| Buchdahl limit | | | $0.889$ | $2$ |

For Sirius B the redshift corresponds to a Doppler velocity $cz = 80\,\mathrm{km/s}$, which is what the Hubble Space Telescope measured. The pulsar reaches more than half of Buchdahl's limit and $70\%$ of the causal one. There is little room left between the heaviest known neutron stars and collapse.
:::
:::

::: warning Density must not increase outwards, and pressure must be isotropic
The bound is sometimes quoted as "nothing can be smaller than $\tfrac98r_s$". It is a theorem about static fluid balls with $\dd\rho/\dd r \leq 0$ and equal pressures in all directions. A thin hollow shell held up by tangential stress violates both hypotheses, and can reach $r_s/R = \tfrac{24}{25}$ before the stress exceeds the energy density. A collapsing star is not static and passes through $\tfrac98r_s$ without noticing. The bound says that it cannot *stop* there.
:::

::: quiz
A uniform-density star with $r_s/R = 0.80$ slowly accretes matter of the same density. Its mass and radius grow together, $M \propto R^3$. What does [[#eq-central-pressure]] predict?
- [ ] It becomes a black hole when $R = r_s$, and not before.
- [x] Its central pressure diverges when $r_s/R = 8/9$, and then no static configuration exists.
- [ ] It can grow for ever, because an incompressible fluid supports any load.
- [ ] Its central pressure falls, because it becomes larger.
::: solution
With $M \propto R^3$, the compactness $r_s/R \propto R^2$ grows. From [[#eq-central-pressure]], $p_c = 1.62\,\rho c^2$ at $0.80$ and $p_c \to \infty$ at $8/9$, after the radius has grown by only $\sqrt{0.889/0.80} - 1 = 5.4\%$. Beyond that point there is no equilibrium and the star must collapse. An incompressible fluid can supply any finite pressure, but no finite pressure is enough.
:::
:::

## Neutron stars and the maximum mass {#neutron-stars}

For a given equation of state, start from a low central density and increase it. At first $M$ grows. But the pressure required grows faster than $\rho$, the pressure itself gravitates, and at some central density $M(\rho_c)$ reaches a maximum. Beyond it the solutions still exist but are unstable: a star with $\dd M/\dd\rho_c < 0$ that is squeezed a little has more mass than equilibrium at its new density allows, and it goes on collapsing. The maximum of the curve is the maximum mass.

::: remark Collapse comes before the pressure diverges
Whether a star resists a small compression depends on the **adiabatic index** $\Gamma_1 = \dd\ln p/\dd\ln n$ of its matter at fixed composition, with $n$ the number density of baryons. Squeeze a Newtonian star so that all its radii shrink by a factor $\lambda < 1$. The pressure grows as $\lambda^{-3\Gamma_1}$ and acts on areas that shrink as $\lambda^2$, while the weight of each shell grows as $\lambda^{-2}$. The pressure wins, and the star springs back, if $3\Gamma_1 - 2 > 2$, that is $\Gamma_1 > \tfrac43$. Relativity strengthens gravity and raises the threshold. Subrahmanyan Chandrasekhar showed in 1964 that for a nearly Newtonian star of uniform density it becomes

$$
\Gamma_1 > \frac43 + \frac{19}{42}\,\frac{r_s}{R} .
$$

Matter whose pressure comes from relativistic particles has $\Gamma_1$ close to $\tfrac43$, so for it even a tiny $r_s/R$ is fatal. The cores of massive stars, and white dwarfs near their maximum mass, are in this situation. When they begin to collapse $r_s/R$ is only a few thousandths, very far from Buchdahl's bound.
:::

::: example The calculation of Oppenheimer and Volkoff {#ex-ov}
Integrate the TOV equation for a cold ideal gas of free neutrons, and find its maximum mass.
::: solution
The degenerate gas is described by $x = p_F/(m_nc)$, the Fermi momentum in units of $m_nc$. Summing $\sqrt{(pc)^2 + (m_nc^2)^2}$ and the momentum flux over the Fermi sphere ([[statistical-mechanics/bose-fermi]]) gives, with $K = m_n^4c^5/(8\pi^2\hbar^3)$ and $s = \sqrt{1 + x^2}$,

$$
\rho c^2 = K\bigl[xs(2x^2 + 1) - \operatorname{arsinh}x\bigr], \qquad p = \tfrac13K\bigl[xs(2x^2 - 3) + 3\operatorname{arsinh}x\bigr].
$$

At zero temperature $\dd p/(\rho c^2 + p) = \dd\ln s$, so $h = \ln s$ obeys simply $h' = -\alpha'$. Integrating $h$ instead of $p$ avoids a stiff approach to the surface, which is at $h = 0$.

```python
from math import pi, sqrt, asinh, exp, log

G, c, hbar, m_n = 6.67430e-11, 2.99792458e8, 1.054571817e-34, 1.674927e-27
K = m_n**4 * c**5 / (8*pi**2 * hbar**3)            # J/m^3
Msun = 1.327124e20 / G

def matter(h):                                     # h = ln sqrt(1 + x^2), x = p_F/(m_n c)
    x = sqrt(max(exp(2*h) - 1, 0.0)); s = sqrt(1 + x*x)
    e = K * (x*s*(2*x*x + 1) - asinh(x))           # energy density rho c^2
    p = K * (x*s*(2*x*x - 3) + 3*asinh(x)) / 3     # pressure
    return e, p

def rhs(r, h, m):                                  # dh/dr = -d(alpha)/dr, dm/dr
    e, p = matter(h)
    da = G*(m + 4*pi*r**3*p/c**2) / (c**2 * r**2 * (1 - 2*G*m/(c**2*r)))
    return -da, 4*pi*r*r*e/c**2

def star(xc, dr=5.0):
    h = 0.5*log(1 + xc*xc); r = 1.0
    m = 4*pi/3 * r**3 * matter(h)[0]/c**2
    while h > 0:
        a1, b1 = rhs(r, h, m)
        a2, b2 = rhs(r + dr/2, h + dr/2*a1, m + dr/2*b1)
        a3, b3 = rhs(r + dr/2, h + dr/2*a2, m + dr/2*b2)
        a4, b4 = rhs(r + dr, h + dr*a3, m + dr*b3)
        h += dr*(a1 + 2*a2 + 2*a3 + a4)/6; m += dr*(b1 + 2*b2 + 2*b3 + b4)/6; r += dr
    return r, m

for xc in (0.3, 0.5, 0.7, 0.8, 0.9, 1.0, 1.2, 1.6):
    R, M = star(xc)
    e, p = matter(0.5*log(1 + xc*xc))
    print(f"{xc:4.1f} {e/c**2:9.2e} {p/e:6.3f} {R/1000:6.2f} {M/Msun:6.3f} {2*G*M/(c*c*R):6.3f}")
```

The output, with headings added:

| $x_c$ | $\rho_c$ ($\mathrm{kg/m^3}$) | $p_c/\rho_cc^2$ | $R$ (km) | $M/M_\odot$ | $r_s/R$ |
|---|---|---|---|---|---|
| $0.3$ | $1.69\times 10^{17}$ | $0.017$ | $18.78$ | $0.369$ | $0.058$ |
| $0.5$ | $8.18\times 10^{17}$ | $0.043$ | $13.51$ | $0.594$ | $0.130$ |
| $0.7$ | $2.38\times 10^{18}$ | $0.074$ | $10.53$ | $0.695$ | $0.195$ |
| $0.8$ | $3.67\times 10^{18}$ | $0.091$ | $9.48$ | $0.709$ | $0.221$ |
| $0.9$ | $5.41\times 10^{18}$ | $0.107$ | $8.62$ | $0.707$ | $0.242$ |
| $1.0$ | $7.70\times 10^{18}$ | $0.122$ | $7.92$ | $0.695$ | $0.259$ |
| $1.2$ | $1.43\times 10^{19}$ | $0.150$ | $6.86$ | $0.653$ | $0.281$ |
| $1.6$ | $3.94\times 10^{19}$ | $0.196$ | $5.63$ | $0.555$ | $0.291$ |

A finer scan puts the maximum at $x_c = 0.83$: $M_{\max} = 0.710\,M_\odot$ with $R = 9.2\,\mathrm{km}$, the $0.7\,M_\odot$ that Oppenheimer and Volkoff found in 1939. The maximum is reached at a compactness of only $0.23$, far below Buchdahl's bound: a soft fluid gives up long before the geometry does.
:::
:::

Neutron stars of $1.4\,M_\odot$ are common, and one of $2.08\,M_\odot$ is known, so real neutron matter is much stiffer than a free gas. At several times nuclear density the repulsion between nucleons dominates, and the equation of state is not known well. An upper limit exists all the same. Trust the known equation of state up to some density $\rho_0$, and above it use the stiffest that causality allows, $\dd p/\dd\rho = c^2$. In 1974 Clifford Rhoades and Remo Ruffini obtained $3.2\,M_\odot$ in this way. Even without the known part, for $p = (\rho - \rho_0)c^2$, the TOV equation gives

$$
M_{\max} = 2.88\,M_\odot\left(\frac{5.4\times 10^{17}\,\mathrm{kg/m^3}}{\rho_0}\right)^{1/2},
$$ {#eq-causal-mass}

where the reference is twice the density of nuclear matter; the scaling is [[#exr-scaling]]. A compact object heavier than about $3\,M_\odot$ is not a neutron star, unless general relativity or causality fails. This is the argument by which the compact stars in many X-ray binaries are identified as black holes.

## Charge and the cosmological constant {#charge}

The first line of [[#eq-einstein-static]] yields two more solutions almost for free.

::: proposition Sources with $T^0{}_0 = T^r{}_r$ {#prop-equal}
If a static spherical source has $T^0{}_0 = T^r{}_r = -u(r)$, the metric is

$$
\dd s^2 = -f\,c^2\dd t^2 + \frac{\dd r^2}{f} + r^2\dd\Omega^2, \qquad f = 1 - \frac{2Gm(r)}{c^2r}, \qquad \deriv{m}{r} = \frac{4\pi r^2u}{c^2} .
$$
:::

::: proof
$G^r{}_r - G^0{}_0 = R^r{}_r - R^0{}_0 = 2e^{-2\beta}(\alpha' + \beta')/r$ vanishes, so $\alpha = -\beta$ after rescaling $t$, as in [[#thm-schwarzschild]]. The $00$ equation is [[#eq-mass-function]] with $u/c^2$ in place of $\rho$.
:::

**A charged body.** Outside a body with charge $Q$ there is a radial electric field. Let $E$ be its value measured by a static observer. By [[general-relativity/einstein-equation#eq-em]] a field along $r$ has $T^0{}_0 = -\tfrac12\varepsilon_0E^2$, tension along the field lines, $T^r{}_r = -\tfrac12\varepsilon_0E^2$, and pressure across them, $T^\theta{}_\theta = +\tfrac12\varepsilon_0E^2$. So the proposition applies. The source-free Maxwell equation $\nabla_\nu F^{\mu\nu} = 0$ is

$$
\frac{1}{\sqrt{-g}}\,\partial_r\bigl(\sqrt{-g}\,F^{0r}\bigr) = 0, \qquad \sqrt{-g} = e^{\alpha + \beta}r^2\sin\theta = r^2\sin\theta .
$$

The static observer measures $E/c = e^{\alpha + \beta}F^{0r} = F^{0r}$, so $r^2E$ is constant and $E = Q/(4\pi\varepsilon_0r^2)$ exactly: the areal radius is made for Gauss's law. Then

$$
\deriv{m}{r} = \frac{4\pi r^2}{c^2}\,\frac{\varepsilon_0}{2}\,\frac{Q^2}{16\pi^2\varepsilon_0^2r^4} = \frac{Q^2}{8\pi\varepsilon_0c^2r^2} \quad\Longrightarrow\quad m(r) = M - \frac{Q^2}{8\pi\varepsilon_0c^2r} .
$$

The mass inside $r$ is the total mass $M$ minus the energy of the field that lies outside $r$. This is the **Reissner–Nordström metric**,

$$
f = 1 - \frac{r_s}{r} + \frac{r_Q^2}{r^2}, \qquad r_Q^2 = \frac{GQ^2}{4\pi\varepsilon_0c^4} .
$$ {#eq-reissner}

The remaining equation is a check: $G^\theta{}_\theta = \tfrac12f'' + f'/r = r_Q^2/r^4$, and $\frac{8\pi G}{c^4}\cdot\frac{\varepsilon_0E^2}{2}$ is the same. The function $f$ vanishes at

$$
r_\pm = \tfrac12\Bigl(r_s \pm \sqrt{r_s^2 - 4r_Q^2}\Bigr).
$$ {#eq-rn-horizons}

For $2r_Q < r_s$ there are two horizons, for $2r_Q = r_s$ one (the **extremal** case), and for larger charge none: such an object would show its singularity to the world.

::: widget plot
f: 1 - 2/x + q^2/x^2; 1 - 2/x
x: 0.25, 6
y: -1.2, 1.6
sliders: q=0.8:0:1.3:0.02
labels: charged; uncharged
caption: The function $f$ of [[#eq-reissner]] against $r$ in units of $GM/c^2$, with $q = r_Q/(GM/c^2)$. At $q = 0.8$ it has zeros at $r_+ = 1.6$ and $r_- = 0.4$, and between them $r$ is a time coordinate. Raise $q$: the horizons meet at $r = 1$ when $q = 1$, and beyond that there are none. Near the centre the charge term always wins and $f$ is positive, so the singularity of a charged hole is one that a falling body could avoid.
:::

::: remark Repulsion at the centre
A static observer at $r$ needs the proper acceleration $\tfrac12c^2f'/\sqrt f$ to stay in place, as you can check from $\Gamma^r{}_{00}$. For the charged solution $f' = r_s/r^2 - 2r_Q^2/r^3$ changes sign at $r = 2r_Q^2/r_s$, which lies between the two horizons. Inside $r_-$ the acceleration is directed inwards: gravity repels. In terms of the mass function, near the centre the energy of the field outside $r$ exceeds $Mc^2$ and $m(r)$ is negative. This is what turns a freely falling neutral particle round before it reaches $r = 0$.
:::

::: example Can a star be charged? {#ex-charge}
Find the charge that would make a body of one solar mass extremal, and compare it with the charge at which the electric repulsion on a proton at the surface balances its weight.
::: solution
Extremality is $r_Q = GM/c^2$, so

$$
Q_{\mathrm{ext}} = \sqrt{4\pi\varepsilon_0G}\,M = 8.62\times 10^{-11}\,\mathrm{C/kg}\times 1.988\times 10^{30}\,\mathrm{kg} = 1.71\times 10^{20}\,\mathrm C .
$$

A proton outside a body of charge $Q > 0$ is expelled if $Qe/(4\pi\varepsilon_0) > GMm_p$. The balance is at

$$
Q = \frac{4\pi\varepsilon_0GMm_p}{e} = \frac{1.327\times 10^{20}\times 1.673\times 10^{-27}}{8.988\times 10^{9}\times 1.602\times 10^{-19}}\,\mathrm C = 154\,\mathrm C .
$$

A body with more positive charge than this repels protons and attracts electrons until it is neutral again; for negative charge the limit is $1836$ times smaller. The ratio $154/(1.71\times 10^{20}) = 9\times 10^{-19}$ does not depend on $M$. Astrophysical black holes are neutral for all gravitational purposes, and the Reissner–Nordström metric is of interest for its causal structure, which resembles that of the rotating holes in [[general-relativity/rotating-black-holes]].
:::
:::

**A cosmological constant.** The vacuum energy of [[general-relativity/einstein-equation#eq-lambda]] has $T^\mu{}_\nu = -\rho_\Lambda c^2\delta^\mu_\nu$, so again $T^0{}_0 = T^r{}_r$. With $u = \rho_\Lambda c^2 = \Lambda c^4/(8\pi G)$ the mass function is $m = M + \tfrac43\pi\rho_\Lambda r^3$, and

$$
f = 1 - \frac{r_s}{r} - \frac{\Lambda r^2}{3} .
$$ {#eq-kottler}

This is the **Kottler** or **Schwarzschild–de Sitter** metric. For a small mass it has a black-hole horizon near $r_s$ and a cosmological horizon near $\sqrt{3/\Lambda} = 1.7\times 10^{26}\,\mathrm m$, $17.5$ billion light years for the measured $\Lambda$, beyond which nothing can remain at rest. With $M = 0$ it is de Sitter space in static coordinates, to which [[general-relativity/cosmological-spacetimes]] returns.

::: history The interior and the exterior
Karl Schwarzschild sent two papers to Einstein from the Russian front within three months of the final field equations. The first contained the exterior solution. The second solved the interior of a sphere of incompressible fluid and noted that the central pressure becomes infinite when the radius is $\tfrac98$ of what we now call the Schwarzschild radius. Hans Reissner found the field of a point charge in 1916 and Gunnar Nordström rederived it in 1918, the year in which Friedrich Kottler added the cosmological constant.

The equation of stellar equilibrium waited until neutron stars were taken seriously. Richard Tolman studied exact interior solutions, and J. Robert Oppenheimer and George Volkoff integrated the equation for a gas of free neutrons; their papers appeared together in the *Physical Review* in 1939. Hans Buchdahl published the general bound in 1959. The first neutron star was recognised eight years later, when Jocelyn Bell Burnell noticed the signal of a pulsar.
:::

## Where this leads {#leads}

A star heavier than the maximum mass collapses, and by Birkhoff's theorem its exterior stays Schwarzschild all the way in. What an observer falling with it meets at $r_s$, and what the two horizons of the charged solution mean, needs coordinates that do not fail there: that is [[general-relativity/horizons]]. A collapsing star also spins, and [[general-relativity/rotating-black-holes]] gives the metric that replaces Schwarzschild's; no counterpart of Birkhoff's theorem holds for it. The observational side, with pulsar masses and radii, is in [[gravitation/stars]] and [[gravitation/black-holes]].

::: summary
- The Einstein tensor of $\dd s^2 = -e^{2\alpha}c^2\dd t^2 + e^{2\beta}\dd r^2 + r^2\dd\Omega^2$ is short, and its $00$ component involves $\beta$ alone, as a total derivative.
- In vacuum the solution is Schwarzschild's. By Birkhoff's theorem ($R_{0r} = 2\dot\beta/r$) this is true even if the source moves, as long as it is spherical. An empty spherical cavity is flat.
- Inside a star $e^{-2\beta} = 1 - 2Gm(r)/(c^2r)$ with $m' = 4\pi r^2\rho$. The mass $M = m(R)$ is less than the sum of the energies of the parts by the binding energy, over $10\%$ for a neutron star.
- The TOV equation has three relativistic corrections, all of which make gravity stronger. Pressure is one of its sources.
- The central pressure of a uniform star diverges at $R = \tfrac98r_s$. Buchdahl: every static fluid star with density not increasing outwards has $M < 4Rc^2/9G$ and surface redshift below $2$.
- For any equation of state $M(\rho_c)$ has a maximum: $0.71\,M_\odot$ for free neutrons, not more than about $3\,M_\odot$ for any causal matter.
- A charge gives $f = 1 - r_s/r + r_Q^2/r^2$, with two horizons that merge when $Q = \sqrt{4\pi\varepsilon_0G}\,M$. A real object carries at most some $10^{-18}$ of that. A cosmological constant gives $f = 1 - r_s/r - \Lambda r^2/3$.
:::

## Exercises {#exercises}

::: exercise The smallest neutron star {level=1 check="4.65"}
What is the smallest radius, in kilometres, that Buchdahl's theorem allows for a static star of $1.40\,M_\odot$?
::: solution
$R > \tfrac98r_s$ with $r_s = 1.40\times 2.9532\,\mathrm{km} = 4.1345\,\mathrm{km}$, so $R > 4.65\,\mathrm{km}$. Measured radii are about $12\,\mathrm{km}$, more than twice as large.
:::
:::

::: exercise Redshift of a star at its own light ring {level=1 check="sqrt(3) - 1"}
A static star has radius $R = 3GM/c^2$. What is the redshift $z$ of light from its surface received far away?
::: solution
$r_s/R = \tfrac23$, so $1 + z = (1 - \tfrac23)^{-1/2} = \sqrt3$ and $z = \sqrt3 - 1 = 0.732$. This is below Buchdahl's limit of $2$ and also below the limit $0.85$ for causal matter, so such a star is not excluded by the bounds of this chapter.
:::
:::

::: exercise An extremal black hole {level=1 check="1.71e21"}
Find the charge, in coulombs, of an extremal Reissner–Nordström black hole of ten solar masses ($M_\odot = 1.988\times 10^{30}\,\mathrm{kg}$).
::: solution
$$
Q = \sqrt{4\pi\varepsilon_0G}\,M = \sqrt{4\pi\times 8.8542\times 10^{-12}\times 6.6743\times 10^{-11}}\times 1.988\times 10^{31}\,\mathrm C = 1.71\times 10^{21}\,\mathrm C .
$$

At its horizon $r_+ = GM/c^2 = 14.8\,\mathrm{km}$ the field would be $Q/(4\pi\varepsilon_0r_+^2) = 7\times 10^{22}\,\mathrm{V/m}$. That is far above the $1.3\times 10^{18}\,\mathrm{V/m}$ at which the vacuum produces electron–positron pairs copiously, so the hole would discharge itself.
:::
:::

::: exercise A uniform star with a causal centre {level=2 check="3/4"}
The dominant energy condition requires $p \leq \rho c^2$. What is the largest compactness $r_s/R$ of a uniform-density star that satisfies it everywhere?
::: solution
The pressure is largest at the centre. Setting $p_c = \rho c^2$ in [[#eq-central-pressure]] gives $1 - Y_R = 3Y_R - 1$, so $Y_R = \tfrac12$ and

$$
\frac{r_s}{R} = 1 - Y_R^2 = \frac34 .
$$

The bound on the mass becomes $M \leq 3Rc^2/8G$, and the redshift is $z \leq 1/Y_R - 1 = 1$.
:::
:::

::: exercise The shape of space inside a uniform star {level=2}
Show that the spatial geometry $t = \text{const}$ inside a star of uniform density is part of a three-sphere, and find the radius of that sphere. For $M = 1.40\,M_\odot$, $R = 12.0\,\mathrm{km}$, how far is the surface from the centre, measured with a ruler?
::: solution
With $2Gm/(c^2r) = r^2/\mathcal R^2$ and $\mathcal R^2 = R^3/r_s = 3c^2/(8\pi G\rho)$, the spatial metric is

$$
\frac{\dd r^2}{1 - r^2/\mathcal R^2} + r^2\dd\Omega^2 = \mathcal R^2\bigl(\dd\chi^2 + \sin^2\chi\,\dd\Omega^2\bigr), \qquad r = \mathcal R\sin\chi,
$$

the metric of a three-sphere of radius $\mathcal R$, with $\chi$ the angle from the pole. The star is the cap $\chi \leq \chi_R$, $\sin\chi_R = R/\mathcal R = \sqrt{r_s/R}$. At Buchdahl's limit $\chi_R = 70.5^\circ$, so the star never fills half of the sphere.

For the numbers given, $\mathcal R = 12.0\,\mathrm{km}/\sqrt{0.3445} = 20.4\,\mathrm{km}$ and $\chi_R = 0.627$. The distance from centre to surface is $\mathcal R\chi_R = 12.8\,\mathrm{km}$, while the circumference is that of a flat circle of radius $12.0\,\mathrm{km}$.
:::
:::

::: exercise A star without a scale {level=2 check="3/7"}
For $p = w\rho c^2$ with constant $w > 0$, look for a solution of the TOV equation with $\rho = a/r^2$, and find $2Gm/(c^2r)$ as a function of $w$. Give its value for $w = \tfrac13$, the limit of ultra-relativistic particles.
::: hint
Both $m/r$ and $4\pi r^2p/c^2$ are constants.
:::
::: solution
$m = 4\pi ar$ and $4\pi r^3p/c^2 = 4\pi wa\,r$. Put $\sigma = 2Gm/(c^2r) = 8\pi Ga/c^2$. The left-hand side of [[#eq-tov]] is $-2wac^2/r^3$, and the right-hand side is

$$
-\frac{G(1 + w)(a/r^2)\,4\pi a(1 + w)r}{r^2(1 - \sigma)} = -\frac{ac^2}{r^3}\,\frac{(1 + w)^2\sigma}{2(1 - \sigma)} .
$$

Hence $4w(1 - \sigma) = (1 + w)^2\sigma$ and

$$
\sigma = \frac{4w}{4w + (1 + w)^2} = \frac{4w}{1 + 6w + w^2} .
$$

For $w = \tfrac13$, $\sigma = \frac{4/3}{28/9} = \frac37$. The density diverges at the centre, but this is the limit approached in the cores of neutron-star models when the central density goes to infinity. It is why their mass and radius tend to fixed values instead of growing.
:::
:::

::: exercise The largest black hole in a universe with Λ {level=2 check="2.16e22"}
For which masses does the function [[#eq-kottler]] have horizons, if $\Lambda > 0$? Evaluate the largest mass, in units of $M_\odot$, for $\Lambda = 1.09\times 10^{-52}\,\mathrm{m^{-2}}$.
::: solution
$f = 0$ means $r - \Lambda r^3/3 = r_s$. For $r > 0$ the left-hand side rises from $0$ to a maximum at $r = \Lambda^{-1/2}$, where its value is $\tfrac23\Lambda^{-1/2}$, and then falls. So there are two horizons if $r_s < \tfrac23\Lambda^{-1/2}$, and none if $r_s$ is larger. The limiting mass is

$$
M = \frac{c^2}{3G\sqrt\Lambda} = \frac{(2.998\times 10^{8})^2}{3\times 1.327\times 10^{20}\times 1.044\times 10^{-26}}\,M_\odot = 2.16\times 10^{22}\,M_\odot .
$$

The two horizons then coincide at $r = \Lambda^{-1/2}$, ten billion light years. The heaviest known black holes, some $10^{10}$ to $10^{11}M_\odot$, are in no danger.
:::
:::

::: exercise Scaling and the maximum mass {level=2 check="4.07" #exr-scaling}
Suppose the equation of state has the form $p = \rho_0c^2F(\rho/\rho_0)$ with a fixed function $F$ and one density scale $\rho_0$. Show that $M_{\max} \propto \rho_0^{-1/2}$ and that the compactness at the maximum does not depend on $\rho_0$. Then use [[#eq-causal-mass]] to find $M_{\max}$, in solar masses, if the stiff matter starts at nuclear density, $\rho_0 = 2.7\times 10^{17}\,\mathrm{kg/m^3}$.
::: solution
Define dimensionless variables by $\rho = \rho_0\tilde\rho$, $p = \rho_0c^2\tilde p$, $r = \ell\tilde r$ and $m = \rho_0\ell^3\tilde m$ with $\ell = c/\sqrt{G\rho_0}$. Then $Gm/(c^2r) = (G\rho_0\ell^2/c^2)\,\tilde m/\tilde r = \tilde m/\tilde r$, and [[#eq-tov]] and [[#eq-mass-function]] become

$$
\deriv{\tilde p}{\tilde r} = -\frac{(\tilde\rho + \tilde p)(\tilde m + 4\pi\tilde r^3\tilde p)}{\tilde r^2(1 - 2\tilde m/\tilde r)}, \qquad \deriv{\tilde m}{\tilde r} = 4\pi\tilde r^2\tilde\rho, \qquad \tilde p = F(\tilde\rho),
$$

with no constants left. The maximum of $\tilde M$ over all central densities is a pure number, attained at a certain $\tilde M/\tilde R = GM/(c^2R)$. In ordinary units

$$
M_{\max} = \rho_0\ell^3\tilde M_{\max} = \frac{c^3}{G^{3/2}\rho_0^{1/2}}\,\tilde M_{\max} \propto \rho_0^{-1/2}.
$$

Halving $\rho_0$ from $5.4$ to $2.7\times 10^{17}\,\mathrm{kg/m^3}$ multiplies the mass by $\sqrt2$: $2.88\times 1.414 = 4.07$ solar masses. The more of the equation of state is known, the lower the ceiling.
:::
:::

::: exercise Birkhoff's theorem with a cosmological constant {level=3}
Prove that every spherically symmetric solution of $R_{\mu\nu} = \Lambda g_{\mu\nu}$ in which the gradient of $r$ is neither zero nor null is the Kottler metric [[#eq-kottler]]. Show also that, unlike for $\Lambda = 0$, there is a solution in which $r$ is constant.
::: hint
Follow the proof of [[#thm-birkhoff]]. For the last part you may use that $R_{\theta\theta} = 1$ when $r$ is constant.
:::
::: solution
The choice of coordinates did not use the field equations, so again $\dd s^2 = -e^{2\alpha}c^2\dd t^2 + e^{2\beta}\dd r^2 + r^2\dd\Omega^2$ with $\alpha, \beta$ functions of $t$ and $r$, or the same with two signs reversed. Since $g_{0r} = 0$, the $0r$ equation is still $2\dot\beta/r = 0$, and $\beta = \beta(r)$. All other terms with time derivatives contain $\dot\beta$ and vanish.

The mixed components satisfy $R^0{}_0 = R^r{}_r = \Lambda$, so their difference vanishes and $\alpha' + \beta' = 0$. A new $t$ gives $\alpha = -\beta$. The angular equation is $R_{\theta\theta} = \Lambda r^2$:

$$
1 - \bigl(re^{-2\beta}\bigr)' = \Lambda r^2 \quad\Longrightarrow\quad re^{-2\beta} = r - r_s - \frac{\Lambda r^3}{3},
$$

which is [[#eq-kottler]]. It remains to check $R^0{}_0 = \Lambda$. With $f = e^{2\alpha} = e^{-2\beta}$, [[#eq-ricci-static]] gives $R^0{}_0 = -\tfrac12f'' - f'/r$. The term $-r_s/r$ contributes nothing, as before, and $-\Lambda r^2/3$ contributes $\tfrac13\Lambda + \tfrac23\Lambda = \Lambda$.

If $r$ is constant, the angular equation reads $1 = \Lambda r^2$. For $\Lambda \leq 0$ this is impossible. For $\Lambda > 0$ it is solved by $r = \Lambda^{-1/2}$, the radius at which the two horizons of [[#eq-kottler]] merge for the largest possible mass. The other two dimensions then have constant curvature $\Lambda$. This is the Nariai solution: a product of a sphere of fixed size and a two-dimensional de Sitter space.
:::
:::

::: exercise Where is the mass? {level=3 #exr-tolman}
Prove **Tolman's formula** for a static star,

$$
M = \int_0^R4\pi r^2\Bigl(\rho + \frac{3p}{c^2}\Bigr)e^{\alpha + \beta}\,\dd r,
$$

and explain how it can agree with $M = \int4\pi r^2\rho\,\dd r$.
::: hint
Show that $R^0{}_0 = -\dfrac{1}{r^2e^{\alpha + \beta}}\dfrac{\dd}{\dd r}\bigl(r^2e^{\alpha - \beta}\alpha'\bigr)$ and use the trace-reversed field equation.
:::
::: solution
Differentiate:

$$
\frac{\dd}{\dd r}\bigl(r^2e^{\alpha-\beta}\alpha'\bigr) = r^2e^{\alpha-\beta}\Bigl[\alpha'' + \alpha'^2 - \alpha'\beta' + \frac{2\alpha'}{r}\Bigr].
$$

Divided by $-r^2e^{\alpha+\beta}$ this is $R^0{}_0$ of [[#eq-ricci-static]]. The trace-reversed equation gives

$$
R^0{}_0 = \frac{8\pi G}{c^4}\Bigl(T^0{}_0 - \tfrac12T\Bigr) = \frac{8\pi G}{c^4}\Bigl(-\rho c^2 - \tfrac12(3p - \rho c^2)\Bigr) = -\frac{4\pi G}{c^2}\Bigl(\rho + \frac{3p}{c^2}\Bigr).
$$

Equating the two and integrating from $0$ to $R$,

$$
\frac{4\pi G}{c^2}\int_0^R\Bigl(\rho + \frac{3p}{c^2}\Bigr)r^2e^{\alpha+\beta}\,\dd r = \bigl[r^2e^{\alpha-\beta}\alpha'\bigr]_{r=R} .
$$

The lower limit gives nothing, since the interior is regular. At the surface the exterior solution has $e^{2\alpha} = e^{-2\beta} = f$ and $\alpha' = f'/2f = r_s/(2R^2f)$, so the bracket is $R^2f\cdot r_s/(2R^2f) = r_s/2 = GM/c^2$. This proves the formula.

In Tolman's formula every piece of the star is weighted with its proper volume, $4\pi r^2e^{\beta}\dd r$, and with the redshift factor $e^{\alpha}$ that reduces its energy as seen from far away. The pressure is counted as a source, as in [[general-relativity/einstein-equation#eq-active-mass]]. The gain from the larger volume and from the pressure makes up exactly for the loss by redshift. For the uniform star of [[#ex-binding]], the redshifted energy is $0.87\,Mc^2$ and the pressure supplies the other $0.13\,Mc^2$. For that star the two integrands even agree at every $r$, since [[#eq-uniform]] and [[#eq-uniform-alpha]] give $(\rho + 3p/c^2)e^{\alpha} = \rho Y$ while $e^{\beta} = 1/Y$. In any other star they are different functions of $r$ and only the totals agree, so neither formula tells us where the mass is: gravitational energy cannot be localised.
:::
:::
