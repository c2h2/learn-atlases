An airliner crosses the Pacific along the 40th parallel, due east, at a steady $250\,\mathrm{m/s}$. Its compass shows the same heading for hours. Is it flying straight ahead?

It is not. Leave aside the rotation of the Earth, which adds a Coriolis term of its own. A passenger with a sensitive enough accelerometer would then find that the aircraft is turning to the left, with an acceleration of $8.2\,\mathrm{mm/s^2}$, and the pilot must hold a bank of about $0.05^\circ$ to stay on the parallel. Another aircraft that never turns at all follows a great circle. Its heading changes continuously, and so do both components of its velocity in latitude and longitude. Constant components do not mean a constant vector, and changing components do not mean a turning one.

In [[general-relativity/tensors]] we met the reason: the basis vectors of a coordinate system change from place to place, and partial derivatives of components do not notice. This chapter builds a derivative that does. With it we can say what it means to carry a vector along a path without turning it, what a straight line is, and which acceleration an observer feels. The straight lines of spacetime are the paths of free fall, so this is also the chapter in which gravity stops being a force. At the end, symmetries of the metric give the conserved quantities that make the equations of motion solvable. You need the Euler–Lagrange equations of [[analytical-mechanics/lagrangian]].

## Why partial derivatives fail {#failure}

Differentiate the transformation law of a vector field, $V'^\nu = (\partial x'^\nu/\partial x^\beta)V^\beta$:

$$
\partial'_\mu V'^\nu = \pdv{x^\alpha}{x'^\mu}\,\pdv{x'^\nu}{x^\beta}\,\partial_\alpha V^\beta + \pdv{x^\alpha}{x'^\mu}\,\frac{\partial^2x'^\nu}{\partial x^\alpha\partial x^\beta}\,V^\beta .
$$ {#eq-partial-fails}

The first term is the law of a type $(1,1)$ tensor. The second is not zero unless the coordinate change is linear. So whether $\partial_\mu V^\nu$ vanishes depends on the chart, and the statement "$V$ is constant" cannot be made with it.

The geometry behind this is simple. A derivative compares the vector at $x + \dd x$ with the vector at $x$. These lie in two different tangent spaces, and the difference of their components has no meaning until we have a rule for carrying a vector from one point to the next. Such a rule is called a **connection**. The metric will turn out to supply exactly one that deserves the name.

## The covariant derivative {#covariant}

We first ask what a good derivative should do, and then see how much freedom the requirements leave.

::: definition Covariant derivative {#def-covariant-derivative}
A **covariant derivative** $\nabla$ takes a tensor field of type $(k, l)$ to one of type $(k, l+1)$, written $\nabla_\mu T^{\cdots}{}_{\cdots}$, such that

1. it is linear: $\nabla(aS + bT) = a\nabla S + b\nabla T$ for constants $a, b$;
2. it obeys the product rule: $\nabla_\mu(ST) = (\nabla_\mu S)T + S\,\nabla_\mu T$ for any product of tensors;
3. on functions it is the gradient: $\nabla_\mu f = \partial_\mu f$;
4. it commutes with contractions.

Its **connection coefficients** $\Gamma^\lambda{}_{\mu\nu}$ in a chart say how the basis vectors change: $\nabla_\mu\partial_\nu = \Gamma^\lambda{}_{\mu\nu}\,\partial_\lambda$.
:::

These rules fix every other derivative. For a vector, use the product rule on $V = V^\nu\partial_\nu$, where the $V^\nu$ are functions:

$$
\nabla_\mu V = (\partial_\mu V^\nu)\,\partial_\nu + V^\lambda\,\Gamma^\nu{}_{\mu\lambda}\,\partial_\nu
\quad\Longrightarrow\quad
\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu{}_{\mu\lambda}V^\lambda .
$$ {#eq-nabla-vector}

The first term is the change of the components, the second the change of the basis. For a one-form, use the fact that $\omega_\nu V^\nu$ is a function. By rules 2, 3 and 4,

$$
\partial_\mu(\omega_\nu V^\nu) = (\nabla_\mu\omega_\nu)V^\nu + \omega_\nu\bigl(\partial_\mu V^\nu + \Gamma^\nu{}_{\mu\lambda}V^\lambda\bigr).
$$

Expand the left side with the ordinary product rule, cancel $\omega_\nu\partial_\mu V^\nu$, and rename the summed indices. Since $V$ is arbitrary,

$$
\nabla_\mu\omega_\nu = \partial_\mu\omega_\nu - \Gamma^\lambda{}_{\mu\nu}\,\omega_\lambda .
$$ {#eq-nabla-form}

For a general tensor each upper index brings a term as in [[#eq-nabla-vector]] and each lower index one as in [[#eq-nabla-form]]. For example,

$$
\nabla_\rho T^\mu{}_\nu = \partial_\rho T^\mu{}_\nu + \Gamma^\mu{}_{\rho\lambda}T^\lambda{}_\nu - \Gamma^\lambda{}_{\rho\nu}T^\mu{}_\lambda, \qquad
\nabla_\rho g_{\mu\nu} = \partial_\rho g_{\mu\nu} - \Gamma^\lambda{}_{\rho\mu}g_{\lambda\nu} - \Gamma^\lambda{}_{\rho\nu}g_{\mu\lambda} .
$$ {#eq-nabla-tensor}

::: proposition The coefficients are not a tensor {#prop-gamma-law}
Under a change of coordinates

$$
\Gamma'^\nu{}_{\mu\lambda} = \pdv{x'^\nu}{x^\gamma}\,\pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\lambda}\,\Gamma^\gamma{}_{\alpha\beta} + \pdv{x'^\nu}{x^\gamma}\,\frac{\partial^2x^\gamma}{\partial x'^\mu\partial x'^\lambda} .
$$ {#eq-gamma-law}

The difference of two sets of connection coefficients is a tensor, and so is the antisymmetric part $\Gamma^\nu{}_{\mu\lambda} - \Gamma^\nu{}_{\lambda\mu}$ of one set.
:::

::: proof
Apply the definition in the new chart. The new basis vectors are $\partial'_\lambda = (\partial x^\beta/\partial x'^\lambda)\,\partial_\beta$, and $\nabla'_\mu = (\partial x^\alpha/\partial x'^\mu)\nabla_\alpha$ since $\nabla$ adds a lower tensor index. With the product rule,

$$
\nabla'_\mu\partial'_\lambda = \pdv{x^\alpha}{x'^\mu}\nabla_\alpha\Bigl(\pdv{x^\beta}{x'^\lambda}\,\partial_\beta\Bigr) = \frac{\partial^2x^\gamma}{\partial x'^\mu\partial x'^\lambda}\,\partial_\gamma + \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\lambda}\,\Gamma^\gamma{}_{\alpha\beta}\,\partial_\gamma .
$$

Write $\partial_\gamma = (\partial x'^\nu/\partial x^\gamma)\,\partial'_\nu$ and read off the coefficient of $\partial'_\nu$. The second term of [[#eq-gamma-law]] does not contain $\Gamma$ and is symmetric in $\mu$ and $\lambda$. It cancels in the difference of two connections, and in the antisymmetric part of one. What is left transforms with one Jacobian per index.
:::

The antisymmetric part is called the **torsion**. If it vanishes, $\nabla_\mu\nabla_\nu f = \partial_\mu\partial_\nu f - \Gamma^\lambda{}_{\mu\nu}\partial_\lambda f$ is symmetric in $\mu$ and $\nu$, so that second derivatives of a function commute as usual.

## The connection of a metric {#levi-civita}

::: theorem The Levi-Civita connection {#thm-levi-civita}
On a manifold with a metric there is exactly one covariant derivative that is free of torsion, $\Gamma^\lambda{}_{\mu\nu} = \Gamma^\lambda{}_{\nu\mu}$, and compatible with the metric, $\nabla_\rho g_{\mu\nu} = 0$. Its coefficients are the **Christoffel symbols**

$$
\Gamma^\rho{}_{\mu\nu} = \tfrac12\,g^{\rho\sigma}\bigl(\partial_\mu g_{\sigma\nu} + \partial_\nu g_{\sigma\mu} - \partial_\sigma g_{\mu\nu}\bigr) .
$$ {#eq-christoffel}
:::

::: proof
*Uniqueness.* Define $\Gamma_{\sigma\mu\nu} = g_{\sigma\rho}\Gamma^\rho{}_{\mu\nu}$, symmetric in its last two indices. By [[#eq-nabla-tensor]] compatibility reads $\partial_\rho g_{\mu\nu} = \Gamma_{\nu\rho\mu} + \Gamma_{\mu\rho\nu}$. Write it three times, with the indices permuted cyclically:

$$
\begin{aligned}
\partial_\mu g_{\sigma\nu} &= \Gamma_{\nu\mu\sigma} + \Gamma_{\sigma\mu\nu},\\
\partial_\nu g_{\sigma\mu} &= \Gamma_{\mu\nu\sigma} + \Gamma_{\sigma\nu\mu},\\
\partial_\sigma g_{\mu\nu} &= \Gamma_{\nu\sigma\mu} + \Gamma_{\mu\sigma\nu}.
\end{aligned}
$$

Add the first two and subtract the third. By the symmetry in the last two indices, $\Gamma_{\nu\mu\sigma}$ cancels $\Gamma_{\nu\sigma\mu}$ and $\Gamma_{\mu\nu\sigma}$ cancels $\Gamma_{\mu\sigma\nu}$. What remains is $2\Gamma_{\sigma\mu\nu}$. Raise $\sigma$ with $g^{\rho\sigma}$ to obtain [[#eq-christoffel]]. So a connection with the two properties has these coefficients and no others.

*Existence.* In each chart define $\Gamma$ by [[#eq-christoffel]]. It is symmetric, and substituting it in [[#eq-nabla-tensor]] gives $\nabla_\rho g_{\mu\nu} = 0$. It remains to check that the definitions in two charts are related by [[#eq-gamma-law]], so that they describe one derivative. Transform the coefficients of the first chart with [[#eq-gamma-law]]. The result is again symmetric, because the additional term is, and it is again compatible with the metric, because $\nabla g = 0$ is a tensor equation. By the uniqueness just proved, applied in the second chart, it is equal to [[#eq-christoffel]] in that chart.
:::

From now on $\nabla$ is always this one. Compatibility means that indices can be raised and lowered inside a derivative, $g_{\mu\nu}\nabla_\rho V^\nu = \nabla_\rho V_\mu$. In the local inertial coordinates of [[general-relativity/tensors#thm-local-frame]] the first derivatives of the metric vanish at the event $p$, so all Christoffel symbols vanish there and $\nabla_\mu = \partial_\mu$ at $p$. This is the equivalence principle in computational form: a law of special relativity written with $\partial_\mu$ becomes a law in a gravitational field when $\partial_\mu$ is replaced by $\nabla_\mu$.

::: warning Christoffel symbols are not a gravitational field strength
It is tempting to read $\Gamma \neq 0$ as "there is gravity here". The flat plane in polar coordinates has $\Gamma^r{}_{\phi\phi} = -r$ and no gravity. A freely falling frame in the strongest field has $\Gamma = 0$ at a point. The symbols describe the chart and the gravity together, as fictitious forces and gravity are felt together. Only the curvature tensor of [[general-relativity/curvature]], built from derivatives of $\Gamma$, separates the two.
:::

::: example A constant field in polar coordinates {#ex-polar}
Find the Christoffel symbols of the plane in polar coordinates, and check that the uniform field $V = \partial_x$ has zero covariant derivative.
::: solution
The metric is $g_{rr} = 1$, $g_{\phi\phi} = r^2$, and the only nonzero derivative is $\partial_rg_{\phi\phi} = 2r$. From [[#eq-christoffel]],

$$
\Gamma^r{}_{\phi\phi} = \tfrac12g^{rr}(-\partial_rg_{\phi\phi}) = -r, \qquad \Gamma^\phi{}_{r\phi} = \Gamma^\phi{}_{\phi r} = \tfrac12g^{\phi\phi}\,\partial_rg_{\phi\phi} = \frac1r .
$$

The components of $\partial_x$ were found in [[general-relativity/tensors]]: $V^r = \cos\phi$, $V^\phi = -\sin\phi/r$. All four covariant derivatives vanish:

$$
\begin{aligned}
\nabla_rV^r &= \partial_r\cos\phi = 0, &
\nabla_rV^\phi &= \partial_r\Bigl(-\frac{\sin\phi}{r}\Bigr) + \frac1rV^\phi = \frac{\sin\phi}{r^2} - \frac{\sin\phi}{r^2} = 0,\\[6pt]
\nabla_\phi V^r &= -\sin\phi - rV^\phi = 0, &
\nabla_\phi V^\phi &= -\frac{\cos\phi}{r} + \frac1rV^r = 0 .
\end{aligned}
$$

The tensor $\nabla V$ vanishes in Cartesian coordinates, where $\Gamma = 0$ and the components are constant, so it had to vanish here as well.
:::
:::

For the sphere $\dd s^2 = a^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$ the same short calculation, with $\partial_\theta g_{\phi\phi} = 2a^2\sin\theta\cos\theta$, gives

$$
\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi{}_{\theta\phi} = \Gamma^\phi{}_{\phi\theta} = \cot\theta ,
$$ {#eq-sphere-gamma}

and all others zero. The radius cancels.

### Divergences without Christoffel symbols

::: proposition Divergence and d'Alembertian {#prop-divergence}
For a vector field $V$ and a function $f$,

$$
\nabla_\mu V^\mu = \frac{1}{\sqrt{-g}}\,\partial_\mu\bigl(\sqrt{-g}\,V^\mu\bigr), \qquad
\nabla_\mu\nabla^\mu f = \frac{1}{\sqrt{-g}}\,\partial_\mu\bigl(\sqrt{-g}\,g^{\mu\nu}\partial_\nu f\bigr) .
$$ {#eq-divergence}
:::

::: proof
By [[#eq-nabla-vector]] $\nabla_\mu V^\mu = \partial_\mu V^\mu + \Gamma^\mu{}_{\mu\lambda}V^\lambda$. In the contracted symbol two of the three terms cancel, because $g^{\mu\sigma}$ is symmetric:

$$
\Gamma^\mu{}_{\mu\lambda} = \tfrac12g^{\mu\sigma}\bigl(\partial_\mu g_{\sigma\lambda} + \partial_\lambda g_{\sigma\mu} - \partial_\sigma g_{\mu\lambda}\bigr) = \tfrac12g^{\mu\sigma}\partial_\lambda g_{\mu\sigma} .
$$

Jacobi's formula for the derivative of a determinant is $\partial_\lambda g = g\,g^{\mu\sigma}\partial_\lambda g_{\mu\sigma}$. Hence $\Gamma^\mu{}_{\mu\lambda} = \tfrac12\partial_\lambda\ln\abs g = \partial_\lambda\ln\sqrt{-g}$, and

$$
\nabla_\mu V^\mu = \partial_\mu V^\mu + \frac{\partial_\mu\sqrt{-g}}{\sqrt{-g}}\,V^\mu ,
$$

which is the first formula. Put $V^\mu = g^{\mu\nu}\partial_\nu f$ for the second.
:::

With the invariant volume element of [[general-relativity/tensors#eq-volume]], $\int\nabla_\mu V^\mu\sqrt{-g}\,\dd^4x = \int\partial_\mu(\sqrt{-g}\,V^\mu)\,\dd^4x$ is a surface integral. This is Gauss's theorem in curved spacetime. It turns $\nabla_\mu J^\mu = 0$ into the conservation of charge. In three-dimensional flat space, with $\sqrt g = r^2\sin\theta$, [[#eq-divergence]] reproduces the Laplacian in spherical coordinates without any drawing of small boxes ([[#exr-laplacian]]).

## Parallel transport {#transport}

A connection carries vectors along curves. Along a curve $x^\mu(\lambda)$ with tangent $\dot x^\mu$ only the derivative in the direction of the curve is needed.

::: definition Parallel transport {#def-parallel-transport}
The **covariant derivative along the curve** is

$$
\frac{DV^\mu}{\dd\lambda} = \dot x^\nu\nabla_\nu V^\mu = \deriv{V^\mu}{\lambda} + \Gamma^\mu{}_{\nu\sigma}\,\dot x^\nu V^\sigma .
$$ {#eq-transport}

A vector is **parallel transported** along the curve if $DV^\mu/\dd\lambda = 0$.
:::

This is a linear first-order differential equation, so an initial vector determines the transported vector at every later point. If $V$ and $W$ are both transported, then $\dd(g_{\mu\nu}V^\mu W^\nu)/\dd\lambda = 0$ by the product rule and $\nabla g = 0$. Lengths and angles are preserved, which is what we mean by moving a vector without changing it.

For a surface in ordinary space there is a picture. Move the vector along the surface as if in flat space, and after each small step remove the part that sticks out along the normal. Differentiation followed by projection onto the tangent plane is linear, obeys the product rule, is free of torsion and respects the metric of the surface, so by [[#thm-levi-civita]] it is the Levi-Civita derivative.

::: example Once round a circle of latitude {#ex-latitude}
A vector on a sphere of radius $a$ is carried once round the circle of colatitude $\theta_0$, towards the east. By how much has it turned when it comes back?
::: solution
Use $\phi$ as the parameter, so that $\dot\theta = 0$, $\dot\phi = 1$. With [[#eq-sphere-gamma]] the transport equations are

$$
\deriv{V^\theta}{\phi} = \sin\theta_0\cos\theta_0\,V^\phi, \qquad \deriv{V^\phi}{\phi} = -\cot\theta_0\,V^\theta .
$$

Take the components measured along unit vectors, $A = aV^\theta$ (southwards) and $B = a\sin\theta_0\,V^\phi$ (eastwards). Then $\dd A/\dd\phi = \cos\theta_0\,B$ and $\dd B/\dd\phi = -\cos\theta_0\,A$. A vector that starts pointing south, $A = V_0$, $B = 0$, becomes

$$
A = V_0\cos(\phi\cos\theta_0), \qquad B = -V_0\sin(\phi\cos\theta_0).
$$

Seen from outside the sphere, it has turned clockwise by $\phi\cos\theta_0$ relative to the local directions south and east. After one circuit the angle is $2\pi\cos\theta_0$ clockwise, which is the same final direction as

$$
\alpha = 2\pi(1 - \cos\theta_0)
$$ {#eq-holonomy}

anticlockwise, the sense in which the loop was traversed round the north pole. The cap inside the loop has the area $2\pi a^2(1 - \cos\theta_0)$, so $\alpha$ is the enclosed area divided by $a^2$. On the equator $\alpha = 2\pi$ and the vector returns unchanged, as it must on a great circle. Near the pole $\alpha \to 0$: the small cap is nearly flat.
:::
:::

The rotation acquired round a closed loop is the **holonomy** of the loop. That it is not zero is the clearest sign of curvature, and [[general-relativity/curvature]] turns it into a tensor.

::: widget transport
loop: latitude
theta: 50
caption: A tangent vector is carried once round a circle of latitude, here at colatitude $50^\circ$, the 40th parallel, where $\alpha = 2\pi(1 - \cos50^\circ) = 129^\circ$. Compare the final vector with the initial one, then change the size of the loop. Close to the pole the vector hardly turns; at colatitude $60^\circ$ it comes back reversed. The angle depends only on the area enclosed.
:::

::: example Foucault's pendulum {#ex-foucault}
In 1851 Léon Foucault hung a pendulum in the Panthéon in Paris, at latitude $48.846^\circ$. Treat the horizontal direction of the swing as a parallel transported vector and find how long its plane takes to turn once relative to the floor.
::: solution
In a frame that does not rotate with the Earth, the point of suspension is carried round the circle of latitude once in a sidereal day of $23.934\,\mathrm{h}$. Gravity and the tension of the wire act in the vertical plane of the swing. They cannot turn that plane about the local vertical, and the only change of the swing direction is the part along the vertical that keeps it horizontal. This is the projection rule above, so the direction is parallel transported.

By [[#ex-latitude]], relative to the local directions south and east, the swing turns clockwise at the rate $\cos\theta_0 = \sin48.846^\circ = 0.7530$ turns per sidereal day: $271^\circ$ in one day. A full turn takes

$$
\frac{23.934\,\mathrm{h}}{0.7530} = 31.8\,\mathrm{h},
$$

as is observed. After one sidereal day the pendulum is back at the same place in the non-rotating frame with its plane turned by $360^\circ - 271^\circ = 89^\circ$. That angle, in radians, is the solid angle of the cap north of Paris. No force has turned the pendulum; the Earth is curved.
:::
:::

::: quiz
A vector starts at the north pole of a sphere. It is carried down a meridian to the equator, a quarter of the way round the equator, and back up to the pole, always by parallel transport. By what angle has it turned?
- [ ] $0^\circ$, because every side of the triangle is a great circle
- [ ] $45^\circ$
- [x] $90^\circ$
- [ ] $180^\circ$
::: solution
The triangle has three right angles and covers one eighth of the sphere, an area of $4\pi a^2/8 = \tfrac12\pi a^2$. The angle is area$/a^2 = \pi/2$. You can follow it by hand. Start with the vector along the first meridian. It points south on reaching the equator, continues to point south during the trip along the equator, and is carried back along the second meridian pointing away from the pole. At the pole it lies along the second meridian, $90^\circ$ from where it started.
:::
:::

## Geodesics {#geodesics}

What is a straight line in a space without Cartesian coordinates? Two characterisations of ordinary straight lines can be carried over. A straight line keeps its direction. And a straight line has extremal length. In spacetime both lead to the same curves.

If a curve keeps its direction, its tangent vector is parallel transported along it:

$$
\frac{D\dot x^\mu}{\dd\lambda} = \frac{\dd^2x^\mu}{\dd\lambda^2} + \Gamma^\mu{}_{\alpha\beta}\,\deriv{x^\alpha}{\lambda}\,\deriv{x^\beta}{\lambda} = 0 .
$$ {#eq-geodesic}

This is the **geodesic equation**. Given an event and a starting tangent vector it has exactly one solution. The norm $g_{\mu\nu}\dot x^\mu\dot x^\nu$ is constant along the solution, so a geodesic that starts timelike, null or spacelike stays so.

The equation also fixes the parameter. If $\lambda$ is replaced by $\sigma(\lambda)$, the chain rule turns [[#eq-geodesic]] into

$$
\frac{\dd^2x^\mu}{\dd\sigma^2} + \Gamma^\mu{}_{\alpha\beta}\,\deriv{x^\alpha}{\sigma}\,\deriv{x^\beta}{\sigma} = \kappa\,\deriv{x^\mu}{\sigma}, \qquad \kappa = -\frac{\dd^2\sigma/\dd\lambda^2}{(\dd\sigma/\dd\lambda)^2} .
$$ {#eq-nonaffine}

The path is the same, but the velocity now changes in length along itself. A parameter for which the right side vanishes is called **affine**, and by the formula for $\kappa$ any two affine parameters are related by $\sigma = a\lambda + b$. For a timelike geodesic proper time is affine, because the norm of $u^\mu$ is constant. A light ray has no proper time, but it does have affine parameters. The usual choice makes $p^\mu = \dd x^\mu/\dd\lambda$ its four-momentum.

::: theorem Geodesics extremise proper time {#thm-extremal}
Let a timelike curve join two events. Its proper time $\tau = \frac1c\int\sqrt{-g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\sigma$ is stationary under all small variations that keep the end events fixed if and only if the curve, parametrised by proper time, satisfies the geodesic equation [[#eq-geodesic]] with the Christoffel symbols [[#eq-christoffel]].
:::

::: proof
The proper time is stationary if and only if the Euler–Lagrange equations hold for $L(x, \dot x) = \sqrt{-g_{\mu\nu}(x)\,\dot x^\mu\dot x^\nu}$. The two derivatives are

$$
\pdv{L}{\dot x^\rho} = -\frac{g_{\rho\nu}\dot x^\nu}{L}, \qquad \pdv{L}{x^\rho} = -\frac{1}{2L}\,\partial_\rho g_{\mu\nu}\,\dot x^\mu\dot x^\nu .
$$

The integral does not depend on the parameter, so the equations hold for one parameter if and only if they hold for all. Choose $\sigma = \tau$ on the curve in question. Then $L = c$ is constant along it and can be taken out of the derivative $\dd/\dd\tau$. The equations become

$$
\deriv{}{\tau}\bigl(g_{\rho\nu}\dot x^\nu\bigr) = \tfrac12\,\partial_\rho g_{\mu\nu}\,\dot x^\mu\dot x^\nu .
$$ {#eq-geodesic-lower}

Carry out the derivative on the left: $g_{\rho\nu}\ddot x^\nu + \partial_\mu g_{\rho\nu}\,\dot x^\mu\dot x^\nu$. In the second term only the part symmetric in $\mu\nu$ contributes, so

$$
g_{\rho\nu}\ddot x^\nu + \tfrac12\bigl(\partial_\mu g_{\rho\nu} + \partial_\nu g_{\rho\mu} - \partial_\rho g_{\mu\nu}\bigr)\dot x^\mu\dot x^\nu = 0 .
$$

Multiply by $g^{\lambda\rho}$. The bracket becomes $\Gamma^\lambda{}_{\mu\nu}$, and this is [[#eq-geodesic]]. Every step can be reversed.
:::

So the two notions agree, provided the connection is the Levi-Civita one. It follows that a freely falling body, whose motion extremises proper time by the [[gravitation/equivalence#def-geodesic|principle of free fall]], obeys [[#eq-geodesic]]. Between nearby events the proper time of the geodesic is a maximum. Over long distances it may be only stationary, for the same reason that the long way round a great circle is a geodesic but not the shortest path.

The proof contains a practical gift. [[#eq-geodesic-lower]] is also the Euler–Lagrange equation of the simpler function

$$
K = \tfrac12\,g_{\mu\nu}\,\dot x^\mu\dot x^\nu
$$ {#eq-lagrangian-k}

with an affine parameter. It has no square root, and it works for null geodesics too. Writing out these equations is usually the fastest way to *find* the Christoffel symbols: compare with [[#eq-geodesic]] and read them off, remembering that each off-diagonal symbol occurs twice in the sum.

::: example The Schwarzschild connection from a Lagrangian {#ex-schwarzschild-gamma}
Find the Christoffel symbols of $\dd s^2 = -f(r)\,(\dd x^0)^2 + \dd r^2/f(r) + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$, and specialise to $f = 1 - r_s/r$.
::: solution
The Lagrangian is $K = \tfrac12\bigl(-f(\dot x^0)^2 + \dot r^2/f + r^2\dot\theta^2 + r^2\sin^2\theta\,\dot\phi^2\bigr)$. Write $f' = \dd f/\dd r$. The four Euler–Lagrange equations, solved for the second derivatives, are

$$
\begin{aligned}
\ddot x^0 + \frac{f'}{f}\,\dot r\dot x^0 &= 0, &
\ddot r + \tfrac12ff'(\dot x^0)^2 - \frac{f'}{2f}\,\dot r^2 - rf\,\dot\theta^2 - rf\sin^2\theta\,\dot\phi^2 &= 0,\\[6pt]
\ddot\theta + \frac2r\,\dot r\dot\theta - \sin\theta\cos\theta\,\dot\phi^2 &= 0, &
\ddot\phi + \frac2r\,\dot r\dot\phi + 2\cot\theta\,\dot\theta\dot\phi &= 0 .
\end{aligned}
$$

For the second one, the terms come from $\dd(\dot r/f)/\dd\lambda = \ddot r/f - f'\dot r^2/f^2$ on the left and $\partial K/\partial r = -\tfrac12f'(\dot x^0)^2 - \tfrac12f'\dot r^2/f^2 + r\dot\theta^2 + r\sin^2\theta\,\dot\phi^2$ on the right. Reading off,

$$
\begin{gathered}
\Gamma^0{}_{0r} = \frac{f'}{2f}, \quad \Gamma^r{}_{00} = \tfrac12ff', \quad \Gamma^r{}_{rr} = -\frac{f'}{2f}, \quad \Gamma^r{}_{\theta\theta} = -rf, \quad \Gamma^r{}_{\phi\phi} = -rf\sin^2\theta,\\[6pt]
\Gamma^\theta{}_{r\theta} = \Gamma^\phi{}_{r\phi} = \frac1r, \quad \Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \quad \Gamma^\phi{}_{\theta\phi} = \cot\theta .
\end{gathered}
$$ {#eq-schwarzschild-gamma}

For the Schwarzschild metric $f' = r_s/r^2$, so for instance $\Gamma^r{}_{00} = r_sf/(2r^2) = GMf/(c^2r^2)$. Nine symbols came out of four lines of calculus. The formula [[#eq-christoffel]] would have asked for forty separate evaluations.
:::
:::

The equations also contain the opening question. On the sphere, by [[#eq-sphere-gamma]], a curve of constant $\theta$ has $D\dot\theta/\dd\lambda = -\sin\theta\cos\theta\,\dot\phi^2$, which vanishes only on the equator. A circle of latitude is not a geodesic. Every great circle is one, because the axes can be chosen to make it the equator.

::: widget plot
f: atan(tan(b*pi/180)*sin(x))*180/pi; b
x: -pi, pi
y: -90, 90
sliders: b=40:0:85:1
piticks: true
labels: \text{great circle}; \text{circle of latitude that it touches}
caption: The globe on a plain map, longitude (in radians) across and latitude (in degrees) up. The curve is the great circle that reaches the latitude $b$, its highest, at longitude $\pi/2$. It is straight on the globe and curved on the map; the circle of latitude is straight on the map and curved on the globe. Raise $b$ towards $85^\circ$: a path that passes close to the pole looks like a wild swerve on the map, and the aircraft on it never turns.
:::

## Acceleration and free fall {#acceleration}

::: definition Four-acceleration {#def-acceleration}
The **four-acceleration** of a worldline with four-velocity $u^\mu$ is

$$
a^\mu = \frac{Du^\mu}{\dd\tau} = u^\nu\nabla_\nu u^\mu = \deriv{u^\mu}{\tau} + \Gamma^\mu{}_{\alpha\beta}u^\alpha u^\beta .
$$ {#eq-acceleration}
:::

Differentiating $u\cdot u = -c^2$ gives $a\cdot u = 0$. In the observer's own frame $a$ is therefore purely spatial, and its length $\abs a = \sqrt{a_\mu a^\mu}$ is the reading of an accelerometer that the observer carries. A body on which only gravity acts has $a^\mu = 0$. You, sitting in a chair, do not.

::: example Turning aircraft and hovering rockets {#ex-hover}
(a) Verify the acceleration of the airliner in the introduction. (b) Find the acceleration felt by an observer at rest at radius $r$ in the Schwarzschild geometry, and evaluate it at $r = 1.01\,r_s$ for the black hole Sagittarius A*, of $4.3\times 10^{6}$ solar masses.
::: solution
(a) On a sphere of radius $a$ the aircraft has $\dot\theta = 0$ and $\dot\phi = v/(a\sin\theta)$, with time as the parameter. Both are constant, so only the $\Gamma$ term contributes: $D\dot\theta/\dd t = -\sin\theta\cos\theta\,\dot\phi^2$, pointing to smaller $\theta$, northwards. Its magnitude is

$$
a\sin\theta\cos\theta\,\dot\phi^2 = \frac{v^2\cot\theta}{a} = \frac{250^2\times\tan40^\circ}{6.371\times 10^{6}} = 8.2\times 10^{-3}\,\mathrm{m/s^2} .
$$

The bank angle is this divided by $g$, $8.4\times 10^{-4}\,\mathrm{rad} = 0.048^\circ$.

(b) An observer at rest has $u^0 = c/\sqrt f$, constant, and no other component. By [[#eq-schwarzschild-gamma]] the only nonzero component of the acceleration is

$$
a^r = \Gamma^r{}_{00}\,(u^0)^2 = \tfrac12ff'\cdot\frac{c^2}{f} = \tfrac12c^2f' = \frac{GM}{r^2} .
$$

The length is $\abs a = \sqrt{g_{rr}}\,a^r$, so

$$
\abs a = \frac{GM}{r^2}\Bigl(1 - \frac{r_s}{r}\Bigr)^{-1/2} .
$$ {#eq-hover}

It points outwards: the rocket pushes away from the hole. Far away this is Newton's $GM/r^2$. At the horizon it is infinite, and nothing can hover there. For Sagittarius A* $r_s = 1.270\times 10^{10}\,\mathrm{m}$. At $1.01\,r_s$ the Newtonian factor is $GM/r^2 = 3.47\times 10^{6}\,\mathrm{m/s^2}$ and $f^{-1/2} = 10.05$, so $\abs a = 3.49\times 10^{7}\,\mathrm{m/s^2}$, or $3.6$ million $g$. An observer in free fall at the same place feels nothing.
:::
:::

The geodesic equation must contain Newton's law. Take a static, weak field, $g_{00} = -(1 + 2\Phi/c^2)$ with $\abs\Phi \ll c^2$ and other components close to those of $\eta$, and a slow particle, $\abs{\dd x^i/\dd\tau} \ll c$. In the sum $\Gamma^i{}_{\alpha\beta}u^\alpha u^\beta$ the term with $u^0u^0 \approx c^2$ dominates. As the metric does not depend on time, $\Gamma^i{}_{00} = \tfrac12g^{ij}(-\partial_jg_{00}) \approx \partial_i\Phi/c^2$, and to leading order $\dd\tau = \dd t$. The equation of motion becomes

$$
\frac{\dd^2x^i}{\dd t^2} = -c^2\,\Gamma^i{}_{00} = -\partial_i\Phi .
$$ {#eq-newton-geodesic}

Mass has dropped out: free fall is universal because it is geometry. Only $g_{00}$ matters for slow bodies. The spatial part of the metric enters with $v^2/c^2$ and can be seen only with light or fast particles. The same result was obtained from the action in [[gravitation/equivalence#thm-newton-limit|the gravitation course]].

::: quiz
At an event on the floor of your room, all Christoffel symbols vanish in the coordinates of a lift that has just started to fall freely past it. What follows?
- [ ] Spacetime is flat at that event.
- [ ] Your four-acceleration is zero at that event.
- [x] A body released there moves, for a moment, without coordinate acceleration in the coordinates of the lift.
- [ ] The Christoffel symbols vanish in the coordinates of the room as well.
::: solution
With $\Gamma = 0$ the geodesic equation reads $\dd^2x^\mu/\dd\tau^2 = 0$ at the event, so freely falling bodies have no coordinate acceleration there. Nothing follows about curvature, which involves derivatives of $\Gamma$. Your acceleration is a vector, not zero in any coordinates: in the lift's coordinates it is $\dd u^\mu/\dd\tau$, the upward acceleration of the floor. In the coordinates of the room $\Gamma^z{}_{tt} \neq 0$, since $\Gamma$ is not a tensor.
:::
:::

## Symmetries and conserved quantities {#killing}

The geodesic equation is four coupled second-order equations. In mechanics one solves such systems with conservation laws, and conservation laws come from symmetries. A symmetry of spacetime is a motion of the points that leaves the metric as it was.

Shift every point a little along a vector field, $x'^\mu = x^\mu + \varepsilon\,\xi^\mu(x)$. Distances are preserved if the interval between two shifted points, computed with the metric at the shifted place, is equal to the original interval:

$$
g_{\alpha\beta}(x')\,\pdv{x'^\alpha}{x^\mu}\,\pdv{x'^\beta}{x^\nu} = g_{\mu\nu}(x) .
$$

To first order in $\varepsilon$, with $g_{\alpha\beta}(x') = g_{\alpha\beta} + \varepsilon\,\xi^\lambda\partial_\lambda g_{\alpha\beta}$, this is

$$
\xi^\lambda\partial_\lambda g_{\mu\nu} + g_{\lambda\nu}\,\partial_\mu\xi^\lambda + g_{\mu\lambda}\,\partial_\nu\xi^\lambda = 0 .
$$ {#eq-killing-lie}

The left side is equal to $\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu$. Indeed, by [[#eq-nabla-form]] and [[#eq-christoffel]],

$$
\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu = \partial_\mu(g_{\nu\lambda}\xi^\lambda) + \partial_\nu(g_{\mu\lambda}\xi^\lambda) - \xi^\lambda\bigl(\partial_\mu g_{\lambda\nu} + \partial_\nu g_{\lambda\mu} - \partial_\lambda g_{\mu\nu}\bigr) ,
$$

and the derivatives of the metric cancel except for the last.

::: definition Killing vector {#def-killing}
A **Killing vector** is a vector field $\xi$ that satisfies **Killing's equation**

$$
\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu = 0 .
$$ {#eq-killing}
:::

One case can be seen without calculation. If no component of the metric depends on one of the coordinates, say $x^1$, then $\xi = \partial_1$, with constant components, solves [[#eq-killing-lie]]. The Schwarzschild metric does not contain $t$ or $\phi$, so $\partial_0$ and $\partial_\phi$ are Killing vectors.

::: theorem Conservation along geodesics {#thm-killing-conserved}
Let $\xi$ be a Killing vector and $p^\mu = \dd x^\mu/\dd\lambda$ the tangent of an affinely parametrised geodesic, timelike, null or spacelike. Then $\xi_\mu p^\mu$ is constant along the geodesic.
:::

::: proof
Along the curve

$$
\deriv{}{\lambda}(\xi_\nu p^\nu) = p^\mu\nabla_\mu(\xi_\nu p^\nu) = p^\mu p^\nu\nabla_\mu\xi_\nu + \xi_\nu\,p^\mu\nabla_\mu p^\nu .
$$

The second term vanishes by the geodesic equation. In the first, $p^\mu p^\nu$ is symmetric, so only the symmetric part of $\nabla_\mu\xi_\nu$ contributes, and that is zero by [[#eq-killing]].
:::

This is Noether's theorem for free particles. For the Schwarzschild metric the two symmetries give, for a particle with four-velocity $u$, the constants

$$
e = -\frac{\partial_0\cdot u}{c} = \Bigl(1 - \frac{r_s}{r}\Bigr)\deriv{t}{\tau} , \qquad \ell = \partial_\phi\cdot u = r^2\sin^2\theta\,\deriv{\phi}{\tau} .
$$ {#eq-e-and-l}

In the equatorial plane they are the constants of [[gravitation/schwarzschild#eq-constants|the gravitation course]], now without reference to a Lagrangian. The remaining spherical symmetry shows that the motion is planar. Besides $\partial_\phi$ there are two more rotational Killing vectors, given in [[#prop-killing-sphere]]. Choose the axes so that the particle starts in the plane $\theta = \pi/2$ with a velocity in that plane. Then the two other constants of the motion are zero at the start and remain zero:

$$
-\sin\phi\,\dot\theta - \sin\theta\cos\theta\cos\phi\,\dot\phi = 0, \qquad \cos\phi\,\dot\theta - \sin\theta\cos\theta\sin\phi\,\dot\phi = 0 .
$$

Multiply the first by $-\sin\phi$, the second by $\cos\phi$, and add: $\dot\theta = 0$ at all times. Together with $u\cdot u = -c^2$ the three constants $e$, $\ell$ and the plane reduce four second-order equations to one first-order equation for $r(\tau)$.

::: widget grorbit
mode: particle
L: 4.2
r: 20
caption: A particle in the Schwarzschild geometry, with $\ell = 4.2\,GM/c$, starting from a turning point at $r = 20\,GM/c^2$. The effective potential has no other input than the constants $e$ and $\ell$. The orbit runs between $r = 20$ and $r = 10.3$, where the effective potential equals the energy. Because $r^2\,\mathrm{d}\phi/\mathrm{d}\tau$ is conserved, the particle sweeps through $\phi$ almost four times faster at the inner turning point than at the outer. One radial period takes $482^\circ$ and not $360^\circ$, so the orbit does not close. Lower the angular momentum and see when the inner turning point disappears.
:::

::: example The redshift from a Killing vector {#ex-redshift}
A photon travels between two static observers in the Schwarzschild geometry. Derive the exact redshift without following wave crests.
::: solution
Let $p$ be the four-momentum of the photon, with an affine parameter. By [[#thm-killing-conserved]] $-\partial_0\cdot p$ is the same at both ends. A static observer has the four-velocity $u = (c/\sqrt f)\,\partial_0$ and measures, by the energy formula of [[general-relativity/tensors]],

$$
h\nu = -p\cdot u = \frac{c}{\sqrt{f(r)}}\,\bigl(-\partial_0\cdot p\bigr) .
$$

So $\nu\sqrt{f(r)}$ is the same for all static observers along the ray, whether the ray is radial or not:

$$
\frac{\nu_{\mathrm{rec}}}{\nu_{\mathrm{em}}} = \sqrt{\frac{f(r_{\mathrm{em}})}{f(r_{\mathrm{rec}})}} = \sqrt{\frac{1 - r_s/r_{\mathrm{em}}}{1 - r_s/r_{\mathrm{rec}}}} .
$$

This is [[gravitation/schwarzschild#eq-exact-redshift|the exact redshift formula of the gravitation course]]. The factor $\sqrt f = \sqrt{-\partial_0\cdot\partial_0}$ is the length of the Killing vector. The photon keeps its conserved energy; it is the clocks that differ.
:::
:::

How many symmetries can a space have? Flat space and the sphere give the answer.

::: proposition Killing vectors of flat spacetime and of the sphere {#prop-killing-sphere}
In inertial coordinates of flat spacetime every Killing vector has the form

$$
\xi_\mu = a_\mu + b_{\mu\nu}x^\nu, \qquad b_{\mu\nu} = -b_{\nu\mu},
$$ {#eq-killing-flat}

with constant $a_\mu$ and $b_{\mu\nu}$: four translations and six Lorentz transformations, ten in all. The Killing vectors of the sphere are the combinations, with constant coefficients, of the three rotations

$$
L_x = -\sin\phi\,\partial_\theta - \cot\theta\cos\phi\,\partial_\phi, \qquad
L_y = \cos\phi\,\partial_\theta - \cot\theta\sin\phi\,\partial_\phi, \qquad
L_z = \partial_\phi .
$$ {#eq-killing-sphere}
:::

::: proof
*Flat spacetime.* Killing's equation is $\partial_\mu\xi_\nu = -\partial_\nu\xi_\mu$. Let $D_{\lambda\mu\nu} = \partial_\lambda\partial_\mu\xi_\nu$. It is symmetric in the first two indices and antisymmetric in the last two. Use the two properties alternately:

$$
D_{\lambda\mu\nu} = -D_{\lambda\nu\mu} = -D_{\nu\lambda\mu} = D_{\nu\mu\lambda} = D_{\mu\nu\lambda} = -D_{\mu\lambda\nu} = -D_{\lambda\mu\nu} .
$$

So all second derivatives vanish and $\xi_\mu$ is linear in the coordinates. Killing's equation then says that the coefficients $b_{\mu\nu}$ are antisymmetric.

*Sphere.* With $g_{\theta\theta} = a^2$ and $g_{\phi\phi} = a^2\sin^2\theta$ the three components of [[#eq-killing-lie]] are

$$
\partial_\theta\xi^\theta = 0, \qquad \partial_\phi\xi^\phi + \cot\theta\,\xi^\theta = 0, \qquad \partial_\phi\xi^\theta + \sin^2\theta\,\partial_\theta\xi^\phi = 0 .
$$

The first gives $\xi^\theta = F(\phi)$. The third gives $\partial_\theta\xi^\phi = -F'(\phi)/\sin^2\theta$, so $\xi^\phi = F'(\phi)\cot\theta + H(\phi)$. Insert this in the second: $(F'' + F)\cot\theta + H' = 0$ for all $\theta$, hence $F'' = -F$ and $H' = 0$. Therefore $F = -A\sin\phi + B\cos\phi$ and $H = C$, which is $\xi = AL_x + BL_y + CL_z$.
:::

An $n$-dimensional space has at most $\tfrac12n(n+1)$ independent Killing vectors ([[general-relativity/curvature]] shows why): $3$ for a surface and $10$ for a spacetime. The sphere and Minkowski space reach the maximum. Most spacetimes have none.

::: example How far north does the flight go? {#ex-clairaut}
The great circle from Beijing (latitude $40.08^\circ$ N) to Los Angeles ($33.94^\circ$ N) leaves Beijing in the direction $42.8^\circ$ east of north. What is the highest latitude on the route?
::: solution
Along a geodesic on the sphere with unit speed, the conserved quantity of $\partial_\phi$ is $g_{\phi\phi}\dot\phi = a^2\sin^2\theta\,\dot\phi$. The eastward component of the unit tangent is $a\sin\theta\,\dot\phi = \sin\psi$, where $\psi$ is the direction measured from north. So

$$
\sin\theta\,\sin\psi = \cos(\text{latitude})\,\sin\psi = \text{constant} .
$$ {#eq-clairaut}

This is **Clairaut's relation**. At the northernmost point the path runs due east, $\sin\psi = 1$. Therefore

$$
\cos\lambda_{\max} = \cos40.08^\circ\,\sin42.8^\circ = 0.7651\times 0.6794 = 0.5198, \qquad \lambda_{\max} = 58.7^\circ .
$$

The route climbs from $40^\circ$ to $58.7^\circ$ N over the Bering Sea before it descends to Los Angeles, and its length of $10\,040\,\mathrm{km}$ is the shortest possible. One conserved quantity has replaced the solution of the differential equation.
:::
:::

::: application Killing vectors where there seem to be none
A galaxy or a pair of merging black holes has no exact symmetry, but far from it the metric approaches the flat one, whose ten Killing vectors define the total energy, momentum and angular momentum of the system. An expanding universe filled with matter has no timelike Killing vector at all, so nothing keeps the energy of a photon constant along its path: its wavelength grows with the scale factor. If the universe is uniform, it does have six spatial ones, and [[#exr-peculiar]] uses one of them to find how a moving galaxy slows down. [[general-relativity/cosmological-spacetimes]] starts from these six.
:::

::: history Straight lines, from map-making to relativity
Alexis Clairaut found the relation [[#eq-clairaut]] in 1733, in a paper prompted by the Cassini survey of France. Elwin Bruno Christoffel introduced his symbols in 1869, in a paper on when two quadratic differential forms can be transformed into each other. Gregorio Ricci-Curbastro made covariant differentiation into a systematic calculus in the following decades. Wilhelm Killing published the equation for infinitesimal motions of a space in 1892, in the course of his work on the foundations of geometry. Oddly, the geometric meaning came last. Tullio Levi-Civita described parallel transport only in 1917, after Einstein's theory was finished and prompted by it; Hermann Weyl freed the idea of a connection from the metric in 1918. Einstein himself had struggled with the choice of variables: in the first of his papers of November 1915 he called it a prejudice that he had taken the derivatives of the metric, and not the Christoffel symbols, as the components of the gravitational field.
:::

## Where this leads {#leads}

Covariant derivatives do not commute. The failure of $\nabla_\mu\nabla_\nu V^\rho$ to be symmetric in $\mu$ and $\nu$, and the holonomy of [[#ex-latitude]], are two views of one tensor, the subject of [[general-relativity/curvature]]. The divergence formula and $\nabla_\mu$ in place of $\partial_\mu$ turn the conservation laws of fluids and fields into $\nabla_\mu T^{\mu\nu} = 0$ in [[general-relativity/einstein-equation]]. The connection [[#eq-schwarzschild-gamma]] with a general function $f$ will be used again for stars and charged black holes in [[general-relativity/spherical-spacetimes]]. And Killing vectors return whenever a horizon does: the surface gravity in [[general-relativity/horizons]] is defined by one, and the energy that can be extracted from a rotating black hole in [[general-relativity/rotating-black-holes]] rests on the fact that $\partial_0$ can become spacelike.

::: summary
- Partial derivatives of tensor components are not tensors. The covariant derivative corrects them: $\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu{}_{\mu\lambda}V^\lambda$, with a minus sign for lower indices.
- A metric has exactly one torsion-free, metric-compatible connection, with $\Gamma^\rho{}_{\mu\nu} = \tfrac12g^{\rho\sigma}(\partial_\mu g_{\sigma\nu} + \partial_\nu g_{\sigma\mu} - \partial_\sigma g_{\mu\nu})$. The symbols are not a tensor and vanish at an event in local inertial coordinates.
- $\nabla_\mu V^\mu = \partial_\mu(\sqrt{-g}\,V^\mu)/\sqrt{-g}$ needs no Christoffel symbols.
- Parallel transport preserves lengths and angles. Round a closed loop on a sphere a vector turns by the enclosed area divided by $a^2$.
- Geodesics transport their own tangent vector and extremise proper time. The Lagrangian $\tfrac12g_{\mu\nu}\dot x^\mu\dot x^\nu$ gives the equations and the $\Gamma$'s.
- An accelerometer reads the length of $a^\mu = u^\nu\nabla_\nu u^\mu$. It is zero in free fall and $GM/(r^2\sqrt{1 - r_s/r})$ for an observer at rest outside a mass.
- For slow motion in a weak static field the geodesic equation is $\ddot{\mathbf x} = -\nabla\Phi$, from $g_{00}$ alone.
- A Killing vector satisfies $\nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu = 0$, and $\xi\cdot p$ is conserved along geodesics.
:::

## Exercises {#exercises}

::: exercise Centrifugal and Coriolis terms {level=1}
A particle moves in the plane along $r(t)$, $\phi(t)$. Use the Christoffel symbols of [[#ex-polar]] to write down the components $D\dot r/\dd t$ and $D\dot\phi/\dd t$ of its acceleration. What is the component of the acceleration measured along the unit vector in the $\phi$ direction?
::: solution
With $\Gamma^r{}_{\phi\phi} = -r$ and $\Gamma^\phi{}_{r\phi} = 1/r$, which occurs twice in the sum,

$$
\frac{D\dot r}{\dd t} = \ddot r - r\dot\phi^2, \qquad \frac{D\dot\phi}{\dd t} = \ddot\phi + \frac2r\,\dot r\dot\phi .
$$

These are the centripetal and the Coriolis terms of elementary mechanics. The second component belongs to the basis vector $\partial_\phi$, which has length $r$. The measured component is therefore $r\ddot\phi + 2\dot r\dot\phi$.
:::
:::

::: exercise Standing on a neutron star {level=1 check="1.59e12"}
Find the reading, in $\mathrm{m/s^2}$ to three significant figures, of an accelerometer at rest on the surface of a neutron star with mass $1.40\,M_\odot$ and radius $12.0\,\mathrm{km}$.
::: solution
From [[#eq-hover]] with $GM = 1.40\times 1.327124\times 10^{20} = 1.858\times 10^{20}\,\mathrm{m^3/s^2}$ and $r_s = 4.135\,\mathrm{km}$,

$$
\frac{GM}{r^2} = \frac{1.858\times 10^{20}}{(1.20\times 10^{4})^2} = 1.290\times 10^{12}\,\mathrm{m/s^2}, \qquad \Bigl(1 - \frac{4.135}{12.0}\Bigr)^{-1/2} = 1.235 ,
$$

so $\abs a = 1.59\times 10^{12}\,\mathrm{m/s^2}$. The relativistic factor adds $24\%$ to Newton's value.
:::
:::

::: exercise Transport round the thirtieth parallel {level=1 check="pi"}
A vector is parallel transported once round the parallel of latitude $30^\circ$ N. By what angle, in radians between $0$ and $2\pi$, has it turned when it returns?
::: solution
The colatitude is $\theta_0 = 60^\circ$. By [[#eq-holonomy]] $\alpha = 2\pi(1 - \cos60^\circ) = \pi$. The vector comes back pointing the opposite way. As a check, the cap north of latitude $30^\circ$ has the area $2\pi a^2(1 - \tfrac12) = \pi a^2$, a quarter of the sphere.
:::
:::

::: exercise Laplacians without boxes {level=2 #exr-laplacian}
(a) Use [[#eq-divergence]] to find the Laplacian in spherical coordinates of flat three-dimensional space. (b) Show that a static, spherically symmetric solution of $\nabla_\mu\nabla^\mu\psi = 0$ outside a Schwarzschild black hole is $\psi = A + B\ln(1 - r_s/r)$, and that it is Coulomb-like far away.
::: solution
(a) The metric is $\diag(1, r^2, r^2\sin^2\theta)$ with $\sqrt g = r^2\sin\theta$, so

$$
\nabla^2f = \frac{1}{r^2}\,\partial_r(r^2\partial_rf) + \frac{1}{r^2\sin\theta}\,\partial_\theta(\sin\theta\,\partial_\theta f) + \frac{1}{r^2\sin^2\theta}\,\partial_\phi^2f .
$$

(b) Now $\sqrt{-g} = r^2\sin\theta$ again, but $g^{rr} = f(r) = 1 - r_s/r$. For $\psi(r)$ the equation is $\partial_r(r^2f\,\partial_r\psi) = 0$, so

$$
\deriv\psi r = \frac{C}{r^2(1 - r_s/r)} = \frac{C}{r_s}\,\deriv{}{r}\ln\Bigl(1 - \frac{r_s}{r}\Bigr) ,
$$

and $\psi = A + B\ln(1 - r_s/r)$ with $B = C/r_s$. For $r \gg r_s$, $\ln(1 - r_s/r) \approx -r_s/r$. The logarithm diverges at the horizon, so a static, spherically symmetric scalar field of this kind cannot surround a black hole smoothly unless it is constant.
:::
:::

::: exercise A charge in curved space {level=2}
(a) Show that for an antisymmetric tensor $\nabla_\mu F^{\nu\mu} = \frac{1}{\sqrt{-g}}\,\partial_\mu(\sqrt{-g}\,F^{\nu\mu})$. (b) A non-rotating star carries a small charge $Q$, spread evenly over it. Outside the star, solve the vacuum Maxwell equation $\nabla_\mu F^{0\mu} = 0$ for a radial field in the Schwarzschild metric. What field does a static observer measure?
::: solution
(a) By the rule for upper indices,

$$
\nabla_\mu F^{\nu\mu} = \partial_\mu F^{\nu\mu} + \Gamma^\nu{}_{\mu\lambda}F^{\lambda\mu} + \Gamma^\mu{}_{\mu\lambda}F^{\nu\lambda} .
$$

The middle term is a symmetric array contracted with an antisymmetric one, hence zero. In the last, $\Gamma^\mu{}_{\mu\lambda} = \partial_\lambda\ln\sqrt{-g}$ from the proof of [[#prop-divergence]]. The two remaining terms combine to the stated formula.

(b) The only component is $F^{0r}(r)$, and $\sqrt{-g} = r^2\sin\theta$. So $\partial_r(r^2F^{0r}) = 0$ and $F^{0r} = k/r^2$. In the static orthonormal frame the measured component is $F^{(0)(1)} = \sqrt{-g_{00}}\sqrt{g_{rr}}\,F^{0r} = \sqrt f\cdot\frac{1}{\sqrt f}\,F^{0r} = F^{0r}$, and in our signature $F^{(0)(1)} = E/c$. Far away the field must be Coulomb's, so

$$
E = \frac{Q}{4\pi\varepsilon_0r^2}
$$

exactly, at every $r$ outside. This is Gauss's law: the areal radius is defined so that a sphere has the area $4\pi r^2$, and flux is charge divided by $\varepsilon_0$.
:::
:::

::: exercise A galaxy slows down {level=2 #exr-peculiar check="1200"}
In an expanding universe with flat space the metric is $\dd s^2 = -c^2\dd t^2 + a(t)^2(\dd x^2 + \dd y^2 + \dd z^2)$, with $a = 1$ today. A galaxy moves today at $600\,\mathrm{km/s}$ relative to the comoving observers around it, and has been in free fall all the time. What was its speed, in $\mathrm{km/s}$, when the universe had half its present size?
::: hint
Which Killing vector is there? Relate the conserved quantity to the speed measured by a comoving observer.
:::
::: solution
Nothing depends on $x$, so $\partial_x$ is a Killing vector and $\partial_x\cdot u = a^2\,\dd x/\dd\tau$ is conserved for motion along $x$. A comoving observer measures the distance $a\,\dd x$ in the time $\dd t$, so the measured speed is $v = a\,\dd x/\dd t$ and $a\,\dd x/\dd\tau = \gamma v$. The conserved quantity is $a\gamma v$: **momentum falls as $1/a$**. For $v \ll c$ this gives $v \propto 1/a$, and at $a = 1/2$ the speed was $1200\,\mathrm{km/s}$. No force slows the galaxy. It moves among comoving observers who recede from each other, and it keeps catching up with observers who move away faster. For light the same law is the cosmological redshift.
:::
:::

::: exercise Falling through the Rindler horizon {level=2 check="1"}
In the metric $\dd s^2 = -\rho^2\dd\omega^2 + \dd\rho^2$ of [[general-relativity/tensors]] a particle is released from rest at $\rho_0$. (a) Show that an observer held at fixed $\rho$ has the acceleration $c^2/\rho$. (b) Find the proper time that the particle needs to reach $\rho = 0$, in units of $\rho_0/c$.
::: solution
(a) From $K = \tfrac12(-\rho^2\dot\omega^2 + \dot\rho^2)$ the $\rho$ equation is $\ddot\rho + \rho\dot\omega^2 = 0$, so $\Gamma^\rho{}_{\omega\omega} = \rho$. An observer at rest has $u^\omega = c/\rho$, hence $a^\rho = \rho\,(c/\rho)^2 = c^2/\rho$, and $g_{\rho\rho} = 1$.

(b) $\partial_\omega$ is a Killing vector, so $\rho^2\dot\omega = k$. The normalisation is $-\rho^2\dot\omega^2 + \dot\rho^2 = -c^2$. At the release $\dot\rho = 0$ and $\rho = \rho_0$, so $k = \rho_0c$. Then

$$
\dot\rho^2 = c^2\Bigl(\frac{\rho_0^2}{\rho^2} - 1\Bigr), \qquad \tau = \frac1c\int_0^{\rho_0}\frac{\rho\,\dd\rho}{\sqrt{\rho_0^2 - \rho^2}} = \frac{\rho_0}{c} .
$$

The answer is $1$. Meanwhile $\dot\omega = \rho_0c/\rho^2$ diverges, and the coordinate $\omega$ runs to infinity: the held observers never see the crossing. In inertial coordinates the particle simply stays at $x = \rho_0$, and the line $x = ct$ reaches it at $t = \rho_0/c$. For $c^2/\rho_0 = 9.80\,\mathrm{m/s^2}$ that is $3.06\times 10^{7}\,\mathrm{s}$, almost a year.
:::
:::

::: exercise New York to London {level=2 check="53.7"}
The great circle from New York (latitude $40.64^\circ$ N) to London leaves New York in the direction $51.35^\circ$ east of north. Find the highest latitude on the route in degrees, to three significant figures.
::: solution
By Clairaut's relation [[#eq-clairaut]], $\cos\lambda_{\max} = \cos40.64^\circ\,\sin51.35^\circ = 0.7588\times 0.7810 = 0.5926$, so $\lambda_{\max} = 53.7^\circ$. London is at $51.5^\circ$ N, so the aircraft passes its northernmost point over the Atlantic and comes in from the west-north-west.
:::
:::

::: exercise Hovering along a Killing vector {level=3}
Let $\xi$ be a timelike Killing vector and $V = \sqrt{-\xi\cdot\xi}$. An observer moves along it, $u^\mu = c\,\xi^\mu/V$. Prove that the four-acceleration is the gradient $a_\mu = c^2\,\partial_\mu\ln V$. Recover [[#eq-hover]] and Newton's law from it.
::: hint
First show that $V$ does not change along $\xi$. Then use Killing's equation to exchange the indices of $\nabla_\nu\xi_\mu$.
:::
::: solution
Along $\xi$, $\xi^\nu\nabla_\nu(\xi^\mu\xi_\mu) = 2\xi^\mu\xi^\nu\nabla_\nu\xi_\mu = 0$, because $\nabla_\nu\xi_\mu$ is antisymmetric. So $\xi^\nu\partial_\nu V = 0$, and

$$
a_\mu = u^\nu\nabla_\nu u_\mu = \frac{c}{V}\,\xi^\nu\nabla_\nu\Bigl(\frac{c\,\xi_\mu}{V}\Bigr) = \frac{c^2}{V^2}\,\xi^\nu\nabla_\nu\xi_\mu .
$$

By Killing's equation $\xi^\nu\nabla_\nu\xi_\mu = -\xi^\nu\nabla_\mu\xi_\nu = -\tfrac12\partial_\mu(\xi^\nu\xi_\nu) = \tfrac12\partial_\mu(V^2) = V\,\partial_\mu V$. Therefore $a_\mu = c^2\,\partial_\mu V/V = c^2\,\partial_\mu\ln V$.

For Schwarzschild $\xi = \partial_0$ and $V = \sqrt f$, so $a_r = c^2f'/(2f) = GM/(r^2f)$ and $\abs a = \sqrt{g^{rr}}\,a_r = \sqrt f\,GM/(r^2f)$, which is [[#eq-hover]]. For a weak field $V \approx 1 + \Phi/c^2$, and $a_i \approx \partial_i\Phi$ is the force per unit mass needed to hold a body at rest against gravity. Since $V$ is also the redshift factor of [[#ex-redshift]], the result says that you must accelerate towards the places where clocks run fast.
:::
:::

::: exercise Light does not see a conformal factor {level=3}
Two metrics are related by $\tilde g_{\mu\nu} = \Omega^2(x)\,g_{\mu\nu}$ with a positive function $\Omega$. Prove that they have the same null geodesics, as paths, and find the relation between the affine parameters. Why does the proof fail for timelike geodesics?
::: hint
Compute $\tilde\Gamma^\rho{}_{\mu\nu} - \Gamma^\rho{}_{\mu\nu}$ and contract with $k^\mu k^\nu$. Compare with [[#eq-nonaffine]].
:::
::: solution
Insert $\tilde g_{\mu\nu} = \Omega^2g_{\mu\nu}$ and $\tilde g^{\mu\nu} = \Omega^{-2}g^{\mu\nu}$ into [[#eq-christoffel]]. The derivatives of $\Omega^2$ give

$$
\tilde\Gamma^\rho{}_{\mu\nu} = \Gamma^\rho{}_{\mu\nu} + \delta^\rho_\nu\,\partial_\mu\ln\Omega + \delta^\rho_\mu\,\partial_\nu\ln\Omega - g_{\mu\nu}\,g^{\rho\sigma}\partial_\sigma\ln\Omega .
$$

Let $k^\mu = \dd x^\mu/\dd\lambda$ be the tangent of an affinely parametrised null geodesic of $g$. Then $g_{\mu\nu}k^\mu k^\nu = 0$, the last term drops out, and

$$
\deriv{k^\rho}{\lambda} + \tilde\Gamma^\rho{}_{\mu\nu}k^\mu k^\nu = 2\,(k^\mu\partial_\mu\ln\Omega)\,k^\rho = 2\,\deriv{\ln\Omega}{\lambda}\,k^\rho .
$$

The right side is proportional to $k^\rho$. By [[#eq-nonaffine]] the path is a geodesic of $\tilde g$, with $\lambda$ as a parameter that is not affine. An affine parameter $\tilde\lambda$ of $\tilde g$ must satisfy

$$
\frac{\dd^2\tilde\lambda/\dd\lambda^2}{\dd\tilde\lambda/\dd\lambda} = 2\,\deriv{\ln\Omega}{\lambda} \quad\Longrightarrow\quad \dd\tilde\lambda = C\,\Omega^2\,\dd\lambda .
$$

(Indeed, with $\dot x = (\dd\tilde\lambda/\dd\lambda)\,\dd x/\dd\tilde\lambda$ the equation above becomes $\tilde D(\dd x/\dd\tilde\lambda)/\dd\tilde\lambda = 0$.) The path is also null for $\tilde g$, since $\tilde g_{\mu\nu}k^\mu k^\nu = \Omega^2\cdot0$. For a timelike curve the term $-g_{\mu\nu}k^\mu k^\nu\,g^{\rho\sigma}\partial_\sigma\ln\Omega$ remains. It is a force in the direction of the gradient of $\Omega$, and the paths differ. Metrics that differ only by a factor $\Omega^2$ therefore share their light cones and their light rays. Penrose diagrams, in [[general-relativity/horizons]], are drawn on this principle.
:::
:::
