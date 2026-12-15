No thermometer has ever measured climate. Every instrument measures the weather at one place and one hour, and climate appears only when many such measurements are put together, with the noise averaged out and the gaps treated honestly. That is why this chapter is about statistics. The signal we are looking for, about two tenths of a degree per decade, is some twenty times smaller than the scatter of several kelvin from day to day, and it can be recovered only by those who know the noise well.

The standard shorthand is that "climate is what you expect, weather is what you get". It is not wrong, but it is incomplete. A climate is not just a mean. It is a whole distribution: it includes the scatter, the cycle of the seasons, the relation between one day and the next, and above all the tails, where most of the damage is done. Two places can have the same annual mean temperature, and yet in one of them frost kills the maize and in the other it never does.

## What a climate record actually is

::: definition Climate normal and climate {#def-normal}
The World Meteorological Organization defines a **climate normal** as a thirty-year average of a variable, currently 1991–2020. Formally, the **climate** of a variable $X$ at a place is the probability law of $X$ — its moments, its seasonal modulation, its dependence structure and its tails — conditioned on the slowly varying boundary conditions (greenhouse gas concentrations, insolation, ice-sheet geometry) that are treated as fixed over the averaging window.
:::

The second half of that definition matters most. The climate is not stationary: the 1991–2020 normal is about $0.5\ ^\circ\mathrm{C}$ warmer than the 1961–1990 normal in the global mean, and the difference is not sampling noise. Every estimate of a climate statistic is therefore an estimate of a *moving* distribution, and the art of the subject lies in separating the lasting change from the random fluctuations.

::: definition Anomaly, homogenisation and coverage {#def-anomaly}
Climate data are almost never used as absolute values but as **anomalies** — departures from a local reference period. Anomaly averaging works because the spatial correlation of anomalies is far longer-ranged than that of the variable itself: a cold-air outbreak makes $-12\ \mathrm{K}$ anomalies over a continent, whereas the absolute temperature differs by $40\ \mathrm{K}$ between the same two stations. **Homogenisation** is the statistical removal of non-climatic step changes (station moves, instrument changes, a new screen, an urbanising environment) using the records of neighbouring stations; **coverage** is the fraction of the surface represented by the network. In the early twentieth century large parts of Africa, South America and the polar regions and much of the Southern Ocean had no measurements at all.
:::

The records of global surface temperature (HadCRUT5, Berkeley Earth, GISTEMP, NOAA) are built from some ten to thirty thousand land stations and from hundreds of millions of measurements at sea. Ships first hauled up water in buckets and later measured it at the cooling-water intake of the engine; since the 1990s drifting buoys have supplied most of the data. The methods do not agree: water in an uninsulated canvas bucket cools by evaporation by some tenths of a degree before it is measured, and buoys read about $0.1\ ^\circ\mathrm{C}$ lower than ships. The early sea-surface temperatures therefore have to be corrected upwards. This *reduces* the warming since the nineteenth century, which answers the suspicion that corrections serve to exaggerate it. Reanalyses such as ERA5 combine observations with a weather model and provide an independent check for recent decades.

::: example How much of the record is actually there? {#ex-coverage}
Land is $29\%$ of the surface. Suppose that each land station represents the area within a radius of $250\ \mathrm{km}$, and that $2{,}000$ stations report in 1900 and $20{,}000$ in 2000. Compare the total area of these discs with the land area, and explain why the global mean is better determined in 1900 than the land mean of central Africa or the Arctic.
::: solution
Each station covers $\pi(2.5\times10^{5})^2 = 2.0\times10^{11}\ \mathrm{m^2}$, so $2{,}000$ stations have discs of $3.9\times10^{14}\ \mathrm{m^2}$ in all — more than twice the land area of $1.49\times10^{14}\ \mathrm{m^2}$ — and $20{,}000$ stations more than twenty-five times that area. Evenly spread, even the network of 1900 could have covered the land. But it was not evenly spread: most stations stood in Europe, North America, India and Australia, where their discs overlap many times over, while the interior of Africa, the Amazon, the Arctic and Antarctica had hardly any. What matters is the distribution and not the number.

That the global mean can nevertheless be estimated is due to the correlation of anomalies over long distances: over land in middle and high latitudes, annual anomalies are related over more than $1{,}000\ \mathrm{km}$. GISTEMP therefore lets each station contribute up to a distance of $1{,}200\ \mathrm{km}$, with decreasing weight; Berkeley Earth uses **kriging**, and HadCRUT5 a related method, which estimate the value at a point without data, together with its uncertainty, from the correlation of the field. In the global mean, moreover, the errors of different regions partly cancel, which they do not for a single region. The uncertainty is therefore larger for the early twentieth century mainly because of the gaps, and not because the thermometers were poor.
:::
:::

## The statistics of a noisy, correlated series

::: definition Red noise and effective degrees of freedom {#def-rednoise}
Many climate variables behave to first order as a first-order autoregressive process, $\mathrm{AR}(1)$,
$$
x_{t+1} = \rho x_t + \sigma\epsilon_t ,
$$
with lag-one correlation $\rho > 0$: a **red** spectrum, more power at low frequency than white noise. A series of $n$ values with lag-one correlation $\rho$ carries only
$$
n_\text{eff} \approx n\,\frac{1-\rho}{1+\rho}
$$
independent values, so the standard error of its mean is larger than $\sigma_x/\sqrt{n}$ by the factor $\sqrt{(1+\rho)/(1-\rho)}$. Here $\sigma$ is the size of the random step $\epsilon_t$, and $\sigma_x = \sigma/\sqrt{1-\rho^2}$ is the standard deviation of the series itself.
:::

::: proof
The variance of the sample mean of a stationary series is $\mathrm{Var}(\bar x) = \frac{\sigma_x^2}{n}\sum_{k=-(n-1)}^{n-1}(1-|k|/n)\rho^{|k|}$. For large $n$ the sum tends to $1 + 2(\rho + \rho^2 + \cdots) = (1+\rho)/(1-\rho)$, which gives the result. The physical origin of $\rho > 0$ is memory: the ocean mixed layer, soil moisture and sea ice all integrate, so this month's anomaly is a partial predictor of next month's. Ignoring it is the commonest error in casual climate statistics, and it is the reason a "significant trend" claimed from a short correlated series is so often not.
:::

::: example Is the 1998–2012 "hiatus" significant? {#ex-hiatus}
Annual global mean surface temperature has a standard deviation of about $0.09\ \mathrm{K}$ about a smooth trend and a lag-one autocorrelation of about $0.15$. In the data sets available at the time, the fifteen years 1998–2012 gave a trend of $0.005\ \mathrm{K\,yr^{-1}}$, with the long-term trend near $0.019\ \mathrm{K\,yr^{-1}}$. Estimate the standard error of a 15-year trend and say whether the difference is significant.
::: solution
For a linear trend fitted to $n$ values with residual standard deviation $\sigma_e$ and lag-one correlation $\rho$, the standard error is approximately
$$
\mathrm{SE}(b) \approx \frac{\sigma_e}{\sqrt{\sum(t-\bar t)^2}}\sqrt{\frac{1+\rho}{1-\rho}} = \frac{\sigma_e}{\sigma_t\sqrt{n}}\times1.16,
$$
with $\sigma_t = \sqrt{(n^2-1)/12} = 4.32\ \mathrm{yr}$ for $n = 15$. Hence $\mathrm{SE}(b) = 0.09\times1.16/(4.32\times\sqrt{15}) = 0.006\ \mathrm{K\,yr^{-1}}$. The difference between the observed and the long-term trend is $0.014\ \mathrm{K\,yr^{-1}}$, or $2.2$ standard errors. With $13$ degrees of freedom the limit for the $5\%$ level is $2.16$: taken by itself, the result is just at the limit of significance.

But it must not be taken by itself. The window was not chosen at random. It was picked afterwards *because* its trend was small: it begins with the extreme El Niño of 1998 and ends shortly after the strong La Niña of 2010–2011. Whoever examines many windows will find one among them that deviates by two standard errors, even if nothing has changed. Moreover, data sets that later filled the gap in the Arctic and corrected the change from ships to buoys give about $0.010\ \mathrm{K\,yr^{-1}}$, a deviation of only $1.4$ standard errors. The warming at the surface did slow down for some years, but this is no evidence of a change in the long-term trend. Where the heat went in the meantime, mainly below the surface of the Pacific, is described in [[climate-system/variability]].
:::
:::

::: widget plot
f: 0.85^x
x: 0, 60
y: 0, 1
caption: The autocorrelation function of an $\mathrm{AR}(1)$ process with $\rho = 0.85$, the value appropriate to *monthly* global mean surface temperature. Memory decays to $1/e$ in $1/|\ln\rho| = 6$ months, so sixty monthly values carry about $60\times(1-0.85)/(1+0.85) = 5$ independent observations, not sixty. A run of five warm months in a row is therefore no more remarkable than a single warm one, and whoever counts months as independent observations makes the standard error of a trend more than three times too small. The memory comes mainly from the ocean; the atmosphere by itself forgets within days to weeks.
:::

## Extremes: where the damage is

::: definition Generalised extreme value distribution and return level {#def-gev}
Under weak conditions the distribution of block maxima (annual maximum temperature, annual maximum daily rainfall) converges to the **generalised extreme value** family,
$$
G(x) = \exp\left\{-\left[1 + \xi\frac{x-\mu}{\sigma}\right]^{-1/\xi}\right\},
$$
with location $\mu$, scale $\sigma$ and shape $\xi$. The $\xi = 0$ member is the Gumbel distribution. For $\xi > 0$ the upper tail is heavy, as is typical of daily rainfall ($\xi \approx 0.1$); for $\xi < 0$ there is an upper limit, as is usually found for maximum temperatures. The **return level** $x_p$ for a return period of $p$ years solves $G(x_p) = 1 - 1/p$: it is exceeded in any one year with the probability $1/p$.
:::

::: proposition A warmer world does not merely shift the mean {#prop-tails}
If daily temperature anomalies are Gaussian with standard deviation $\sigma$ and the mean warms by $\Delta\mu$, the probability of exceeding a fixed threshold $T$ far in the tail changes by the factor
$$
\frac{P(X > T - \Delta\mu)}{P(X > T)} \approx \exp\left(\frac{2\Delta\mu(T-\mu) - \Delta\mu^2}{2\sigma^2}\right),
$$
which grows without bound as $T$ moves into the tail. A $1\sigma$ shift multiplies the probability of a $2\sigma$ event by $7$, of a $3\sigma$ event by $17$ and of a $4\sigma$ event by $43$ (exact values).
:::

::: proof
For a Gaussian, $\ln P(X > T) \approx -(T-\mu)^2/2\sigma^2$ in the tail (up to slowly varying factors). Substituting $\mu \to \mu + \Delta\mu$ and subtracting gives the exponent above. The result is the reason the "climate is just the mean" view fails: the mean shift is a small change in one parameter and a huge change in the far tail. Hansen and others (2012) showed how large the effect already is: summers more than $3\sigma$ warmer than the mean of 1951–1980 covered much less than $1\%$ of the Earth's surface at that time and about $10\%$ of the land area by 2011. With a Gaussian distribution, in which $3\sigma$ is exceeded with a probability of $0.13\%$, a shift by $1\sigma$ would give only $2.3\%$. In many regions, above all in the tropics, the scatter of summer temperatures is so small that the land has warmed by more than one standard deviation. (Whether the distributions have become wider as well is disputed; part of the apparent widening results from the method.)
:::

::: example The 100-year event, twice {#ex-return}
Annual maximum temperature at a station is fitted by a Gumbel distribution with $\mu = 34.0\ ^\circ\mathrm{C}$ and $\sigma = 1.4\ ^\circ\mathrm{C}$. Find the 50-year and 100-year return levels. If the mean warms by $1.6\ ^\circ\mathrm{C}$ with unchanged $\sigma$, by what factor does the frequency of exceeding the old 100-year level increase?
::: solution
The Gumbel quantile is $x_p = \mu - \sigma\ln[-\ln(1 - 1/p)]$. For $p = 50$, $-\ln(1-0.02) = 0.0202$ and $\ln 0.0202 = -3.90$, so $x_{50} = 34.0 + 1.4\times3.90 = 39.5\ ^\circ\mathrm{C}$. For $p = 100$, $x_{100} = 34.0 + 1.4\times4.60 = 40.4\ ^\circ\mathrm{C}$.

After warming, exceeding $40.44\ ^\circ\mathrm{C}$ is as likely as exceeding $40.44 - 1.6 = 38.84\ ^\circ\mathrm{C}$ was before it, with the annual probability $1 - \exp\{-\exp[-(38.84-34)/1.4]\} = 1/32$: the 100-year event becomes a 32-year event, a factor of $3.1$.

The general rule can be read off: far in the tail of a Gumbel distribution a shift $\Delta\mu$ multiplies the frequency by $e^{\Delta\mu/\sigma}$. With $\sigma = 1.4\ ^\circ\mathrm{C}$ this is a doubling for each degree. If the distribution has an upper limit ($\xi < 0$), the factor is larger still. The same shift shows in the records: in a stationary climate, records of heat and of cold are broken equally often, whereas in the United States daily heat records have been about twice as frequent as cold records since the 2000s (Meehl and others, 2009).
:::
:::

::: widget plot
f: 34 - 1.4*ln(-ln(1-1/x))
x: 2, 200
y: 34, 42
caption: The Gumbel return-level curve for annual maximum temperature with $\mu = 34.0\ ^\circ\mathrm{C}$, $\sigma = 1.4\ ^\circ\mathrm{C}$: the temperature exceeded on average once in $p$ years. The curve rises ever more slowly: each doubling of the return period adds the same $1.0\ ^\circ\mathrm{C}$, whether from $50$ to $100$ years or from $100$ to $200$. This is why a warming of only one degree is enough to make rare events twice as frequent. Fitting $\mu$ as a linear function of year (or of global mean temperature) is the standard **non-stationary extreme value** method, and it is how the "has climate change made this heatwave more likely?" question is answered quantitatively in the attribution literature ([[climate-change/attribution]]).
:::

## Measuring the mean of the world

::: definition Uncertainty and the calibrated language {#def-uncertainty}
Assessed climate statements use a calibrated likelihood scale: *virtually certain* $>99\%$, *extremely likely* $95$–$100\%$, *very likely* $90$–$100\%$, *likely* $66$–$100\%$, *about as likely as not* $33$–$66\%$, *unlikely* $0$–$33\%$. Uncertainty is decomposed into **measurement** error (instrument, siting, sampling), **coverage** error (unsampled regions and depths), **method** error (homogenisation, bias correction, interpolation) and **model** error (structural and parametric).
:::

The headline result of a century and a half of measurement is that the global mean surface temperature for the 2011–2020 decade was $1.09\ ^\circ\mathrm{C}$ above 1850–1900 (IPCC AR6, *very likely* range $0.95$–$1.20$), that this decade was more likely than not warmer than any period of several centuries since the last interglacial, some 125,000 years ago, and that the warming is larger over land ($1.59\ ^\circ\mathrm{C}$) than over ocean ($0.88\ ^\circ\mathrm{C}$), and larger still in the Arctic. Several lines of evidence support each other: thermometers on land and at sea, evaluated by several groups with different methods; reanalyses, which can reconstruct the temperature over land even without using the station data; satellites, which measure the warming of the lower atmosphere; and indirect witnesses such as shrinking glaciers, rising sea level and the increasing heat content of the ocean. In a science that cannot repeat its experiment, such agreement of independent evidence is the best test there is.

::: example Diurnal asymmetry and what it diagnoses {#ex-diurnal}
Averaged over the land, nightly minimum temperatures have risen more than daily maxima since 1950, by a few tenths of a degree; most of the difference arose before about 1980. Give three mechanisms that can produce this asymmetry and one that produces the opposite.
::: solution
(i) The nocturnal boundary layer is shallow and stable: the same additional energy is distributed over a layer of some hundred metres instead of one or two kilometres, and it warms the air near the ground more. (ii) More cloud and more water vapour reduce the cooling at night, while more cloud also dims the Sun by day. (iii) Aerosols reflect sunlight and thus lower only the daytime maximum; this contributed above all during the decades of growing air pollution before 1980. In cities the heat stored in buildings is added, which raises the minimum. The opposite, with maxima rising faster than minima, occurs where the soil dries out, so that less energy goes into evaporation and more into warming the air by day, and where the air becomes cleaner, as in Europe since the 1980s.

The asymmetry is thus informative, but it is no clear proof of a single cause, since greenhouse gases, aerosols, clouds and soil moisture all act on it. It shows the general logic of **fingerprinting** all the same: causes are distinguished not by the amount of warming but by its spatial, seasonal, diurnal and vertical pattern. The clearest fingerprint is the vertical one, a warming troposphere under a cooling stratosphere ([[climate-change/attribution]]).
:::
:::

::: warning Three ways this chapter's statistics get abused
First, **cherry-picking the window**: the standard error of a global trend is about $0.006\ \mathrm{K\,yr^{-1}}$ over 15 years and $0.012$ over 10 years, against a trend of $0.02$. With a suitable choice of the first and last year almost anything can be shown over a decade; only windows of about 25 years and more give a reliable slope. Second, **confusing a single year with the mean**: "2024 was the warmest year" and "the mean has risen by $1.1\ ^\circ\mathrm{C}$" are statements about different things, and the first depends far more on El Niño than the second. Third, **treating a return period as a timetable**: a 100-year event has a $63\%$ chance of occurring at least once in a century and a $37\%$ chance of not occurring at all, and two such events can follow each other within a few years. If the climate changes, moreover, the number changes from decade to decade, and a return period calculated from old data understates the danger of heat.
:::

::: quiz
Why do climate records use temperature anomalies rather than absolute temperatures?
- [ ] Because thermometers are not calibrated internationally.
- [x] Because anomalies are spatially smoother and more homogeneous, so a sparse network can estimate a global mean without resolving the huge absolute gradients.
- [ ] Because anomalies are normally distributed and absolute temperatures are not.
- [ ] To make warming look larger.
::: solution
Absolute surface temperature varies by $60\ \mathrm{K}$ between the stations in a single analysis and its spatial correlation length is short; the anomaly field is correlated over $1{,}000\ \mathrm{km}$ and more and, crucially, a missing station's anomaly can be estimated from neighbours far away. Anomalies also cancel the elevation and siting offsets that make raw station comparisons meaningless. The convention serves accuracy and not rhetoric: it does not change the trend.
:::
:::

::: history
Systematic measurements with thermometers began in the seventeenth century; the longest continuous series, that of central England, goes back to 1659. Alexander von Humboldt in 1817 drew the first map of isotherms and thereby founded comparative climatology. Luke Howard showed at about the same time, in his book on the climate of London, that the city was warmer than its surroundings, above all at night. At the Smithsonian Institution Joseph Henry built up a network of volunteer observers from 1849 on, and the telegraph made it possible to bring observations together on the same day. The International Meteorological Organization, founded after the Vienna congress of 1873, agreed on common rules and in the 1930s chose the thirty years 1901–1930 as the first standard period; its successor, the WMO, has updated the normals every ten years since 2015. Guy Callendar in 1938 combined about 150 stations into the first convincing curve of global warming. In the statistics of extremes, Emil Gumbel's book of 1958 became the standard work. Klaus Hasselmann explained in 1976 how the ocean turns random weather into slow fluctuations, the red noise of this chapter, and in 1979 showed how to search for a signal in such noise; his method is the basis of attribution and earned him a share of the Nobel Prize in Physics of 2021. James Hansen and Sergej Lebedeff in 1987 measured how far temperature anomalies are correlated. Today's data sets, such as HadCRUT5, GISTEMP and Berkeley Earth, state not only a best estimate but the uncertainty of every value.
:::

## Where this leads

The statistics developed here are the tools used in every later chapter: the trend estimates of [[climate-change/observed-change]], the significance tests of [[climate-change/attribution]], the return-level projections of [[climate-change/extremes]], the noise decomposition of [[climate-system/variability]], the model evaluation of [[climate-modelling/evaluation]] and the comparison with the climates of the past in [[palaeoclimate/last-two-millennia]]. The next chapter turns to physics: the energy budget that sets the mean temperature in the first place.

::: summary
- Climate is a probability law, not a mean: means, variances, dependence and tails, conditioned on slowly varying boundary conditions.
- Records are built from anomalies, homogenised against neighbouring stations, and interpolated; gaps in coverage, not poor thermometers, dominate the uncertainty of the early decades.
- Climate series are red: with lag-one correlation $\rho$ a series of $n$ values carries only $n(1-\rho)/(1+\rho)$ independent values, which is why trend standard errors are large and short windows say little.
- Annual maxima follow a generalised extreme value distribution; a shift of the mean by $1\sigma$ makes $2\sigma$ events seven times and $3\sigma$ events seventeen times as frequent.
- Global warming is $1.09\ ^\circ\mathrm{C}$ above 1850–1900 for 2011–2020, larger on land than over the ocean, largest in the Arctic, and confirmed by several independent kinds of measurement.
- Over land, nightly minima have risen more than daily maxima; several causes act together here, so that the asymmetry alone proves none of them.
:::

## Exercises

::: exercise Effective degrees of freedom {level=1 check="18"}
An annual temperature series of 100 years has lag-one autocorrelation $0.7$. Find the effective number of independent observations.
::: solution
$n_\text{eff} = 100\times(1-0.7)/(1+0.7) = 17.6$, about $18$. The standard error of the 100-year mean is therefore $\sqrt{100/17.6} = 2.4$ times larger than the naive $\sigma/10$.
:::
:::

::: exercise Anomalies {level=1 check="0.8"}
The 1961–1990 normal of a station is $8.4\ ^\circ\mathrm{C}$ and the 1991–2020 normal is $9.2\ ^\circ\mathrm{C}$. What is the anomaly of the later period relative to the earlier, and why is this number more trustworthy than either normal?
::: solution
$0.8\ ^\circ\mathrm{C}$, a typical value for land in middle latitudes. Both normals contain the same constant errors of the instrument and the site, and these cancel in the difference. This holds only as long as station and instrument stay the same; where they were changed, the series must first be homogenised.
:::
:::

::: exercise Trend standard error {level=1 check="0.0021"}
A 30-year temperature series has residual standard deviation $0.10\ \mathrm{K}$ about the trend and no autocorrelation. Find the standard error of the trend ($\sigma_t = \sqrt{(n^2-1)/12}$).
::: solution
$\sigma_t = \sqrt{899/12} = 8.66\ \mathrm{yr}$, so $\mathrm{SE}(b) = 0.10/(8.66\times\sqrt{30}) = 0.0021\ \mathrm{K\,yr^{-1}}$. With $\rho = 0.15$ the factor $\sqrt{1.15/0.85} = 1.16$ gives $0.0025\ \mathrm{K\,yr^{-1}}$. A trend of $0.019\ \mathrm{K\,yr^{-1}}$ is thus about eight standard errors — which is why the long-term warming trend is not in doubt.
:::
:::

::: exercise Gaussian tails {level=2 check="16.9"}
By what factor does a $1\sigma$ warming increase the frequency of $3\sigma$ events, exactly and by the asymptotic formula?
::: solution
Exactly, $Q(2)/Q(3) = 0.0228/0.00135 = 16.9$. The asymptotic exponent gives $\exp[(2\times1\times3 - 1)/2] = e^{2.5} = 12.2$, about $30\%$ low because the approximation omits the factor $1/x$ in front of the exponential. For $4\sigma$ the exact ratio is $43$. The further out the threshold lies, the larger the factor: a shift that is hardly noticed in the mean changes the tail by an order of magnitude.
:::
:::

::: exercise Return levels {level=2 check="42.7"}
With Gumbel $\mu = 34.0\ ^\circ\mathrm{C}$, $\sigma = 1.4\ ^\circ\mathrm{C}$, find the 500-year return level of annual maximum temperature.
::: solution
$-\ln(1 - 1/500) = 0.002002$; $\ln(0.002002) = -6.215$; $x_{500} = 34.0 + 1.4\times6.215 = 42.7\ ^\circ\mathrm{C}$. Such a value must be treated with caution. With perhaps 60 years of data one extrapolates far beyond what has been observed, and the result depends on the assumed distribution: with $\xi = -0.2$ instead of $0$ it would be only $39.0\ ^\circ\mathrm{C}$.
:::
:::

::: exercise Return period arithmetic {level=2 check="0.63"}
What is the probability of at least one 100-year event in a century?
::: solution
$1 - (1 - 0.01)^{100} = 1 - 0.366 = 0.63$. The complementary $37\%$ is why "we did not have a 100-year flood, so the design level is too high" is not a valid inference from a single century.
:::
:::

::: exercise Mann–Kendall {level=3}
A 20-year series shows 170 concordant and 20 discordant pairs. Compute the Mann–Kendall statistic $S$, its variance under the null, and the standardised test statistic.
::: solution
$S = 170 - 20 = 150$. With no ties, $\mathrm{Var}(S) = n(n-1)(2n+5)/18 = 20\times19\times45/18 = 950$, so $Z = (150 - 1)/\sqrt{950} = 4.83$. The trend is significant at far better than $1\%$. The Mann–Kendall test is rank-based, so it is insensitive to outliers and to the shape of the distribution — which is why it is preferred for rainfall and hydrological series — but it assumes no autocorrelation, and serial correlation inflates its significance badly, returning to the problem of [[#def-rednoise]].
:::
:::

::: exercise Coverage and averaging {level=3}
The globe is divided into 40 grid cells of equal area, of which 30 report; these warm by $0.20\ \mathrm{K\,decade^{-1}}$. The missing 10 all lie in the polar region, which warms by $0.40\ \mathrm{K\,decade^{-1}}$. What trend does the incomplete network report, what is the true one, and what is the general lesson?
::: solution
The true global trend is $(30\times0.20 + 10\times0.40)/40 = 0.25\ \mathrm{K\,decade^{-1}}$; the network reports $0.20$, an underestimate of $20\%$. (The example exaggerates the area of the polar region.) If the missing cells are estimated from their neighbours by kriging, most of the bias disappears, provided that the correlation of the field is described correctly.

The lesson is that missing data are only harmless when missing at random, and in the observing systems that matter they are not: the Arctic, the tropics, the deep ocean and the Southern Ocean are the places with few measurements, and some of them change fastest. When data sets began to fill the Arctic by interpolation, the estimated warming since 1998 rose markedly, and since the Argo floats covered the ocean from about 2005, its heat uptake has been known much better than before ([[climate-change/observed-change]]).
:::
:::

::: exercise Non-stationary extremes {level=3}
The annual maxima of daily rainfall at a station follow a generalised extreme value distribution with $\sigma = 12\ \mathrm{mm}$ and $\xi = 0.12$, so that the 50-year return level is $x_{50} = \mu + (\sigma/\xi)\left[(-\ln 0.98)^{-\xi} - 1\right]$. From 1960 to 2020 the location $\mu$ increased by $0.9\ \mathrm{mm}$, and $\sigma$ grew by $7\%$ per kelvin during a warming of $1.2\ \mathrm{K}$. Estimate the change in the 50-year return level, and explain why the shift of $\mu$ alone is a poor description.
::: solution
With $-\ln 0.98 = 0.0202$ one finds $(0.0202)^{-0.12} = 1.597$, so the 50-year level lies $100\times0.597 = 59.7\ \mathrm{mm}$ above $\mu$. The shift of $\mu$ raises it by $0.9\ \mathrm{mm}$. The growth of $\sigma$ by $7\%\times1.2 = 8.4\%$ raises it by $0.084\times59.7 = 5.0\ \mathrm{mm}$, more than five times as much. Altogether the increase is $5.9\ \mathrm{mm}$.

The extremes change far more than the typical value, because a change of the scale acts on the whole distance between the return level and $\mu$. A model or a bias correction that reproduces the mean rainfall correctly can therefore still underestimate the 50-year event badly. This is one reason why heavy rain is studied with models fine enough to represent single thunderstorms. Observed heavy daily rainfall increases by close to $7\%\ \mathrm{K^{-1}}$ on average over the land, while global mean precipitation grows by only $2$–$3\%\ \mathrm{K^{-1}}$ ([[climate-change/extremes]]).
:::
:::
