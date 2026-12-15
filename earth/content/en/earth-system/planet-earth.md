Pick up a handful of granite on a hillside and you are holding something with a density of about $2700\ \mathrm{kg\,m^{-3}}$. Now weigh the whole planet: $5.97\times 10^{24}\ \mathrm{kg}$ spread over a sphere of radius $6371\ \mathrm{km}$ gives a mean density of $5515\ \mathrm{kg\,m^{-3}}$, more than twice as dense. Rocks at the surface cannot explain the Earth. Whatever lies below must be far denser, and almost nothing of it is visible. The whole of our knowledge of the deep Earth — that it is hot, layered, mostly iron in its centre, solid and liquid at once — has been inferred from that arithmetic, from the speeds of seismic waves, from the planet's wobble, its magnetic field and its heat.

This chapter is the frame for everything else in the atlas: what kind of object the Earth is, how big and what shape, what it is made of from centre to surface, why it is still warm inside, and what is unusual about it among the planets. Two ideas recur throughout. The first is that the Earth is **layered**, because dense material sank and light material rose while the planet was molten. The second is that the Earth is a **heat engine**: it gained energy as it formed, it keeps generating more by radioactive decay, and the escape of that heat drives earthquakes, volcanoes and mountain building. (The weather is a second heat engine, run by sunlight.)

## Earth as an accreted planet

The Sun and planets formed from a collapsing cloud of gas and dust about 4.6 billion years ago. Dust grains stuck into pebbles, pebbles into **planetesimals** of tens of kilometres, and planetesimals collided into the planets. Nothing about this is guesswork: the evidence is preserved in meteorites, which are the leftover building blocks, and in the ages we can measure on them.

The oldest solids in the Solar System are small mineral grains inside **chondrites**, the meteorites whose parent bodies never melted: their lead–lead (Pb–Pb) age is $4.567$ billion years (Ga). The oldest Moon rocks and the oldest Earth minerals (zircons from Jack Hills, Australia, up to 4.40 Ga) are younger. The age we quote for the Earth itself, **4.54 Ga**, comes from the lead isotopes of meteorites and of terrestrial lead taken together, because no Earth rock from that time survives; it marks, to within about $1\%$, the time when most of the planet had assembled. The final large collision, at roughly 4.5 Ga, is thought to have formed the Moon and to have re-melted the young Earth.

Melting is the key event. A body that melts can **differentiate**: iron and nickel, being dense and (when molten) mobile, sink through lighter silicate liquid towards the centre, releasing gravitational energy as they go.

::: definition Differentiation {#def-differentiation}
A planet is **differentiated** when its components have separated by density into layers, so that mean density increases towards the centre. The Earth's silicate mantle, dense iron-rich core and light crust are the product of differentiation early in its history.
:::

The Moon-forming impact, the last of a series, is why the Earth has an unusually large satellite: the Moon's mass is $1.2\%$ of the Earth's, whereas the larger of Mars' two small moons has only about $2\times10^{-8}$ of its planet's mass, and even the giant planets' biggest satellites reach only about $2\times10^{-4}$. That large Moon stabilises the tilt of the spin axis against chaotic changes, which matters for climate over tens of millions of years ([[palaeoclimate/orbital-cycles]]).

## Size, shape and gravity

The Earth is very nearly a sphere, but not exactly: rotation makes it an **oblate spheroid**, flattened at the poles.

::: definition Flattening {#def-flattening}
For an ellipsoid with equatorial (semi-major) radius $a$ and polar (semi-minor) radius $b$, the **flattening** is

$$
f = \frac{a - b}{a}.
$$
:::

| Quantity | Symbol | Value |
|---|---|---|
| Equatorial radius | $a$ | $6378.137\ \mathrm{km}$ |
| Polar radius | $b$ | $6356.752\ \mathrm{km}$ |
| Mean radius | $R$ | $6371.0\ \mathrm{km}$ |
| Flattening | $f$ | $1/298.257 = 3.353\times10^{-3}$ |
| Surface area | $4\pi R^2$ | $5.101\times 10^{8}\ \mathrm{km^2}$ |
| Volume | $\tfrac43\pi R^3$ | $1.083\times 10^{12}\ \mathrm{km^3}$ |
| Mass | $M$ | $5.9722\times 10^{24}\ \mathrm{kg}$ |
| Mean density | $\bar\rho$ | $5515\ \mathrm{kg\,m^{-3}}$ |
| Surface gravity | $g$ | $9.82\ \mathrm{m\,s^{-2}}$ (equator $9.78$, poles $9.83$) |
| Escape velocity | $v_\text{esc}$ | $11.2\ \mathrm{km\,s^{-1}}$ |
| Rotation rate | $\Omega$ | $7.292\times 10^{-5}\ \mathrm{rad\,s^{-1}}$ |

::: example The mean density of the Earth {#ex-density}
Compute the Earth's mean density from its mass and mean radius, and compare it with the density of surface rock.
::: solution
$$
\bar\rho = \frac{M}{\frac43\pi R^3}
= \frac{5.9722\times10^{24}\ \mathrm{kg}}{\frac43\pi\left(6.371\times10^{6}\ \mathrm{m}\right)^{3}}
= \frac{5.9722\times10^{24}}{1.0832\times10^{21}}
= 5513\ \mathrm{kg\,m^{-3}},
$$

usually quoted as $5515\ \mathrm{kg\,m^{-3}}$. Continental crust averages $2700\ \mathrm{kg\,m^{-3}}$ and even the densest surface rocks reach only about $3000\ \mathrm{kg\,m^{-3}}$. Compression raises density, but silicate rock stays well below $5500\ \mathrm{kg\,m^{-3}}$ through most of the mantle; the mean density of the whole mantle is about $4500\ \mathrm{kg\,m^{-3}}$. The deficit can only be made up by material that is intrinsically dense — an iron–nickel core. This single number, obtainable since Cavendish measured $G$ in 1798 and since Eratosthenes measured $R$ around 240 BC, is the oldest and simplest argument for a metallic core.
:::
:::

::: example How much flatter is the equator? {#ex-flatten}
Find the difference between the equatorial and polar radii, and explain why $g$ is smaller at the equator.
::: solution
$$
a - b = af = 6378.137\ \mathrm{km}\times 3.3528\times10^{-3} = 21.4\ \mathrm{km}.
$$

Two effects make $g$ smaller at the equator ($9.78\ \mathrm{m\,s^{-2}}$) than at the poles ($9.83\ \mathrm{m\,s^{-2}}$). First, you are $21.4\ \mathrm{km}$ further from the centre than at a pole. Distance alone would weaken gravity by $2f \approx 0.67\%$, but the extra mass of the equatorial bulge under your feet makes up most of that, and the net effect is about $0.18\%$. Second, and larger, part of gravity is used to provide the centripetal acceleration of rotation: at the equator $\Omega^2 a = (7.292\times10^{-5})^2\times6.378\times10^{6} = 0.034\ \mathrm{m\,s^{-2}}$, about $0.35\%$ of $g$. The two add up to the measured difference of $0.53\%$. The flattened shape is itself the result of gravity and rotation together: sea level follows an **equipotential surface** of the two combined, the *geoid*, discussed in [[geophysics/gravity-isostasy]].
:::
:::

Escape velocity matters for a very practical reason: it decides which gases a planet can keep.

::: proposition Retaining an atmosphere {#prop-retention}
A planet of escape velocity $v_\text{esc}$ retains over the age of the Solar System a gas of molecular mass $m$ at exospheric temperature $T$ only if

$$
v_\text{esc} \gtrsim 6\,v_\text{rms}, \qquad v_\text{rms} = \sqrt{\frac{3kT}{m}},
$$

where $k$ is Boltzmann's constant. The factor 6 is empirical: the high-speed tail of the Maxwell–Boltzmann distribution leaks away over billions of years even when the typical speed is much lower.
:::

::: proof
Molecules escape from the **exobase**, the level above which collisions are so rare that a fast molecule flies straight out. Integrating the Maxwell–Boltzmann distribution over all upward speeds greater than $v_\text{esc}$ gives an escape flux proportional to $(1 + x^2)e^{-x^2}$, where $x = v_\text{esc}/v_\text{mp}$ and $v_\text{mp} = \sqrt{2kT/m}$ is the most probable speed (Jeans escape). The exponential is so steep that a modest change in $x$ decides the outcome: $e^{-x^2}$ is $10^{-11}$ at $x = 5$ and $5\times10^{-22}$ at $x = 7$, which over $4.5$ Gyr is the difference between a serious loss and a negligible one. Since $v_\text{rms} = \sqrt{3/2}\,v_\text{mp}$, the safe limit $x \approx 7$ is $v_\text{esc} \approx 6\,v_\text{rms}$, the rule above. It is a rule of thumb, not a theorem: non-thermal escape (sputtering, charge exchange, polar wind) can strip even heavier species from a planet, and the solar wind has done so on Mars, which has no global magnetic field.
:::

::: example Which gases can the Earth keep? {#ex-gases}
Compute $v_\text{rms}$ at $288\ \mathrm{K}$ for $\mathrm{H_2}$, He, $\mathrm{H_2O}$, $\mathrm{N_2}$ and $\mathrm{CO_2}$, and decide which the Earth can hold on to.
::: solution
With $v_\text{rms} = \sqrt{3kT/m}$ and $m = \mu m_\text{u}$ ($m_\text{u} = 1.6605\times10^{-27}\ \mathrm{kg}$):

| Gas | $\mu$ | $v_\text{rms}$ at $288\ \mathrm{K}$ | $6v_\text{rms}$ | kept? |
|---|---|---|---|---|
| $\mathrm{H_2}$ | 2 | $1895\ \mathrm{m\,s^{-1}}$ | $11.4\ \mathrm{km\,s^{-1}}$ | marginal, lost |
| He | 4 | $1340\ \mathrm{m\,s^{-1}}$ | $8.0\ \mathrm{km\,s^{-1}}$ | lost slowly |
| $\mathrm{H_2O}$ | 18 | $632\ \mathrm{m\,s^{-1}}$ | $3.8\ \mathrm{km\,s^{-1}}$ | yes |
| $\mathrm{N_2}$ | 28 | $507\ \mathrm{m\,s^{-1}}$ | $3.0\ \mathrm{km\,s^{-1}}$ | yes |
| $\mathrm{CO_2}$ | 44 | $404\ \mathrm{m\,s^{-1}}$ | $2.4\ \mathrm{km\,s^{-1}}$ | yes |

The comparison is with $v_\text{esc} = 11.2\ \mathrm{km\,s^{-1}}$, and note that the relevant temperature is that of the **exobase** (about 500 km up, where it is near $1000\ \mathrm{K}$), not the surface. Water itself is heavy enough to stay, but ultraviolet light splits the little that reaches the upper atmosphere into hydrogen and oxygen. Hydrogen at $1000\ \mathrm{K}$ has $v_\text{rms} = 3.5\ \mathrm{km\,s^{-1}}$, so $6v_\text{rms} = 21\ \mathrm{km\,s^{-1}} > v_\text{esc}$: the Earth has been leaking hydrogen, and therefore water, ever since it formed. Nitrogen and carbon dioxide are safe by large margins. This is why the Earth's atmosphere is nitrogen and not hydrogen, while Jupiter and Saturn, with escape velocities of $60$ and $35\ \mathrm{km\,s^{-1}}$, kept the hydrogen and helium of the solar nebula.
:::
:::

::: widget plot
f: sqrt(3*1.381e-23*T/(x*1.6605e-27))
x: 1, 44
y: 0, 6000
sliders: T=288:200:1500:1
hlines: 1864
labels: v_\text{rms}
caption: Root-mean-square speed of a gas molecule against molecular mass $\mu$ (in atomic mass units). The dashed line is $v_\text{esc}/6 = 1.86\ \mathrm{km\,s^{-1}}$: anything to the left of where the curve crosses it escapes. Drag the temperature slider to exospheric values near $1000\ \mathrm{K}$ and notice how much of the light-gas region moves above the line — that is why hot, high air loses hydrogen.
:::

## A layered interior

We cannot drill deeper than about $12\ \mathrm{km}$, and the deepest borehole (the Kola Superdeep Borehole, Russia, which reached $12.262\ \mathrm{km}$ in 1989) met a temperature of $180\ ^\circ\mathrm{C}$, far hotter than expected at that depth. Almost everything we know about what lies below comes from seismic waves, whose speeds change with the material they cross. Because waves refract and reflect at surfaces where speed changes abruptly, seismograms map the interior in cross-section.

| Layer | Depth range | Density ($\mathrm{kg\,m^{-3}}$) | State |
|---|---|---|---|
| Ocean | 0–11 km (mean depth 3.7) | 1028 | liquid |
| Continental crust | down to 30–70 km (mean about 40) | 2700–2900 | solid |
| Oceanic crust | about 4–11 km (thickness about 7) | 2900–3000 | solid |
| Upper mantle | to 410 km | 3300–3500 | solid |
| Transition zone | 410–660 km | 3700–4000 | solid |
| Lower mantle | 660–2891 km | 4400–5600 | solid |
| Outer core | 2891–5150 km | 9900–12200 | liquid |
| Inner core | 5150–6371 km | 12800–13100 | solid |

The names and depths of the main boundaries: the **Moho** (crust/mantle, 5–70 km, found by Andrija Mohorovičić from the P-wave arrival times of a 1909 earthquake in Croatia); the 410 km and 660 km discontinuities (mineral phase changes in olivine, not compositional changes); the **core–mantle boundary** at 2891 km (Oldham 1906, depth from Gutenberg 1914); and the **inner-core boundary** at 5150 km (Inge Lehmann 1936). S-waves do not travel through the outer core, which is therefore liquid; the P-wave shadow zone between $104^\circ$ and $140^\circ$ from an earthquake is the classic evidence.

::: definition Seismic discontinuity {#def-discontinuity}
A **seismic discontinuity** is a surface across which seismic wave speed changes abruptly, by more than can be attributed to a smooth gradient. Discontinuities mark either a change of composition (the Moho, the core–mantle boundary) or a change of crystal structure at nearly constant composition (the 410 km and 660 km discontinuities).
:::

Two independent facts confirm that density rises steeply inwards. First, the **moment of inertia**.

::: proposition Moment of inertia and central concentration {#prop-moi}
A uniform sphere has moment of inertia $I = \frac{2}{5}MR^2$. For any sphere whose density increases towards the centre, $I < \frac{2}{5}MR^2$. The ratio

$$
\frac{I}{MR^2}
$$

is called the **normalised moment of inertia**; it measures how strongly mass is concentrated towards the centre. The Earth's value is $0.3307$.
:::

::: proof
For a spherically symmetric body, $I = \int_0^R \frac{8}{3}\pi\rho(r) r^4\,\mathrm{d}r$ (each shell of radius $r$ and mass $\mathrm{d}m$ contributes $\tfrac23 r^2\mathrm{d}m$) and $M = \int_0^R 4\pi\rho(r) r^2\,\mathrm{d}r$. If $\rho$ is constant, $I = \frac{8}{3}\pi\rho R^5/5$ and $M = \frac{4}{3}\pi\rho R^3$, so $I/MR^2 = \frac{2}{5}$. Moving a small mass $\delta m$ from radius $r_2$ to a smaller radius $r_1$ reduces $I$ by $\tfrac23\delta m (r_2^2 - r_1^2) > 0$ while leaving $M$ unchanged. Hence any inward concentration of mass drives the ratio below $0.4$, and the further below $0.4$ it lies, the more concentrated the body.
:::

::: example A three-layer Earth {#ex-moi}
Take a crude model: inner core $\rho = 13000\ \mathrm{kg\,m^{-3}}$ to $1220\ \mathrm{km}$, outer core $\rho = 11000\ \mathrm{kg\,m^{-3}}$ to $3480\ \mathrm{km}$, mantle $\rho = 4500\ \mathrm{kg\,m^{-3}}$ to $6371\ \mathrm{km}$. Find its mass and normalised moment of inertia.
::: solution
Masses of the shells, $m = \frac43\pi\rho(r_1^3 - r_0^3)$:

$$
m_\text{ic} = 0.99\times10^{23},\quad m_\text{oc} = 1.86\times10^{24},\quad m_\text{man} = 4.08\times10^{24}\ \mathrm{kg},
$$

totalling $M = 6.04\times10^{24}\ \mathrm{kg}$, about $1\%$ above the true value. For a shell, $I = \frac{8}{15}\pi\rho(r_1^5 - r_0^5)$, so

$$
I = \frac{8}{15}\pi\left[13000(1.22\times10^{6})^5 + 11000\left((3.48\times10^{6})^5 - (1.22\times10^{6})^5\right) + 4500\left((6.371\times10^{6})^5 - (3.48\times10^{6})^5\right)\right],
$$

giving $I = 8.47\times10^{37}\ \mathrm{kg\,m^2}$ and

$$
\frac{I}{MR^2} = \frac{8.47\times10^{37}}{6.04\times10^{24}\times(6.371\times10^{6})^2} = 0.346 .
$$

The observed value is $0.3307$, obtained from satellite orbits and from the rate at which the Sun and Moon, pulling on the equatorial bulge, make the spin axis precess. Our three-layer model is not concentrated enough. In the real Earth compression makes the density of each layer rise with depth, so the mantle is denser at its base than at its top, and the outermost layers are lighter than our $4500\ \mathrm{kg\,m^{-3}}$. Either way, a value so far below $0.40$ says plainly that the Earth is not uniform: it has a heavy centre. For comparison, the Moon's value is $0.393$ (it has only a very small core), Mars' $0.364$ and Mercury's about $0.34$. Mercury has proportionally much more iron than the Earth, but its core is so large — more than $80\%$ of the radius — that the planet is closer to a uniform ball.
:::
:::

Second, pressure. Deep in a planet, the weight of overlying rock must be supported.

::: proposition The hydrostatic equation {#prop-hydrostatic}
In a body at rest under its own gravity, pressure increases with depth at the rate

$$
\frac{\mathrm{d}P}{\mathrm{d}z} = \rho g,
$$

where $z$ is depth, $\rho$ density and $g$ gravitational acceleration.
:::

::: proof
Consider a slab of rock of horizontal area $A$ and thickness $\delta z$ at depth $z$. Its weight is $\rho g A\,\delta z$. The slab is supported by a pressure $P + \delta P$ on its base and pressed on by $P$ at its top, so the net upward force is $\delta P A$. Setting force balance, $\delta P A = \rho g A\,\delta z$, and letting $\delta z \to 0$ gives the result. The assumption is that the material has no strength over these scales — true for the whole Earth over geological time, and false only for the thin elastic layer that carries the weight of topography ([[geophysics/gravity-isostasy]]).
:::

::: example Pressure at the bottom of the mantle {#ex-pressure}
Estimate the pressure at the core–mantle boundary and at the centre of the Earth with the three-layer model of [[#ex-moi]].
::: solution
From the surface to the core–mantle boundary the column is $2891\ \mathrm{km}$ of mantle at $\rho = 4500\ \mathrm{kg\,m^{-3}}$, and $g$ varies only between $9.4$ and $10.8\ \mathrm{m\,s^{-2}}$ across it in this model. With a typical value of $10$,

$$
P_\text{CMB} \approx \rho g \Delta z = 4500 \times 10 \times 2.891\times10^{6} = 1.3\times10^{11}\ \mathrm{Pa} = 130\ \mathrm{GPa}.
$$

Integrating properly, $\int\rho g\,\mathrm{d}z$ with $g(r) = Gm(r)/r^2$, gives $126\ \mathrm{GPa}$; the reference seismic model PREM gives $136\ \mathrm{GPa}$. Continuing to the centre, where $g$ falls to zero (the pull of the surrounding mass cancels), the same integration gives $347\ \mathrm{GPa}$ against PREM's $364\ \mathrm{GPa}$. At the centre of the Earth the pressure is therefore about $3.6$ million times the surface atmospheric pressure, and the temperature is estimated at $5700$–$6000\ \mathrm{K}$, comparable to the Sun's surface — yet the inner core is solid, because that pressure raises iron's melting point above the local temperature.
:::
:::

::: widget plot
f: if(x<1220, 13000, if(x<3480, 11000, if(x<6336, 4500, if(x<6371, 2800, 0))))
x: 0, 6400
y: 0, 14000
vlines: 1220; 3480; 6336
caption: Density against distance from the Earth's centre in the simple layered model, with a $35\ \mathrm{km}$ crust added. The step at $3480\ \mathrm{km}$ is the core–mantle boundary, where the density roughly doubles across a surface that is, in planetary terms, razor-thin: from $11000$ to $4500\ \mathrm{kg\,m^{-3}}$ in this model, and from $9900$ to $5600$ in PREM, whose profile also slopes smoothly within each layer. The narrow step at the right-hand end is the crust, $0.5\%$ of the radius.
:::

## Why the Earth is still hot

The interior is hot for two reasons. It was born hot — energy released by accretion, by core formation and by the Moon-forming impact — and it is kept warm by the radioactive decay of potassium-40, uranium-238, uranium-235 and thorium-232, mostly in the crust and mantle. The Earth now loses heat to space at a measurable rate.

::: definition Heat flow {#def-heatflow}
The **geothermal gradient** is the rate at which temperature increases with depth, typically $25$–$30\ \mathrm{K\,km^{-1}}$ in the continental crust. The surface **heat flow** is the conductive heat flux

$$
q = -k\frac{\mathrm{d}T}{\mathrm{d}z},
$$

with $k$ the thermal conductivity ($2.5$–$3.0\ \mathrm{W\,m^{-1}\,K^{-1}}$ for crustal rock). Global mean $q \approx 92\ \mathrm{mW\,m^{-2}}$, totalling $47 \pm 2\ \mathrm{TW}$ ($1\ \mathrm{TW} = 10^{12}\ \mathrm{W}$; Davies & Davies, 2010).
:::

::: proposition Conductive heat flow through a slab {#prop-slab}
If heat moves only by conduction through a layer of thickness $D$ with a temperature difference $\Delta T$ across it, the heat flow is $q = k\,\Delta T/D$, and the total heat loss of the planet is $4\pi R^2 k\Delta T/D$.
:::

::: proof
In steady state the heat flux is the same through every surface of the layer, so Fourier's law $q = -k\,\mathrm{d}T/\mathrm{d}z$ with constant $k$ integrates to a linear temperature profile between the boundary temperatures $T_1$ and $T_2$: $\mathrm{d}T/\mathrm{d}z = (T_2 - T_1)/D$. Taking magnitudes gives $q = k\Delta T/D$. Multiplying by the surface area of the Earth gives the total. The assumptions are steady state, no internal heat production in the layer, and no transport of heat by melting or by moving fluid; where mantle convection carries heat, the effective flux through a given thickness is larger than conduction alone would allow, and the geothermal gradient in the deep mantle is much smaller than in the lithosphere.
:::

::: example The Earth's heat budget {#ex-heatflow}
Estimate the conductive heat flow through the base of a $100\ \mathrm{km}$-thick continental lithosphere with $\Delta T = 1300\ \mathrm{K}$, and the whole-planet heat loss. Compare it with sunlight.
::: solution
With $k = 3.0\ \mathrm{W\,m^{-1}\,K^{-1}}$, $D = 1.0\times10^{5}\ \mathrm{m}$ and $\Delta T = 1300\ \mathrm{K}$,

$$
q = \frac{3.0 \times 1300}{1.0\times10^{5}} = 3.9\times10^{-2}\ \mathrm{W\,m^{-2}} = 39\ \mathrm{mW\,m^{-2}} .
$$

Measured heat flow averages about $65\ \mathrm{mW\,m^{-2}}$ on continents; much of the difference is heat produced by radioactive decay within the crust, which the slab model leaves out. The oceans average about $100\ \mathrm{mW\,m^{-2}}$, because young lithosphere near the ridges is thin and hot; old ocean floor gives only about $50\ \mathrm{mW\,m^{-2}}$. For the whole planet,

$$
4\pi R^2 q = 5.10\times10^{14}\ \mathrm{m^2}\times 92\times10^{-3}\ \mathrm{W\,m^{-2}} = 4.7\times10^{13}\ \mathrm{W} = 47\ \mathrm{TW},
$$

the assessed total. Roughly half comes from radioactive decay and half from the slow cooling of the interior. Now compare the solar power absorbed by the planet, about $240\ \mathrm{W\,m^{-2}}$ on average ([[earth-system/energy-balance]]), with the internal heat flux $0.092\ \mathrm{W\,m^{-2}}$: sunlight delivers about $2600$ times more energy than the Earth's interior. Volcanism and plate tectonics are driven by that tiny fraction; weather is not. The flow of geothermal heat never stops, so it is a renewable source of energy for human use, but a very diffuse one.
:::
:::

::: warning The middle of the Earth is not hot because of the Sun
Internal heat and surface heat are almost separate budgets. The geothermal gradient exists because the interior is cooling, and it is unaffected by what happens in the atmosphere: a $1\ \mathrm{K}$ change of surface temperature propagates downwards by diffusion only a couple of hundred metres in a thousand years ([[geophysics/heat-flow]]). Conversely, the $47\ \mathrm{TW}$ escaping from the interior is $1/2600$ of the solar energy the planet absorbs, and it has not changed measurably in historical times, so it cannot explain a warming climate. Claims that "volcanoes emit more heat than the Sun" or that global warming is "just geothermal" are wrong by about three orders of magnitude.
:::

## What makes the Earth habitable

::: definition Habitable zone {#def-hz}
The **habitable zone** of a star is the range of orbital distances at which a planet with a substantial atmosphere can hold liquid water at its surface. For the present Sun this is roughly $0.95$–$1.67\ \mathrm{AU}$ (Kopparapu et al., 2014); the Earth orbits at $1.00\ \mathrm{AU}$.
:::

The Earth is not merely "the right distance from the Sun". Several things have to hold together, and each of them is a research field of its own in this atlas.

- **Liquid water.** Surface temperatures lie close to water's triple point ($0.01\ ^\circ\mathrm{C}$, $611\ \mathrm{Pa}$) and the surface pressure is well above it, so liquid water, ice and vapour all occur together. That coexistence drives the water cycle ([[earth-system/water-cycle]]) and the oceans give the planet's surface an enormous heat capacity.
- **A carbon dioxide thermostat.** Volcanoes supply $\mathrm{CO_2}$; silicate weathering and carbonate burial remove it, and weathering speeds up when it is warm. The result is a negative feedback that has kept the climate habitable despite the Sun brightening by about $30\%$ since the oceans formed — the "faint young Sun" problem, resolved by higher greenhouse gas levels early in Earth history ([[earth-system/carbon-cycle]], [[palaeoclimate/deep-time]]).
- **Plate tectonics**, which recycles crust, drives the long-term carbon cycle and builds the topographic contrast between rock and ocean.
- **A magnetic field** generated by convection in the liquid outer core (the geodynamo, [[geophysics/palaeomagnetism]]) which deflects the solar wind. Mars lost its field about 4 billion years ago and has been losing atmosphere since.
- **A large Moon** stabilising the axial tilt, and a **giant outer planet** (Jupiter) whose role in delivering or deflecting impactors is still debated.

::: example Three planets, three fates {#ex-venus-mars}
Venus receives $2613\ \mathrm{W\,m^{-2}}$ of solar radiation at the top of its atmosphere against the Earth's $1362\ \mathrm{W\,m^{-2}}$, yet its surface is about $735\ \mathrm{K}$ while the Earth's mean is $288\ \mathrm{K}$. Mars receives $590\ \mathrm{W\,m^{-2}}$ and has a mean surface temperature near $210\ \mathrm{K}$. Estimate the Earth's temperature without an atmosphere and see what the difference tells you.
::: solution
With albedo $\alpha = 0.30$ and no atmosphere, the balance $\frac{S_0}{4}(1 - \alpha) = \sigma T^4$ gives

$$
T = \left(\frac{1362\times0.70}{4\times5.67\times10^{-8}}\right)^{1/4} = 255\ \mathrm{K},
$$

$33\ \mathrm{K}$ colder than the observed $288\ \mathrm{K}$ — that gap is the present natural greenhouse effect ([[earth-system/energy-balance]]). Venus at the same albedo would be $300\ \mathrm{K}$ (and at its real albedo of $0.76$, kept high by its clouds, only $229\ \mathrm{K}$). Its surface is really at $735\ \mathrm{K}$: an atmosphere $92$ times heavier than ours, made almost entirely of $\mathrm{CO_2}$, adds well over $400\ \mathrm{K}$. Mars, with about half a per cent of our atmospheric mass, has only a few kelvin of greenhouse effect: with its albedo of $0.25$ the no-atmosphere value is $210\ \mathrm{K}$, hardly different from the observed mean. The lesson is that distance from the Sun sets the energy available, but the atmosphere sets the temperature, and it can move a planet *hundreds* of kelvin away from where insolation alone would put it. This is the physical background to every climate lesson in this atlas.
:::
:::

::: quiz
The Earth's mean density is $5515\ \mathrm{kg\,m^{-3}}$ but surface rocks average $2700\ \mathrm{kg\,m^{-3}}$. What does this tell us?
- [ ] The Earth must be mostly water.
- [x] The deep interior must contain much denser material than surface rock.
- [ ] Surface rocks must be compressed versions of deep rock.
- [ ] The mean density must be wrong, because density cannot increase with depth.
::: solution
Compression raises density, but silicate rock reaches $5500\ \mathrm{kg\,m^{-3}}$ only at the very base of the mantle, and the mean mantle density is only about $4500\ \mathrm{kg\,m^{-3}}$. The balance has to come from intrinsically dense material — an iron-rich core, whose existence is confirmed independently by the moment of inertia, by S-waves failing to cross the outer core, and by the density of iron meteorites.
:::
:::

::: quiz
Why is the inner core solid although it is about as hot as the surface of the Sun?
- [ ] Because it is made of rock rather than metal.
- [ ] Because it is too small to conduct heat away.
- [x] Because the pressure there, $330$–$364\ \mathrm{GPa}$, raises iron's melting point above the local temperature.
- [ ] Because it is still cooling from the Moon-forming impact and has not reached equilibrium.
::: solution
Melting depends on both temperature and pressure. Iron's melting curve rises steeply with pressure; at inner-core pressures the equilibrium melting temperature is above the actual temperature, so iron is solid there and liquid in the lower-pressure outer core just outside it. Seismology shows both: no S-wave crosses the outer core, while the free oscillations of the Earth after great earthquakes, and faint waves that cross the inner core as S-waves, show that the inner core is solid.
:::
:::

::: warning The crust is not a shell holding up the surface
The crust is thin: $5$–$10\ \mathrm{km}$ under oceans, $30$–$70\ \mathrm{km}$ under continents — on a planet shrunk to the size of a football, a sheet of paper under the oceans and a thin card under the continents. Continents do not "float on the crust"; they float on the *mantle*, whose density is higher, and the whole lithosphere (crust plus the cold rigid top of the mantle) is what bends and floats ([[geophysics/gravity-isostasy]]). And the mantle is not a sea of liquid rock: it transmits S-waves, so it is solid, and it flows only slowly, by creep, over millions of years.
:::

::: history
The shape of the Earth was argued before its interior. In 1671 Jean Picard measured one degree of latitude precisely; Isaac Newton predicted in the *Principia* (1687) that rotation should make the Earth oblate, while the Cassini family in Paris measured it as prolate. The French Academy sent out two expeditions, one led by Pierre-Louis Maupertuis to Lapland (1736–37) and one with Pierre Bouguer and Charles-Marie de La Condamine to Peru (1735–44), and they found the degree longer near the pole: Newton was right, and the flattening is $1/298$. In 1855 George Airy explained why the Himalaya deflected the plumb lines of the survey of India less than expected: mountains have deep roots of light rock, the idea that became isostasy. Then, in 1909, Mohorovičić found that seismic waves below the Balkans arrived in two groups, implying a jump in velocity at about $54\ \mathrm{km}$; Richard Oldham had already recognised a core shadow zone in 1906, Beno Gutenberg fixed the depth of its surface at about $2900\ \mathrm{km}$ in 1914, and Inge Lehmann detected the inner core in 1936 from small P-wave arrivals in the shadow zone. Francis Birch's 1952 paper "Elasticity and constitution of the Earth's interior" showed that the outer core must be somewhat lighter than pure iron, and it remains a foundation of the models used today.
:::

## Where this leads

Every other course in the atlas unpacks one part of this frame. The layering described here becomes [[physical-geology]] and [[mineralogy-petrology]] (what the rocks are) and [[geophysics]] (how we know). The heat that escapes drives [[structural-geology]], [[natural-hazards]] and [[earth-resources]]. The energy budget touched on in [[#ex-venus-mars]] is the subject of [[earth-system/energy-balance]], and the atmosphere that makes Venus and Mars so different from us is developed in [[meteorology]], [[atmospheric-dynamics]] and [[climate-system]]. The next chapter, [[earth-system/reservoirs-fluxes]], gives the bookkeeping language — reservoirs, fluxes, residence times and feedbacks — used in all of them.

::: summary
- The Earth formed by accretion and is $4.54\ \mathrm{Ga}$ old; the oldest minerals are $4.40\ \mathrm{Ga}$ and meteorites give $4.567\ \mathrm{Ga}$. Melting let dense metal sink: the planet is **differentiated**.
- Shape and size: $a = 6378.1\ \mathrm{km}$, $b = 6356.8\ \mathrm{km}$, flattening $1/298.26$; mass $5.972\times10^{24}\ \mathrm{kg}$; mean density $5515\ \mathrm{kg\,m^{-3}}$; $v_\text{esc} = 11.2\ \mathrm{km\,s^{-1}}$.
- Mean density and the moment of inertia factor $I/MR^2 = 0.3307$ (a uniform sphere would be $0.4$) both demand a dense, centrally concentrated interior.
- Structure: crust ($2700$–$3000\ \mathrm{kg\,m^{-3}}$), solid mantle to $2891\ \mathrm{km}$, liquid outer core, solid inner core at $5150\ \mathrm{km}$; pressure $136\ \mathrm{GPa}$ at the core–mantle boundary and $364\ \mathrm{GPa}$ at the centre.
- Pressure increases with depth as $\mathrm{d}P/\mathrm{d}z = \rho g$; heat is conducted through a layer as $q = k\,\Delta T/D$; the whole planet loses $47\ \mathrm{TW}$, $1/2600$ of the solar energy it absorbs.
- Habitability needs liquid water, a $\mathrm{CO_2}$ thermostat, plate tectonics, a magnetic field and a stable axial tilt, not merely the right distance from the Sun.
- Escape velocity versus molecular speed decides which gases a planet keeps: the Earth holds $\mathrm{N_2}$ and $\mathrm{CO_2}$ but leaks hydrogen and helium.
:::

## Exercises

::: exercise Mean density of another world {level=1 check="3346"}
The Moon has mass $7.35\times10^{22}\ \mathrm{kg}$ and radius $1737.4\ \mathrm{km}$. Compute its mean density in $\mathrm{kg\,m^{-3}}$, and say what it implies about the Moon's core.
::: solution
$$
\bar\rho = \frac{M}{\frac43\pi R^3} = \frac{7.35\times10^{22}}{\frac43\pi\left(1.7374\times10^{6}\right)^{3}} = \frac{7.35\times10^{22}}{2.197\times10^{19}} = 3346\ \mathrm{kg\,m^{-3}} .
$$
That is not far above the density of the anorthosite rock of the lunar crust ($2900\ \mathrm{kg\,m^{-3}}$) and far below the Earth's $5515\ \mathrm{kg\,m^{-3}}$. The Moon cannot hold much iron: its core is at most a few per cent of its mass, against the Earth's $32\%$. Combined with its moment of inertia factor of $0.393$, this shows that the Moon is *barely* concentrated towards its centre; its small, partly molten core generates no dynamo field today.
:::
:::

::: exercise Flattening of a rotating planet {level=1 check="0.00667"}
A planet has equatorial radius $6600\ \mathrm{km}$ and polar radius $6556\ \mathrm{km}$. Find its flattening.
::: solution
$f = (a - b)/a = (6600 - 6556)/6600 = 44/6600 = 6.67\times10^{-3}$, about twice the Earth's.
:::
:::

::: exercise Heat flow from a gradient {level=1 check="75"}
In a borehole the temperature rises $30\ \mathrm{K}$ per kilometre. Take $k = 2.5\ \mathrm{W\,m^{-1}\,K^{-1}}$. What is the heat flow in $\mathrm{mW\,m^{-2}}$?
::: solution
$q = k\,\mathrm{d}T/\mathrm{d}z = 2.5 \times 30/1000 = 0.075\ \mathrm{W\,m^{-2}} = 75\ \mathrm{mW\,m^{-2}}$.
:::
:::

::: exercise Escape speed at altitude {level=2 check="10.5"}
Find the escape velocity from $800\ \mathrm{km}$ above the Earth's surface in $\mathrm{km\,s^{-1}}$ (use $GM = 3.986\times10^{14}\ \mathrm{m^3\,s^{-2}}$).
::: solution
$v_\text{esc} = \sqrt{2GM/r}$ with $r = 6371 + 800 = 7171\ \mathrm{km}$:
$$
v_\text{esc} = \sqrt{\frac{2\times3.986\times10^{14}}{7.171\times10^{6}}} = 10\,540\ \mathrm{m\,s^{-1}} \approx 10.5\ \mathrm{km\,s^{-1}} .
$$
:::
:::

::: exercise Which gas escapes? {level=2}
At the exobase the temperature reaches $1000\ \mathrm{K}$. Using the $6v_\text{rms} < v_\text{esc}$ rule, decide whether atomic hydrogen (H) and atomic oxygen (O) can be retained by the Earth.
::: solution
$v_\text{rms} = \sqrt{3kT/m}$ with $v_\text{esc} = 11.2\ \mathrm{km\,s^{-1}}$, so retention needs $v_\text{rms} < 1.87\ \mathrm{km\,s^{-1}}$, i.e. $m > 3kT/(1.87\times10^{3})^2 = 3\times1.381\times10^{-23}\times1000/3.50\times10^{6} = 1.18\times10^{-26}\ \mathrm{kg} = 7.1\ m_\text{u}$. Atomic hydrogen ($1\ m_\text{u}$) fails badly and escapes; atomic oxygen ($16\ m_\text{u}$) has $v_\text{rms} = 1.25\ \mathrm{km\,s^{-1}}$ and is retained by this criterion. In practice a little oxygen is also lost from the top of the atmosphere by non-thermal processes, and Mars is thought to have lost much of the oxygen of its early water in this way.
:::
:::

::: exercise Moment of inertia of a two-layer planet {level=2}
A planet of radius $R$ has a core of radius $0.5R$ and density $8000\ \mathrm{kg\,m^{-3}}$ inside a mantle of density $3500\ \mathrm{kg\,m^{-3}}$. Find its mean density and normalised moment of inertia. Is it more or less centrally concentrated than the Earth?
::: solution
$M = \frac43\pi R^3\left[8000(0.5)^3 + 3500(1 - 0.125)\right] = \frac43\pi R^3(1000 + 3063)$, so $\bar\rho = 4063\ \mathrm{kg\,m^{-3}}$. Using $I = \frac{8}{15}\pi\rho(r_1^5 - r_0^5)$ per shell,
$$
\frac{I}{MR^2} = \frac{0.4\left[8000(0.5)^5 + 3500(1 - 0.03125)\right]}{4063} = \frac{0.4(250 + 3391)}{4063} = 0.358 .
$$
This is closer to $0.4$ than the Earth's $0.3307$, so the model planet is *less* centrally concentrated than the Earth despite its dense core: the Earth's core is both denser and proportionally larger (radius $0.546R$).
:::
:::

::: exercise Pressure at the base of the oceanic crust {level=2 check="0.23"}
Estimate the pressure $10\ \mathrm{km}$ below the sea surface, taking $3\ \mathrm{km}$ of seawater ($\rho = 1028\ \mathrm{kg\,m^{-3}}$) over $7\ \mathrm{km}$ of basaltic crust ($\rho = 2900\ \mathrm{kg\,m^{-3}}$), with $g = 9.8\ \mathrm{m\,s^{-2}}$. Give your answer in $\mathrm{GPa}$.
::: solution
Integrating $\mathrm{d}P/\mathrm{d}z = \rho g$ through the two layers, with $g$ taken constant,

$$
P = g\sum_i \rho_i z_i = 9.8\left(1028\times3000 + 2900\times7000\right) = 9.8\left(3.08\times10^{6} + 2.03\times10^{7}\right) = 2.29\times10^{8}\ \mathrm{Pa} = 0.23\ \mathrm{GPa}.
$$

The base of the oceanic crust is therefore at only about $0.2\ \mathrm{GPa}$ — a reminder of how thin the crust is. At $100\ \mathrm{km}$ depth in the mantle the pressure is already $3\ \mathrm{GPa}$, and at the base of the mantle $136\ \mathrm{GPa}$.
:::
:::

::: exercise The faint young Sun {level=3}
Solar output has increased by about $30\%$ since 3.8 Ga ago. If the Earth's albedo and atmosphere had been unchanged, by how much would surface temperature have fallen, using the $255\ \mathrm{K}$ radiating level as a baseline? What does this imply about the early atmosphere?
::: solution
$T \propto S^{1/4}$, so $T(3.8\ \mathrm{Ga}) = 255\times(1/1.30)^{1/4} = 255\times0.9365 = 239\ \mathrm{K}$, i.e. $16\ \mathrm{K}$ colder. With a greenhouse increment of $33\ \mathrm{K}$ held fixed, the surface would have been near $272\ \mathrm{K}$, just below freezing — yet rocks of that age were laid down in liquid water, and the oldest known glacial deposits are much younger, about $2.9\ \mathrm{Ga}$. The resolution is that the greenhouse increment was larger: $\mathrm{CO_2}$ at perhaps $10$–$100\times$ pre-industrial levels, plus methane, which is the standard solution to the faint young Sun problem. Note that the $T \propto S^{1/4}$ scaling is a zero-dimensional estimate; see [[earth-system/energy-balance]].
:::
:::

::: exercise Radioactive heat production {level=3}
Granite contains about $3.5\ \mathrm{ppm}$ U, $12\ \mathrm{ppm}$ Th and $4\%$ K by mass. The decay chains of $^{238}\mathrm{U}$, $^{232}\mathrm{Th}$ and $^{40}\mathrm{K}$ release heat at about $9.5\times10^{-5}$, $2.6\times10^{-5}$ and $3.5\times10^{-9}\ \mathrm{W}$ per kilogram of natural uranium, thorium and potassium respectively. Find the heat production per unit volume for granite of density $2700\ \mathrm{kg\,m^{-3}}$, and the heat flow that a $15\ \mathrm{km}$-thick layer of it would supply.
::: solution
Per kilogram of rock,
$$
A = 3.5\times10^{-6}\times9.5\times10^{-5} + 1.2\times10^{-5}\times2.6\times10^{-5} + 0.04\times3.5\times10^{-9}
= (3.3 + 3.1 + 1.4)\times10^{-10} = 7.8\times10^{-10}\ \mathrm{W\,kg^{-1}} .
$$

Per cubic metre, $A_\text{v} = 7.8\times10^{-10}\times2700 = 2.1\times10^{-6}\ \mathrm{W\,m^{-3}} = 2.1\ \mu\mathrm{W\,m^{-3}}$, typical of granites ($1$–$4\ \mu\mathrm{W\,m^{-3}}$). A $15\ \mathrm{km}$ layer would supply

$$
q = A_\text{v} D = 2.1\times10^{-6}\times1.5\times10^{4} = 3.2\times10^{-2}\ \mathrm{W\,m^{-2}} = 32\ \mathrm{mW\,m^{-2}},
$$

about half the mean continental heat flow. But the crust is not all granite: the average upper continental crust produces about $1.3$–$1.7\ \mu\mathrm{W\,m^{-3}}$, the lower crust only $0.2$–$0.4\ \mu\mathrm{W\,m^{-3}}$, and the oceanic crust, which covers most of the planet, almost nothing. Averaged over the globe the crust therefore supplies only a small part of the $92\ \mathrm{mW\,m^{-2}}$. Most of the heat must come from the mantle and core, far more than conduction alone could bring up from such depths, which is a standard argument for a convecting interior.
:::
:::

::: exercise A diffusive surface skin {level=3}
Heat diffuses into rock with thermal diffusivity $\kappa \approx 1\times10^{-6}\ \mathrm{m^2\,s^{-1}}$. The depth to which a surface temperature change of duration $t$ penetrates is roughly $d \approx \sqrt{\kappa t}$. How deep does a $1\ \mathrm{K}$ change penetrate in (a) 1 year, (b) 1000 years, (c) 100 million years? What does (c) say about the role of surface temperature in setting the Earth's internal heat?
::: solution
(a) $t = 3.16\times10^{7}\ \mathrm{s}$: $d = \sqrt{10^{-6}\times3.16\times10^{7}} = 5.6\ \mathrm{m}$.
(b) $t = 3.16\times10^{10}\ \mathrm{s}$: $d = 178\ \mathrm{m}$.
(c) $t = 3.16\times10^{15}\ \mathrm{s}$: $d = 56\ \mathrm{km}$.
Surface conditions therefore influence only the upper few hundred metres on human timescales, and only the outermost tens of kilometres even over an entire geological era — a thin skin on a $6371\ \mathrm{km}$ planet. The internal heat budget is set by accretion, core formation and radioactivity, not by climate; and conversely, palaeoclimate models can treat the deep crust and mantle as fixed boundaries.
:::
:::
