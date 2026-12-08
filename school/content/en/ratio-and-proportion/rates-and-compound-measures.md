A cyclist rides at $20$ kilometres per hour. A tap runs at $12$ litres per minute. Aluminium has a density of $2.7$ grams per cubic centimetre. Each of these sentences contains the word **per**, and each describes how one quantity goes with another: so many kilometres for every hour, so many litres for every minute, so many grams for every cubic centimetre. They are **rates**, and measures like these, built from two different units, are called **compound measures**.

Rates are constants of direct proportion with a name and a unit. If the cyclist keeps up $20$ km/h, the distance is proportional to the time: $20$ km in one hour, $40$ km in two. This lesson looks at the three most important compound measures — speed, density and pressure — and at how to change their units, which is where most mistakes happen.

## Rates {#sec-rates}

::: definition Rate and compound measure {#def-rate}
A **rate** tells you how much of one quantity there is for each unit of another quantity:

$$
\text{rate} = \frac{\text{amount of the first quantity}}{\text{amount of the second quantity}}.
$$ {#eq-rate}

Its unit is made from the two units with "per" (written with a slash), such as km/h, L/min or £/kg. A measure with a unit like this is a **compound measure**.
:::

You have already met rates without the name. A price of £$2.40$ per kilogram is a rate; so is a pay rate of £$11$ per hour, or a fuel use of $6.4$ litres per $100$ km. The **unitary method** of [[ratio-and-proportion/direct-proportion]] is exactly the calculation of a rate: the amount for one unit.

::: example A rate of flow {#ex-flow}
A tap fills a $90$-litre bath in $7.5$ minutes. (a) Find the rate of flow in litres per minute. (b) How long would it take to fill a $150$-litre tank?
::: solution
(a) Rate $= \frac{90}{7.5} = 12$ litres per minute ($12$ L/min).

(b) Each minute $12$ litres flow in, so $150$ litres take $150 \div 12 = 12.5$ minutes, that is $12$ minutes $30$ seconds.
:::
:::

## Speed {#sec-speed}

::: definition Average speed {#def-speed}
The **average speed** of a journey is the distance travelled per unit of time:

$$
\text{speed} = \frac{\text{distance}}{\text{time}}, \qquad s = \frac{d}{t}.
$$ {#eq-speed}

Common units are metres per second (m/s), kilometres per hour (km/h) and miles per hour (mph).
:::

It is called **average** speed because a real journey speeds up and slows down; the average speed is the steady speed that would cover the same distance in the same time.

::: theorem Three forms of the speed formula {#thm-speed}
If $s = \dfrac{d}{t}$, then also

$$
d = s \times t \qquad\text{and}\qquad t = \frac{d}{s}.
$$ {#eq-speed-forms}
:::

::: proof
Multiply both sides of $s = \frac{d}{t}$ by $t$: this gives $st = d$. Then divide both sides of $d = st$ by $s$ (which is not zero for a real journey): $t = \frac{d}{s}$. These are the rearrangements of [[expressions-and-equations/formulae]]. A check that makes sense: driving at $50$ km/h for $3$ hours covers $50 \times 3 = 150$ km, and $150$ km at $50$ km/h takes $\frac{150}{50} = 3$ hours.
:::

Some people remember the three forms with a triangle: $d$ on top, $s$ and $t$ underneath. Cover the quantity you want, and the other two show how to calculate it ($d$ over $t$, or $s$ beside $t$). The triangle is only a memory aid; the reason is the rearrangement above.

::: example Speed, distance and time {#ex-speed}
(a) A coach travels $150$ km in $2$ hours $30$ minutes. Find its average speed.

(b) A train runs at an average speed of $120$ km/h for $45$ minutes. How far does it travel?

(c) How long does a cyclist riding at $18$ km/h take to cover $45$ km?
::: solution
(a) $2$ hours $30$ minutes is $2.5$ hours, so $s = \frac{150}{2.5} = 60$ km/h.

(b) $45$ minutes is $\frac{45}{60} = 0.75$ hours, so $d = 120 \times 0.75 = 90$ km.

(c) $t = \frac{45}{18} = 2.5$ hours, which is $2$ hours $30$ minutes.
:::
:::

::: warning Hours and minutes are not decimals
$2$ hours $30$ minutes is $2.5$ hours, not $2.3$ hours, because an hour has $60$ minutes, not $100$. In the same way, $1.25$ hours is $1$ hour $15$ minutes, not $1$ hour $25$ minutes. Convert minutes to hours by dividing by $60$ before using a speed in km/h, and convert a decimal number of hours back by multiplying the decimal part by $60$.
:::

::: widget plot
f: v*x; 60*x
sliders: v=30:10:120:10
x: 0, 3
y: 0, 300
labels: \text{speed } v; 60 \text{ km/h}
points: 2.5,150
caption: Distance in km (up) against time in hours (across) for steady speeds. Each line goes through the origin, because distance is directly proportional to time, and its gradient is the speed. The marked point is the coach in [[#ex-speed]]: $150$ km after $2.5$ hours, on the $60$ km/h line. Move the slider: a faster speed gives a steeper line.
:::

::: example Average speed for a whole journey {#ex-average}
Lena drives $60$ km to her grandmother's house at an average speed of $30$ km/h, and drives back by the same road at $60$ km/h. What is her average speed for the whole journey?
::: solution
Average speed is total distance over total time.

Time there: $\frac{60}{30} = 2$ hours. Time back: $\frac{60}{60} = 1$ hour.

Total distance $120$ km, total time $3$ hours, so the average speed is $\frac{120}{3} = 40$ km/h.
:::
:::

::: warning Do not average the speeds
The tempting answer to [[#ex-average]] is $\frac{30 + 60}{2} = 45$ km/h. It is wrong because Lena spends **twice as long** at the slower speed as at the faster one, so the slow part counts for more. Always go back to the definition: total distance divided by total time.
:::

### Converting units of speed

::: theorem Converting between m/s and km/h {#thm-convert}
$1$ m/s $= 3.6$ km/h. So to change m/s into km/h, multiply by $3.6$; to change km/h into m/s, divide by $3.6$.
:::

::: proof
Moving at $1$ m/s, in one hour ($60 \times 60 = 3600$ seconds) you travel $3600$ m, which is $3.6$ km. So $1$ m/s is the same speed as $3.6$ km/h. Every speed in m/s is that many times $1$ m/s, so it is $3.6$ times as many km/h.
:::

The method in the proof works for every compound unit: **convert each unit separately**. Change the top unit (here metres to kilometres) and the bottom unit (seconds to hours), and see what happens to the number.

::: example Converting speeds {#ex-convert}
(a) A car travels at $90$ km/h. What is this in m/s?

(b) A sprinter runs at $10$ m/s. What is this in km/h?
::: solution
(a) $90 \div 3.6 = 25$ m/s. (Or: $90$ km/h is $90\,000$ m in $3600$ s, and $\frac{90\,000}{3600} = 25$.)

(b) $10 \times 3.6 = 36$ km/h.
:::
:::

::: quiz
A swimmer covers $100$ m in $1$ minute $40$ seconds. What is her average speed?
- [ ] $1.4$ m/s
- [x] $1$ m/s
- [ ] $0.71$ m/s
- [ ] $2.5$ m/s
::: solution
$1$ minute $40$ seconds is $60 + 40 = 100$ seconds, so the speed is $\frac{100}{100} = 1$ m/s. The answer $0.71$ comes from wrongly treating the time as $140$ seconds ($1.40$ minutes read as a decimal).
:::
:::

## Density {#sec-density}

A kilogram of feathers and a kilogram of iron have the same mass, but the feathers take up far more space. **Density** measures how much mass is packed into each unit of volume.

::: definition Density {#def-density}
The **density** of a material is its mass per unit volume:

$$
\text{density} = \frac{\text{mass}}{\text{volume}}, \qquad \rho = \frac{m}{V}.
$$ {#eq-density}

Common units are grams per cubic centimetre (g/cm³) and kilograms per cubic metre (kg/m³). The Greek letter $\rho$ ("rho") is the usual symbol.
:::

Just as for speed, the formula can be rearranged: $m = \rho V$ and $V = \frac{m}{\rho}$. Water has a density of about $1$ g/cm³: one cubic centimetre of water has a mass of about one gram. Aluminium is about $2.7$ g/cm³, iron about $7.9$ g/cm³, and most kinds of wood less than $1$ g/cm³ — which is why wood floats on water and iron sinks.

::: example Density calculations {#ex-density}
(a) A block of metal has a mass of $540$ g and a volume of $200$ cm³. Find its density. Could it be aluminium?

(b) An aluminium bar has a volume of $50$ cm³. What is its mass?

(c) A stone has a mass of $1.3$ kg and a density of $2.6$ g/cm³. What is its volume?
::: solution
(a) $\rho = \frac{540}{200} = 2.7$ g/cm³ — the density of aluminium, so it could be.

(b) $m = \rho V = 2.7 \times 50 = 135$ g.

(c) First use matching units: $1.3$ kg $= 1300$ g. Then $V = \frac{m}{\rho} = \frac{1300}{2.6} = 500$ cm³.
:::
:::

::: widget plot
f: 1*x; 2.7*x; 7.9*x; 0.75*x
x: 0, 100
y: 0, 400
labels: \text{water}; \text{aluminium}; \text{iron}; \text{oak (about)}
points: 50,135
caption: Mass in grams (up) against volume in cm³ (across) for four materials. For each material, mass is directly proportional to volume, so each graph is a straight line through the origin whose gradient is the density. The marked point is the aluminium bar of [[#ex-density]]: $50$ cm³ with a mass of $135$ g. Lines steeper than water's belong to materials that sink in water; the shallower line (oak) floats.
:::

::: remark Converting units of density
$1$ g/cm³ $= 1000$ kg/m³. Convert each unit separately: a cube of side $1$ m contains $100 \times 100 \times 100 = 1\,000\,000$ cm³ (see [[area-and-volume/units-of-area-and-volume]]), so a material of density $1$ g/cm³ has a mass of $1\,000\,000$ g $= 1000$ kg in each cubic metre. So aluminium is $2700$ kg/m³, and water about $1000$ kg/m³ — a cubic metre of water weighs about a tonne.
:::

## Pressure {#sec-pressure}

Why can you push a drawing pin into a board with your thumb, but not the blunt end of a pencil? The force is the same; what differs is the area it acts on. **Pressure** measures force per unit area.

::: definition Pressure {#def-pressure}
The **pressure** of a force acting on a surface is the force per unit area:

$$
\text{pressure} = \frac{\text{force}}{\text{area}}, \qquad p = \frac{F}{A}.
$$ {#eq-pressure}

Force is measured in newtons (N) and area in m², so pressure is measured in N/m², also called **pascals** (Pa). Sometimes N/cm² is used.
:::

::: example Pressure of a box {#ex-pressure}
A box with a weight of $600$ N measures $0.5$ m by $0.4$ m by $0.3$ m. Find the pressure on the floor when it rests on (a) its largest face, (b) its smallest face.
::: solution
(a) The largest face is $0.5 \times 0.4 = 0.2$ m². Pressure $= \frac{600}{0.2} = 3000$ Pa.

(b) The smallest face is $0.4 \times 0.3 = 0.12$ m². Pressure $= \frac{600}{0.12} = 5000$ Pa.

The weight is the same, but on a smaller area it presses harder on each square metre.
:::
:::

For a fixed force, pressure is **inversely proportional** to area ([[ratio-and-proportion/inverse-proportion]]): halve the area and the pressure doubles. That is why snowshoes and the wide tyres of tractors spread a weight over a large area, while knives and pins concentrate a force on a tiny one.

::: quiz
A force of $40$ N acts on an area of $8$ cm². What is the pressure?
- [ ] $320$ N/cm²
- [x] $5$ N/cm²
- [ ] $0.2$ N/cm²
- [ ] $48$ N/cm²
::: solution
$p = \frac{F}{A} = \frac{40}{8} = 5$ N/cm². Multiplying gives $320$, and $\frac{8}{40} = 0.2$ is area per newton, the wrong way round.
:::
:::

::: application Rates everywhere
Rates describe the world. Doctors give medicine in milligrams per kilogram of body mass; a heart beats about $70$ times per minute; the population density of a country is people per square kilometre; an electricity bill charges pence per kilowatt-hour. In every case the same three ideas apply: the rate is one quantity divided by another, it can be rearranged to find either quantity, and its units must be converted one at a time.
:::

::: history Measuring motion
For most of history, speed was described by comparing distances and times rather than as a number with a unit. In his *Two New Sciences* ($1638$), Galileo Galilei studied uniform motion through careful statements about ratios of distances and times, and used them to describe falling and rolling bodies. Units such as the metre and the kilogram came later: France adopted the metric system in the $1790$s, and it grew into the International System of Units used by scientists today, in which speed is measured in metres per second and density in kilograms per cubic metre.
:::

## Where this leads {#sec-leads}

On a distance–time graph the gradient is the speed, an idea developed in [[sequences-and-graphs/real-life-graphs]]. When the speed changes, the rate at a single instant is the gradient of a curve, the starting point of [[differentiation/gradient-of-a-curve]]. Speed, acceleration and force are the language of [[mechanics/kinematics]], and converting units of area and volume — needed for density and pressure — is treated fully in [[area-and-volume/units-of-area-and-volume]].

::: summary
- A rate is one quantity per unit of another; its unit is a compound unit such as km/h, g/cm³ or N/m².
- Speed $=$ distance $\div$ time; density $=$ mass $\div$ volume; pressure $=$ force $\div$ area.
- Each formula can be rearranged: $d = st$, $t = \frac{d}{s}$; $m = \rho V$, $V = \frac{m}{\rho}$; $F = pA$.
- Average speed is total distance divided by total time — never the average of the speeds.
- Change minutes to hours by dividing by $60$; $2$ h $30$ min is $2.5$ h.
- Convert compound units one unit at a time: $1$ m/s $= 3.6$ km/h and $1$ g/cm³ $= 1000$ kg/m³.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-speed level=1 check="80"}
A car travels $240$ km in $3$ hours. Find its average speed in km/h.
::: solution
$s = \frac{240}{3} = 80$ km/h.
:::
:::

::: exercise {#exr-density level=1 check="8"}
A piece of metal has a mass of $400$ g and a volume of $50$ cm³. Find its density in g/cm³.
::: solution
$\rho = \frac{400}{50} = 8$ g/cm³.
:::
:::

::: exercise {#exr-convert level=1 check="20"}
Convert $72$ km/h into m/s.
::: solution
$72 \div 3.6 = 20$ m/s. (Check: $20$ m/s for $3600$ s is $72\,000$ m $= 72$ km.)
:::
:::

::: exercise {#exr-time level=2 check="45"}
How many minutes does it take to cycle $18$ km at an average speed of $24$ km/h?
::: solution
$t = \frac{18}{24} = 0.75$ hours, and $0.75 \times 60 = 45$ minutes.
:::
:::

::: exercise {#exr-pressure level=2 check="3000"}
A force of $450$ N acts on an area of $0.15$ m². Find the pressure in pascals.
::: solution
$p = \frac{450}{0.15} = 3000$ Pa.
:::
:::

::: exercise {#exr-runner level=2 check="5"}
A runner completes $400$ m in $1$ minute $20$ seconds. Find her average speed in m/s.
::: solution
$1$ minute $20$ seconds is $80$ seconds, so $s = \frac{400}{80} = 5$ m/s.
:::
:::

::: exercise {#exr-oak level=2 check="22.5"}
Oak has a density of $0.75$ g/cm³. Find the mass, in kilograms, of an oak block measuring $20$ cm by $30$ cm by $50$ cm.
::: solution
Volume: $20 \times 30 \times 50 = 30\,000$ cm³. Mass: $0.75 \times 30\,000 = 22\,500$ g $= 22.5$ kg.
:::
:::

::: exercise {#exr-average level=3 check="48"}
A bus travels $30$ km at $60$ km/h, and then another $30$ km at $40$ km/h. Find its average speed for the whole $60$ km, in km/h.
::: hint
Find the time for each part first.
:::
::: solution
Time for the first part: $\frac{30}{60} = 0.5$ h. Time for the second part: $\frac{30}{40} = 0.75$ h. Total time $1.25$ h, so the average speed is $\frac{60}{1.25} = 48$ km/h — not $50$ km/h, because more time is spent at the slower speed.
:::
:::

::: exercise {#exr-mixture level=3 check="0.96"}
$200$ cm³ of a liquid with density $1.2$ g/cm³ is mixed with $300$ cm³ of a liquid with density $0.8$ g/cm³. Assuming the volumes simply add, find the density of the mixture in g/cm³.
::: hint
Density of the mixture $=$ total mass $\div$ total volume.
:::
::: solution
Masses: $200 \times 1.2 = 240$ g and $300 \times 0.8 = 240$ g, so the total mass is $480$ g. Total volume: $500$ cm³. Density: $\frac{480}{500} = 0.96$ g/cm³. (Not the plain average $1.0$, because there is more of the lighter liquid.)
:::
:::

::: exercise {#exr-tank level=3 check="10"}
Water flows into an empty tank at $3$ litres per minute. The tank holds $1.8$ m³. How many hours does it take to fill? ($1$ m³ $= 1000$ litres.)
::: solution
$1.8$ m³ $= 1800$ litres. Time: $1800 \div 3 = 600$ minutes, and $600 \div 60 = 10$ hours.
:::
:::
