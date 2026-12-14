A cumulus cloud is held up in the most literal sense: its water is carried as droplets so small that a gentle updraught keeps them aloft almost indefinitely. A $10\ \mu\mathrm{m}$ droplet falls through still air at about $1\ \mathrm{cm\,s^{-1}}$, a speed that a rising thermal easily exceeds, and so the central puzzle of cloud physics is not how water condenses but how a droplet of radius $10\ \mu\mathrm{m}$ — about the size that condensation alone produces — becomes a raindrop of radius $2000\ \mu\mathrm{m}$, a factor of two hundred in radius and eight million in mass. The answer runs through the physics of aerosols, the failure of pure water to nucleate, the geometry of collisions, and, in the cold half of the sky, the remarkable fact that ice and water compete for the same vapour and ice always wins.

## Nucleation and the Köhler curve

Pure water vapour does not condense on demand. It condenses on surfaces, and in a clean, dust-free room it can be cooled to a supersaturation of several hundred per cent before droplets appear spontaneously, because the first embryo of a droplet is so small that its surface energy exceeds the bulk free energy that condensation releases. The atmosphere never faces this problem, because it is full of **cloud condensation nuclei** — sea salt, sulphate, dust, soot, pollen, and organic matter — on which water condenses at supersaturations of a fraction of one per cent. The competition between the two effects that govern a wet aerosol particle, the curvature that raises the equilibrium vapour pressure and the dissolved solute that lowers it, is the **Köhler curve**, and it is the foundation of the whole subject.

::: definition The Kelvin and Raoult terms {#def-kohler-terms}
A droplet of pure water of radius $r$ at temperature $T$ is in equilibrium with a vapour pressure $e_r$ higher than the flat-surface saturation value $e_s$, because molecules escape more easily from a convex surface. The **Kelvin (curvature) term** follows from equating the chemical-potential cost of the surface to the gain from condensation,
$$
e_r = e_s\,\exp\!\left(\frac{2\,\sigma\,M_w}{\rho_w\,R\,T\,r}\right), \qquad \frac{2\sigma M_w}{\rho_w R T} \equiv a \approx 1.1\times10^{-3}\ \mu\mathrm{m}\ \ (T = 283\ \mathrm{K}),
$$
with $\sigma = 0.072\ \mathrm{N\,m^{-1}}$ the surface tension, $M_w = 0.018\ \mathrm{kg\,mol^{-1}}$, $\rho_w = 1000\ \mathrm{kg\,m^{-3}}$ and $R = 8.314\ \mathrm{J\,mol^{-1}\,K^{-1}}$. A $0.1\ \mu\mathrm{m}$ pure droplet needs $1.1$ per cent supersaturation to survive, a $0.05\ \mu\mathrm{m}$ one $2.2$ per cent, and a $0.02\ \mu\mathrm{m}$ one $5.7$ per cent — which is why pure water cannot nucleate at atmospheric supersaturations and why clouds need nuclei.

Dissolved salt works the other way. A particle containing $n_s$ moles of solute lowers the equilibrium vapour pressure by the **Raoult (solute) term**,
$$
\frac{e}{e_s} = \frac{n_w}{n_w + \nu\phi\, n_s} \approx 1 - \frac{b}{r^{3}}, \qquad b = \frac{3\,\nu\phi\, n_s\, M_w}{4\pi\rho_w},
$$
where $\nu$ is the number of ions per formula unit ($\nu = 3$ for ammonium sulphate, $\nu = 2$ for sodium chloride) and $\phi \approx 0.85$–$1.0$ is the osmotic coefficient. The solute term falls off as $r^{-3}$, faster than the curvature term's $r^{-1}$.
:::

::: proposition The Köhler curve and critical activation {#prop-kohler}
Combining the two terms, the equilibrium saturation ratio over a wet aerosol containing a fixed amount of solute (the supersaturation is $S-1$) is
$$
S(r) = \frac{e}{e_s} = \exp\!\left(\frac{a}{r} - \frac{b}{r^{3}}\right).
$$
Because the solute term falls faster, $S(r)$ rises to a maximum at the **critical radius** and then falls: setting $\mathrm{d}S/\mathrm{d}r = 0$ gives
$$
r_c = \sqrt{\frac{3b}{a}}, \qquad \ln S_c = \frac{2a}{3 r_c} = 2\sqrt{\frac{a^{3}}{27\,b}} .
$$
A particle placed in air of saturation ratio $S$ is in stable equilibrium only on the rising, small-$r$ branch below the peak; beyond the peak a droplet that grows a little needs less vapour to keep growing, so it runs away. If the ambient $S$ exceeds $S_c$ the particle has no stable equilibrium and grows without limit — it is **activated** into a cloud droplet; if $S < S_c$ it settles onto the small-$r$ branch as a swollen but sub-microscopic **interstitial** haze particle. Smaller particles contain less solute, so they have a smaller $b$ and a larger $S_c$: **the smaller the nucleus, the larger the supersaturation needed to activate it**, and this single fact explains why clouds form on the largest and most hygroscopic particles and why the number of droplets a cloud contains is set by the aerosol and the updraught, not by the amount of water.
:::

::: example Critical supersaturation of an ammonium-sulphate particle {#ex-kohler}
An ammonium-sulphate particle of dry radius $0.05\ \mu\mathrm{m}$ ($\nu = 3$, $\phi = 0.85$, $\rho_s = 1770\ \mathrm{kg\,m^{-3}}$, $M_s = 0.132\ \mathrm{kg\,mol^{-1}}$) is suspended in air at $283\ \mathrm{K}$. Find its critical radius and critical supersaturation. What changes if the dry radius is $0.02\ \mu\mathrm{m}$?
::: solution
The solute amount is $n_s = \tfrac{4}{3}\pi r_d^{3}\rho_s/M_s = 7.0\times10^{-18}\ \mathrm{mol}$, giving $b = 3\nu\phi n_s M_w/(4\pi\rho_w) = 7.7\times10^{-5}\ \mu\mathrm{m}^{3}$. With $a = 1.1\times10^{-3}\ \mu\mathrm{m}$,
$$
r_c = \sqrt{\frac{3b}{a}} = 0.46\ \mu\mathrm{m}, \qquad \ln S_c = 2\sqrt{\frac{a^{3}}{27b}} \;\Rightarrow\; S_c - 1 = 0.16\%.
$$
A typical cumulus updraught reaches supersaturations of $0.3$–$1$ per cent, so this particle **activates**. For $r_d = 0.02\ \mu\mathrm{m}$ the solute term scales as $r_d^{3}$, $b$ falls by $(0.02/0.05)^3 = 0.064$, and $S_c - 1$ rises to $0.63$ per cent ($r_c = 0.12\ \mu\mathrm{m}$) — more than weak updraughts achieve, so in most clouds such small particles stay as interstitial haze. This is the physical basis of the observation that cloud droplet number tracks the **accumulation-mode** aerosol and not the far more numerous but too-small Aitken-mode particles.
:::
:::

::: widget plot
f: (exp(0.0011/x - 0.0000769/(x*x*x)) - 1)*100; (exp(0.0011/x - 0.00000492/(x*x*x)) - 1)*100
x: 0.01, 1.5
y: 0, 1.2
labels: S-1\ (\text{percent}),\ r_d=0.05\ \mu\text{m}; S-1,\ r_d=0.02\ \mu\text{m}
caption: The **Köhler curves** for two ammonium-sulphate particles of dry radius $0.05$ and $0.02\ \mu\mathrm{m}$. Each curve rises to a maximum — the critical point $(r_c, S_c)$ — and then falls. A horizontal line drawn at the ambient supersaturation cuts a curve to the **right** of its peak for an activated droplet and to the **left** for a still-haze particle; the smaller particle's peak is higher and further left, so it needs a larger supersaturation to activate. Try reading off $r_c$ and $S_c$ for each curve and comparing with the worked example.
:::

## Growth by condensation

Once activated, a droplet grows by condensation — but condensation is fast only at first, and it cannot by itself make rain. The growth of a droplet is limited not by the kinetics of molecules striking the surface, which is extremely fast, but by the **diffusion** of water vapour through the air to the droplet and the **conduction** of the released latent heat away from it. Both are gradient-limited and both make the growth rate fall off as the droplet grows.

::: definition Diffusion- and heat-limited condensational growth {#def-cond-growth}
The growth of a droplet of radius $r$ in air of saturation ratio $S$ (supersaturation $S-1$) follows
$$
r\,\frac{\mathrm{d}r}{\mathrm{d}t} = \frac{S - 1}{F_k + F_d}, \qquad F_d = \frac{\rho_w R_v T}{e_s D}\,,\quad F_k = \frac{\rho_w L_v}{k T}\left(\frac{L_v}{R_v T}-1\right),
$$
where $F_d$ and $F_k$ are the diffusion and heat-conduction resistances, $D$ the diffusivity of water vapour and $k$ the thermal conductivity. The combination is usually written
$$
r\,\frac{\mathrm{d}r}{\mathrm{d}t} = G\,(S-1), \qquad G \approx 1\times10^{-10}\ \mathrm{m^{2}\,s^{-1}},
$$
the **condensation coefficient**, roughly constant over cloud conditions. Integrating, the time to grow from $r_0$ to $r_1$ is $t = (r_1^{2}-r_0^{2})/[2G(S-1)]$: growth is governed by $r^{2}$, so almost all the time is spent at the large end. Because $G$ is small, condensational growth **stalls** at cloud-droplet sizes: at $10\ \mu\mathrm{m}$ the rate is already only a few hundredths of a $\mu\mathrm{m\,s^{-1}}$ and falling, and hundreds of droplets in every cubic centimetre compete for the little vapour in excess that the updraught supplies. Condensation makes droplets of $5$–$30\ \mu\mathrm{m}$ and no more; the **droplet-size spectrum** of a warm cloud is narrow, peaked near $10\ \mu\mathrm{m}$, and this narrowness is precisely the obstacle that precipitation must overcome.
:::

::: example Time to grow a cloud droplet by condensation {#ex-cond-time}
A droplet grows by condensation in air held at $0.4$ per cent supersaturation, with $G = 1\times10^{-10}\ \mathrm{m^{2}\,s^{-1}}$. How long does it take to grow from the critical radius $0.5\ \mu\mathrm{m}$ to (a) $5\ \mu\mathrm{m}$ and (b) $10\ \mu\mathrm{m}$? What is the growth rate at $10\ \mu\mathrm{m}$?
::: solution
$$
t = \frac{r_1^{2}-r_0^{2}}{2G(S-1)} = \frac{(5\times10^{-6})^{2}-(0.5\times10^{-6})^{2}}{2\times10^{-10}\times0.004} = 31\ \mathrm{s},
$$
and to $10\ \mu\mathrm{m}$,
$$
t = \frac{(10\times10^{-6})^{2}-(0.5\times10^{-6})^{2}}{8\times10^{-13}} = 125\ \mathrm{s}.
$$
The rate at $10\ \mu\mathrm{m}$ is $\mathrm{d}r/\mathrm{d}t = G(S-1)/r = 10^{-10}\times0.004/10^{-5} = 0.04\ \mu\mathrm{m\,s^{-1}}$. The point of the arithmetic is the **contrast in timescales**: a droplet reaches $10\ \mu\mathrm{m}$ in about two minutes, but growing from $10\ \mu\mathrm{m}$ to a $1000\ \mu\mathrm{m}$ raindrop by condensation alone would take more than $10^{6}\ \mathrm{s}$ — two weeks — and no cloud lasts that long. Condensation is a good way to make cloud and a hopeless way to make rain.
:::
:::

## Growth by collision and coalescence

Rain in warm clouds is made by **collision-coalescence** (also called accretion or collection): larger drops fall faster than smaller ones, overtake them, and merge, so a single large drop falling through a field of small ones grows at a rate set not by diffusion but by how much cloud water it sweeps up. This is a geometric process, it is strongly size-selective, and it is the reason warm-base clouds can produce rain in twenty minutes.

::: definition Collection efficiency and the accretion rate {#def-accretion}
A collecting drop of radius $R$ falling at speed $V(R)$ through cloud of liquid-water content $L$ (mass per volume) and droplet number concentration $n$ sweeps a volume $\pi R^{2}V$ per second and collects the drops in it with a **collection efficiency** $E \le 1$ that accounts for the droplets that stream around the drop on a curved path instead of hitting it. $E$ is small (a few per cent) while $R$ is below about $20\ \mu\mathrm{m}$, rises steeply through $20$–$50\ \mu\mathrm{m}$ as the inertia of the drops grows, and approaches unity for large drops. The radius grows, and in an updraught of speed $w$ changes with height, as
$$
\frac{\mathrm{d}R}{\mathrm{d}t} = \frac{E\,L\,V(R)}{4\,\rho_w}, \qquad \frac{\mathrm{d}R}{\mathrm{d}z} = \frac{1}{w - V(R)}\,\frac{\mathrm{d}R}{\mathrm{d}t}\quad\text{(in an updraught of speed } w\text{)},
$$
the factor $4$ coming from the mass balance $\mathrm{d}(\tfrac{4}{3}\pi R^{3}\rho_w)/\mathrm{d}t = 4\pi R^{2}\rho_w\,\mathrm{d}R/\mathrm{d}t = \pi R^{2}V E L$. The updraught does not change the growth rate, because it carries the drop and the droplets alike; it decides how long the drop stays in the cloud. Because both $E$ and $V$ rise with $R$, the growth is **runaway**: the bigger a drop gets, the faster it grows. This positive feedback is what turns the narrow condensation spectrum into the broad precipitation spectrum, and it defines a **threshold radius** near $20\ \mu\mathrm{m}$ below which growth is negligible and above which it accelerates. The time from threshold to drizzle ($\sim 100\ \mu\mathrm{m}$) is a few minutes; from drizzle to raindrop ($\sim 1\ \mathrm{mm}$), a few more; and the whole process is limited by the **liquid-water content** and by how long the parcel stays aloft.
:::

::: example Warm-rain timescale {#ex-warmrain}
A cloud has liquid-water content $L = 3\ \mathrm{g\,m^{-3}}$. Taking an average collection efficiency $E = 0.7$ above the $20\ \mu\mathrm{m}$ threshold, and the approximate fall-speed law for small drops $V = kR$ with $k = 8\times10^{3}\ \mathrm{s^{-1}}$, estimate the time for a drop to grow from $20\ \mu\mathrm{m}$ to drizzle size $100\ \mu\mathrm{m}$.
::: solution
$$
\frac{\mathrm{d}R}{\mathrm{d}t} = \frac{E\,L\,k}{4\,\rho_w}\,R = \frac{R}{t_g}, \qquad t_g = \frac{4\times1000}{0.7\times3\times10^{-3}\times8\times10^{3}} = 240\ \mathrm{s} .
$$
The radius grows exponentially with time constant $t_g$, so the growth time is $t_g\ln(100/20) = 240\times1.61 \approx 380\ \mathrm{s} \approx 6\ \mathrm{min}$. Adding the slow, inefficient crawl from $10$ to $20\ \mu\mathrm{m}$ — the **condensation-collision transition**, the rate-limiting step — the total from a cloud droplet to drizzle is of order **$15$–$30$ minutes**, which is the observed lag between the first cumulus turrets and the first rain. The estimate also shows why the process is so sensitive to $L$: doubling the liquid-water content halves the time, which is why deep, moist maritime clouds rain readily and thin, dry continental clouds often do not.
:::
:::

## Ice crystals and the Bergeron process

In the cold part of a cloud the rules change completely, because the saturation vapour pressure over **ice** is lower than over **supercooled water** at the same temperature. Air that is exactly saturated with respect to water is therefore **supersaturated** with respect to ice, and vapour deposits onto ice crystals at the expense of the surrounding water droplets. Ice crystals grow, fall, and — in the mid-latitudes — produce most of the precipitation.

::: definition The three saturation states and the Wegener–Bergeron–Findeisen process {#def-bergeron}
In a mixed ice–water cloud at temperature $T$ there are three relevant saturation vapour pressures: $e_s^{w}(T)$ over supercooled water, $e_s^{i}(T)$ over ice, and the actual vapour pressure $e$. Because $e_s^{i} < e_s^{w}$, the cloud splits into regimes:
$$
e > e_s^{w} > e_s^{i}: \text{droplets grow, crystals grow}; \quad e_s^{w} > e > e_s^{i}: \text{droplets evaporate, crystals grow}; \quad e_s^{w} > e_s^{i} > e: \text{both evaporate}.
$$
The middle window is the **Wegener–Bergeron–Findeisen (ice–crystal) process**: a cloud whose vapour pressure sits between the two curves evaporates its water droplets and deposits the vapour onto its ice crystals, so the crystals grow at the expense of the droplets even though the total water is unchanged. The effect is strongest near $-15\ ^\circ\mathrm{C}$, where the difference between $e_s^{w}$ and $e_s^{i}$ is near its maximum and there are enough crystals and enough liquid water; at much lower temperatures little liquid water is left and the process starves. The crystals so grown fall through the cloud collecting supercooled droplets, which freeze on contact — **riming** — building graupel and, when the growth is by aggregation of crystals, snowflakes.
:::

::: example Supersaturation with respect to ice {#ex-bergeron}
A mixed cloud at $-15\ ^\circ\mathrm{C}$ has a vapour pressure exactly saturated with respect to water. Find the vapour pressure and the supersaturation of that air with respect to ice.
::: solution
Over water, $e_s^{w}(-15) = 6.112\exp(17.67\times(-15)/(-15+243.5)) = 1.92\ \mathrm{hPa}$. Over ice, $e_s^{i}(-15) = 6.112\exp(22.46\times(-15)/(-15+272.62)) = 1.65\ \mathrm{hPa}$. The air is therefore supersaturated with respect to ice by
$$
\frac{e}{e_s^{i}} - 1 = \frac{1.92}{1.65} - 1 = 0.16 \quad (16\%).
$$
Sixteen per cent is a large supersaturation by cloud standards — over liquid water it stays at a fraction of one per cent — so ice crystals in a water-saturated mixed cloud grow **very** rapidly, which is why the ice–crystal process is so much more productive than condensation and why seeding clouds with silver iodide or dry ice, to add ice nuclei where nature has too few, can enhance snowfall. The ratio $e_s^{w}/e_s^{i}$ is $1.10$ at $-10\ ^\circ\mathrm{C}$, $1.16$ at $-15$, and $1.22$ at $-20\ ^\circ\mathrm{C}$: it keeps rising as the air gets colder, but the vapour available falls, so crystals grow fastest near $-15\ ^\circ\mathrm{C}$.
:::
:::

## Falling: terminal velocity and the fate of the particle

Whether a cloud particle grows into precipitation is inseparable from how fast it falls, because fall speed sets both the collision rate that builds raindrops and whether the particle survives to reach the ground. Small particles obey Stokes' law with a slip correction; large drops are held back by drag and flatten, and their terminal velocity saturates near $9\ \mathrm{m\,s^{-1}}$.

::: definition Terminal fall speed {#def-terminal}
A sphere falling in air reaches a terminal speed where drag balances weight. For small Reynolds number this is **Stokes' law**, corrected for slip when the radius approaches the mean free path $\lambda \approx 0.067\ \mu\mathrm{m}$ of air,
$$
V = \frac{2\,r^{2}(\rho_w - \rho_a)g}{9\,\mu}\,C_c, \qquad C_c = 1 + \frac{\lambda}{r}\left(1.257 + 0.4\,e^{-1.1\,r/\lambda}\right),
$$
with $\mu = 1.8\times10^{-5}\ \mathrm{Pa\,s}$ the dynamic viscosity. This gives $V \approx 0.3\ \mathrm{cm\,s^{-1}}$ at $5\ \mu\mathrm{m}$, $1.2$ at $10$, $4.9$ at $20$, and $19\ \mathrm{cm\,s^{-1}}$ at $40\ \mu\mathrm{m}$. For larger drops the quadratic-drag regime applies and $V$ grows only as $r^{1/2}$, saturating near $9\ \mathrm{m\,s^{-1}}$ at $R \approx 2.5\ \mathrm{mm}$, above which drops break up. The consequence is the two great divides of the subject: a $10\ \mu\mathrm{m}$ droplet at $1\ \mathrm{cm\,s^{-1}}$ is **airborne** in any updraught and effectively weightless, while a raindrop of radius $1\ \mathrm{mm}$ at $6.5\ \mathrm{m\,s^{-1}}$ falls through all but strong updraughts — and the collision speed $V(R)-V(r)$ between them, which is what drives collection, is essentially the raindrop's own speed.
:::

::: example Can an updraught hold a raindrop? {#ex-updraft}
A cumulus updraught has $w = 6\ \mathrm{m\,s^{-1}}$. Which of a droplet of radius $20\ \mu\mathrm{m}$, a drizzle drop of $200\ \mu\mathrm{m}$, and a raindrop of $2\ \mathrm{mm}$ does it carry aloft? (Use $V \approx 8\times10^{3}\,R$ in SI units for the drizzle drop and $V \approx 6.5\sqrt{R/\mathrm{mm}}\ \mathrm{m\,s^{-1}}$ for the raindrop.)
::: solution
The $20\ \mu\mathrm{m}$ droplet falls at $0.05\ \mathrm{m\,s^{-1}} \ll w$ and is carried up. The $200\ \mu\mathrm{m}$ drizzle drop falls at $8\times10^{3}\times2\times10^{-4} = 1.6\ \mathrm{m\,s^{-1}} < w$ and is also carried up, though it lags the air. The $2\ \mathrm{mm}$ raindrop falls at $6.5\sqrt{2} = 9.2\ \mathrm{m\,s^{-1}} > w$ and sinks through the updraught at about $3\ \mathrm{m\,s^{-1}}$. A drop therefore rises with the cloud while it is small and starts to fall when its own speed exceeds the updraught, here at a radius a little under $1\ \mathrm{mm}$. This is why rain falls first at the **edges** of a cumulus, where the updraught is weak, and why a stronger updraught keeps drops in the cloud longer, lets them grow larger and lets the cloud **grow taller** before it rains — the link between updraught strength, cloud lifetime and rainfall.
:::
:::

::: warning Clouds are not made of steam, droplets do not grow by condensation alone, and the ice process is not freezing
Six confusions recur. **Cloud is liquid or solid water, not water vapour**: the vapour is invisible, and a cloud is visible precisely because it has condensed into particles that scatter light. **Condensation makes cloud droplets, not rain**: it stalls at tens of micrometres, and every raindrop in a warm cloud was made by collision-coalescence, not by more condensation. **Supersaturation in cloud is tiny**: a fraction of one per cent, not tens of per cent, because there are always enough nuclei and droplets to keep the vapour close to saturation — the large supersaturations of a sealed jar do not occur in the well-seeded atmosphere. **Supercooled water is liquid below $0\ ^\circ\mathrm{C}$**: pure droplets resist homogeneous freezing until about $-38\ ^\circ\mathrm{C}$, so clouds at $-10$ or $-20\ ^\circ\mathrm{C}$ are full of liquid water, and ice appears only where **ice nuclei** — dust, soot, some biological particles — trigger freezing; the scarcity of good ice nuclei is what makes the ice process a nucleation problem and cloud seeding possible. **The ice–crystal process is not the same as freezing**: it is vapour **depositing** onto ice at the expense of evaporating droplets, driven by the vapour-pressure difference, and it can convert droplets to ice crystals without the droplets ever freezing directly. **And the ozone hole is not global warming**: a common conflation, but the stratospheric ozone problem and the greenhouse problem share gases and history, not mechanism.
:::

::: history
Cloud physics is the story of two theories of rain, one for cold clouds and one for warm. **Vincent Schaefer**, working with **Irving Langmuir** at the General Electric laboratory, discovered **cloud seeding** in July 1946, when dry ice dropped into a supercooled cloud in a cold box turned it to ice crystals, and in November he seeded a natural cloud over the Berkshires from an aircraft; in the same month their colleague **Bernard Vonnegut** found that silver iodide acts as an ice nucleus. The **ice–crystal process** was conceived by **Alfred Wegener** in 1911, developed quantitatively by **Tor Bergeron** in the 1930s, and completed by **Walter Findeisen**, whose 1938 paper laid out the microphysics of the mixed cloud; together they form the Wegener–Bergeron–Findeisen theory. The **Köhler theory** of droplet activation was developed by the Swedish meteorologist **Hilding Köhler** from the 1920s and given its classic form in 1936, building on the curvature effect derived by Lord **Kelvin** in 1871 and on **Raoult**'s law of solutions. The **collision-coalescence** theory of warm rain was put on a quantitative footing by **Langmuir** in 1948, **E. G. Bowen** in 1950 and **Frank Ludlam** in 1951, after radar and aircraft had shown rain falling from clouds that nowhere reached freezing; **Telford** in 1955 and **Twomey** in the 1960s showed how a few lucky droplets that collide early can carry a cloud past the **threshold radius** near $20\ \mu\mathrm{m}$. **Laws and Parsons** measured raindrop sizes in 1943, **Marshall and Palmer** gave their distribution its standard exponential form in 1948, and **Gunn and Kinzer** measured the fall speeds in 1949; radar and, from the late 1960s, the disdrometer of **Joss and Waldvogel** made the drop-size spectrum a routine measurement.
:::

The thermodynamics behind the saturation vapour pressure and the latent heat is in [[atmospheric-dynamics/moist-thermodynamics]] and the stability that decides whether a cloud grows in [[meteorology/stability]], the aerosols that seed the cloud in [[atmospheric-chemistry/aerosols]] and their measurement in [[remote-sensing/radar-lidar]], the clouds seen from satellites in [[remote-sensing/classification]] and their radiative effect in [[climate-system/greenhouse-effect]], the precipitation that reaches the ground in [[hydrology/precipitation-evaporation]] and its hazards in [[natural-hazards/storms]], the deep convective clouds in [[meteorology/storms]] and their organisation in [[meteorology/fronts-cyclones]], and the cloud feedback in the climate system in [[climate-system/feedbacks-sensitivity]].

::: quiz
Why does a cloud with plenty of liquid water and a strong updraught still fail to produce rain for its first twenty minutes?
- [ ] Because condensation has not yet made enough droplets.
- [x] Because droplets must first reach a ~20 µm threshold before collisions collect them efficiently.
- [ ] Because the updraught keeps all water aloft until the cloud dies.
- [ ] Because ice nuclei are absent.
::: solution
Condensation makes $10\ \mu\mathrm{m}$ droplets within minutes, but the **collection efficiency** below about $20\ \mu\mathrm{m}$ is only a few per cent, so growth by collision is extremely slow until a few droplets cross the threshold by random collisions. Once a drop exceeds $\sim 20\ \mu\mathrm{m}$, $E$ and its fall speed rise together and growth becomes runaway — the **condensation-to-collision transition** is the rate-limiting step, and it accounts for the observed twenty-minute lag between cloud formation and the first rain.
:::
:::

::: summary
- Clouds need condensation nuclei: pure water cannot nucleate at atmospheric supersaturations because the Kelvin curvature term demands supersaturations of one to several per cent for droplets of $0.1\ \mu\mathrm{m}$ and less.
- The Köhler curve is the balance of the Kelvin ($\propto 1/r$) and solute ($\propto 1/r^3$) terms; a particle activates when the ambient supersaturation exceeds its critical value, and smaller particles need larger supersaturations.
- Cloud droplet number is set by the aerosol (its size and hygroscopicity) and the updraught, not by the water supply — the microphysical basis of the aerosol indirect effect.
- Condensation makes $r^2$ grow linearly in time, so growth stalls at tens of micrometres; it cannot make rain.
- Warm rain is made by collision-coalescence, a runaway process with a $\sim 20\ \mu\mathrm{m}$ threshold, limited by liquid-water content and cloud lifetime.
- In cold clouds the Bergeron process grows ice at the expense of supercooled water because $e_s^{i} < e_s^{w}$, strongest near $-15\ ^\circ\mathrm{C}$; riming and aggregation then build precipitation.
- Fall speed separates cloud from rain: $1\ \mathrm{cm\,s^{-1}}$ at $10\ \mu\mathrm{m}$ (airborne) against $6.5\ \mathrm{m\,s^{-1}}$ at $1\ \mathrm{mm}$ (falling), and the collision speed that drives growth is essentially the large drop's own speed.
:::

## Exercises

::: exercise Equilibrium supersaturation over a small droplet {level=1 check="1.1"}
Using the Kelvin term with $a = 1.1\times10^{-3}\ \mu\mathrm{m}$, find the supersaturation (in per cent) needed to keep a **pure-water** droplet of radius $0.1\ \mu\mathrm{m}$ from evaporating. (Enter the percentage.)
::: solution
$S = \exp(a/r) = \exp(1.1\times10^{-3}/0.1) = \exp(0.011) = 1.011$, so $S - 1 = 1.1$ per cent. A pure $0.1\ \mu\mathrm{m}$ droplet needs $1.1$ per cent supersaturation to survive — far more than clouds reach — which is exactly why pure water cannot nucleate and clouds need solute and surfaces.
:::
:::

::: exercise Ice supersaturation {level=1 check="1.10"}
A mixed cloud at $-10\ ^\circ\mathrm{C}$ is saturated with respect to water. Find the ratio $e_s^{w}/e_s^{i}$ (the saturation ratio with respect to ice). (Enter the ratio to two decimals.)
::: solution
$e_s^{w}(-10) = 2.87\ \mathrm{hPa}$, $e_s^{i}(-10) = 2.60\ \mathrm{hPa}$, ratio $= 1.10$. Air saturated over water is $10$ per cent supersaturated over ice at $-10\ ^\circ\mathrm{C}$, so ice crystals grow at the droplets' expense — the driving force of the ice–crystal process.
:::
:::

::: exercise Stokes fall speed {level=1 check="1.2"}
Using Stokes' law with slip, find the terminal fall speed (in $\mathrm{cm\,s^{-1}}$) of a $10\ \mu\mathrm{m}$ droplet ($\mu = 1.8\times10^{-5}\ \mathrm{Pa\,s}$, $\lambda = 0.067\ \mu\mathrm{m}$). (Enter the value in $\mathrm{cm\,s^{-1}}$.)
::: solution
$V = 2r^{2}(\rho_w)g/(9\mu)\,C_c$ with $C_c = 1 + (\lambda/r)(1.257 + \dots) = 1 + 0.0067\times1.257 = 1.008$; the Stokes part is $2\times(10^{-5})^{2}\times1000\times9.81/(9\times1.8\times10^{-5}) = 1.21\times10^{-2}\ \mathrm{m\,s^{-1}}$, and $V = 1.21\times1.008 = 1.2\ \mathrm{cm\,s^{-1}}$. The slip correction is below one per cent here; it matters only for particles smaller than about $1\ \mu\mathrm{m}$. At this speed a modest $10\ \mathrm{cm\,s^{-1}}$ updraught keeps the droplet aloft indefinitely — cloud droplets are effectively weightless.
:::
:::

::: exercise Critical radius {level=2 check="0.46"}
An ammonium-sulphate particle has solute parameter $b = 7.7\times10^{-5}\ \mu\mathrm{m}^{3}$ and $a = 1.1\times10^{-3}\ \mu\mathrm{m}$. Find its critical radius $r_c$ (in $\mu\mathrm{m}$). (Enter $r_c$ in $\mu\mathrm{m}$ to two decimals.)
::: solution
$r_c = \sqrt{3b/a} = \sqrt{3\times7.7\times10^{-5}/(1.1\times10^{-3})} = \sqrt{0.21} = 0.46\ \mu\mathrm{m}$. The particle must swell to $0.46\ \mu\mathrm{m}$ before it sits at the top of the Köhler curve; any further condensation takes it downhill into unbounded growth — activation.
:::
:::

::: exercise Condensation time {level=2 check="165"}
With $G = 1\times10^{-10}\ \mathrm{m^{2}\,s^{-1}}$ and $0.3$ per cent supersaturation, how long (in seconds) does a droplet take to grow from $1$ to $10\ \mu\mathrm{m}$? (Enter the time in seconds.)
::: solution
$t = (r_1^{2}-r_0^{2})/[2G(S-1)] = (100 - 1)\times10^{-12}/(2\times10^{-10}\times0.003) = 99\times10^{-12}/(6\times10^{-13}) = 165\ \mathrm{s}$. The growth rate falls as $1/r$, so the last few micrometres cost most of the time, which is why condensation can make a cloud droplet in a few minutes but never a raindrop.
:::
:::

::: exercise Collision growth {level=2 check="15"}
A $30\ \mu\mathrm{m}$ drop grows by accretion in cloud of liquid-water content $L = 4\ \mathrm{g\,m^{-3}}$ with $E = 0.8$ and fall speed $V = 0.1\ \mathrm{m\,s^{-1}}$ (still air). Find the growth time to $100\ \mu\mathrm{m}$, in minutes. (Enter minutes.)
::: solution
In SI units $L = 0.004\ \mathrm{kg\,m^{-3}}$, so
$$
\frac{\mathrm{d}R}{\mathrm{d}t} = \frac{E\,L\,V}{4\rho_w} = \frac{0.8\times0.004\times0.1}{4\times1000} = 8\times10^{-8}\ \mathrm{m\,s^{-1}} = 0.08\ \mu\mathrm{m\,s^{-1}} .
$$
The time is $(100-30)\times10^{-6}/8\times10^{-8} = 875\ \mathrm{s} \approx 15\ \mathrm{min}$. This is an overestimate, because $V$ was held at its initial value: the fall speed rises with $R$, reaching about $0.7\ \mathrm{m\,s^{-1}}$ at $100\ \mu\mathrm{m}$, so the real growth speeds up as it goes.
:::
:::

::: exercise The condensation–collision bottleneck {level=3 check="35"}
Collection efficiency is $E = 0.02$ below $20\ \mu\mathrm{m}$ and $E = 0.7$ above it. In the cloud of the warm-rain example ($\mathrm{d}R/\mathrm{d}t \propto E$), by what factor is the growth from $10$ to $20\ \mu\mathrm{m}$ slower per micrometre than the growth from $20$ to $100\ \mu\mathrm{m}$? (Compare the rates at the same $R$ and give the high-$E$ rate divided by the low-$E$ rate.)
::: solution
The rate is proportional to $E$, so the ratio is $0.7/0.02 = 35$. Growth below the threshold is **35 times slower** per micrometre than above it. The bottleneck is therefore the slow crawl from $10$ to $20\ \mu\mathrm{m}$: with the time constant of the warm-rain example multiplied by $35$, collisions alone would need $35\times240\times\ln 2 \approx 5800\ \mathrm{s}$, more than an hour and a half, against six minutes for the rest of the growth to drizzle. Real clouds get through it faster because condensation still contributes at these sizes, because turbulence adds collisions, and because only a few lucky droplets need to cross the threshold. This is why the **initial** growth, governed by the low collection efficiency of small drops, controls the rain time, and why adding many small droplets (more aerosol) can **delay** rain by making every droplet smaller and slower to reach the threshold — the microphysical heart of the aerosol indirect effect on precipitation.
:::
:::

::: exercise Deriving the critical radius {level=3 check="0.33"}
Starting from $S(r) = \exp(a/r - b/r^{3})$, show that the critical radius is $r_c = \sqrt{3b/a}$ and that at the critical point the two terms satisfy a fixed ratio. What is the ratio of the solute term $b/r_c^{3}$ to the curvature term $a/r_c$? (Enter the ratio as a decimal.)
::: solution
$\mathrm{d}/\mathrm{d}r(a/r - b/r^{3}) = -a/r^{2} + 3b/r^{4} = 0 \Rightarrow a/r^{2} = 3b/r^{4} \Rightarrow r_c^{2} = 3b/a$, so $r_c = \sqrt{3b/a}$. At $r_c$, $b/r_c^{3} = b/(r_c\cdot r_c^{2}) = b/(r_c\cdot 3b/a) = a/(3 r_c)$, so the solute term is one third of the curvature term:
$$
\frac{b/r_c^{3}}{a/r_c} = \frac{1}{3} = 0.33 .
$$
At activation the curvature term is always three times the solute term, and $\ln S_c = a/r_c - b/r_c^{3} = \tfrac{2}{3}a/r_c$, the relation used to compute $S_c$. The result is exact within Köhler theory and shows why the two terms, though of opposite sign, are of the same order at the critical point — the whole of droplet activation turns on their partial cancellation.
:::
:::
