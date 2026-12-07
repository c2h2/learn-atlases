A project that has reached this point has a molecule: potent at its target, selective, absorbed, cleared at a convenient rate, and active in an animal model. Historically, fewer than one in ten molecules that reach the first study in humans becomes a medicine. Analyses of clinical-stage programmes in the 2010s — the best known is Michael Hay and colleagues' survey of 2014 — put the probability of moving from phase 1 to phase 2 at about $63\ \%$, from phase 2 to phase 3 at about $31\ \%$, from phase 3 to a regulatory submission at about $58\ \%$, and from submission to approval at about $85\ \%$: a chain whose product is near one in ten. The capitalised cost per approved medicine has been estimated at between a few hundred million and about $2.6$ billion US dollars, depending on what is counted and how failures are capitalised.

Those numbers are the reason this chapter exists. Everything in the preceding eight chapters served to make a molecule that binds something; development asks a different set of questions, and the chemistry it needs is not the chemistry of discovery. Can the compound be made reproducibly by the tonne, safely, at acceptable cost and purity? Is it toxic, and if so at what exposure relative to the one that works? Is the solid form the same one every time? Does it help patients, and how would anyone know? This chapter covers the three bodies of work that answer these — **safety assessment**, **process chemistry and the solid state**, and **clinical development and regulation** — with the quantitative tools each uses. The pharmacokinetics is that of [[medicinal-chemistry/pharmacokinetics]], the metrics those of [[green-chemistry/green-metrics]], the statistics those of [[analytical-chemistry/statistics-calibration]]. As always this is education, not medical advice, and no number here is a dose.

## Choosing a candidate

Development begins with a decision, and the decision is made against a written set of criteria. A typical candidate profile asks for: potency at the target sufficient to give the desired effect at an achievable exposure; selectivity against a panel of related proteins and against a standard secondary pharmacology panel; pharmacokinetics in two species consistent with the intended dosing interval, and a human prediction built from them; no structural alert that cannot be argued away; a clean genotoxicity screen; a synthetic route that a process group believes can be scaled; a crystalline, stable solid form; and freedom to operate on the intellectual property.

The reason to write this down in advance is that every one of these properties is cheaper to fix in a molecule than in a programme. Failure in phase 2 for lack of efficacy costs tens of millions and several years; failure of a crystallisation step costs a chemist a month. The central claim of modern development is that attrition is, in part, a property of the molecules selected — which is why the efficiency metrics of [[medicinal-chemistry/hits-and-leads#def-le]] and the physical-property reasoning of [[medicinal-chemistry/pharmacokinetics#def-ro5]] belong to safety assessment as much as to discovery. Hughes and colleagues at Pfizer showed in 2008 that compounds with $\log P > 3$ and polar surface area below $75\ \text{Å}^2$ were several times more likely to show toxicity in animal studies than compounds outside that quadrant — the "3/75 rule", an empirical correlation rather than a mechanism, but a reminder that greasy and large is a liability in more than one register.

## Safety assessment

### What kinds of toxicity there are

::: definition On-target, off-target and chemical toxicity {#def-tox}
Adverse effects of a drug fall into three mechanistic classes, which have different chemical remedies.

1. **On-target (exaggerated pharmacology).** The drug does what it was designed to do, in a tissue or to an extent that is harmful. No change to the molecule removes it; only dose, dosing interval, tissue distribution or target choice can.
2. **Off-target.** The drug binds something else. The remedy is medicinal chemistry: identify the off-target, measure it, and design it out — which is why candidates are profiled against secondary pharmacology panels of receptors, channels, transporters and enzymes before they are nominated.
3. **Chemically mediated.** The molecule, or a metabolite of it, reacts: covalent modification of proteins or DNA, redox cycling, or accumulation of a reactive species. The remedy is to remove the reactive liability, or to lower the dose so that the body's defences (glutathione, epoxide hydrolases, DNA repair) are not overwhelmed.

A fourth category, **idiosyncratic** toxicity, describes rare reactions — many of them immune-mediated — that are not reproduced in animals and not predicted by exposure; low daily doses and the absence of reactive metabolites are the only general mitigations.
:::

Two liabilities deserve to be named because they shape so many series.

**hERG and the QT interval.** The cardiac potassium channel encoded by *hERG* conducts the current that repolarises the ventricular action potential. Its pore is unusually promiscuous: it accepts a wide range of molecules having a basic nitrogen, protonated at physiological pH, attached to a lipophilic aromatic region — a description that fits a great many central-nervous-system and cardiovascular drugs. Block delays repolarisation, prolongs the QT interval on the electrocardiogram and can precipitate a dangerous arrhythmia; several drugs have been withdrawn for it, and every candidate is now screened. The chemical mitigations are standard structure–activity work: lower the $\mathrm{p}K_\mathrm{a}$ of the basic centre (by adding an electron-withdrawing group or moving the nitrogen into an amide or a weakly basic heterocycle), lower $\log P$, add polarity or a carboxylate, or rigidify the molecule so that it cannot adopt the conformation the channel prefers.

**Reactive metabolites.** Cytochrome P450 enzymes oxidise what they are given ([[medicinal-chemistry/pharmacokinetics#algo-p450]]), and some oxidations produce electrophiles — quinones and quinone imines from phenols and anilines, epoxides from alkenes and arenes, acyl glucuronides from carboxylic acids, reactive species from thiophenes, furans, nitroaromatics and hydrazines. These are **structural alerts**: not prohibitions, but features that require evidence. The standard experiment traps the electrophile with glutathione and looks for the adduct by mass spectrometry ([[spectroscopy/mass-spectrometry]]); the standard argument for tolerating an alert is that the total daily dose is small, so that even a few per cent bioactivation yields a body burden of covalent adducts the cell can handle.

### Doses, exposures and margins

Toxicology studies are done in two species, usually a rodent and a non-rodent, at several dose levels, for a duration at least as long as the intended human treatment. Their purpose is not to find a safe dose for humans — that comes from the clinic — but to characterise what the compound does when there is too much of it, in which organs, reversibly or not, and at what *exposure*.

::: definition NOAEL, exposure margin and therapeutic index {#def-noael}
The **no-observed-adverse-effect level** (NOAEL) is the highest dose in a toxicology study at which no adverse effect attributable to the compound is seen. Because species differ in clearance, the quantity that transfers between species is not dose but exposure, so the figure of merit is the **exposure margin**
$$
\text{margin} = \frac{\mathrm{AUC}\ \text{at the NOAEL in the animal}}{\mathrm{AUC}\ \text{at the efficacious exposure in humans}},
$$ {#eq-margin}
with $\mathrm{AUC}$ the area under the plasma concentration–time curve ([[medicinal-chemistry/pharmacokinetics#def-pk]]), and increasingly the *unbound* AUC, since only unbound drug reaches targets. The **therapeutic index** is the analogous ratio of doses (classically $\mathrm{TD_{50}}/\mathrm{ED_{50}}$), a cruder quantity because it ignores the species difference in pharmacokinetics. A margin is a property of a pair of exposures, not of a molecule.
:::

::: proposition Allometric scaling of a first-in-human starting dose {#prop-hed}
Many physiological rates scale with body mass $W$ approximately as $W^{3/4}$, so that a rate *per unit mass* scales as $W^{-1/4}$ and the dose per unit mass producing a given exposure scales as $W^{-1/4}$ — or, in the body-surface-area convention long used by regulators, as $W^{-1/3}$, since surface area scales as $W^{2/3}$. On that convention the **human equivalent dose** of an animal NOAEL is
$$
\mathrm{HED} = \mathrm{NOAEL}_\mathrm{animal} \left(\frac{W_\mathrm{animal}}{W_\mathrm{human}}\right)^{0.33},
$$ {#eq-hed}
both doses in $\mathrm{mg\,kg^{-1}}$, and the maximum recommended starting dose for a first study in healthy volunteers is conventionally $\mathrm{HED}$ from the most sensitive relevant species divided by a safety factor of at least $10$. For a $0.25\ \mathrm{kg}$ rat and a $60\ \mathrm{kg}$ human the factor in [[#eq-hed]] is $(0.25/60)^{0.33} = 0.16$, that is a division by about $6$; for a $10\ \mathrm{kg}$ dog it is $0.55$, a division by about $1.8$. The procedure is a convention backed by empirical review, not a law: it assumes the toxicity is driven by systemic exposure of parent drug, that the species' metabolism is qualitatively similar, and that no pharmacological amplification (as for an immune agonist) makes dose-by-exposure reasoning invalid. Where human exposure can be predicted from in vitro clearance and binding, a dose chosen to give a defined fraction of the pharmacologically active exposure is preferred.
:::

::: proof Where the exponent comes from
Let a rate of clearance $\mathrm{CL}$ scale as $W^{b}$. An exposure after a dose $D$ is $\mathrm{AUC} = D/\mathrm{CL}$, so equal exposures in two species require $D \propto W^{b}$, and equal *dose per unit mass* $d = D/W \propto W^{b-1}$. Kleiber's empirical finding that basal metabolic rate scales as $W^{3/4}$ gives $b = 0.75$ and $d \propto W^{-0.25}$; the older surface-area argument — that physiological rates track the area through which heat and matter are exchanged, $A \propto W^{2/3}$ — gives $b = 0.67$ and $d \propto W^{-0.33}$, which is the exponent in [[#eq-hed]]. The two conventions differ by $W^{0.08}$, which between a rat and a human is a factor of $1.5$, small compared with the safety factor of $10$ applied afterwards. Neither is derived from first principles; both are regressions over species, and for a compound cleared by a route that does not scale in this way — renal secretion, a polymorphic enzyme, a species-specific transporter — the scaling fails and the measured pharmacokinetics must be used instead.
:::

::: example From a rodent NOAEL to a starting dose {#ex-hed}
In a 28-day study the NOAEL in rats ($0.25\ \mathrm{kg}$) is $120\ \mathrm{mg\,kg^{-1}}$ per day and in dogs ($10\ \mathrm{kg}$) is $30\ \mathrm{mg\,kg^{-1}}$ per day. Calculate the human equivalent doses for a $60\ \mathrm{kg}$ adult, identify the more sensitive species, and apply a safety factor of $10$. If the predicted efficacious human dose is $25\ \mathrm{mg}$ per day, state the margin on a dose basis and say why an exposure-based margin would be preferred. (Illustrative figures; this is methodology, not a dosing recommendation.)
::: solution
Rat: by [[#eq-hed]], the factor is $(0.25/60)^{0.33} = (4.17\times10^{-3})^{0.33} = 0.164$, so
$$
\mathrm{HED} = 120 \times 0.164 = 19.6\ \mathrm{mg\,kg^{-1}} \;\Rightarrow\; 19.6 \times 60 = 1.18\times10^{3}\ \mathrm{mg}.
$$
Dog: the factor is $(10/60)^{0.33} = 0.554$, so $\mathrm{HED} = 30 \times 0.554 = 16.6\ \mathrm{mg\,kg^{-1}}$, that is $998\ \mathrm{mg}$ for $60\ \mathrm{kg}$.

The dog is marginally the more sensitive species on this basis ($998$ against $1180\ \mathrm{mg}$), so the lower figure is carried forward: dividing by the safety factor of $10$ gives about $100\ \mathrm{mg}$ as a maximum recommended starting dose, roughly four times the predicted efficacious dose — a comfortable position, since the first study may then explore the efficacious range within one or two dose escalations.

An exposure-based margin would be preferred because the two species' clearances differ. Suppose the rat's AUC at its NOAEL is $150\ \mu\mathrm{mol\,dm^{-3}\,h}$ and the predicted human AUC at $25\ \mathrm{mg}$ is $5\ \mu\mathrm{mol\,dm^{-3}\,h}$: the margin by [[#eq-margin]] is $30$, which is the number a toxicologist would quote, and it is independent of the allometric convention. If, further, the compound is $99\ \%$ bound in rat plasma and $90\ \%$ in human, the unbound margin is $30 \times (0.01/0.10) = 3$ — a tenfold worse position discovered only by measuring protein binding in both species. Margins must be computed on the same basis in both species, and unbound exposure is the honest basis.
:::
:::

### Genotoxicity and mutagenic impurities

A compound that damages DNA is in a category of its own, because the consequence is not graded with dose in the way organ toxicity is. The standard battery is a bacterial reverse-mutation assay (the Ames test, using *Salmonella* strains with defined mutations, with and without a liver extract to supply metabolic activation), an in vitro mammalian test for chromosomal damage such as the micronucleus assay, and an in vivo test. A positive result usually ends a programme outside oncology.

The same reasoning extends to **impurities**, and here it becomes a problem in process chemistry and analysis. A reagent, intermediate or by-product that is mutagenic must be controlled to a level at which its lifetime risk is negligible, and the convention — the **threshold of toxicological concern** — is an intake of $1.5\ \mu\mathrm{g}$ per day for a compound of unknown but suspected mutagenic potential, the basis of the ICH M7 guideline. Converting that intake into a specification on the drug substance is arithmetic that every process chemist does.

::: example A specification limit for a mutagenic impurity {#ex-ttc}
A medicine is taken at $500\ \mathrm{mg}$ per day. An alkylating reagent used in the last step is a suspected mutagen controlled to the threshold of toxicological concern, $1.5\ \mu\mathrm{g}$ per day. (a) Express the limit as a mass fraction of the drug substance, in parts per million. (b) The analytical method in use has a limit of quantitation of $5\ \mathrm{ppm}$ for this impurity. What are the options? (c) How would the limit change if the daily dose were $10\ \mathrm{mg}$?
::: solution
(a) The impurity's permitted mass per day divided by the drug substance's mass per day:
$$
w = \frac{1.5\times10^{-6}\ \mathrm{g}}{0.500\ \mathrm{g}} = 3.0\times10^{-6} = 3.0\ \mathrm{ppm}.
$$

(b) The method cannot see the limit, so either the method is improved — a more sensitive technique, usually a dedicated LC–MS method with derivatisation if needed ([[analytical-chemistry/hyphenated-methods]]) — or the chemistry is changed so that measurement is unnecessary. The second is usually better and is the standard argument of a control strategy: show that the reagent is introduced several steps before the end and that each subsequent step (an aqueous wash, a change of solvent, a crystallisation) removes it by a measured factor, so that its level in the final substance is below the limit by calculation from **purge factors** rather than by analysis. Where this can be demonstrated, no test on the final substance is needed.

(c) At $10\ \mathrm{mg}$ per day the same $1.5\ \mu\mathrm{g}$ corresponds to $1.5\times10^{-6}/1.0\times10^{-2} = 1.5\times10^{-4} = 150\ \mathrm{ppm}$, fifty times more permissive. The potency of the drug therefore buys relief in impurity control — one of several ways in which a low dose is worth more than it first appears, alongside lower cost of goods, smaller tablets and a reduced burden of reactive metabolite.
:::
:::

The practical importance of this arithmetic was shown from 2018 onwards, when *N*-nitrosamines were found in several widely used medicines, formed from secondary or tertiary amines and nitrite sources during manufacture or storage. The response — reviewing every process for amine and nitrite co-occurrence, redesigning steps, and setting limits — is a case study in how a chemical mechanism, a trace analysis problem and a regulatory framework interact.

::: warning Five ways to misread a safety package {#warn-safety}
1. **A margin is not a property of a molecule.** It is a ratio of two exposures, and it changes if the efficacious dose changes or if the comparison is made on total rather than unbound concentrations ([[#def-noael]]).
2. **"No effect" in an animal study is not "safe".** The NOAEL is the highest dose tested at which nothing was seen, so it depends on which doses were chosen, how many animals were used and what was measured.
3. **Allometric scaling is a convention.** Equations [[#eq-hed]] and its $W^{3/4}$ alternative are regressions; for a compound cleared by a species-specific route they can be badly wrong, and an immune-system agonist can be catastrophic at a dose far below any scaled NOAEL.
4. **Toxicology is not a substitute for dose discipline.** Most chemically mediated toxicity is dose-dependent, and the single most effective safety measure available to a medicinal chemist is a potent molecule given in small amounts.
5. **Thalidomide was not a stereochemistry problem that chirality would have solved.** It was given as the racemate and the teratogenic activity resides principally in one enantiomer, but the two interconvert *in vivo* by enolisation at the stereocentre, so a single-enantiomer product would have racemised. The real lessons were about the adequacy of reproductive toxicology and of regulation, which is what changed in 1962.
:::

::: widget plot
f: h*x/1.8
x: 0, 4
y: 0, 500
sliders: h=150:20:400:10
hlines: 60
labels: \Delta T_\mathrm{ad}/\mathrm{K}
caption: Adiabatic temperature rise $\Delta T_\mathrm{ad} = (-\Delta_\mathrm{r}H)c/(\rho c_p)$ against the concentration $x$ of limiting reagent in $\mathrm{mol\,dm^{-3}}$, for a reaction enthalpy $-h\ \mathrm{kJ\,mol^{-1}}$ in a solvent of density $1.0\ \mathrm{kg\,dm^{-3}}$ and specific heat capacity $1.8\ \mathrm{kJ\,kg^{-1}\,K^{-1}}$. The marked line is a typical margin to a solvent's boiling point from room temperature. Most of the plane lies above it: a reaction run at a concentration convenient for a flask will, if it ever runs away, boil its solvent — which is why heat-flow calorimetry, not intuition, decides the concentration and the addition rate at scale.
:::

## Process chemistry, scale and the solid state

### Two kinds of synthetic route

The route that made the first hundred milligrams is almost never the route that makes the first hundred kilograms, because the two are optimised for different things. A discovery route is built for **speed and divergence**: it must deliver dozens of analogues quickly, so it is often linear, uses whatever reagent works, and accepts low yields, chromatography and expensive protecting groups. A process route is built for **cost, safety, robustness and purity at scale**: it is convergent where possible (so that expensive fragments meet late), avoids chromatography in favour of crystallisation, minimises the number of isolated intermediates, and uses reagents available by the tonne. Converting one into the other is the work of process chemistry, and it routinely changes the strategy entirely — the retrosynthetic thinking of [[organic-synthesis/retrosynthesis]] applied under a different objective function.

::: definition Atom economy, process mass intensity and the E factor {#def-pmi}
For a reaction converting reagents into a desired product, the **atom economy** is
$$
\mathrm{AE} = \frac{M(\text{product})}{\sum M(\text{reagents})} \times 100\ \%,
$$ {#eq-ae}
computed from stoichiometric molar masses alone, so it is a property of the chemistry and not of how well it is run. For a whole process, the **process mass intensity** is
$$
\mathrm{PMI} = \frac{\text{total mass of all materials used, including solvents and water}}{\text{mass of product isolated}},
$$ {#eq-pmi}
and the **E factor** is the mass of waste per unit mass of product, $\mathrm{E} = \mathrm{PMI} - 1$ when all input that is not product becomes waste. Pharmaceutical processes typically have PMI between about $50$ and several hundred, of which solvents are usually $80$–$90\ \%$; the industry's benchmarking work through the ACS Green Chemistry Institute Pharmaceutical Roundtable has made PMI the standard metric. See [[green-chemistry/green-metrics]] for the family of measures and their limits.
:::

Atom economy and PMI measure different failures. A reaction can have excellent atom economy and a dreadful PMI because it is run at high dilution in a solvent that must then be removed; and a step with poor atom economy — a protecting group, say, or a stoichiometric oxidant — may still be the right choice if it avoids three other steps. The quantity a plant manager cares about is PMI, because it determines solvent purchase, reactor occupancy, waste treatment and ultimately both cost and environmental footprint.

### Why scale changes the chemistry

Two physical facts dominate scale-up, and neither is about reactivity.

**Heat transfer scales badly.** A vessel's heat exchange capacity goes with its surface area, its heat generation with its volume. For a cube of side $L$ the ratio is $A/V = 6/L$, so going from a $1\ \mathrm{dm^3}$ flask ($L = 0.1\ \mathrm{m}$, $A/V = 60\ \mathrm{m^{-1}}$) to a $1\ \mathrm{m^3}$ reactor ($A/V = 6\ \mathrm{m^{-1}}$) loses a factor of ten in cooling per unit of reaction. An exotherm that a flask shrugs off because it is sitting in a water bath becomes, in a reactor, a temperature rise — and the quantity that matters is the **adiabatic temperature rise**, the rise the mixture would undergo with no cooling at all,
$$
\Delta T_\mathrm{ad} = \frac{(-\Delta_\mathrm{r}H)\,c}{\rho\,c_p},
$$ {#eq-dtad}
with $c$ the concentration of limiting reagent, $\rho$ the mixture's density and $c_p$ its specific heat capacity. If $\Delta T_\mathrm{ad}$ takes the mixture past the boiling point of the solvent, or past the onset temperature of a decomposition, the reaction is capable of running away, and the process must be designed so that it cannot: by dosing a reagent slowly so that the accumulated unreacted material is small ("dose-controlled" operation), by diluting, by choosing a solvent with a higher boiling point and a larger heat capacity, or by using continuous flow, where the inventory at any instant is a few millilitres however much material passes through in a day.

**Mixing scales badly too.** Reagents that meet instantly on stirring in a flask may take seconds to disperse in a reactor, so a reaction whose selectivity depends on local stoichiometry — a mono- against a di-addition, for instance — can give a different product distribution at scale even when temperature is controlled. This is why process development measures mixing times and why "it worked in the laboratory" is not an argument.

::: example An exotherm at two scales {#ex-exotherm}
A step has $\Delta_\mathrm{r}H = -150\ \mathrm{kJ\,mol^{-1}}$ and is run at $2.0\ \mathrm{mol\,dm^{-3}}$ in a solvent of density $1.0\ \mathrm{kg\,dm^{-3}}$ and specific heat capacity $1.8\ \mathrm{kJ\,kg^{-1}\,K^{-1}}$, starting at $20\ \mathrm{^\circ C}$; the solvent boils at $80\ \mathrm{^\circ C}$. (a) Calculate the adiabatic temperature rise. (b) Calculate the total heat released in a $1.0\ \mathrm{m^3}$ batch. (c) What has to be true of the process design?
::: solution
(a) By [[#eq-dtad]],
$$
\Delta T_\mathrm{ad} = \frac{(150\ \mathrm{kJ\,mol^{-1}})(2.0\ \mathrm{mol\,dm^{-3}})}{(1.0\ \mathrm{kg\,dm^{-3}})(1.8\ \mathrm{kJ\,kg^{-1}\,K^{-1}})} = 1.7\times10^{2}\ \mathrm{K}.
$$
From $20\ \mathrm{^\circ C}$ that is a final temperature of about $190\ \mathrm{^\circ C}$, far above the boiling point: with no cooling the batch would boil, pressurise the vessel and vent solvent vapour. The margin to boiling is only $60\ \mathrm{K}$, that is $60/167 = 36\ \%$ of the available heat.

(b) $1.0\ \mathrm{m^3} = 1000\ \mathrm{dm^3}$ contains $2.0\times10^{3}\ \mathrm{mol}$ of limiting reagent, so the heat released is $2.0\times10^{3} \times 150 = 3.0\times10^{5}\ \mathrm{kJ} = 300\ \mathrm{MJ}$. Released over $4\ \mathrm{h}$ that is an average duty of $21\ \mathrm{kW}$, which a jacketed reactor can remove; released in two minutes it is $2.5\ \mathrm{MW}$, which nothing can.

(c) The accumulation of unreacted reagent must be kept small, so the reaction has to be fast relative to the addition and the addition rate matched to the measured cooling capacity, with a temperature interlock stopping the feed if the mixture warms. The design is verified by reaction calorimetry (heat flow against time at the intended addition rate) and by thermal screening of the mixture for decomposition onset well above the maximum attainable temperature. Diluting to $0.5\ \mathrm{mol\,dm^{-3}}$ would bring $\Delta T_\mathrm{ad}$ to $42\ \mathrm{K}$ and the batch below boiling even adiabatically — at the cost of quadrupling the PMI, which is the trade-off process safety and green metrics make against each other every day.
:::
:::

::: widget plot
f: 6/x
x: 0.05, 2
y: 0, 130
vlines: 0.1; 1
labels: (A/V)/\mathrm{m^{-1}}
caption: Surface-area-to-volume ratio $6/L$ of a cubic vessel against its side $L$ in metres. The marked positions are a $1\ \mathrm{dm^3}$ laboratory flask ($L = 0.1\ \mathrm{m}$) and a $1\ \mathrm{m^3}$ reactor. A thousandfold increase in volume loses a factor of ten in cooling area per unit volume, and the hyperbola is steepest exactly where laboratory work is done — which is why thermal hazards are invisible at the bench.
:::

### The solid state

A tablet does not contain a molecule; it contains a solid. Which solid matters.

**Salt selection.** An ionisable drug is usually developed as a salt, chosen from a screen of counter-ions for crystallinity, melting point, hygroscopicity, stability and solubility. The counter-ion changes dissolution rate and therefore absorption ([[medicinal-chemistry/pharmacokinetics]]), and it changes nothing about the molecule in solution.

**Polymorphism.** The same molecule can crystallise in different lattices, with different melting points, solubilities and dissolution rates ([[materials-chemistry/crystal-structures]]). Thermodynamically only one is stable at a given temperature and pressure, and a metastable form can convert at any time — including after launch. The canonical case is **ritonavir**: in 1998, two years after launch, a more stable and much less soluble polymorph (Form II) appeared in manufacturing, the existing capsule formulation could no longer deliver the drug, and the product had to be withdrawn and reformulated. Since then, polymorph screening — crystallisation from many solvents, at many temperatures, with and without seeding and anti-solvents, characterised by X-ray powder diffraction, differential scanning calorimetry and solid-state NMR — is done early and thoroughly, and the form filed is normally the most stable one found.

**Amorphous and enabled forms.** For a poorly soluble compound the amorphous solid dissolves faster than any crystal, because it has no lattice energy to pay; it is also metastable, so it is stabilised in a polymer matrix as an amorphous solid dispersion. Cocrystals, nanomilling and lipid formulations are the other standard answers. All of them are ways of buying exposure from a molecule whose properties the chemists did not fix, and they cost money and risk — another argument for solving solubility in the design stage.

**Particle properties.** Dissolution rate depends on surface area, so particle-size distribution is a controlled attribute; crystal habit affects filtration, drying and how a powder flows into a tablet press. The crystallisation step in a process is therefore doing at least four jobs at once: purification, isolation, form selection and particle engineering.

## Clinical development and regulation

### The phases, and what each is for

::: algorithm The development path {#algo-path}
1. **Preclinical.** Complete the safety package needed to dose humans: safety pharmacology (cardiovascular, respiratory, central nervous system), genotoxicity, repeat-dose toxicology in two species of appropriate duration, toxicokinetics, and an assessment of metabolites. In parallel, develop the process, define and file the solid form, and manufacture material under good manufacturing practice (GMP). Submit a clinical trial application (an IND in the United States, a CTA in the European Union) with the chemistry, manufacturing and controls data, the nonclinical package and the protocol.
2. **Phase 1** (tens of participants, usually healthy volunteers; patients where the pharmacology demands it). Single ascending dose, then multiple ascending dose. Objectives: tolerability, human pharmacokinetics, food effect, and — increasingly — a biomarker showing that the target is engaged.
3. **Phase 2** (hundreds of patients). Does the drug do anything? Dose–response for both effect and adverse effects; selection of the dose or doses to take forward. This is where most compounds fail, because it is the first honest test of the biological hypothesis.
4. **Phase 3** (hundreds to thousands of patients, randomised and controlled, often double-blind). Does it work, by how much, in the population intended, against the current standard, measured on an endpoint agreed in advance, with the sample size fixed by a power calculation ([[#prop-power]])?
5. **Submission and review.** A marketing application (NDA/BLA, or MAA) containing clinical, nonclinical and manufacturing modules; review by the regulator, inspection of the manufacturing sites, and a decision, with the approved indication and the product information defining what has been shown.
6. **Phase 4 and pharmacovigilance.** Post-marketing studies, periodic safety reporting, and the detection of rare adverse effects that no trial of a few thousand patients could have found.
:::

Three principles make a clinical trial informative, and all three are about removing bias rather than about chemistry. **Randomisation** makes the treatment groups comparable in everything except the treatment, including the things nobody thought to measure. **Blinding** — of participants, investigators and assessors — removes expectation from the measurement, and a **placebo** or active control supplies the comparison without which an improvement means nothing, since many conditions improve by themselves. **Pre-specification** of the primary endpoint and the analysis prevents the multiplicity problem: with twenty outcomes measured, one will reach $p < 0.05$ by chance.

### How big must a trial be?

::: proposition Sample size for a two-arm comparison of means {#prop-power}
To detect a true difference $\delta$ between two group means, where the outcome has standard deviation $\sigma$ in each group, with two-sided significance level $\alpha$ and power $1 - \beta$, the number of participants required **in each arm** is approximately
$$
n = \frac{2\left(z_{1-\alpha/2} + z_{1-\beta}\right)^{2}\sigma^{2}}{\delta^{2}},
$$ {#eq-power}
where $z_p$ is the standard normal quantile. For $\alpha = 0.05$ and $80\ \%$ power, $z_{0.975} = 1.960$ and $z_{0.80} = 0.8416$, so the numerator constant is $2(2.8016)^2 = 15.70$ and $n = 15.70\,(\sigma/\delta)^{2}$. The inverse-square dependence is the governing fact of clinical development: halving the effect size quadruples the trial. The formula assumes a continuous, approximately normal outcome, equal group sizes and known $\sigma$; for a binary outcome the analogous expression uses $p(1-p)$ in place of $\sigma^2$, and real protocols add allowance for dropout.
:::

::: proof
Let $\bar{X}_1 - \bar{X}_2$ be the difference in sample means, with standard error $\mathrm{SE} = \sigma\sqrt{2/n}$ for equal arms. Under the null hypothesis the difference is approximately normal with mean $0$, so a two-sided test at level $\alpha$ rejects when $\lvert\bar{X}_1 - \bar{X}_2\rvert > z_{1-\alpha/2}\mathrm{SE}$. Under the alternative the difference is normal with mean $\delta$, and the power is the probability of exceeding that threshold, which is $1-\beta$ when
$$
\delta = \left(z_{1-\alpha/2} + z_{1-\beta}\right)\mathrm{SE} = \left(z_{1-\alpha/2} + z_{1-\beta}\right)\sigma\sqrt{2/n}.
$$
Squaring and solving for $n$ gives [[#eq-power]]. The two $z$ values add because the threshold must be far enough into the tail of the null distribution to control false positives and far enough from the tail of the alternative distribution to control false negatives; the $\sqrt{2}$ comes from comparing two independently estimated means ([[analytical-chemistry/statistics-calibration]]).
:::

::: example Powering a trial, and what it costs to be wrong about the effect {#ex-power}
A phase 3 trial will compare a new treatment with placebo on a continuous score with standard deviation $\sigma = 1.0$ unit. (a) How many participants per arm are needed to detect a difference of $0.30$ units with $80\ \%$ power at $\alpha = 0.05$? (b) What if the true difference turns out to be $0.20$? (c) What sample size gives $90\ \%$ power for $\delta = 0.30$?
::: solution
(a) By [[#eq-power]], $n = 15.70\,(1.0/0.30)^2 = 15.70 \times 11.1 = 174$, so $175$ per arm (round up), $350$ in total.

(b) $n = 15.70\,(1.0/0.20)^2 = 15.70 \times 25.0 = 393$ per arm: the trial designed for $0.30$ is badly underpowered for $0.20$. Its actual power against $\delta = 0.20$ follows from inverting the relation: $z_{1-\beta} = \delta\sqrt{n/2}/\sigma - z_{1-\alpha/2} = 0.20\sqrt{87.5} - 1.96 = 1.871 - 1.96 = -0.09$, so the power is $\Phi(-0.09) = 0.46$. A true but smaller-than-hoped effect is therefore more likely than not to be missed — and the trial will be reported as negative.

(c) For $90\ \%$ power, $z_{0.90} = 1.2816$, so the constant becomes $2(1.960 + 1.2816)^2 = 21.0$ and $n = 21.0 \times 11.1 = 234$ per arm, a $34\ \%$ increase for the extra $10\ \%$ of power.

The practical conclusions are the ones that govern programme decisions: the effect size assumed in the power calculation is usually the least reliable number in the protocol and comes from phase 2, where it was estimated in a small sample and is therefore biased upwards by selection; and the cost of a trial scales as $1/\delta^{2}$, so a modest reduction in expected benefit can make a programme unaffordable.
:::
:::

::: widget plot
f: 15.70/x^2; 21.0/x^2
x: 0.1, 1.2
y: 0, 1600
labels: 80\ \%\ \text{power}; 90\ \%\ \text{power}
hlines: 175
caption: Participants required per arm, from [[#eq-power]], against the standardised effect size $x = \delta/\sigma$, at $\alpha = 0.05$. The marked level is the $175$ per arm of [[#ex-power]]. The inverse-square law is brutal at small effect sizes: at $\delta/\sigma = 0.1$ a trial needs over $1500$ participants per arm for $80\ \%$ power, which is why drugs with small average effects are developed only for common conditions, and why enriching a trial with patients likely to respond — by a biomarker, for instance — is often worth more than any change to the molecule.
:::

### Regulation, and what it is for

Regulation of medicines is a sequence of responses to disasters, and knowing the sequence explains the shape of the system. A regulator's decision rests on three independent bodies of evidence — **quality** (that the product is what it says it is, consistently: the chemistry, manufacturing and controls module, GMP inspection, specifications justified by analysis), **safety** and **efficacy** — and on the proposition that the balance between the last two is favourable for a defined population and use. Good laboratory practice (GLP) governs the conduct of safety studies, good clinical practice (GCP) the conduct of trials, and good manufacturing practice (GMP) production; the International Council for Harmonisation (ICH), founded in 1990, writes the technical guidelines that the major regulators share, which is why a stability study or an impurity limit looks the same on three continents.

::: quiz What does each piece of evidence establish?
Match the claim to the evidence that can support it.

- [x] "Each tablet contains what the label says, and will still do so in two years": specifications, analytical method validation and stability studies under ICH conditions.
- [x] "The benefit is not an artefact of expectation or of patient selection": randomisation, blinding and a pre-specified endpoint in an adequately powered trial.
- [ ] "The drug is safe": a complete animal toxicology package.
- [x] "This impurity is controlled below a level of toxicological concern": a purge argument or a validated method with adequate sensitivity.
::: solution
The first, second and fourth. The third is the odd one out: an animal package establishes what organ toxicities to look for and at what exposure margin, and it licenses the first human dose — it cannot establish that a drug is safe in humans, which is a statement about a population, an exposure and a duration, and is built from clinical data and then continuously revised by pharmacovigilance after approval. "Safe" is never an absolute property in this subject; the assessment is always a comparison with the benefit and with the alternatives.
:::
:::

::: history How the rules were written {#hist-regulation}
- **1937–1938** — More than a hundred people, many of them children, die after a sulfanilamide preparation is formulated in diethylene glycol with no safety testing; the United States Federal Food, Drug, and Cosmetic Act of 1938 requires evidence of safety before marketing.
- **1961–1962** — Thalidomide, marketed in several countries without adequate reproductive toxicology, is linked to severe birth defects by William McBride and Widukind Lenz; Frances Kelsey had withheld approval in the United States. The Kefauver–Harris Amendments of 1962 add a requirement for *efficacy*, for informed consent and for adverse-event reporting.
- **1964** — The World Medical Association adopts the Declaration of Helsinki, setting out the ethical principles for research involving human participants, including consent and independent review.
- **1990** — The International Conference (now Council) on Harmonisation is founded by the regulators and industry associations of Europe, Japan and the United States, and begins issuing the quality, safety and efficacy guidelines now used worldwide; the European Medicines Agency is established in 1995.
- **1998** — A more stable, poorly soluble polymorph of ritonavir appears in manufacturing two years after launch, forcing withdrawal and reformulation, and establishing early polymorph screening as standard practice.
- **2014–2017** — ICH M7 sets the framework for assessing and controlling mutagenic impurities, including the threshold of toxicological concern; from 2018 the discovery of *N*-nitrosamines in several marketed medicines leads to a systematic review of amine-containing processes.
:::

## Where this leads

Development is where the properties designed in earlier chapters are cashed in. A potent molecule needs a smaller dose, which eases impurity limits ([[#ex-ttc]]), reactive-metabolite burden, cost of goods and tablet size. A soluble, crystalline, metabolically stable molecule needs no enabling formulation and gives a predictable human exposure. A selective molecule has fewer off-target findings to explain. Conversely, the liabilities tolerated in optimisation — high $\log P$, a basic amine with hERG affinity, a structural alert, a route with a mutagenic reagent, an oil that will not crystallise — reappear here, each with a cost in time and in probability of success.

The methods themselves continue elsewhere in chemistry: the metrics and solvent choices of [[green-chemistry/green-metrics]] and [[green-chemistry/safer-solvents]], the route design of [[organic-synthesis/retrosynthesis]], the crystallisation and diffraction of [[materials-chemistry/crystal-structures]] and [[materials-chemistry/diffraction]], the trace analysis of [[analytical-chemistry/hyphenated-methods]] and the statistics of [[analytical-chemistry/statistics-calibration]]. The modalities of [[medicinal-chemistry/biologics]] each change the content of the development package without changing its logic. And the whole course's reasoning — that a medicine is a molecule whose binding, distribution, metabolism, manufacture and measured benefit all have to be designed together — is what this chapter has been describing from the far end.

::: summary Key takeaways
- Fewer than one in ten compounds entering clinical study becomes a medicine, and most failures are for lack of efficacy rather than for chemistry; a candidate is therefore chosen against a written profile covering potency, selectivity, exposure, safety, solid form and route.
- Toxicity is on-target, off-target or chemically mediated, and only the last two can be designed away ([[#def-tox]]); hERG block and bioactivation to reactive metabolites are the two liabilities that most often shape a series.
- Species are compared by exposure, not dose: the exposure margin [[#eq-margin]], preferably on unbound concentrations, is the figure of merit, while allometric scaling ([[#eq-hed]], a $W^{0.33}$ convention) with a safety factor of at least $10$ sets a first human dose ([[#ex-hed]]).
- Mutagenic impurities are controlled to a threshold of toxicological concern of $1.5\ \mu\mathrm{g}$ per day, so the specification in ppm is inversely proportional to the daily dose ([[#ex-ttc]]) — one of several ways potency pays.
- Scale changes chemistry through physics: cooling capacity falls as $6/L$ while heat release follows volume, so the adiabatic temperature rise $(-\Delta_\mathrm{r}H)c/(\rho c_p)$ ([[#eq-dtad]]) and the accumulation of unreacted reagent, not reactivity, govern the design of a step ([[#ex-exotherm]]).
- Processes are judged by atom economy and process mass intensity ([[#def-pmi]]), of which solvent is usually $80$–$90\ \%$; and the product is a solid, so salt and polymorph selection, crystallisation and particle properties are part of the chemistry — as ritonavir's Form II demonstrated.
- Clinical trials establish benefit by randomisation, blinding, control and pre-specification, and their size follows $n = 15.70(\sigma/\delta)^2$ per arm at $80\ \%$ power ([[#prop-power]]): the inverse-square dependence on effect size is why the phase 2 estimate of $\delta$ is the most consequential number in a programme.
- A regulatory decision rests on quality, safety and efficacy as three independent bodies of evidence, and the framework that demands them was written in response to specific failures ([[#hist-regulation]]).
:::

## Exercises

::: exercise Human equivalent dose from a rat study {level=1 check="16"}
A rat ($0.25\ \mathrm{kg}$) study gives a NOAEL of $100\ \mathrm{mg\,kg^{-1}}$ per day. Calculate the human equivalent dose for a $60\ \mathrm{kg}$ adult on the body-surface-area convention. (Enter the HED in $\mathrm{mg\,kg^{-1}}$ to two significant figures.)
::: solution
By [[#eq-hed]], the factor is $(0.25/60)^{0.33} = 0.164$, so $\mathrm{HED} = 100 \times 0.164 = 16\ \mathrm{mg\,kg^{-1}}$, which for $60\ \mathrm{kg}$ is about $980\ \mathrm{mg}$ in total. A safety factor of at least $10$ would then be applied before any first dose in humans. The conversion is a convention; an exposure-based comparison is preferred wherever the pharmacokinetics in both species is known.
:::
:::

::: exercise A specification in parts per million {level=1 check="1.5"}
A medicine is taken at $1.0\ \mathrm{g}$ per day. A mutagenic reagent must be limited to the threshold of toxicological concern of $1.5\ \mu\mathrm{g}$ per day. Calculate the permitted level in the drug substance. (Enter the limit in ppm to two significant figures.)
::: solution
$w = 1.5\times10^{-6}\ \mathrm{g}/1.0\ \mathrm{g} = 1.5\times10^{-6} = 1.5\ \mathrm{ppm}$. At this level the impurity is at the edge of what routine chromatography can quantify, so a purge argument showing that the reagent is removed by subsequent steps is usually the better control strategy.
:::
:::

::: exercise Adiabatic temperature rise {level=1 check="83"}
A reaction with $\Delta_\mathrm{r}H = -75\ \mathrm{kJ\,mol^{-1}}$ is run at $2.0\ \mathrm{mol\,dm^{-3}}$ in a mixture of density $1.0\ \mathrm{kg\,dm^{-3}}$ and specific heat capacity $1.8\ \mathrm{kJ\,kg^{-1}\,K^{-1}}$. Calculate the adiabatic temperature rise. (Enter $\Delta T_\mathrm{ad}$ in K to two significant figures.)
::: solution
By [[#eq-dtad]], $\Delta T_\mathrm{ad} = (75)(2.0)/[(1.0)(1.8)] = 83\ \mathrm{K}$. Starting from $20\ \mathrm{^\circ C}$ the mixture would reach about $103\ \mathrm{^\circ C}$ with no cooling, so the solvent's boiling point and any decomposition onset must lie well above that, or the accumulation of reagent must be kept small by dose control.
:::
:::

::: exercise Powering a trial {level=2 check="393"}
A continuous outcome has standard deviation $1.0$ unit. Calculate the number of participants required per arm to detect a difference of $0.20$ units with $80\ \%$ power at a two-sided $\alpha = 0.05$. (Enter the number per arm, rounded up to an integer.)
::: solution
By [[#eq-power]] with the constant $2(1.960 + 0.8416)^2 = 15.70$: $n = 15.70(1.0/0.20)^2 = 15.70 \times 25 = 392.5$, so $393$ per arm and $786$ in total, before any allowance for dropout. Detecting half the effect costs four times the trial.
:::
:::

::: exercise Probability of success through the phases {level=2 check="9.6"}
Using the transition probabilities quoted in the introduction — $63\ \%$ from phase 1 to phase 2, $31\ \%$ from phase 2 to phase 3, $58\ \%$ from phase 3 to submission and $85\ \%$ from submission to approval — calculate the overall probability that a compound entering phase 1 is approved. (Enter the probability as a percentage to two significant figures.)
::: solution
$0.63 \times 0.31 \times 0.58 \times 0.85 = 0.096$, that is $9.6\ \%$. Two things follow. A portfolio needs of the order of ten clinical candidates per approval, which sets the scale of discovery output required; and because the phase 2 transition is the worst of the four, the greatest return on effort is in testing the biological hypothesis earlier and more cheaply — with a biomarker, a target-engagement measurement, or human genetic evidence for the target before the programme starts.
:::
:::

::: exercise Unbound exposure margin {level=2 check="4.0"}
At its NOAEL a compound reaches $\mathrm{AUC} = 200\ \mu\mathrm{mol\,dm^{-3}\,h}$ in the dog, where the unbound fraction in plasma is $0.020$. The predicted human exposure at the efficacious dose is $\mathrm{AUC} = 10\ \mu\mathrm{mol\,dm^{-3}\,h}$, with an unbound fraction of $0.10$. Calculate the margin on total and on unbound exposure. (Enter the unbound margin to two significant figures.)
::: solution
Total exposure margin, by [[#eq-margin]], $= 200/10 = 20$. Unbound exposures are $200 \times 0.020 = 4.0$ and $10 \times 0.10 = 1.0\ \mu\mathrm{mol\,dm^{-3}\,h}$, so the unbound margin is $4.0/1.0 = 4.0$ — five times worse than the total-concentration figure, because the dog binds the compound more tightly. Since only unbound drug reaches the target and the off-targets, the unbound margin is the one to act on; ignoring protein binding differences between species is a classic way to overestimate a safety position.
:::
:::

::: exercise Process mass intensity and where the mass goes {level=3 check="87"}
A step produces $12\ \mathrm{kg}$ of isolated product from $9.0\ \mathrm{kg}$ of a starting material of molar mass $180\ \mathrm{g\,mol^{-1}}$, $6.5\ \mathrm{kg}$ of reagents, $900\ \mathrm{kg}$ of organic solvents, $120\ \mathrm{kg}$ of water for washes and $8.0\ \mathrm{kg}$ of other process materials. The product has molar mass $260\ \mathrm{g\,mol^{-1}}$ and the reaction consumes one equivalent each of the starting material ($180\ \mathrm{g\,mol^{-1}}$) and a reagent ($115\ \mathrm{g\,mol^{-1}}$), releasing a by-product. (a) Calculate the PMI and the E factor. (b) Calculate the atom economy. (c) Reconcile the two numbers and say which change would most reduce the environmental footprint. (Enter the PMI to two significant figures.)
::: hint
PMI counts everything that enters the process per unit mass of product; atom economy counts only stoichiometric molar masses.
:::
::: solution
(a) Total mass in $= 9.0 + 6.5 + 900 + 120 + 8.0 = 1043.5\ \mathrm{kg}$, so by [[#eq-pmi]]
$$
\mathrm{PMI} = \frac{1043.5\ \mathrm{kg}}{12\ \mathrm{kg}} = 87\ \mathrm{kg\,kg^{-1}},
$$
and the E factor is $\mathrm{PMI} - 1 = 86\ \mathrm{kg}$ of waste per kg of product.

(b) By [[#eq-ae]], $\mathrm{AE} = 260/(180 + 115) = 260/295 = 88\ \%$ — a good reaction by that measure, the $12\ \%$ lost being the by-product.

(c) The two numbers disagree because they measure different things: the *chemistry* wastes almost no atoms, while the *process* uses $1020\ \mathrm{kg}$ of solvent and water per $12\ \mathrm{kg}$ of product, which is $98\ \%$ of the mass. Improving the atom economy of this step could save at most a few kilograms; halving the solvent load would save $450\ \mathrm{kg}$ per batch. The levers are therefore concentration (which the exotherm of [[#ex-exotherm]] may limit), replacing chromatography with crystallisation, telescoping steps so that intermediates are not isolated and re-dissolved, and recovering and reusing the solvent — the last being the single largest contributor to reducing PMI in practice ([[green-chemistry/green-metrics]]).
:::
:::

::: exercise Designing a step to be safe at scale {level=3}
A step with $\Delta_\mathrm{r}H = -220\ \mathrm{kJ\,mol^{-1}}$ is to be run at $1.5\ \mathrm{mol\,dm^{-3}}$ in a solvent boiling at $65\ \mathrm{^\circ C}$, starting at $10\ \mathrm{^\circ C}$; the mixture has $\rho c_p = 1.7\ \mathrm{kJ\,dm^{-3}\,K^{-1}}$, and differential scanning calorimetry shows an exothermic decomposition beginning at $140\ \mathrm{^\circ C}$. (a) Calculate the adiabatic temperature rise and the maximum temperature of the synthesis reaction. (b) Assess the hazard: what happens if cooling is lost halfway through the addition, and what if it is lost at the end with all reagent accumulated? (c) Propose three changes, with the arithmetic for each, that would make the step acceptable, and state the cost of each.
::: hint
Use [[#eq-dtad]]; "accumulation" means the fraction of added reagent that has not yet reacted, and the temperature rise available is proportional to it.
:::
::: solution
(a) $\Delta T_\mathrm{ad} = (220)(1.5)/1.7 = 194\ \mathrm{K}$, so from $10\ \mathrm{^\circ C}$ the maximum temperature of the synthesis reaction is $204\ \mathrm{^\circ C}$ if all the reagent is present and unreacted. That is above both the boiling point ($65\ \mathrm{^\circ C}$) and the decomposition onset ($140\ \mathrm{^\circ C}$), which is the worst of the standard categories: a loss of cooling could boil the solvent and then initiate a decomposition whose own energy is not included in the $194\ \mathrm{K}$.

(b) If cooling is lost when half the reagent has been added and the reaction is fast, the unreacted accumulation is small — say $10\ \%$ of the charge — and the rise is $0.10 \times 194 \times (\text{fraction of batch volume present})$, of order $10\ \mathrm{K}$: the batch warms but stays below boiling, and the addition can be stopped. If instead the reaction is *slow* and all the reagent accumulates, the full $194\ \mathrm{K}$ is available: the mixture boils within minutes, pressurises, and may reach decomposition. The hazard is therefore a property of accumulation, not of the enthalpy alone, which is why the measurement that matters is a reaction calorimetry trace showing how much heat is still unreleased at each moment.

(c) Three changes. **Dilute to $0.5\ \mathrm{mol\,dm^{-3}}$**: $\Delta T_\mathrm{ad} = (220)(0.5)/1.7 = 65\ \mathrm{K}$, maximum temperature $75\ \mathrm{^\circ C}$ — above boiling, so the solvent would still reflux, but far below decomposition; the cost is a threefold rise in PMI and reactor occupancy. **Change to a higher-boiling solvent with a larger heat capacity**, raising the boiling point above the maximum temperature so that the batch cannot vent, and leaving a margin to $140\ \mathrm{^\circ C}$; the cost is a new solvent to remove, possibly a new crystallisation and a new impurity profile. **Run the step in continuous flow**: with a residence volume of a few hundred millilitres the inventory of unreacted reagent at any instant is a hundredth of a batch, the surface-to-volume ratio of a narrow tube is two or three orders of magnitude greater than a reactor's, and the adiabatic figure becomes irrelevant; the cost is development time, equipment and a different regulatory description of the process. A fourth option, dose control with interlocks and a quench tank, is cheapest and is what is usually done alongside one of the above. Note that in every case the molecule is unchanged: process safety is engineering applied to chemistry, and the chemist's contribution is to supply a step whose heat and accumulation are known.
:::
:::

::: exercise What the attrition numbers imply about discovery {level=3}
(a) Using the phase transition probabilities of the introduction, calculate how many compounds must enter phase 1 for an expected two approvals, and state the assumptions. (b) Suppose a change in candidate selection — better physical properties, better target validation — raises the phase 2 transition from $31\ \%$ to $40\ \%$ and leaves the others unchanged. By what factor does the overall probability improve, and how many fewer clinical candidates are needed per approval? (c) Phase 3 trials dominate cost. If a programme's cost is dominated by phase 3 and the probability of reaching phase 3 is unchanged, does improving the phase 2 transition reduce or increase the expected cost per approval? Explain carefully. (d) What does this analysis say about where chemistry should spend its effort?
::: solution
(a) The per-compound probability is $0.63 \times 0.31 \times 0.58 \times 0.85 = 0.0963$, so the expected number of approvals from $N$ entrants is $0.0963N$, and $N = 2/0.0963 = 21$ compounds. The assumptions are that the probabilities are independent and identical across compounds — which they are not: they are averages over therapeutic areas, modalities and companies, and a portfolio of well-validated targets in a well-understood area has a quite different profile from a first-in-class portfolio.

(b) The new probability is $0.63 \times 0.40 \times 0.58 \times 0.85 = 0.124$, a factor of $1.29$ better, so the number of clinical candidates per approval falls from $10.4$ to $8.1$ — about two fewer.

(c) It *reduces* expected cost per approval, and the reasoning has to be done per approval rather than per compound. Raising the phase 2 transition means more compounds reach phase 3, so total phase 3 spending rises; but the extra phase 3 entrants are, by hypothesis, compounds with genuine phase 2 effects, so more of them succeed. Dividing total cost by the number of approvals, the cost per approval falls because the denominator grows at least as fast as the numerator — provided the improvement is real selection and not merely a relaxed phase 2 criterion. If instead the transition rose because the phase 2 bar was lowered, phase 3 spending would rise with no increase in approvals and the cost per approval would rise: the same statistic, two opposite meanings, distinguishable only by knowing what caused it.

(d) It says that effort spent making a *better* candidate is worth more than effort spent making *more* candidates, because the dominant losses are downstream and are inherited from decisions made upstream. Concretely: validate the target before optimising against it ([[medicinal-chemistry/drug-targets#algo-validation]]); keep lipophilicity and size low and efficiency metrics high, since they correlate with both attrition and toxicity; establish human pharmacokinetic prediction and a target-engagement biomarker before phase 2; and solve solubility, solid form and route in the chemistry rather than deferring them to formulation and process. None of this is a guarantee — the biology may simply be wrong, which is what the $31\ \%$ mostly measures — but it is where chemistry has leverage.
:::
:::
