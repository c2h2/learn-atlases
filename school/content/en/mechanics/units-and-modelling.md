A football is kicked across a park. Its path depends on how hard and at what angle it was kicked, but also on the wind, the spin, the air pressure, the stitching on the ball and the blades of grass it bounces off. No one could write equations for all of that. Yet a physics student with a sheet of paper can predict, to within a metre or two, where the ball lands. The trick is to throw away almost everything and keep only what matters most.

That trick is **mathematical modelling**, and it is the heart of mechanics. This lesson sets up the tools the whole course uses: the modelling cycle, the SI system of units, the difference between scalar and vector quantities, and the standard simplifying assumptions — particles, light strings, smooth surfaces — that turn a messy real situation into a problem we can solve. Throughout the course we take the acceleration due to gravity to be

$$
g = 9.8\ \text{m s}^{-2}.
$$ {#eq-g}

## Models and the modelling cycle

::: definition Mathematical model {#def-model}
A **mathematical model** of a real situation is a simplified description of it in mathematical terms — variables, equations, graphs — chosen so that it can be solved, while still giving useful predictions. The simplifications are called the **modelling assumptions**.
:::

No model is "true". A model is good if its predictions are accurate enough for the purpose it was built for, and bad if they are not. A model of a falling apple that ignores air resistance is excellent; the same model applied to a falling feather is useless.

Building and using a model follows a cycle that is worth knowing by name, because exam questions ask about each stage:

1. **Simplify** the real problem: decide what to ignore and state the assumptions.
2. **Formulate** a mathematical problem: draw a diagram, choose variables, write equations.
3. **Solve** the mathematical problem.
4. **Interpret** the solution in the real situation, with units and a sensible degree of accuracy.
5. **Compare** with reality (observations, experiments, common sense).
6. If the predictions are not good enough, **refine** the model — drop an assumption, add a force — and go round again.

::: example A first model {#ex-first-model}
A stone is dropped from a bridge and hits the water $2.0$ seconds later. A simple model says that a dropped object falls $\tfrac12 g t^2$ metres in $t$ seconds. Use it to estimate the height of the bridge, and say one way in which the model could be improved.
::: solution
**Simplify.** Treat the stone as a point that falls with constant acceleration $g = 9.8\ \text{m s}^{-2}$, ignoring air resistance.

**Formulate and solve.** The distance fallen in $t = 2.0$ s is $\tfrac12 \times 9.8 \times 2.0^2 = 19.6$ m.

**Interpret.** The bridge is about $20$ m above the water. Giving "$19.6$ m" would suggest more accuracy than the data (a time to 2 significant figures) and the model deserve.

**Refine.** Air resistance slows the stone a little, so in reality it falls less than $19.6$ m in $2.0$ s: the model slightly *overestimates* the height. Including air resistance, or measuring the time more precisely, would improve the estimate. The reaction time of the person with the stopwatch also matters.
:::
:::

## SI units

Every quantity in mechanics is a number *times a unit*. "The car's speed is $20$" means nothing until we say $20$ metres per second or $20$ miles per hour. Scientists everywhere use one agreed system.

::: definition SI units {#def-si}
The **International System of Units (SI)** has seven **base units**; mechanics needs three of them:

| quantity | unit | symbol |
|---|---|---|
| length | metre | m |
| mass | kilogram | kg |
| time | second | s |

All other units in mechanics are **derived units**, built from these by multiplying and dividing:

| quantity | unit | in base units |
|---|---|---|
| speed, velocity | metre per second | $\text{m s}^{-1}$ |
| acceleration | metre per second per second | $\text{m s}^{-2}$ |
| force, weight | newton (N) | $\text{kg m s}^{-2}$ |
| density | kilogram per cubic metre | $\text{kg m}^{-3}$ |
| moment | newton metre | $\text{N m} = \text{kg m}^2\,\text{s}^{-2}$ |
:::

The notation $\text{m s}^{-1}$ means "metres per second", the same as m/s; A-level papers use the index form. A **newton** is the force that gives a mass of $1$ kg an acceleration of $1\ \text{m s}^{-2}$ — we see why in [[mechanics/forces-and-newtons-laws]].

Prefixes scale units by powers of ten, as in [[integers-and-powers/standard-form]]: kilo (k) $= 10^3$, centi (c) $= 10^{-2}$, milli (m) $= 10^{-3}$. Before putting numbers into a formula, convert everything to base SI units — metres, kilograms, seconds. Then the answer comes out in SI units too.

::: theorem Converting kilometres per hour {#thm-kmh}
To convert a speed from $\text{km h}^{-1}$ to $\text{m s}^{-1}$, multiply by $\dfrac{5}{18}$. To convert from $\text{m s}^{-1}$ to $\text{km h}^{-1}$, multiply by $\dfrac{18}{5} = 3.6$.
:::

::: proof
A speed of $v\ \text{km h}^{-1}$ means $v$ kilometres in one hour. One kilometre is $1000$ m and one hour is $60 \times 60 = 3600$ s, so

$$
v\ \frac{\text{km}}{\text{h}} = v \times \frac{1000\ \text{m}}{3600\ \text{s}} = \frac{1000}{3600}\, v\ \frac{\text{m}}{\text{s}} = \frac{5}{18}\, v\ \text{m s}^{-1}.
$$

Reversing the step multiplies by $\dfrac{18}{5} = 3.6$.
:::

The same method — replace each unit by its value in base units and simplify — converts anything. It is the method of [[ratio-and-proportion/rates-and-compound-measures]], done with care.

::: example Converting units {#ex-convert}
Convert (a) $90\ \text{km h}^{-1}$ to $\text{m s}^{-1}$; (b) a density of $7.8\ \text{g cm}^{-3}$ to $\text{kg m}^{-3}$; (c) an acceleration of $1200\ \text{km h}^{-2}$ to $\text{m s}^{-2}$, to 3 significant figures.
::: solution
(a) $90 \times \dfrac{5}{18} = 25\ \text{m s}^{-1}$.

(b) $1\ \text{g} = 10^{-3}$ kg and $1\ \text{cm} = 10^{-2}$ m, so $1\ \text{cm}^3 = (10^{-2})^3\ \text{m}^3 = 10^{-6}\ \text{m}^3$. Hence

$$
7.8\ \frac{\text{g}}{\text{cm}^3} = 7.8 \times \frac{10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^3} = 7.8 \times 10^{3}\ \text{kg m}^{-3} = 7800\ \text{kg m}^{-3}.
$$

(c) $1\ \text{h}^2 = 3600^2\ \text{s}^2 = 12\,960\,000\ \text{s}^2$, so

$$
1200\ \frac{\text{km}}{\text{h}^2} = \frac{1200 \times 1000\ \text{m}}{12\,960\,000\ \text{s}^2} = 0.0926\ \text{m s}^{-2} \text{ (3 s.f.)}.
$$

Notice that the hour is squared too: a common slip is to divide by $3600$ only once.
:::
:::

::: quiz
A cyclist rides at $36\ \text{km h}^{-1}$. What is this in $\text{m s}^{-1}$?
- [ ] $3.6$
- [x] $10$
- [ ] $36\,000$
- [ ] $129.6$
::: solution
$36 \times \dfrac{5}{18} = 10\ \text{m s}^{-1}$. The answer $129.6$ comes from multiplying by $3.6$, which converts the other way.
:::
:::

## Checking an equation with units

Units are more than labels: they are a free check on every formula.

::: theorem Consistency of units {#thm-units}
In any correct equation between physical quantities, every term that is added, subtracted or set equal must have the same units.
:::

::: proof
Suppose an equation $A = B + C$ is a true law of nature, and that $B$ and $C$ have different units — say $B$ is a length and $C$ is a time. Measure all lengths in centimetres instead of metres. A length that was the number $x$ becomes the number $100x$, while times do not change. The real situation is the same, so the law must still hold, but now the term $B$ has been multiplied by $100$ while $C$ has not. Changing to minutes instead of seconds would scale $C$ but not $B$. An equation cannot stay true under every such change unless each term scales in the same way, which means each term has the same units. The same argument applies to every term, and to $A$.
:::

So "$5\ \text{m} + 3\ \text{s}$" is meaningless, and a formula whose two sides have different units is certainly wrong. A formula that passes the test is not certainly right — a missing factor $\tfrac12$ has no units — but the test catches many slips.

::: example Checking a formula {#ex-check-formula}
For a body moving with constant acceleration $a$ from initial velocity $u$, a student writes the distance travelled in time $t$ as (A) $s = ut + \tfrac12 at^2$ and a friend writes (B) $s = ut^2 + \tfrac12 at$. Which formula is possible?
::: solution
In (A): $ut$ has units $\text{m s}^{-1} \times \text{s} = \text{m}$, and $at^2$ has units $\text{m s}^{-2} \times \text{s}^2 = \text{m}$. Both terms are lengths, matching $s$. Formula (A) passes.

In (B): $ut^2$ has units $\text{m s}^{-1} \times \text{s}^2 = \text{m s}$, which is not a length at all. Formula (B) is impossible.

Formula (A) is in fact correct, as we prove in [[mechanics/suvat]].
:::
:::

::: example Finding the units of a constant {#ex-units-constant}
The air resistance on a car is modelled as $R = kv^2$, where $R$ is a force in newtons and $v$ is the speed in $\text{m s}^{-1}$. Find the SI units of $k$.
::: solution
$k = \dfrac{R}{v^2}$, so its units are

$$
\frac{\text{N}}{(\text{m s}^{-1})^2} = \frac{\text{kg m s}^{-2}}{\text{m}^2\,\text{s}^{-2}} = \text{kg m}^{-1}.
$$

So $k$ is measured in kilograms per metre ($\text{kg m}^{-1}$).
:::
:::

## Scalars and vectors

Some quantities have only a size; others have a size and a direction. "The car travelled $5$ km" and "the car is $5$ km north of where it started" are different statements.

::: definition Scalars and vectors {#def-vector-quantity}
A **scalar** quantity has magnitude (size) only: distance, speed, time, mass. A **vector** quantity has magnitude and direction: displacement, velocity, acceleration, force. In print a vector is written in bold, $\mathbf{v}$, or with an arrow or underline by hand; its magnitude is written $\lvert\mathbf{v}\rvert$ or $v$.
:::

The pairs to keep apart are:

| scalar | vector |
|---|---|
| **distance**: how far, along the path | **displacement**: position relative to the start, as a straight-line arrow |
| **speed**: how fast | **velocity**: how fast and in which direction |
| **mass** (kg): how much matter | **weight** (N): the force of gravity on it, pointing down |

Vectors add by the triangle rule of [[similarity-circles-vectors/vectors]]; in one dimension a direction is shown by a sign, $+$ for one way along the line and $-$ for the other.

::: definition Weight {#def-weight}
The **weight** of a body of mass $m$ kg is the force with which the Earth pulls on it. Near the Earth's surface it acts vertically downwards and has magnitude

$$
W = mg \ \text{newtons}, \qquad g = 9.8\ \text{m s}^{-2}.
$$ {#eq-weight}
:::

So a $1$ kg bag of flour weighs $9.8$ N, and a $60$ kg student weighs $588$ N. On the Moon the student's mass is still $60$ kg, but their weight is about one sixth as large. The value of $g$ varies slightly over the Earth's surface (from about $9.78$ at the equator to $9.83\ \text{m s}^{-2}$ at the poles); $9.8$ is a good model everywhere at ground level, and some exam boards use $9.81$ or $10$ instead.

::: warning Mass is not weight
In everyday speech "I weigh $60$ kilograms" is normal, but in mechanics it mixes up two different quantities. Mass is in kilograms and does not change from place to place; weight is a force, in newtons, equal to $mg$. Writing "weight $= 60$ N" for a $60$ kg person, or putting $W = 60$ into $F = ma$, is a very common error. Always ask: is this number a mass or a force?
:::

## Modelling assumptions

Mechanics has a standard vocabulary of simplifications. Each word in a question is a precise instruction about what to ignore.

::: definition Standard modelling terms {#def-terms}
| term | meaning | what is ignored |
|---|---|---|
| **particle** | an object whose size is negligible; its mass is concentrated at a point | rotation, size, air resistance on its shape |
| **rod** | a rigid, one-dimensional object | its thickness; it does not bend |
| **uniform** | mass evenly spread, so the centre of mass is at the geometric centre | — |
| **light** | of negligible mass | the weight of strings, rods, pulleys |
| **inextensible** | does not stretch | stretching of a string |
| **smooth** | no friction | friction |
| **rough** | there is friction | — |
| **bead** | a particle with a hole, threaded on a wire or string | — |
| **peg** or **pulley** | a support over which a string passes; *smooth* means the tension is the same on both sides | friction at the support |
:::

The assumptions also tell you what the model *cannot* predict. A particle cannot spin, so a particle model of a football says nothing about a curling free kick. An inextensible string means that two particles joined by a taut string move with the same speed and the same acceleration — a fact used in every connected-particle problem.

::: theorem Tension in a light string {#thm-light-string}
If a string is light, the tension in it is the same at every point along a straight section of it, whether or not the string is accelerating. If a light string passes over a smooth peg or pulley, the tension is the same on both sides.
:::

::: proof
Take any piece of a straight section of the string, between two points $P$ and $Q$. The rest of the string pulls on this piece at $P$ with tension $T_P$ in one direction and at $Q$ with tension $T_Q$ in the other. Along the string no other forces act (its weight is zero, since it is light). By Newton's second law, which we meet in [[mechanics/forces-and-newtons-laws]], the resultant force equals mass times acceleration: $T_Q - T_P = m a$. The piece is light, so $m = 0$, and therefore $T_Q - T_P = 0$, whatever $a$ is. So $T_P = T_Q$ for every pair of points.

Over a smooth pulley the only extra force on the string comes from the pulley, and with no friction that force pushes at right angles to the string (towards the axle) at every point of contact. It cannot pull the string along itself, so, by the same argument applied piece by piece round the curve, the tension does not change from one side to the other.
:::

::: example Stating and criticising assumptions {#ex-assumptions}
A child on a sledge is pulled across snow by a rope. The motion is modelled using "the child and sledge are a particle, the rope is light and inextensible, the snow is smooth and air resistance is ignored". For each assumption, say what it means here and how removing it might change the predictions.
::: solution
- **Particle:** the child and sledge are treated as one point, so they move together without rotating or tipping. Real sledges can tip over or turn; a refined model would treat them as a rigid body.
- **Light rope:** the rope's weight is ignored, so the rope is straight and the tension is the same all along it ([[#thm-light-string]]). A heavy rope would sag, and the force on the sledge would be a little less than the pull at the other end.
- **Inextensible rope:** the sledge moves with the same speed and acceleration as the person pulling. A stretchy rope would make the motion jerky.
- **Smooth snow:** no friction, so the model predicts a larger acceleration than in reality. Adding friction ([[mechanics/friction]]) would reduce it.
- **No air resistance:** a reasonable assumption at walking pace; at high speed it would matter.
:::
:::

::: quiz
In a question, a string is described as "light and inextensible" and passes over a "smooth pulley". Which statements follow? (Select all that apply.)
- [x] The tension is the same on both sides of the pulley.
- [x] The particles at the two ends move with the same speed.
- [ ] The tension equals the weight of the heavier particle.
- [ ] The particles do not accelerate.
::: solution
Light string + smooth pulley gives equal tension on both sides; inextensible means the two ends move together, with equal speeds and equal sizes of acceleration. The tension is generally *not* equal to either weight when the particles accelerate, as [[mechanics/forces-and-newtons-laws]] shows.
:::
:::

## How good is a model?

Ignoring air resistance is the most common assumption in this course. The figure compares the simple model of a falling object with a refined one that includes air resistance proportional to the square of the speed — a good model for a fast-moving ball or a skydiver. In the refined model the object cannot fall faster than a **terminal speed** $k$; the formula for the height comes from solving a differential equation, as in [[integration/differential-equations]].

::: widget plot
f: 100 - 4.9x^2; 100 - (k^2/9.8)*ln(cosh(9.8x/k))
sliders: k=30:5:80:1
x: 0, 6
y: 0, 100
labels: no air resistance; air resistance, terminal speed $k$
hlines: 0
caption: Height in metres of an object dropped from $100$ m, against time in seconds. Move the terminal speed $k$ (in $\text{m s}^{-1}$). For a heavy, compact object ($k$ large) the two curves almost agree; for a light, spread-out one ($k$ small) the simple model is badly wrong after the first second or two. Both curves agree at the start, when the speed is still small.
:::

::: example Is the model good enough? {#ex-good-enough}
A ball is dropped from a height of $100$ m. (a) Using the model with no air resistance, find how long it takes to reach the ground. (b) A ball like this has a terminal speed of about $30\ \text{m s}^{-1}$. Use the figure to judge whether the simple model is good enough.
::: solution
(a) Solve $\tfrac12 \times 9.8\, t^2 = 100$: $t^2 = \dfrac{100}{4.9} = 20.41\ldots$, so $t = 4.5$ s (2 s.f.).

(b) With $k = 30$ the refined curve reaches the ground at about $t = 5.4$ s, nearly a second later. The speed at impact is predicted to be about $44\ \text{m s}^{-1}$ by the simple model ($9.8 \times 4.52$) but only about $28\ \text{m s}^{-1}$ by the refined one, which can never exceed $30$. For the time of fall the simple model is out by about $15\%$; for the impact speed it is far too large. Whether it is "good enough" depends on the question being asked — which is the point of the comparing stage of the modelling cycle.
:::
:::

::: application A very expensive unit error
In 1999 NASA's Mars Climate Orbiter was lost as it arrived at Mars. One piece of software reported thruster data in imperial units (pound-force seconds) while the navigation software expected SI units (newton seconds). The spacecraft's path was wrongly calculated, and it came far too close to the planet. Converting every quantity to SI units before calculating is not pedantry.
:::

::: history
The metric system was introduced in France in the 1790s, with the metre originally defined as one ten-millionth of the distance from the North Pole to the equator through Paris. In 1960 the General Conference on Weights and Measures named the modern version the International System of Units, SI. Since 1983 the metre has been defined by the speed of light: the distance light travels in a vacuum in $1/299\,792\,458$ of a second. The kilogram was the last unit defined by a physical object, a platinum–iridium cylinder kept near Paris, until 2019, when it was redefined by fixing the value of the Planck constant.
:::

## Where this leads

The next chapter, [[mechanics/kinematics]], describes motion in a straight line using displacement, velocity and acceleration — the vector quantities of this lesson in one dimension. The modelling terms return in every chapter: particles in [[mechanics/suvat]], light inextensible strings and smooth pulleys in [[mechanics/forces-and-newtons-laws]], rough surfaces in [[mechanics/friction]], and uniform rods in [[mechanics/moments]].

::: summary
- A mathematical model simplifies reality so that it can be solved; the cycle is simplify, formulate, solve, interpret, compare, refine.
- Work in SI units: metres, kilograms, seconds; derived units include $\text{m s}^{-1}$, $\text{m s}^{-2}$ and the newton, $1\ \text{N} = 1\ \text{kg m s}^{-2}$.
- Multiply by $\frac{5}{18}$ to turn $\text{km h}^{-1}$ into $\text{m s}^{-1}$; multiply by $3.6$ to go back.
- Every term in a correct equation has the same units — a free check on formulas.
- Scalars have size only (distance, speed, mass); vectors have size and direction (displacement, velocity, acceleration, force).
- Weight is a force: $W = mg$ newtons, with $g = 9.8\ \text{m s}^{-2}$ in this course.
- Particle, light, inextensible, smooth, uniform and rough are precise modelling assumptions; a light string has the same tension throughout.
:::

## Exercises

::: exercise Converting a speed {level=1 check="15"}
Convert $54\ \text{km h}^{-1}$ to $\text{m s}^{-1}$.
::: solution
$54 \times \dfrac{5}{18} = \dfrac{270}{18} = 15\ \text{m s}^{-1}$.
:::
:::

::: exercise A weight {level=1 check="637"}
Find the weight, in newtons, of a person of mass $65$ kg. Use $g = 9.8\ \text{m s}^{-2}$.
::: solution
$W = mg = 65 \times 9.8 = 637$ N.
:::
:::

::: exercise A density {level=1 check="2700"}
Aluminium has density $2.7\ \text{g cm}^{-3}$. Write this in $\text{kg m}^{-3}$.
::: solution
$1\ \text{g cm}^{-3} = \dfrac{10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^3} = 1000\ \text{kg m}^{-3}$, so $2.7\ \text{g cm}^{-3} = 2700\ \text{kg m}^{-3}$.
:::
:::

::: exercise Thinking distance {level=2 check="24"}
A driver travelling at $108\ \text{km h}^{-1}$ sees a hazard. Her reaction time is $0.8$ s, during which the car keeps its speed. How many metres does the car travel before she touches the brake?
::: solution
$108 \times \dfrac{5}{18} = 30\ \text{m s}^{-1}$. In $0.8$ s the car travels $30 \times 0.8 = 24$ m.
:::
:::

::: exercise The units of a spring constant {level=2}
The force needed to stretch a spring by $x$ metres is modelled as $F = kx$. Find the SI units of $k$, first in terms of newtons and then in base units.
::: solution
$k = \dfrac{F}{x}$ has units $\text{N m}^{-1}$ (newtons per metre). In base units, $\dfrac{\text{kg m s}^{-2}}{\text{m}} = \text{kg s}^{-2}$.
:::
:::

::: exercise A lift {level=2}
A lift carrying passengers is modelled as a particle hanging from a light inextensible cable, with no air resistance and no other forces. Explain what each of the three assumptions means here, and give one reason why a real lift may behave differently.
::: solution
- **Particle:** the lift and passengers are treated as a single point mass, so their size and any swaying are ignored.
- **Light cable:** the cable's own mass is ignored, so the tension is the same all along it ([[#thm-light-string]]). In a tall building a real steel cable has a large mass, so the tension at the top is larger than at the lift.
- **Inextensible cable:** the cable does not stretch, so the lift moves exactly as the winding drum dictates. Real cables stretch a little, which makes the lift bounce slightly when it stops.

Other differences: real lifts run on guide rails with friction, and they often have a counterweight.
:::
:::

::: exercise How long to fall? {level=2 check="2.02"}
A stone is dropped from a height of $20$ m. Using the model "distance fallen $= \tfrac12 g t^2$" with $g = 9.8\ \text{m s}^{-2}$, find the time it takes to reach the ground, to 3 significant figures. Will the real time be longer or shorter? Why?
::: solution
$4.9\, t^2 = 20$, so $t^2 = \dfrac{20}{4.9} = 4.0816\ldots$ and $t = 2.02$ s (3 s.f.). Air resistance slows a real stone, so it covers the $20$ m a little more slowly: the real time will be slightly longer.
:::
:::

::: exercise Old units {level=3 check="100000"}
An older system of units measured length in centimetres, mass in grams and time in seconds; its unit of force was the **dyne**, the force that gives $1$ g an acceleration of $1\ \text{cm s}^{-2}$. How many dynes are there in one newton?
::: hint
Write $1\ \text{N} = 1\ \text{kg m s}^{-2}$ and convert the kilogram and the metre.
:::
::: solution
$1\ \text{N} = 1\ \text{kg} \times 1\ \text{m} \times \text{s}^{-2} = 1000\ \text{g} \times 100\ \text{cm} \times \text{s}^{-2} = 100\,000\ \text{g cm s}^{-2}$. So $1\ \text{N} = 10^5$ dynes.
:::
:::

::: exercise A pendulum by units alone {level=3}
The time $T$ for one swing of a simple pendulum might depend on its length $l$ (in m), the mass $m$ of the bob (in kg) and $g$ (in $\text{m s}^{-2}$). Suppose $T = k\, l^a m^b g^c$ with $k$ a pure number. Use [[#thm-units]] to find $a$, $b$ and $c$. What does your answer predict happens to $T$ when the length is multiplied by $4$?
::: hint
Write the units of the right-hand side as $\text{m}^{?}\,\text{kg}^{?}\,\text{s}^{?}$ and match them with the units of $T$, which are $\text{s}^1$.
:::
::: solution
The units of $l^a m^b g^c$ are $\text{m}^a\,\text{kg}^b\,(\text{m s}^{-2})^c = \text{m}^{a + c}\,\text{kg}^b\,\text{s}^{-2c}$. These must equal $\text{m}^0\,\text{kg}^0\,\text{s}^1$, so

$$
a + c = 0, \qquad b = 0, \qquad -2c = 1.
$$

Hence $c = -\tfrac12$, $a = \tfrac12$, $b = 0$, and $T = k\sqrt{\dfrac{l}{g}}$: the period does not depend on the mass at all. (A full analysis gives $k = 2\pi$ for small swings.) Multiplying $l$ by $4$ multiplies $\sqrt{l}$ by $2$, so the period doubles.
:::
:::
