Take two ball bearings to the International Space Station and release them one metre apart, one directly above the other as seen from the Earth, and at rest relative to each other in a frame that gyroscopes hold fixed. (The station itself turns once per orbit.) Both float; in the falling station gravity seems to have been abolished. Come back after a minute. They are now $4.6\,\mathrm{mm}$ farther apart than before. Nobody touched them, and nothing in the station pushed them.

The effect is tiny, but it cannot be argued away. By [[general-relativity/geodesics]] we can choose coordinates in which all Christoffel symbols vanish at the place of the first ball. No choice makes them vanish throughout a region that contains both. What is left of gravity when everything that depends on the frame has been removed is a tensor, and it is built from the derivatives of the Christoffel symbols. It is the Riemann curvature tensor.

We meet it in three forms: as the failure of covariant derivatives to commute, as the turning of a vector carried round a small loop, and as the relative acceleration of neighbouring geodesics. The first gives the formula, the second the geometry, the third the measurement. Then we take the tensor apart, since Einstein's equation uses only one half of it. As before, do the calculations on the sphere by hand; the star comes later.

## The Riemann tensor {#riemann}

Partial derivatives commute. For covariant derivatives we have to look. Start from $\nabla_\nu V^\rho = \partial_\nu V^\rho + \Gamma^\rho{}_{\nu\sigma}V^\sigma$, which is a tensor of type $(1,1)$, and differentiate again:

$$
\nabla_\mu\nabla_\nu V^\rho = \partial_\mu\bigl(\nabla_\nu V^\rho\bigr) + \Gamma^\rho{}_{\mu\lambda}\nabla_\nu V^\lambda - \Gamma^\lambda{}_{\mu\nu}\nabla_\lambda V^\rho .
$$

Insert the first derivative and expand:

$$
\nabla_\mu\nabla_\nu V^\rho = \partial_\mu\partial_\nu V^\rho + (\partial_\mu\Gamma^\rho{}_{\nu\sigma})V^\sigma + \Gamma^\rho{}_{\nu\sigma}\partial_\mu V^\sigma + \Gamma^\rho{}_{\mu\lambda}\partial_\nu V^\lambda + \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma}V^\sigma - \Gamma^\lambda{}_{\mu\nu}\nabla_\lambda V^\rho .
$$

Now subtract the same expression with $\mu$ and $\nu$ exchanged. The first and the last terms are symmetric and cancel. The third and fourth terms change places and cancel as a pair. No derivative of $V$ survives.

::: definition Riemann tensor {#def-riemann}
The **Riemann curvature tensor** is defined by

$$
[\nabla_\mu, \nabla_\nu]V^\rho = \nabla_\mu\nabla_\nu V^\rho - \nabla_\nu\nabla_\mu V^\rho = R^\rho{}_{\sigma\mu\nu}V^\sigma
$$ {#eq-commutator}

for every vector field $V$. Its components are

$$
R^\rho{}_{\sigma\mu\nu} = \partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\Gamma^\rho{}_{\mu\sigma} + \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma} .
$$ {#eq-riemann}
:::

The left side of [[#eq-commutator]] is a tensor, and it is given by a linear operation on the value of $V$ at the point. By the quotient theorem, proved as an exercise in [[general-relativity/tensors]], $R^\rho{}_{\sigma\mu\nu}$ is a tensor, although no single term of [[#eq-riemann]] is one. For a scalar $\omega_\rho V^\rho$ the derivatives do commute, and the product rule then gives the version for one-forms,

$$
[\nabla_\mu, \nabla_\nu]\,\omega_\sigma = -R^\rho{}_{\sigma\mu\nu}\,\omega_\rho .
$$ {#eq-commutator-form}

For a tensor of higher rank there is one such term for each index.

::: warning Sign conventions
There are two choices of sign for [[#eq-riemann]] and two for the contraction that gives the Ricci tensor, and textbooks use all combinations. We follow Misner, Thorne and Wheeler, and Carroll. A quick test of any book is the sphere: with our conventions its curvature scalar is positive.
:::

::: example The sphere by hand {#ex-sphere}
Compute the Riemann tensor of the sphere $\dd s^2 = a^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$.
::: solution
The Christoffel symbols are $\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta$ and $\Gamma^\phi{}_{\theta\phi} = \Gamma^\phi{}_{\phi\theta} = \cot\theta$. Take the component $R^\theta{}_{\phi\theta\phi}$, that is $\rho = \theta$, $\sigma = \phi$, $\mu = \theta$, $\nu = \phi$:

$$
R^\theta{}_{\phi\theta\phi} = \partial_\theta\Gamma^\theta{}_{\phi\phi} - \partial_\phi\Gamma^\theta{}_{\theta\phi} + \Gamma^\theta{}_{\theta\lambda}\Gamma^\lambda{}_{\phi\phi} - \Gamma^\theta{}_{\phi\lambda}\Gamma^\lambda{}_{\theta\phi} .
$$

The second term is zero because nothing depends on $\phi$, the third because $\Gamma^\theta{}_{\theta\lambda} = 0$. In the fourth only $\lambda = \phi$ contributes. So

$$
R^\theta{}_{\phi\theta\phi} = -(\cos^2\theta - \sin^2\theta) + \sin\theta\cos\theta\cot\theta = \sin^2\theta .
$$

Lower the first index with $g_{\theta\theta} = a^2$: $R_{\theta\phi\theta\phi} = a^2\sin^2\theta$. We shall see below that a surface has only one independent component, so this is the complete answer. In terms of the measured components along unit vectors, divide by $g_{\theta\theta}g_{\phi\phi} = a^4\sin^2\theta$: the result is $1/a^2$, the same at every point.
:::
:::

### Round a small loop

::: proposition Transport round a parallelogram {#prop-loop}
Let a vector $V$ be parallel transported from $p$ round the small parallelogram with sides $a^\mu$ and $b^\mu$, first along $a$, then $b$, then $-a$, then $-b$. To second order in the size of the loop it returns changed by

$$
\Delta V^\rho = -R^\rho{}_{\sigma\mu\nu}\,V^\sigma a^\mu b^\nu .
$$ {#eq-loop}
:::

::: proof
Let $x^\mu$ be coordinates with origin at $p$. The transport equation integrated round the loop is $\Delta V^\rho = -\oint\Gamma^\rho{}_{\nu\sigma}V^\sigma\,\dd x^\nu$. To the order needed we may use first-order expressions for the integrand: $\Gamma^\rho{}_{\nu\sigma}(x) \approx \Gamma^\rho{}_{\nu\sigma} + x^\mu\partial_\mu\Gamma^\rho{}_{\nu\sigma}$ and, from the transport equation itself, $V^\sigma(x) \approx V^\sigma - \Gamma^\sigma{}_{\mu\lambda}x^\mu V^\lambda$, with all symbols on the right taken at $p$. Then

$$
\Delta V^\rho = -\Gamma^\rho{}_{\nu\sigma}V^\sigma\oint\dd x^\nu - \bigl(\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma}\bigr)V^\sigma\oint x^\mu\,\dd x^\nu .
$$

The first integral vanishes for a closed loop. The second is antisymmetric, because $\oint(x^\mu\dd x^\nu + x^\nu\dd x^\mu) = \oint\dd(x^\mu x^\nu) = 0$. For the parallelogram it is $a^\mu b^\nu - a^\nu b^\mu$, which for a unit square traversed anticlockwise in the $xy$ plane is $\oint x\,\dd y = 1$. Contracting with an antisymmetric array picks out the antisymmetric part of the bracket:

$$
\Delta V^\rho = -\bigl(\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\Gamma^\rho{}_{\mu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma} + \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma}\bigr)V^\sigma a^\mu b^\nu .
$$

The bracket is $R^\rho{}_{\sigma\mu\nu}$.
:::

Check this with the sphere. In a frame of unit vectors $e_1$, $e_2$, a loop with sides $\varepsilon e_1$ and $\varepsilon e_2$ turns $V = e_2$ into $e_2 - (\varepsilon^2/a^2)\,e_1$, by [[#eq-loop]] with $R^1{}_{212} = 1/a^2$. That is a rotation by the angle $\varepsilon^2/a^2$ in the sense of the loop: the enclosed area divided by $a^2$. A large loop can be filled with small ones, whose common sides cancel, and the angles add up. This is the result found for a circle of latitude in [[general-relativity/geodesics]], now for a loop of any shape.

::: widget transport
loop: triangle
phi: 90
caption: A triangle on the sphere with one corner at the pole and two right angles on the equator. All three sides are great circles, so nothing turns along the way, and still the vector comes back turned. With the opening angle $90^\circ$ at the pole the triangle covers an eighth of the sphere, $\tfrac12\pi a^2$, and the vector turns by $90^\circ$. Change the opening angle and check that the turn is always equal to it: the angle sum of the triangle exceeds $180^\circ$ by exactly the enclosed area over $a^2$.
:::

## Symmetries of the Riemann tensor {#symmetries}

A tensor with four indices has $256$ components in four dimensions. Almost all of them are redundant.

::: theorem Symmetries {#thm-riemann-symmetries}
The components $R_{\rho\sigma\mu\nu} = g_{\rho\lambda}R^\lambda{}_{\sigma\mu\nu}$ satisfy

$$
\begin{aligned}
R_{\rho\sigma\mu\nu} &= -R_{\rho\sigma\nu\mu}, &\qquad R_{\rho\sigma\mu\nu} &= -R_{\sigma\rho\mu\nu},\\
R_{\rho\sigma\mu\nu} &= R_{\mu\nu\rho\sigma}, & R_{\rho\sigma\mu\nu} + R_{\rho\mu\nu\sigma} + R_{\rho\nu\sigma\mu} &= 0 .
\end{aligned}
$$ {#eq-symmetries}

In $n$ dimensions $\tfrac1{12}n^2(n^2 - 1)$ components are independent: $1$ for $n = 2$, $6$ for $n = 3$, and $20$ for $n = 4$.
:::

::: proof
These are tensor equations, so it is enough to prove them at one point in one system of coordinates. Take local inertial coordinates at $p$, where $\Gamma = 0$ and $\partial g = 0$. Then the products in [[#eq-riemann]] vanish, and $g_{\rho\lambda}$ can be moved through the derivative:

$$
R_{\rho\sigma\mu\nu} = \tfrac12\partial_\mu\bigl(\partial_\nu g_{\rho\sigma} + \partial_\sigma g_{\rho\nu} - \partial_\rho g_{\nu\sigma}\bigr) - \tfrac12\partial_\nu\bigl(\partial_\mu g_{\rho\sigma} + \partial_\sigma g_{\rho\mu} - \partial_\rho g_{\mu\sigma}\bigr) .
$$

The first terms of the two brackets cancel, and

$$
R_{\rho\sigma\mu\nu} = \tfrac12\bigl(\partial_\mu\partial_\sigma g_{\rho\nu} + \partial_\nu\partial_\rho g_{\sigma\mu} - \partial_\mu\partial_\rho g_{\sigma\nu} - \partial_\nu\partial_\sigma g_{\rho\mu}\bigr) \qquad\text{at } p .
$$ {#eq-riemann-lic}

Exchanging $\mu$ with $\nu$, or $\rho$ with $\sigma$, exchanges a positive with a negative term each time. Exchanging the pair $\rho\sigma$ with the pair $\mu\nu$ reproduces the four terms. In the cyclic sum over $\sigma, \mu, \nu$ the twelve terms cancel in pairs; for example $\partial_\mu\partial_\sigma g_{\rho\nu}$ appears with a plus sign in $R_{\rho\sigma\mu\nu}$ and with a minus sign in $R_{\rho\mu\nu\sigma}$.

*Counting.* By the first two symmetries the tensor is a matrix whose rows and columns are labelled by antisymmetric index pairs, of which there are $N = \tfrac12n(n-1)$. By the third the matrix is symmetric, which leaves $\tfrac12N(N+1)$ components. The cyclic identity is a new condition only when all four indices are different: if two are equal, it follows from the other symmetries. For four given different values it is one condition. So

$$
\tfrac12N(N+1) - \binom n4 = \tfrac18n(n-1)(n^2 - n + 2) - \tfrac1{24}n(n-1)(n-2)(n-3) = \tfrac1{12}n^2(n^2-1) .
$$

For $n = 4$ this is $21 - 1 = 20$.
:::

The number $20$ is the number of second derivatives of the metric that no choice of coordinates can remove, found by a different count in [[general-relativity/tensors#thm-local-frame]]. The Riemann tensor contains all the information that the metric has to second order, and nothing else.

## When is a space flat? {#flat}

If coordinates exist in which $g_{\mu\nu} = \eta_{\mu\nu}$ throughout a region, then $\Gamma = 0$ and the Riemann tensor vanishes there, in all coordinates. The converse is what makes the tensor useful.

::: theorem Vanishing curvature means flat {#thm-flat}
The Riemann tensor vanishes throughout a neighbourhood of $p$ if and only if there are coordinates near $p$ in which $g_{\mu\nu} = \eta_{\mu\nu}$ at every point of a neighbourhood.
:::

::: proof
One direction was just given. For the other we give the main steps.

*Step 1: transport does not depend on the path.* Join $p$ to a nearby point $q$ by two paths. The strip between them can be divided into $N^2$ small cells of side of order $1/N$. By [[#prop-loop]] with $R = 0$, transport round a cell changes a vector by terms of third order, $O(1/N^3)$, and all cells together by $O(1/N)$. Let $N \to \infty$: both paths give the same vector at $q$.

*Step 2: a constant frame.* Choose an orthonormal frame $e_{(a)}$ at $p$ and transport it to all points near $p$. By step 1 this defines four vector fields with $\nabla_\mu e_{(a)} = 0$. They are orthonormal everywhere, because transport preserves scalar products.

*Step 3: coordinates.* Let $\omega^{(a)}$ be the dual one-forms, $\omega^{(a)}(e_{(b)}) = \delta^a_b$. They are covariantly constant too. Since the connection has no torsion, $\partial_\mu\omega_\nu - \partial_\nu\omega_\mu = \nabla_\mu\omega_\nu - \nabla_\nu\omega_\mu = 0$. A one-form with vanishing curl is locally a gradient, so $\omega^{(a)} = \dd y^a$ for four functions $y^a$. They are independent, and we use them as coordinates. Then $g = \eta_{ab}\,\omega^{(a)}\omega^{(b)} = \eta_{ab}\,\dd y^a\,\dd y^b$.

The limit in step 1 and the smoothness of the fields in step 2 need some analysis, which Spivak carries out in the second volume of *A Comprehensive Introduction to Differential Geometry*.
:::

The theorem gives a procedure for the question "is this gravity or only a strange chart?" For the Rindler metric $-\rho^2\dd\omega^2 + \dd\rho^2$, with $\Gamma^\rho{}_{\omega\omega} = \rho$ and $\Gamma^\omega{}_{\omega\rho} = 1/\rho$, the single independent component is

$$
R^\rho{}_{\omega\rho\omega} = \partial_\rho\Gamma^\rho{}_{\omega\omega} - \Gamma^\rho{}_{\omega\omega}\Gamma^\omega{}_{\rho\omega} = 1 - \rho\cdot\frac1\rho = 0 .
$$

It is a flat spacetime, and an observer who feels a uniform "gravity" there is accelerating. The theorem is local. A cylinder and a cone (without its tip) are flat at every point, though they are not planes.

## Ricci, Einstein and Weyl {#ricci}

::: definition Ricci tensor and curvature scalar {#def-ricci}
The **Ricci tensor** and the **curvature scalar** (or Ricci scalar) are

$$
R_{\mu\nu} = R^\lambda{}_{\mu\lambda\nu}, \qquad R = g^{\mu\nu}R_{\mu\nu} .
$$ {#eq-ricci}
:::

By the pair symmetry $R_{\mu\nu} = g^{\lambda\kappa}R_{\kappa\mu\lambda\nu} = g^{\lambda\kappa}R_{\lambda\nu\kappa\mu} = R_{\nu\mu}$, so the Ricci tensor is symmetric, with $10$ components in four dimensions. Any other contraction of the Riemann tensor is zero or $\pm R_{\mu\nu}$. For the sphere, [[#ex-sphere]] gives $R_{\phi\phi} = R^\theta{}_{\phi\theta\phi} = \sin^2\theta$ and $R_{\theta\theta} = R^\phi{}_{\theta\phi\theta} = 1$, that is

$$
R_{\mu\nu} = \frac{1}{a^2}\,g_{\mu\nu}, \qquad R = \frac{2}{a^2} .
$$ {#eq-sphere-ricci}

What part of the curvature does the Ricci tensor miss?

::: definition Weyl tensor {#def-weyl}
In $n \ge 3$ dimensions the **Weyl tensor** is the Riemann tensor with all its traces removed,

$$
\begin{aligned}
C_{\rho\sigma\mu\nu} = R_{\rho\sigma\mu\nu} &- \frac{1}{n-2}\bigl(g_{\rho\mu}R_{\sigma\nu} - g_{\rho\nu}R_{\sigma\mu} - g_{\sigma\mu}R_{\rho\nu} + g_{\sigma\nu}R_{\rho\mu}\bigr)\\
&+ \frac{R}{(n-1)(n-2)}\bigl(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu}\bigr) .
\end{aligned}
$$ {#eq-weyl}

It has the symmetries [[#eq-symmetries]], and every contraction of it vanishes.
:::

To check the last statement contract with $g^{\rho\mu}$. The three groups of terms give $R_{\sigma\nu}$, then $-\frac{1}{n-2}\bigl((n-2)R_{\sigma\nu} + g_{\sigma\nu}R\bigr)$, then $+\frac{1}{n-2}\,g_{\sigma\nu}R$, and the sum is zero. The balance between the two parts depends on the dimension.

| dimension | Riemann | Ricci | Weyl | consequence |
|---|---|---|---|---|
| $2$ | $1$ | $1$ (only $R$) | none | $R_{\rho\sigma\mu\nu} = \tfrac12R\,(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$ |
| $3$ | $6$ | $6$ | $0$ | $R_{\mu\nu} = 0$ implies flat |
| $4$ | $20$ | $10$ | $10$ | curvature is possible where $R_{\mu\nu} = 0$ |

In two dimensions the formula in the table holds because both sides have the symmetries of a tensor with one independent component, and the double contraction gives $R$ on both sides. The curvature scalar is twice the Gaussian curvature $K$ of the surface, the product of its two principal curvatures. In three dimensions a Weyl tensor has no room to exist ([[#exr-three]]).

The fourth line is why gravity is interesting. Einstein's equation will tell us that the Ricci tensor at a point is fixed by the matter at that point. If that were all the curvature, there would be no gravity outside a star. The ten components of the Weyl tensor can be nonzero in empty space. They carry the tides of the Moon, the field of a black hole, and gravitational waves.

::: quiz
At a certain event in empty space, far from any matter, the Ricci tensor vanishes. Which statement is correct?
- [ ] Spacetime is flat near this event.
- [ ] Freely falling particles near this event keep constant distances.
- [x] The curvature there is described entirely by the Weyl tensor, which may be nonzero.
- [ ] The curvature scalar may still be nonzero.
::: solution
With $R_{\mu\nu} = 0$, also $R = 0$, and [[#eq-weyl]] gives $C_{\rho\sigma\mu\nu} = R_{\rho\sigma\mu\nu}$. In four dimensions ten components can still be nonzero. They are the tidal field, which changes the distances of falling particles. The Earth's field outside the Earth is an example.
:::
:::

## The Bianchi identity {#bianchi}

The components of the Riemann tensor at different points are not independent either. They satisfy a differential identity, and one of its contractions decides the form of Einstein's equation.

::: theorem Bianchi identity {#thm-bianchi}
The Riemann tensor of a Levi-Civita connection satisfies

$$
\nabla_\lambda R^\rho{}_{\sigma\mu\nu} + \nabla_\mu R^\rho{}_{\sigma\nu\lambda} + \nabla_\nu R^\rho{}_{\sigma\lambda\mu} = 0 .
$$ {#eq-bianchi}
:::

::: proof
Take local inertial coordinates at $p$. There $\nabla_\lambda = \partial_\lambda$. In $\partial_\lambda$ of [[#eq-riemann]] each term that comes from a product $\Gamma\Gamma$ still contains an undifferentiated $\Gamma$, and vanishes at $p$. So at $p$

$$
\nabla_\lambda R^\rho{}_{\sigma\mu\nu} = \partial_\lambda\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\lambda\partial_\nu\Gamma^\rho{}_{\mu\sigma} .
$$

Add the two cyclic permutations of $(\lambda, \mu, \nu)$:

$$
\bigl(\partial_\lambda\partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\lambda\partial_\nu\Gamma^\rho{}_{\mu\sigma}\bigr) + \bigl(\partial_\mu\partial_\nu\Gamma^\rho{}_{\lambda\sigma} - \partial_\mu\partial_\lambda\Gamma^\rho{}_{\nu\sigma}\bigr) + \bigl(\partial_\nu\partial_\lambda\Gamma^\rho{}_{\mu\sigma} - \partial_\nu\partial_\mu\Gamma^\rho{}_{\lambda\sigma}\bigr) = 0 ,
$$

because partial derivatives commute. The left side of [[#eq-bianchi]] is a tensor that vanishes in one system of coordinates at $p$. It vanishes in all, and $p$ was arbitrary.
:::

Now contract. Set $\rho = \mu$ and sum. The first term gives $\nabla_\lambda R_{\sigma\nu}$. In the third, $R^\mu{}_{\sigma\lambda\mu} = -R^\mu{}_{\sigma\mu\lambda} = -R_{\sigma\lambda}$. So

$$
\nabla_\lambda R_{\sigma\nu} + \nabla_\mu R^\mu{}_{\sigma\nu\lambda} - \nabla_\nu R_{\sigma\lambda} = 0 .
$$

Contract again with $g^{\sigma\nu}$, which passes through $\nabla$. The first term becomes $\nabla_\lambda R$ and the third $-\nabla^\sigma R_{\sigma\lambda}$. In the second, $g^{\sigma\nu}R^\mu{}_{\sigma\nu\lambda} = R^{\mu\nu}{}_{\nu\lambda} = -R^{\nu\mu}{}_{\nu\lambda} = -R^\mu{}_\lambda$. Hence $\nabla_\lambda R - 2\nabla^\mu R_{\mu\lambda} = 0$.

::: definition Einstein tensor {#def-einstein-tensor}
The **Einstein tensor** is $G_{\mu\nu} = R_{\mu\nu} - \tfrac12R\,g_{\mu\nu}$. By the **contracted Bianchi identity** just derived its divergence vanishes for every metric:

$$
\nabla^\mu R_{\mu\nu} = \tfrac12\nabla_\nu R \qquad\Longleftrightarrow\qquad \nabla^\mu G_{\mu\nu} = 0 .
$$ {#eq-contracted-bianchi}
:::

This is an identity, like $\nabla\cdot(\nabla\times\mathbf A) = 0$, and not an equation of motion. Electrodynamics has a parallel. There the antisymmetry of the field tensor makes $\partial_\nu\partial_\mu F^{\nu\mu} = 0$ automatically, and Maxwell's equations are possible only because charge is conserved. Here $\nabla^\mu G_{\mu\nu} = 0$ holds automatically, and an equation "$G_{\mu\nu}$ proportional to a source" is possible only if the source is conserved. Energy and momentum are. [[general-relativity/einstein-equation]] starts from this remark.

## Geodesic deviation {#deviation}

How would you measure the Riemann tensor? With the two ball bearings. Consider a family of timelike geodesics $x^\mu(\tau, s)$, where $s$ labels the geodesic and $\tau$ is proper time along it. The vectors

$$
u^\mu = \pdv{x^\mu}{\tau}, \qquad \xi^\mu = \pdv{x^\mu}{s}
$$

are the four-velocity and the **separation vector**: $\xi^\mu\,\dd s$ joins two neighbouring geodesics at equal $\tau$.

::: theorem Geodesic deviation {#thm-deviation}
The separation vector of neighbouring geodesics satisfies

$$
\frac{D^2\xi^\rho}{\dd\tau^2} = R^\rho{}_{\sigma\mu\nu}\,u^\sigma u^\mu\xi^\nu .
$$ {#eq-deviation}
:::

::: proof
Partial derivatives with respect to $\tau$ and $s$ commute, so $\partial u^\mu/\partial s = \partial\xi^\mu/\partial\tau$. Add $\Gamma^\mu{}_{\alpha\beta}\xi^\alpha u^\beta$, which is symmetric in $\xi$ and $u$, to both sides:

$$
\xi^\nu\nabla_\nu u^\mu = u^\nu\nabla_\nu\xi^\mu .
$$ {#eq-lie-dragged}

Now differentiate twice along $u$, using [[#eq-lie-dragged]] first:

$$
\frac{D^2\xi^\rho}{\dd\tau^2} = u^\mu\nabla_\mu\bigl(\xi^\nu\nabla_\nu u^\rho\bigr) = \bigl(u^\mu\nabla_\mu\xi^\nu\bigr)\nabla_\nu u^\rho + u^\mu\xi^\nu\nabla_\mu\nabla_\nu u^\rho .
$$

In the last term exchange the derivatives with [[#eq-commutator]]. In the first use [[#eq-lie-dragged]] again:

$$
\frac{D^2\xi^\rho}{\dd\tau^2} = \bigl(\xi^\mu\nabla_\mu u^\nu\bigr)\nabla_\nu u^\rho + \xi^\nu u^\mu\nabla_\nu\nabla_\mu u^\rho + R^\rho{}_{\sigma\mu\nu}u^\sigma u^\mu\xi^\nu .
$$

The first two terms on the right combine, by the product rule, to $\xi^\nu\nabla_\nu\bigl(u^\mu\nabla_\mu u^\rho\bigr)$. That is zero, because every curve of the family is a geodesic.
:::

In the frame of the falling observer, $u = c\,e_{(0)}$, [[#eq-deviation]] becomes an equation for three spatial components. Since $R^i{}_{00j} = -R^i{}_{0j0}$,

$$
\frac{D^2\xi^i}{\dd\tau^2} = -\mathcal E^i{}_j\,\xi^j, \qquad \mathcal E_{ij} = c^2R_{i0j0} .
$$ {#eq-tidal-tensor}

The symmetric matrix $\mathcal E_{ij}$ is the **tidal tensor**. In a weak static field, [[#eq-riemann]] with $\Gamma^i{}_{00} = \partial_i\Phi/c^2$ from [[general-relativity/geodesics]] gives, to first order in $\Phi$,

$$
\mathcal E_{ij} = c^2\,\partial_j\Gamma^i{}_{00} = \partial_i\partial_j\Phi .
$$ {#eq-newton-tide}

This is Newton's tidal acceleration, $\ddot\xi_i = -\partial_i\partial_j\Phi\,\xi_j$, as in the [[gravitation/equivalence#thm-tidal|gravitation course]]. The dictionary between the two theories now has three lines: the metric corresponds to the potential, the Christoffel symbols to the force, and the Riemann tensor to the tides. The trace of the tidal tensor is $\mathcal E^i{}_i = c^2R_{00} = \nabla^2\Phi$, evaluated in the frame. In empty space Newton says $\nabla^2\Phi = 0$, and this is the strongest hint that the vacuum equation of Einstein's theory should be $R_{\mu\nu} = 0$.

::: widget deviation
K: 0.5
caption: Two geodesics start side by side and parallel on a surface of constant curvature $K$. Their separation obeys $\xi'' = -K\xi$. For $K > 0$ it is a cosine: like two ships that leave the equator for the north on neighbouring meridians, the geodesics meet, whatever their first distance. For $K = 0$ the separation is constant, and for $K < 0$ it grows like a hyperbolic cosine. Set $K$ to zero and then to small values of either sign: the difference from the flat case grows as the square of the distance travelled.
:::

::: example A satellite that measured the Riemann tensor {#ex-goce}
The satellite GOCE orbited the Earth from 2009 to 2013, for most of that time at an altitude of about $255\,\mathrm{km}$. It carried pairs of accelerometers $0.50\,\mathrm{m}$ apart and recorded the differences of their readings. Find the tidal tensor at this altitude, the difference of the readings of a radial pair, and the corresponding component of the Riemann tensor. What did the opening experiment show?
::: solution
With $r = 6371 + 255 = 6626\,\mathrm{km}$ and $GM_\oplus = 3.986\times 10^{14}\,\mathrm{m^3/s^2}$,

$$
\frac{GM_\oplus}{r^3} = 1.370\times 10^{-6}\,\mathrm{s^{-2}}, \qquad \mathcal E_{ij} = \frac{GM_\oplus}{r^3}\,\diag(-2, 1, 1)
$$

in the frame with the first axis radial. The radial component is $-2.74\times 10^{-6}\,\mathrm{s^{-2}}$, or $2740$ of the units called eötvös ($10^{-9}\,\mathrm{s^{-2}}$) in which geophysicists work. Two accelerometers held $0.50\,\mathrm{m}$ apart along the vertical differ by $1.37\times 10^{-6}\,\mathrm{m/s^2}$, in addition to the effect of the satellite's rotation, which was removed. The curvature component is

$$
\abs{R_{1010}} = \frac{2GM_\oplus}{c^2r^3} = \frac{2.74\times 10^{-6}}{(2.998\times 10^{8})^2} = 3.05\times 10^{-23}\,\mathrm{m^{-2}} .
$$

Its inverse square root, a radius of curvature, is $1.8\times 10^{11}\,\mathrm m$, somewhat more than the distance to the Sun. That is why spacetime around us looks flat. GOCE mapped the variations of $\mathcal E_{ij}$ over the Earth and turned them into a map of the geoid, the surface that a sea at rest would have.

At the altitude of the space station, $420\,\mathrm{km}$, $2GM_\oplus/r^3 = 2.55\times 10^{-6}\,\mathrm{s^{-2}}$. Two balls released $1.00\,\mathrm m$ apart along the radius, with no relative velocity in the non-rotating frame, separate after $60\,\mathrm s$ by a further $\tfrac12\times 2.55\times 10^{-6}\times 60^2\,\mathrm m = 4.6\,\mathrm{mm}$.
:::
:::

::: quiz
You wake up weightless in a small windowless capsule. You want to know, from experiments inside the capsule and as soon as possible, whether you are orbiting a planet or drifting far away from everything. Which experiment can tell you?
- [ ] Release one ball and see whether it falls.
- [x] Release several balls at rest at different places and measure their distances very precisely over some time.
- [ ] Measure the frequency of a laser with an atomic clock at the same place.
- [ ] Nothing can, by the equivalence principle.
::: solution
A single ball at your place floats in both cases, and local comparisons of clocks and lasers show special relativity in both cases. The equivalence principle says that $g = \eta$ and $\Gamma = 0$ can be arranged at your position. It says nothing about the Riemann tensor. Several balls test [[#eq-deviation]]: near a planet some pairs drift apart and others together, in the pattern $+2 : -1 : -1$. The size of the drift grows with the distance of the balls and with the square of the time, so a small capsule and a short experiment need a fine measurement.
:::
:::

## The curvature of the Schwarzschild field {#schwarzschild}

::: example Riemann tensor of a static spherical metric {#ex-static-riemann}
Compute the curvature of $\dd s^2 = -f(r)(\dd x^0)^2 + \dd r^2/f(r) + r^2(\dd\theta^2 + \sin^2\theta\,\dd\phi^2)$. Then specialise to $f = 1 - r_s/r$ and find the Ricci tensor, the tidal tensor and the invariant $R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu}$.
::: solution
The Christoffel symbols are in [[general-relativity/geodesics]]. We need $\Gamma^r{}_{00} = \tfrac12ff'$, $\Gamma^0{}_{0r} = f'/(2f) = -\Gamma^r{}_{rr}$, $\Gamma^r{}_{\theta\theta} = -rf$, $\Gamma^r{}_{\phi\phi} = -rf\sin^2\theta$ and $\Gamma^\theta{}_{r\theta} = 1/r$. From [[#eq-riemann]]:

$$
\begin{aligned}
R^r{}_{0r0} &= \partial_r\Gamma^r{}_{00} + \Gamma^r{}_{rr}\Gamma^r{}_{00} - \Gamma^r{}_{00}\Gamma^0{}_{r0} = \tfrac12(f'^2 + ff'') - \tfrac14f'^2 - \tfrac14f'^2 = \tfrac12ff'',\\[4pt]
R^\theta{}_{0\theta0} &= \Gamma^\theta{}_{\theta r}\Gamma^r{}_{00} = \frac{ff'}{2r},\\[4pt]
R^r{}_{\theta r\theta} &= \partial_r\Gamma^r{}_{\theta\theta} + \Gamma^r{}_{rr}\Gamma^r{}_{\theta\theta} - \Gamma^r{}_{\theta\theta}\Gamma^\theta{}_{r\theta} = -(f + rf') + \tfrac12rf' + f = -\tfrac12rf',\\[4pt]
R^\theta{}_{\phi\theta\phi} &= \sin^2\theta + \Gamma^\theta{}_{\theta r}\Gamma^r{}_{\phi\phi} = (1 - f)\sin^2\theta .
\end{aligned}
$$

In the last line $\sin^2\theta$ is the result of [[#ex-sphere]]. The components with $\phi$ in place of $\theta$ follow from spherical symmetry. All components with three or four different indices vanish, since the metric is unchanged by the reflections $x^0 \to -x^0$ and $\phi \to -\phi$ and by rotations about the radial direction.

Now pass to the orthonormal frame of a static observer: lower the first index and divide by the lengths of the basis vectors. The result is short.

$$
R_{\hat r\hat0\hat r\hat0} = \tfrac12f'', \qquad R_{\hat\theta\hat0\hat\theta\hat0} = \frac{f'}{2r}, \qquad R_{\hat r\hat\theta\hat r\hat\theta} = -\frac{f'}{2r}, \qquad R_{\hat\theta\hat\phi\hat\theta\hat\phi} = \frac{1 - f}{r^2} .
$$ {#eq-static-riemann}

For the Schwarzschild metric $f' = r_s/r^2$, $f'' = -2r_s/r^3$, $1 - f = r_s/r$, and with the abbreviation $q = r_s/(2r^3) = GM/(c^2r^3)$ the four numbers are $-2q$, $q$, $-q$ and $2q$.

*Ricci tensor.* In an orthonormal frame a contraction is a sum over the three other directions, with a minus sign for the time direction:

$$
R_{\hat0\hat0} = -2q + q + q = 0, \qquad R_{\hat r\hat r} = 2q - q - q = 0, \qquad R_{\hat\theta\hat\theta} = -q - q + 2q = 0 .
$$

The Ricci tensor vanishes. The metric that was only quoted in [[gravitation/schwarzschild]] is a vacuum solution, and all its curvature is Weyl curvature.

*Tidal tensor.* By [[#eq-tidal-tensor]] $\mathcal E_{ij} = c^2q\,\diag(-2, 1, 1)$, so the relative accelerations of neighbouring free particles are

$$
\frac{D^2}{\dd\tau^2}\,(\xi^r, \xi^\theta, \xi^\phi) = \frac{GM}{r^3}\,(+2\,\xi^r,\; -\xi^\theta,\; -\xi^\phi) .
$$ {#eq-schwarzschild-tide}

*Invariant.* Each of the six index pairs contributes four times, from the two antisymmetries, and in the sum of squares the signs of the time components cancel:

$$
R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu} = 4\bigl[(2q)^2 + 2q^2 + 2q^2 + (2q)^2\bigr] = 48q^2 = \frac{12\,r_s^2}{r^6} .
$$ {#eq-kretschmann}
:::
:::

The tides have exactly the Newtonian form, stretching by $2GM/r^3$ and squeezing by $GM/r^3$, with $r$ the areal radius and no correction in $r_s/r$. An observer who falls radially finds the same numbers as one who hovers ([[#exr-boost]]). The scalar [[#eq-kretschmann]], the **Kretschmann invariant**, was quoted in [[gravitation/black-holes#eq-kretschmann|the chapter on black holes]] to show that the horizon is harmless. It has the same value in all coordinates: $12/r_s^4$ at the horizon, and infinite at $r = 0$, where no chart can help.

::: example Stars that are swallowed whole {#ex-tde}
A star of radius $R_*$ and mass $m$ that approaches a black hole of mass $M$ is torn apart when the tidal stretching at its surface exceeds its own gravity. Estimate the distance at which this happens for a star like the Sun. For which black holes does the star reach the horizon first?
::: solution
At its surface the star's gravity is $Gm/R_*^2$, and the stretching over the distance $R_*$ is of order $GMR_*/r^3$. They are equal at the **tidal radius**

$$
r_{\mathrm t} \approx R_*\Bigl(\frac Mm\Bigr)^{1/3} .
$$

For $M = 10^6M_\odot$ and a Sun-like star it is $100\,R_\odot = 0.47\,\mathrm{au}$, about $24$ Schwarzschild radii. The debris falls back and shines for months. Sky surveys now find many such flares every year in the centres of distant galaxies. Compare $r_{\mathrm t} \propto M^{1/3}$ with $r_s \propto M$: for large $M$ the horizon wins. Setting $r_{\mathrm t} = r_s = (M/M_\odot)\times 2.953\,\mathrm{km}$,

$$
\frac{M}{M_\odot} = \Bigl(\frac{R_\odot}{2.953\,\mathrm{km}}\Bigr)^{3/2} = (2.356\times 10^{5})^{3/2} = 1.1\times 10^{8} .
$$

A black hole heavier than about $10^8$ solar masses swallows Sun-like stars whole and in silence, because the curvature at its horizon, by [[#eq-kretschmann]] of order $1/r_s^2$, is too weak to break them.
:::
:::

## Spaces of constant curvature {#constant}

The simplest curvature is the one that distinguishes no point and no direction. At a point $p$ of such a space, $R_{\rho\sigma\mu\nu}$ must be unchanged by every rotation (and boost) of the tangent space, so it can be built only from $g_{\mu\nu}$ and the Levi-Civita tensor. The only combination with the symmetries [[#eq-symmetries]] is

$$
R_{\rho\sigma\mu\nu} = K\,\bigl(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu}\bigr) .
$$ {#eq-max-symmetric}

(A term $\varepsilon_{\rho\sigma\mu\nu}$ is excluded by the cyclic identity.) Isotropy at every point already forces $K$ to be the same everywhere if $n \ge 3$; this is Schur's lemma ([[#exr-schur]]). Such spaces are called **maximally symmetric**, because they have the largest possible number, $\tfrac12n(n+1)$, of independent Killing vectors ([[#exr-killing]]). Contracting [[#eq-max-symmetric]] once and twice,

$$
R_{\mu\nu} = (n-1)K\,g_{\mu\nu}, \qquad R = n(n-1)K, \qquad G_{\mu\nu} = -\tfrac12(n-1)(n-2)K\,g_{\mu\nu} .
$$ {#eq-max-ricci}

Up to the choice of $K$, and apart from the global shape, there is only one such space for each dimension and signature. With Euclidean signature the three types are the sphere of radius $1/\sqrt K$, flat space, and hyperbolic space for $K < 0$. In spacetime they are de Sitter space ($K > 0$), Minkowski space and anti-de Sitter space ($K < 0$). For the four-dimensional ones [[#eq-max-ricci]] gives $G_{\mu\nu} = -3Kg_{\mu\nu}$, and [[general-relativity/cosmological-spacetimes]] finds them as empty universes with a cosmological constant.

Inhabitants can determine $K$ without leaving the space. On a surface of constant curvature let $2\pi S(\rho)$ be the circumference of a circle whose radius, measured along the surface, is $\rho$. The metric is $\dd\rho^2 + S(\rho)^2\dd\phi^2$, and [[#exr-warped]] shows that $S'' = -KS$. With $S \approx \rho$ for small circles,

$$
S = \frac{\sin(\sqrt K\rho)}{\sqrt K},\quad \rho,\quad \frac{\sinh(\sqrt{-K}\rho)}{\sqrt{-K}} \qquad\text{for } K > 0,\ K = 0,\ K < 0, \qquad\qquad 2\pi S \approx 2\pi\rho\Bigl(1 - \frac{K\rho^2}{6}\Bigr) .
$$ {#eq-circumference}

::: widget plot
f: sin(x)/x; 1; sinh(x)/x; 1 - x^2/6
x: 0.001, 3.2
y: 0, 2.5
labels: $K = +1$; $K = 0$; $K = -1$; $1 - \rho^2/6$
caption: Circumference of a circle divided by $2\pi\rho$, against its radius $\rho$ measured along the surface, for curvature $+1$, $0$ and $-1$. On the unit sphere circles are too short, and at $\rho = \pi$ the circle has shrunk to the opposite pole. On the hyperbolic plane circles are too long, more and more so. The fourth curve is the leading correction for $K = 1$. Up to $\rho \approx 1$ it can hardly be told from the first, and curvature can be read off from the first deviation from $1$.
:::

::: example Surveying the curvature of the Earth {#ex-survey}
Surveyors measure along the ground a distance of $1000\,\mathrm{km}$ from a town in every direction, and then the length of the closed curve through the end points. How much shorter than $2\pi\times 1000\,\mathrm{km}$ is it? What radius of the Earth do they deduce from the leading correction?
::: solution
With $a = 6371\,\mathrm{km}$ and $\rho/a = 0.15696$ the circumference is

$$
2\pi a\sin\frac\rho a = 2\pi\times 995.90\,\mathrm{km} = 6257.4\,\mathrm{km},
$$

while $2\pi\rho = 6283.2\,\mathrm{km}$. The deficit is $25.8\,\mathrm{km}$, a fraction $4.101\times 10^{-3}$. From [[#eq-circumference]] $K\rho^2/6 = 4.101\times 10^{-3}$, so $K = 2.461\times 10^{-14}\,\mathrm{m^{-2}}$ and $1/\sqrt K = 6.37\times 10^{6}\,\mathrm m$. The surveyors have found the radius of the Earth without looking at the sky or into the ground. A physicist who measures tides does the same thing for spacetime.
:::
:::

::: history From Gauss's surfaces to Pirani's particles
Carl Friedrich Gauss proved in 1827 that the curvature of a surface can be found from measurements within the surface. He called the result remarkable, *theorema egregium*. Bernhard Riemann extended the idea to any number of dimensions in 1854, and wrote down the four-index quantity in an essay on heat conduction submitted to the Paris Academy in 1861, which won no prize and was published only after his death. The contraction to two indices is due to Gregorio Ricci-Curbastro. Luigi Bianchi published the differential identity in 1902; Aurel Voss had stated the contracted form in 1880 and Ricci knew the full one. In 1915 neither Einstein nor Hilbert knew it as such, and Einstein checked the conservation of energy in his theory by a separate calculation. The equation of geodesic deviation was derived by Tullio Levi-Civita in 1926, and Hermann Weyl isolated the trace-free part of the curvature in 1918. Felix Pirani pointed out in 1956 that the equation of deviation tells how curvature can be measured, and that argument helped to settle whether gravitational waves are real.
:::

## Where this leads {#leads}

We now have a tensor $G_{\mu\nu}$, made of the metric and its first and second derivatives, whose divergence vanishes identically. [[general-relativity/einstein-equation]] sets it proportional to the energy and momentum of matter. The curvature components [[#eq-static-riemann]] will be used with other functions $f$ in [[general-relativity/spherical-spacetimes]]. The trace of the tidal tensor decides whether a bundle of geodesics is focused, which leads to the singularity theorems of [[general-relativity/horizons]], and its trace-free part in empty space is what a gravitational-wave detector responds to in [[general-relativity/gravitational-radiation]].

::: summary
- Covariant derivatives do not commute: $[\nabla_\mu, \nabla_\nu]V^\rho = R^\rho{}_{\sigma\mu\nu}V^\sigma$. The Riemann tensor contains first derivatives of $\Gamma$ and second derivatives of the metric.
- A vector carried round a small loop with sides $a$ and $b$ changes by $-R^\rho{}_{\sigma\mu\nu}V^\sigma a^\mu b^\nu$.
- $R_{\rho\sigma\mu\nu}$ is antisymmetric in each pair, symmetric under exchange of the pairs, and has a vanishing cyclic sum: $n^2(n^2-1)/12$ independent components, $20$ in spacetime.
- The Riemann tensor vanishes in a region if and only if the region is locally flat.
- Ricci tensor, curvature scalar and Einstein tensor are contractions. The Weyl tensor is the trace-free rest, present only for $n \ge 4$, and is the curvature of empty space.
- The Bianchi identity implies $\nabla^\mu G_{\mu\nu} = 0$ for every metric.
- Neighbouring free particles accelerate relative to each other by $-\mathcal E^i{}_j\xi^j$ with $\mathcal E_{ij} = c^2R_{i0j0} \to \partial_i\partial_j\Phi$. Around a spherical mass this is $(+2, -1, -1)\,GM/r^3$, exactly.
- The Schwarzschild metric has $R_{\mu\nu} = 0$ and $R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu} = 12r_s^2/r^6$.
- Constant curvature means $R_{\rho\sigma\mu\nu} = K(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$, with $R = n(n-1)K$.
:::

## Exercises {#exercises}

::: exercise Five dimensions {level=1 check="50"}
How many independent components has the Riemann tensor of a five-dimensional space? (This is the number to enter.) How many of them belong to the Weyl tensor?
::: solution
$n^2(n^2 - 1)/12 = 25\times 24/12 = 50$. The Ricci tensor is a symmetric $5\times5$ matrix with $15$ components, so the Weyl tensor has $50 - 15 = 35$.
:::
:::

::: exercise The curvature scalar of the globe {level=1 check="4.93e-14"}
Find the curvature scalar $R$ of the surface of the Earth, a sphere of radius $6371\,\mathrm{km}$, in $\mathrm{m^{-2}}$. How does it compare with the curvature component of spacetime in [[#ex-goce]]?
::: solution
By [[#eq-sphere-ricci]] $R = 2/a^2 = 2/(6.371\times 10^{6}\,\mathrm m)^2 = 4.93\times 10^{-14}\,\mathrm{m^{-2}}$. This is more than a billion times the $3.05\times 10^{-23}\,\mathrm{m^{-2}}$ of spacetime near the Earth. The two have nothing to do with each other: the first is the curvature of a two-dimensional surface in a space that is very nearly flat.
:::
:::

::: exercise Tides inside matter {level=1 check="84.3"}
Inside a body of uniform density $\varrho$ the Newtonian potential is $\Phi = \tfrac23\pi G\varrho r^2 + \text{const}$. Find the tidal tensor. Imagine a small cloud of particles that feel gravity but pass freely through ordinary matter, as dark matter is thought to do, released at rest inside such a body. The separation of any two of the particles oscillates. What is the period of a full oscillation, in minutes, if $\varrho = 5515\,\mathrm{kg/m^3}$, the mean density of the Earth? Neglect the gravity of the cloud itself.
::: solution
$\mathcal E_{ij} = \partial_i\partial_j\Phi = \tfrac43\pi G\varrho\,\delta_{ij}$. Its trace is $4\pi G\varrho = \nabla^2\Phi$, as it must be. The separation of every pair of particles obeys $\ddot\xi_i = -\tfrac43\pi G\varrho\,\xi_i$, an oscillation with $\omega^2 = \tfrac43\pi G\varrho = 1.542\times 10^{-6}\,\mathrm{s^{-2}}$ and period

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{1.2417\times 10^{-3}\,\mathrm{s^{-1}}} = 5060\,\mathrm s = 84.3\ \text{minutes}.
$$

The size of the cloud passes through zero twice in this time, at a quarter and at three quarters of the period. Matter makes tides that squeeze in all three directions at once. In an empty cavity cut into the rock the tide would be different, because the trace has to vanish there: the uniform squeeze belongs to the Ricci tensor and to places where there is matter.
:::
:::

::: exercise Surfaces in polar form {level=2 #exr-warped}
Compute the curvature of the surface $\dd s^2 = \dd\rho^2 + S(\rho)^2\,\dd\phi^2$ and show that its Gaussian curvature $K = \tfrac12R$ is $-S''/S$. Find $S$ for constant $K$ with $S \approx \rho$ at small $\rho$. What is the surface with $S = \alpha\rho$, $0 < \alpha < 1$?
::: solution
From the Lagrangian $\tfrac12(\dot\rho^2 + S^2\dot\phi^2)$: $\Gamma^\rho{}_{\phi\phi} = -SS'$ and $\Gamma^\phi{}_{\rho\phi} = S'/S$. Then

$$
R^\rho{}_{\phi\rho\phi} = \partial_\rho\Gamma^\rho{}_{\phi\phi} - \Gamma^\rho{}_{\phi\phi}\Gamma^\phi{}_{\rho\phi} = -(S'^2 + SS'') + S'^2 = -SS'' .
$$

So $R_{\phi\phi} = -SS''$, and by the two-dimensional formula $R_{\phi\phi} = Kg_{\phi\phi} = KS^2$. Hence $K = -S''/S$. For constant $K$ the equation $S'' = -KS$ with $S(0) = 0$ and $S'(0) = 1$ has the solutions [[#eq-circumference]].

For $S = \alpha\rho$, $S'' = 0$ and the surface is flat. With $\phi' = \alpha\phi$ the metric is that of the plane, but $\phi'$ runs only up to $2\pi\alpha$: the surface is a cone, a sheet of paper from which a wedge has been removed. The curvature is zero everywhere except at the tip, and a vector carried round the tip turns by $2\pi(1 - \alpha)$.
:::
:::

::: exercise No tides in three dimensions {level=2 #exr-three}
Show that in three dimensions a tensor with the symmetries [[#eq-symmetries]] and vanishing contractions is zero. Conclude that in a world with two space dimensions and one time dimension, with the vacuum equation $R_{\mu\nu} = 0$, there would be no tides outside a star.
::: hint
Work in an orthonormal frame. An independent component has the form $C_{abab}$ with two different indices or $C_{abac}$ with three.
:::
::: solution
Let the frame have $g(e_a, e_a) = \varepsilon_a = \pm1$. There are three antisymmetric pairs, so the independent components are $C_{1212}, C_{1313}, C_{2323}$ and $C_{1213}, C_{2123}, C_{3132}$. The contraction $\sum_a\varepsilon_aC_{abac} = 0$ with $b \neq c$ has only one term, since $a$ must differ from both: for example $b = 2$, $c = 3$ gives $C_{1213} = 0$. So the second group vanishes. For $b = c$ the contractions are

$$
\varepsilon_2C_{2121} + \varepsilon_3C_{3131} = 0, \qquad \varepsilon_1C_{1212} + \varepsilon_3C_{3232} = 0, \qquad \varepsilon_1C_{1313} + \varepsilon_2C_{2323} = 0 .
$$

Write $X_{ab} = \varepsilon_a\varepsilon_bC_{abab}$. Multiplying the three equations by $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$ gives $X_{12} + X_{13} = X_{12} + X_{23} = X_{13} + X_{23} = 0$, so all $X_{ab} = 0$.

Hence in three dimensions the Riemann tensor is determined by the Ricci tensor. Where $R_{\mu\nu} = 0$ spacetime is flat, and neighbouring free particles have no relative acceleration. Matter curves such a spacetime only where it is; outside, a point mass leaves a cone like that of [[#exr-warped]].
:::
:::

::: exercise The invariant of constant curvature {level=2 check="24"}
For a four-dimensional spacetime with $R_{\rho\sigma\mu\nu} = K(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$, compute $R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu}$ in units of $K^2$. Is de Sitter space singular anywhere?
::: solution
Expand the square. The two squared terms give $g_{\rho\mu}g^{\rho\mu}\,g_{\sigma\nu}g^{\sigma\nu} = n^2$ each. Each of the two mixed terms is $-g_{\rho\mu}g_{\sigma\nu}g^{\rho\nu}g^{\sigma\mu} = -\delta^\nu_\mu\delta^\mu_\nu = -n$. So

$$
R_{\rho\sigma\mu\nu}R^{\rho\sigma\mu\nu} = K^2(2n^2 - 2n) = 2n(n-1)K^2 = 24K^2 .
$$

It is the same everywhere. A singularity in the metric components of de Sitter space, which occurs in some coordinates, is a failure of the coordinates.
:::
:::

::: exercise Light waves feel the Ricci tensor {level=2}
In curved spacetime Maxwell's equations are $\nabla_\mu F^{\nu\mu} = \mu_0J^\nu$ with $F_{\mu\nu} = \nabla_\mu A_\nu - \nabla_\nu A_\mu$. Show that with the gauge condition $\nabla_\mu A^\mu = 0$ the potential satisfies

$$
\nabla_\mu\nabla^\mu A^\nu - R^\nu{}_\sigma A^\sigma = -\mu_0J^\nu .
$$

Why would replacing $\partial$ by $\nabla$ in the flat wave equation have given a different result?
::: solution
Insert $F^{\nu\mu} = \nabla^\nu A^\mu - \nabla^\mu A^\nu$:

$$
\nabla_\mu F^{\nu\mu} = \nabla_\mu\nabla^\nu A^\mu - \nabla_\mu\nabla^\mu A^\nu .
$$

In the first term exchange the derivatives with [[#eq-commutator]]:

$$
\nabla_\mu\nabla^\nu A^\mu = \nabla^\nu\nabla_\mu A^\mu + R^\mu{}_{\sigma\mu}{}^\nu A^\sigma = 0 + R_\sigma{}^\nu A^\sigma .
$$

Hence $R^\nu{}_\sigma A^\sigma - \nabla_\mu\nabla^\mu A^\nu = \mu_0J^\nu$, which is the stated equation. In the flat wave equation the two derivatives in $\partial_\mu\partial^\nu A^\mu$ were exchanged for free. The rule "replace $\partial$ by $\nabla$" is ambiguous in equations with second derivatives, by terms with curvature. It should be applied to the first-order equations, where the local inertial frame speaks unambiguously. The extra term is needed for the conservation of charge.
:::
:::

::: exercise Tides for a falling observer {level=3 #exr-boost}
In the static orthonormal frame the Schwarzschild curvature is $R_{\hat r\hat0\hat r\hat0} = -2q$, $R_{\hat\theta\hat0\hat\theta\hat0} = R_{\hat\phi\hat0\hat\phi\hat0} = q$, $R_{\hat r\hat\theta\hat r\hat\theta} = R_{\hat r\hat\phi\hat r\hat\phi} = -q$, $R_{\hat\theta\hat\phi\hat\theta\hat\phi} = 2q$, with $q = GM/(c^2r^3)$. Prove that an observer who passes with any *radial* velocity measures the same tidal tensor. Show that for an observer who moves tangentially with speed $\beta c$ the radial stretching is $(2 + 3\gamma^2\beta^2)\,GM/r^3$.
::: hint
The new frame is $e_{0'} = \gamma(e_0 + \beta e_1)$, $e_{1'} = \gamma(e_1 + \beta e_0)$, with $e_1$ in the direction of motion. Use the antisymmetry in each pair.
:::
::: solution
*Radial motion*, $e_1 = e_r$. The pair $e_{1'}, e_{0'}$ enters antisymmetrically:

$$
R_{1'0'1'0'} = R(e_{1'}, e_{0'}, e_{1'}, e_{0'}) = \bigl[\gamma^2(1 - \beta^2)\bigr]^2R_{1010} = R_{1010} = -2q ,
$$

because $e_{1'}\wedge e_{0'} = \gamma^2(e_1 + \beta e_0)\wedge(e_0 + \beta e_1) = \gamma^2(1 - \beta^2)\,e_1\wedge e_0$. For a transverse direction, with no mixed components $R_{\theta0\theta r}$,

$$
R_{\theta0'\theta0'} = \gamma^2\bigl(R_{\theta0\theta0} + \beta^2R_{\theta r\theta r}\bigr) = \gamma^2(q - \beta^2q) = q ,
$$

and the same for $\phi$. The off-diagonal components $R_{\theta0'1'0'}$ contain an odd number of indices $\theta$ and vanish. So $\mathcal E_{ij} = c^2q\,\diag(-2, 1, 1)$ for every radial observer. In particular an observer who falls through the horizon feels only the finite tide $GM/r_s^3$ there.

*Tangential motion*, $e_1 = e_\phi$. The radial component is

$$
R_{r0'r0'} = \gamma^2\bigl(R_{r0r0} + \beta^2R_{r\phi r\phi}\bigr) = \gamma^2(-2q - \beta^2q) = -q\,\gamma^2(2 + \beta^2) .
$$

Since $\gamma^2 = 1 + \gamma^2\beta^2$, $\gamma^2(2 + \beta^2) = 2 + 3\gamma^2\beta^2$. The radial stretching is $(2 + 3\gamma^2\beta^2)\,GM/r^3$. Fast sideways motion strengthens the tide without limit, while radial motion is exempt because $R_{\hat r\hat\theta\hat r\hat\theta} = -R_{\hat\theta\hat0\hat\theta\hat0}$ in this geometry.
:::
:::

::: exercise Schur's lemma {level=3 #exr-schur}
Suppose that at every point of an $n$-dimensional space, $n \ge 3$, $R_{\rho\sigma\mu\nu} = K(x)\,(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})$ with some function $K(x)$. Prove that $K$ is constant. Where does the proof fail for $n = 2$?
::: hint
Use the contracted Bianchi identity.
:::
::: solution
Contracting as in [[#eq-max-ricci]], $R_{\mu\nu} = (n-1)K(x)\,g_{\mu\nu}$ and $R = n(n-1)K(x)$. The contracted Bianchi identity [[#eq-contracted-bianchi]] says $\nabla^\mu R_{\mu\nu} = \tfrac12\partial_\nu R$. The metric is covariantly constant, so the left side is $(n-1)\,\partial_\nu K$ and the right side $\tfrac12n(n-1)\,\partial_\nu K$. The difference is

$$
(n-1)\Bigl(1 - \frac n2\Bigr)\partial_\nu K = -\tfrac12(n-1)(n-2)\,\partial_\nu K = 0 .
$$

For $n \ge 3$ the coefficient is not zero, so $\partial_\nu K = 0$ and $K$ is constant (on a connected space). For $n = 2$ the coefficient vanishes and nothing follows. Indeed every surface satisfies the assumption, with $K$ the Gaussian curvature, and most surfaces have variable curvature. A space of three or more dimensions that looks the same in all directions from every point is therefore also the same at every point, a fact that cosmology uses.
:::
:::

::: exercise How many symmetries can a space have? {level=3 #exr-killing}
Let $\xi$ be a Killing vector. Prove that

$$
\nabla_\mu\nabla_\nu\xi_\rho = R_{\sigma\mu\nu\rho}\,\xi^\sigma ,
$$

and conclude that an $n$-dimensional space has at most $\tfrac12n(n+1)$ independent Killing vectors.
::: hint
Write the commutator [[#eq-commutator-form]] for the index triples $(\mu\nu\rho)$, $(\nu\rho\mu)$, $(\rho\mu\nu)$. Use $\nabla_\mu\xi_\nu = -\nabla_\nu\xi_\mu$ to reduce everything to three quantities, and add with suitable signs.
:::
::: solution
Let $T_{\mu\nu\rho} = \nabla_\mu\nabla_\nu\xi_\rho$, antisymmetric in $\nu\rho$ by Killing's equation. The commutator is $T_{\mu\nu\rho} - T_{\nu\mu\rho} = -R^\sigma{}_{\rho\mu\nu}\xi_\sigma = -R_{\sigma\rho\mu\nu}\xi^\sigma$. With $T_{\nu\mu\rho} = -T_{\nu\rho\mu}$, and its cyclic permutations,

$$
\begin{aligned}
T_{\mu\nu\rho} + T_{\nu\rho\mu} &= -R_{\sigma\rho\mu\nu}\xi^\sigma,\\
T_{\nu\rho\mu} + T_{\rho\mu\nu} &= -R_{\sigma\mu\nu\rho}\xi^\sigma,\\
T_{\rho\mu\nu} + T_{\mu\nu\rho} &= -R_{\sigma\nu\rho\mu}\xi^\sigma .
\end{aligned}
$$

Add the first and the third and subtract the second:

$$
2T_{\mu\nu\rho} = \bigl(-R_{\sigma\rho\mu\nu} - R_{\sigma\nu\rho\mu} + R_{\sigma\mu\nu\rho}\bigr)\xi^\sigma = 2R_{\sigma\mu\nu\rho}\,\xi^\sigma ,
$$

where the cyclic identity $R_{\sigma\rho\mu\nu} + R_{\sigma\nu\rho\mu} + R_{\sigma\mu\nu\rho} = 0$ was used in the last step.

So the second derivatives of $\xi$ are fixed by $\xi$ itself. Along any curve from a point $p$, the pair $(\xi_\rho, \nabla_\nu\xi_\rho)$ satisfies a linear system of first-order differential equations, and is determined everywhere by its values at $p$. The values of $\xi_\rho$ are $n$ numbers, and those of the antisymmetric $\nabla_\nu\xi_\rho$ are $\tfrac12n(n-1)$. The space of solutions has at most the dimension $n + \tfrac12n(n-1) = \tfrac12n(n+1)$. The first group are translations of $p$, the second rotations about $p$.
:::
:::
