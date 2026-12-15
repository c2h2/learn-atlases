The greenhouse effect is the most discussed and least understood idea in environmental science. Almost everyone can state that certain gases let sunlight in and hold heat in; almost no one can say where in the atmosphere the planet actually loses its heat to space, why that location is what carbon dioxide controls, or why the popular objections — the bands are saturated, back radiation violates the second law, water vapour is a far stronger greenhouse gas so carbon dioxide must be irrelevant — are all false. This chapter builds the mechanism from the simplest model that has one, upward.

The essential point in one sentence: the Earth does not radiate to space from the ground. It radiates from an altitude, that altitude is cold, and adding greenhouse gases moves the altitude upward into colder air, so the planet must warm below in order to restore the flux.

## Grey radiation and the layer model

::: definition Optical depth and a grey atmosphere {#def-optical-depth}
The **optical depth** $\tau$ of a layer is the integrated absorption along a path, $\mathrm{d}\tau = \rho \kappa\,\mathrm{d}z$, so that a beam crossing it is attenuated by $e^{-\tau}$. An atmosphere whose absorption coefficient is independent of wavelength is **grey**. No real atmosphere is grey — the Sun's light and the Earth's are separated by a factor of about twenty in wavelength, and the atmosphere is nearly transparent to one and nearly opaque to the other — but the grey idealisation captures the essence of the greenhouse mechanism, which is why it has been used since Schwarzschild in 1906.
:::

::: proposition The $N$-layer model {#prop-layers}
Take an atmosphere of $N$ layers that are transparent to solar radiation and completely opaque to infrared, in radiative equilibrium. Each layer emits $\sigma T^4$ both up and down, and the surface emits $\sigma T_s^4$. Then the top layer radiates $240\ \mathrm{W\,m^{-2}}$ to space, and the temperatures satisfy
$$
\sigma T_s^4 = (N+1)\,\sigma T_e^4, \qquad T_s = (N+1)^{1/4}\,T_e ,
$$
where $T_e = 255\ \mathrm{K}$ is the emission temperature.
:::

::: proof
Work from the top down. The top layer emits $240$ upward, so $\sigma T^4 = 240$ there. It also emits $240$ downward, so it must absorb $480$ from the layer below, which therefore has $\sigma T^4 = 2\times240$. Continuing downward, across every level the upward flux exceeds the downward flux by $240$, because $240$ of sunlight has passed down through that level and must come back up. So the $k$-th layer from the top satisfies $\sigma T^4 = k\times240$. The surface receives $240$ of sunlight and $N\times240$ from the lowest layer, hence $\sigma T_s^4 = (N+1)\times240 = (N+1)\sigma T_e^4$. The result is the whole mechanism in one line: opacity forces the surface to be warmer than the emission temperature, by the fourth root of the number of opaque layers plus one.
:::

::: example One opaque layer is already too much {#ex-layers}
Compute the surface temperature for $N = 1$, $2$, $5$ and $20$ layers with $T_e = 255\ \mathrm{K}$, and comment on the sensitivity to $N$.
::: solution
$T_s = 255(N+1)^{1/4}$ gives $303\ \mathrm{K}$ for $N = 1$, $336\ \mathrm{K}$ for $N=2$, $399\ \mathrm{K}$ for $N=5$ and $546\ \mathrm{K}$ for $N=20$.

The one-layer model gives $303\ \mathrm{K}$, fifteen kelvin too warm, and is the reason the textbook diagram of a single atmospheric layer absorbing and re-emitting must not be taken for a description of the real air. Push it further and it fails outright — twenty opaque layers give $546\ \mathrm{K}$, hotter than a kitchen oven. The real atmosphere loses part of the surface's radiation through the window, and convection carries heat up and cools the surface. The lesson is the *scaling*, not the calibration. A real atmosphere is opaque in some bands and transparent in others, so doubling an absorber does not add whole opaque layers; it widens the opaque part of the spectrum by a fixed step, and that is what makes the forcing logarithmic in carbon dioxide.
:::
:::

::: widget plot
f: 255*(1+x)^0.25
x: 0, 5
y: 250, 405
caption: The $N$-layer grey-model surface temperature $T_s = 255(N+1)^{1/4}\ \mathrm{K}$. The curve is steep at small $N$ and flattens quickly: going from a transparent atmosphere to one opaque layer buys $48\ \mathrm{K}$, while going from five opaque layers to six buys $16\ \mathrm{K}$. Each further layer adds less, but it always adds something: in this model the greenhouse effect never saturates, because what counts is not whether the surface radiation is absorbed but how many times it is absorbed and re-emitted on its way up. The logarithmic dependence on the concentration of carbon dioxide does not follow from this curve; it comes from the shape of the absorption band ([[climate-system/forcing]]).
:::

## The grey atmosphere and where the heat escapes

::: definition The grey temperature profile and the skin {#def-grey-profile}
For a grey atmosphere in radiative equilibrium with infrared optical depth $\tau$ measured downward from space, the Eddington approximation gives
$$
T^4(\tau) = \tfrac{3}{4}\,T_e^4\left(\tfrac{2}{3} + \tau\right).
$$
At the top, where $\tau = 0$, the temperature is the **skin temperature** $T_e/2^{1/4} = 214\ \mathrm{K}$; the level from which the planet radiates, $\tau = 2/3$, is at $T_e = 255\ \mathrm{K}$; and the air near the ground reaches $288\ \mathrm{K}$ if the total infrared optical depth is $\tau_s \approx 1.5$.
:::

::: example The emission height and why carbon dioxide's is high {#ex-emission-height}
Take a scale height of $7.2\ \mathrm{km}$ and an infrared optical depth of $1.5$ at the surface, decreasing exponentially with height. Find the height of the $\tau = 2/3$ level. Then treat carbon dioxide as if it were grey and find how much the $\tau = 2/3$ level would rise for a doubling, and what that would do to the outgoing flux.
::: solution
$\tau(z) = 1.5\,e^{-z/H} = 2/3$ gives $z = 7.2\ln(1.5/0.667) = 5.8\ \mathrm{km}$.

If the absorber were grey, doubling it would move the $\tau = 2/3$ level to the place where the optical depth was $0.33$ before, at $z = 7.2\ln(1.5/0.333) = 10.8\ \mathrm{km}$ — a rise of $7.2\ln2 = 5.0\ \mathrm{km}$, a cooling of the emitting level by $6.5\times5.0 = 32\ \mathrm{K}$, and a flux reduction of $3.8\times32 = 120\ \mathrm{W\,m^{-2}}$. The real forcing is $3.7\ \mathrm{W\,m^{-2}}$, a factor of thirty smaller.

The discrepancy is the answer to the saturation argument in its honest form. Carbon dioxide is *not* grey: its $15\ \mu\mathrm{m}$ band is opaque at the centre and transparent in the wings, and the wings, not the centre, do the marginal work. Doubling the gas raises the emitting level strongly only in the wings, a small part of the spectrum. Averaged over the whole spectrum the rise is about $150\ \mathrm{m}$ rather than five kilometres, which cools the effective emitter by about $1\ \mathrm{K}$ and reduces the flux by $3.7\ \mathrm{W\,m^{-2}}$. The band is saturated at its centre, but most of the planet's radiation does not leave through the centre of the band.
:::
:::

::: widget plot
f: 255*(0.75*(0.667+x))^0.25
x: 0, 4
y: 190, 360
caption: The grey-atmosphere temperature profile $T(\tau) = 255[\tfrac34(\tfrac23+\tau)]^{1/4}$ against downward infrared optical depth. At $\tau = 0$ the skin is $214\ \mathrm{K}$, some $40\ \mathrm{K}$ colder than the emission temperature, because the top of an atmosphere radiates to space in both directions and receives nothing from above. At $\tau = 1.5$ the curve reaches $288\ \mathrm{K}$. The skin is not a pure abstraction: the air just above the tropopause, at $200$–$220\ \mathrm{K}$, is indeed close to this temperature. Above it the real stratosphere is warmer, because ozone absorbs sunlight there, which the grey model leaves out.
:::

## Back radiation, and the objections

The surface emits $398\ \mathrm{W\,m^{-2}}$ upward and absorbs $342\ \mathrm{W\,m^{-2}}$ downward from the atmosphere. The net is a loss of $56\ \mathrm{W\,m^{-2}}$ ([[climate-system/energy-budget]]). Two objections are commonly made here: that this back radiation cannot exist, and that water vapour leaves nothing for carbon dioxide to do. Both are worth being able to answer.

::: warning "Back radiation cannot warm the surface — heat does not flow from cold to hot"
The second law forbids a net heat flow from cold to hot, and there is none: the net infrared flux is upward, from the warm surface to the cold atmosphere. What the downward flux changes is not the direction of the net flow but its *size*. A surface losing heat to a cold environment through an insulating blanket of gas loses it more slowly, and reaches a higher equilibrium temperature while losing the same total at the top of the atmosphere. The same argument applied to a bed — that a blanket cannot keep you warm because your body is warmer than the blanket — is exactly as wrong, and for the same reason.
:::

::: definition Condensing and non-condensing greenhouse gases {#def-condensing}
Water vapour is the strongest absorber in the terrestrial infrared and is present in amounts set by the temperature of the air: it **condenses**, so it cannot be held at a fixed amount. Carbon dioxide, methane, nitrous oxide and the halocarbons do not condense at any temperature the atmosphere reaches, so their amounts are set by sources and sinks rather than by temperature. They are the **non-condensing** or *thermostat* greenhouse gases: they supply about a quarter of the present greenhouse effect themselves and make the other three quarters, due to water vapour and clouds, possible.
:::

::: proposition The thermostat and the amplifier {#prop-thermostat}
At fixed relative humidity, water vapour holds back about $1.8\ \mathrm{W\,m^{-2}}$ more radiation for each kelvin of surface warming. The moister air also warms more aloft than at the ground, which lets about $0.5\ \mathrm{W\,m^{-2}\,K^{-1}}$ escape again (the lapse-rate feedback). Together they add $f = +1.3\ \mathrm{W\,m^{-2}\,K^{-1}}$, against a Planck response of $3.2\ \mathrm{W\,m^{-2}\,K^{-1}}$. The amplification factor is therefore
$$
\frac{\lambda_0}{\lambda_0 - f} = \frac{3.2}{3.2 - 1.3} = 1.7,
$$
so water vapour raises by about $70\%$ the warming that carbon dioxide alone would produce, and with the albedo and cloud feedbacks included the total amplification is about $2.8$.
:::
::: proof
Write the balance $\lambda_0\Delta T = \Delta F + f\Delta T$ with $\lambda_0 = 3.2$ and $f = 1.3$, so $\Delta T = \Delta F/1.9$ and the amplification is $3.2/1.9 = 1.7$. The roles of the gases were shown in a model experiment by Lacis and others (2010): remove the non-condensing greenhouse gases from a modern atmosphere and let the model run. The planet cools, water vapour condenses out until only a tenth of it is left, the ice grows, and after $50$ years the global mean temperature has fallen by about $35\ \mathrm{K}$ to $-21\ ^\circ\mathrm{C}$. The opposite experiment, removing the water vapour alone, needs no model: while the non-condensing gases remain, the planet stays warm enough to evaporate water, and the vapour returns within weeks. Water vapour is the amplifier; carbon dioxide is the thermostat.
:::

::: example What the outgoing spectrum actually looks like {#ex-spectrum}
Satellite measurements of the outgoing longwave spectrum (IRIS on Nimbus 4 in 1970, AIRS since 2002) typically give brightness temperatures of about $280\ \mathrm{K}$ in the $10\ \mu\mathrm{m}$ window, $220\ \mathrm{K}$ at the centre of the $15\ \mu\mathrm{m}$ carbon dioxide band, $250\ \mathrm{K}$ in its wings, and $230\ \mathrm{K}$ in the $6.3\ \mu\mathrm{m}$ water-vapour band. Convert these to heights and explain the shape.
::: solution
With a $6.5\ \mathrm{K\,km^{-1}}$ lapse rate from a $288\ \mathrm{K}$ surface, brightness temperatures of $280$, $250$, $230$ and $220\ \mathrm{K}$ correspond to roughly $1$, $6$, $9$ and $10\ \mathrm{km}$.

The spectrum is a vertical sounding of the atmosphere: the planet appears warm where the atmosphere is transparent (the window, so we see the surface), cold where it is opaque (band centres, so we see the upper troposphere, and at $15\ \mu\mathrm{m}$ the lower stratosphere, where the lapse-rate conversion no longer holds), and in between where the opacity is partial. Carbon dioxide's contribution to the greenhouse effect is visible as a broad trough centred at $15\ \mu\mathrm{m}$, and the *difference* between spectra taken thirty years apart shows that the flanks of this trough and the methane band at $7.7\ \mu\mathrm{m}$ have deepened, by one to a few kelvin of brightness temperature, while the window has hardly changed (Harries and others, 2001). That is the direct radiative signature of the gases we have added, measured from space.
:::
:::

::: example The fingerprint: warming that grows with height {#ex-utc}
In climate models the tropical middle and upper troposphere warms about $1.5$–$2$ times as much as the surface, and observations show amplification as well, though on average somewhat less. Why does the theory require warming aloft to exceed warming at the surface?
::: solution
Because convection keeps the temperature profile of the tropics close to a moist adiabat, and the moist adiabat through a warmer surface is not simply the old one shifted by a constant. Air that starts warmer, at the same relative humidity, carries more water vapour. As it rises, more vapour condenses and releases more latent heat, so the rising air cools more slowly with height. The warming therefore grows with height up to the level where most of the vapour has condensed, at about $200$–$300\ \mathrm{hPa}$. This holds for any warming of the surface, whatever its cause.

For this reason it does not by itself identify greenhouse gases; that task falls to the simultaneous cooling of the stratosphere ([[climate-change/attribution]]). The amplification was also the subject of a genuine and instructive controversy: in the 1990s and early 2000s the weather-balloon and satellite records appeared to show *less* warming aloft than at the surface, contradicting the models. Much of the discrepancy was traced to errors in the observations: the decay and drift of the satellites' orbits, which changed the time of day at which the microwave sounders measured (Mears and Wentz, 2005), and the heating of radiosonde sensors by the Sun. The corrected records show amplification, but the models still warm somewhat more in the tropical troposphere than the observations do.
:::
:::

::: warning "Water vapour is a more abundant greenhouse gas, so carbon dioxide cannot matter"
Both halves are true and the conclusion does not follow. Water vapour responds to temperature on a timescale of ten days, so its amount is a *consequence* of climate, not a control of it: you cannot emit a tonne of water vapour and have it stay in the atmosphere, and you cannot cool the atmosphere without also condensing the vapour out of it. Carbon dioxide stays for centuries and sets the temperature at which water vapour condenses. The quantitative statement is that water vapour and clouds contribute about three quarters of the total greenhouse effect, and carbon dioxide, methane, nitrous oxide, ozone and the halocarbons supply the one quarter that determines the whole. Removing the non-condensing gases takes the planet close to a snowball; removing the water vapour while keeping them does not, because it comes back ([[#prop-thermostat]]).
:::

::: quiz
Why does the greenhouse effect of carbon dioxide not vanish once its absorption bands are saturated?
- [ ] Because the bands are not really saturated at any concentration.
- [x] Because the radiation escapes from the band wings and from high, cold levels, and adding gas moves those levels upward rather than adding absorption at the surface.
- [ ] Because carbon dioxide also absorbs sunlight.
- [ ] Because water vapour carries the absorption for it.
::: solution
Band centres are opaque near the ground, so extra absorption there is indeed wasted. But the planet's heat leaves through the wings and through the upper atmosphere, where the band is thin. Adding gas raises the level from which the radiation escapes into colder air, which reduces the outgoing flux at fixed surface temperature — and that reduction, $3.7\ \mathrm{W\,m^{-2}}$ for a doubling, is the forcing. The observational proof is the deepening of the flanks of the $15\ \mu\mathrm{m}$ trough in satellite spectra.
:::
:::

::: history
Schwarzschild solved the grey radiative-equilibrium problem in 1906, for the atmosphere of the Sun; Emden applied it to the Earth in 1913. Milankovitch computed the temperatures of the Earth and the planets in 1920 in the book that began his ice-age theory. Elsasser in 1942 produced a chart from which the infrared transfer through the Earth's atmosphere could be computed, band by band, by hand. Plass in 1956 established that the carbon dioxide forcing is taken up aloft, which is the point the saturation argument misses. Möller in 1963 drew attention to the strong amplification by water vapour, but by considering only the balance at the surface he obtained absurdly large sensitivities; Manabe and Wetherald in 1967 considered the whole column with convective adjustment and fixed relative humidity and obtained $2.3\ ^\circ\mathrm{C}$ for a doubling. In 1970 the IRIS instrument on Nimbus 4 recorded the outgoing spectrum, whose shape agreed closely with the computed one. Comparing it with the spectra of the IMG instrument of 1997, Harries and others (2001) gave the first direct measurement of the enhanced greenhouse effect. Lacis and others (2010) removed the non-condensing gases in a climate model and showed that the resulting planet is almost entirely frozen, which answers the claim that water vapour controls the climate. The upper limit on the infrared that a water-saturated atmosphere can emit is called the Simpson–Nakajima or Komabayashi–Ingersoll limit: Simpson met it in 1927, Komabayashi (1967) and Ingersoll (1969) derived it, and Nakajima and others (1992) explained it. It lies at about $280$–$300\ \mathrm{W\,m^{-2}}$, and it is the reason a runaway greenhouse is a definite physical boundary rather than a matter of opinion.
:::

## Where this leads

The forcing formalism that this chapter's numbers feed into is [[climate-system/forcing]]; the feedback algebra is [[climate-system/feedbacks-sensitivity]]; the observed changes in the outgoing spectrum and in the surface radiation are in [[climate-change/observed-change]]. The band-by-band transfer is developed in [[atmospheric-dynamics/radiative-transfer]], the moist thermodynamics behind the fixed-relative-humidity assumption in [[atmospheric-dynamics/moist-thermodynamics]], and the clouds in [[atmospheric-dynamics/cloud-physics]].

::: summary
- The planet loses heat from an altitude, not from the ground; the $N$-layer grey model gives $T_s = (N+1)^{1/4}T_e$ and the grey profile gives a $214\ \mathrm{K}$ skin and a $\tau = 2/3$ emission level.
- Carbon dioxide's bands are saturated at their centres, but the escaping radiation comes from the wings and from high cold levels, so adding gas raises the emitting level and reduces the flux by $3.7\ \mathrm{W\,m^{-2}}$ per doubling.
- Downward infrared does not violate the second law: the net flux is upward, and the greenhouse slows the loss rather than reversing it.
- Water vapour and clouds supply about three quarters of the greenhouse effect but are the amplifier; the non-condensing gases are the thermostat. Remove them and the planet freezes.
- The outgoing spectrum is a vertical sounding, and the difference between spectra thirty years apart is the direct measurement of the enhanced greenhouse.
- In the tropics, convection along a moist adiabat makes the warming grow with height; an apparent contradiction with observations was largely, though not completely, traced to errors in the measurements.
:::

## Exercises

::: exercise Two layers {level=1 check="336"}
Find the surface temperature of the two-layer grey model with $T_e = 255\ \mathrm{K}$.
::: solution
$T_s = 255\times3^{1/4} = 336\ \mathrm{K}$. The two-layer model is $32\ \mathrm{K}$ warmer than the one-layer model ($303\ \mathrm{K}$), which is $48\ \mathrm{K}$ warmer than no atmosphere at all. Each additional layer adds less: the third gives $361\ \mathrm{K}$, the tenth $464\ \mathrm{K}$ — and the absurdity of those numbers is the point of [[#ex-layers]].
:::
:::

::: exercise Skin temperature {level=1 check="214"}
Find the skin temperature for $T_e = 255\ \mathrm{K}$.
::: solution
$T_\text{skin} = T_e/2^{1/4} = 255/1.189 = 214\ \mathrm{K}$. A satellite looking straight down in the $15\ \mu\mathrm{m}$ band sees a similar temperature, about $220\ \mathrm{K}$, because the radiation there comes from the lower stratosphere.
:::
:::

::: exercise Optical depth of the surface {level=2 check="1.5"}
The grey profile gives $T_s^4 = \tfrac34 T_e^4(\tfrac23 + \tau_s)$. Find the total infrared optical depth $\tau_s$ required for $T_s = 288\ \mathrm{K}$ and $T_e = 255\ \mathrm{K}$.
::: solution
$(288/255)^4 = 1.627 = 0.75(0.667 + \tau_s)$, so $\tau_s = 1.627/0.75 - 0.667 = 1.50$. This is an effective value. In the strong bands the real optical depth is far larger and in the window far smaller; and without convection, which carries heat away from the ground, the surface would be hotter than it is for the same absorbers.
:::
:::

::: exercise Emission height of a grey absorber {level=2 check="5.0"}
With $H = 7.2\ \mathrm{km}$, find how far the $\tau = 2/3$ level rises when a grey absorber's amount doubles.
::: solution
$\Delta z = H\ln 2 = 4.99\ \mathrm{km}$. The real rise for a carbon-dioxide doubling, averaged over the spectrum, is only about $150\ \mathrm{m}$, because only the band wings contribute at the relevant altitudes.
:::
:::

::: exercise Forcing from an emitting level {level=2 check="4.0"}
If the planet's effective emitting level rises by $160\ \mathrm{m}$ for a carbon-dioxide doubling in a $6.5\ \mathrm{K\,km^{-1}}$ environment, find the forcing.
::: solution
The level cools by $6.5\times0.16 = 1.04\ \mathrm{K}$, and the flux falls by $3.8\times1.04 = 4.0\ \mathrm{W\,m^{-2}}$, close to the line-by-line value of $3.7$. The estimate shows that the forcing is essentially the lapse rate times the rise of the emitting level, multiplied by the blackbody response $3.8\ \mathrm{W\,m^{-2}\,K^{-1}}$.
:::
:::

::: exercise Brightness temperatures {level=2 check="8.9"}
A brightness temperature of $230\ \mathrm{K}$ is measured in a water-vapour band. With a surface at $288\ \mathrm{K}$ and a $6.5\ \mathrm{K\,km^{-1}}$ lapse rate, at what height is the radiation coming from?
::: solution
$z = (288 - 230)/6.5 = 8.9\ \mathrm{km}$. Brightness temperatures are heights in disguise, which is why a spectrometer on a satellite is a thermometer for the whole troposphere.
:::
:::

::: exercise The runaway limit {level=3}
The Simpson–Nakajima limit for the maximum infrared flux a saturated atmosphere can emit is about $300\ \mathrm{W\,m^{-2}}$. If a planet's absorbed sunlight exceeded this, what would happen, and what absorbed flux does Earth have?
::: solution
The surface could not radiate the excess away, so it would heat until the ocean evaporated: a runaway greenhouse. Earth's absorbed flux is $240\ \mathrm{W\,m^{-2}}$, about $80\%$ of the limit, and the surface emits $398\ \mathrm{W\,m^{-2}}$ against an outgoing $240$ — the difference is what the greenhouse effect holds back. The margin is the reason the faint-young-Sun and runaway-greenhouse literatures matter for habitability, and it is not a margin that carbon dioxide alone can cross on Earth.
:::
:::

::: exercise Amplification with height {level=3}
A tropical sounding has a surface at $300\ \mathrm{K}$ and follows a moist adiabat for which the warming at $500\ \mathrm{hPa}$ is $1.6$ times the surface warming. If the surface warms $1.2\ \mathrm{K}$, find the warming at $500\ \mathrm{hPa}$ and the change in the thickness of the $200$–$500\ \mathrm{hPa}$ layer, whose mean temperature is $245\ \mathrm{K}$ and which is assumed to warm by $2.2\ \mathrm{K}$ on average.
::: solution
$1.6\times1.2 = 1.9\ \mathrm{K}$ at $500\ \mathrm{hPa}$. The thickness of a layer is proportional to its mean temperature, $h = (R_d\bar T/g)\ln(p_1/p_2) = (287\times245/9.81)\ln2.5 = 6{,}570\ \mathrm{m}$. A warming by $2.2\ \mathrm{K}$ is $0.9\%$ of $245\ \mathrm{K}$, so the layer thickens by $0.9\%$, about $60\ \mathrm{m}$. The layers below expand too, and the $200\ \mathrm{hPa}$ surface rises by the sum. This slow rise of the pressure surfaces and of the tropopause is measurable in radiosonde and reanalysis records, and it is an independent check on the warming of the troposphere.
:::
:::

::: exercise The two-way infrared exchange {level=3}
The surface emits $398\ \mathrm{W\,m^{-2}}$ and absorbs $342\ \mathrm{W\,m^{-2}}$ of downwelling infrared. If the downwelling flux increased by $3.7\ \mathrm{W\,m^{-2}}$ with no immediate change in surface temperature, find the instantaneous net infrared change and the warming required to restore the original net.
::: solution
The net upward loss falls from $56$ to $52.3\ \mathrm{W\,m^{-2}}$, an imbalance of $3.7$. Restoring it requires the surface to emit $3.7\ \mathrm{W\,m^{-2}}$ more, which for $\mathrm{d}(\sigma T^4)/\mathrm{d}T = 5.4\ \mathrm{W\,m^{-2}\,K^{-1}}$ at $288\ \mathrm{K}$ means $0.69\ \mathrm{K}$. But this is not the end of the story: the atmosphere warms as well and sends still more infrared down, and balance is reached only when the top of the atmosphere sheds the extra energy. The actual no-feedback response to a forcing of $3.7\ \mathrm{W\,m^{-2}}$ is therefore about $1.2\ \mathrm{K}$. The exercise shows that looking at the surface alone gives the wrong answer, here one that is too small by almost a factor of two.
:::
:::
