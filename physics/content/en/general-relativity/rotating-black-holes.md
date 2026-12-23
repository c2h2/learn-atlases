The galaxy M87 shoots a jet of plasma five thousand light-years long out of its nucleus. The jet carries about $10^{37}\,\mathrm{W}$, and it starts beside a black hole of $6.5\times 10^{9}\,M_\odot$. Matter falling in can supply some of that power on its way down. But there may be a larger reservoir: the black hole itself. How much of a black hole's mass can be got out again?

For a Schwarzschild black hole the answer of classical physics is nothing. For a rotating one it is up to $29\%$, and it is limited by a quantity that can never decrease, the area of the horizon. That sounds like the second law of thermodynamics, and by the end of this chapter it will *be* the second law of thermodynamics.

The road goes from the Kerr metric, which [[gravitation/black-holes]] described without writing it down, through the dragging of space and the orbits around a spinning hole, to the extraction of energy, the area theorem, and the temperature that Hawking found. Notation: $r_s = 2GM/c^2$, $a = J/(Mc)$, which is a length, and $\chi = ac^2/(GM) = cJ/(GM^2)$, a pure number.

## The Kerr metric {#metric}

::: definition Kerr metric {#def-kerr}
In **Boyer–Lindquist coordinates** $(t, r, \theta, \phi)$ the vacuum outside a stationary rotating black hole of mass $M$ and angular momentum $J$ has the metric

$$
\begin{aligned}
\dd s^2 = {}& -\Bigl(1 - \frac{r_sr}{\Sigma}\Bigr)c^2\dd t^2 - \frac{2r_sra\sin^2\theta}{\Sigma}\,c\,\dd t\,\dd\phi + \frac{\Sigma}{\Delta}\,\dd r^2 + \Sigma\,\dd\theta^2 \\
& + \Bigl(r^2 + a^2 + \frac{r_sra^2\sin^2\theta}{\Sigma}\Bigr)\sin^2\theta\,\dd\phi^2,
\end{aligned}
$$ {#eq-kerr}

$$
\Sigma = r^2 + a^2\cos^2\theta, \qquad \Delta = r^2 - r_sr + a^2.
$$
:::

We do not derive it. Finding it took nearly fifty years, and even with hindsight the derivation fills many pages (Chandrasekhar, *The Mathematical Theory of Black Holes*, 1983). Checking it is another matter: a computer algebra system confirms $R_{\mu\nu} = 0$ in seconds. Unlike the exterior of a sphere, the exterior of a rotating *star* is in general not Kerr. But by the uniqueness theorem quoted in [[gravitation/black-holes#thm-no-hair]], every stationary black hole in vacuum is.

Almost every calculation is easier in another form of the same metric. Since $r^2 + a^2 = \Sigma + a^2\sin^2\theta$, expanding the squares shows that

$$
\dd s^2 = -\frac{\Delta}{\Sigma}\bigl(c\,\dd t - a\sin^2\theta\,\dd\phi\bigr)^2 + \frac{\sin^2\theta}{\Sigma}\bigl((r^2 + a^2)\dd\phi - ac\,\dd t\bigr)^2 + \frac{\Sigma}{\Delta}\,\dd r^2 + \Sigma\,\dd\theta^2.
$$ {#eq-kerr-squares}

The metric does not depend on $t$ or $\phi$, so $\partial_t$ and $\partial_\phi$ are Killing vectors. Three limits tell us what the parameters mean.

- For $a = 0$ it is the Schwarzschild metric.
- For $M = 0$ it is flat space, in coordinates where the surfaces of constant $r$ are ellipsoids ([[#exr-flat]]). So even $r = 0$ is not a point.
- Far away, to first order in $1/r$, it is the Schwarzschild metric plus a cross term:

$$
2g_{0\phi}\,c\,\dd t\,\dd\phi \to -\frac{2r_sa\sin^2\theta}{r}\,c\,\dd t\,\dd\phi, \qquad g_{0\phi} \to -\frac{2GMa\sin^2\theta}{c^2r}.
$$ {#eq-kerr-far}

::: proposition What a means {#prop-spin}
The angular momentum of the source of the metric [[#eq-kerr]] is $J = Mac$, along the axis $\theta = 0$.
:::

::: proof
Compare with a slowly rotating body in weak-field theory, where the mass current $\rho\mathbf v$ is the source of $h_{0i}$ as an electric current is the source of the vector potential. [[general-relativity/gravitational-radiation]] derives

$$
h_{0i}(\mathbf x) = -\frac{4G}{c^3}\int\frac{\rho v_i(\mathbf x')}{\abs{\mathbf x - \mathbf x'}}\,\dd^3x'.
$$

Expand $1/\abs{\mathbf x - \mathbf x'} \approx 1/r + \mathbf x\cdot\mathbf x'/r^3$. For a steady current the first term integrates to zero, and, just as for a magnetic dipole, $\int\rho\,x'_jv_i\,\dd^3x' = \tfrac12\eps_{jik}J_k$. Therefore

$$
h_{0i} = -\frac{2G}{c^3r^3}\,(\mathbf J\times\mathbf x)_i, \qquad h_{0i}\,\dd x^i = -\frac{2GJ\sin^2\theta}{c^3r}\,\dd\phi,
$$

since $(\mathbf J\times\mathbf x)\cdot\dd\mathbf x = Jr^2\sin^2\theta\,\dd\phi$. This is [[#eq-kerr-far]] if $J = Mac$. Any other source with the same far field has, by definition, the same angular momentum.
:::

The curvature diverges only where $\Sigma = 0$. The Kretschmann scalar is

$$
R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = \frac{12r_s^2\,(r^2 - a^2\cos^2\theta)(\Sigma^2 - 16a^2r^2\cos^2\theta)}{\Sigma^6},
$$

and $\Sigma = 0$ requires $r = 0$ *and* $\theta = \pi/2$. In the geometry of the $M = 0$ limit this is a circle of radius $a$: the singularity is a **ring**.

::: proposition The horizons of a Kerr black hole {#prop-kerr-horizons}
If $a \le GM/c^2$, then $\Delta = (r - r_+)(r - r_-)$ with

$$
r_\pm = \frac{GM}{c^2} \pm \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2}, \qquad r_+ + r_- = r_s, \quad r_+r_- = a^2.
$$ {#eq-kerr-horizons}

The metric is regular at $r = r_+$, which is a null hypersurface and the event horizon. For $a > GM/c^2$ there is no horizon.
:::

::: proof
The singular term is $\Sigma\,\dd r^2/\Delta$. Introduce coordinates that move with ingoing light,

$$
\dd v = c\,\dd t + \frac{r^2 + a^2}{\Delta}\,\dd r, \qquad \dd\psi = \dd\phi + \frac a\Delta\,\dd r.
$$

In terms of these, with $w = \dd v - a\sin^2\theta\,\dd\psi$, the two brackets in [[#eq-kerr-squares]] are

$$
c\,\dd t - a\sin^2\theta\,\dd\phi = w - \frac{\Sigma}{\Delta}\,\dd r, \qquad (r^2 + a^2)\dd\phi - ac\,\dd t = (r^2 + a^2)\dd\psi - a\,\dd v.
$$

In the first square the term in $\dd r^2$ is $-\Sigma\,\dd r^2/\Delta$, which cancels the singular term. What remains is

$$
\dd s^2 = -\frac\Delta\Sigma\,w^2 + 2w\,\dd r + \Sigma\,\dd\theta^2 + \frac{\sin^2\theta}{\Sigma}\bigl((r^2 + a^2)\dd\psi - a\,\dd v\bigr)^2,
$$ {#eq-kerr-ingoing}

regular wherever $\Sigma \neq 0$. Since $g^{rr} = \Delta/\Sigma$ in both coordinate systems, the normal of a surface $r = \text{const}$ is null exactly where $\Delta = 0$.

*Nothing gets out.* The vector $-\partial_r$ is null and future-directed (it is ingoing light), and its product with a displacement is $-w$. So a future-directed causal displacement has $w \ge 0$, with $w = 0$ only along that light ray. For $r_- < r < r_+$ we have $\Delta < 0$, and $\dd s^2 \le 0$ gives $2w\,\dd r \le \Delta w^2/\Sigma < 0$ when $w > 0$. So $\dd r < 0$ for every future-directed causal curve there. At $r = r_+$, where $\Delta = 0$, the same inequality gives $\dd r \le 0$. No such curve crosses $r_+$ outwards.

*Everything outside can get out.* For $r > r_+$ the curves with constant $\theta$, $\dd\phi/\dd t = ac/(r^2 + a^2)$ and $\dd r/\dd t = c\Delta/(r^2 + a^2) > 0$ are null by [[#eq-kerr-squares]] and run out to infinity. If $a > GM/c^2$, then $\Delta > 0$ for every $r$, and such a curve starts at every event off the ring: there is no horizon.
:::

So $\chi \le 1$ for a black hole. At $\chi = 1$, the **extremal** case, the two horizons merge at $r = GM/c^2$. The second root $r_-$ is an *inner* horizon. The exact solution can be continued through it to a region with closed timelike curves around the ring, but perturbations grow without bound at $r_-$ and nobody expects that part to describe a real black hole.

::: example Who spins too fast? {#ex-spins}
The Sun has $J = 1.92\times 10^{41}\,\mathrm{kg\,m^2/s}$ and the Earth $J = 5.86\times 10^{33}\,\mathrm{kg\,m^2/s}$, with $M_\oplus = 5.972\times 10^{24}\,\mathrm{kg}$. Find $a$ and $\chi$ for each.
::: solution
For the Sun $a = J/(Mc) = 1.92\times 10^{41}/(1.988\times 10^{30}\times 2.998\times 10^{8}) = 322\,\mathrm{m}$, while $GM_\odot/c^2 = 1477\,\mathrm{m}$. So $\chi = 0.218$. For the Earth $a = 3.27\,\mathrm{m}$, against $GM_\oplus/c^2 = 4.43\,\mathrm{mm}$: $\chi = 738$.

There is nothing wrong with $\chi = 738$ for a planet. It means that the Earth could not become a black hole without first losing almost all its angular momentum. How much angular momentum the core of a star keeps until it collapses decides how fast the black hole spins at birth.
:::
:::

## Space in rotation {#dragging}

An observer who stays at fixed $r$, $\theta$, $\phi$ is static with respect to the distant stars. Her worldline is timelike only if $g_{tt} < 0$. From [[#eq-kerr]], $g_{tt} = -c^2(\Delta - a^2\sin^2\theta)/\Sigma$, which changes sign *outside* the horizon.

::: definition Static limit and ergosphere {#def-ergosphere}
The **static limit** is the surface $g_{tt} = 0$,

$$
r_E(\theta) = \frac{GM}{c^2} + \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2\cos^2\theta}.
$$ {#eq-static-limit}

The **ergosphere** is the region $r_+ < r < r_E(\theta)$ between it and the horizon.
:::

The static limit touches the horizon at the poles and lies at $r = r_s$ on the equator, for every spin. Inside it no engine can hold an observer still. She can hold $r$ and $\theta$ fixed, but she must go round.

::: proposition Allowed angular velocities {#prop-stationary}
An observer at fixed $r$ and $\theta$ outside the horizon can have angular velocity $\Omega = \dd\phi/\dd t$ only in the range $\Omega_- < \Omega < \Omega_+$, where

$$
\Omega_\pm = \omega \pm \frac{c\sqrt\Delta\,\sin\theta}{g_{\phi\phi}}, \qquad \omega = -\frac{g_{t\phi}}{g_{\phi\phi}} = \frac{c\,r_sra}{(r^2 + a^2)^2 - a^2\Delta\sin^2\theta}.
$$ {#eq-frame-dragging}

At the horizon the range shrinks to the single value

$$
\Omega_H = \frac{ac}{r_+^2 + a^2} = \frac{ac}{r_sr_+},
$$ {#eq-omega-h}

which is the same at all latitudes: the horizon rotates like a rigid body.
:::

::: proof
The condition is $g_{tt} + 2g_{t\phi}\Omega + g_{\phi\phi}\Omega^2 < 0$, so $\Omega$ lies between the roots $\omega \pm \sqrt{g_{t\phi}^2 - g_{tt}g_{\phi\phi}}/g_{\phi\phi}$. The expression under the root is minus the determinant of the $t$–$\phi$ part of the metric. In [[#eq-kerr-squares]] that part is a sum of two squares with coefficients $-\Delta/\Sigma$ and $\sin^2\theta/\Sigma$, and the linear map from $(\dd t, \dd\phi)$ to the two brackets has determinant $c(r^2 + a^2) - ca^2\sin^2\theta = c\Sigma$. So the determinant is $-c^2\Delta\sin^2\theta$. Reading $g_{\phi\phi}$ from [[#eq-kerr-squares]] gives $g_{\phi\phi} = \bigl[(r^2 + a^2)^2 - a^2\Delta\sin^2\theta\bigr]\sin^2\theta/\Sigma$, and $\omega$ follows. At $r_+$, $\Delta = 0$ and $r_+^2 + a^2 = r_sr_+$.
:::

The middle of the range has a meaning of its own. An observer with $\Omega = \omega(r, \theta)$ has $u_\phi = g_{t\phi}u^t + g_{\phi\phi}u^\phi = 0$: her angular momentum is zero. She is called a **zero-angular-momentum observer**, or ZAMO. A stone dropped from rest far away also has $u_\phi = 0$, and keeps it, because $\partial_\phi$ is a Killing vector ([[general-relativity/geodesics#thm-killing-conserved]]). So it falls with $\dd\phi/\dd t = \omega$. Nobody pushed it sideways, and yet it goes round. This is **frame dragging**.

::: widget plot
f: if(x^2 - 2*x + a^2 >= 0, (2*a + x*sqrt(x^2 - 2*x + a^2))/(x^3 + a^2*x + 2*a^2), sqrt(-1)); if(x^2 - 2*x + a^2 >= 0, 2*a/(x^3 + a^2*x + 2*a^2), sqrt(-1)); if(x^2 - 2*x + a^2 >= 0, (2*a - x*sqrt(x^2 - 2*x + a^2))/(x^3 + a^2*x + 2*a^2), sqrt(-1))
x: 1, 7
y: -0.25, 0.5
sliders: a=0.9:0:0.998:0.002
labels: \Omega_+\ \text{(fastest)}; \omega\ \text{(zero angular momentum)}; \Omega_-\ \text{(slowest)}
caption: Angular velocities allowed to an observer in the equatorial plane, in units of $c^3/(GM)$, against $r$ in units of $GM/c^2$. The slider $a$ is the spin $\chi$. The three curves start at the horizon, where they meet at $\Omega_H$. The lowest curve crosses zero at $r = 2$ for every spin: that is the static limit, and to the left of it even the slowest observer is carried round with the hole. Set $a = 0$ and the picture becomes symmetric about zero.
:::

::: widget kerr
a: 0.9
caption: The horizons and the ergosphere in cross-section, with the special orbits, as the spin changes. Increase the spin from $0$: the outer horizon shrinks from $2GM/c^2$ towards $GM/c^2$, while the static limit stays at $2GM/c^2$ on the equator, so the ergosphere opens up between them. Notice that it closes at the poles, and that the orbits with the rotation move inwards while those against it move outwards.
:::

::: quiz
A spacecraft is inside the ergosphere of a Kerr black hole, but outside the horizon. Which of these is impossible?
- [ ] Returning to a great distance.
- [ ] Staying at constant $r$ and $\theta$.
- [x] Pointing its engines so that it stays at constant $\phi$ relative to the distant stars.
- [ ] Moving with angular momentum opposite to that of the hole.
::: solution
The ergosphere is outside the horizon, so escape is possible. Constant $r$ and $\theta$ is allowed with $\Omega$ between $\Omega_-$ and $\Omega_+$. But there $\Omega_- > 0$, so $\Omega = 0$ is excluded. Negative angular momentum is possible: an observer with $\Omega_- < \Omega < \omega$ has $u_\phi < 0$, although she still goes round in the direction of the hole.
:::
:::

### A gyroscope in orbit

Far from any rotating body $\omega \approx 2GJ/(c^2r^3)$, and frame dragging can be measured with a gyroscope. The spin vector $\mathbf S$ of a gyroscope at rest is parallelly transported. With $u^\mu = (c, 0, 0, 0)$ and the weak stationary field $h_{0i}$ of [[#prop-spin]],

$$
\deriv{S^i}{t} = -c\,\Gamma^i{}_{0j}S^j = -\frac c2\bigl(\partial_jh_{0i} - \partial_ih_{0j}\bigr)S^j \quad\Longrightarrow\quad \deriv{\mathbf S}{t} = \mathbf\Omega_{LT}\times\mathbf S, \quad \mathbf\Omega_{LT} = -\frac c2\,\nabla\times\mathbf h_0,
$$

where $\mathbf h_0$ has the components $h_{0i}$. The field $\mathbf h_0 = -(2G/c^3)\,\mathbf J\times\mathbf x/r^3$ has the form of the vector potential of a magnetic dipole, and its curl is familiar from [[electrodynamics]]. The result is the **Lense–Thirring precession**

$$
\mathbf\Omega_{LT} = \frac{G}{c^2r^3}\bigl[3(\mathbf J\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf J\bigr].
$$ {#eq-lense-thirring}

::: example Gravity Probe B {#ex-gpb}
From April 2004 four gyroscopes orbited the Earth over the poles at a height of $642\,\mathrm{km}$, $r = 7.02\times 10^{6}\,\mathrm{m}$. Their spins pointed towards the star IM Pegasi, at declination $16.8^\circ$. Predict the frame-dragging drift in milliarcseconds per year.
::: solution
On a polar orbit $\hat{\mathbf r}$ turns uniformly in a plane that contains $\mathbf J$, so the average of $(\mathbf J\cdot\hat{\mathbf r})\hat{\mathbf r}$ is $\tfrac12\mathbf J$. The averaged precession is

$$
\langle\mathbf\Omega_{LT}\rangle = \frac{G\mathbf J}{2c^2r^3}, \qquad \frac{GJ}{2c^2r^3} = \frac{6.6743\times 10^{-11}\times 5.86\times 10^{33}}{2\times 8.98755\times 10^{16}\times 3.4595\times 10^{20}} = 6.29\times 10^{-15}\,\mathrm{rad/s}.
$$

In a year of $3.156\times 10^{7}\,\mathrm s$ this is $1.985\times 10^{-7}\,\mathrm{rad}$, or $40.9\,\mathrm{mas}$. The axis of the precession is the Earth's axis. A spin at declination $\delta$ is at the angle $90^\circ - \delta$ to it, and its direction moves at the rate $40.9\cos16.8^\circ = 39.2\,\mathrm{mas/yr}$, in the east–west direction.

The experiment measured $37.2 \pm 7.2\,\mathrm{mas/yr}$ (Everitt and colleagues, 2011), in agreement with the prediction of $39.2$. In the north–south direction there is a much larger drift, the **geodetic** precession. It comes from motion through the static field, not from rotation, at the rate $\tfrac32(GM)^{3/2}/(c^2r^{5/2})$. The careful prediction was $6606.1\,\mathrm{mas/yr}$ and the measurement $6601.8 \pm 18.3$. The two effects separate cleanly because the orbit was polar.
:::
:::

## Orbits in the equatorial plane {#orbits}

By reflection symmetry a geodesic that starts in the plane $\theta = \pi/2$ and tangent to it stays there. It has two conserved quantities, $e = -u_t/c^2$, the energy per unit rest energy, and $\ell = u_\phi$, the angular momentum per unit mass.

::: theorem Radial equation {#thm-kerr-radial}
A timelike equatorial geodesic of the Kerr metric satisfies

$$
r^4\Bigl(\deriv{r}{\tau}\Bigr)^2 = \bigl[(r^2 + a^2)ce - a\ell\bigr]^2 - \Delta\bigl[c^2r^2 + (\ell - ace)^2\bigr].
$$ {#eq-kerr-radial}
:::

::: proof
Here $\Sigma = r^2$. Let dots be $\dd/\dd\tau$, and let $A = c\dot t - a\dot\phi$ and $B = (r^2 + a^2)\dot\phi - ac\dot t$ be the brackets of [[#eq-kerr-squares]]. Lowering an index with the metric in that form,

$$
ce = -\frac{u_t}{c} = \frac{\Delta A + aB}{r^2}, \qquad \ell = u_\phi = \frac{a\Delta A + (r^2 + a^2)B}{r^2}.
$$

Two combinations are simple: $\ell - ace = B$, and $(r^2 + a^2)ce - a\ell = \Delta A$. The normalisation $u_\mu u^\mu = -c^2$ reads

$$
-c^2 = -\frac{\Delta A^2}{r^2} + \frac{B^2}{r^2} + \frac{r^2\dot r^2}{\Delta}.
$$

Multiply by $r^2\Delta$ and insert $A$ and $B$.
:::

For $a = 0$ this is the radial equation of [[gravitation/schwarzschild#thm-radial]].

::: theorem Circular orbits {#thm-kerr-circular}
A circular equatorial geodesic at $r = \varrho\,GM/c^2$ outside the horizon has

$$
\Omega = \frac{c^3}{GM}\,\frac{1}{\varrho^{3/2} + \chi}, \qquad e = \frac{1 - 2x + \chi x^{3/2}}{\sqrt{1 - 3x + 2\chi x^{3/2}}}, \qquad x = \frac1\varrho.
$$ {#eq-kerr-circular}

Such orbits exist where the radicand is positive; at its zero lies the circular orbit of light. Here and below $\chi > 0$ for orbits with the rotation of the hole, and $\chi < 0$ for orbits against it. The orbits are stable down to the ISCO, whose radius and energy satisfy

$$
\chi = \frac{\sqrt\varrho}{3}\bigl(4 - \sqrt{3\varrho - 2}\bigr), \qquad e^2 = 1 - \frac{2}{3\varrho}.
$$ {#eq-kerr-isco}
:::

::: proof
For constant $r$ the radial geodesic equation is $\partial_rg_{tt} + 2\Omega\,\partial_rg_{t\phi} + \Omega^2\partial_rg_{\phi\phi} = 0$. In the plane $g_{tt} = -c^2(1 - r_s/r)$, $g_{t\phi} = -cr_sa/r$ and $g_{\phi\phi} = r^2 + a^2 + r_sa^2/r$, so

$$
-\frac{c^2r_s}{r^2} + \frac{2cr_sa\,\Omega}{r^2} + \Bigl(2r - \frac{r_sa^2}{r^2}\Bigr)\Omega^2 = 0 \quad\Longrightarrow\quad 2r^3\Omega^2 = r_s(c - a\Omega)^2.
$$

Take the square root and solve for $\Omega$. The other sign of the root is the same formula with $a$ and $\Omega$ reversed.

For the energy, write $y = x^{3/2}$, so that $GM\Omega/c^3 = y/(1 + \chi y)$. The normalisation $\dot t^{-2} = -(g_{tt} + 2g_{t\phi}\Omega + g_{\phi\phi}\Omega^2)/c^2$, after multiplication by $(1 + \chi y)^2$ and use of $y^2 = x^3$, becomes

$$
\dot t = \frac{1 + \chi y}{\sqrt{1 - 3x + 2\chi y}}, \qquad e = -\frac{(g_{tt} + g_{t\phi}\Omega)\,\dot t}{c^2} = \frac{(1 - 2x)(1 + \chi y) + 2\chi xy}{\sqrt{1 - 3x + 2\chi y}},
$$

and the numerator is $1 - 2x + \chi y$.

At the ISCO a stable and an unstable circular orbit with the same $\ell$ merge, so $\ell$ is stationary along the family of circular orbits. Then $e$ is stationary too. For let $\mathcal R(r, e, \ell)$ be the right-hand side of [[#eq-kerr-radial]]. Along the family $\mathcal R = \partial_r\mathcal R = 0$, so $\partial_e\mathcal R\,\dd e + \partial_\ell\mathcal R\,\dd\ell = 0$, and $\dd\ell = 0$ gives $\dd e = 0$. Put $s = \sqrt x$, and let $N$ and $D$ be the numerator of $e$ and the radicand. The condition $\dd e/\dd s = 0$ is $2N'D = ND'$, or, after expansion,

$$
1 - 6s^2 + 8\chi s^3 - 3\chi^2s^4 = 0.
$$

This is a quadratic equation for $q = \chi s^2$, $3q^2 - 8sq + 6s^2 - 1 = 0$, with the solution $q = \tfrac13(4s - k)$, $k = \sqrt{3 - 2s^2}$. (The other root does not give $\chi = 0$ at $s^2 = 1/6$.) This is the first formula in [[#eq-kerr-isco]]. Substituting $q$, we find $N = \tfrac13k(k - s)$ and $D = \tfrac13(k - s)^2$, so $e^2 = N^2/D = \tfrac13k^2 = 1 - \tfrac23x$.
:::

Solving for $\varrho$ gives the form published by Bardeen, Press and Teukolsky in 1972: with $Z_1 = 1 + (1 - \chi^2)^{1/3}\bigl[(1 + \chi)^{1/3} + (1 - \chi)^{1/3}\bigr]$ and $Z_2 = \sqrt{3\chi^2 + Z_1^2}$,

$$
\varrho_{\mathrm{ISCO}} = 3 + Z_2 \mp \sqrt{(3 - Z_1)(3 + Z_1 + 2Z_2)},
$$

with the upper sign for orbits with the rotation. As $\chi$ goes from $0$ to $1$, $\varrho$ falls from $6$ to $1$, and for orbits against the rotation it rises to $9$. Gas that spirals in through a disc radiates the fraction $1 - e_{\mathrm{ISCO}}$ of its rest energy: $5.7\%$ for $\chi = 0$ and $1 - 1/\sqrt3 = 42\%$ for $\chi = 1$.

::: example A disc around a fast rotator {#ex-disc}
A $10\,M_\odot$ black hole has $\chi = 0.9$. Find the radius of the ISCO with the rotation, the orbital frequency there and the efficiency of the disc. Compare with $\chi = 0$.
::: solution
The formulas above give $Z_1 = 1.979$, $Z_2 = 2.519$ and $\varrho = 2.321$. In [[#eq-kerr-isco]], $\tfrac13\sqrt{2.321}\,(4 - \sqrt{4.963}) = 0.900$ confirms this. With $GM/c^2 = 14.77\,\mathrm{km}$, $r = 34.3\,\mathrm{km}$, against $88.6\,\mathrm{km}$ without spin.

From [[#eq-kerr-circular]], $GM\Omega/c^3 = 1/(2.321^{3/2} + 0.9) = 0.2254$, and $c^3/(GM) = 2.030\times 10^{4}\,\mathrm{s^{-1}}$ gives $\Omega/2\pi = 728\,\mathrm{Hz}$, against $220\,\mathrm{Hz}$. The energy is $e = \sqrt{1 - 2/(3\times 2.321)} = 0.844$, so the disc radiates $15.6\%$ of the rest energy it receives, nearly three times the Schwarzschild value. X-ray astronomers use this strong dependence to measure spins: the inner edge of the disc shows in its spectrum.
:::
:::

::: remark A fourth constant
Out of the equatorial plane $e$, $\ell$ and the rest mass are three constants for motion in four dimensions, one too few. In 1968 Brandon Carter found a fourth, $\mathcal Q$, by separating variables in the Hamilton–Jacobi equation. It is quadratic in the momentum and belongs to no Killing vector, but to a symmetric *Killing tensor*. Because of it every geodesic of the Kerr metric reduces to integrals.
:::

## Taking energy out {#extraction}

A particle with four-momentum $p_\mu$ has the conserved energy $E = -p_t = -c\,p_\mu(\partial_0)^\mu$, measured at infinity, and $L = p_\phi$. Where $\partial_0$ is timelike, $E > 0$. In the ergosphere $\partial_0$ is *spacelike*. There $E$ is really a component of momentum, and like any momentum component it can be negative. Penrose saw in 1969 what follows. Send a particle of energy $E_0$ into the ergosphere and let it break in two, so that one piece has energy $E_1 < 0$ and falls through the horizon. Energy is conserved, so the other piece comes out with $E_2 = E_0 - E_1 > E_0$. The gain has been taken from the black hole.

::: theorem Bound on the Penrose process {#thm-penrose-process}
If a particle with energy $E$ and angular momentum $L$ falls through the horizon of a Kerr black hole, then $E \ge \Omega_HL$. When the black hole has settled down again, its mass and angular momentum have changed by small amounts with

$$
\delta(Mc^2) \ge \Omega_H\,\delta J.
$$ {#eq-penrose-bound}
:::

::: proof
Consider the Killing vector

$$
\xi = \partial_0 + \frac{\Omega_H}{c}\,\partial_\phi.
$$ {#eq-horizon-killing}

In the coordinates of [[#eq-kerr-ingoing]] it is $\partial_v + (\Omega_H/c)\partial_\psi$. At $r_+$ we have $\Delta = 0$, and the last bracket of [[#eq-kerr-ingoing]] vanishes on $\xi$ because $(r_+^2 + a^2)\Omega_H/c = a$. So $\xi$ is null there. With $w = \dd v - a\sin^2\theta\,\dd\psi$ as there, its product with the future-directed vector $-\partial_r$ is $-w(\xi) = -(1 - a\sin^2\theta\,\Omega_H/c) < 0$, so it is future-directed. The momentum of a particle that crosses the horizon is future-directed and causal. The product of two such vectors is never positive: $p_\mu\xi^\mu \le 0$. But $p_\mu\xi^\mu = p_0 + (\Omega_H/c)p_\phi = -(E - \Omega_HL)/c$. So $E \ge \Omega_HL$. The hole gains the energy $E$ and the angular momentum $L$.
:::

A particle with $E < 0$ must therefore have $L < 0$: it slows the hole down. Extraction of energy uses up rotation, and there is only so much of that.

::: definition Irreducible mass {#def-irreducible}
The horizon has the area $\mathcal A = 4\pi(r_+^2 + a^2) = 4\pi r_sr_+$, and the **irreducible mass** $M_{\mathrm{irr}}$ is the mass of a Schwarzschild black hole of the same area:

$$
M_{\mathrm{irr}}^2 = \frac{c^4\mathcal A}{16\pi G^2} = \frac{M^2}{2}\Bigl(1 + \sqrt{1 - \chi^2}\Bigr), \qquad M^2 = M_{\mathrm{irr}}^2 + \frac{c^2J^2}{4G^2M_{\mathrm{irr}}^2}.
$$ {#eq-irreducible}
:::

To verify the area, set $r = r_+$ and $\dd t = \dd r = 0$ in [[#eq-kerr-squares]]: the area element is $\sqrt{g_{\theta\theta}g_{\phi\phi}} = (r_+^2 + a^2)\sin\theta$. For the last formula, square $2M_{\mathrm{irr}}^2 - M^2 = \sqrt{M^4 - c^2J^2/G^2}$ and solve for $M^2$.

::: proposition What can be taken out {#prop-extraction}
For any small change of a Kerr black hole

$$
\delta(Mc^2) = \Omega_H\,\delta J + \frac{c^2}{2M}\,\frac{r_+ - r_-}{r_+}\,\delta\bigl(M_{\mathrm{irr}}^2\bigr).
$$ {#eq-mass-change}

So the bound [[#eq-penrose-bound]] says that $M_{\mathrm{irr}}$ never decreases. At most the fraction $1 - M_{\mathrm{irr}}/M \le 1 - 1/\sqrt2 = 29\%$ of the mass can be extracted.
:::

::: proof
Differentiate the last formula in [[#eq-irreducible]]:

$$
2M\,\delta M = \Bigl(1 - \frac{c^2J^2}{4G^2M_{\mathrm{irr}}^4}\Bigr)\delta(M_{\mathrm{irr}}^2) + \frac{c^2J}{2G^2M_{\mathrm{irr}}^2}\,\delta J.
$$

By [[#eq-irreducible]], $M_{\mathrm{irr}}^2 = M^2r_+/r_s$. With $J = Mac$ and $4G^2M^2 = c^4r_s^2$ the fraction in the bracket is $a^2/r_+^2 = r_-/r_+$, and the coefficient of $\delta J$, multiplied by $c^2/(2M)$, is $ac/(r_sr_+) = \Omega_H$. This is [[#eq-mass-change]]. The coefficient of $\delta(M_{\mathrm{irr}}^2)$ is positive for $r_+ > r_-$, which gives the second statement. Extraction ends at best with $J = 0$ and $M = M_{\mathrm{irr}}$, and $M_{\mathrm{irr}}/M$ is smallest at $\chi = 1$, where it is $1/\sqrt2$.
:::

::: widget plot
f: 1 - sqrt((1 + sqrt(1 - x^2))/2); 1 - sqrt(1 - 2/(3*(3 + sqrt(3*x^2 + (1 + cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)))^2) - sqrt((2 - cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)))*(4 + cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)) + 2*sqrt(3*x^2 + (1 + cbrt(1 - x^2)*(cbrt(1 + x) + cbrt(1 - x)))^2))))))
x: 0, 1
y: 0, 0.45
labels: \text{extractable fraction of the hole's mass}; \text{fraction of rest energy radiated by a disc}
caption: Two ways to obtain energy from a rotating black hole, against its spin $\chi$. The first curve is $1 - M_{\mathrm{irr}}/M$, the largest fraction of the hole's own mass that can be extracted. The second is the efficiency $1 - e_{\mathrm{ISCO}}$ with which infalling gas gives up its rest energy. Notice how slowly the first curve rises: at $\chi = 0.5$ only $3.4\%$ of the mass is rotational. Both curves climb steeply near $\chi = 1$ and end at $0.29$ and $0.42$.
:::

::: example The reservoir behind the jet of M87 {#ex-m87}
Suppose that the black hole in M87, with $6.5\times 10^{9}\,M_\odot$, has $\chi = 0.9$. How much energy can be extracted from its rotation, and for how long could it feed a jet of $10^{37}\,\mathrm W$?
::: solution
With $\sqrt{1 - 0.81} = 0.4359$, [[#eq-irreducible]] gives $M_{\mathrm{irr}}/M = \sqrt{1.4359/2} = 0.8473$, so $15.3\%$ of the mass is available. The rest energy is

$$
Mc^2 = 6.5\times 10^{9}\times 1.988\times 10^{30}\,\mathrm{kg}\times c^2 = 1.16\times 10^{57}\,\mathrm J,
$$

and the reservoir is $0.153\times 1.16\times 10^{57} = 1.8\times 10^{56}\,\mathrm J$. At $10^{37}\,\mathrm W$ it lasts $1.8\times 10^{19}\,\mathrm s$, or $6\times 10^{11}$ years, forty times the age of the universe.

Splitting particles is not how nature does it, since the fragments would have to separate at more than half the speed of light. In 1977 Roger Blandford and Roman Znajek showed that a magnetic field threading the horizon does the same job: the rotating hole acts as the armature of a generator. The bound [[#eq-penrose-bound]] applies to that process as well.
:::
:::

## The area never decreases {#area}

For the Penrose process $M_{\mathrm{irr}}$ cannot decrease, and $M_{\mathrm{irr}}^2$ is proportional to the area of the horizon. In 1971 Stephen Hawking proved that this holds for every process, including violent ones.

::: theorem The area theorem {#thm-area}
Let an asymptotically flat spacetime contain black holes, and suppose that matter obeys the null energy condition and that cosmic censorship holds, so that there are no singularities visible outside the horizon. Then the total area of the event horizon on a later time slice is never smaller than on an earlier one.
:::

::: proof Sketch
By [[general-relativity/horizons#prop-horizon-structure]] the event horizon is generated by null geodesics that never leave it towards the future. Follow the expansion $\theta$ of the generators, which is the fractional rate of change of the area of a small bundle of them. The generators are orthogonal to the horizon, so their rotation vanishes.

Suppose that $\theta < 0$ somewhere. By [[general-relativity/horizons#thm-focusing]] neighbouring generators cross within a finite affine distance. But beyond such a focal point a null geodesic can no longer lie on the boundary of the past of $\mathscr I^+$: between its ends there is a timelike path. So the generator would have to leave the horizon, which it cannot. The only escape would be for the generator to run into a singularity first. The full argument removes this possibility by pushing the surface slightly outwards, to where light can reach infinity, and using cosmic censorship there; see Wald (1984), Theorem 12.2.6.

So $\theta \ge 0$ everywhere, and no bundle shrinks. New generators may join the horizon, but none leaves. The total area cannot decrease.
:::

::: example Weighing horizons with gravitational waves {#ex-gw150914}
In GW150914 black holes of about $36$ and $29\,M_\odot$ merged into one of about $62\,M_\odot$ with $\chi = 0.67$. Treat the initial holes as non-rotating. Compare the areas before and after, and find the largest energy that the area theorem would have allowed the event to radiate.
::: solution
The area is $\mathcal A = 16\pi(GM_{\mathrm{irr}}/c^2)^2$, and for one solar mass $16\pi(1.4766\,\mathrm{km})^2 = 109.6\,\mathrm{km^2}$. Before the merger

$$
\mathcal A_i = 109.6\,(36^2 + 29^2)\,\mathrm{km^2} = 109.6\times 2137\,\mathrm{km^2} = 2.34\times 10^{5}\,\mathrm{km^2}.
$$

Afterwards $\sqrt{1 - 0.67^2} = 0.742$, so $M_{\mathrm{irr}}^2 = \tfrac12\times 62^2\times 1.742 = 3349$ in units of $M_\odot^2$, and

$$
\mathcal A_f = 109.6\times 3349\,\mathrm{km^2} = 3.67\times 10^{5}\,\mathrm{km^2}.
$$

The area grew by $57\%$. The most energy would be released if the area stayed the same and the final hole did not rotate. Then $M_f = \sqrt{2137}\,M_\odot = 46.2\,M_\odot$, and $18.8\,M_\odot c^2$ would be radiated, $29\%$ of the total. The actual figure was $3\,M_\odot c^2$.

This is a consistency check, since the final mass was itself inferred with general relativity. A real test must measure the areas before and after independently, from the inspiral and from the ringdown. Maximiliano Isi and colleagues did so for GW150914 in 2021 and found that the area had increased with a probability of about $95\%$. The much louder signal GW250114, analysed by the LIGO, Virgo and KAGRA collaborations in 2025, confirmed it with far greater confidence.
:::
:::

::: quiz
Which of these processes, considered on its own, is forbidden by the area theorem?
- [ ] A Kerr black hole loses mass while its horizon grows.
- [ ] Two black holes merge and radiate $5\%$ of their total mass.
- [x] A Schwarzschild black hole splits into two Schwarzschild black holes, each with half of the mass.
- [ ] A Kerr black hole slows down to $J = 0$ at constant horizon area.
::: solution
Areas are proportional to the sum of $M_{\mathrm{irr}}^2$. Splitting $M$ into two halves gives $2(M/2)^2 = \tfrac12M^2$, half the area. (In fact a horizon can never split, whatever the areas.) Losing mass while the area grows is exactly what an inefficient Penrose process does, and constant area is the ideal, reversible limit.
:::
:::

## The four laws {#laws}

An area that cannot decrease, a fraction of energy that cannot be extracted: the analogy with entropy and with waste heat is hard to miss. To complete it we need the analogue of temperature. It is the surface gravity of [[general-relativity/horizons#def-surface-gravity]].

::: proposition Surface gravity of the Kerr horizon {#prop-kerr-kappa}
The surface $r = r_+$ is a Killing horizon of $\xi = \partial_0 + (\Omega_H/c)\partial_\phi$, and

$$
\kappa = \frac{c^2(r_+ - r_-)}{2(r_+^2 + a^2)} = \frac{c^4}{4GM}\,\frac{2\sqrt{1 - \chi^2}}{1 + \sqrt{1 - \chi^2}}.
$$ {#eq-kerr-kappa}
:::

::: proof
In the ingoing coordinates $\xi = \partial_v + (\Omega_H/c)\partial_\psi$. The two one-forms in [[#eq-kerr-ingoing]], evaluated on $\xi$ with $\Omega_H/c = a/(r_+^2 + a^2)$, are

$$
w(\xi) = 1 - \frac{a^2\sin^2\theta}{r_+^2 + a^2} = \frac{\Sigma_+}{r_+^2 + a^2}, \qquad (r^2 + a^2)\frac{\Omega_H}{c} - a = \frac{a(r^2 - r_+^2)}{r_+^2 + a^2},
$$

where $\Sigma_+$ is $\Sigma$ at $r_+$. The second vanishes on the horizon, and it enters $\xi_\mu\xi^\mu$ squared, so to first order in $r - r_+$

$$
\xi_\mu\xi^\mu = -\frac\Delta\Sigma\Bigl(\frac{\Sigma_+}{r_+^2 + a^2}\Bigr)^2, \qquad \partial_r(\xi_\mu\xi^\mu)\Big|_{r_+} = -\frac{(r_+ - r_-)\,\Sigma_+}{(r_+^2 + a^2)^2}.
$$

On the horizon, where $\Delta = 0$, the only non-zero component of $\xi_\mu$ comes from the term $2w\,\dd r$: $\xi_r = w(\xi) = \Sigma_+/(r_+^2 + a^2)$. So $\xi$ is null and normal to the surface. The definition $\partial_\mu(\xi_\nu\xi^\nu) = -(2\kappa/c^2)\xi_\mu$ gives $\kappa$; the factors $\Sigma_+$ cancel. The second form follows from $r_+^2 + a^2 = r_sr_+$.
:::

The cancellation of $\Sigma_+$ is remarkable. The horizon of a rotating hole is flattened, and yet $\kappa$ does not depend on the latitude. It vanishes for an extremal hole.

::: theorem The first law {#thm-first-law}
Under a small change from one Kerr black hole to another,

$$
\delta(Mc^2) = \frac{\kappa c^2}{8\pi G}\,\delta\mathcal A + \Omega_H\,\delta J.
$$ {#eq-first-law}

Moreover $Mc^2 = \dfrac{\kappa c^2}{4\pi G}\,\mathcal A + 2\Omega_HJ$ (the **Smarr formula**).
:::

::: proof
In [[#eq-mass-change]] put $\delta(M_{\mathrm{irr}}^2) = c^4\,\delta\mathcal A/(16\pi G^2)$ and $M = c^2r_s/(2G)$. The coefficient of $\delta\mathcal A$ is

$$
\frac{c^2}{2M}\,\frac{r_+ - r_-}{r_+}\,\frac{c^4}{16\pi G^2} = \frac{c^4(r_+ - r_-)}{16\pi G\,r_sr_+} = \frac{c^2}{8\pi G}\cdot\frac{c^2(r_+ - r_-)}{2r_sr_+} = \frac{\kappa c^2}{8\pi G}.
$$

The Smarr formula is [[#exr-smarr]].
:::

Compare $\delta E = T\,\delta S + (\text{work})$. The term $\Omega_H\,\delta J$ is the work done in changing the rotation of a body that turns with angular velocity $\Omega_H$. James Bardeen, Brandon Carter and Stephen Hawking set out the full correspondence in 1973.

| law | thermodynamics | stationary black holes |
|---|---|---|
| zeroth | $T$ is uniform in equilibrium | $\kappa$ is constant over the horizon |
| first | $\delta E = T\,\delta S + \text{work}$ | $\delta(Mc^2) = (\kappa c^2/8\pi G)\,\delta\mathcal A + \Omega_H\,\delta J$ |
| second | $\delta S \ge 0$ | $\delta\mathcal A \ge 0$ |
| third | $T = 0$ cannot be reached in finitely many steps | nor can $\kappa = 0$, according to the conjecture |

We have verified the zeroth law for Kerr; the general proof assumes the dominant energy condition. The third law is the weakest of the four. In 2022 Christoph Kehle and Ryan Unger constructed collapsing charged matter that reaches an extremal state in finite time, so it does not hold for every kind of matter.

## Black holes are hot {#temperature}

Bardeen, Carter and Hawking insisted that this was only an analogy, because a black hole that absorbs everything and emits nothing has temperature zero. Jacob Bekenstein disagreed. Throw a box of hot gas into a black hole, he argued, and its entropy is gone from the world. Unless the black hole has an entropy of its own, the second law fails. In 1974 Hawking found, to his own surprise, that quantum fields around a black hole carry away radiation at a definite temperature. His calculation follows the waves of a quantum field through a collapsing star. We use a shorter argument that gives the same temperature.

**Heat and imaginary time.** In thermal equilibrium the average of an operator is $\langle X\rangle = \tr(e^{-\beta H}X)/\tr(e^{-\beta H})$ with $\beta = 1/(k_BT)$, and operators evolve as $A(t) = e^{iHt/\hbar}Ae^{-iHt/\hbar}$. The factor $e^{-\beta H}$ is itself an evolution, through the imaginary time $-i\hbar\beta$. Because the trace is cyclic,

$$
\langle A(t)B\rangle = \langle B\,A(t + i\hbar\beta)\rangle.
$$

A thermal state is recognised by correlations that repeat after the imaginary time $\hbar\beta = \hbar/(k_BT)$.

::: proposition Hawking temperature {#prop-hawking}
A quantum state that is stationary and regular at a horizon with surface gravity $\kappa$ is thermal, with the temperature

$$
T_H = \frac{\hbar\kappa}{2\pi ck_B} = \frac{\hbar c^3}{8\pi GMk_B}\,\frac{2\sqrt{1 - \chi^2}}{1 + \sqrt{1 - \chi^2}}.
$$ {#eq-hawking-kerr}

The second form is for a Kerr black hole.
:::

::: proof Euclidean argument
Take the static case first. Close to the horizon the metric is, by [[general-relativity/horizons#eq-near-horizon]], $\dd s^2 \approx -(\kappa\rho/c)^2\dd t^2 + \dd\rho^2 + r_h^2\,\dd\Omega^2$. Put $t = -it_E$ with $t_E$ real:

$$
\dd s^2 \approx \rho^2\Bigl(\frac{\kappa}{c}\,\dd t_E\Bigr)^2 + \dd\rho^2 + r_h^2\,\dd\Omega^2.
$$

The first two terms are the plane in polar coordinates, with $\kappa t_E/c$ as the polar angle. The horizon $\rho = 0$ is the origin. The origin is a regular point only if the angle has the period $2\pi$; with any other period the surface is a cone with a singular tip. So regularity at the horizon requires all functions of $t_E$ to repeat after $2\pi c/\kappa$. Equating this to $\hbar/(k_BT)$ gives $T_H = \hbar\kappa/(2\pi ck_B)$.

For Kerr the same steps hold in coordinates that turn with the horizon, $\phi' = \phi - \Omega_Ht$. The state is then thermal for the energy $E - \Omega_HL$ of [[#thm-penrose-process]].
:::

The argument assumes that the state is regular at the horizon; that collapse leads to such a state is what Hawking's original calculation shows. For Kerr it is only a guide: the hole amplifies some of the waves that fall on it, and no stationary state is regular on the whole horizon, past and future (Kay and Wald, 1991). Hawking's calculation gives the same $T_H$. Applied to the Rindler horizon of [[general-relativity/horizons]], it gives the Unruh temperature.

With the temperature known, the first law fixes the entropy. Setting $T_H\,\delta S = (\kappa c^2/8\pi G)\,\delta\mathcal A$ and cancelling $\kappa$ gives $\delta S = k_Bc^3\,\delta\mathcal A/(4G\hbar)$. With $S = 0$ for zero area,

$$
S_{BH} = \frac{k_Bc^3\mathcal A}{4G\hbar} = \frac{k_B\mathcal A}{4\ell_P^2}, \qquad \ell_P = \sqrt{\frac{G\hbar}{c^3}} = 1.616\times 10^{-35}\,\mathrm m.
$$ {#eq-bh-entropy}

This is the **Bekenstein–Hawking entropy**: a quarter of the horizon area in units of the Planck length squared. The mechanical laws were thermodynamics all along.

::: example The entropy of a merger {#ex-merger-entropy}
Find the temperature and the entropy of the final black hole of GW150914 and the entropy produced in the merger.
::: solution
For $62\,M_\odot$ without rotation $T_H = 6.17\times 10^{-8}\,\mathrm K/62 = 0.995\,\mathrm{nK}$. The spin factor in [[#eq-hawking-kerr]] is $2\times 0.742/1.742 = 0.852$, so $T_H = 0.85\,\mathrm{nK}$. The entropies follow from the areas in [[#ex-gw150914]] and $4\ell_P^2 = 1.045\times 10^{-69}\,\mathrm{m^2}$:

$$
\frac{S_f}{k_B} = \frac{3.670\times 10^{11}\,\mathrm{m^2}}{1.045\times 10^{-69}\,\mathrm{m^2}} = 3.51\times 10^{80}, \qquad \frac{S_i}{k_B} = 2.24\times 10^{80}.
$$

The merger produced an entropy of $1.3\times 10^{80}\,k_B$, about as large as the number of atoms in the observable universe. The entropy of the stars from which the holes had formed, of order $10^{60}\,k_B$, is negligible beside it.
:::
:::

::: quiz
Two Schwarzschild black holes of equal mass merge into one Schwarzschild black hole, and the energy radiated is negligible. How do the final entropy $S_f$ and temperature $T_f$ compare with the total entropy $S_i$ and the temperature $T_i$ before?
- [ ] $S_f = S_i$ and $T_f = T_i$
- [ ] $S_f = 2S_i$ and $T_f = 2T_i$
- [x] $S_f = 2S_i$ and $T_f = \tfrac12T_i$
- [ ] $S_f = 4S_i$ and $T_f = \tfrac12T_i$
::: solution
Entropy is proportional to $M^2$. The final value is $(2M)^2 = 4M^2$ against $2M^2$ before, a factor of $2$. Temperature is proportional to $1/M$ and is halved. For two equal boxes of gas both quantities would stay the same: black holes do not have extensive entropy.
:::
:::

### Evaporation

A Schwarzschild black hole in empty space radiates approximately as a black body of area $4\pi r_s^2$. With the Stefan–Boltzmann constant $\sigma = \pi^2k_B^4/(60\hbar^3c^2)$, photons alone carry away the power

$$
P = \sigma\,4\pi r_s^2\,T_H^4 = \frac{\pi^2k_B^4}{60\hbar^3c^2}\cdot\frac{16\pi G^2M^2}{c^4}\cdot\Bigl(\frac{\hbar c^3}{8\pi GMk_B}\Bigr)^4 = \frac{\hbar c^6}{15360\pi G^2M^2}.
$$ {#eq-hawking-power}

The mass decreases as $\dd M/\dd t = -P/c^2 = -K/M^2$, so $M^3$ falls linearly with time, and the hole is gone after

$$
t_{\mathrm{ev}} = \frac{M^3}{3K} = \frac{5120\pi G^2M^3}{\hbar c^4}.
$$ {#eq-evaporation}

For the Sun's mass this is $2.1\times 10^{67}$ years. The numerical factor is only an estimate: long waves are partly scattered back into the hole, and a hot hole also emits neutrinos, gravitons and, in the end, all other particles.

::: example The last second {#ex-last-second}
What is the mass of a black hole one second before it disappears, according to [[#eq-evaporation]]? How much energy does it release in that second?
::: solution
$$
M = \Bigl(\frac{\hbar c^4\times 1\,\mathrm s}{5120\pi G^2}\Bigr)^{1/3} = 2.3\times 10^{5}\,\mathrm{kg}, \qquad Mc^2 = 2.1\times 10^{22}\,\mathrm J,
$$

the energy of five million megatons of TNT, from an object far smaller than a proton. With all particle species included the hole would be several times heavier. Black holes formed in the early universe with about $5\times 10^{11}\,\mathrm{kg}$ would be ending their lives now. Gamma-ray telescopes have looked for such flashes, so far without success.
:::
:::

As it evaporates, the horizon shrinks. The area theorem is not contradicted, because the quantum field violates the null energy condition near the horizon. What replaces it is the **generalised second law**: the sum $S_{BH} + S_{\mathrm{outside}}$ never decreases. For evaporation this is [[#exr-gsl]].

::: warning Smaller means hotter
A black hole gets *hotter* when it loses energy: $T_H \propto 1/M$, and its heat capacity is negative. So it cannot be in stable equilibrium with a large heat bath. If it is slightly hotter than its surroundings it loses energy, heats up, and runs away. Extensive intuition from [[thermodynamics/entropy]] also fails: the entropy grows with the square of the mass, and with the area rather than the volume.
:::

::: remark The information problem
If a star in a definite quantum state collapses and the hole evaporates completely into exactly thermal radiation, then a pure state has become a mixed one. Quantum mechanics does not allow this for an isolated system. Hawking concluded in 1976 that quantum mechanics fails; most theorists now expect that the radiation carries the information in subtle correlations. Since 2019 calculations using gravitational path integrals have reproduced the rise and fall of the radiation's entropy that this requires (the *Page curve*). They do not yet show in detail how the information gets out. String theory has counted the quantum states behind $S_{BH}$ for certain extremal black holes, starting with work of Andrew Strominger and Cumrun Vafa in 1996, and found $\mathcal A/4\ell_P^2$. For a Kerr or Schwarzschild black hole no generally accepted count exists. None of this has been tested by observation.
:::

::: history From a strange metric to a law of nature
Josef Lense and Hans Thirring computed the dragging of frames by a rotating body in 1918. Roy Kerr found his metric in 1963, by looking for vacuum solutions with a special algebraic structure of the curvature; Robert Boyer and Richard Lindquist supplied the coordinates used here in 1967. Roger Penrose described the extraction of energy in 1969, and in 1970 Demetrios Christodoulou, then a student of John Wheeler at Princeton, found the irreducible mass. Hawking's area theorem followed in 1971. Jacob Bekenstein, another of Wheeler's students, proposed in 1972 that the area is an entropy. Hawking at first thought that he was wrong, and it was in part the wish to settle the matter that led him to the calculation of 1974.
:::

## Where this leads {#leads}

When two Kerr black holes merge, the energy leaves as gravitational waves: [[general-relativity/gravitational-radiation]] derives how much a moving source emits. The Euclidean argument applies to any horizon with a surface gravity, and the horizon of de Sitter space in [[general-relativity/cosmological-spacetimes]] also has a temperature. For the statistical meaning of temperature and entropy, see [[statistical-mechanics/canonical]].

::: summary
- The Kerr metric has two parameters, $M$ and $a = J/(Mc)$. Its horizons are at $r_\pm = GM/c^2 \pm \sqrt{(GM/c^2)^2 - a^2}$, and its singularity is a ring. A black hole needs $\chi \le 1$.
- In the ergosphere, $r_+ < r < r_E(\theta)$, nothing can stand still. Zero-angular-momentum observers rotate at $\omega = -g_{t\phi}/g_{\phi\phi}$, and the horizon at $\Omega_H = ac/(r_+^2 + a^2)$.
- Far away, frame dragging turns gyroscopes at the rate $G[3(\mathbf J\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf J]/(c^2r^3)$. Gravity Probe B measured $37.2 \pm 7.2\,\mathrm{mas/yr}$ for a prediction of $39.2$.
- Spin moves the co-rotating ISCO from $6GM/c^2$ to $GM/c^2$, and $e_{\mathrm{ISCO}}^2 = 1 - 2GM/(3c^2r)$: discs radiate from $5.7\%$ to $42\%$ of the rest energy.
- Matter that crosses the horizon has $E \ge \Omega_HL$. The irreducible mass, $M_{\mathrm{irr}}^2 = \tfrac12M^2(1 + \sqrt{1 - \chi^2})$, cannot decrease, and at most $29\%$ of a hole's mass can be extracted.
- With the null energy condition and cosmic censorship, the total horizon area never decreases.
- $\delta(Mc^2) = (\kappa c^2/8\pi G)\,\delta\mathcal A + \Omega_H\,\delta J$. With $T_H = \hbar\kappa/(2\pi ck_B)$ this is the first law of thermodynamics for the entropy $S = k_B\mathcal A/(4\ell_P^2)$.
- An isolated black hole evaporates in a time proportional to $M^3$: $2\times 10^{67}$ years for the Sun's mass.
:::

## Exercises {#exercises}

::: exercise The spin of the remnant {level=1 check="100.2"}
The final black hole of GW150914 has $62\,M_\odot$ and $\chi = 0.67$. Find $\Omega_H/2\pi$ in hertz, to four figures.
::: solution
From [[#eq-omega-h]], with $a = \chi GM/c^2$ and $r_+ = (GM/c^2)(1 + \sqrt{1 - \chi^2})$,

$$
\Omega_H = \frac{ac}{r_sr_+} = \frac{c^3}{GM}\,\frac{\chi}{2(1 + \sqrt{1 - \chi^2})} = \frac{c^3}{GM}\times\frac{0.67}{2\times 1.74236} = 0.19227\,\frac{c^3}{GM}.
$$

With $GM/c^3 = 62\times 4.92549\,\mathrm{\mu s} = 305.38\,\mathrm{\mu s}$, $\Omega_H = 629.6\,\mathrm{s^{-1}}$ and $\Omega_H/2\pi = 100.2\,\mathrm{Hz}$. The hole does not radiate at a multiple of this frequency. Its main ringing mode, at about $270\,\mathrm{Hz}$ in its rest frame, comes from waves near the photon orbits, outside the horizon.
:::
:::

::: exercise Rotational energy at moderate spin {level=1 check="0.0742"}
What fraction of the mass of a black hole with $\chi = 0.7$ can be extracted?
::: solution
$\sqrt{1 - 0.49} = 0.71414$, so $M_{\mathrm{irr}}/M = \sqrt{1.71414/2} = 0.92578$, and the fraction is $1 - 0.92578 = 0.0742$, or $7.4\%$, a quarter of the value at $\chi = 1$.
:::
:::

::: exercise Spin cools {level=1 check="0.607"}
Find the ratio of the Hawking temperature of a black hole with $\chi = 0.9$ to that of a non-rotating black hole of the same mass.
::: solution
By [[#eq-hawking-kerr]] the ratio is $2s/(1 + s)$ with $s = \sqrt{1 - 0.81} = 0.43589$:

$$
\frac{0.87178}{1.43589} = 0.607.
$$

At $\chi = 1$ the temperature is zero.
:::
:::

::: exercise Measuring a spin {level=2 check="0.558"}
The X-ray spectrum of a disc around a black hole of known mass shows that its inner edge is at $4.00\,GM/c^2$. Assume that this is the ISCO and that the disc co-rotates. Find $\chi$ and the efficiency of the disc.
::: solution
From [[#eq-kerr-isco]] with $\varrho = 4$,

$$
\chi = \frac{\sqrt4}{3}\bigl(4 - \sqrt{10}\bigr) = \frac23\times 0.83772 = 0.558, \qquad e = \sqrt{1 - \frac16} = 0.9129.
$$

The efficiency is $8.7\%$. The method is sensitive: an inner edge at $5\,GM/c^2$ would mean $\chi = \tfrac13\sqrt5\,(4 - \sqrt{13}) = 0.294$.
:::
:::

::: exercise Kerr without mass {level=2 #exr-flat}
Prove that for $M = 0$ the metric [[#eq-kerr]] is flat, by showing that it is the Minkowski metric in the coordinates

$$
x = \sqrt{r^2 + a^2}\,\sin\theta\cos\phi, \quad y = \sqrt{r^2 + a^2}\,\sin\theta\sin\phi, \quad z = r\cos\theta.
$$

Describe the surfaces of constant $r$ and the set $r = 0$. Where is the ring?
::: solution
Let $R = \sqrt{r^2 + a^2}\,\sin\theta$, so that $\dd x^2 + \dd y^2 = \dd R^2 + R^2\dd\phi^2$. The differentials are

$$
\dd R = \frac{r\sin\theta}{\sqrt{r^2 + a^2}}\,\dd r + \sqrt{r^2 + a^2}\cos\theta\,\dd\theta, \qquad \dd z = \cos\theta\,\dd r - r\sin\theta\,\dd\theta.
$$

In $\dd R^2 + \dd z^2$ the cross terms are $2r\sin\theta\cos\theta\,\dd r\,\dd\theta - 2r\sin\theta\cos\theta\,\dd r\,\dd\theta = 0$. The coefficient of $\dd r^2$ is

$$
\frac{r^2\sin^2\theta}{r^2 + a^2} + \cos^2\theta = \frac{r^2 + a^2\cos^2\theta}{r^2 + a^2} = \frac{\Sigma}{\Delta}\Big|_{M = 0},
$$

and that of $\dd\theta^2$ is $(r^2 + a^2)\cos^2\theta + r^2\sin^2\theta = \Sigma$. With $R^2\dd\phi^2 = (r^2 + a^2)\sin^2\theta\,\dd\phi^2$ and $-c^2\dd t^2$, this is [[#eq-kerr]] with $r_s = 0$.

The surface of constant $r$ satisfies $(x^2 + y^2)/(r^2 + a^2) + z^2/r^2 = 1$, an ellipsoid flattened along the axis. For $r = 0$ it collapses to the disc $z = 0$, $x^2 + y^2 \le a^2$. The points with $\theta = \pi/2$ are the edge of the disc, the circle $x^2 + y^2 = a^2$. In flat space nothing happens there. When $M \neq 0$ the curvature diverges on this ring, but not on the rest of the disc.
:::
:::

::: exercise The Smarr formula {level=2 #exr-smarr}
Regard $M$ as a function of $\mathcal A$ and $J$. Show that $M(\lambda\mathcal A, \lambda J) = \lambda^{1/2}M(\mathcal A, J)$, and deduce $Mc^2 = \dfrac{\kappa c^2}{4\pi G}\,\mathcal A + 2\Omega_HJ$. Check it for $J = 0$.
::: hint
Differentiate with respect to $\lambda$ at $\lambda = 1$, and read the partial derivatives from the first law.
:::
::: solution
In [[#eq-irreducible]] insert $M_{\mathrm{irr}}^2 = c^4\mathcal A/(16\pi G^2)$:

$$
M^2 = \frac{c^4\mathcal A}{16\pi G^2} + \frac{4\pi J^2}{c^2\mathcal A}.
$$

Replacing $\mathcal A$ and $J$ by $\lambda\mathcal A$ and $\lambda J$ multiplies the right-hand side by $\lambda$, so $M$ is multiplied by $\lambda^{1/2}$. Differentiate at $\lambda = 1$:

$$
\mathcal A\,\pdv{M}{\mathcal A} + J\,\pdv{M}{J} = \tfrac12M.
$$

By the first law $c^2\,\partial M/\partial\mathcal A = \kappa c^2/(8\pi G)$ and $c^2\,\partial M/\partial J = \Omega_H$. Multiply by $2c^2$.

For $J = 0$, $\kappa = c^4/(4GM)$ and $\mathcal A = 16\pi G^2M^2/c^4$, and the right-hand side is $\dfrac{c^6}{16\pi G^2M}\cdot\dfrac{16\pi G^2M^2}{c^4} = Mc^2$.
:::
:::

::: exercise The best possible merger {level=2 check="1/2"}
Two black holes of equal mass $M$, both extremal ($\chi = 1$), merge into a black hole without rotation, their spins having cancelled. What is the largest fraction of the initial rest energy $2Mc^2$ that the area theorem allows to be radiated?
::: solution
For $\chi = 1$, $M_{\mathrm{irr}}^2 = \tfrac12M^2$. The sum for the two holes is $M^2$. The final hole has $M_{\mathrm{irr}} = M_f$, so $M_f^2 \ge M^2$. At best $M_f = M$, and half of the initial energy is radiated. Of this half, $29.3$ percentage points are the rotational energy $2Mc^2(1 - 1/\sqrt2)$ that could have been extracted from the holes separately.
:::
:::

::: exercise Evaporation obeys the generalised second law {level=2 check="4/3" #exr-gsl}
Radiation that leaves a black body at temperature $T$ into empty space carries the energy flux $\sigma T^4$ and the entropy flux $\tfrac43\sigma T^3$. For a Schwarzschild black hole that radiates in this way, find the ratio of the entropy gained by the radiation to the entropy lost by the hole. Is the generalised second law satisfied?
::: solution
In a short time the hole loses the energy $\delta E$. By the first law its entropy decreases by $\delta E/T_H$. The radiation gains

$$
\delta S_{\mathrm{rad}} = \frac{\tfrac43\sigma T_H^3}{\sigma T_H^4}\,\delta E = \frac43\,\frac{\delta E}{T_H}.
$$

The ratio is $4/3$, and the total entropy increases by $\tfrac13\,\delta E/T_H$. The generalised second law holds although the area shrinks. The process is irreversible because the radiation spreads into empty space. If the hole were surrounded by radiation of exactly the temperature $T_H$, emission and absorption would balance and no entropy would be produced.
:::
:::

::: exercise You cannot overspin a black hole {level=3}
An extremal Kerr black hole has $cJ = GM^2$. Prove that throwing in a small particle cannot raise it above the extremal limit, that is, that $GM^2 - cJ$ cannot become negative to first order in the particle's energy and angular momentum.
::: hint
Evaluate $\Omega_H$ at $\chi = 1$ and use [[#thm-penrose-process]].
:::
::: solution
For $\chi = 1$ we have $a = r_+ = GM/c^2$ and

$$
\Omega_H = \frac{ac}{r_+^2 + a^2} = \frac{c}{2a} = \frac{c^3}{2GM}.
$$

The particle adds $\delta M = E/c^2$ and $\delta J = L$. To first order,

$$
\delta(GM^2 - cJ) = \frac{2GM}{c^2}\,E - cL = \frac{2GM}{c^2}\Bigl(E - \frac{c^3}{2GM}L\Bigr) = \frac{2GM}{c^2}\bigl(E - \Omega_HL\bigr).
$$

A particle that enters the hole has $E \ge \Omega_HL$ by [[#thm-penrose-process]], so this is not negative. A particle with more angular momentum than that has too little energy to get in: the centrifugal barrier turns it back. The horizon protects itself, as cosmic censorship requires. For holes slightly below the limit a second-order calculation is needed, and the conclusion is the same (Sorce and Wald, 2017).
:::
:::

::: exercise When rotation tames a black hole {level=3 check="sqrt(2*sqrt(3)-3)"}
At constant $J$, a Schwarzschild black hole that gains energy becomes colder. Show that a Kerr black hole that spins fast enough becomes hotter instead, and find the value of $\chi$ at which $(\partial T_H/\partial M)_J$ changes sign.
::: hint
Write $s = \sqrt{1 - \chi^2}$ and use logarithmic derivatives. At constant $J$, $\chi \propto M^{-2}$.
:::
::: solution
From [[#eq-hawking-kerr]], $\ln T_H = \ln s - \ln(1 + s) - \ln M + \text{const}$. At constant $J$, $\dd\ln\chi = -2\,\dd\ln M$, and from $s^2 = 1 - \chi^2$

$$
\deriv{s}{\ln M} = -\frac{\chi}{s}\,\deriv{\chi}{\ln M} = \frac{2\chi^2}{s} = \frac{2(1 - s^2)}{s}.
$$

Therefore

$$
\deriv{\ln T_H}{\ln M} = \Bigl(\frac1s - \frac{1}{1 + s}\Bigr)\frac{2(1 - s^2)}{s} - 1 = \frac{2(1 - s)}{s^2} - 1.
$$

For $s = 1$ this is $-1$, the Schwarzschild value. It is positive when $s^2 + 2s - 2 < 0$, that is for $s < \sqrt3 - 1$. The change of sign is at

$$
\chi^2 = 1 - (\sqrt3 - 1)^2 = 2\sqrt3 - 3, \qquad \chi = 0.681.
$$

Above this spin the heat capacity at constant $J$ is positive. The reason is that added energy at fixed $J$ lowers $\chi$, and a hole that is less extremal is hotter; for fast rotators this outweighs the effect of the larger mass. The heat capacity passes through infinity at the critical spin.
:::
:::
