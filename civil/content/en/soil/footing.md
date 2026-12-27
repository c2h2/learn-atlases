A column delivers the same vertical force to a rectangular base in two sketches. In the second sketch the column has shifted towards an edge. The mean contact pressure is unchanged. Can the pressure at one edge nevertheless double?

To see how this can happen, replace the actual soil response by a deliberately simple distribution. Assume the entire base touches the ground, the contact pressure varies linearly in one direction and it is uniform in the other. Take the vertical resultant as given. We are testing equilibrium and the limits of the assumed diagram.

## Locate the resultant

:::definition Eccentricity
The **eccentricity** $e$ is the signed distance from the centre of a base to the line of action of its vertical resultant $N$. Measure it across width $B$, positive to the right. The other base dimension is $D$.
:::

:::definition Mean pressure
The **mean contact pressure** is $\bar q=N/(BD)$. It is the pressure that would give the same total force if it acted uniformly. It contains no information about the moment of that force.
:::

:::example A centred base
A resultant of 600 kN acts at the centre of a 3 m by 2 m base. Find the model pressures.
:::solution
The area is 6 m². Under centred loading the pressure diagram is uniform at $600/6=100$ kPa. The two edges give the same value.
:::
:::

## Add a pressure gradient

:::theorem Edge pressures for a linear diagram
For full contact and a linear distribution, $q_{\rm left}=\bar q(1-6e/B)$ and $q_{\rm right}=\bar q(1+6e/B)$. The assumed pressures stay nonnegative when $-B/6\le e\le B/6$.
:::

:::proof
Use $q(x)=\bar q+kx$ with $x$ measured from the centre. The linear term adds zero net force on the symmetric base. Its moment is $kD\int_{-B/2}^{B/2}x^2\,dx=kDB^3/12$. Match this to $Ne$ and evaluate $q$ at $x=\pm B/2$. Requiring both edge values to be nonnegative gives the interval.
:::

:::widget footing
width: 3
force: 600
ecc: 0
caption: The offset control is $e/(B/6)$. Move it from zero to 0.5 and then to one. The green strip is the middle third of the base. Observe how the trapezoid becomes a triangle.
:::

:::example Shift by a quarter metre
Move the 600 kN resultant 0.25 m to the right on the same base. What are the edge values?
:::solution
The dimensionless offset is $6(0.25)/3=0.5$. The left value is $100(1-0.5)=50$ kPa and the right is $100(1+0.5)=150$ kPa. Their arithmetic mean remains 100 kPa.
:::
:::

:::example The limiting triangle
Set $e=0.5$ m on the same base. Check the resultant of the new pressure diagram.
:::solution
The edge values are 0 and 200 kPa. The triangular area per metre of base length is $3(200)/2=300$ kN/m. Multiplying by 2 m recovers 600 kN. Its centroid is 1 m from the high end, 0.5 m right of centre.
:::
:::

:::quiz
What stays fixed when only $e$ changes?
- [ ] The greater edge pressure
- [ ] The moment about the base centre
- [x] The mean pressure
:::solution
The resultant and the contact area are fixed in this model. Their ratio is independent of offset.
:::
:::

## Recognise a failed assumption

:::example Beyond the green strip
Continue the equation on paper to $e=0.75$ m. What does the low-edge value tell you?
:::solution
The low edge gives $100(1-1.5)=-50$ kPa. The full-contact straight line would require tension. For an interface that can only push, this result contradicts an assumption. Stop using that distribution.
:::
:::

:::warning A model boundary
Nonnegative pressure alone does not establish acceptable performance. Actual pressure distribution, bearing resistance, sliding and settlement require separate investigation. The middle third here is a geometric statement about one diagram.
:::

:::history
In 1936 the [first international soil mechanics and foundation engineering conference](https://htc.issmge.org/virtual-time-capsule/past-presidents/k-terzaghi-usa) at Harvard brought research on soils into discussion with practical foundation experience.
:::

The moment integral resembles the one in [[members/bending]]. In [[soil/settlement]] pressure changes become one input to a deformation problem.

:::summary
- Force fixes the mean pressure.
- Moment fixes the gradient in a linear model.
- The two edge values average to the mean.
- A negative edge value challenges full contact for a compression-only interface.
:::

## Exercises

:::exercise Mean value {level=1 check="80"}
A 640 kN force acts on an 8 m² base. Give mean pressure in kPa.
:::solution
Divide $640/8=80$ kPa.
:::
:::

:::exercise One sixth {level=1 check="0.6"}
For $B=3.6$ m find $B/6$ in metres.
:::solution
Divide 3.6 by 6 to obtain 0.6 m.
:::
:::

:::exercise Offset moment {level=1 check="150"}
A 600 kN force has eccentricity 0.25 m. Give the moment magnitude in kN·m.
:::solution
Multiply $600(0.25)=150$ kN·m.
:::
:::

:::exercise Right edge {level=2 check="180"}
Mean pressure is 120 kPa and $6e/B=0.5$. Find right-edge pressure in kPa.
:::solution
Multiply $120(1+0.5)=180$ kPa.
:::
:::

:::exercise Opposite edge {level=2 check="80"}
The linear diagram has mean 100 kPa and one edge at 120 kPa. Find the other edge in kPa.
:::solution
Twice the mean equals the sum of the edges. Subtract $200-120=80$ kPa.
:::
:::

:::exercise Reverse the eccentricity {level=2}
What happens if a resultant 0.2 m left of centre moves to 0.2 m right of centre without changing its magnitude?
:::solution
The mean stays constant. The sign of the moment reverses, so the two edge values exchange positions.
:::
:::

:::exercise Find the line of action {level=3}
A 3 m wide base has a linear distribution from 60 kPa on the left to 140 kPa on the right. Find $e$ and its direction.
:::hint
Divide the departure from the mean by the mean.
:::
:::solution
The mean is 100 kPa and the edge departure 40 kPa. Thus $6e/B=0.4$ and $e=0.4(3)/6=0.2$ m to the right.
:::
:::

:::exercise A tempting shortcut {level=3}
One edge is calculated as negative. A student replaces it by zero while leaving the opposite pressure unchanged and joins the two with a straight line. What has been lost?
:::hint
Compare areas before and after the edit.
:::
:::solution
Raising one endpoint raises the mean of a full-width linear diagram. Its total force now exceeds $N$ and its centroid also changes. Both the force and the moment would have to be checked afresh.
:::
:::
