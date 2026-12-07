Most of this course has been about molecules of molar mass $300$–$600\ \mathrm{g\,mol^{-1}}$ that fit into a buried pocket. That is not an accident of taste: such molecules can be made cheaply, swallowed, and absorbed. But a great many validated targets have no pocket. A cytokine binds its receptor over a flat interface of $1500$–$2000\ \text{Å}^2$ with no cleft anywhere on it; a transcription factor's partner is another helix; a protein's pathogenic function may be to be present at all, so that inhibiting an active site would achieve nothing. For these, the answer has been to abandon the size limit and the oral route, and to use molecules built the way biology builds them — peptides, proteins and nucleic acids — or, more recently, to use a small molecule not as an inhibitor but as a device that makes the cell destroy the target.

This chapter covers four such modalities: **peptides**, **antibodies and their conjugates**, **oligonucleotide therapies** and **targeted protein degraders**. The chemistry in each case is about the same four problems — how to recognise the target, how to survive in the body, how to reach the compartment the target is in, and how to make the molecule reproducibly — and each modality solves them differently. The binding theory of [[medicinal-chemistry/drug-targets]] and [[medicinal-chemistry/drug-binding]] applies unchanged; the pharmacokinetics of [[medicinal-chemistry/pharmacokinetics]] does not, and the differences are the most instructive part. As throughout, drugs are named to illustrate chemistry and nothing here is medical advice.

## Why modality is a design decision

::: definition Modality, and the space beyond the rule of five {#def-modality}
A **modality** is a class of molecular entity used as a medicine, defined by its chemistry and by how it is made: small molecules, peptides, proteins (including antibodies), oligonucleotides, conjugates of these, and live cells. For each, the practical constraints differ:

| modality | typical molar mass | route | typical half-life | target location |
|---|---|---|---|---|
| small molecule | $0.2$–$0.6\ \mathrm{kg\,mol^{-1}}$ | oral | hours | anywhere, including intracellular |
| peptide | $0.5$–$5\ \mathrm{kg\,mol^{-1}}$ | injected (rarely oral) | minutes to a week | extracellular, cell-surface |
| antibody | $\approx 150\ \mathrm{kg\,mol^{-1}}$ | injected | $2$–$4$ weeks | extracellular, cell-surface |
| oligonucleotide | $7$–$16\ \mathrm{kg\,mol^{-1}}$ | injected (local or systemic) | weeks to months of effect | intracellular RNA |
| degrader | $0.8$–$1.2\ \mathrm{kg\,mol^{-1}}$ | oral or injected | hours, effect longer | intracellular protein |

Compounds of molar mass between about $0.5$ and $3\ \mathrm{kg\,mol^{-1}}$ that are nonetheless membrane-permeable are said to lie in **beyond-rule-of-five (bRo5) space**: they breach [[medicinal-chemistry/pharmacokinetics#def-ro5]] yet are absorbed, usually because intramolecular hydrogen bonds and *N*-methylation hide their polar groups in a lipid environment. Cyclosporine, a cyclic *N*-methylated undecapeptide of molar mass $1203\ \mathrm{g\,mol^{-1}}$, is the canonical example: it is orally bioavailable, and it folds so that most of its amide NH groups hydrogen bond to its own carbonyls rather than to water.
:::

The choice follows from the target. Is it inside a cell? Then an antibody is useless, because a $150\ \mathrm{kg\,mol^{-1}}$ protein does not cross a plasma membrane. Is the interaction surface flat and large? Then a small molecule will struggle for affinity, because affinity comes from burial and there is nothing to be buried in. Does the pathology require the protein to be absent rather than inhibited? Then consider a degrader. Must the medicine be taken daily by millions of people at low cost? Then the oral small molecule has advantages nothing else matches.

## Peptides: recognition is easy, survival is hard

### Why peptides bind well and behave badly

A peptide is the natural ligand of a great many receptors, so recognition is free: the sequence is known, and a synthetic copy will usually bind. Insulin, oxytocin, vasopressin, glucagon, somatostatin, gonadotropin-releasing hormone, parathyroid hormone and the incretins are all peptides, and all have peptide medicines derived from them. What peptides are bad at is everything else.

- **Proteolysis.** Peptidases in the gut, in blood and on cell surfaces cleave them in minutes. Native glucagon-like peptide-1 (GLP-1) survives about $1$–$2\ \mathrm{min}$ in plasma, because dipeptidyl peptidase-4 (DPP-4) removes two residues from its N-terminus.
- **Renal clearance.** The glomerulus filters small solutes freely, with filtration becoming restricted only above about $15\ \mathrm{kg\,mol^{-1}}$ and negligible above about $50\ \mathrm{kg\,mol^{-1}}$, so a $3\ \mathrm{kg\,mol^{-1}}$ peptide is cleared as fast as the kidney can filter plasma unless something retains it.
- **No oral absorption.** A peptide is a chain of hydrogen-bond donors and acceptors, far outside the rule of five, and it is digested before it could be absorbed.
- **Conformational entropy.** A linear peptide in water is a disordered ensemble, and ordering it on binding costs free energy — which is why cyclisation and other rigidifications usually improve affinity.

Most of the chemistry of peptide drugs is therefore directed at these four problems rather than at potency. Access is rarely limiting: solid-phase peptide synthesis, introduced by Bruce Merrifield in 1963 (Nobel Prize 1984), builds a chain on a resin by repeated coupling and deprotection, and makes peptides of up to several tens of residues routinely available; recombinant expression takes over for larger ones.

### Four standard fixes

**Make the molecule a poor substrate.** Substituting a D-amino acid, an *N*-methyl amide or an α,α-disubstituted residue at the cleavage site stops the protease, which requires a particular backbone geometry. Semaglutide replaces the alanine that DPP-4 cleaves after with α-aminoisobutyric acid (Aib), which no peptidase recognises; exenatide, the synthetic copy of exendin-4 from the venom of the Gila monster, happens to carry a glycine in that position and is naturally DPP-4-resistant — a natural product solving the problem before the chemists did.

**Cyclise or staple.** Head-to-tail cyclisation, disulfide bridges and hydrocarbon "staples" between two side chains remove both the free termini (the preferred entry points of exopeptidases) and much of the conformational entropy. Oxytocin, the first peptide hormone to be synthesised (Vincent du Vigneaud, 1953; Nobel Prize 1955), is a nonapeptide closed by a disulfide. Natural cyclic peptides — cyclosporine, the echinocandins, vancomycin, the polymyxins — are the proof that the strategy works.

**Attach something that will not be filtered.** Covalent attachment of poly(ethylene glycol) (**PEGylation**) raises the hydrodynamic radius above the filtration limit and shields the backbone from proteases; the price is a large, polydisperse, immunologically not-quite-inert appendage. The more elegant modern answer is **albumin binding**: a fatty acid or fatty diacid attached through a spacer makes the peptide bind reversibly to serum albumin, whose own half-life is about three weeks, so the peptide is sequestered in plasma and released slowly. Insulin detemir (a myristoylated insulin), liraglutide (a palmitoylated GLP-1 analogue with a half-life of about half a day) and semaglutide (a C18 diacid on a hydrophilic spacer, with a half-life of about a week) are the standard examples.

**Change the physical form.** Insulin glargine carries two extra arginines and one substitution that move its isoelectric point towards neutrality, so that it is soluble in the acidic formulation and precipitates as a microcrystalline depot on injection, dissolving slowly. This is formulation chemistry doing the work of pharmacokinetics; insulin lispro does the opposite by inverting two adjacent residues so that the hormone self-associates less and is absorbed faster.

::: proposition Half-life extension by reversible plasma binding {#prop-albumin}
Suppose a peptide is eliminated only from the unbound pool, with unbound clearance $\mathrm{CL_u}$, and that binding to a plasma protein is rapid and reversible with unbound fraction $f_\mathrm{u}$. Then the observed clearance and half-life are
$$
\mathrm{CL} = f_\mathrm{u}\,\mathrm{CL_u}, \qquad t_{1/2} = \frac{\ln 2\,V}{\mathrm{CL}} = \frac{\ln 2\,V}{f_\mathrm{u}\mathrm{CL_u}},
$$ {#eq-albumin}
so reducing $f_\mathrm{u}$ by a factor $n$ lengthens the half-life by the same factor, provided $V$ is unchanged and elimination remains restricted to the unbound species. The proviso is the whole content of the result: for a **low-extraction** route such as glomerular filtration it holds well, which is why albumin binding works for peptides; for a high-extraction route the limit is organ blood flow and binding changes clearance much less ([[medicinal-chemistry/pharmacokinetics#prop-wellstirred]]). Binding also shrinks $V$ towards the plasma volume, which partly offsets the gain in $t_{1/2}$.
:::

::: proof
Elimination of the unbound species gives $\mathrm{d}A/\mathrm{d}t = -\mathrm{CL_u}C_\mathrm{u}$, where $A$ is the amount in the body and $C_\mathrm{u} = f_\mathrm{u}C$ is the unbound plasma concentration. Writing $A = VC$ with $V$ constant, $V\,\mathrm{d}C/\mathrm{d}t = -f_\mathrm{u}\mathrm{CL_u}C$, a first-order decay with rate constant $k = f_\mathrm{u}\mathrm{CL_u}/V$, whence [[#eq-albumin]] with $t_{1/2} = \ln 2/k$ ([[medicinal-chemistry/pharmacokinetics#def-pk]]). The assumption that binding is fast compared with elimination is safe here: association with albumin equilibrates in milliseconds, filtration takes minutes. What the derivation does *not* contain is any statement that bound drug is inactive at the target over long times — it is a reservoir, and that is exactly the therapeutic intention.
:::

::: example Lipidation of a peptide {#ex-lipid}
A peptide of molar mass $4.0\ \mathrm{kg\,mol^{-1}}$ is cleared by glomerular filtration and has a half-life of $1.8\ \mathrm{h}$. A fatty-diacid side chain is attached, after which the unbound fraction in plasma is $f_\mathrm{u} = 0.015$. Estimate the new half-life, state the assumptions, and say what else the modification is likely to change.
::: solution
By [[#eq-albumin]], clearance falls by the factor $1/f_\mathrm{u} = 1/0.015 = 67$, so
$$
t_{1/2} = 1.8\ \mathrm{h} \times 67 = 1.2\times10^{2}\ \mathrm{h} = 5.0\ \mathrm{days}.
$$
The assumptions are that filtration is the only route of elimination, that it removes only unbound peptide, that the volume of distribution is unchanged and that the lipid does not create a new clearance route. In practice $V$ falls, because the albumin-bound peptide stays in plasma, which partly cancels the gain; and the lipid may introduce clearance by uptake into tissues. Observed extensions of this kind are usually somewhat smaller than the simple calculation predicts, but the order of magnitude — hours to days — is right, and it is what converts a peptide given several times a day into one given weekly.

The modification will also lower the peptide's receptor affinity slightly (the lipid is bulk that the receptor did not ask for, so the attachment point and spacer must be chosen where the structure–activity relationship tolerates them) and will slow the onset of action, since the reservoir fills before the free concentration rises.
:::
:::

**Oral peptides** remain the hard case. Two routes are in use: design within bRo5 space, as nature did with cyclosporine, by cyclising and *N*-methylating until the molecule can hide its polarity; and formulation with a **permeation enhancer** co-formulated in the tablet, as in the oral form of semaglutide, which carries an enhancer that transiently raises local absorption in the stomach. Bioavailabilities achieved this way are of the order of $1\ \%$, which is viable only for a potent peptide, and the variability is a formulation problem rather than a chemical one.

## Antibodies: exquisite recognition, delivered by injection

### The molecule

An immunoglobulin G is a $\mathrm{Y}$-shaped glycoprotein of molar mass about $150\ \mathrm{kg\,mol^{-1}}$: two identical heavy chains and two identical light chains, held by disulfides. Each arm (the **Fab**) ends in a variable domain pair whose six **complementarity-determining regions** (CDRs) — loops of hypervariable sequence — form the binding site, or paratope; the stem (the **Fc**) is constant within a subclass and carries the molecule's interactions with the immune system and with the recycling receptor FcRn.

::: definition Monoclonal antibody, affinity and avidity {#def-mab}
A **monoclonal antibody** is a single molecular species of immunoglobulin, all copies having the same sequence and therefore the same specificity, produced from a single clone of cells. Its interaction with antigen is described by
- the **affinity** $K_\mathrm{d}$ of one paratope for one epitope, typically $10^{-7}$ to $10^{-11}\ \mathrm{mol\,dm^{-3}}$ — reached because the CDR loops bury $600$–$900\ \text{Å}^2$ of a protein surface and need no pocket at all; and
- the **avidity**, the apparent affinity of the bivalent molecule for a surface bearing many copies of the antigen. When both arms engage, dissociation requires both to let go at once, and the apparent $K_\mathrm{d}$ can be smaller than the monovalent value by two to four orders of magnitude.

Avidity is a kinetic and geometric effect, not a thermodynamic property of the paratope, and it depends on antigen density and spacing: the second binding event is an intramolecular process whose effective concentration ([[medicinal-chemistry/hits-and-leads#eq-linking]]) depends on how far apart the epitopes are.
:::

The *recognition* problem is thus solved in a way no small molecule can match: an antibody can distinguish two closely related proteins, bind a flat surface, and be raised against almost any antigen. Everything else about an antibody follows from its size and its protein nature.

- **Route.** It cannot be swallowed (it would be digested, and could not be absorbed intact), so it is given intravenously or subcutaneously.
- **Distribution.** It stays largely in plasma and interstitial fluid, with a volume of distribution of a few litres, and it does not enter cells or cross the blood–brain barrier appreciably.
- **Elimination.** It is not metabolised by cytochrome P450 enzymes and not filtered by the kidney (it is far above the cut-off); it is catabolised to amino acids in lysosomes after fluid-phase or receptor-mediated uptake. Crucially, IgG that reaches an acidic endosome is bound by **FcRn**, which returns it to the cell surface and releases it at neutral pH — a salvage pathway that gives IgG1 a half-life of about three weeks. Mutations in the Fc that strengthen FcRn binding at pH 6 extend the half-life further, which is a protein-engineering analogue of the lipidation trick.
- **Dose.** Because a $150\ \mathrm{kg\,mol^{-1}}$ molecule carries $10^3$ times the mass per binding site of a $400\ \mathrm{g\,mol^{-1}}$ drug, antibody doses are quoted in $\mathrm{mg\,kg^{-1}}$ and amount to hundreds of milligrams, which is why they are expensive and why concentrated subcutaneous formulations are a hard pharmaceutical problem.
- **Immunogenicity.** A foreign protein provokes anti-drug antibodies that can neutralise it or accelerate its clearance. This drove the central chemical history of the field.

::: example Why antibodies are dosed in milligrams per kilogram {#ex-dose}
An antibody of molar mass $150\ \mathrm{kg\,mol^{-1}}$ is given to a $70\ \mathrm{kg}$ adult at $2.0\ \mathrm{mg\,kg^{-1}}$, and distributes initially in a plasma volume of $3.0\ \mathrm{dm^3}$. Calculate the initial plasma concentration in both $\mathrm{mg\,dm^{-3}}$ and $\mathrm{nmol\,dm^{-3}}$, and compare with the concentration a $400\ \mathrm{g\,mol^{-1}}$ drug would reach from a $10\ \mathrm{mg}$ dose in the same volume.
::: solution
Dose $= 2.0 \times 70 = 140\ \mathrm{mg}$, so
$$
C = \frac{140\ \mathrm{mg}}{3.0\ \mathrm{dm^3}} = 46.7\ \mathrm{mg\,dm^{-3}} = \frac{46.7\times10^{-3}\ \mathrm{g\,dm^{-3}}}{1.50\times10^{5}\ \mathrm{g\,mol^{-1}}} = 3.1\times10^{-7}\ \mathrm{mol\,dm^{-3}} = 3.1\times10^{2}\ \mathrm{nmol\,dm^{-3}}.
$$
The small molecule: $10\ \mathrm{mg}/3.0\ \mathrm{dm^3} = 3.3\ \mathrm{mg\,dm^{-3}}$, which is $3.3\times10^{-3}/400 = 8.3\times10^{-6}\ \mathrm{mol\,dm^{-3}} = 8.3\ \mu\mathrm{mol\,dm^{-3}}$.

So $14$ times the mass of antibody gives $27$ times *fewer* molecules. Antibodies get away with this because their targets are present at low concentration and because their affinity is high: at $K_\mathrm{d} = 1\ \mathrm{nmol\,dm^{-3}}$, a concentration of $310\ \mathrm{nmol\,dm^{-3}}$ is more than $300$ times $K_\mathrm{d}$ and saturates the target ([[medicinal-chemistry/drug-targets#eq-occupancy]]). But the arithmetic also explains the limits of the modality: a target present at micromolar concentration, or one that is turned over rapidly, demands a molar dose an antibody cannot deliver — this is **target-mediated drug disposition**, in which the target itself is a significant route of elimination and the kinetics become nonlinear.
:::
:::

### From mouse to human

César Milstein and Georges Köhler's hybridoma method (1975; Nobel Prize 1984) made monoclonal antibodies available by fusing an antibody-producing B cell with a myeloma cell to give an immortal clone. The antibodies were murine, and the first therapeutic one, muromonab-CD3 (1986), showed the consequence: patients mounted an immune response against it. The next twenty years were spent making antibodies progressively less foreign, by protein engineering that is really molecular surgery on a conserved scaffold.

| generation | construction | example |
|---|---|---|
| murine (`-omab`) | hybridoma, mouse sequence throughout | muromonab-CD3 (1986) |
| chimeric (`-ximab`) | murine variable domains grafted onto human constant domains | rituximab (1997) |
| humanised (`-zumab`) | murine CDR loops grafted onto a human framework | trastuzumab (1998) |
| human (`-umab`) | phage display from human repertoires, or transgenic mice | adalimumab (2002) |

**Phage display**, developed from George Smith's 1985 demonstration that a peptide could be expressed on a bacteriophage's coat and selected by binding, and turned into an antibody technology by Greg Winter, John McCafferty and colleagues in 1990, is the method that made fully human antibodies routine: a library of $10^{9}$–$10^{11}$ variable-domain genes is displayed on phage, panned against the antigen, and the binders amplified and sequenced. It is directed evolution in a test tube, and the 2018 Nobel Prize in Chemistry recognised it alongside the directed evolution of enzymes. (The classic `-omab`/`-ximab`/`-zumab`/`-umab` naming scheme was replaced by the World Health Organization with a new set of suffixes in 2021, so the stem no longer reveals the construction of recently named antibodies.)

An antibody acts by one of a handful of mechanisms, and the mechanism dictates the engineering. It may simply **neutralise** — bind a cytokine or a virus so that it cannot bind its receptor — in which case the Fc is a liability and may be engineered to be inert. It may **block** a receptor, or **agonise** it. Or its purpose may be to mark a cell for destruction, in which case the Fc's recruitment of immune effector cells and of complement is the point, and the glycosylation that controls those interactions becomes a critical quality attribute of the manufacturing process.

### Fragments, bispecifics and conjugates

Once the scaffold is understood as modular, pieces of it can be used alone or recombined.

- **Fragments.** A Fab ($\approx 50\ \mathrm{kg\,mol^{-1}}$) or a single-chain variable fragment, scFv ($\approx 25\ \mathrm{kg\,mol^{-1}}$), keeps the paratope and discards the Fc. It penetrates tissue better and clears in hours instead of weeks — which is desirable for an imaging agent or an antidote, and a problem for a chronic therapy, so fragments are often PEGylated to restore a useful half-life.
- **Bispecifics.** Two different paratopes in one molecule can bring two things together. Blinatumomab, a tandem scFv construct, binds CD19 on a B cell with one arm and CD3 on a T cell with the other, forcing the two cells into contact; other bispecifics bridge two receptors, or two epitopes of one antigen for avidity.
- **Antibody–drug conjugates (ADCs).** Here the antibody is a delivery vehicle: a cytotoxic payload is attached through a linker, the conjugate is internalised after binding its antigen, and the payload is released inside the cell. The design problem is almost entirely linker chemistry.

::: definition Drug-to-antibody ratio, and the parts of an ADC {#def-adc}
An **antibody–drug conjugate** consists of an antibody, a **linker** and a **payload**, and is characterised by its **drug-to-antibody ratio** (DAR), the average number of payload molecules per antibody — typically $2$–$4$ for conventional conjugates and up to $8$ for some newer ones. Conjugation chemistry determines the distribution of DAR: lysine acylation gives a broad, heterogeneous distribution, reduction of interchain disulfides followed by thiol–maleimide addition gives an even distribution, and site-specific methods (engineered cysteines, enzymatic ligation) give a single species. Linkers are
- **cleavable** — a dipeptide (valine–citrulline) cut by lysosomal cathepsin B, a hydrazone hydrolysed at endosomal pH, or a disulfide reduced by intracellular glutathione — which release the free payload and allow it to diffuse into neighbouring cells; or
- **non-cleavable** — a thioether, which releases the payload only when the antibody is degraded, as a payload–linker–amino-acid adduct that stays in the cell that took it up.

The payload must be far more potent than a conventional drug, with $\mathrm{IC_{50}}$ in the picomolar to low nanomolar range, because so few molecules are delivered; and the conjugate's plasma stability sets the therapeutic window, since payload released in circulation produces exactly the toxicity the antibody was meant to avoid.
:::

::: example How many payload molecules reach a cell? {#ex-adc}
An ADC has DAR $= 3.0$. A target cell displays $5.0\times10^{4}$ copies of the antigen, all of which are occupied and internalised once, and the cell's volume is $1.5\ \mathrm{pL}$. Estimate the intracellular concentration of released payload, and compare it with a payload $\mathrm{IC_{50}}$ of $0.5\ \mathrm{nmol\,dm^{-3}}$. Also calculate the mass fraction of payload in the conjugate if the payload–linker has $M = 1.2\ \mathrm{kg\,mol^{-1}}$ and the antibody $148\ \mathrm{kg\,mol^{-1}}$.
::: solution
Payload molecules delivered: $5.0\times10^{4} \times 3.0 = 1.5\times10^{5}$. In moles,
$$
n = \frac{1.5\times10^{5}}{6.022\times10^{23}\ \mathrm{mol^{-1}}} = 2.49\times10^{-19}\ \mathrm{mol},
$$
and in a volume of $1.5\ \mathrm{pL} = 1.5\times10^{-12}\ \mathrm{dm^3}$,
$$
c = \frac{2.49\times10^{-19}\ \mathrm{mol}}{1.5\times10^{-12}\ \mathrm{dm^3}} = 1.66\times10^{-7}\ \mathrm{mol\,dm^{-3}} = 0.17\ \mu\mathrm{mol\,dm^{-3}}.
$$
That is $330$ times the payload's $\mathrm{IC_{50}}$ — enough, and the reason a single round of internalisation can kill the cell, but not by a large margin. The calculation also shows where ADCs fail: an antigen present at $10^{3}$ copies per cell rather than $5\times10^{4}$ delivers fiftyfold less, bringing the intracellular concentration to a few nanomoles per cubic decimetre, barely above $\mathrm{IC_{50}}$, and a payload only moderately potent then does nothing. Antigen copy number, internalisation rate and payload potency are a single design calculation.

Mass fraction of payload: $3.0 \times 1.2/(148 + 3.0\times1.2) = 3.6/151.6 = 2.4\ \%$. The conjugate is $97\ \%$ antibody by mass, so the dose is set by antibody-related exposure while the toxicity is often set by the $2.4\ \%$ — one reason the therapeutic window of an ADC is narrow and plasma stability of the linker matters so much.
:::
:::

::: widget plot
f: 100*exp(-0.6931*x/21); 100*exp(-0.6931*x/0.25)
x: 0, 60
y: 0, 105
labels: \text{antibody, } t_{1/2} = 21\ \text{d}; \text{small molecule, } t_{1/2} = 6\ \text{h}
hlines: 50
caption: Fraction of an initial dose remaining against time $x$ in days, for an IgG1 antibody recycled by FcRn ($t_{1/2} \approx 3$ weeks) and for a typical small molecule ($t_{1/2} = 6\ \mathrm{h}$). The small-molecule curve has fallen below $0.1\ \%$ before the first day is out, which is why such drugs are taken daily; the antibody is still at a third of its initial concentration after a month, which is why antibodies are given every two to four weeks and why an adverse effect cannot be stopped by withdrawing the dose.
:::

::: warning Four things biologics are not {#warn-biologics}
1. **They are not more "natural" and therefore safer.** A monoclonal antibody is an engineered protein whose target engagement lasts for weeks and cannot be reversed by stopping the dose; immunogenicity, infusion reactions and exaggerated pharmacology are its characteristic risks, in place of the metabolism-driven risks of small molecules.
2. **They are not free of chemistry.** Deamidation of asparagine, isomerisation of aspartate, oxidation of methionine, disulfide scrambling, glycation and aggregation are all ordinary reactions of functional groups, and controlling them is what protein formulation is about.
3. **A biosimilar is not a generic.** A small-molecule generic is the same molecule; a biosimilar is a different manufacturing process's version of a protein whose glycosylation and microheterogeneity cannot be reproduced exactly, so it requires its own comparability and clinical evidence.
4. **"Undruggable" means "not druggable by a small molecule".** Modality choice is a chemical judgement about the target's surface, location and turnover — and the answer changes when a new modality appears, as the degraders of the last section show.
:::

## Oligonucleotide therapies: specificity is free, delivery is everything

### Two mechanisms

A drug made of nucleic acid recognises its target by base pairing, which means its specificity is a matter of sequence arithmetic rather than of molecular design. Two mechanisms dominate.

::: definition Antisense oligonucleotides and small interfering RNA {#def-aso}
An **antisense oligonucleotide (ASO)** is a single-stranded, chemically modified oligonucleotide, typically $16$–$21$ nucleotides long, complementary to a target RNA. Depending on its chemistry it can
- recruit **RNase H1**, which cleaves the RNA strand of an RNA–DNA duplex, destroying the target transcript (this requires a stretch of DNA-like residues, hence the "gapmer" design: modified wings for stability and affinity, a central DNA window for the enzyme);
- **block** the RNA sterically, redirecting splicing (as nusinersen does, promoting inclusion of an exon in the *SMN2* transcript), blocking translation initiation, or preventing a protein from binding.

A **small interfering RNA (siRNA)** is a short double-stranded RNA, usually $21$–$23$ base pairs with a $2$-nucleotide overhang, one strand of which (the guide) is loaded into the Argonaute protein of the **RNA-induced silencing complex**, which then cleaves complementary transcripts catalytically. The mechanism was identified in *Caenorhabditis elegans* by Andrew Fire and Craig Mello in 1998 (Nobel Prize 2006).

The difference matters for design: an ASO is a single strand that works in the nucleus and the cytoplasm and whose chemistry may be modified almost anywhere, while an siRNA must be recognised by a protein machine, which restricts how much of it can be modified, and acts only in the cytoplasm — but is catalytic, so one guide strand destroys many transcripts.
:::

::: example How long must an oligonucleotide be to be unique? {#ex-unique}
Human mature transcripts amount to of the order of $2\times10^{8}$ nucleotides of sequence. Estimate the shortest oligonucleotide length that could be expected to match one site only, treating the sequence as random with equal base frequencies. Why are therapeutic oligonucleotides $18$–$21$ nucleotides long rather than that minimum?
::: solution
There are $4^{n}$ distinct sequences of length $n$, and a random target of $N$ nucleotides contains about $N$ sites, so the expected number of matches is $N/4^{n}$. Uniqueness needs $4^{n} \gtrsim N$:
$$
n \gtrsim \frac{\log_{10}(2\times10^{8})}{\log_{10} 4} = \frac{8.30}{0.602} = 13.8,
$$
so $14$ nucleotides. At $n = 14$, $4^{14} = 2.7\times10^{8}$ and the expected number of chance matches is $0.7$ — of order one, which is exactly the borderline.

Longer oligonucleotides are used for three reasons. First, the margin: at $n = 18$, $4^{18} = 6.9\times10^{10}$, so chance perfect matches are $300$ times less likely, and more importantly *near*-matches (one or two mismatches) are far less likely to be functional. Second, duplex stability: $\Delta G$ of hybridisation grows with length, and a short duplex may not form stably at body temperature. Third, the real sequence is not random — genomes are full of repeats and related gene families — so the random estimate is optimistic and off-target hybridisation must be checked against the actual transcriptome, not calculated.

A fourth consideration limits length from above: longer oligonucleotides are more expensive, are cleared faster from some tissues and tolerate mismatches better, which paradoxically *reduces* discrimination between a target and a close relative. The window of $18$–$21$ nucleotides is the compromise.
:::
:::

::: widget plot
f: x*log10(4)
x: 8, 24
y: 4, 15
hlines: 8.3
labels: \log_{10}(\text{distinct sequences of length } x)
caption: The sequence arithmetic of [[#ex-unique]]: $\log_{10}(4^{n}) = n\log_{10}4$ against oligonucleotide length $n$. The horizontal line is $\log_{10}$ of the number of nucleotides in the human transcriptome, about $2\times10^{8}$: lengths to the right of the crossing at $n \approx 14$ are expected to be unique, and each further nucleotide multiplies the margin by four. No small-molecule modality has a specificity argument this simple — which is why the hard problems of oligonucleotide therapy are all about chemistry and delivery rather than recognition.
:::

### The chemistry that makes an oligonucleotide a drug

An unmodified oligonucleotide is useless as a medicine: nucleases in plasma destroy it in minutes, it is a polyanion of molar mass $6$–$7\ \mathrm{kg\,mol^{-1}}$ with dozens of negative charges, and it cannot cross a membrane. Four decades of chemistry answer these problems, and almost all of it is modification at three positions — the phosphate, the 2′ position of the sugar, and the ends.

- **Phosphorothioate backbone.** Replacing one non-bridging phosphate oxygen by sulfur gives dramatic nuclease resistance and promotes binding to plasma proteins, which keeps the oligonucleotide in circulation long enough to be taken up by tissues. It creates a stereocentre at each phosphorus, so a fully phosphorothioate 20-mer is a mixture of $2^{19}$ diastereomers unless the synthesis is stereocontrolled — a notable analytical and regulatory problem, and an area of current chemistry.
- **2′ modifications.** 2′-*O*-methyl and 2′-*O*-(2-methoxyethyl) (MOE) groups force the sugar into the RNA-like *N*-type pucker, which raises duplex melting temperature and blocks nucleases; **locked nucleic acid** (LNA), in which a methylene bridge ties the 2′-oxygen to the 4′-carbon, raises $T_\mathrm{m}$ by several degrees per residue and allows shorter oligonucleotides. Such residues cannot be read by RNase H1, hence the gapmer architecture.
- **End caps and conjugates.** The decisive advance in systemic delivery was a *targeting* conjugate rather than a backbone change: a **triantennary *N*-acetylgalactosamine (GalNAc)** cluster binds the asialoglycoprotein receptor, which is expressed at very high density on liver hepatocytes and internalises constitutively. Conjugated siRNAs and ASOs are thus delivered to the liver with great efficiency and at modest dose, and the effect of a single dose can last months because the oligonucleotide is released slowly from intracellular depots. Liver targets are consequently where this modality has succeeded most.
- **Lipid nanoparticles.** The alternative is a formulation: an ionisable lipid (with a $\mathrm{p}K_\mathrm{a}$ near $6.5$, so that it is neutral in blood and becomes cationic in the acidifying endosome, which drives membrane fusion and escape), a helper phospholipid, cholesterol and a PEG–lipid, assembled around the nucleic acid. This is how the first siRNA drug, patisiran (2018), is delivered, and how mRNA vaccines are delivered — the latter also depending on Katalin Karikó and Drew Weissman's 2005 finding that replacing uridine with a modified nucleoside greatly reduces the innate immune response to exogenous RNA (Nobel Prize 2023).

The field's history reads as a series of chemistry solutions to the same problem. Paul Zamecnik and Mary Stephenson demonstrated antisense inhibition in 1978; fomivirsen, approved in 1998, was the first ASO medicine and was injected directly into the eye, a compartment that needs no delivery chemistry at all; the systemically useful drugs arrived only after the 2′-MOE phosphorothioate gapmer and the GalNAc conjugate existed. **Delivery, not potency or specificity, has been the rate-limiting chemistry of the modality**, and the compartments reached so far — eye, liver, central nervous system by direct injection, and muscle with difficulty — are those where a chemical or anatomical answer has been found.

## Targeted protein degraders: a small molecule that recruits a ligase

### Event-driven pharmacology

Everything so far in this course has assumed that a drug works by *occupying* its target: the effect lasts while the drug is bound, and [[medicinal-chemistry/drug-targets#eq-occupancy]] converts concentration into effect. A **degrader** works differently. It is a bifunctional molecule — a ligand for the target at one end, a ligand for an E3 ubiquitin ligase at the other, joined by a linker — and its function is to hold the two proteins together long enough for the ligase to transfer ubiquitin onto the target. The ubiquitinated protein is then destroyed by the proteasome, and the degrader is released to do it again. The pharmacology is **event-driven** and catalytic rather than occupancy-driven and stoichiometric, which has four consequences.

1. The target need not have a functional pocket, only a *bindable* surface, since the ligand need not inhibit anything. This brings into range scaffolding proteins and transcription factors that no inhibitor could control.
2. All the target's functions disappear, not only the one an active site performs.
3. The effect outlasts the drug's presence: it ends only when the cell resynthesises the protein, exactly as for the covalent inhibitors of [[medicinal-chemistry/drug-case-studies]].
4. The concentration–effect curve is not monotonic, for the reason derived next.

The idea was demonstrated by Kathleen Sakamoto, Raymond Deshaies, Craig Crews and colleagues in 2001 with a peptide-based construct, and became practical when small-molecule ligands for E3 ligases were found: for von Hippel–Lindau (VHL), by design from the hydroxyproline peptide it recognises; and for **cereblon** (CRBN), by the discovery, reported by Takumi Ito and colleagues in 2010, that cereblon is the target of thalidomide and its analogues. The immunomodulatory drugs lenalidomide and pomalidomide turned out to be **molecular glues**: monovalent small molecules that do not link two ligands but reshape the ligase's surface so that it recruits a protein it would not otherwise touch, and degrades it. A glue is smaller and more drug-like than a bifunctional degrader; a bifunctional degrader is more designable, because its two halves can be optimised separately.

::: proposition Ternary complex formation and the hook effect {#prop-ternary}
Let a bifunctional degrader D bind the target T with dissociation constant $K_\mathrm{T}$ and the ligase E with $K_\mathrm{E}$, and let the **cooperativity**
$$
\alpha = \frac{K_\mathrm{E}}{K_\mathrm{E}^\mathrm{ternary}} = \frac{K_\mathrm{T}}{K_\mathrm{T}^\mathrm{ternary}}
$$ {#eq-alpha}
measure how much more tightly each partner binds when the other is already bound ($\alpha > 1$ positive cooperativity, from direct protein–protein contacts in the complex; $\alpha < 1$ negative, from steric clash). With the ligase present at a fixed total concentration $E_\mathrm{tot}$ in excess over the target, and all equilibria rapid, the fraction of target held in the productive ternary complex is
$$
\theta_\mathrm{TDE} = \frac{d\,e}{1 + d + d\,e}, \qquad d = \frac{[\mathrm{D}]}{K_\mathrm{T}}, \qquad e = \frac{\alpha E_\mathrm{tot}/K_\mathrm{E}}{1 + [\mathrm{D}]/K_\mathrm{E}},
$$ {#eq-ternary}
where $d$ measures binary binding to the target and $e$ the availability of ligase for the ternary step, enhanced by $\alpha$ and diminished by the free ligase that the binary complex DE has consumed. Because $e$ falls as $[\mathrm{D}]$ rises, $\theta_\mathrm{TDE}$ passes through a **maximum** — the **hook effect**: at high degrader concentration both proteins are saturated with separate copies of the drug, and nothing is brought together. The maximum lies at $[\mathrm{D}] = \sqrt{K_\mathrm{T}K_\mathrm{E}}$, which for $K_\mathrm{T} = K_\mathrm{E} = K$ is $[\mathrm{D}] = K$.
:::

::: proof Where the maximum lies
Take $K_\mathrm{T} = K_\mathrm{E} = K$ and write $d = [\mathrm{D}]/K$ and $c = \alpha E_\mathrm{tot}/K$, so that $e = c/(1+d)$. Substituting into [[#eq-ternary]],
$$
\theta_\mathrm{TDE} = \frac{d\,c/(1+d)}{1 + d + d\,c/(1+d)} = \frac{dc}{(1+d)^2 + dc}.
$$
Differentiating with respect to $d$ and setting the numerator of the derivative to zero,
$$
c\left[(1+d)^2 + dc\right] - dc\left[2(1+d) + c\right] = 0 \;\Longrightarrow\; (1+d)^2 = 2d(1+d) \;\Longrightarrow\; 1 + d = 2d,
$$
so $d = 1$, that is $[\mathrm{D}] = K$, and the maximum value is
$$
\theta_\mathrm{TDE}^\mathrm{max} = \frac{c}{4 + c}, \qquad c = \frac{\alpha E_\mathrm{tot}}{K}.
$$ {#eq-hookmax}
Two readings. The *position* of the optimum is set by the two dissociation constants alone, so it cannot be moved by changing the cooperativity or the amount of ligase; and the *height* is set by $c$, so positive cooperativity ($\alpha > 1$) and an abundant ligase raise the ceiling, while $\alpha < 1$ lowers it. That is why degrader design is as much about engineering the protein–protein interface of the ternary complex as about affinity for either protein: $\alpha$ multiplies the ceiling without moving the optimum. The derivation assumes rapid equilibrium, ligase in excess, no degradation during the measurement and a single binding site each; in a cell the target is simultaneously being destroyed and resynthesised, so the measured quantities are the concentration giving half-maximal degradation ($\mathrm{DC_{50}}$) and the maximal depletion ($D_\mathrm{max}$) rather than $\theta_\mathrm{TDE}$ itself.
:::

::: widget plot
f: ((10^x/k)*((a*u/k)/(1 + 10^x/k)))/(1 + 10^x/k + (10^x/k)*((a*u/k)/(1 + 10^x/k)))
x: -1, 6
y: 0, 1.05
sliders: k=100:10:1000:10; u=50:5:500:5; a=2:0.2:20:0.2
labels: \theta_\mathrm{TDE}
caption: The hook effect of [[#prop-ternary]]: fraction of target in the ternary complex against $x = \log_{10}([\mathrm{D}]/\mathrm{nmol\,dm^{-3}})$, with $k = K_\mathrm{T} = K_\mathrm{E}$ and $u = E_\mathrm{tot}$ in $\mathrm{nmol\,dm^{-3}}$ and $a = \alpha$. The maximum sits at $[\mathrm{D}] = k$ wherever the sliders are put, as [[#eq-hookmax]] requires, while raising $u$ or $a$ raises the peak. Beyond the peak more drug does less: the binary complexes DT and DE out-compete the complex that does the work. Nothing in occupancy-driven pharmacology behaves like this, and it is the reason degrader dose–response curves must be measured over a wide concentration range before a potency is quoted.
:::

::: example A degrader at two concentrations {#ex-hook}
A bifunctional degrader has $K_\mathrm{T} = K_\mathrm{E} = 100\ \mathrm{nmol\,dm^{-3}}$ and cooperativity $\alpha = 2.0$; the ligase is present at $E_\mathrm{tot} = 50\ \mathrm{nmol\,dm^{-3}}$. Calculate the fraction of target in the ternary complex at $[\mathrm{D}] = 100\ \mathrm{nmol\,dm^{-3}}$ and at $[\mathrm{D}] = 10\ \mu\mathrm{mol\,dm^{-3}}$, and comment.
::: solution
Here $c = \alpha E_\mathrm{tot}/K = (2.0)(50)/100 = 1.00$. At $[\mathrm{D}] = K$, $d = 1$, which is the optimum, so by [[#eq-hookmax]]
$$
\theta_\mathrm{TDE} = \frac{c}{4+c} = \frac{1.00}{5.00} = 0.200.
$$
At $[\mathrm{D}] = 10\ \mu\mathrm{mol\,dm^{-3}}$, $d = 100$ and $e = c/(1+d) = 1.00/101 = 9.90\times10^{-3}$, so
$$
\theta_\mathrm{TDE} = \frac{100 \times 9.90\times10^{-3}}{1 + 100 + 100\times9.90\times10^{-3}} = \frac{0.990}{101.99} = 9.7\times10^{-3}.
$$
A hundredfold increase in concentration has reduced the productive complex twentyfold. Note also that the peak itself is only $20\ \%$: the ternary complex is never the majority species here, yet the degrader can still deplete the target almost completely, because degradation is catalytic — each ubiquitination event is permanent and the degrader is released and reused, so what matters is the rate of ternary-complex turnover integrated over hours, not the instantaneous fraction.

The sensitivity to $\alpha$ is worth noticing. Raising the cooperativity to $\alpha = 10$ gives $c = 5.0$ and a peak of $5.0/9.0 = 56\ \%$, at the same concentration; a negatively cooperative pair, $\alpha = 0.2$, gives $c = 0.10$ and a peak of $2.4\ \%$. Since $\alpha$ reflects direct contacts between the two proteins in the complex, it is tuned by the linker's length, rigidity and attachment points — which is why degrader optimisation campaigns vary linkers far more than they vary either ligand, and why the quantities actually reported are $\mathrm{DC_{50}}$ and $D_\mathrm{max}$ measured in cells.
:::
:::

Degraders are large by small-molecule standards — commonly $0.8$–$1.2\ \mathrm{kg\,mol^{-1}}$, with many rotatable bonds and high polar surface area — so they sit in bRo5 space and their absorption is a genuine problem; some are nonetheless orally active, which was not expected. Their other characteristic difficulties are resistance by loss of the recruited ligase (the drug fails even though the target is unchanged), the hook effect in dose finding, and the fact that the target's complete removal may be less tolerable than its inhibition.

## Choosing a modality

::: quiz Which modality for which target?
A target has been validated genetically. Which modality is the most reasonable first choice in each case?

- [x] A secreted cytokine that acts by binding a receptor over a flat $1800\ \text{Å}^2$ interface: an antibody.
- [x] An intracellular transcription factor with no enzymatic activity but a shallow ligandable groove: a degrader or molecular glue.
- [ ] A liver-expressed enzyme whose substrate pocket is deep and hydrophobic: an antibody, because antibodies are more specific.
- [x] A hepatic protein for which no small-molecule or antibody approach exists, but whose transcript sequence is known: a GalNAc-conjugated siRNA.
::: solution
The first, second and fourth are right. A large flat interface gives a small molecule nothing to bury itself in, while an antibody's CDR loops are built for exactly that geometry and for an extracellular target. A transcription factor cannot be inhibited in the ordinary sense, but a ligand that merely *binds* it suffices to recruit a ligase, so a degrader or glue is the natural choice. A hepatocyte target whose transcript is known is the single best case for oligonucleotide therapy, because the asialoglycoprotein receptor solves the delivery problem.

The third is wrong, and wrong in an instructive way: a deep hydrophobic pocket on an intracellular enzyme is the ideal small-molecule target, and an antibody could not reach it at all, since it does not enter cells. "More specific" is also too simple — an antibody is highly specific for its epitope, but a well-designed small molecule can be highly selective too, and selectivity is only one of the properties being chosen between.
:::
:::

::: history From extracted insulin to designed degraders {#hist-modality}
- **1922** — Insulin extracted from pancreas by Frederick Banting, Charles Best, James Collip and John Macleod is first given to a patient: the first protein medicine, decades before proteins could be made deliberately.
- **1953–1963** — Vincent du Vigneaud synthesises oxytocin, the first peptide hormone made by chemistry; Bruce Merrifield introduces solid-phase peptide synthesis in 1963.
- **1975** — Georges Köhler and César Milstein describe the hybridoma, making monoclonal antibodies available; the first therapeutic monoclonal, muromonab-CD3, is approved in 1986.
- **1978–1998** — Paul Zamecnik and Mary Stephenson show antisense inhibition of viral replication; fomivirsen, the first antisense medicine, is approved in 1998.
- **1982** — Recombinant human insulin becomes the first medicine made by recombinant DNA technology, ending the use of animal pancreas as a source.
- **1990** — Greg Winter, John McCafferty and colleagues display antibody fragments on bacteriophage, building on George Smith's 1985 phage display; the first fully human antibody drug, adalimumab, is approved in 2002 (Nobel Prize in Chemistry 2018).
- **1998–2018** — Andrew Fire and Craig Mello report RNA interference (Nobel Prize 2006); patisiran, the first siRNA medicine, is approved in 2018 after lipid-nanoparticle and GalNAc-conjugate chemistry solves delivery.
- **2001–2010** — Kathleen Sakamoto, Raymond Deshaies, Craig Crews and colleagues demonstrate targeted degradation with a bifunctional molecule; Takumi Ito and colleagues identify cereblon as thalidomide's target in 2010, giving the field its most used E3 ligase handle.
:::

## Where this leads

The modalities are converging rather than competing. Antibody–oligonucleotide and peptide–drug conjugates borrow the antibody's targeting for another payload; radioligand therapies replace the cytotoxin with a radionuclide; bispecific antibodies and engineered cells (CAR-T) make the immune system the effector; and the degraders show that a small molecule can be given a function other than inhibition, which has opened the related chemistries of molecular glues, covalent chemical biology and induced proximity in general. What does not change is the chemistry of the four problems: recognition, stability, delivery and manufacture.

Each modality also changes what the development path of [[medicinal-chemistry/drug-development]] must contain: a protein needs immunogenicity assessment and a comparability package rather than a battery of genotoxicity assays, an oligonucleotide needs hybridisation-dependent and -independent off-target analysis, and a degrader needs the species-dependence of its ligase binding examined before an animal study can be interpreted. The binding and selectivity theory of [[medicinal-chemistry/drug-targets]] and [[medicinal-chemistry/drug-binding]] applies to all of them; the ADME rules of [[medicinal-chemistry/pharmacokinetics]] apply fully only to the first.

::: summary Key takeaways
- Modality is a design choice driven by the target: location (inside or outside the cell), interface geometry (pocket or flat surface), the required duration and the cost of goods ([[#def-modality]]). "Undruggable" means only "not druggable by a small molecule".
- Peptides have recognition for free and everything else against them. The standard fixes are unnatural residues at cleavage sites, cyclisation and stapling, and half-life extension by PEGylation or albumin binding, which lengthens $t_{1/2}$ by the factor $1/f_\mathrm{u}$ for a low-extraction clearance route ([[#prop-albumin]], [[#ex-lipid]]).
- An antibody binds flat epitopes with $600$–$900\ \text{Å}^2$ of buried surface and nanomolar or better affinity, gains avidity from bivalence, is recycled by FcRn to a half-life of about three weeks, and must be injected ([[#def-mab]]). Its molar dose is small even when its mass dose is large ([[#ex-dose]]).
- An ADC is a delivery device whose design is linker chemistry: DAR, cleavable against non-cleavable linker, payload potency in the picomolar range, and antigen copy number all enter one calculation of how much payload reaches the cytosol ([[#def-adc]], [[#ex-adc]]).
- Oligonucleotide specificity is sequence arithmetic — $4^{14} > 2\times10^{8}$, so $14$ nucleotides would suffice in a random transcriptome and $18$–$21$ are used for margin ([[#ex-unique]]) — while the real chemistry is the phosphorothioate backbone, 2′ modifications, the gapmer architecture, and delivery by GalNAc conjugation or lipid nanoparticle.
- A degrader is catalytic and event-driven: it needs a bindable surface rather than a functional pocket, removes all of the target's functions, and shows a hook effect, with the ternary complex maximal at $[\mathrm{D}] = \sqrt{K_\mathrm{T}K_\mathrm{E}}$ and a ceiling $c/(4+c)$, $c = \alpha E_\mathrm{tot}/K$, set by available ligase and cooperativity ([[#prop-ternary]], [[#eq-hookmax]]).
- In every modality the same four problems recur — recognition, metabolic or chemical stability, delivery to the right compartment, and manufacture — and each modality is best understood as a particular set of answers to them.
:::

## Exercises

::: exercise Molar concentration of an antibody dose {level=1 check="310"}
An antibody of molar mass $150\ \mathrm{kg\,mol^{-1}}$ is given to a $70\ \mathrm{kg}$ adult at $2.0\ \mathrm{mg\,kg^{-1}}$ and initially distributes in $3.0\ \mathrm{dm^3}$ of plasma. Calculate the initial plasma concentration. (Enter the concentration in $\mathrm{nmol\,dm^{-3}}$ to two significant figures.)
::: solution
Dose $= 140\ \mathrm{mg}$; $C = 140/3.0 = 46.7\ \mathrm{mg\,dm^{-3}}$; dividing by $1.50\times10^{5}\ \mathrm{g\,mol^{-1}}$ gives $3.1\times10^{-7}\ \mathrm{mol\,dm^{-3}} = 3.1\times10^{2}\ \mathrm{nmol\,dm^{-3}}$. Against a target bound with $K_\mathrm{d} = 1\ \mathrm{nmol\,dm^{-3}}$ this is $310$ times $K_\mathrm{d}$, which by [[medicinal-chemistry/drug-targets#eq-occupancy]] is $99.7\ \%$ occupancy.
:::
:::

::: exercise Payload content of a conjugate {level=1 check="3.1"}
An antibody–drug conjugate has DAR $= 4.0$, an antibody of molar mass $148\ \mathrm{kg\,mol^{-1}}$ and a payload–linker of molar mass $1.2\ \mathrm{kg\,mol^{-1}}$. Calculate the mass percentage of payload–linker in the conjugate. (Enter the percentage to two significant figures.)
::: solution
Mass of payload per conjugate $= 4.0 \times 1.2 = 4.8\ \mathrm{kg\,mol^{-1}}$; total $= 148 + 4.8 = 152.8\ \mathrm{kg\,mol^{-1}}$; fraction $= 4.8/152.8 = 3.1\ \%$. The conjugate is overwhelmingly antibody by mass, so its exposure behaves like an antibody's while its toxicity may be governed by the few per cent that is payload.
:::
:::

::: exercise Oligonucleotide length for a genome {level=1 check="16"}
Treating the $3.2\times10^{9}$ bases of the human genome as a random sequence, find the shortest oligonucleotide length expected to occur only once. (Enter the number of nucleotides, an integer.)
::: solution
Require $4^{n} \geq 3.2\times10^{9}$, so $n \geq \log_{10}(3.2\times10^{9})/\log_{10}4 = 9.505/0.602 = 15.8$, hence $n = 16$. The transcriptome is smaller than the genome, so the figure of $14$ in [[#ex-unique]] is the relevant one for an RNA-targeting drug; targeting DNA would need the larger number. Real sequences contain repeats, so both estimates are lower bounds.
:::
:::

::: exercise Half-life after lipidation {level=2 check="120"}
A peptide cleared only by glomerular filtration has a half-life of $1.8\ \mathrm{h}$. A fatty-acid modification reduces its unbound fraction in plasma to $f_\mathrm{u} = 0.015$, with no change in the volume of distribution or in the unbound clearance. Predict the new half-life. (Enter the half-life in h to two significant figures.)
::: solution
By [[#eq-albumin]], $\mathrm{CL} = f_\mathrm{u}\mathrm{CL_u}$ falls by $1/0.015 = 67$, so $t_{1/2} = 1.8 \times 67 = 1.2\times10^{2}\ \mathrm{h}$, about five days. The real extension is usually smaller, because binding also reduces $V$; and the calculation would not apply at all to a high-extraction clearance route ([[medicinal-chemistry/pharmacokinetics#prop-wellstirred]]).
:::
:::

::: exercise Payload delivered to a cell {level=2 check="166"}
A conjugate with DAR $= 3.0$ binds and is internalised by a cell displaying $5.0\times10^{4}$ antigen copies, all of which are used once. The cell volume is $1.5\ \mathrm{pL}$. Calculate the intracellular concentration of released payload. (Enter the concentration in $\mathrm{nmol\,dm^{-3}}$ to three significant figures.)
::: solution
Molecules delivered $= 1.5\times10^{5}$; moles $= 1.5\times10^{5}/6.022\times10^{23} = 2.49\times10^{-19}\ \mathrm{mol}$; concentration $= 2.49\times10^{-19}/1.5\times10^{-12}\ \mathrm{dm^3} = 1.66\times10^{-7}\ \mathrm{mol\,dm^{-3}} = 166\ \mathrm{nmol\,dm^{-3}}$. For a payload with $\mathrm{IC_{50}} = 0.5\ \mathrm{nmol\,dm^{-3}}$ that is a margin of about $330$, and the margin scales linearly with antigen copy number, DAR and the number of internalisation cycles.
:::
:::

::: exercise Avidity as an effective concentration {level=2 check="20"}
One Fab arm of an antibody binds its epitope with $K_\mathrm{d} = 100\ \mathrm{nmol\,dm^{-3}}$. On a cell surface carrying the antigen at high density, the bivalent antibody binds with an apparent $K_\mathrm{d} = 0.50\ \mathrm{nmol\,dm^{-3}}$. Calculate the effective concentration the second arm experiences. (Enter $E_\mathrm{M}$ in $\mu\mathrm{mol\,dm^{-3}}$ to two significant figures.)
::: hint
This is fragment linking with the two "fragments" identical: $E_\mathrm{M} = K_\mathrm{A}K_\mathrm{B}/K_\mathrm{AB}$ ([[medicinal-chemistry/hits-and-leads#eq-linking]]).
:::
::: solution
$E_\mathrm{M} = (1.0\times10^{-7})^{2}/(5.0\times10^{-10}) = 2.0\times10^{-5}\ \mathrm{mol\,dm^{-3}} = 20\ \mu\mathrm{mol\,dm^{-3}}$, corresponding to $\Delta G_\mathrm{link} = -RT\ln(E_\mathrm{M}/c^\circ) = +27\ \mathrm{kJ\,mol^{-1}}$: the hinge is far from an ideal linker, as expected for a flexible $150\ \mathrm{kg\,mol^{-1}}$ protein that must span two epitopes of fixed spacing. Avidity therefore depends on antigen density: on a surface where the epitopes are too far apart, the second arm never engages and the apparent affinity collapses to the monovalent value. This is why antibody potency measured on cells can differ by orders of magnitude between cell lines expressing different amounts of antigen.
:::
:::

::: exercise Where the hook sits {level=3 check="0.18"}
A bifunctional degrader has $K_\mathrm{T} = K_\mathrm{E} = K$, cooperativity $\alpha$, and sees a ligase at total concentration $E_\mathrm{tot}$, in excess over the target. (a) Starting from [[#eq-ternary]], show that the ternary complex is maximal at $[\mathrm{D}] = K$ and that its maximum value is $c/(4+c)$ with $c = \alpha E_\mathrm{tot}/K$. (b) Evaluate the maximum for $K = 50\ \mathrm{nmol\,dm^{-3}}$, $E_\mathrm{tot} = 30\ \mathrm{nmol\,dm^{-3}}$ and $\alpha = 1.5$. (c) Explain why a degrader can deplete a target almost completely even though the ternary complex is never more than about a fifth of it. (Enter the maximal fraction from (b) to two significant figures.)
::: hint
Write $d = [\mathrm{D}]/K$, substitute $e = c/(1+d)$, simplify $\theta$ to $dc/[(1+d)^2 + dc]$, and differentiate.
:::
::: solution
(a) With $e = c/(1+d)$,
$$
\theta = \frac{d\,c/(1+d)}{1 + d + dc/(1+d)} = \frac{dc}{(1+d)^2 + dc}.
$$
Setting $\mathrm{d}\theta/\mathrm{d}d = 0$ gives $c[(1+d)^2 + dc] = dc[2(1+d) + c]$, so $(1+d)^2 = 2d(1+d)$ and $1 + d = 2d$, that is $d = 1$ and $[\mathrm{D}] = K$. Substituting $d = 1$: $\theta_\mathrm{max} = c/(4 + c)$, which is [[#eq-hookmax]].

(b) $c = \alpha E_\mathrm{tot}/K = (1.5)(30)/50 = 0.90$, so $\theta_\mathrm{max} = 0.90/4.90 = 0.18$.

(c) Because the pharmacology is catalytic. Each passage through the ternary complex transfers ubiquitin, and ubiquitination followed by proteasomal degradation is irreversible, so the target is removed at a rate proportional to $\theta_\mathrm{TDE}$ and integrated over hours, while the degrader is released and reused. The steady-state target level is set by the ratio of its synthesis rate to its total degradation rate, as the next exercise shows, so a modest fraction in the complex at any instant can still correspond to near-complete depletion — the same logic as for the covalent inhibitors of [[medicinal-chemistry/drug-case-studies#def-mechanism]], where a small concentration destroys the whole target pool given time.
:::
:::

::: exercise Steady state and recovery under a degrader {level=3 check="22"}
A protein is made at a constant rate and degraded with a half-life of $24\ \mathrm{h}$. A degrader adds a first-order degradation pathway with rate constant $k_\mathrm{ind} = 0.50\ \mathrm{h^{-1}}$. (a) Find the steady-state level of the protein as a fraction of normal. (b) After the degrader is withdrawn, how long does the protein take to recover to half its normal level? (c) What does the comparison imply about dosing intervals, and about the protein's turnover rate as a design consideration? (Enter the recovery time in h to two significant figures.)
::: hint
Write $\mathrm{d}T/\mathrm{d}t = k_\mathrm{syn} - (k_\mathrm{deg} + k_\mathrm{ind})T$ with $k_\mathrm{deg} = \ln 2/t_{1/2}$ and $k_\mathrm{syn} = k_\mathrm{deg}T_0$; the recovery obeys the same equation with $k_\mathrm{ind} = 0$.
:::
::: solution
$k_\mathrm{deg} = \ln 2/24\ \mathrm{h} = 0.0289\ \mathrm{h^{-1}}$.

(a) At steady state $k_\mathrm{syn} = (k_\mathrm{deg} + k_\mathrm{ind})T_\mathrm{ss}$, and $k_\mathrm{syn} = k_\mathrm{deg}T_0$, so
$$
\frac{T_\mathrm{ss}}{T_0} = \frac{k_\mathrm{deg}}{k_\mathrm{deg} + k_\mathrm{ind}} = \frac{0.0289}{0.0289 + 0.50} = 0.055,
$$
a $94.5\ \%$ depletion — a figure that would be reported as $D_\mathrm{max} \approx 95\ \%$.

(b) With the drug gone, $T(t) = T_0\left[1 - (1 - 0.055)e^{-k_\mathrm{deg}t}\right]$. Setting $T/T_0 = 0.50$ gives $e^{-k_\mathrm{deg}t} = 0.50/0.945 = 0.529$, so
$$
t = \frac{\ln(1/0.529)}{0.0289\ \mathrm{h^{-1}}} = \frac{0.637}{0.0289} = 22\ \mathrm{h}.
$$

(c) The effect outlives the drug: recovery is governed by the protein's own resynthesis, with a time constant of $1/k_\mathrm{deg} = 35\ \mathrm{h}$, not by the drug's pharmacokinetics. A degrader can therefore be dosed less often than its half-life would suggest, exactly as for an irreversible inhibitor. The target's turnover rate is accordingly a property to check before choosing the modality: a protein with a half-life of minutes is barely worth degrading, since it disappears by itself and is replaced as fast; a protein with a half-life of days gives long-lasting depletion from a short exposure — and makes an adverse effect equally long-lasting, which is the safety counterpart of the same arithmetic.
:::
:::

::: exercise Choosing and justifying a modality {level=3}
A newly validated target is an intracellular adaptor protein with no catalytic activity. Its pathogenic role is to hold two signalling proteins together; structural work shows a shallow groove that binds a small fragment with $K_\mathrm{d} = 300\ \mu\mathrm{mol\,dm^{-3}}$ and high ligand efficiency, and the protein's half-life in cells is $8\ \mathrm{h}$. It is expressed in many tissues, including the brain. (a) Rule out two modalities with reasons. (b) Choose between a conventional inhibitor and a degrader, and say what you would measure to decide. (c) State the three chemical risks of your chosen route and how each would be addressed.
::: solution
(a) An **antibody** is ruled out: the target is intracellular, and a $150\ \mathrm{kg\,mol^{-1}}$ protein does not cross the plasma membrane; the brain requirement makes it worse still. An **oligonucleotide** is ruled out as a first choice because the target is expressed in many tissues including brain: systemic delivery chemistry currently reaches the liver efficiently and the central nervous system only by direct injection, so wide tissue coverage is not available — although it would be the obvious route if the target were hepatic.

(b) A conventional inhibitor would have to disrupt a protein–protein interaction from a shallow groove, which is the classic hard case: the groove can be grown into from the fragment, but the free energy available from a shallow site is limited, and inhibiting a scaffolding function requires blocking a large interface rather than an active site. A **degrader** is the better bet, precisely because it does not need the ligand to inhibit anything — the fragment's $300\ \mu\mathrm{mol\,dm^{-3}}$ affinity and high ligand efficiency ([[medicinal-chemistry/hits-and-leads#def-le]]) make it a credible starting point for the target-binding end of a bifunctional molecule. To decide, I would measure: whether growing the fragment gives any functional inhibition at all (an interaction assay) as against mere binding; whether the groove tolerates an exit vector pointing to solvent, since a linker must leave from somewhere; whether a suitable E3 ligase is expressed in the relevant tissues, including brain; and the cooperativity $\alpha$ and $\mathrm{DC_{50}}/D_\mathrm{max}$ of early bifunctional compounds ([[#prop-ternary]]). The $8\ \mathrm{h}$ protein half-life is favourable: fast enough that degradation is not pointless, slow enough that depletion persists between doses.

(c) Three risks. **Permeability and oral absorption**: a bifunctional degrader of molar mass around $1\ \mathrm{kg\,mol^{-1}}$ lies beyond the rule of five ([[#def-modality]]), and reaching the brain is harder still; address by minimising hydrogen-bond donors, using an intramolecularly shielded conformation, keeping the linker short and rigid, and accepting that a central-nervous-system degrader may not be achievable. **The hook effect and a narrow effective concentration range**: dose–response must be characterised over four or five orders of magnitude, and the margin between $\mathrm{DC_{50}}$ and the descending limb designed deliberately by balancing $K_\mathrm{T}$ and $K_\mathrm{E}$ ([[#eq-hookmax]]). **Selectivity of the degraded proteome**: a ligase recruited to a new surface may ubiquitinate neighbouring proteins, so the readout is not a binding panel but a whole-proteome measurement of what disappeared; and resistance by loss of the ligase should be anticipated.
:::
:::
