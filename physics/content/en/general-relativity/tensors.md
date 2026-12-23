A flash of light falls straight towards a black hole of ten solar masses. In the Schwarzschild coordinates of [[gravitation/schwarzschild]] a radial light ray has $\dd s^2 = 0$, and therefore

$$
\deriv{r}{t} = -\Bigl(1 - \frac{r_s}{r}\Bigr)c .
$$ {#eq-crawl}

At $r = 1.5\,r_s$ the flash crawls at $c/3$, and close to $r_s$ it almost stops. Now relabel the same spheres by the coordinate $r_*$ of [[gravitation/black-holes]], defined by $\dd r_* = \dd r/(1 - r_s/r)$. The same flash has $\dd r_*/\dd t = -c$ everywhere. How fast is the light moving at $r = 1.5\,r_s$?

Neither number is the answer, because neither is a measurement. Both are rates of change of labels. An observer who hovers at that place with a clock and a ruler finds $c$, and by the middle of this chapter we shall compute that from the metric in two lines. To do so we need objects that belong to spacetime itself and not to the labels: vectors, one-forms and tensors on a manifold. The whole course is written in this language.

You need four-vectors from [[relativity/four-vectors]], the metric and the local inertial frame from [[gravitation/equivalence]], and the index notation of [[electrodynamics/relativistic-fields]]. Two conventions hold throughout. The first coordinate is $x^0 = ct$, a length; Greek indices run over $0, 1, 2, 3$, Latin indices $i, j, k$ over $1, 2, 3$, and an index that appears once up and once down in a product is summed. The signature is $(-,+,+,+)$, so that $\eta_{\mu\nu} = \diag(-1, 1, 1, 1)$ and proper time satisfies $c^2\dd\tau^2 = -\dd s^2$. The gravitation course uses this choice too, but the relativity and electrodynamics courses use $(+,-,-,-)$. The section on [[#signature|the two signatures]] below is a dictionary between them.

## Coordinates are labels {#manifolds}

A house number tells you which house. The difference of two house numbers is not a distance, although along some streets it is roughly proportional to one. Inertial coordinates in special relativity do both jobs at once: they name the events, and their differences are the readings of clocks and rulers. In a gravitational field no coordinates do the second job over more than a small region; that was the lesson of the [[gravitation/equivalence#thm-tidal|tidal accelerations]]. So we separate the jobs. Naming is done by coordinates, which may be chosen freely. Measuring is done by the metric, which may not.

The object being named is a set of points, the events, on which we ask only that coordinates exist near every point and that two sets of coordinates are smoothly related where both apply.

::: definition Manifold, chart and atlas {#def-manifold}
Let $M$ be a set of points. A **chart** is a one-to-one map $\varphi\colon U \to \R^n$ from a subset $U \subset M$ onto an open subset of $\R^n$; it gives each point $p \in U$ the $n$ **coordinates** $x^\mu(p)$. Two charts $x^\mu$ and $x'^\mu$ are **compatible** if their overlap corresponds to an open set of $\R^n$ in either chart and each set of coordinates is there an infinitely differentiable function of the other. An **atlas** is a collection of compatible charts that together cover $M$. A set with an atlas is an $n$-dimensional **smooth manifold**.

(As a topological space $M$ is also required to be Hausdorff, so that distinct points have disjoint neighbourhoods, and to have a countable basis of open sets. These conditions exclude pathologies and play no part in the calculations.)
:::

A function $f$ on $M$ is smooth if it is a smooth function of the coordinates; by compatibility this does not depend on the chart. The chain rule on an overlap,

$$
\pdv{x'^\mu}{x^\alpha}\,\pdv{x^\alpha}{x'^\nu} = \delta^\mu_\nu ,
$$ {#eq-inverse-jacobian}

says that the two Jacobian matrices are inverse to each other, so neither can be singular. When a familiar change of coordinates breaks this rule, as polar coordinates do at the origin, the point concerned is simply not in the chart.

One chart is often not enough. The surface of the Earth has no single coordinate system without a flaw somewhere: longitude is undefined at the poles and jumps from $180^\circ$ to $-180^\circ$ along a line in the Pacific.

::: example Two charts for the sphere {#ex-stereographic}
Show that two stereographic projections form an atlas of the unit sphere $x^2 + y^2 + z^2 = 1$, and explain why a single chart cannot cover it.
::: solution
Project from the north pole $N = (0,0,1)$ onto the plane $z = 0$. The line from $N$ through the point $(x, y, z)$ meets the plane where

$$
u = \frac{x}{1 - z}, \qquad v = \frac{y}{1 - z}.
$$

This covers every point except $N$. Projection from the south pole gives the second chart, which misses only the south pole:

$$
u' = \frac{x}{1 + z}, \qquad v' = \frac{y}{1 + z}.
$$

On the overlap, $u^2 + v^2 = (x^2 + y^2)/(1 - z)^2 = (1 - z^2)/(1 - z)^2 = (1 + z)/(1 - z)$. Hence

$$
u' = u\,\frac{1 - z}{1 + z} = \frac{u}{u^2 + v^2}, \qquad v' = \frac{v}{u^2 + v^2}.
$$

The overlap is the sphere without its two poles. There $(u, v) \neq (0, 0)$, and both functions are smooth. The inverse has the same form, $u = u'/(u'^2 + v'^2)$ and so on. The two charts are compatible, and together they cover the sphere.

A single chart would be a continuous one-to-one map of the whole sphere onto an open set of $\R^2$, with continuous inverse. The sphere is compact (closed and bounded), so its image would be compact as well as open. The only subset of the plane that is both is the empty set, so no such chart exists.
:::
:::

The same thing happens in spacetime. The Schwarzschild coordinates $(t, r)$ are a chart for the region $r > r_s$. They fail at $r = r_s$ in the way that longitude fails at the pole, and another chart takes over.

## Vectors are derivatives along curves {#vectors}

An arrow from one event to another makes sense only in a flat space. On a sphere, the "arrow" from Paris to Tokyo would run through the interior of the Earth, and in a curved spacetime there is nothing outside for it to run through. What survives is the velocity of a curve at one point. A velocity can be described without a picture of an arrow: it tells you how fast each function changes as you move along the curve.

::: definition Tangent vector {#def-vector}
Let $x^\mu(\lambda)$ be a smooth curve through the point $p$ at $\lambda = 0$. Its **tangent vector** at $p$ is the operator $V$ that takes a smooth function $f$ to its rate of change along the curve,

$$
Vf = \deriv{f}{\lambda}\bigg\rvert_{0} = V^\mu\,\pdv{f}{x^\mu}, \qquad V^\mu = \deriv{x^\mu}{\lambda}\bigg\rvert_{0}.
$$ {#eq-vector}

The numbers $V^\mu$ are the **components** of $V$. The set of all tangent vectors at $p$ is the **tangent space** $T_pM$. A **vector field** assigns to every point $p$ a vector in $T_pM$, with components that are smooth functions.
:::

::: proposition The coordinate basis {#prop-basis}
$T_pM$ is a vector space of dimension $n$, and the partial derivatives $\partial_\mu = \partial/\partial x^\mu$ at $p$ are a basis for it, the **coordinate basis**. Every vector is $V = V^\mu\partial_\mu$. Under a change of coordinates the components become

$$
V'^\mu = \pdv{x'^\mu}{x^\nu}\,V^\nu .
$$ {#eq-vector-law}
:::

::: proof
*Closed under combinations.* If $V$ and $W$ are tangent to curves at $p$, then for numbers $a, b$ the curve $x^\mu(\lambda) = x^\mu(p) + \lambda(aV^\mu + bW^\mu)$ passes through $p$ and has tangent $aV + bW$. So sums and multiples of tangent vectors are tangent vectors.

*Basis.* By [[#eq-vector]] each $V$ is $V^\mu\partial_\mu$, so the $\partial_\mu$ span $T_pM$. They are independent: if $V^\mu\partial_\mu$ gives zero on every function, apply it to the function $f = x^\nu$ to find $V^\nu = 0$. Each $\partial_\mu$ is itself tangent to a curve, the one along which only $x^\mu$ changes.

*Change of coordinates.* The vector is one operator, whichever chart describes it. By the chain rule $\partial_\nu = (\partial x'^\mu/\partial x^\nu)\,\partial'_\mu$, so $V = V^\nu\partial_\nu = V^\nu(\partial x'^\mu/\partial x^\nu)\,\partial'_\mu$. The coefficient of $\partial'_\mu$ is [[#eq-vector-law]].
:::

The components change and the basis vectors change in the opposite way, and the vector $V^\mu\partial_\mu$ does not change at all. The four-velocity $u^\mu = \dd x^\mu/\dd\tau$ of a particle is the leading example: it is the tangent to the worldline, with proper time as the parameter.

::: example An aircraft on a radar screen {#ex-radar}
A radar at the origin tracks an aircraft flying due east at $250\,\mathrm{m/s}$, level with the radar. At one moment it is $30\,\mathrm{km}$ east and $40\,\mathrm{km}$ north of the radar. Find the components of its velocity in polar coordinates $(r, \phi)$.
::: solution
The vector is $V = 250\,\mathrm{m/s}\;\partial_x$. With $r = \sqrt{x^2 + y^2}$ and $\phi = \operatorname{atan2}(y, x)$, the derivatives needed are

$$
\pdv{r}{x} = \frac xr = \cos\phi, \qquad \pdv{\phi}{x} = -\frac{y}{r^2} = -\frac{\sin\phi}{r}.
$$

Here $r = 50\,\mathrm{km}$, $\cos\phi = 0.6$, $\sin\phi = 0.8$. The law [[#eq-vector-law]] gives

$$
V^r = 0.6\times 250 = 150\,\mathrm{m/s}, \qquad V^\phi = -\frac{0.8\times 250}{5.0\times 10^{4}} = -4.0\times 10^{-3}\,\mathrm{rad/s}.
$$

The two components do not even have the same units. That is normal: $V^\phi$ is the rate of change of an angle. Later in the flight both numbers are different although the velocity of the aircraft is constant. The components belong to the chart, and the chart's basis vectors turn from place to place.
:::
:::

The figure shows the reverse situation: constant components, and a vector that changes.

::: widget parametric
fx: 0.3*t*cos(t)
fy: 0.3*t*sin(t)
t: 0, 4pi
caption: The spiral $r = 0.3\lambda$, $\phi = \lambda$, with $t$ in the figure standing for $\lambda$. In polar coordinates its tangent vector has the components $(\dd r/\dd\lambda, \dd\phi/\dd\lambda) = (0.3, 1)$ at every point. Move the point along the curve and watch the arrow turn and grow longer. Equal components at two different points do not mean equal vectors, and the next chapter has to repair the derivative because of it.
:::

::: warning The vector ∂ᵣ is not fixed by the coordinate r
The operator $\partial/\partial r$ means "change $r$ and keep the *other* coordinates fixed". Replace $(t, r)$ by $(v, r)$, with $v$ any mixture of $t$ and $r$, and $\partial_r$ becomes a different vector, although $r$ is the same function. In Schwarzschild coordinates $\partial_r$ is spacelike outside the horizon; in the Eddington–Finkelstein coordinates of [[gravitation/black-holes#prop-ef|the chapter on black holes]] the vector with the same name is null everywhere ([[#exr-partial-r]]). The one-form $\dd r$ of the next section, in contrast, depends on the function $r$ alone.
:::

## One-forms {#one-forms}

The derivative of a function needs a direction before it is a number. Turn the sentence round: the gradient of $f$ is a machine that takes a vector and returns the rate of change of $f$ along it. Such a machine is a second kind of object, with its own transformation law.

::: definition One-form {#def-one-form}
A **one-form** (or dual vector) at $p$ is a linear map $\omega\colon T_pM \to \R$. Its components are its values on the basis vectors, $\omega_\mu = \omega(\partial_\mu)$, so that

$$
\omega(V) = \omega_\mu V^\mu .
$$

The **gradient** of a function $f$ is the one-form $\dd f$ defined by $\dd f(V) = Vf$. Its components are $\partial_\mu f$.
:::

Apply the definition of the gradient to the coordinate functions: $\dd x^\mu(\partial_\nu) = \partial_\nu x^\mu = \delta^\mu_\nu$. The $n$ one-forms $\dd x^\mu$ are therefore a basis dual to the coordinate basis, and every one-form is $\omega = \omega_\mu\,\dd x^\mu$. In particular $\dd f = \partial_\mu f\,\dd x^\mu$, the familiar formula, now with a precise meaning. Because $\omega_\mu V^\mu$ is a number that does not depend on the chart, [[#eq-vector-law]] forces

$$
\omega'_\mu = \pdv{x^\nu}{x'^\mu}\,\omega_\nu ,
$$ {#eq-one-form-law}

with the inverse Jacobian. The chain rule for $\partial'_\mu f$ says the same thing.

::: intuition Arrows and wave fronts
Picture a vector as an arrow and a one-form as a stack of parallel sheets, the level surfaces of a function near the point. The number $\omega(V)$ counts the sheets that the arrow pierces. A steep gradient has closely spaced sheets. A plane wave shows both at once. Its phase $\Phi$ has the gradient $k_\mu = \partial_\mu\Phi$, and the phase change along a displacement, $k_\mu\,\dd x^\mu$, counts wave crests, one for every $2\pi$. Counting crests needs no ruler and no clock, which is why the wave vector is by nature a one-form, while a velocity is by nature a vector.
:::

::: quiz
On a metal plate described by polar coordinates, the temperature $T$ has $\partial_rT = 2\,\mathrm{K/m}$ and $\partial_\phi T = 6\,\mathrm{K}$ at a point with $r = 3\,\mathrm{m}$. An ant passes the point with $V^r = 1\,\mathrm{m/s}$ and $V^\phi = 0.5\,\mathrm{rad/s}$. How fast does the temperature under the ant rise?
- [x] $5\,\mathrm{K/s}$
- [ ] $11\,\mathrm{K/s}$, because $\phi$ components need a factor $r$
- [ ] $29\,\mathrm{K/s}$, because $\phi$ components need a factor $r^2$
- [ ] It cannot be found without the metric of the plate
::: solution
The rate is $\dd T(V) = \partial_\mu T\,V^\mu = 2\times 1 + 6\times 0.5 = 5\,\mathrm{K/s}$. A one-form acts on a vector directly, with no metric and no factor of $r$: the chain rule $\dd T/\dd\lambda = \partial_rT\,\dot r + \partial_\phi T\,\dot\phi$ has none. The factor $r^2 = g_{\phi\phi}$ enters when two *vectors* are multiplied.
:::
:::

## Tensors {#tensors}

::: definition Tensor {#def-tensor}
A **tensor** of type $(k, l)$ at $p$ is a map $T$ that takes $k$ one-forms and $l$ vectors to a real number and is linear in each argument separately. Its components are its values on the basis elements,

$$
T^{\mu_1\cdots\mu_k}{}_{\nu_1\cdots\nu_l} = T\bigl(\dd x^{\mu_1}, \dots, \dd x^{\mu_k}, \partial_{\nu_1}, \dots, \partial_{\nu_l}\bigr).
$$

A **tensor field** assigns a tensor to each point, with smooth components.
:::

A scalar is a tensor of type $(0,0)$, a one-form is of type $(0,1)$, and a vector is of type $(1,0)$, since it maps the one-form $\omega$ to $\omega(V)$. Linearity in every slot gives the transformation law at once. Substitute $\dd x'^\mu = (\partial x'^\mu/\partial x^\alpha)\,\dd x^\alpha$ and $\partial'_\nu = (\partial x^\beta/\partial x'^\nu)\,\partial_\beta$ into the definition, and take the factors outside. For a tensor of type $(1,1)$, and in the same way for any other,

$$
T'^\mu{}_\nu = \pdv{x'^\mu}{x^\alpha}\,\pdv{x^\beta}{x'^\nu}\,T^\alpha{}_\beta ,
$$ {#eq-tensor-law}

with one factor for each index: $\partial x'/\partial x$ for each upper one, $\partial x/\partial x'$ for each lower one. Many books take [[#eq-tensor-law]] as the definition. The two are equivalent, because any array of numbers that obeys the law defines the same multilinear map in every chart.

The law is linear and homogeneous. If all components of a tensor vanish in one chart, they vanish in all charts. So **an equation between tensors that holds in one coordinate system holds in every coordinate system**. This is the principle of general covariance at work, and it gives the course its standard method: prove a tensor equation in the most convenient coordinates, then use it in any.

::: proposition Operations that give tensors {#prop-operations}
The following operations, done on components in any one chart, give tensors:

1. sums and multiples of tensors of the same type, and permutations of the arguments of the same kind;
2. products such as $S^\mu{}_\nu V^\lambda$;
3. **contraction**, the sum over one upper and one lower index, such as $T^{\mu\lambda}{}_{\nu\lambda}$.
:::

::: proof
The first two are immediate from [[#eq-tensor-law]]: each term carries the same Jacobian factors. For a contraction the factors belonging to the summed pair are $(\partial x'^\lambda/\partial x^\alpha)(\partial x^\beta/\partial x'^\lambda) = \delta^\beta_\alpha$ by [[#eq-inverse-jacobian]], so for a type $(1,1)$ tensor

$$
T'^\lambda{}_\lambda = \pdv{x'^\lambda}{x^\alpha}\,\pdv{x^\beta}{x'^\lambda}\,T^\alpha{}_\beta = \delta^\beta_\alpha\,T^\alpha{}_\beta = T^\alpha{}_\alpha .
$$

Further indices are carried along unchanged.
:::

A sum over two upper or two lower indices would give two equal Jacobians instead of an inverse pair. It would depend on the chart, and it is never allowed.

The **symmetric** and **antisymmetric** parts of a tensor with two lower indices are

$$
T_{(\mu\nu)} = \tfrac12(T_{\mu\nu} + T_{\nu\mu}), \qquad T_{[\mu\nu]} = \tfrac12(T_{\mu\nu} - T_{\nu\mu}), \qquad T_{\mu\nu} = T_{(\mu\nu)} + T_{[\mu\nu]}.
$$ {#eq-symmetrise}

In $n$ dimensions they have $\tfrac12n(n+1)$ and $\tfrac12n(n-1)$ independent components: $10$ and $6$ in spacetime. If $S^{\mu\nu}$ is symmetric and $A_{\mu\nu}$ antisymmetric, then $S^{\mu\nu}A_{\mu\nu} = 0$, because exchanging the names of the summed indices changes the sign of the sum. We shall use this many times. It also says that only the symmetric part of $T_{\mu\nu}$ contributes to $T_{\mu\nu}V^\mu V^\nu$.

::: example The electromagnetic field needs no metric {#ex-field-tensor}
Show that $\partial_\mu A_\nu$ is not a tensor when $A_\nu$ is a one-form, but that $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ is.
::: solution
Differentiate the transformation law [[#eq-one-form-law]] with $\partial'_\mu = (\partial x^\alpha/\partial x'^\mu)\,\partial_\alpha$:

$$
\partial'_\mu A'_\nu = \pdv{}{x'^\mu}\Bigl(\pdv{x^\beta}{x'^\nu}A_\beta\Bigr) = \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\nu}\,\partial_\alpha A_\beta + \frac{\partial^2x^\beta}{\partial x'^\mu\partial x'^\nu}\,A_\beta .
$$

The first term is the tensor law. The second spoils it: it involves second derivatives of the coordinate change and vanishes only when that change is linear. But it is symmetric in $\mu$ and $\nu$, so it cancels in the difference:

$$
F'_{\mu\nu} = \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\nu}\,F_{\alpha\beta}.
$$

The field tensor of [[electrodynamics/relativistic-fields]], and with it the homogeneous Maxwell equations, therefore carry over to any manifold as they stand. In special relativity only Lorentz transformations were allowed. They are linear, so there $\partial_\mu A_\nu$ was a tensor too, and the difficulty was hidden. Differentiating a general tensor is the subject of [[general-relativity/geodesics]].
:::
:::

## The metric {#metric}

So far nothing measures anything. A manifold with vectors and one-forms has no lengths, no angles and no light cones. One more tensor supplies them all.

::: definition Metric {#def-metric}
A **metric** on $M$ is a tensor field $g$ of type $(0,2)$ that is symmetric, $g_{\mu\nu} = g_{\nu\mu}$, and nondegenerate, $\det(g_{\mu\nu}) \neq 0$. It defines the **scalar product** of two vectors at the same point, $V\cdot W = g(V, W) = g_{\mu\nu}V^\mu W^\nu$, and the **line element**

$$
\dd s^2 = g_{\mu\nu}\,\dd x^\mu\,\dd x^\nu .
$$ {#eq-line-element}

Its **signature** is the list of signs left when the matrix $g_{\mu\nu}$ at a point is made diagonal with entries $\pm1$ by a choice of basis. The metric of spacetime has signature $(-,+,+,+)$. A nonzero vector is **timelike**, **null** or **spacelike** according to whether $V\cdot V$ is negative, zero or positive.
:::

By Sylvester's law of inertia in linear algebra the signs do not depend on how the diagonal form is reached, and since $\det g$ never vanishes they cannot change from point to point of a connected region. The list $(-,+,+,+)$ is a property of the spacetime.

**Lengths.** The length of a spacelike curve is $\int\sqrt{g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\lambda$, and the proper time along a timelike curve is $\tau = \tfrac1c\int\sqrt{-g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\lambda$. Neither depends on the parameter. The **angle** between two directions in the space of one observer (vectors that span a plane of spacelike directions only) follows from $\cos\alpha = V\cdot W/(\abs{V}\,\abs{W})$, where $\abs V = \sqrt{V\cdot V}$, as in Euclidean geometry.

**Raising and lowering.** The metric turns a vector into a one-form, by filling one slot: $V_\mu = g_{\mu\nu}V^\nu$. Nondegeneracy means that the matrix has an inverse $g^{\mu\nu}$, with $g^{\mu\lambda}g_{\lambda\nu} = \delta^\mu_\nu$, and this turns the one-form back: $V^\mu = g^{\mu\nu}V_\nu$. We use one letter for both and speak of the upper and lower components of $V$. The same rule moves any index of any tensor, and then $V\cdot W = V_\mu W^\mu = V^\mu W_\mu$. Only with a metric can we speak of a *gradient vector* $\partial^\mu f = g^{\mu\nu}\partial_\nu f$, or of the trace $T^\mu{}_\mu = g^{\mu\nu}T_{\mu\nu}$ of a tensor with two lower indices.

The metric of a surface in Euclidean space follows by substitution. For a sphere of radius $a$, put $x = a\sin\theta\cos\phi$, $y = a\sin\theta\sin\phi$, $z = a\cos\theta$ into $\dd x^2 + \dd y^2 + \dd z^2$:

$$
\dd s^2 = a^2\,\dd\theta^2 + a^2\sin^2\theta\,\dd\phi^2 .
$$ {#eq-sphere-metric}

This is the smallest curved example, and it will return in every calculation of the next two chapters. A spacetime example of the same length shows how little a line element tells us at first sight.

::: example Flat spacetime in disguise: Rindler coordinates {#ex-rindler}
In a flat spacetime with inertial coordinates $(ct, x)$ (the other two are not needed), define $(\omega, \rho)$ by

$$
ct = \rho\sinh\omega, \qquad x = \rho\cosh\omega, \qquad \rho > 0.
$$

Find the metric, the region covered, and the proper time of an observer at fixed $\rho$. Does anything happen at $\rho = 0$?
::: solution
Differentiate: $c\,\dd t = \sinh\omega\,\dd\rho + \rho\cosh\omega\,\dd\omega$ and $\dd x = \cosh\omega\,\dd\rho + \rho\sinh\omega\,\dd\omega$. In $-c^2\dd t^2 + \dd x^2$ the cross terms cancel, and $\cosh^2\omega - \sinh^2\omega = 1$ leaves

$$
\dd s^2 = -\rho^2\,\dd\omega^2 + \dd\rho^2 .
$$ {#eq-rindler}

Since $x^2 - c^2t^2 = \rho^2 > 0$ and $x > 0$, the chart covers only the wedge $x > \abs{ct}$, a quarter of the plane.

An observer at fixed $\rho$ follows the hyperbola $x^2 - c^2t^2 = \rho^2$. This is the uniformly accelerated motion of special relativity, and the next chapter confirms that the acceleration is $c^2/\rho$. The proper time is $c\,\dd\tau = \rho\,\dd\omega$: clocks at larger $\rho$ run faster per unit of $\omega$, as clocks higher in a gravitational field do. For an acceleration of $9.80\,\mathrm{m/s^2}$ the distance to $\rho = 0$ is $c^2/g = 9.17\times 10^{15}\,\mathrm{m}$, about $0.97$ light years.

At $\rho = 0$ the component $g_{\omega\omega}$ vanishes and the matrix is degenerate. Nothing is wrong with the spacetime there: these are the lines $x = \abs{ct}$ of an ordinary flat plane. The chart ends. But they do matter to the accelerated observers. A light signal sent from beyond the line $x = ct$ never catches up with them, so for them the line is a horizon. [[general-relativity/horizons]] finds the same structure at $r = r_s$.
:::
:::

## What an observer measures {#observers}

An observer carries a clock and three rulers at right angles. In the language of this chapter these are four vectors at each event of the observer's worldline.

::: definition Orthonormal frame {#def-frame}
An **orthonormal frame** (or tetrad) at $p$ is a set of four vectors $e_{(0)}, \dots, e_{(3)}$ in $T_pM$ with

$$
g(e_{(a)}, e_{(b)}) = \eta_{ab}.
$$

The frame of an observer with four-velocity $u$ has $e_{(0)} = u/c$. The components $V^{(a)}$ in $V = V^{(a)}e_{(a)}$ are the values that the observer **measures**.
:::

The condition on $e_{(0)}$ agrees with the normalisation of the four-velocity: $c^2\dd\tau^2 = -\dd s^2$ gives $u\cdot u = g_{\mu\nu}u^\mu u^\nu = -c^2$. The measured components are scalar products, $V^{(0)} = -V\cdot e_{(0)}$ and $V^{(i)} = V\cdot e_{(i)}$, and scalar products do not depend on coordinates.

::: proposition Measured energy and speed {#prop-measure}
An observer with four-velocity $u$ measures, for a particle with four-momentum $p$ that passes by, the energy

$$
E = -p\cdot u = -g_{\mu\nu}\,p^\mu u^\nu .
$$ {#eq-energy}

If the particle has mass, with four-velocity $w$, its measured speed $v$ is given by $\gamma = (1 - v^2/c^2)^{-1/2} = -u\cdot w/c^2$. A massless particle is always measured to move at speed $c$.
:::

::: proof
In the observer's frame the metric is $\eta$ and the laws of special relativity hold for the components, so $p^{(a)} = (E/c, \mathbf p)$. Hence $E = c\,p^{(0)} = -c\,p\cdot e_{(0)} = -p\cdot u$. With $p = mw$ and $E = \gamma mc^2$ the second statement follows. For a massless particle $0 = p\cdot p = -E^2/c^2 + \abs{\mathbf p}^2$, and its speed $\abs{\mathbf p}c^2/E$ equals $c$.
:::

This answers the opening question. The hovering observer finds that the light moves at $c$, at $r = 1.5\,r_s$ and at every other place where hovering is possible. To see how the coordinate speed $c/3$ becomes $c$, take the Schwarzschild metric with $f = 1 - r_s/r$. The frame of the static observer is

$$
e_{(0)} = \frac{1}{\sqrt f}\,\partial_0, \qquad e_{(1)} = \sqrt f\,\partial_r, \qquad e_{(2)} = \frac1r\,\partial_\theta, \qquad e_{(3)} = \frac{1}{r\sin\theta}\,\partial_\phi .
$$ {#eq-static-frame}

While the coordinates change by $\dd t$ and $\dd r$, the observer's clock advances by $\sqrt f\,\dd t$ and the ruler shows $\dd r/\sqrt f$. The measured speed is $(1/f)\,\abs{\dd r/\dd t}$, which for the light ray of [[#eq-crawl]] is $c$.

::: example Matter falling onto a neutron star {#ex-accretion}
A neutron star has mass $1.60\,M_\odot$ and radius $12.0\,\mathrm{km}$. A proton falls from rest far away, straight down to the surface. With what speed and kinetic energy does it arrive, as measured by an observer at rest on the surface?
::: solution
By [[gravitation/schwarzschild#thm-radial|the radial equation of the gravitation course]], a particle released from rest at infinity keeps $e = f\,\dd t/\dd\tau = 1$, and its radial motion obeys $(\dd r/\dd\tau)^2 = c^2(1 - f) = c^2r_s/r$. Its four-velocity has the components

$$
w^0 = c\,\deriv{t}{\tau} = \frac cf, \qquad w^r = -c\sqrt{\frac{r_s}{r}} .
$$

The observer at rest has $u^0 = c/\sqrt f$ and no other component. Then

$$
\gamma = -\frac{g_{00}u^0w^0}{c^2} = f\cdot\frac{1}{\sqrt f}\cdot\frac1f = \frac{1}{\sqrt f}, \qquad \frac{v}{c} = \sqrt{1 - f} = \sqrt{\frac{r_s}{r}} .
$$

The speed equals the Newtonian escape speed $\sqrt{2GM/r}$, exactly. For this star $r_s = 1.60\times 2.953\,\mathrm{km} = 4.725\,\mathrm{km}$ and $r_s/R = 0.3938$, so

$$
v = \sqrt{0.3938}\,c = 0.628\,c, \qquad \gamma = \frac{1}{\sqrt{1 - 0.3938}} = 1.284 .
$$

The kinetic energy is $(\gamma - 1)m_pc^2 = 0.284\times 938.3\,\mathrm{MeV} = 267\,\mathrm{MeV}$ per proton. That is about thirty times the energy released per nucleon when hydrogen burns to iron, and it is why gas falling onto neutron stars makes some of the brightest X-ray sources in the Galaxy.
:::
:::

::: widget plot
f: sqrt(1 - (1 - 1/x)/e0^2); (1 - 1/x)*sqrt(1 - (1 - 1/x)/e0^2)
x: 1.001, 8
y: 0, 1.05
sliders: e0=1:1:3:0.01
labels: \text{speed measured by a static observer, } v/c; \text{coordinate speed } \lvert\mathrm{d}r/\mathrm{d}t\rvert/c
caption: A particle falls radially in the Schwarzschild geometry with conserved energy $e_0mc^2$; the horizontal axis is $x = r/r_s$. At $e_0 = 1$ it started from rest far away. The measured speed rises steadily to $c$ as $x \to 1$, while the coordinate speed goes through a maximum of $0.385$ at $x = 3$ and then falls to zero. The particle does not slow down; the label $t$ runs away. Raise $e_0$ and the first curve approaches $1$ everywhere, the second the light-ray value $1 - 1/x$.
:::

::: application Time as a coordinate, in practice
The same distinction is written into the definition of civil time. The International Astronomical Union defines the reference system for the Earth by writing down its metric tensor. The coordinate time of that system, Geocentric Coordinate Time, is not the reading of any clock on the ground. Terrestrial Time, which atomic clocks realise, is defined to run slower by the fixed factor $1 - 6.969290134\times 10^{-10}$, so that it agrees with clocks at rest at sea level on the rotating Earth. The two drift apart by $22$ milliseconds per year. A satellite navigation receiver works with coordinate positions and coordinate times and converts to local clock readings with the metric; the [[gravitation/equivalence#ex-gps|GPS correction]] is an example.
:::

## Local inertial coordinates {#local-frames}

At a single event an orthonormal frame turns the metric into $\eta$. The equivalence principle promises more: a freely falling laboratory in which gravity has disappeared, not only at one event but to first order around it. The next theorem says exactly how far coordinates can go, and what they cannot remove.

::: theorem Local inertial coordinates {#thm-local-frame}
Let $p$ be any event of a spacetime. There are coordinates $x'^\mu$ near $p$ in which

$$
g'_{\mu\nu}(p) = \eta_{\mu\nu}, \qquad \pdv{g'_{\mu\nu}}{x'^\lambda}(p) = 0 .
$$ {#eq-local-frame}

The second derivatives of the metric at $p$ cannot in general be removed: in four dimensions, $20$ independent combinations of them are the same for all coordinates that satisfy [[#eq-local-frame]] and share the same basis vectors at $p$.
:::

::: proof
*Values.* Choose the origin of the old coordinates at $p$. At $p$ there is an orthonormal basis $e_{(a)} = e_{(a)}{}^\mu\partial_\mu$. Introduce linear coordinates by $x^\mu = e_{(a)}{}^\mu y^a$. Then $\partial/\partial y^a = e_{(a)}$ at $p$, and the metric components there are $g(e_{(a)}, e_{(b)}) = \eta_{ab}$. From now on we call these coordinates $x^\mu$, so that $g_{\mu\nu}(p) = \eta_{\mu\nu}$ already holds.

*First derivatives.* Try a quadratic correction with constant coefficients $C^\mu{}_{\alpha\beta} = C^\mu{}_{\beta\alpha}$,

$$
x^\mu = x'^\mu - \tfrac12C^\mu{}_{\alpha\beta}\,x'^\alpha x'^\beta, \qquad \pdv{x^\mu}{x'^\alpha} = \delta^\mu_\alpha - C^\mu{}_{\alpha\gamma}\,x'^\gamma .
$$

Insert this in $g'_{\alpha\beta} = (\partial x^\mu/\partial x'^\alpha)(\partial x^\nu/\partial x'^\beta)\,g_{\mu\nu}$, expand $g_{\mu\nu} = \eta_{\mu\nu} + x^\gamma\partial_\gamma g_{\mu\nu}(p) + \cdots$, and keep first-order terms. With $C_{\alpha\beta\gamma} = \eta_{\alpha\mu}C^\mu{}_{\beta\gamma}$,

$$
g'_{\alpha\beta} = \eta_{\alpha\beta} + x'^\gamma\bigl(\partial_\gamma g_{\alpha\beta} - C_{\alpha\beta\gamma} - C_{\beta\alpha\gamma}\bigr) + O(x'^2) .
$$

We need $C_{\alpha\beta\gamma} + C_{\beta\alpha\gamma} = \partial_\gamma g_{\alpha\beta}$. The solution is

$$
C_{\alpha\beta\gamma} = \tfrac12\bigl(\partial_\beta g_{\alpha\gamma} + \partial_\gamma g_{\alpha\beta} - \partial_\alpha g_{\beta\gamma}\bigr) ,
$$ {#eq-c-solution}

which is symmetric in $\beta\gamma$ as required. Adding the same expression with $\alpha$ and $\beta$ exchanged, four terms cancel in pairs and $\partial_\gamma g_{\alpha\beta}$ remains. So [[#eq-local-frame]] can be reached.

*Second derivatives.* The solution [[#eq-c-solution]] is unique: the difference of two solutions would be symmetric in its last two indices and antisymmetric in its first two, and the permutation argument used below shows that such an array vanishes. So two systems of coordinates that both satisfy [[#eq-local-frame]] and share the basis at $p$ differ by terms of third order at least. A cubic term $-\tfrac16D^\mu{}_{\alpha\beta\gamma}\,x'^\alpha x'^\beta x'^\gamma$, with $D$ symmetric in its three lower indices, changes neither the values nor the first derivatives of the metric at $p$. By the same expansion it changes the second derivatives by

$$
\partial'_\gamma\partial'_\delta\,g'_{\alpha\beta} \;\to\; \partial'_\gamma\partial'_\delta\,g'_{\alpha\beta} - \bigl(D_{\alpha\beta\gamma\delta} + D_{\beta\alpha\gamma\delta}\bigr) .
$$

Terms of higher order have no effect at $p$. The number of independent $D^\mu{}_{\alpha\beta\gamma}$ is $4$ times the number of symmetric triples of indices, $4\cdot5\cdot6/3! = 20$, which makes $80$. The second derivatives $\partial_\gamma\partial_\delta g_{\alpha\beta}$ number $10\times10 = 100$. Different $D$ produce different changes. To see this, suppose $D_{\alpha\beta\gamma\delta} = -D_{\beta\alpha\gamma\delta}$ for all indices. Apply this rule and the symmetry in the last three indices in turn:

$$
D_{\alpha\beta\gamma\delta} = -D_{\beta\alpha\gamma\delta} = -D_{\beta\gamma\alpha\delta} = D_{\gamma\beta\alpha\delta} = D_{\gamma\alpha\beta\delta} = -D_{\alpha\gamma\beta\delta} = -D_{\alpha\beta\gamma\delta},
$$

so $D = 0$. The changes therefore fill an $80$-dimensional subspace of the $100$-dimensional space of second derivatives, and $100 - 80 = 20$ combinations are out of reach.
:::

The bookkeeping is worth a table. At each order the free coefficients of the coordinate change compete with the numbers to be removed.

| order | freedom in $x(x')$ | numbers in the metric | left over |
|---|---|---|---|
| value | $\partial x^\mu/\partial x'^\alpha$: $16$ | $g_{\mu\nu}$: $10$ | $6$ transformations too many |
| first derivative | $C^\mu{}_{\alpha\beta}$: $40$ | $\partial_\lambda g_{\mu\nu}$: $40$ | none |
| second derivative | $D^\mu{}_{\alpha\beta\gamma}$: $80$ | $\partial_\lambda\partial_\sigma g_{\mu\nu}$: $100$ | $20$ numbers |

The six spare transformations of the first row are the Lorentz transformations, three boosts and three rotations, which leave $\eta$ as it is. The exact balance in the second row is the equivalence principle. The deficit of $20$ in the third row is gravity that no choice of frame can hide: these numbers are the components of the curvature tensor, and [[general-relativity/curvature]] constructs it. In $n$ dimensions the same count gives $\bigl[\tfrac12n(n+1)\bigr]^2 - \tfrac16n^2(n+1)(n+2) = \tfrac1{12}n^2(n^2-1)$, one number for a surface and six for a three-dimensional space.

::: quiz
Which of the following can always be arranged at a given event of a spacetime by a suitable choice of coordinates? Mark all that apply.
- [x] $g_{\mu\nu} = \eta_{\mu\nu}$ at the event
- [x] all first derivatives of $g_{\mu\nu}$ zero at the event
- [ ] all second derivatives of $g_{\mu\nu}$ zero at the event
- [ ] $g_{\mu\nu} = \eta_{\mu\nu}$ throughout some small neighbourhood of the event
::: solution
The first two are [[#thm-local-frame]]. The third fails because only $80$ coefficients are available for $100$ second derivatives. The fourth would make all derivatives vanish, so it is stronger than the third and fails too. A small region is *approximately* inertial, with an error that grows as the square of its size; a neighbourhood that is exactly inertial exists only where spacetime is flat.
:::
:::

## Volume and orientation {#volume}

Integrals need a volume element. The product $\dd^4x = \dd x^0\,\dd x^1\,\dd x^2\,\dd x^3$ is not one, because it is multiplied by a Jacobian when the coordinates change. The metric supplies the factor that repairs it. Write $g = \det(g_{\mu\nu})$, which is negative in our signature.

::: proposition Invariant volume and the Levi-Civita tensor {#prop-volume}
The four-dimensional volume element

$$
\dd V_4 = \sqrt{-g}\;\dd^4x
$$ {#eq-volume}

has the same value in all coordinates. Let $[\mu\nu\rho\sigma]$ be $+1$, $-1$ or $0$ according to whether $\mu\nu\rho\sigma$ is an even permutation of $0123$, an odd one, or neither. Then

$$
\varepsilon_{\mu\nu\rho\sigma} = \sqrt{-g}\;[\mu\nu\rho\sigma], \qquad \varepsilon^{\mu\nu\rho\sigma} = -\frac{1}{\sqrt{-g}}\;[\mu\nu\rho\sigma]
$$ {#eq-levi-civita}

are the lower and upper components of a tensor, the **Levi-Civita tensor**, under coordinate changes with positive Jacobian determinant.
:::

::: proof
Let $J$ be the matrix $J^\mu{}_\alpha = \partial x^\mu/\partial x'^\alpha$. Write $\mathsf g$ for the matrix of the $g_{\mu\nu}$. The transformation law of the metric is the matrix equation $\mathsf g' = J\T\mathsf gJ$, so the determinants satisfy $g' = (\det J)^2g$. The rule for changing variables in an integral is $\dd^4x = \abs{\det J}\,\dd^4x'$. Therefore $\sqrt{-g'}\,\dd^4x' = \abs{\det J}\sqrt{-g}\,\dd^4x' = \sqrt{-g}\,\dd^4x$.

The definition of a determinant is $[\mu\nu\rho\sigma]\,J^\mu{}_\alpha J^\nu{}_\beta J^\rho{}_\gamma J^\sigma{}_\delta = \det J\,[\alpha\beta\gamma\delta]$. Multiply by $\sqrt{-g}$. The left side is the transformation law applied to $\varepsilon_{\mu\nu\rho\sigma}$; the right side is $\sqrt{-g}\,\det J\,[\alpha\beta\gamma\delta] = \sqrt{-g'}\,[\alpha\beta\gamma\delta]$ when $\det J > 0$. Finally, raising all four indices of $\varepsilon_{\mu\nu\rho\sigma}$ multiplies it by the determinant of the inverse metric, $1/g$, and $\sqrt{-g}/g = -1/\sqrt{-g}$.
:::

In an orthonormal frame $\sqrt{-g} = 1$, and [[#eq-volume]] is $c\,\dd\tau$ times the proper volume that the observer measures. The same argument in fewer dimensions gives the area element $\sqrt{g}\,\dd\theta\,\dd\phi = a^2\sin\theta\,\dd\theta\,\dd\phi$ of the sphere, and the proper volume element $\sqrt{\det(g_{ij})}\,\dd^3x$ of a slice of constant $t$ in a static spacetime.

::: example Counting photons from a hot layer {#ex-layer}
The neutron star of [[#ex-accretion]] is covered by a thin hot atmosphere between $r = 12.0\,\mathrm{km}$ and $12.5\,\mathrm{km}$ that emits $n$ photons per unit proper volume and unit proper time. Find the proper volume of the layer, and the number of photons emitted per unit time $t$ of a distant clock.
::: solution
The spatial metric has $\sqrt{\det(g_{ij})} = f^{-1/2}r^2\sin\theta$, so the proper volume is

$$
V = 4\pi\int_{12.0\,\mathrm{km}}^{12.5\,\mathrm{km}}\frac{r^2\,\dd r}{\sqrt{1 - r_s/r}} = 1.203\times 10^{12}\,\mathrm{m^3},
$$

by numerical integration with $r_s = 4.725\,\mathrm{km}$. The Euclidean value $\tfrac43\pi(r_2^3 - r_1^3)$ is $9.430\times 10^{11}\,\mathrm{m^3}$, smaller by the factor $1.276$.

The number of emissions in a region of spacetime is $n/c$ times its four-volume. For the full metric

$$
\sqrt{-g} = \sqrt{f\cdot f^{-1}\cdot r^2\cdot r^2\sin^2\theta} = r^2\sin\theta ,
$$

exactly as in flat spacetime: the slow clocks and the stretched rulers compensate. The number of photons per unit $t$ is therefore $n\times 9.430\times 10^{11}\,\mathrm{m^3}$. Someone who multiplied $n$ by the proper volume alone would overestimate the rate by $28\%$. (Those photons are also redshifted, and some fall back; this is only the count of emissions.)
:::
:::

## The two signatures {#signature}

The atlas uses $(+,-,-,-)$ in [[relativity]] and [[electrodynamics]], where most of the particle-physics literature does, and $(-,+,+,+)$ here and in [[gravitation]]. Changing between them replaces $g_{\mu\nu}$ by $-g_{\mu\nu}$ and leaves everything defined without the metric alone. So the rule is: **count how many times the metric or its inverse has been used**. An odd number gives a change of sign.

| quantity | here, $(-,+,+,+)$ | relativity and electrodynamics, $(+,-,-,-)$ |
|---|---|---|
| $x^\mu$, $u^\mu$, $p^\mu$, $A^\mu$, $J^\mu$, $\partial_\mu$ | the same | the same |
| $x_\mu$ | $(-ct, \mathbf x)$ | $(ct, -\mathbf x)$ |
| timelike vector | $V\cdot V < 0$ | $V\cdot V > 0$ |
| proper time | $c^2\dd\tau^2 = -\dd s^2$ | $c^2\dd\tau^2 = \dd s^2$ |
| $u_\mu u^\mu$, $p_\mu p^\mu$ | $-c^2$, $-m^2c^2$ | $c^2$, $m^2c^2$ |
| energy measured by $u$ | $-p_\mu u^\mu$ | $p_\mu u^\mu$ |
| $g^{\mu\nu}\partial_\mu\partial_\nu$, flat | $-c^{-2}\partial_t^2 + \nabla^2$ | $c^{-2}\partial_t^2 - \nabla^2$ |
| $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ | $F_{10} = E_x/c$, $F_{12} = B_z$ | $F_{10} = -E_x/c$, $F_{12} = -B_z$ |
| force law | $\dd p^\mu/\dd\tau = qF^\mu{}_\nu u^\nu$ | the same |
| Maxwell with sources | $\partial_\mu F^{\nu\mu} = \mu_0J^\nu$ | $\partial_\mu F^{\mu\nu} = \mu_0J^\nu$ |

The last three lines need care. The potential $A^\mu = (V/c, \mathbf A)$ has the same upper components in both conventions, so $A_\nu$ and with it $F_{\mu\nu}$ change sign. Raising both indices uses the metric twice, so $F^{\mu\nu}$ changes sign as well, but $F^\mu{}_\nu$ does not, and the force on a charge is the same. In later chapters the Christoffel symbols and the tensors $R^\rho{}_{\sigma\mu\nu}$ and $R_{\mu\nu}$ keep their sign under the exchange, while the curvature scalar $R = g^{\mu\nu}R_{\mu\nu}$ reverses it.

::: warning The energy is not the lower component without a sign
With our signature $p_0 = g_{00}p^0$ is *negative* for a particle at rest in flat spacetime, $p_0 = -E/c$. Copying $E = p_0c$ from a book with the other signature gives negative energies and, a page later, attractive forces that repel. The safe form is $E = -p\cdot u$, with the observer named explicitly.
:::

::: history From Riemann's lecture to Einstein's notation
Bernhard Riemann introduced manifolds of $n$ dimensions, with a line element that varies from point to point, in his habilitation lecture of June 1854; it was printed only in 1868, two years after his death. Elwin Bruno Christoffel (1869) and then Gregorio Ricci-Curbastro worked out how to differentiate in such spaces, and Ricci and his student Tullio Levi-Civita published the "absolute differential calculus" in 1900. The word tensor in its present sense comes from Woldemar Voigt's work on crystals of 1898. Hermann Minkowski gave special relativity its four-dimensional form in 1907–08. Einstein learnt the calculus of Ricci from his friend Marcel Grossmann in Zürich from 1912 on, and in his review article of 1916 he introduced the convention of dropping the summation sign. The definition of a manifold by overlapping charts was made precise later, by Hermann Weyl for surfaces in 1913 and by Hassler Whitney in general in 1936.
:::

## Where this leads {#leads}

[[#ex-field-tensor]] showed that partial derivatives of tensors are not tensors, and the spiral figure showed why: the basis vectors turn. [[general-relativity/geodesics]] corrects the derivative with the coefficients [[#eq-c-solution]], which are the Christoffel symbols in disguise, and uses the result to say what a straight line is. The $20$ numbers that no coordinates can remove become the Riemann tensor in [[general-relativity/curvature]]. The volume element [[#eq-volume]] is the first ingredient of the action in [[general-relativity/einstein-equation]], and the scalar product $-p\cdot u$, with the four-velocity replaced by a vector that belongs to a symmetry of the spacetime, will tell us in [[general-relativity/rotating-black-holes]] how a particle near a rotating black hole can have negative energy as reckoned from far away, although no observer who meets it measures one.

::: summary
- Coordinates name events and measure nothing. A manifold is a set of points covered by compatible charts; a sphere needs at least two.
- A tangent vector is the derivative along a curve, $V = V^\mu\partial_\mu$. A one-form is a linear map on vectors; the gradient $\dd f$ is the basic example.
- Tensors are multilinear maps. Components transform with one Jacobian per index, so a tensor equation true in one chart is true in all. Contraction pairs one upper with one lower index.
- The metric gives lengths, angles, proper time and light cones, and moves indices up and down. Its signature here is $(-,+,+,+)$.
- Measurements are scalar products with an orthonormal frame: energy is $E = -p\cdot u$, and $\gamma = -u\cdot w/c^2$ for two four-velocities.
- Coordinates can make $g_{\mu\nu} = \eta_{\mu\nu}$ and all first derivatives zero at an event. Of the $100$ second derivatives, $20$ combinations cannot be removed; they are curvature.
- The invariant volume element is $\sqrt{-g}\,\dd^4x$.
- To change signature, count the uses of the metric: $V^\mu$ keeps its sign, $V_\mu$ and $V\cdot V$ change it.
:::

## Exercises {#exercises}

::: exercise A boat on the radar {level=1 check="5"}
A harbour radar at the origin of polar coordinates reports a boat at $r = 400\,\mathrm{m}$ with $V^r = 3.0\,\mathrm{m/s}$ and $V^\phi = 0.010\,\mathrm{rad/s}$. Find its speed in metres per second.
::: solution
The metric of the plane is $\dd s^2 = \dd r^2 + r^2\dd\phi^2$, so

$$
\abs{V}^2 = g_{\mu\nu}V^\mu V^\nu = (V^r)^2 + r^2(V^\phi)^2 = 3.0^2 + (400\times 0.010)^2 = 9.0 + 16.0 = 25.0\,\mathrm{m^2/s^2} .
$$

The speed is $5.0\,\mathrm{m/s}$. Adding the squares of the components without the metric would add quantities with different units.
:::
:::

::: exercise Slow, and yet too fast {level=1 check="187.2"}
Near a black hole, at $r = 2r_s$, two events on the same radius are separated by $\dd t = 1.000\,\mu\mathrm{s}$ and $\dd r = 200.0\,\mathrm{m}$. A signal between them would have the coordinate speed $2.0\times 10^{8}\,\mathrm{m/s}$, less than $c$. Can one be sent? Give $\sqrt{\abs{\dd s^2}}$ in metres to four significant figures.
::: solution
At $r = 2r_s$ the Schwarzschild metric has $f = 1/2$:

$$
\dd s^2 = -\tfrac12(c\,\dd t)^2 + 2\,\dd r^2 = -\tfrac12(299.792\,\mathrm{m})^2 + 2(200.0\,\mathrm{m})^2 = -44\,938 + 80\,000 = 35\,062\,\mathrm{m^2} .
$$

The interval is positive, so the separation is spacelike and no signal can connect the events. The proper distance between them is $\sqrt{35\,062} = 187.2\,\mathrm{m}$. Light has the coordinate speed $fc = c/2$ here, and $200\,\mathrm{m}$ per microsecond is faster than that.
:::
:::

::: exercise Counting components {level=1 check="4"}
How many independent components has a totally antisymmetric tensor of type $(0,3)$ in four dimensions?
::: solution
A component vanishes if two indices are equal, and components with the same three distinct values differ only in sign. So there is one independent component for each choice of three different values out of four: $\binom43 = 4$, namely $T_{012}$, $T_{013}$, $T_{023}$ and $T_{123}$. In $n$ dimensions an antisymmetric tensor with $k$ indices has $\binom nk$.
:::
:::

::: exercise The sphere in stereographic coordinates {level=2}
On a sphere of radius $a$, the inverse of the projection of [[#ex-stereographic]] is

$$
x = \frac{2au}{1 + u^2 + w^2}, \qquad y = \frac{2aw}{1 + u^2 + w^2}, \qquad z = a\,\frac{u^2 + w^2 - 1}{1 + u^2 + w^2}
$$

(we write $w$ for the second coordinate). Find the metric in these coordinates, and check that the total area is $4\pi a^2$.
::: hint
Use polar coordinates $u = q\cos\phi$, $w = q\sin\phi$ in the plane, and relate $q$ to $\theta$.
:::
::: solution
Put $u = q\cos\phi$, $w = q\sin\phi$. Then $a\sin\theta = \sqrt{x^2 + y^2} = 2aq/(1 + q^2)$ and $\cos\theta = (q^2 - 1)/(q^2 + 1)$. Differentiate the second relation:

$$
-\sin\theta\,\dd\theta = \frac{4q\,\dd q}{(1 + q^2)^2} \quad\Longrightarrow\quad \dd\theta = -\frac{4q}{(1 + q^2)^2}\cdot\frac{1 + q^2}{2q}\,\dd q = -\frac{2\,\dd q}{1 + q^2} .
$$

Insert both in [[#eq-sphere-metric]]:

$$
\dd s^2 = a^2\left[\frac{4\,\dd q^2}{(1 + q^2)^2} + \frac{4q^2\,\dd\phi^2}{(1 + q^2)^2}\right] = \frac{4a^2(\dd u^2 + \dd w^2)}{(1 + u^2 + w^2)^2} .
$$

The metric is a function times the flat one, so angles on the map are true angles on the sphere. The area element is $\sqrt{\det g}\,\dd u\,\dd w = 4a^2(1 + q^2)^{-2}\,q\,\dd q\,\dd\phi$, and the total area is

$$
2\pi\int_0^\infty\frac{4a^2q\,\dd q}{(1 + q^2)^2} = 4\pi a^2\int_1^\infty\frac{\dd s}{s^2} = 4\pi a^2, \qquad s = 1 + q^2 .
$$

The missing pole has no area.
:::
:::

::: exercise Two vectors with one name {level=2 #exr-partial-r}
Let $v = ct + r_*$ with $\dd r_*/\dd r = 1/f$, $f = 1 - r_s/r$. Express the coordinate basis vectors of the chart $(v, r)$ in terms of $\partial_0$ and $\partial_r$ of the chart $(x^0, r)$, and find the scalar products $\partial_r\cdot\partial_r$ in both charts.
::: hint
Write $\bar\partial$ for the vectors of the second chart, and use $\bar\partial_r = (\partial x^\mu/\partial r)_v\,\partial_\mu$.
:::
::: solution
Write $\bar\partial_v, \bar\partial_r$ for the basis of $(v, r)$. The old coordinates in terms of the new ones are $x^0 = v - r_*(r)$ and $r = r$, so

$$
\bar\partial_v = \pdv{x^0}{v}\,\partial_0 = \partial_0, \qquad \bar\partial_r = \Bigl(\pdv{x^0}{r}\Bigr)_v\partial_0 + \partial_r = -\frac1f\,\partial_0 + \partial_r .
$$

The function $r$ is the same, but $\bar\partial_r \neq \partial_r$: moving in $r$ at constant $v$ means moving back in $t$ at the same time. In the first chart $\partial_r\cdot\partial_r = g_{rr} = 1/f > 0$ for $r > r_s$: spacelike. In the second,

$$
\bar\partial_r\cdot\bar\partial_r = \frac{1}{f^2}\,g_{00} + g_{rr} = -\frac{f}{f^2} + \frac1f = 0 ,
$$

a null vector. It points along the ingoing light rays, on which $v$ is constant. This agrees with $g_{rr} = 0$ in [[gravitation/black-holes#eq-ef|the Eddington–Finkelstein form of the metric]].
:::
:::

::: exercise A photon chasing a falling observer {level=2 check="2/3"}
A photon is sent radially inwards from far away, where static observers measure the energy $E_\infty$. At $r = 4r_s$ it overtakes an observer who has fallen radially from rest at infinity. Find the energy that this observer measures, in units of $E_\infty$, and compare it with the energy measured by a static observer at the same place.
::: hint
For the photon, $p^0 = E_\infty/(cf)$; then $p\cdot p = 0$ fixes $p^r$. The first relation expresses the conservation of $-p_0$, which the next chapter proves.
:::
::: solution
The photon has $p^0 = E_\infty/(cf)$. From $-f(p^0)^2 + (p^r)^2/f = 0$ and inward motion, $p^r = -fp^0 = -E_\infty/c$. The observer has, as in [[#ex-accretion]], $u^0 = c/f$ and $u^r = -cs$ with $s = \sqrt{r_s/r}$, and $f = 1 - s^2$. Then

$$
E = -p\cdot u = fp^0u^0 - \frac{p^ru^r}{f} = \frac{E_\infty}{f} - \frac{E_\infty s}{f} = \frac{1 - s}{1 - s^2}\,E_\infty = \frac{E_\infty}{1 + s} .
$$

At $r = 4r_s$, $s = 1/2$ and $E = \tfrac23E_\infty$, a redshift. The static observer has $u^0 = c/\sqrt f$, $u^r = 0$, and measures $E_\infty/\sqrt f = E_\infty/\sqrt{0.75} = 1.155\,E_\infty$, a blueshift. The falling observer runs away from the light at speed $sc = c/2$, and the Doppler factor $\sqrt{(1 - s)/(1 + s)} = 0.577$ turns $1.155$ into $0.667$. One photon and one event have two energies, because energy belongs to the pair of photon and observer.
:::
:::

::: exercise Translating the Klein–Gordon equation {level=2}
In a text with signature $(+,-,-,-)$ a relativistic wave equation reads $\bigl(\partial_\mu\partial^\mu + m^2c^2/\hbar^2\bigr)\psi = 0$. Write it in our signature. Then check that a plane wave $\psi = e^{ik_\mu x^\mu}$ gives $E^2 = p^2c^2 + m^2c^4$ with $k_\mu = p_\mu/\hbar$.
::: solution
The operator $\partial_\mu\partial^\mu = g^{\mu\nu}\partial_\mu\partial_\nu$ uses the inverse metric once, so it changes sign. The mass term uses no metric. In our signature the equation is

$$
\Bigl(\partial_\mu\partial^\mu - \frac{m^2c^2}{\hbar^2}\Bigr)\psi = 0, \qquad \partial_\mu\partial^\mu = -\frac{1}{c^2}\frac{\partial^2}{\partial t^2} + \nabla^2 .
$$

For the plane wave $\partial_\mu\partial^\mu\psi = -k_\mu k^\mu\psi$, so $k_\mu k^\mu = -m^2c^2/\hbar^2$, that is $p_\mu p^\mu = -m^2c^2$. With $p^\mu = (E/c, \mathbf p)$ this reads $-E^2/c^2 + p^2 = -m^2c^2$, which is $E^2 = p^2c^2 + m^2c^4$. In our signature the phase $k_\mu x^\mu = \mathbf k\cdot\mathbf x - \omega t$ is the usual one, without an extra minus sign in the exponent.
:::
:::

::: exercise Squaring the Levi-Civita tensor {level=2 check="-24"}
Compute $\varepsilon_{\mu\nu\rho\sigma}\,\varepsilon^{\mu\nu\rho\sigma}$ in a four-dimensional spacetime with signature $(-,+,+,+)$.
::: solution
From [[#eq-levi-civita]] each term of the sum is

$$
\sqrt{-g}\,[\mu\nu\rho\sigma]\cdot\Bigl(-\frac{1}{\sqrt{-g}}\Bigr)[\mu\nu\rho\sigma] = -[\mu\nu\rho\sigma]^2 .
$$

The square is $1$ for each of the $4! = 24$ permutations and $0$ otherwise, so the sum is $-24$. The minus sign comes from the single time direction. In Euclidean space of three dimensions the corresponding sum is $+3! = 6$.
:::
:::

::: exercise The quotient theorem {level=3}
Suppose that an array $T_{\mu\nu}$, given in every coordinate system, has the property that for *every* vector $V^\nu$ the products $T_{\mu\nu}V^\nu$ are the components of a one-form. Prove that $T_{\mu\nu}$ is a tensor. Show with an example that the statement is false if the property is known for one vector field only.
::: hint
Write the one-form law for $\omega_\mu = T_{\mu\nu}V^\nu$, express $V$ in terms of $V'$, and use the fact that $V'$ is arbitrary.
:::
::: solution
Let $\omega_\mu = T_{\mu\nu}V^\nu$ and $\omega'_\mu = T'_{\mu\nu}V'^\nu$. By assumption $\omega'_\mu = (\partial x^\alpha/\partial x'^\mu)\,\omega_\alpha$. The inverse of the vector law is $V^\beta = (\partial x^\beta/\partial x'^\nu)V'^\nu$. Hence

$$
T'_{\mu\nu}V'^\nu = \pdv{x^\alpha}{x'^\mu}\,T_{\alpha\beta}V^\beta = \pdv{x^\alpha}{x'^\mu}\,\pdv{x^\beta}{x'^\nu}\,T_{\alpha\beta}\,V'^\nu .
$$

So the array $X_{\mu\nu} = T'_{\mu\nu} - (\partial x^\alpha/\partial x'^\mu)(\partial x^\beta/\partial x'^\nu)T_{\alpha\beta}$ satisfies $X_{\mu\nu}V'^\nu = 0$ for every $V'$. Choose $V'$ with a single nonzero component, $V'^\nu = \delta^\nu_\lambda$. Then $X_{\mu\lambda} = 0$ for every $\lambda$, which is the tensor law.

For the counterexample, let $V$ be a single vector field with $V^0 = 0$ in one chart $x^\mu$, and define the array by $T_{\mu0} = 1$, $T_{\mu i} = 0$ in the chart $x^\mu$ and $T'_{\mu\nu} = 0$ in every other chart. Then $T_{\mu\nu}V^\nu = 0$ in all charts, which is a one-form, but an array that vanishes in one chart and not in another is no tensor.
:::
:::

::: exercise Right angles in spacetime {level=3}
Prove two facts that will be used often. (a) A nonzero vector orthogonal to a timelike vector is spacelike. (b) Two nonzero null vectors that are orthogonal to each other are proportional.
::: hint
All statements are about scalar products at one point, so work in an orthonormal frame. For (a), choose the frame with $e_{(0)}$ along the timelike vector. For (b), use the condition for equality in the Cauchy–Schwarz inequality.
:::
::: solution
(a) Let $u$ be timelike. Choose an orthonormal frame with $e_{(0)}$ proportional to $u$. If $V\cdot u = 0$, then $V^{(0)} = -V\cdot e_{(0)} = 0$, so $V\cdot V = \sum_i(V^{(i)})^2$. This is positive unless all $V^{(i)}$ vanish, and then $V = 0$. So $V$ is spacelike.

(b) Let $k$ and $l$ be null with $k\cdot l = 0$. In any orthonormal frame write $k = (k^0, \mathbf k)$ and $l = (l^0, \mathbf l)$. The null conditions say $\abs{\mathbf k}^2 = (k^0)^2$ and $\abs{\mathbf l}^2 = (l^0)^2$. If $k^0$ were zero, $\mathbf k$ would vanish too, so $k^0 \neq 0$ and $\mathbf k \neq 0$. Orthogonality says $\mathbf k\cdot\mathbf l = k^0l^0$, so

$$
(\mathbf k\cdot\mathbf l)^2 = (k^0)^2(l^0)^2 = \abs{\mathbf k}^2\,\abs{\mathbf l}^2 .
$$

This is equality in the Cauchy–Schwarz inequality for ordinary three-vectors, which holds only if $\mathbf l = \alpha\mathbf k$ for some number $\alpha$. Then $k^0l^0 = \alpha\abs{\mathbf k}^2 = \alpha(k^0)^2$, so $l^0 = \alpha k^0$, and $l = \alpha k$.

Fact (b) has a strange consequence: on a null surface, the vector normal to the surface is null and therefore orthogonal to itself, so it also lies *in* the surface. The horizon of a black hole is such a surface.
:::
:::

::: exercise Local inertial coordinates on a globe {level=3 #exr-normal}
Near the north pole of a sphere of radius $a$, use $x = a\theta\cos\phi$ and $y = a\theta\sin\phi$, the coordinates of a map with true distances from the pole. Show that up to terms of second order in the coordinates

$$
\dd s^2 = \dd x^2 + \dd y^2 - \frac{(x\,\dd y - y\,\dd x)^2}{3a^2} + \cdots ,
$$

so that the metric is $\delta_{ij}$ with vanishing first derivatives at the pole. How large is the correction $100\,\mathrm{km}$ from the pole of the Earth ($a = 6371\,\mathrm{km}$)?
::: hint
Write $R = a\theta = \sqrt{x^2 + y^2}$, expand $\sin^2\theta$ to fourth order, and note that $R^2\dd\phi = x\,\dd y - y\,\dd x$.
:::
::: solution
With $R = a\theta$ the metric [[#eq-sphere-metric]] is $\dd s^2 = \dd R^2 + a^2\sin^2(R/a)\,\dd\phi^2$. Expand

$$
a^2\sin^2\frac Ra = a^2\Bigl(\frac Ra - \frac{R^3}{6a^3} + \cdots\Bigr)^2 = R^2 - \frac{R^4}{3a^2} + \cdots .
$$

Therefore

$$
\dd s^2 = \bigl(\dd R^2 + R^2\dd\phi^2\bigr) - \frac{(R^2\dd\phi)^2}{3a^2} + \cdots = \dd x^2 + \dd y^2 - \frac{(x\,\dd y - y\,\dd x)^2}{3a^2} + \cdots ,
$$

because $(R, \phi)$ are polar coordinates of the $(x, y)$ plane, where $R^2\dd\phi = x\,\dd y - y\,\dd x$. In components, $g_{xx} = 1 - y^2/(3a^2)$, $g_{xy} = xy/(3a^2)$ and $g_{yy} = 1 - x^2/(3a^2)$. All corrections are quadratic, so the first derivatives vanish at the pole; the second derivatives do not. They carry the one curvature number $1/a^2$ that a surface has.

At $R = 100\,\mathrm{km}$ the correction to the squared length of an east–west step is $R^2/(3a^2) = (100/6371)^2/3 = 8.2\times 10^{-5}$, so lengths across the map are wrong by about four parts in $10^5$. On a town plan nobody notices that the Earth is round.
:::
:::
