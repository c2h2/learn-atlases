The Earth absorbs $240\ \mathrm{W\,m^{-2}}$ and emits $240\ \mathrm{W\,m^{-2}}$, and the number is not the interesting part. What matters is that the incoming energy arrives mostly as visible and near-infrared light from a source some five and a half thousand degrees hotter than the surface, and leaves as infrared at an effective temperature thirty-three degrees below that of the surface — and that the atmosphere is largely transparent to the first and largely opaque to the second. Every degree of surface temperature, every cloud, every jet stream and every unit of sea-level rise is a consequence of that asymmetry, which follows from the quantum mechanics of the carbon dioxide, water and ozone molecules and from nothing else.

## Counting photons

::: definition Thermal emission and the two windows {#def-planck}
A body at temperature $T$ emits a Planck spectrum
$$
B_\nu(T) = \frac{2h\nu^{3}}{c^{2}}\,\frac{1}{e^{h\nu/kT} - 1}, \qquad
\lambda_{\max} = \frac{2898}{T}\ \mu\mathrm{m\,K}, \qquad
F = \varepsilon\sigma T^{4}, \quad \sigma = 5.67\times10^{-8}\ \mathrm{W\,m^{-2}\,K^{-4}},
$$
so the Sun ($T = 5772\ \mathrm{K}$) peaks at $0.50\ \mu\mathrm{m}$ in the visible and emits $6.3\times10^{7}\ \mathrm{W\,m^{-2}}$ per square metre of its own surface, while the Earth ($T = 288\ \mathrm{K}$) peaks at $10.1\ \mu\mathrm{m}$ in the thermal infrared and emits $390\ \mathrm{W\,m^{-2}}$. Wien's law separates the two by a factor of twenty in wavelength, and that separation is what makes a greenhouse effect possible: a gas that is transparent at $0.5\ \mu\mathrm{m}$ and absorbs near $10\ \mu\mathrm{m}$ lets sunlight reach the surface but intercepts the heat the surface emits, and by Kirchhoff's law a good absorber is an equally good emitter at the same wavelength, so it must radiate part of that energy back down.

Molecular spectroscopy supplies the asymmetry by accident. Homonuclear diatomics — nitrogen and oxygen, $99$ per cent of the dry atmosphere — have no dipole moment and are radiatively inert in the infrared. The remaining gases absorb where their vibrational modes happen to fall: water vapour across $5$–$8\ \mu\mathrm{m}$ and above $12\ \mu\mathrm{m}$ plus a pure-rotation band beyond $18\ \mu\mathrm{m}$; carbon dioxide at $4.3$ and $15\ \mu\mathrm{m}$; ozone at $9.6\ \mu\mathrm{m}$; methane at $7.7\ \mu\mathrm{m}$; nitrous oxide at $7.8$ and $17\ \mu\mathrm{m}$. Between $8.5$ and $13\ \mu\mathrm{m}$ little absorbs except ozone, and this atmospheric window carries something between a tenth and a sixth of the Earth's outgoing radiation straight from the surface to space — which is why it is the window every thermal infrared satellite, every night-vision device and every infrared astronomer uses, and why the CFCs, whose strongest bands lie in it, are such efficient greenhouse gases.

Line shapes decide everything at the precision that matters. Pressure broadening makes each line wider at high pressure, so absorption in the lower troposphere is a quasi-continuum and in the stratosphere a set of needles; the carbon dioxide $15\ \mu\mathrm{m}$ band is already saturated at line centres throughout the troposphere, so doubling its concentration adds almost no absorption there and nearly all of its effect comes from the wings — which is the physical origin of the logarithm below. In the stratosphere, by contrast, more carbon dioxide means more emission to space, and the resulting stratospheric cooling is the fingerprint of greenhouse warming.
:::

::: definition Optical depth, the greenhouse effect and radiative-convective equilibrium {#def-greenhouse}
Radiation crossing an absorbing layer obeys Beer–Lambert,
$$
F = F_0\,e^{-\tau}, \qquad \tau = \int \kappa\rho\,\mathrm{d}z = \int \frac{\mathrm{d}z}{\ell},
$$
with $\tau$ the optical depth and $\ell$ the mean free path. Eddington–Barbier's theorem says the radiation escaping at any wavelength comes from the level where the slant optical depth reaches unity, so a satellite sees the surface in the window, the mid-troposphere in the water-vapour band, the upper troposphere and lower stratosphere in the wings of the carbon dioxide band, and the middle and upper stratosphere in its fifteen-micrometre core — which is exactly how the AIRS, IASI and CrIS sounders read a three-dimensional temperature field from space twice a day.

The greenhouse effect follows in three lines. Planetary balance requires an outgoing flux of $240\ \mathrm{W\,m^{-2}}$, which by Stefan–Boltzmann is emitted at an effective temperature
$$
T_e = \left(\frac{(1-\alpha)S_0/4}{\sigma}\right)^{1/4} = \left(\frac{238.2}{5.67\times10^{-8}}\right)^{1/4} = 255\ \mathrm{K}.
$$
In a lapse rate of $6.5\ \mathrm{K\,km^{-1}}$ from a surface at $288\ \mathrm{K}$, the $255$-K level lies at $5.1\ \mathrm{km}$, near $530\ \mathrm{hPa}$. Everything below that level is warmer than the radiating temperature, and the whole thirty-three-kelvin greenhouse effect is the statement that the atmosphere is opaque enough that space sees it from five kilometres up.

The grey Eddington atmosphere makes the arithmetic explicit:
$$
T^{4}(\tau) = \tfrac{3}{4}T_e^{4}\left(\tau + \tfrac{2}{3}\right) \;\Longrightarrow\; T_s = 255\left[\tfrac{3}{4}\left(\tau + \tfrac{2}{3}\right)\right]^{1/4},
$$
giving $214\ \mathrm{K}$ at the top, $255\ \mathrm{K}$ at $\tau = 2/3$ and $288\ \mathrm{K}$ at $\tau = 1.5$. The real atmosphere is not grey, and the correction is the subject: because the window at $8$–$13\ \mu\mathrm{m}$ lets surface radiation escape without being absorbed, the effective optical depth of the real atmosphere is about $1.5$, well below what its strongest bands alone would suggest. Water vapour supplies about half the total greenhouse effect, clouds about a quarter, carbon dioxide about a fifth, and the other gases the rest. Clouds not only add longwave opacity but also reflect sunlight: their net effect is a cooling of $15$–$20\ \mathrm{W\,m^{-2}}$, and how that will change is the largest source of uncertainty in climate sensitivity.
:::

::: definition Scattering, aerosols and radiative forcing {#def-scattering}
Scattering removes radiation from a beam without absorbing it, and its wavelength dependence is the most familiar optics in nature. For particles much smaller than the wavelength, Rayleigh scattering gives
$$
\tau_{\mathrm{Ray}} \propto \lambda^{-4}, \qquad
\tau(0.40\ \mu\mathrm{m}) / \tau(0.55\ \mu\mathrm{m}) = (550/400)^{4} = 3.6,
$$
so the violet end of the spectrum scatters three and a half times more strongly than the green, which is why the sky is blue, why the Sun at sunrise is red, and why the edge of the atmosphere seen from space is a thin blue arc; the first quantitative explanation of a colour in nature was already complete in 1871. For particles comparable to the wavelength — cloud droplets, sea salt, most pollution — Mie theory gives weak wavelength dependence and strong forward peaking, parameterised by the asymmetry factor $g = \langle\cos\theta\rangle \approx 0.85$ for water drops, which is why a cloud is white. Its albedo depends on the droplet number as well as on the liquid water path.

Aerosols do three distinct things, and their sum is the largest uncertainty in the radiative forcing budget. Directly, they scatter and absorb sunlight: sulphate and sea salt scatter and cool, black carbon absorbs and warms the layer it is in while cooling the surface below — and when deposited on snow it darkens the surface and adds appreciably to the warming of the Arctic. Semi-directly, absorption in an aerosol layer stabilises the atmosphere and evaporates cloud, a warming effect. Indirectly, more aerosol means more, smaller cloud droplets at the same liquid water, which raises cloud albedo (the Twomey effect), suppresses precipitation efficiency, lengthens cloud lifetime and changes cloud amount — and the sign of the lifetime effect remains unresolved after thirty years. The AR6 best estimate of the total aerosol effective radiative forcing since 1750 is $-1.1\ \mathrm{W\,m^{-2}}$, with a range of $-1.7$ to $-0.4$ — meaning that aerosols have masked somewhere between a tenth and nearly half of the forcing by greenhouse gases, and that cleaning up air pollution, which must be done, will unmask some of it.

Radiative forcing is the change in net irradiance at the tropopause after stratospheric adjustment, holding tropospheric temperatures fixed. For carbon dioxide the logarithmic form
$$
\Delta F = 5.35\,\ln\!\left(\frac{C}{C_0}\right)\ \mathrm{W\,m^{-2}}
$$
follows from saturated line centres and unsaturated wings, and gives $3.7\ \mathrm{W\,m^{-2}}$ for a doubling. Multiplied by a climate sensitivity parameter of about $0.8\ \mathrm{K\,(W\,m^{-2})^{-1}}$ it gives an equilibrium climate sensitivity of $3.0\ \mathrm{K}$ — so the headline number of climate science is the product of a spectroscopically well-determined $3.7$ and a cloud-dependent $0.8$.
:::

::: example The effective level and the size of the greenhouse effect {#ex-effective}
Take $S_0 = 1361\ \mathrm{W\,m^{-2}}$, $\alpha = 0.30$ and a surface at $288\ \mathrm{K}$ with an environmental lapse rate of $6.5\ \mathrm{K\,km^{-1}}$. Find the effective emission temperature, the height and pressure of the level that radiates it, and the grey optical depth the atmosphere would need.
::: solution
$$
T_e = \left(\frac{1361\times0.70/4}{5.67\times10^{-8}}\right)^{1/4} = 255\ \mathrm{K}, \qquad
z = \frac{288-255}{6.5} = 5.1\ \mathrm{km},
$$
and from the grey-atmosphere relation, $T_s/T_e = 288/255 = 1.129$ requires
$$
\tau = \tfrac{4}{3}(1.129)^{4} - \tfrac{2}{3} = 1.50 .
$$
An optical depth of one and a half. That is the entire greenhouse effect: the atmosphere is not a blanket, it is a thin, partially transparent screen, and the thirty-three kelvin of surface warming comes from an opacity you could almost read a newspaper through.

The number explains the water-vapour feedback immediately. A $1\ \mathrm{K}$ warming raises saturation vapour pressure by six to seven per cent, which raises $\tau$ in the water-vapour bands, which holds back more of the outgoing radiation and raises $T_s$ further. The water-vapour feedback is worth about $1.8\ \mathrm{W\,m^{-2}\,K^{-1}}$, rather more than half the size of the Planck response of $3.3\ \mathrm{W\,m^{-2}\,K^{-1}}$ that opposes it, and it is the main reason climate sensitivity is about three degrees rather than little more than one. The feedback is considered certain because it follows from Clausius–Clapeyron, is observed in the satellite record, and is reproduced by every model.

**The** **same** **arithmetic** **explains** **Venus**. Its infrared optical depth is of order $10^{2}$ rather than $1.5$, and with an effective temperature of $232\ \mathrm{K}$ the grey formula gives a surface temperature near $680\ \mathrm{K}$ — against the observed $737$. A factor of seventy in opacity is the difference between an ocean and a pressure cooker.
:::
:::

::: example Beer–Lambert and the red Sun {#ex-beer}
The atmospheric optical depth at $0.55\ \mu\mathrm{m}$ is $0.30$ at the zenith. Find the direct beam at the surface for a solar zenith angle of $60\ \mathrm{^\circ}$, and the ratio of the beam at $0.40\ \mu\mathrm{m}$ to that at $0.70\ \mu\mathrm{m}$ if the optical depth is purely Rayleigh and $\tau(0.55) = 0.10$.
::: solution
The air mass at $60\ \mathrm{^\circ}$ is $1/\cos 60 = 2$, so
$$
F = 1361\times\cos 60 \times e^{-0.30\times2} = 1361\times0.500\times0.549 = 373\ \mathrm{W\,m^{-2}} .
$$
For pure Rayleigh scattering, $\tau \propto \lambda^{-4}$, so $\tau(0.40) = 0.10\times(550/400)^{4} = 0.36$ and $\tau(0.70) = 0.10\times(550/700)^{4} = 0.038$. At the zenith the transmittances are $e^{-0.36} = 0.70$ and $e^{-0.038} = 0.96$, a ratio of $0.73$.

The red Sun is that ratio, and the blue sky is the thirty per cent of the violet light that did not reach you directly. At sunrise the air mass is thirty-eight times the zenith value, the optical depth at $0.40\ \mu\mathrm{m}$ exceeds thirteen, and essentially all of the light below $0.5\ \mu\mathrm{m}$ is scattered out — which is why the Sun at the horizon is not merely redder but, even in perfectly clean air, some forty times dimmer in green light than at the zenith. It is also why volcanic aerosol, which adds an optical depth of $0.1$ or more globally after a large eruption, produces vivid red sunsets and a measurable cooling, about half a degree in the global mean after the 1991 eruption of Pinatubo.

The same Beer–Lambert law is the reason lidar works, the reason ocean-colour satellites see only the top few metres of turbid coastal water, the reason the Sun's disc vanishes behind a cloud of optical depth thirty, and the reason aerosol over industrial regions causes a measurable loss of surface solar power — the phenomenon called global dimming, which reduced surface irradiance by about four per cent between 1950 and 1990 and reversed as clean-air legislation took effect.
:::
:::

::: widget plot
f: 255*exp(0.25*ln(0.75*(x+0.667)))
x: 0, 3
y: 200, 340
labels: T\ (\mathrm{K})
caption: Temperature against optical depth in the grey Eddington atmosphere, $T^{4} = \tfrac{3}{4}T_e^{4}(\tau + \tfrac{2}{3})$, for $T_e = 255\ \mathrm{K}$. Three features survive every refinement. At the top of the atmosphere the temperature is $214\ \mathrm{K}$, not $255$: the skin temperature is $T_e/2^{1/4}$. At $\tau = 2/3$ the temperature equals the effective temperature — the level space sees, and the level whose height carbon dioxide raises. And the surface temperature grows as the fourth root of the optical depth, which is why the greenhouse effect is so stubborn: to double the surface temperature, $\tau + \tfrac{2}{3}$ would have to be multiplied by sixteen. Move along the curve from $\tau = 1.5$ to $3$ and the surface gains $40\ \mathrm{K}$, while the temperature at the top of the atmosphere does not change at all. (In the real, non-grey atmosphere added carbon dioxide goes further and cools the stratosphere, whereas a brighter Sun would warm it: that contrast is one of the clearest fingerprints of greenhouse warming.)
:::


::: example From forcing to warming {#ex-totemperature}
Total anthropogenic effective radiative forcing since 1750 is $2.72\ \mathrm{W\,m^{-2}}$ and the net climate feedback parameter is $\lambda = -1.0\ \mathrm{W\,m^{-2}\,K^{-1}}$. Find the **equilibrium** warming for that forcing, and the equilibrium sensitivity to a carbon dioxide **doubling** ($5.35\ln 2$). Then explain why only about $1.2\ \mathrm{K}$ **has** **so** **far** **been** **observed**.
::: solution
$$
\Delta T_{\mathrm{eq}} = \frac{\Delta F}{-\lambda} = \frac{2.72}{1.0} = \boxed{2.7\ \mathrm{K}}, \qquad
\Delta T_{2\times} = \frac{5.35\ln 2}{1.0} = \frac{3.71}{1.0} = 3.7\ \mathrm{K}.
$$
Only $1.2\ \mathrm{K}$ has appeared because the system is nowhere near equilibrium. The ocean has absorbed about $90$ per cent of the excess energy, more than half of it in the upper $700\ \mathrm{m}$ and most of the rest between $700$ and $2000\ \mathrm{m}$, and the time the surface needs to reach equilibrium is set by the heat capacity of the mixed layer and the slow mixing of heat into the deep ocean, not by the radiative imbalance itself. The **response** is roughly $45$ per cent of the equilibrium value after $170$ years, and the remaining $1.5\ \mathrm{K}$ would follow over centuries if the forcing were held at its present value. (If emissions stopped altogether, carbon dioxide would slowly fall, and little further warming is expected.) Note also that the $2.72\ \mathrm{W\,m^{-2}}$ is a **net**: greenhouse gases, ozone included, contribute about $3.8$ and anthropogenic aerosols subtract about $1.1$, so the equilibrium warming masked by brightening the planet, about $1.1\ \mathrm{K}$, is nearly as large as the warming observed so far.
:::
:::

::: example The cloud radiative effect {#ex-clouds}
The global mean top-of-atmosphere cloud radiative effect is $-44\ \mathrm{W\,m^{-2}}$ in the shortwave and $+29\ \mathrm{W\,m^{-2}}$ in the longwave. Find the **net**, and then the equilibrium warming if a perturbation reduced cloud **area** by $10$ per cent with $\lambda = -0.8\ \mathrm{W\,m^{-2}\,K^{-1}}$.
::: solution
$$
\mathrm{CRE} = -44 + 29 = -15\ \mathrm{W\,m^{-2}}, \qquad
\Delta F = 0.10 \times 15 = 1.5\ \mathrm{W\,m^{-2}}, \qquad
\Delta T = \frac{1.5}{0.8} = \boxed{1.9\ \mathrm{K}}.
$$
Clouds cool the planet by $15\ \mathrm{W\,m^{-2}}$ on net, a cooling more than five times the size of the entire anthropogenic forcing — which is why even a small change in it matters, and why the **cloud** **feedback** is the largest single source of spread in climate projections. The example is deliberately crude: a real cloud change alters droplet size, liquid water, altitude and phase as well as area, and each of those has a different radiative signature. Low clouds in the subtropics, which are bright and whose tops are almost as warm as the sea below, dominate the shortwave term and are expected to **decrease** in a warming world (a positive feedback); high clouds, which are thin and very cold, dominate the longwave term and are expected to rise in altitude (also a positive feedback). The net cloud feedback assessed by the IPCC (AR6) is about $+0.4\ \mathrm{W\,m^{-2}\,K^{-1}}$, with a range from $-0.1$ to $+0.9$: about a quarter of the water-vapour feedback and similar to the surface-albedo feedback, but far less certain than either.
:::
:::

::: warning Four numbers that are quoted as if they were measurements
**Treating $33\ \mathrm{K}$ as the observed greenhouse effect.** It is the difference between two model temperatures, $288 - 255$, where $255\ \mathrm{K}$ is the emission temperature computed for the observed albedo. It is not the temperature the surface would have without an atmosphere, because removing the atmosphere also removes water vapour and clouds and drops the albedo from $0.294$ to about $0.15$. With an albedo of $0.15$ the effective temperature would be $267\ \mathrm{K}$ and the difference $21\ \mathrm{K}$; if the oceans then froze over, the albedo would rise and the surface would end up far colder than $255\ \mathrm{K}$. Quote $33\ \mathrm{K}$ as a book-keeping number and never as a prediction.

**Treating $\tau = 1.5$ as measured.** It is inverted from the grey formula using the observed surface and effective temperatures. A genuine profile-integrated infrared optical depth, weighted properly for the bands that actually emit, is a different number with a different meaning, and the grey model's usefulness does not license calling its parameter an observation.

**Treating $5.35\ln(C/C_0)$ as exact.** It is a fit, good to a few per cent over roughly $200$–$1000\ \mathrm{ppm}$, for the forcing after the stratosphere has adjusted; the *effective* radiative forcing, in which the troposphere and clouds have also adjusted, is $3.9\ \mathrm{W\,m^{-2}}$ for a doubling (AR6), slightly different and with its own uncertainty of about $12$ per cent. Outside the fitted range, and for mixtures of gases, use a line-by-line calculation.

**Treating the radiative forcing as the warming it will produce.** The forcing is an instantaneous top-of-atmosphere imbalance; the warming is $\Delta F/|\lambda|$ after centuries. Between the two sit the ocean's heat capacity, its three-dimensional circulation, and a feedback parameter that is itself a function of the warming pattern. A forcing of $2.7\ \mathrm{W\,m^{-2}}$ and a warming of $1.2\ \mathrm{K}$ are both correct simultaneously, and confusing them is the most common error in public discussion of climate sensitivity.

**And a word on the word "window".** The $8$–$13\ \mathrm{\mu m}$ atmospheric window is not clear. It contains the $9.6\ \mathrm{\mu m}$ ozone band, weak carbon dioxide bands near $9.4$ and $10.4\ \mathrm{\mu m}$, and a water-vapour continuum that grows with the square of the vapour pressure, so the window transmits about $70$–$85$ per cent of the blackbody radiation in it over the desert and perhaps $40$ per cent in the tropical Pacific. Satellite sounders exploit the window precisely because what escapes there comes mainly from the surface and the lowest few kilometres and so reports their temperature.
:::

::: history A transparency that had to be discovered
The story of radiative transfer is the story of a substance nobody could see. In **1800 William Herschel** passed sunlight through a prism and thermometers beyond each colour, finding the highest reading beyond the red, and so demonstrated that the Sun emits more than light. **Fourier** of Auxerre wrote in **1824** that the temperature of the Earth's surface could be maintained by the interception of solar rays by an atmosphere, and — the deeper insight — that the barrier was *selective*: air is transparent to visible light and opaque to the obscure heat re-emitted from the ground. He compared it to de Saussure's hot-air box, and was careful not to claim he had measured anything. **John Tyndall** did measure. In **1859–1861**, in a long brass tube with rock-salt windows (glass itself is opaque to the thermal infrared), he passed the heat from a blackened copper cube of boiling water through one gas after another and found nitrogen and oxygen transparent while water vapour, carbon dioxide, ozone and marsh gas were not. His large absorption for water vapour was disputed for years, notably by Gustav Magnus, but the qualitative result — that traces of a minor gas can stop the Earth's own radiation — was right, and it is the whole of the carbon-dioxide problem stated in a sentence. **Svante Arrhenius** in **1896** attempted the arithmetic: absorption tables computed by hand, latitude by latitude, giving five to six degrees of warming for a doubling of carbon dioxide. At the end of the 1890s **Thomas Chrowder Chamberlin** built a theory of the ice ages on changes in carbon dioxide. **Guy Callendar** in **1938** rebuilt the calculation with better band data and, crucially, with evidence that the carbon dioxide was actually rising. **Gilbert Plass** in **1956** replaced the grey and band models with modern band measurements and found the absorption nearly saturated in the centres of the bands, so that further warming came from the wings — the reason the forcing is logarithmic. In the 1960s **Syukuro Manabe**, with **Robert Strickler** (1964) and **Richard Wetherald**, built the first reliable radiative-convective models, and **Manabe and Wetherald's 1967** paper, which combined radiation with a limit on the lapse rate, a fixed relative humidity and prescribed cloud, produced $2.3\ \mathrm{K}$ for a doubling, inside the very likely range of $2$–$5\ \mathrm{K}$ given by AR6. The instruments that settled the matter were spectrometers in orbit: the IRIS instrument on Nimbus 4, launched in **1970**, measured the outgoing spectrum band by band and showed the $15\ \mathrm{\mu m}$ carbon dioxide notch where theory put it, and a comparison with the spectra of the Japanese IMG instrument of 1997, published by **John Harries** and colleagues in **2001**, showed the greenhouse-gas bands deepening between the two dates as predicted.
:::

## Cross-references

- [[earth-system/energy-balance]] — the zero-dimensional version of everything in this lesson
- [[atmospheric-dynamics/thermodynamics]] — the dry adiabatic lapse rate and static stability
- [[atmospheric-dynamics/moist-thermodynamics]] — water vapour, the dominant greenhouse gas, and condensation
- [[atmospheric-dynamics/cloud-physics]] — the microphysics behind the cloud radiative effect
- [[atmospheric-dynamics/general-circulation]] — how the poleward energy transport required by the radiation budget is accomplished
- [[climate-system/greenhouse-effect]] — feedback parameters and climate sensitivity in detail
- [[climate-system/forcing]] — radiative forcing definitions and the inventory by species
- [[meteorology/radiation-temperature]] — the surface energy balance and diurnal temperature

::: quiz
The forcing from carbon dioxide is $5.35\ln(C/C_0)$, logarithmic rather than proportional. What is the physical reason?
- [ ] Carbon dioxide absorbs only in narrow bands that the Planck function barely reaches.
- [ ] The atmosphere is already saturated in the wings of the bands, so only the centres can add absorption.
- [x] The centres of the absorption bands are already saturated, so extra molecules add absorption only in the wings, and the width of the opaque region grows roughly as the logarithm of the absorber amount.
- [ ] The stratospheric adjustment cancels most of the instantaneous forcing.
::: solution
The strong cores of the $15\ \mathrm{\mu m}$ bands are opaque for the present load, so adding molecules does not make them more opaque; absorption grows only in the wings. Away from the band centre the absorption strength falls off roughly exponentially with wavenumber, so each doubling of the amount pushes the edge of the opaque region outwards by the same step, which is a logarithm in the total amount ([[atmospheric-dynamics/radiative-transfer#def-greenhouse]]). Where the band is opaque, adding gas also makes the emission to space come from higher, colder levels, which is what reduces it.
:::
:::

::: quiz
A planet's skin temperature — the temperature of the top of its atmosphere in the grey model — is measured at $200\ \mathrm{K}$. What is its effective radiating temperature?
- [ ] $200\ \mathrm{K}$.
- [x] $238\ \mathrm{K}$.
- [ ] $168\ \mathrm{K}$.
- [ ] $283\ \mathrm{K}$.
::: solution
The skin temperature is $T_e/2^{1/4} = T_e/1.189$, so $T_e = 200 \times 1.189 = 238\ \mathrm{K}$. The factor appears because a thin layer at the top of the atmosphere is heated only by the radiation coming up from below but emits both upward and downward, so it needs only half of $\sigma T_e^{4}$ in each direction.
:::
:::

::: summary Radiative transfer
Radiation is the only term in the atmospheric energy budget that couples the planet to space, and it is the one whose governing physics is most completely known. Every body emits $\varepsilon\sigma T^{4}$ with a peak at $\lambda_{\max} = 2898/T\ \mathrm{\mu m}$: the Sun at $5772\ \mathrm{K}$ puts some $95$ per cent of its energy between $0.3$ and $3\ \mathrm{\mu m}$, the Earth at $255$–$288\ \mathrm{K}$ puts some $95$ per cent of its own between $4$ and $50\ \mathrm{\mu m}$, and the atmosphere is largely transparent to the first and largely opaque to the second. Transmission is Beer–Lambert, $F = F_0 e^{-\tau}$, with the optical depth a sum of molecular line absorptions; the lines are Doppler-broadened aloft and pressure-broadened at the surface, and their wings — not their saturated centres — are where the carbon dioxide forcing comes from. Scattering removes beam but not energy, is strongly $\lambda^{-4}$-selective for molecules smaller than the wavelength, and gives the blue sky, the red Sun and the white cloud. In the longwave, absorption and emission are tied by Kirchhoff and LTE, so the atmosphere radiates at every level at local temperature, and the flux divergence that heats or cools a layer is the difference between the net flux entering it and the net flux leaving it. The grey Eddington atmosphere, $T^{4} = \tfrac{3}{4}T_e^{4}(\tau+\tfrac{2}{3})$, reproduces the $214\ \mathrm{K}$ skin temperature, places the emission level at $\tau = 2/3$, and gives $T_s/T_e = (\tfrac{1}{2}+\tfrac{3}{4}\tau)^{1/4}$ — $1.13$ for $\tau = 1.5$, or $33\ \mathrm{K}$ of greenhouse effect. Add a convective adjustment and realistic absorption bands, and the model reproduces the observed global mean temperature profile closely, which is the reason radiative-convective models are trusted. Forcing is a top-of-atmosphere stratosphere-adjusted imbalance, $\Delta F = 5.35\ln(C/C_0)$ for carbon dioxide, and the equilibrium warming is $\Delta F/|\lambda|$; the $2.7\ \mathrm{W\,m^{-2}}$ of anthropogenic forcing has so far produced only $1.2\ \mathrm{K}$ because the ocean is still taking up heat, and with $\lambda = -1.0\ \mathrm{W\,m^{-2}\,K^{-1}}$ some $1.5\ \mathrm{K}$ more would follow if the forcing were held constant.
:::

::: exercise Planck peaks {level=1 check="11.4"}
Using Wien's displacement law, find the wavelength of maximum emission for the Earth as a blackbody at its effective temperature of $255\ \mathrm{K}$, and for the photosphere at $5772\ \mathrm{K}$. Give the Earth's value in micrometres.
::: solution
$\lambda_{\max} = 2898/255 = 11.4\ \mu\mathrm{m}$ for the Earth, and $2898/5772 = 0.50\ \mu\mathrm{m}$ for the Sun. The two peaks are a factor of $23$ apart in wavelength, and the atmosphere largely passes the second and blocks the first.
:::
:::

::: exercise Emissive power of the surface {level=1 check="390"}
Compute the blackbody emissive power, in $\mathrm{W\,m^{-2}}$, of a surface at $288\ \mathrm{K}$. The observed global mean *downward* longwave flux from the atmosphere at the surface is about $340\ \mathrm{W\,m^{-2}}$; what does the difference say about the atmosphere as an emitter?
::: solution
$E = \sigma T^{4} = 5.6704\times10^{-8} \times 288^{4} = 390\ \mathrm{W\,m^{-2}}$. The surface itself is very close to black in the thermal infrared ($\varepsilon > 0.95$ for water, vegetation and soil). The atmosphere returns $340/390 = 87$ per cent of what the surface emits, so the surface loses only about $50\ \mathrm{W\,m^{-2}}$ net in the longwave. The missing part has two causes: the $8$–$13\ \mu\mathrm{m}$ window, through which the surface sees cold space rather than warm air, and the fact that the air that does the emitting is a little cooler than the surface.
:::
:::

::: exercise Transmittance {level=2 check="0.135"}
A beam of direct sunlight crosses a path with an optical depth of $2.0$ (dense haze, smoke or a thin cloud). What fraction of the beam survives, and by how much has the diffuse-to-direct ratio changed if the diffuse fraction is all of the remainder?
::: solution
$F/F_0 = \exp(-2.0) = 0.135$, so $13.5$ per cent of the beam survives and $86.5$ per cent is scattered or absorbed. The diffuse-to-direct ratio becomes $0.865/0.135 = 6.4$, against roughly $0.1$ for a clean molecular atmosphere at the zenith. This is why a hazy sky photographs flat: the illumination is almost entirely diffuse, shadows vanish, and the contrast that carries topographic detail is removed.
:::
:::

::: exercise Skin temperature {level=2 check="214"}
From the Eddington grey atmosphere, compute the temperature at the top of the atmosphere ($\tau = 0$) for $T_e = 255\ \mathrm{K}$. Why is it lower than $255\ \mathrm{K}$, the temperature at which an airless surface would radiate the same flux?
::: solution
$T(0)^{4} = \tfrac{3}{4}T_e^{4}(0 + \tfrac{2}{3}) = T_e^{4}/2$, so $T(0) = 255/2^{1/4} = 255/1.189 = 214\ \mathrm{K}$. The factor of two arises because a thin layer at the top absorbs radiation only from below but emits both upward to space and downward, so in balance each of its two faces emits only half of what it absorbs. An airless surface has a single exposed face and must radiate the whole absorbed flux from it, so it sits at $T_e$ rather than $T_e/2^{1/4}$.
:::
:::

::: exercise Carbon dioxide forcing {level=2 check="3.7"}
Using $\Delta F = 5.35\ln(C/C_0)$, find the radiative forcing of a doubling of carbon dioxide, and the forcing from the pre-industrial $280\ \mathrm{ppm}$ to today's $420\ \mathrm{ppm}$.
::: solution
Doubling: $\Delta F = 5.35\ln 2 = 3.71\ \mathrm{W\,m^{-2}}$. Present day: $\Delta F = 5.35\ln(420/280) = 5.35 \times 0.405 = 2.17\ \mathrm{W\,m^{-2}}$. Note that we have already spent $58$ per cent of the doubling forcing, and that the logarithm means the *next* doubling adds exactly the same $3.71$ as this one: the forcing per extra tonne falls as the concentration rises, but the forcing per doubling does not.
:::
:::

::: exercise Optical depth of the real atmosphere {level=3 check="1.5"}
Invert the grey relation $T_s = T_e\left(\tfrac{1}{2} + \tfrac{3}{4}\tau\right)^{1/4}$ to find the infrared optical depth implied by $T_s = 288\ \mathrm{K}$ and $T_e = 255\ \mathrm{K}$. Then find the additional optical depth required for $1\ \mathrm{K}$ of warming with no other change.
::: solution
$\tfrac{1}{2} + \tfrac{3}{4}\tau = (288/255)^{4} = 1.627$, so $\tau = 1.127\times\tfrac{4}{3} = 1.50$. For $289\ \mathrm{K}$: $(289/255)^{4} = 1.650$, $\tau = 1.533$, so $\Delta\tau = 0.03$ — a $2$ per cent increase in the atmosphere's total infrared opacity. That is all a degree of warming costs in the grey model, which is the quantitative statement of why a gas at $420$ parts per million can move a planet.
:::
:::

::: exercise Height of the emission level {level=3 check="5.8"}
Take the infrared optical depth to decay with height as $\tau(z) = 1.5\,e^{-z/7.2\ \mathrm{km}}$. At what height does the temperature of the grey atmosphere equal the effective temperature, i.e. where is the $\tau = 2/3$ surface? Compare with the mean tropopause height.
::: solution
$2/3 = 1.5\,e^{-z/7.2}$ gives $e^{-z/7.2} = 0.444$, $z = 7.2\ln(1.5/0.667) = 7.2 \times 0.811 = 5.8\ \mathrm{km}$. This is close to the $5.1\ \mathrm{km}$ found from the lapse rate, and well below the tropopause, which lies near $17\ \mathrm{km}$ in the tropics and $9\ \mathrm{km}$ at the poles: the level from which most of the radiation escapes is in the middle of the troposphere, and convection keeps carrying heat up past it until the air above is so thin that radiation alone can hold the balance. Adding carbon dioxide raises $\tau$ everywhere, lifts the $2/3$ surface, and the surface below must warm to restore the flux.
:::
:::

::: exercise The Moon as a control {level=3 check="381"}
The Moon has Bond albedo $0.12$, no atmosphere and a rotation period of $27$ days. Compute its subsolar equilibrium temperature and its globally averaged equilibrium temperature. The observed lunar surface ranges from $400\ \mathrm{K}$ at noon to $100\ \mathrm{K}$ at night; explain why the mean of those extremes is not the global mean you computed.
::: solution
Subsolar: the surface receives $S_0(1-A) = 1361 \times 0.88 = 1198\ \mathrm{W\,m^{-2}}$ and radiates it from the same area, so $T = (1198/\sigma)^{1/4} = 381\ \mathrm{K}$. Globally averaged, the emitting area is four times the intercept, so $T = (1198/4\sigma)^{1/4} = 270\ \mathrm{K}$. The arithmetic mean of $400$ and $100$ is $250\ \mathrm{K}$, below $270\ \mathrm{K}$. The global value is the temperature of a *uniform* body that radiates the same total: because the flux goes as $T^{4}$, the hot day side does nearly all the radiating and the cold night side contributes almost nothing. Any body with an uneven temperature therefore has a mean temperature below its effective temperature, and the larger the contrast, the larger the gap. The Moon, with no atmosphere or ocean to carry heat to its night side, is an extreme case.
:::
:::
