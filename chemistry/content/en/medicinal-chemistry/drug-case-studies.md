Four classes of medicine, found over the course of a century by four quite different routes, between them make most of the arguments medicinal chemistry has to offer. The β-lactam antibiotics came from a mould, and their chemistry — a strained amide that acylates an enzyme — was understood only after they were in use. The ACE inhibitors were designed on a model of an enzyme nobody had crystallised, from a peptide in snake venom. The statins came from a fungal metabolite that happened to carry a copy of part of the substrate, and were then rebuilt by total synthesis. The kinase inhibitors were made against a target family so uniform that selectivity looked impossible, and are now the best worked example of designed selectivity in the subject.

This chapter follows each class from its first compound to its current members, and asks the same questions throughout: what does the drug mimic, which interactions earn its affinity, why was the structure changed at each step, and which property — potency, selectivity, stability, absorption or resistance — was being bought. The tools are those of the preceding chapters: the binding free energies of [[medicinal-chemistry/drug-binding]], the occupancy and inactivation kinetics of [[medicinal-chemistry/drug-targets]], the ADME reasoning of [[medicinal-chemistry/pharmacokinetics]], the structural moves of [[medicinal-chemistry/structure-activity]] and the structures of [[medicinal-chemistry/structure-based-design]]. The enzymology is that of [[biochemistry/enzymes]]. Only named strategies are given for syntheses, never routes; drug names illustrate chemistry, and nothing here is medical advice.

## β-Lactam antibiotics: a strained amide that acylates its target

### From a mould to a chemical class

Alexander Fleming noticed in 1928 that a *Penicillium* colony contaminating a plate of staphylococci was surrounded by a clear zone, and that broth from the mould inhibited growth at great dilution. He could not purify the active substance, and the work lay almost unused for a decade. In 1940 and 1941 Howard Florey, Ernst Chain, Norman Heatley, Edward Abraham and their colleagues in Oxford concentrated it, showed that it cured infected mice and then treated patients; wartime production in the United States followed. The structure was the point of contention: Chain proposed a β-lactam — a four-membered cyclic amide — fused to a thiazolidine ring, Robert Robinson preferred a tricyclic thiazolidine–oxazolone, and the question was settled in favour of the β-lactam by Dorothy Hodgkin's X-ray analysis, completed in 1945.

Benzylpenicillin (penicillin G) is that bicyclic system — the fused β-lactam and thiazolidine of the **penam** skeleton — carrying a carboxylic acid on the thiazolidine and a phenylacetamido group on the ring carbon next to the β-lactam carbonyl. Three features of this small molecule do all the work:

1. **A strained, reactive amide.** In an ordinary amide the nitrogen's lone pair is delocalised into the carbonyl, which makes the group planar, shortens the C–N bond and makes the carbonyl carbon a poor electrophile. In a β-lactam the four-membered ring forces the nitrogen towards pyramidal geometry and the amide out of planarity, so that delocalisation is reduced. The carbonyl therefore behaves much more like a ketone or an ester than like an amide: in the infrared the β-lactam C=O of a penicillin absorbs near $1770\ \mathrm{cm^{-1}}$, against $1650$–$1690\ \mathrm{cm^{-1}}$ for a normal secondary amide ([[spectroscopy/vibrational-spectroscopy]]). The bicyclic fusion, which fixes the nitrogen in a bridged position, makes penicillins more strained and more reactive than a simple monocyclic β-lactam.
2. **A carboxylate.** Ionised at physiological pH, it is required for activity and anchors the molecule in the enzyme's site.
3. **A variable acyl side chain**, the one part of the molecule that can be changed freely, and the handle on the whole structure–activity relationship of the class.

### What penicillin mimics

Bacteria enclose themselves in a peptidoglycan sacculus: glycan chains of alternating *N*-acetylglucosamine and *N*-acetylmuramic acid, cross-linked through short peptide stems that end, before cross-linking, in the unusual sequence …-D-Ala-D-Ala. The last step of wall synthesis is a transpeptidation: a **transpeptidase** (one of the penicillin-binding proteins, PBPs) attacks the penultimate D-alanine's carbonyl with an active-site serine, expelling the terminal D-alanine and forming an acyl-enzyme, which is then captured by an amine on a neighbouring stem to make the cross-link. The chemistry is that of the serine hydrolases ([[biochemistry/enzymes#algo-serine]]): a covalent acyl-enzyme intermediate, formed and then hydrolysed or transferred.

In 1965 Donald Tipper and Jack Strominger proposed the explanation that still stands: **penicillin is a structural analogue of the acyl-D-Ala-D-Ala terminus**, with the strained β-lactam carbonyl in the position of the scissile amide. The serine attacks it, the ring opens, and the enzyme is left acylated on a penicilloyl group — but now the leaving group has not left, because it is part of the same molecule, and the resulting ester is hydrolysed only extremely slowly. The transpeptidase is a serine enzyme that has been tricked into forming an acyl-enzyme it cannot clear. Cross-linking stops, wall synthesis continues unbalanced, and growing bacteria lyse.

::: definition Mechanism-based irreversible inhibition and the penicilloyl enzyme {#def-mechanism}
A **mechanism-based** (or **suicide**) inhibitor is a substrate analogue that the target enzyme's own catalytic machinery converts into a species that reacts with the enzyme, forming a covalent adduct and inactivating it. Its inhibition is therefore kinetically irreversible, and from [[medicinal-chemistry/drug-targets#prop-inactivation]] its potency is described not by a single $K_\mathrm{I}$ but by the pair $(K_\mathrm{I}, k_\mathrm{inact})$, or at low inhibitor concentration by the second-order **inactivation efficiency**
$$
k_\mathrm{eff} = \frac{k_\mathrm{inact}}{K_\mathrm{I}}, \qquad k_\mathrm{obs} \approx k_\mathrm{eff}[\mathrm{I}] \quad (\,[\mathrm{I}] \ll K_\mathrm{I}\,).
$$ {#eq-keff}
For a β-lactam acting on a transpeptidase, $K_\mathrm{I}$ measures recognition of the penam as a D-Ala-D-Ala mimic and $k_\mathrm{inact}$ the rate of ring opening by the active-site serine; the adduct, a penicilloyl ester of that serine, is hydrolysed with a half-life of hours to days, which on the timescale of a bacterial generation is permanent. The description assumes inhibitor in excess over enzyme and a rapid pre-equilibrium.
:::

::: example Inactivation kinetics of a transpeptidase {#ex-keff}
For an illustrative penicillin–PBP pair, $K_\mathrm{I} = 50\ \mu\mathrm{mol\,dm^{-3}}$ and $k_\mathrm{inact} = 0.20\ \mathrm{s^{-1}}$. Calculate the inactivation efficiency, and the time needed to inactivate 99 % of the enzyme at a free drug concentration of $2.0\ \mu\mathrm{mol\,dm^{-3}}$.
::: solution
By [[#eq-keff]],
$$
k_\mathrm{eff} = \frac{0.20\ \mathrm{s^{-1}}}{5.0\times10^{-5}\ \mathrm{mol\,dm^{-3}}} = 4.0\times10^{3}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}.
$$
At $[\mathrm{I}] = 2.0\ \mu\mathrm{mol\,dm^{-3}}$, which is well below $K_\mathrm{I}$, [[medicinal-chemistry/drug-targets#eq-kobs]] gives
$$
k_\mathrm{obs} = \frac{(0.20\ \mathrm{s^{-1}})(2.0)}{50 + 2.0} = 7.69\times10^{-3}\ \mathrm{s^{-1}},
$$
and 99 % inactivation needs $t = \ln(100)/k_\mathrm{obs} = 4.605/7.69\times10^{-3} = 599\ \mathrm{s}$, about $10\ \mathrm{min}$.

Two conclusions follow. A β-lactam does not need high affinity: $K_\mathrm{I}$ is micromolar, yet the enzyme is dead within minutes, because every encounter that proceeds to ring opening removes a molecule of enzyme permanently — covalent inhibitors are judged by $k_\mathrm{inact}/K_\mathrm{I}$, not by affinity. And the duration of the effect is set by the bacterium's resynthesis of PBPs and by its growth, not by the drug's residence time, which is why β-lactams with plasma half-lives under an hour are useful and why they act only on growing cells.
:::
:::

::: widget plot
f: 100*exp(-k*c/(K + c)*x); 100*exp(-k*x)
x: 0, 20
y: 0, 105
sliders: c=2:0.2:50:0.2; K=50:5:200:1; k=0.2:0.02:1:0.01
labels: \text{active transpeptidase (\%)}; \text{limit } [\mathrm{I}] \gg K_\mathrm{I}
caption: Active transpeptidase remaining against time $x$ in minutes for a β-lactam of [[#ex-keff]], with $c = [\mathrm{I}]$ and $K = K_\mathrm{I}$ in $\mu\mathrm{mol\,dm^{-3}}$ and $k = k_\mathrm{inact}$ in $\mathrm{min^{-1}}$. Because the inhibition is covalent, the curve falls to zero at any concentration; raising $c$ only brings it forward, up to the ceiling set by the chemical step. Lowering $K$ at fixed $c$ — better recognition of the penam as a D-Ala-D-Ala mimic — has the same effect as raising the dose.
:::

### 6-APA and the rebuilding of the class

Fermentation gives whichever penicillin the mould's side-chain precursor dictates, which for most of the 1940s and 1950s meant penicillin G and, with a different feed, the acid-stable, orally absorbable penicillin V (phenoxymethylpenicillin). The class became designable in 1959, when Frank Batchelor, Frank Doyle, John Nayler and George Rolinson at Beecham isolated **6-aminopenicillanic acid (6-APA)** — the bicyclic nucleus with a free amine in place of the acyl side chain — from fermentation broths, and showed that it could be acylated at will. (Industrially the nucleus is now obtained by enzymatic deacylation of penicillin G with a penicillin acylase, a green-chemistry case study in its own right: [[green-chemistry/chemical-industry]].) Semi-synthesis from 6-APA converts a natural product into a scaffold whose single variable position can be explored systematically — the ideal situation for the SAR methods of [[medicinal-chemistry/structure-activity]], since everything but the side chain is held fixed.

What the side chain had to buy is a list of liabilities, and the class answered them one at a time.

| problem | structural answer | example |
|---|---|---|
| acid-labile in the stomach | electron-withdrawing group next to the carbonyl, lowering the side-chain amide's nucleophilicity towards the β-lactam | penicillin V (phenoxymethyl), ampicillin (α-amino) |
| hydrolysis by staphylococcal β-lactamase | steric shielding of the β-lactam by a bulky *ortho*-disubstituted aryl side chain | methicillin (2,6-dimethoxyphenyl), then the isoxazolyl penicillins |
| no activity against Gram-negative bacteria, whose outer membrane admits only small, polar molecules through porins | polar, ionisable side chain | ampicillin (1961), then amoxicillin with an added phenol |
| *Pseudomonas* | an extra anionic group | the carboxy- and ureidopenicillins |

Each of these is a recognisable medicinal-chemistry move: an electronic change to protect a reactive centre, a steric change to exclude an enzyme, and a polarity change to cross a barrier. Note that the first two act on the drug's *chemistry* rather than on its binding, which is unusual: in most classes the side chain is tuned for affinity, while in the penicillins it is tuned largely for survival.

The **cephalosporins** came from a second mould. Giuseppe Brotzu isolated *Cephalosporium acremonium* from seawater near a Sardinian sewage outfall in 1945; Edward Abraham and Guy Newton, in Oxford, purified cephalosporin C and determined its structure — a β-lactam fused to a six-membered dihydrothiazine, the **cepham** skeleton — by 1961. The six-membered ring makes the system less strained than a penam and so less reactive, but the ring carries a double bond conjugated with the β-lactam nitrogen, which restores some of the amide's susceptibility, and the methylene at C-3 can bear a leaving group that departs as the ring opens. Semi-synthesis from 7-aminocephalosporanic acid (7-ACA) gives two variable positions instead of one, and the generations of cephalosporins are the result: broadened Gram-negative activity, greater β-lactamase stability, and in some members the aminothiazolyl oxime side chain that resists many lactamases.

::: warning What "β-lactam allergy", strain and reactivity do and do not explain {#warn-lactam}
- **Reactivity is not the same as potency.** A β-lactam that opens readily in water is not a better antibiotic; it is a less stable one. The useful compounds are those that are opened quickly *by the enzyme* and slowly by everything else, which is a selectivity requirement on $k_\mathrm{inact}/K_\mathrm{I}$ relative to the rate of plain hydrolysis.
- **Strain is not the whole explanation.** Amide pyramidalisation and loss of resonance account for much of the β-lactam's electrophilicity, but the enzyme does most of the work: a penicillin in buffer at neutral pH survives for many hours, and acylates a PBP in minutes.
- **Resistance is mostly enzymatic, not a change in the target.** The dominant mechanism in Gram-negative bacteria is hydrolysis of the drug by a β-lactamase before it reaches a PBP, with reduced porin permeability and efflux as aggravating factors; altered PBPs (as in methicillin-resistant staphylococci and in penicillin-resistant pneumococci) are the main target-based route.
- Hypersensitivity to β-lactams involves the penicilloyl adduct formed with host proteins, not the intact drug's pharmacology; it is an immunological matter outside the chemistry of this chapter and not a subject for self-diagnosis.
:::

### β-Lactamases, and inhibiting them

A β-lactamase is, in the commonest class, another serine enzyme that acylates itself on the β-lactam exactly as a PBP does — and then, unlike a PBP, hydrolyses the adduct efficiently and turns over. The two activities are mechanistically the same reaction with different second steps, which is why a molecule can be found that is a good substrate for the lactamase and a poor one for its own deacylation.

**Clavulanic acid**, isolated from *Streptomyces clavuligerus* and reported in 1976, is such a molecule: an oxapenam with no useful antibacterial activity of its own, which the lactamase opens and which then rearranges within the active site into species that acylate the enzyme irreversibly — a mechanism-based inhibitor of the resistance enzyme rather than of the target. Combined with amoxicillin (as co-amoxiclav, introduced in the early 1980s) it restores the activity of the partner drug: a **combination designed against a resistance mechanism**, the same idea as the pharmacokinetic boosting of [[medicinal-chemistry/structure-based-design]] but aimed at a bacterial enzyme. The penicillanic acid sulfones (sulbactam, tazobactam) work similarly; the later diazabicyclooctanes (avibactam) and the boronic acid vaborbactam are not β-lactams at all, but reversible covalent inhibitors that acylate the lactamase serine and then slowly release it, an elegant use of the reversible-covalent idea.

The remaining members fill out the chemical possibilities. The **carbapenems** replace the penam sulfur by carbon and add a double bond, with a *trans*-oriented hydroxyethyl side chain that hinders hydrolysis by most serine lactamases; thienamycin, found at Merck in 1976, was too unstable to develop, and imipenem is its *N*-formimidoyl derivative. The **monobactams** (aztreonam) show that the fused second ring is not essential: a monocyclic β-lactam activated by an *N*-sulfonate suffices. Since the 1990s the problem has shifted to metallo-β-lactamases, which hydrolyse the ring with a zinc-bound hydroxide and are untouched by the serine-directed inhibitors — a mechanism-based inhibitor is only as general as the mechanism it exploits.

::: example From MIC to molecules {#ex-mic}
The minimum inhibitory concentration (MIC) of amoxicillin ($M = 365.4\ \mathrm{g\,mol^{-1}}$) against a susceptible organism is reported, in the convention of microbiology, as $0.5\ \mathrm{mg\,dm^{-3}}$. Express it as a molar concentration and compare it with the $K_\mathrm{I} = 50\ \mu\mathrm{mol\,dm^{-3}}$ of [[#ex-keff]]. What does the comparison tell us about how a β-lactam works?
::: solution
$$
c = \frac{0.5\ \mathrm{mg\,dm^{-3}}}{365.4\ \mathrm{g\,mol^{-1}}} = \frac{5.0\times10^{-4}\ \mathrm{g\,dm^{-3}}}{365.4\ \mathrm{g\,mol^{-1}}} = 1.37\times10^{-6}\ \mathrm{mol\,dm^{-3}} = 1.4\ \mu\mathrm{mol\,dm^{-3}}.
$$
The MIC is thus about $1/36$ of $K_\mathrm{I}$. A reversible inhibitor at $K_\mathrm{I}/36$ would occupy only $[\mathrm{I}]/(K_\mathrm{I}+[\mathrm{I}]) = 2.7\ \%$ of its target ([[medicinal-chemistry/drug-targets#eq-occupancy]]) and do essentially nothing. The β-lactam is effective there because occupancy is not what matters: given hours of exposure, a small steady concentration accumulates covalent adducts until the PBP pool is depleted. This is the general reason covalent drugs can be dosed below the apparent $K_\mathrm{I}$ of their first step, and also the reason their effects must be judged over time rather than at equilibrium.

Note the convention: MICs are quoted in $\mathrm{mg\,dm^{-3}}$, so comparing two drugs by MIC compares them per unit mass, not per molecule.
:::
:::

## ACE inhibitors: a designed series without a structure

### Captopril, and what it cost

The design of captopril was told in [[medicinal-chemistry/structure-based-design]]: a snake-venom peptide showed that angiotensin-converting enzyme could be inhibited; the structure of the homologous zinc carboxypeptidase A, with Byers and Wolfenden's by-product analogues, supplied a model of the site; succinyl-L-proline was the first weak lead; a methyl group mimicking the substrate's penultimate side chain and the exchange of a zinc-binding carboxylate for a **thiol** — a far better ligand for Zn(II), as the Irving–Williams and hard–soft arguments of [[coordination-chemistry/complex-stability]] predict — gave an inhibitor with $\mathrm{IC_{50}} \approx 23\ \mathrm{nmol\,dm^{-3}}$, published by David Cushman and Miguel Ondetti in 1977 and approved in 1981.

The thiol, however, was a liability as well as the source of the potency. A free thiol oxidises, forms disulfides with plasma proteins and glutathione, and is widely blamed for the skin rashes and taste disturbance seen with captopril. It also shortens the duration of action. The obvious question was whether the $17\ \mathrm{kJ\,mol^{-1}}$ that the thiol contributed could be recovered from somewhere else.

### Enalapril and lisinopril: buying affinity elsewhere, and a prodrug

The answer, from Merck's group (Arthur Patchett and colleagues, reported in 1980), was to go back to a carboxylate on the zinc and pay for it with a longer molecule that reaches further along the substrate's binding groove. Enalaprilat is a *N*-carboxyalkyl dipeptide: the proline of captopril is kept, the alanine-like residue is kept, and a phenylpropyl chain extends from the carbon bearing the zinc-binding carboxylate into the hydrophobic subsite that would hold the substrate's phenylalanine. The extra binding more than compensates for the weaker metal ligand, and the compound is at least as potent as captopril while containing no sulfur.

::: example Trading a metal ligand for a hydrophobic contact {#ex-trade}
In an illustrative ACE series run under identical conditions, a thiol inhibitor has $\mathrm{IC_{50}} = 23\ \mathrm{nmol\,dm^{-3}}$; replacing the thiol by a carboxylate, with nothing else changed, gives $\mathrm{IC_{50}} = 4.6\ \mu\mathrm{mol\,dm^{-3}}$; adding a 3-phenylpropyl group to the carboxylate compound gives $\mathrm{IC_{50}} = 1.2\ \mathrm{nmol\,dm^{-3}}$. Analyse the series in free-energy terms at $298\ \mathrm{K}$ and comment on additivity.
::: solution
All three are competitive inhibitors of the same enzyme assayed identically, so the Cheng–Prusoff factor cancels in every ratio ([[biochemistry/enzymes#eq-cheng]]) and $\Delta\Delta G = -RT\ln 10\,\Delta\mathrm{pIC_{50}} = -5.708\,\Delta\mathrm{pIC_{50}}\ \mathrm{kJ\,mol^{-1}}$.

The $\mathrm{pIC_{50}}$ values are $7.64$, $5.34$ and $8.92$. Replacing SH by $\mathrm{COO^-}$ costs $\Delta\mathrm{pIC_{50}} = -2.30$, that is $+13.1\ \mathrm{kJ\,mol^{-1}}$ of binding free energy lost — the price of a poorer ligand for Zn(II) in a site built around it. Adding the phenylpropyl group then gains $\Delta\mathrm{pIC_{50}} = +3.58$, or $-20.4\ \mathrm{kJ\,mol^{-1}}$, so the net change over the two steps is $-7.3\ \mathrm{kJ\,mol^{-1}}$: a twentyfold improvement on the thiol compound, with the problematic group gone.

The phenylpropyl group's $20.4\ \mathrm{kJ\,mol^{-1}}$ over nine added heavy atoms is a group efficiency of $2.3\ \mathrm{kJ\,mol^{-1}}$ per atom ([[medicinal-chemistry/structure-based-design#eq-ge]]) — high, and achievable only because the group was aimed at a subsite the substrate itself uses. Additivity is being *assumed*: the two changes are treated as independent because they address different subsites, and that is testable only by making all four compounds of the matched pair ([[medicinal-chemistry/structure-activity#eq-freewilson]]).
:::
:::

Enalaprilat, a dicarboxylic acid with a secondary amine, is too polar to be absorbed well from the gut: two ionised carboxylates at intestinal pH give a very low $\log D$ and a high polar surface area, in breach of the reasoning of [[medicinal-chemistry/pharmacokinetics#def-ro5]]. The solution is a **prodrug**: enalapril is the ethyl ester of the distal carboxylate, absorbed far better and hydrolysed by hepatic esterases to the active diacid. This is the standard use of an ester prodrug — mask one ionisable group, regain it by ubiquitous enzymatic hydrolysis after absorption — and the same idea as oseltamivir's ethyl ester. Lisinopril took the other route: it is a lysine analogue of enalaprilat, active as given, whose extra cationic side chain happens to leave it orally absorbable without masking. One class, therefore, contains three answers to the same absorption problem: accept the thiol and dose often (captopril), esterify (enalapril), or redesign until the diacid is absorbed (lisinopril).

The structure of human ACE was finally solved in 2003, by Ravi Acharya's group with lisinopril bound, more than twenty years after the first drug reached patients. It confirmed the essentials of Cushman and Ondetti's model — the catalytic zinc coordinated by two histidines and a glutamate, the inhibitor's carboxylate on the zinc, the proline carboxylate held by basic residues — and corrected the details: ACE is not simply "carboxypeptidase A with one more subsite", it has two homologous domains with different substrate preferences, and a chloride-dependent activity that the model could not have predicted. The lesson of the campaign is the one stated in the previous chapter: design needs a correct hypothesis about the site, and a homologue's structure can supply it, but what the model gets wrong is invisible until the real structure arrives.

## Statins: a fungal metabolite that carried half the substrate

### The target and the natural product

Cholesterol is made in the liver from acetyl-CoA by a long pathway whose committed, flux-controlling step is the reduction of (*S*)-3-hydroxy-3-methylglutaryl-CoA (HMG-CoA) to mevalonate by **HMG-CoA reductase**, with two molecules of NADPH ([[biochemistry/lipid-nitrogen-metabolism]]). The reduction goes in two hydride transfers: the first converts the thioester to a tetrahedral hemithioacetal, which collapses to the aldehyde mevaldehyde with loss of coenzyme A, and the second reduces that aldehyde to the primary alcohol of mevalonate. The substrate's HMG portion — a carboxylate, a tertiary alcohol and the carbon that becomes a $\mathrm{CH_2OH}$ — is held in a polar pocket, and the bulky CoA thioester extends out of it.

Akira Endo, at Sankyo, reasoned in the early 1970s that fungi, which make their own sterols, might also make inhibitors of sterol synthesis as chemical weapons, and screened thousands of culture broths for inhibition of cholesterol synthesis in rat-liver preparations. In 1976 he reported **ML-236B** (compactin, later called mevastatin) from *Penicillium citrinum*; the same compound was isolated independently in Britain as an antifungal metabolite. **Lovastatin** (mevinolin, identical to the monacolin K of red yeast rice) was found a few years later at Merck in *Aspergillus terreus*, and was approved in 1987 as the first statin in clinical use.

Both are made of two parts. One is a bulky lipophilic hexahydronaphthalene (decalin) bearing an ester side chain. The other is a β-hydroxy-δ-lactone which, hydrolysed, becomes a **3,5-dihydroxy acid** — and that fragment is a mimic of the substrate's HMG group, with the carboxylate in the place of the substrate's carboxylate and the two hydroxyls in the place of the tertiary alcohol and of the carbon being reduced. The natural product, in other words, arrived carrying a copy of half the substrate, which is what makes the class a textbook case: the hard part of a medicinal-chemistry campaign, finding the recognition element, had been done by a mould.

::: definition The statin pharmacophore {#def-statin}
Every statin consists of
1. a **3,5-dihydroxy (or 3-hydroxy-5-oxo, or lactonised) carboxylic acid** with $(3R,5R)$ configuration, which occupies the HMG-binding pocket of HMG-CoA reductase and provides most of the polar recognition;
2. a **two- to three-carbon linker**, in the synthetic statins usually an (*E*)-alkene or an ethylene bridge, fixing the distance and orientation between the two halves; and
3. a **bulky lipophilic group** — a decalin in the fungal compounds, a substituted pyrrole, indole, pyrimidine or quinoline in the synthetic ones, almost always bearing a 4-fluorophenyl and an isopropyl substituent — which occupies a shallow hydrophobic groove formed next to the pocket, where the CoA portion of the substrate would be.

The dihydroxy acid is the **eutomer-defining** element: the $(3R,5R)$ diastereomer is active and its enantiomer is essentially inactive, so every synthetic statin requires stereocontrol at those two carbons ([[organic-synthesis/stereoselective-synthesis]]). The lipophilic group is where the series differ, and it sets potency, lipophilicity and therefore tissue distribution.
:::

Marc Istvan and Johann Deisenhofer's structures of the catalytic portion of human HMG-CoA reductase with six statins bound (*Science*, 2001) showed exactly this, and added one surprise: the hydrophobic groove the drugs occupy is not an empty pocket waiting in the apo enzyme but is created by a rearrangement of the protein's C-terminal residues, with part of the structure left disordered. The statins are **competitive inhibitors with respect to HMG-CoA** that bind a conformation the enzyme is able to adopt — conformational selection, as in the kinase story below — and they bind it with dissociation constants in the nanomolar to subnanomolar range, against a $K_\mathrm{M}$ for HMG-CoA of a few micromolar.

::: proposition Why a competitive inhibitor can beat the substrate by a factor of $10^3$–$10^4$ {#prop-vs}
For a competitive inhibitor the ratio of the substrate's Michaelis constant to the inhibitor's dissociation constant,
$$
\frac{K_\mathrm{M}}{K_\mathrm{I}} = \exp\!\left(\frac{-\Delta\Delta G}{RT}\right), \qquad \Delta\Delta G = \Delta_\mathrm{b}G^\circ(\mathrm{I}) - \Delta_\mathrm{b}G^\circ(\mathrm{S}),
$$ {#eq-vs}
measures how much more tightly the enzyme holds the drug than its own substrate, provided $K_\mathrm{M}$ may be read as a dissociation constant (true when $k_\mathrm{cat} \ll k_{-1}$: [[biochemistry/enzymes#warn-km]]). An inhibitor can exceed the substrate because it need not be turned over: the enzyme's affinity for a substrate is limited by the requirement that the complex react and the products leave, whereas an inhibitor may keep every favourable contact and add others — here, a lipophilic group filling a groove the substrate leaves empty. At $298\ \mathrm{K}$ a ratio of $10^{3}$ corresponds to $17.1\ \mathrm{kJ\,mol^{-1}}$ and $10^{4}$ to $22.8\ \mathrm{kJ\,mol^{-1}}$.
:::

::: proof Reading a ratio of constants as a free-energy difference
Both $K_\mathrm{M}$ (read as a dissociation constant) and $K_\mathrm{I}$ are dissociation constants of complexes with the same free enzyme, so by [[medicinal-chemistry/drug-binding#eq-dg]] each corresponds to a standard binding free energy, $\Delta_\mathrm{b}G^\circ = RT\ln(K/c^\circ)$. Subtracting, the standard-state terms cancel and $\Delta\Delta G = RT\ln(K_\mathrm{I}/K_\mathrm{M})$, which rearranges to [[#eq-vs]]. The step that needs care is the first: $K_\mathrm{M} = (k_{-1}+k_\mathrm{cat})/k_1$ exceeds the true dissociation constant $k_{-1}/k_1$ whenever catalysis is fast compared with substrate release, so for a rapidly turning-over enzyme the ratio $K_\mathrm{M}/K_\mathrm{I}$ overstates the drug's advantage. The honest comparison uses an independently measured substrate $K_\mathrm{d}$ where one is available.
:::

::: example Statin potency against the substrate {#ex-statin}
An assay of HMG-CoA reductase at $[\mathrm{S}] = 20\ \mu\mathrm{mol\,dm^{-3}}$, with $K_\mathrm{M}(\mathrm{HMG\text{-}CoA}) = 4.0\ \mu\mathrm{mol\,dm^{-3}}$, gives $\mathrm{IC_{50}} = 10\ \mathrm{nmol\,dm^{-3}}$ for a statin. Find $K_\mathrm{I}$, the ratio $K_\mathrm{M}/K_\mathrm{I}$ and the free-energy difference between drug and substrate binding at $298\ \mathrm{K}$. Then say what would happen to the reported $\mathrm{IC_{50}}$ if a second laboratory ran the same assay at $[\mathrm{S}] = 2.0\ \mu\mathrm{mol\,dm^{-3}}$.
::: solution
By Cheng–Prusoff for competitive inhibition ([[biochemistry/enzymes#eq-cheng]]),
$$
K_\mathrm{I} = \frac{\mathrm{IC_{50}}}{1 + [\mathrm{S}]/K_\mathrm{M}} = \frac{10\ \mathrm{nmol\,dm^{-3}}}{1 + 20/4.0} = \frac{10}{6.0} = 1.7\ \mathrm{nmol\,dm^{-3}}.
$$
Then $K_\mathrm{M}/K_\mathrm{I} = (4.0\times10^{-6})/(1.67\times10^{-9}) = 2.4\times10^{3}$, and by [[#eq-vs]]
$$
\Delta\Delta G = -RT\ln(2.4\times10^{3}) = -(2.479\ \mathrm{kJ\,mol^{-1}})(7.78) = -19.3\ \mathrm{kJ\,mol^{-1}}.
$$
The drug is held about $19\ \mathrm{kJ\,mol^{-1}}$ more tightly than the substrate — roughly what a well-fitted lipophilic group of a dozen heavy atoms is worth, which is where it comes from.

In the second laboratory, $\mathrm{IC_{50}} = K_\mathrm{I}(1 + 2.0/4.0) = 1.67 \times 1.5 = 2.5\ \mathrm{nmol\,dm^{-3}}$: a fourfold "improvement" produced entirely by changing the substrate concentration. $\mathrm{IC_{50}}$ values are comparable only within one assay, and the figure to publish is $K_\mathrm{I}$.
:::
:::

::: widget plot
f: 1/(1 + 10^x/(k*(1 + s))); 1/(1 + 10^x/k)
x: -1, 4
y: 0, 1.05
sliders: k=1.7:0.5:10:0.1; s=5:0:20:0.5
labels: \text{assay at } [\mathrm{S}] = s\,K_\mathrm{M}; \text{limit } [\mathrm{S}] \ll K_\mathrm{M}
hlines: 0.5
caption: Fractional activity of an enzyme against $x = \log_{10}([\mathrm{I}]/\mathrm{nmol\,dm^{-3}})$ for a competitive inhibitor of dissociation constant $k$ (in $\mathrm{nmol\,dm^{-3}}$) at a substrate concentration of $s$ times $K_\mathrm{M}$, as in [[#ex-statin]]. The two curves have the same shape; substrate only slides the curve to the right by $\log_{10}(1 + s)$. Set $s = 0$ and the curves coincide, which is the only condition under which $\mathrm{IC_{50}}$ equals $K_\mathrm{I}$.
:::

### Rebuilding the molecule

The class then developed along three lines, each a standard medicinal-chemistry manoeuvre.

**Semi-synthesis on the natural scaffold.** Simvastatin differs from lovastatin by one methyl group: the 2-methylbutyrate ester of the decalin becomes a 2,2-dimethylbutyrate. That single addition, made semi-synthetically from the fermentation product, raises potency about twofold — a quaternary carbon packing better against the hydrophobic groove, and the kind of change whose group efficiency is high because it adds one atom. Pravastatin went the other way: microbial hydroxylation of compactin adds a hydroxyl to the decalin and the lactone is supplied already opened, as the sodium salt of the dihydroxy acid. The compound is markedly more hydrophilic, which matters below.

**Total synthesis with a new core.** Once the pharmacophore of [[#def-statin]] was understood, the decalin could be replaced by anything presenting a similar lipophilic surface at the right distance from the dihydroxy acid. Fluvastatin (an indole) was the first fully synthetic statin; atorvastatin, built on a substituted pyrrole by Bruce Roth and colleagues at Parke-Davis and approved in 1996, and rosuvastatin, a pyrimidine whose methanesulfonamide adds a polar contact at the edge of the site, are the most potent members. Synthetic access also makes the stereochemistry controllable: the $(3R,5R)$ unit is installed by asymmetric catalysis or from a chiral building block, and the industrial routes to it showcase asymmetric reduction and enzymatic aldol chemistry ([[organic-synthesis/stereoselective-synthesis]]).

**Prodrug or not.** Lovastatin and simvastatin are given as the **lactone**, which is un-ionised, lipophilic and well absorbed, and is hydrolysed *in vivo* to the active hydroxy acid; the lactone is thus a prodrug, and the equilibrium between lactone and hydroxy acid (an intramolecular esterification, favourable at acid pH and reversed by esterases and by base) is part of the drug's pharmacology. The synthetic statins are given as hydroxy acid salts. Since the hydroxy acid is a carboxylic acid of $\mathrm{p}K_\mathrm{a}$ around $4.3$, it is almost entirely anionic at pH $7.4$ ([[medicinal-chemistry/pharmacokinetics#eq-logd-acid]]), and the more hydrophilic members depend on the hepatic uptake transporter OATP1B1 rather than on passive diffusion to enter liver cells — which concentrates them where their target is and is generally regarded as desirable, and makes them liable to transporter-based interactions rather than to the cytochrome-P450 interactions of the lipophilic lactones ([[medicinal-chemistry/pharmacokinetics#algo-p450]]).

The therapeutic logic completes the chemistry: inhibiting hepatic cholesterol synthesis causes liver cells to compensate by making more LDL receptors, which pull cholesterol-carrying particles out of the blood. The drug's measured effect is thus produced by a feedback loop, not by the inhibition itself — a reminder that the chain from occupancy to outcome is often long, as [[medicinal-chemistry/drug-binding#prop-operational]] puts in formal terms.

## Kinase inhibitors: designed selectivity in a conserved family

### The problem, in 2000

Protein kinases transfer the γ-phosphate of ATP to a serine, threonine or tyrosine of a substrate protein. Gerard Manning and colleagues counted 518 of them in the human genome in 2002, and they share one fold: a small N-terminal lobe of β sheet with a glycine-rich phosphate-binding loop and the αC helix, a large C-terminal lobe that is mostly helical, the ATP site in the cleft between them, a **hinge** region whose backbone makes the hydrogen bonds that adenine makes, a **gatekeeper** residue controlling access to a hydrophobic pocket behind the adenine site, a catalytic lysine and glutamate pair, and the **DFG** motif at the start of the activation loop. Most inhibitors must compete with ATP, whose concentration inside a cell is in the millimolar range while the enzymes' $K_\mathrm{M}$ for it is tens of micromolar. The prospect in 1990 of finding a molecule that bound one such site, hard enough to matter against that much ATP, and left the other 517 alone, was not encouraging; the natural-product kinase inhibitor staurosporine, which binds a large fraction of the family at nanomolar potency, looked like the family's verdict on specificity.

Two facts changed the picture. The first is quantitative and is the subject of the next result: potency against cellular ATP is a demanding but calculable requirement. The second is structural: kinases are **conformationally diverse** even though their folds are identical, and a molecule that requires an inactive conformation will only bind the kinases that readily adopt it.

::: proposition Apparent potency of an ATP-competitive inhibitor in a cell {#prop-atp}
For an inhibitor competitive with ATP, with dissociation constant $K_\mathrm{I}$ against a kinase whose Michaelis constant for ATP is $K_\mathrm{M}^\mathrm{ATP}$, the concentration producing half-inhibition at an ATP concentration $[\mathrm{ATP}]$ is
$$
\mathrm{IC_{50}} = K_\mathrm{I}\left(1 + \frac{[\mathrm{ATP}]}{K_\mathrm{M}^\mathrm{ATP}}\right),
$$ {#eq-atp}
the Cheng–Prusoff relation ([[biochemistry/enzymes#eq-cheng]]) with ATP as the substrate. Enzymatic assays are usually run at $[\mathrm{ATP}] \approx K_\mathrm{M}^\mathrm{ATP}$, where the bracket is $2$; a cell at $[\mathrm{ATP}] = 1\ \mathrm{mmol\,dm^{-3}}$ and $K_\mathrm{M}^\mathrm{ATP} = 20\ \mu\mathrm{mol\,dm^{-3}}$ makes it $51$. Two consequences: cellular potency is typically an order of magnitude or more weaker than the assay figure, and because $K_\mathrm{M}^\mathrm{ATP}$ varies by more than tenfold across the family, **a selectivity ratio measured as a ratio of $\mathrm{IC_{50}}$ values at fixed ATP is not a ratio of affinities**. The relation assumes simple competition, rapid equilibrium and no inhibitor depletion, and fails for covalent and slow-binding inhibitors.
:::

::: proof
Half-inhibition requires that the free-enzyme fraction available to substrate be halved. With substrate and inhibitor competing for the same site, the apparent Michaelis constant is $K_\mathrm{M}(1 + [\mathrm{I}]/K_\mathrm{I})$ ([[biochemistry/enzymes#prop-inhibition]]), so the rate is
$$
v = \frac{V_\mathrm{max}[\mathrm{S}]}{K_\mathrm{M}\left(1 + [\mathrm{I}]/K_\mathrm{I}\right) + [\mathrm{S}]}.
$$
Setting $v = v_0/2$, where $v_0 = V_\mathrm{max}[\mathrm{S}]/(K_\mathrm{M}+[\mathrm{S}])$, gives $K_\mathrm{M}(1+[\mathrm{I}]/K_\mathrm{I}) + [\mathrm{S}] = 2(K_\mathrm{M}+[\mathrm{S}])$, hence $[\mathrm{I}] = K_\mathrm{I}(1 + [\mathrm{S}]/K_\mathrm{M})$, which is [[#eq-atp]] with $\mathrm{S} = \mathrm{ATP}$. Nothing in the derivation is specific to kinases; what is specific is the size of $[\mathrm{S}]/K_\mathrm{M}$ in the cell.
:::

::: widget plot
f: 1 + x/k
x: 0, 5
y: 0, 350
sliders: k=0.02:0.005:0.2:0.005
vlines: 1
labels: \mathrm{IC_{50}}/K_\mathrm{I}
caption: The penalty factor $1 + [\mathrm{ATP}]/K_\mathrm{M}^\mathrm{ATP}$ of [[#eq-atp]] against the ATP concentration $x$ in $\mathrm{mmol\,dm^{-3}}$, with $k = K_\mathrm{M}^\mathrm{ATP}$ in $\mathrm{mmol\,dm^{-3}}$. The marked line is a typical intracellular ATP concentration. A kinase with $K_\mathrm{M}^\mathrm{ATP} = 20\ \mu\mathrm{mol\,dm^{-3}}$ costs an ATP-competitive inhibitor a factor of about $50$ there, one with $K_\mathrm{M}^\mathrm{ATP} = 200\ \mu\mathrm{mol\,dm^{-3}}$ only a factor of $6$: two kinases with identical $K_\mathrm{I}$ can differ almost tenfold in cellular potency for this reason alone.
:::

### Conformation as the source of selectivity

::: definition Types of kinase inhibitor {#def-types}
Inhibitors of protein kinases are classified by where and in which protein conformation they bind.

- **Type I** — bind the ATP site of the **active** (DFG-in, αC-in) conformation, making one to three hydrogen bonds to the hinge backbone where adenine binds. Highly potent, often less selective. Examples: gefitinib and erlotinib on EGFR, dasatinib on ABL and SRC.
- **Type II** — bind the ATP site of the **inactive DFG-out** conformation and extend through the gatekeeper into the allosteric pocket that the flipped DFG motif opens. Selectivity comes from which kinases adopt DFG-out and from the shape of the pocket it creates. Examples: imatinib and nilotinib on ABL, sorafenib on several kinases.
- **Type III** — bind an allosteric pocket **adjacent to** but not overlapping the ATP site, so they are not ATP-competitive and escape [[#eq-atp]] entirely. Example: trametinib on MEK1/2.
- **Type IV** — bind a site remote from the ATP cleft. Example: asciminib, which occupies the myristoyl-binding pocket of ABL and restores the autoinhibited conformation.
- **Covalent** — bind the ATP site and then form a bond, usually to a non-catalytic cysteine, with a mild electrophile such as an acrylamide. Examples: afatinib and osimertinib on EGFR Cys797, ibrutinib on BTK Cys481.

The classification is a statement about the protein's conformation as much as about the ligand, and a compound may be type I against one kinase and type II against another.
:::

Imatinib's story was told in [[medicinal-chemistry/structure-based-design]]: a phenylaminopyrimidine lead developed at Ciba-Geigy by Nicholas Lydon, Jürg Zimmermann and colleagues, with Brian Druker's cellular work, into an inhibitor of the BCR-ABL fusion kinase that causes chronic myeloid leukaemia, approved in 2001; the structure from John Kuriyan's group in 2000 showed it bound to the DFG-out conformation, and its selectivity explained. Three points generalise.

**Selectivity is measured, not asserted.** Kinase inhibitors are profiled against panels of hundreds of kinases, and the result summarised by a selectivity score — the fraction of the panel bound above a threshold, as defined by Mazen Karaman and colleagues in 2008 — or by a Gini coefficient of the distribution. The figure to report is a distribution, not a pair of $\mathrm{IC_{50}}$ values; and because [[#eq-atp]] distorts $\mathrm{IC_{50}}$ by a kinase-specific factor, binding assays that measure $K_\mathrm{d}$ directly are preferred for profiling.

**Resistance answers the designed contacts, and design answers back.** Mutation of the gatekeeper threonine of ABL to isoleucine (T315I) removes a hydrogen bond and adds bulk exactly where type II inhibitors pass, conferring resistance to imatinib, nilotinib and dasatinib alike; ponatinib was designed on those structures with a carbon–carbon triple bond in place of the amide linker, a slim, rigid connector that passes the bulkier isoleucine. In EGFR the analogous T790M mutation causes resistance to gefitinib and erlotinib, and the answer was different: osimertinib carries an acrylamide that reacts with Cys797 at the rim of the ATP site, with reversible recognition elements optimised for the mutant rather than the wild-type enzyme. A covalent inhibitor's selectivity, by [[#eq-keff]], is a ratio of $k_\mathrm{inact}/K_\mathrm{I}$ values, so it can be bought in either factor: by recognition before the reaction, or by positioning the electrophile so that only one target's cysteine is in range.

**Which conformation you aim at is a design decision with consequences.** A type I inhibitor competes for a site that every kinase has; a type II inhibitor demands a conformational change, pays for it in binding free energy, and gains selectivity; a type III or IV inhibitor abandons the ATP site altogether, escaping the ATP penalty of [[#eq-atp]] and the cross-reactivity of the adenine pocket, at the price of a much harder discovery problem, since allosteric pockets are not found by screening against ATP-site assays.

::: quiz Which number should be compared?
A paper reports that a new inhibitor has $\mathrm{IC_{50}} = 3\ \mathrm{nmol\,dm^{-3}}$ against kinase A and $\mathrm{IC_{50}} = 60\ \mathrm{nmol\,dm^{-3}}$ against kinase B, both measured at $[\mathrm{ATP}] = 10\ \mu\mathrm{mol\,dm^{-3}}$, and claims 20-fold selectivity. $K_\mathrm{M}^\mathrm{ATP}$ is $5\ \mu\mathrm{mol\,dm^{-3}}$ for A and $100\ \mu\mathrm{mol\,dm^{-3}}$ for B. Which statements are correct?

- [x] The true ratio of dissociation constants is about $2$, not $20$.
- [ ] The selectivity is greater than claimed, because kinase B has the larger $K_\mathrm{M}^\mathrm{ATP}$.
- [x] In a cell at $1\ \mathrm{mmol\,dm^{-3}}$ ATP, the selectivity would be close to the ratio of $K_\mathrm{I}$ values multiplied by the ratio of the two ATP penalty factors.
- [ ] The comparison is valid because both assays used the same ATP concentration.
::: solution
Using [[#eq-atp]]: for A, $K_\mathrm{I} = 3/(1 + 10/5) = 1.0\ \mathrm{nmol\,dm^{-3}}$; for B, $K_\mathrm{I} = 60/(1 + 10/100) = 54.5\ \mathrm{nmol\,dm^{-3}}$. The ratio of affinities is $54.5$, so the inhibitor is in fact *more* selective than claimed, not less — the first statement is wrong in this instance and the second right. Had the two $K_\mathrm{M}^\mathrm{ATP}$ values been interchanged the error would have run the other way. This is the point of the proposition: equal ATP concentrations do not make assays comparable unless the $K_\mathrm{M}^\mathrm{ATP}$ values are also equal, so the last statement is wrong. The third is right: in the cell the penalty factors are $1 + 1000/5 = 201$ for A and $1 + 1000/100 = 11$ for B, so the cellular selectivity is $54.5 \times (11/201) = 3.0$ — a drug far less selective in a cell than its affinities suggest.
:::
:::

::: example Cellular potency and a mutant-selective covalent inhibitor {#ex-kinase}
(a) An inhibitor has $K_\mathrm{I} = 5.0\ \mathrm{nmol\,dm^{-3}}$ against a kinase with $K_\mathrm{M}^\mathrm{ATP} = 20\ \mu\mathrm{mol\,dm^{-3}}$. Estimate its $\mathrm{IC_{50}}$ in a cell containing $1.0\ \mathrm{mmol\,dm^{-3}}$ ATP. (b) A covalent inhibitor has $k_\mathrm{inact}/K_\mathrm{I} = 2.0\times10^{4}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$ for a mutant kinase and $4.0\times10^{2}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$ for the wild type. Compare the extents of inactivation after $1.0\ \mathrm{h}$ at a free concentration of $10\ \mathrm{nmol\,dm^{-3}}$.
::: solution
(a) By [[#eq-atp]], $\mathrm{IC_{50}} = 5.0\,(1 + 1000/20) = 5.0 \times 51 = 255\ \mathrm{nmol\,dm^{-3}}$ — fifty times the enzymatic figure measured at $[\mathrm{ATP}] = K_\mathrm{M}$ would have been. Cellular assays are not an optional confirmation of enzymatic ones.

(b) With $[\mathrm{I}] \ll K_\mathrm{I}$, [[#eq-keff]] gives $k_\mathrm{obs} = k_\mathrm{eff}[\mathrm{I}]$. For the mutant, $k_\mathrm{obs} = (2.0\times10^{4})(1.0\times10^{-8}) = 2.0\times10^{-4}\ \mathrm{s^{-1}}$, so in $3600\ \mathrm{s}$ the surviving fraction is $e^{-0.72} = 0.487$: just over half the mutant kinase is inactivated. For the wild type, $k_\mathrm{obs} = 4.0\times10^{-6}\ \mathrm{s^{-1}}$ and the surviving fraction is $e^{-0.0144} = 0.986$, that is $1.4\ \%$ inactivated. A fiftyfold difference in efficiency has become a difference between half the target and almost none of the off-target.

Two features of covalent inhibition appear here. Selectivity is amplified at short exposure and lost at long exposure — run the calculation for $24\ \mathrm{h}$ and the wild type is $29\ \%$ inactivated — so the dosing interval is part of the selectivity design. And because the exponent is $k_\mathrm{eff}[\mathrm{I}]t$, the quantity to optimise is the product: a lower concentration maintained longer is not equivalent to a higher one briefly unless the target does not resynthesise.
:::
:::

## What the four classes share

Read together, the four stories make one argument in four accents.

- **Every one of them mimics something.** A β-lactam mimics the D-Ala-D-Ala terminus; an ACE inhibitor mimics the substrate's C-terminal dipeptide with a zinc ligand where the scissile carbonyl was; a statin carries a copy of HMG; a kinase inhibitor reproduces adenine's hydrogen-bonding pattern at the hinge. What the drug should imitate is the first design question, and the answer is usually a substrate, a product or a transition state ([[biochemistry/enzymes#prop-ts]]).
- **Potency and selectivity come from different places.** The recognition element, shared across the series, supplies potency; the variable part — the penicillin side chain, the ACE inhibitor's hydrophobic extension, the statin's lipophilic group, the kinase inhibitor's back-pocket substituent — supplies selectivity, stability or distribution, and is where the campaign is won.
- **The molecule that binds is rarely the molecule that is dosed.** Enalapril, lovastatin and simvastatin are prodrugs; penicillins are tuned for acid stability; pravastatin is made polar so that a transporter puts it where it is wanted.
- **Resistance is part of the design.** β-Lactamases are answered by shielding the ring and by inhibiting the enzyme, gatekeeper mutations by thinner linkers and by covalent chemistry aimed at the mutant: a drug whose target can mutate or be destroyed enzymatically stays in a chemical argument with its target population long after approval.

::: history Four classes, in dates {#hist-cases}
- **1928–1945** — Alexander Fleming observes the inhibition of staphylococci by a *Penicillium* mould; Howard Florey, Ernst Chain, Norman Heatley and Edward Abraham purify penicillin and show it cures infection (1940–41); Dorothy Hodgkin's X-ray analysis settles the β-lactam structure (1945).
- **1959** — Frank Batchelor, Frank Doyle, John Nayler and George Rolinson isolate 6-aminopenicillanic acid at Beecham, making the penicillins a semi-synthetic series; Edward Abraham and Guy Newton establish the cephalosporin C structure in 1961.
- **1965** — Donald Tipper and Jack Strominger propose that penicillin acts as an analogue of the D-Ala-D-Ala terminus of the peptidoglycan stem peptide.
- **1976** — Akira Endo reports ML-236B (compactin) from *Penicillium citrinum*, the first HMG-CoA reductase inhibitor; clavulanic acid, from *Streptomyces clavuligerus*, is reported in the same year.
- **1977–1981** — David Cushman and Miguel Ondetti publish the design of captopril; it is approved in 1981, and the *N*-carboxyalkyl dipeptides (enalapril, lisinopril) follow within a few years.
- **1987–1996** — Lovastatin is approved as the first statin; simvastatin follows by semi-synthesis, and atorvastatin, a fully synthetic statin designed on the pharmacophore, is approved in 1996.
- **2000–2001** — John Kuriyan's group reports imatinib bound to the DFG-out conformation of ABL, and imatinib is approved; Marc Istvan and Johann Deisenhofer publish statins bound to HMG-CoA reductase, and the structure of human ACE with lisinopril follows in 2003.
:::

## Where this leads

Each class leaves a thread. The β-lactams' covalent chemistry is the ancestor of today's targeted covalent inhibitors, whose kinetics are those of [[medicinal-chemistry/drug-targets#prop-inactivation]]; their resistance problem is the standard illustration of why drug discovery against pathogens never finishes. The ACE inhibitors' peptide origin leads directly to the peptide and protein therapeutics of [[medicinal-chemistry/biologics]], where the question is what to do when the target needs a molecule too large to absorb. The statins show what a natural product contributes — a recognition element no screening library would have supplied — and so point back to [[medicinal-chemistry/hits-and-leads]]. The kinase inhibitors are the live frontier of selectivity: the newest designs do not inhibit the kinase at all but destroy it, by recruiting it to a ubiquitin ligase, which is the targeted-degrader chemistry of [[medicinal-chemistry/biologics]]. All four classes then have to survive the toxicology, scale-up and trials of [[medicinal-chemistry/drug-development]].

::: summary Key takeaways
- A β-lactam is a mechanism-based inhibitor: the strained, non-planar amide (C=O near $1770\ \mathrm{cm^{-1}}$) is opened by the transpeptidase's own serine, leaving a penicilloyl enzyme that cannot be cleared. Such drugs are judged by $k_\mathrm{inact}/K_\mathrm{I}$ ([[#def-mechanism]]), which is why they work at concentrations far below $K_\mathrm{I}$ ([[#ex-mic]]).
- 6-APA turned a fermentation product into a designable series: the side chain was then tuned for acid stability, β-lactamase resistance and Gram-negative penetration, and the resistance enzyme itself was attacked with clavulanic acid.
- The ACE inhibitors show free-energy bookkeeping in action: a thiol worth about $13\ \mathrm{kJ\,mol^{-1}}$ of zinc binding was given up and more than repaid by a hydrophobic group aimed at a substrate subsite ([[#ex-trade]]), and the resulting diacid was made absorbable as an ester prodrug or redesigned as lisinopril.
- A statin is a dihydroxy acid mimicking HMG plus a lipophilic group filling a groove the substrate leaves empty ([[#def-statin]]); that extra contact is what lets a competitive inhibitor beat its own substrate by $10^3$–$10^4$ in affinity ([[#prop-vs]], [[#ex-statin]]).
- Reported $\mathrm{IC_{50}}$ values are assay-dependent. For an ATP-competitive kinase inhibitor the cellular penalty is $1 + [\mathrm{ATP}]/K_\mathrm{M}^\mathrm{ATP}$, often a factor of $50$ ([[#eq-atp]]), and it differs between kinases, so $\mathrm{IC_{50}}$ ratios are not affinity ratios.
- Kinase selectivity is a conformational decision: type I inhibitors take the active site as it is, type II demand DFG-out, type III and IV leave the ATP cleft altogether ([[#def-types]]), and covalent inhibitors can place their selectivity in either $K_\mathrm{I}$ or $k_\mathrm{inact}$.
- In all four classes the drug mimics a natural ligand, draws potency from the shared recognition element and selectivity from the variable one, is often dosed as a prodrug, and remains in a chemical argument with resistance.
:::

## Exercises

::: exercise MIC in molar units {level=1 check="5.5"}
A β-lactam of molar mass $365.4\ \mathrm{g\,mol^{-1}}$ has a minimum inhibitory concentration of $2.0\ \mathrm{mg\,dm^{-3}}$ against a given strain. Express the MIC as a molar concentration. (Enter the MIC in $\mu\mathrm{mol\,dm^{-3}}$ to two significant figures.)
::: solution
$c = (2.0\times10^{-3}\ \mathrm{g\,dm^{-3}})/(365.4\ \mathrm{g\,mol^{-1}}) = 5.47\times10^{-6}\ \mathrm{mol\,dm^{-3}} = 5.5\ \mu\mathrm{mol\,dm^{-3}}$. Since MICs are quoted per unit mass, two drugs with equal MICs in $\mathrm{mg\,dm^{-3}}$ are equipotent per molecule only if their molar masses are equal.
:::
:::

::: exercise Half-life of a transpeptidase {level=1 check="6.9"}
A β-lactam inactivates a penicillin-binding protein with $K_\mathrm{I} = 20\ \mu\mathrm{mol\,dm^{-3}}$ and $k_\mathrm{inact} = 0.50\ \mathrm{s^{-1}}$. At a free drug concentration of $5.0\ \mu\mathrm{mol\,dm^{-3}}$, calculate the half-life of the active enzyme. (Enter the half-life in s to two significant figures.)
::: solution
By [[medicinal-chemistry/drug-targets#eq-kobs]], $k_\mathrm{obs} = (0.50)(5.0)/(20 + 5.0) = 0.10\ \mathrm{s^{-1}}$, so $t_{1/2} = \ln 2/k_\mathrm{obs} = 0.693/0.10 = 6.9\ \mathrm{s}$. The inactivation efficiency is $k_\mathrm{inact}/K_\mathrm{I} = 0.50/2.0\times10^{-5} = 2.5\times10^{4}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$.
:::
:::

::: exercise A statin's inhibition constant {level=1 check="7.5"}
An assay of HMG-CoA reductase is run at $[\mathrm{S}] = 12\ \mu\mathrm{mol\,dm^{-3}}$ with $K_\mathrm{M} = 4.0\ \mu\mathrm{mol\,dm^{-3}}$, and a statin gives $\mathrm{IC_{50}} = 30\ \mathrm{nmol\,dm^{-3}}$. Calculate $K_\mathrm{I}$, assuming competitive inhibition. (Enter $K_\mathrm{I}$ in $\mathrm{nmol\,dm^{-3}}$ to two significant figures.)
::: solution
$K_\mathrm{I} = \mathrm{IC_{50}}/(1 + [\mathrm{S}]/K_\mathrm{M}) = 30/(1 + 3.0) = 7.5\ \mathrm{nmol\,dm^{-3}}$ by [[biochemistry/enzymes#eq-cheng]]. Had the same compound been assayed at $[\mathrm{S}] = K_\mathrm{M}$ it would have been reported as $15\ \mathrm{nmol\,dm^{-3}}$, twice as potent.
:::
:::

::: exercise Cellular potency of a kinase inhibitor {level=2 check="255"}
An ATP-competitive inhibitor has $K_\mathrm{I} = 5.0\ \mathrm{nmol\,dm^{-3}}$ against a kinase with $K_\mathrm{M}^\mathrm{ATP} = 20\ \mu\mathrm{mol\,dm^{-3}}$. Estimate the concentration needed for half-inhibition inside a cell containing $1.0\ \mathrm{mmol\,dm^{-3}}$ ATP. (Enter the $\mathrm{IC_{50}}$ in $\mathrm{nmol\,dm^{-3}}$ to three significant figures.)
::: solution
By [[#eq-atp]], $\mathrm{IC_{50}} = 5.0(1 + 1000/20) = 5.0 \times 51 = 255\ \mathrm{nmol\,dm^{-3}}$. Allowing for plasma protein binding and for the fact that free intracellular drug is usually below the medium concentration, the dose has to deliver considerably more than this; this is why projects set potency targets in cells, not in enzyme assays.
:::
:::

::: exercise Mutant selectivity as a free energy {level=2 check="9.7"}
An inhibitor binds a mutant kinase with $K_\mathrm{d} = 4.0\ \mathrm{nmol\,dm^{-3}}$ and the wild-type enzyme with $K_\mathrm{d} = 200\ \mathrm{nmol\,dm^{-3}}$, both by direct binding measurement. Express the selectivity as a difference in binding free energy at $298\ \mathrm{K}$. (Enter the magnitude of $\Delta\Delta G$ in $\mathrm{kJ\,mol^{-1}}$ to two significant figures.)
::: solution
The ratio is $200/4.0 = 50$, so $\lvert\Delta\Delta G\rvert = RT\ln 50 = (2.479)(3.912) = 9.70\ \mathrm{kJ\,mol^{-1}}$, equivalently $5.708\log_{10}50 = 9.7\ \mathrm{kJ\,mol^{-1}}$ ([[medicinal-chemistry/drug-targets#eq-selectivity]]). Fiftyfold selectivity is thus worth less than half of one good hydrogen bond — a sobering measure of how little free energy separates a selective drug from a promiscuous one, and why selectivity has to be designed deliberately rather than hoped for.
:::
:::

::: exercise A statin at plasma pH {level=2 check="-1.6"}
The open hydroxy-acid form of a statin is a carboxylic acid with $\mathrm{p}K_\mathrm{a} = 4.3$ and $\log P = 1.5$ for the neutral species. Calculate $\log D$ at pH $7.4$. (Enter $\log D$ to two significant figures.)
::: hint
Use [[medicinal-chemistry/pharmacokinetics#eq-logd-acid]]: $\log D = \log P - \log_{10}(1 + 10^{\mathrm{pH} - \mathrm{p}K_\mathrm{a}})$.
:::
::: solution
$\log D = 1.5 - \log_{10}(1 + 10^{3.1}) = 1.5 - 3.10 = -1.6$. The compound is effectively an anion in plasma, with negligible partitioning into membranes: it cannot be expected to enter hepatocytes by passive diffusion and must be carried in by a transporter, which is both the origin of the hepatoselectivity of the hydrophilic statins and the reason their interactions are with transporters rather than with cytochrome P450 enzymes. The corresponding lactone, having no ionisable group, has $\log D = \log P$ at every pH.
:::
:::

::: exercise Was giving up the thiol worth it? {level=3 check="7.3"}
In the series of [[#ex-trade]], the thiol inhibitor has $\mathrm{IC_{50}} = 23\ \mathrm{nmol\,dm^{-3}}$, its carboxylate analogue $4.6\ \mu\mathrm{mol\,dm^{-3}}$ and the carboxylate compound carrying a 3-phenylpropyl group $1.2\ \mathrm{nmol\,dm^{-3}}$, all measured in the same assay. (a) Find the net gain in binding free energy from thiol compound to final compound at $298\ \mathrm{K}$. (b) Predict the $\mathrm{IC_{50}}$ of the thiol compound bearing the same phenylpropyl group, assuming additivity, and say why the prediction might fail. (c) Why is it legitimate to compare these $\mathrm{IC_{50}}$ values at all? (Enter the magnitude of the net free-energy gain in $\mathrm{kJ\,mol^{-1}}$ to two significant figures.)
::: hint
Work in $\mathrm{pIC_{50}}$ and use $\Delta\Delta G = -5.708\,\Delta\mathrm{pIC_{50}}\ \mathrm{kJ\,mol^{-1}}$. For (b), additivity means the phenylpropyl group contributes the same $\Delta\mathrm{pIC_{50}}$ on either scaffold.
:::
::: solution
(a) $\mathrm{pIC_{50}}$ values: thiol $7.64$, carboxylate $5.34$, carboxylate + phenylpropyl $8.92$. The net change is $8.92 - 7.64 = +1.28$, so $\lvert\Delta\Delta G\rvert = 5.708 \times 1.28 = 7.3\ \mathrm{kJ\,mol^{-1}}$ gained — a nineteenfold improvement in potency *and* the removal of the thiol.

(b) The phenylpropyl group is worth $8.92 - 5.34 = +3.58$ log units on the carboxylate scaffold. Added to the thiol compound it would predict $\mathrm{pIC_{50}} = 7.64 + 3.58 = 11.2$, that is $\mathrm{IC_{50}} \approx 6\ \mathrm{pmol\,dm^{-3}}$. Such a compound would be a tight-binding inhibitor whose $\mathrm{IC_{50}}$ could not even be measured in an ordinary assay, where the enzyme concentration sets a floor. The prediction may well fail: the zinc ligand and the hydrophobic group are not independent, because the geometry of the Zn–S chelate differs from that of the Zn–O chelate and fixes the rest of the molecule differently, so the phenylpropyl group may not reach its subsite from the thiol scaffold. This is the standard failure of Free–Wilson additivity ([[medicinal-chemistry/structure-activity#eq-freewilson]]) when two substituents are conformationally coupled; only synthesis of the fourth compound of the matched pair settles it.

(c) All four are reversible competitive inhibitors of the same enzyme measured at the same substrate concentration, so the Cheng–Prusoff factor $(1 + [\mathrm{S}]/K_\mathrm{M})$ is common to all and cancels in every ratio. The comparison would be invalid across assays at different $[\mathrm{S}]$, between inhibitors of different mechanism, or once an inhibitor becomes tight-binding.
:::
:::

::: exercise Designing the exposure of a covalent inhibitor {level=3 check="29"}
A covalent inhibitor has $k_\mathrm{inact}/K_\mathrm{I} = 2.0\times10^{4}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$ against its intended mutant target and $4.0\times10^{2}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$ against the wild-type protein, and the free concentration is held at $10\ \mathrm{nmol\,dm^{-3}}$ throughout. (a) Calculate the percentage of each protein inactivated after $24\ \mathrm{h}$. (b) Explain, from the form of the rate law, why selectivity falls as exposure lengthens, and what role target resynthesis plays. (c) The medicinal chemist can raise $k_\mathrm{inact}$ by making the electrophile more reactive, or lower $K_\mathrm{I}$ by improving the reversible recognition. Which is the better route to selectivity, and why? (Enter the percentage of wild-type protein inactivated after $24\ \mathrm{h}$, to two significant figures.)
::: hint
$k_\mathrm{obs} = (k_\mathrm{inact}/K_\mathrm{I})[\mathrm{I}]$ when $[\mathrm{I}] \ll K_\mathrm{I}$; the surviving fraction is $e^{-k_\mathrm{obs}t}$, and $t = 8.64\times10^{4}\ \mathrm{s}$.
:::
::: solution
(a) Mutant: $k_\mathrm{obs} = (2.0\times10^{4})(1.0\times10^{-8}) = 2.0\times10^{-4}\ \mathrm{s^{-1}}$, so $k_\mathrm{obs}t = 17.3$ and the surviving fraction $e^{-17.3} = 3\times10^{-8}$: complete inactivation. Wild type: $k_\mathrm{obs} = 4.0\times10^{-6}\ \mathrm{s^{-1}}$, $k_\mathrm{obs}t = 0.346$, surviving fraction $e^{-0.346} = 0.708$, so $29\ \%$ is inactivated.

(b) The surviving fractions are $e^{-k_1 t}$ and $e^{-k_2 t}$, so the *ratio of surviving fractions* is $e^{(k_2-k_1)t}$, which grows, but the quantity that matters pharmacologically — the ratio of inactivated fractions, $(1 - e^{-k_1t})/(1 - e^{-k_2t})$ — tends to $1$ as $t$ grows, because the faster target saturates at 100 % and the slower one catches up. Selectivity in a covalent system is therefore a *kinetic* property with a window: it is maximal early and vanishes at long exposure. What stops the slow accumulation in practice is resynthesis of the off-target protein, which sets a steady state in which the inactivated fraction is $k_\mathrm{obs}/(k_\mathrm{obs} + k_\mathrm{syn})$ rather than $1$; proteins with fast turnover are correspondingly protected.

(c) Lowering $K_\mathrm{I}$ is much the better route, because $K_\mathrm{I}$ reflects noncovalent complementarity, which differs between the mutant and the wild type and between the target and every other protein in the cell, so gains in it are target-specific. A more reactive electrophile raises $k_\mathrm{inact}$ for the intended cysteine and equally for glutathione, albumin and every other accessible thiol, buying potency with off-target covalent load and a greater risk of reactive-metabolite toxicity ([[medicinal-chemistry/drug-development]]). Hence the design rule for targeted covalent inhibitors: a weakly electrophilic group positioned precisely by a good reversible binder.
:::
:::

::: exercise Why a suicide inhibitor of a β-lactamase works {level=3}
Clavulanic acid has almost no antibacterial activity, yet it restores the activity of amoxicillin against β-lactamase-producing bacteria. (a) Explain, in terms of the two enzymes' mechanisms, how one molecule can be a poor inhibitor of a penicillin-binding protein and a good inactivator of a serine β-lactamase, when both enzymes open β-lactams with an active-site serine. (b) A serine β-lactamase and a PBP both form an acyl-enzyme; state the kinetic difference that makes one a resistance enzyme and the other a drug target. (c) Metallo-β-lactamases are unaffected by clavulanic acid. Why, and what does this imply about the generality of mechanism-based inhibition? (d) Suggest, in terms of design strategy only, two chemically distinct ways of protecting a β-lactam from a serine lactamase, and give an example of each from the class.
::: solution
(a) Both enzymes acylate themselves, so the first half-reaction is common; what differs is recognition and what happens next. Clavulanic acid is recognised well by many serine β-lactamases and poorly by PBPs, because the two sites, mechanistically alike, differ in shape and in the substituents they accept. Once the lactamase has opened the ring, the acyl-enzyme does not hydrolyse normally: the oxapenam's enol ether and the leaving oxygen allow a rearrangement within the site to species that irreversibly modify the enzyme. It is a mechanism-based inhibitor in the sense of [[#def-mechanism]], and its selectivity rests on recognition rather than on the chemistry of ring opening.

(b) In a PBP the acyl-enzyme is a dead end: deacylation is extremely slow, so one molecule of drug destroys one molecule of enzyme. In a serine β-lactamase deacylation is fast, so the enzyme turns over with $k_\mathrm{cat}$ values that can exceed $10^{3}\ \mathrm{s^{-1}}$ and one molecule of enzyme destroys many molecules of drug. The same first step, two different second steps: the ratio $k_\mathrm{deacylation}/k_\mathrm{acylation}$ decides whether the protein is a victim or a defence.

(c) A metallo-β-lactamase hydrolyses the ring with a zinc-bound hydroxide and has no acyl-enzyme at all, so there is no covalent adduct for clavulanic acid's rearrangement chemistry to exploit; its recognition elements are different too. A mechanism-based inhibitor is exactly as general as the mechanism it exploits — which is its strength (one compound covers an entire mechanistic class of lactamases) and its weakness (a target that reaches the same chemical outcome by another route is untouched). Inhibitors of metallo-β-lactamases must instead attack the zinc centre, which raises the selectivity problem of discriminating them from the many human zinc enzymes.

(d) *Steric shielding*: place bulk next to the β-lactam so that the lactamase cannot bind the drug productively, as in methicillin's 2,6-dimethoxyphenyl side chain and the isoxazolyl penicillins, the carbapenems' *trans* hydroxyethyl group being a stereoelectronic variant. *Co-administration of an inhibitor of the resistance enzyme*, as with clavulanic acid, the penicillanic acid sulfones, the diazabicyclooctanes and the boronic acids — a combination designed against a mechanism rather than against an organism.
:::
:::
