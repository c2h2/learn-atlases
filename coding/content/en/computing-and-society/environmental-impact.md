A phone weighs less than 200 grams and uses about as much electricity in a year as a kettle uses in a couple of weeks. It looks like one of the cleanest things you own. But follow it backwards and forwards in time and the picture changes. Before it reached you, rock was dug from mines on several continents, refined with heat and chemicals, made into chips in factories that use large amounts of water and energy, assembled, packed and flown or shipped around the world. While you use it, every message, photo and video passes through networks and data centres that run day and night. And when you replace it, it joins tens of millions of tonnes of electronic waste produced every year, most of which is never properly recycled.

This chapter follows that life story. We look at how to measure the environmental cost of computing over a device's whole life, at the energy used by data centres and networks, at **e-waste**, and at what designers, programmers, companies, governments and users can do to reduce the harm. Computing is also one of our best tools for understanding and protecting the environment, so we look at that side too. The aim, as in [[computing-and-society/ethics-of-technology]], is balanced judgement backed by evidence: neither "technology will save the planet" nor "technology is destroying it", but a clear view of where the costs and benefits really lie.

Numbers in this area are uncertain and change quickly. Figures from published studies are given with their source and date; figures in worked examples are **illustrative** — chosen to be realistic in size, but not the measurements of any real product.

## The life of a device {#sec-life}

To compare the environmental costs of different choices fairly, we need to count everything, not just the part we can see.

::: definition Life-cycle assessment {#def-lca}
A **life-cycle assessment** (LCA) estimates the environmental impact of a product over its whole life: **raw materials** (mining and refining), **manufacturing**, **transport**, **use** and **end of life** (reuse, recycling or disposal). Impacts include greenhouse gas emissions, energy, water, toxic pollution and land use. Greenhouse gases are usually combined into a single figure in **kilograms of carbon dioxide equivalent** (kg CO₂e): the amount of CO₂ that would cause the same warming. The emissions from making and delivering a product are its **embodied** (or embedded) emissions; those from running it are its **operational** emissions.
:::

For many personal devices the most important lesson of life-cycle assessment is surprising: **most of the emissions happen before you switch the device on**. Manufacturers' published assessments of smartphones, tablets and laptops typically attribute the large majority of lifetime emissions — often around three-quarters or more — to production, because chips are made in highly energy-intensive processes while the device itself uses little electricity. For devices that are always on and use more power, such as servers and network equipment, the use phase matters much more.

The materials matter too. A phone contains dozens of elements. Some are mined in ways that cause serious environmental and human harm: **cobalt** for batteries comes mostly from the Democratic Republic of the Congo, where some is dug by hand, sometimes by children, in dangerous conditions; **tin, tantalum, tungsten and gold** have funded armed conflict in some regions and are known as **conflict minerals** (the EU has required importers of these four to check their supply chains since 2021); **lithium** extraction can use large amounts of water in dry regions; and refining **rare earth elements**, used in magnets, speakers and motors, produces toxic and radioactive waste if poorly managed. These are environmental and ethical problems at once.

::: example Keeping a phone longer {#ex-keep}
A fictional phone has embodied emissions of $60$ kg CO₂e and uses $3$ kg CO₂e of electricity per year. How do the total emissions and the emissions **per year of use** change if it is kept for $1$ to $6$ years?
::: solution
```python
# Illustrative figures for a fictional phone, in kg of CO2e
making = 60       # raw materials, manufacturing and transport (embodied)
use_per_year = 3  # electricity for charging, per year

for years in range(1, 7):
    total = making + use_per_year * years
    print(f"years kept {years}: total {total} kg, per year {total / years:.1f} kg")
```

Output:

```text
years kept 1: total 63 kg, per year 63.0 kg
years kept 2: total 66 kg, per year 33.0 kg
years kept 3: total 69 kg, per year 23.0 kg
years kept 4: total 72 kg, per year 18.0 kg
years kept 5: total 75 kg, per year 15.0 kg
years kept 6: total 78 kg, per year 13.0 kg
```

The total grows only slowly, by $3$ kg a year, but the emissions *per year of use* fall steeply, because the $60$ kg of embodied emissions are shared over more years. Keeping the phone for $4$ years instead of $2$ cuts the yearly figure from $33$ to $18$ kg, a reduction of almost half; no amount of careful charging could achieve that. In general, per-year emissions are $\dfrac{\text{embodied}}{\text{years}} + \text{use per year}$, so when embodied emissions dominate, **using a device for longer is the most effective single choice** a user can make.
:::
:::

::: widget plot
f: M/x + u; u
x: 1, 8
y: 0, 80
sliders: M=60:10:150:5; u=3:0:30:1
labels: \text{per year of use}; \text{use only}
caption: Emissions per year of use, $\dfrac{M}{x} + u$, for a device kept $x$ years, with embodied emissions $M$ and yearly use emissions $u$ (kg CO₂e). The lower line is the use part alone, which the curve approaches as $x$ grows. With a phone-like device ($M = 60$, $u = 3$) the curve falls steeply: extra years of use make a big difference. Now model a desktop computer that uses more electricity, say $M = 150$, $u = 30$: the curve flattens sooner, and running it efficiently matters as much as keeping it longer. Where does the curve stop falling noticeably?
:::

## Energy in use: data centres and networks {#sec-energy}

Much of the computing you use does not happen on your device. Searching, streaming, messaging, storing photos in the cloud and using AI tools all rely on **data centres** — buildings full of servers, storage and network equipment — connected by networks of cables, routers and mobile masts ([[networks-advanced/cloud-computing]]).

According to the International Energy Agency's 2025 report *Energy and AI*, data centres used about **415 terawatt-hours** (TWh) of electricity in 2024, about **1.5%** of all the electricity used in the world, and the agency projected that this could roughly double, to around 945 TWh, by 2030, driven largely by AI. (A terawatt-hour is a billion kilowatt-hours; a typical UK home uses a few thousand kilowatt-hours a year.) Estimates like these carry real uncertainty, because companies do not report all their energy use and because future demand depends on how AI develops. But the direction is clear, and in some places data centres already use a large share of the local electricity supply.

Not all of a data centre's electricity reaches the computers. Cooling, power conversion, lighting and backup systems use energy too.

::: definition Power usage effectiveness {#def-pue}
The **power usage effectiveness** (PUE) of a data centre is

$$
\text{PUE} = \frac{\text{total energy used by the facility}}{\text{energy used by the IT equipment}}.
$$ {#eq-pue}

A PUE of $1.0$ would mean every kilowatt-hour goes to computing; a PUE of $2.0$ means that for every kilowatt-hour used by the servers, another is used for cooling and other overheads. Lower is better.
:::

Industry surveys have found average PUE values around $1.5$ to $1.6$ in recent years, while the most efficient large data centres report values close to $1.1$, by using outside air or water for cooling, placing sites in cool climates and designing whole buildings around efficiency. PUE says nothing about **where the electricity comes from**: a very efficient data centre powered by coal can cause far more emissions than a less efficient one powered by wind, hydro, solar or nuclear energy. The **carbon intensity** of electricity — grams of CO₂e emitted per kilowatt-hour — varies by more than ten times between countries and between hours of the day.

::: example Efficiency versus clean electricity {#ex-pue}
A fictional data centre's IT equipment draws a steady $500$ kW. Compare its yearly energy use and emissions for a PUE of $1.8$ (an older site) and $1.2$ (a modern site), on a grid emitting $700$ g CO₂e per kWh (mostly coal) and on one emitting $50$ g per kWh (mostly low-carbon sources).
::: solution
```python
HOURS_PER_YEAR = 24 * 365

def yearly_emissions(it_kw, pue, grams_per_kwh):
    energy_kwh = it_kw * pue * HOURS_PER_YEAR          # whole facility, one year
    tonnes = energy_kwh * grams_per_kwh / 1_000_000    # grams -> tonnes
    return energy_kwh, tonnes

for name, pue, g in [("old site, coal-heavy grid", 1.8, 700),
                     ("old site, low-carbon grid", 1.8, 50),
                     ("new site, coal-heavy grid", 1.2, 700),
                     ("new site, low-carbon grid", 1.2, 50)]:
    kwh, t = yearly_emissions(500, pue, g)
    print(f"{name:26} {kwh:>12,.0f} kWh  {t:>8,.0f} t CO2e")
```

Output:

```text
old site, coal-heavy grid     7,884,000 kWh     5,519 t CO2e
old site, low-carbon grid     7,884,000 kWh       394 t CO2e
new site, coal-heavy grid     5,256,000 kWh     3,679 t CO2e
new site, low-carbon grid     5,256,000 kWh       263 t CO2e
```

The format `{kwh:>12,.0f}` right-aligns the number in $12$ characters with commas between thousands and no decimal places. By [[#eq-pue]], total energy is IT power × PUE × hours: $500 \times 1.8 \times 8760 = 7\,884\,000$ kWh. Improving the PUE from $1.8$ to $1.2$ cuts energy and emissions by a third ($1.2/1.8 = \tfrac23$). Switching to low-carbon electricity cuts emissions by $93\%$ ($50/700 \approx 0.07$). Both matter, but **the source of electricity matters more** — which is why large operators sign contracts for renewable energy, why some build data centres where clean power and cool air are plentiful, and why China's national "East Data, West Computing" (东数西算) project, launched in 2022, plans to place more data centres in western regions with abundant renewable energy and cooler climates. Notice what the calculation leaves out: the embodied emissions of the servers and the building, and the **water** used for cooling, which can be a serious local issue in dry places.
:::
:::

Efficiency alone does not guarantee lower total use. Computing has become millions of times more energy-efficient since the first computers, yet the world uses far more energy for computing than ever, because cheaper computing is used for far more things.

::: definition Rebound effect {#def-rebound}
A **rebound effect** occurs when an improvement in efficiency makes something cheaper or easier, so that people use more of it, cancelling some (or, in the extreme case, all) of the saving. The extreme case, in which total use rises, is called the **Jevons paradox**, after the economist William Stanley Jevons, who observed in 1865 that more efficient steam engines had increased, not reduced, Britain's consumption of coal.
:::

::: warning Beware of striking statistics
Figures about the environmental cost of digital activities — "one email emits as much as…", "an hour of streaming equals driving…" — spread quickly online and are often wrong. In 2019 a widely reported estimate of the emissions of streaming video turned out, after analysts corrected its assumptions about network energy and device use, to be many times too high. Before repeating a figure, ask: who calculated it, when, and with what assumptions? Does it include manufacturing, or only electricity? Which country's electricity? Is it an average, or a worst case? A good answer to an exam question uses figures carefully and says where they come from — or argues from the principles in this chapter without inventing numbers.
:::

### What programmers can do

Software decides how hard hardware works. Efficient code finishes sooner, needs fewer servers and lets older devices stay useful; bloated code does the opposite. Choosing a better algorithm is often the biggest saving of all ([[algorithms-2/big-o-notation]]).

::: example An efficient algorithm saves energy {#ex-algorithm}
A server checks lists of $10\,000$ order numbers for duplicates many times an hour. Compare the work done by checking every pair with nested loops and by remembering the numbers seen so far in a set, on a list with no duplicates.
::: solution
```python
def duplicates_nested(items):
    comparisons = 0
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            comparisons += 1
            if items[i] == items[j]:
                return True, comparisons
    return False, comparisons

def duplicates_set(items):
    seen, lookups = set(), 0
    for x in items:
        lookups += 1
        if x in seen:
            return True, lookups
        seen.add(x)
    return False, lookups

data = list(range(10000))          # no duplicates: the worst case for both
print("nested loops:", duplicates_nested(data))
print("set:         ", duplicates_set(data))
```

Output:

```text
nested loops: (False, 49995000)
set:          (False, 10000)
```

The nested loops compare every pair: $\tfrac{n(n-1)}{2} = \tfrac{10\,000 \times 9999}{2} = 49\,995\,000$ comparisons, an $O(n^2)$ algorithm. The set version does one lookup per item, $10\,000$ in all, and a set lookup takes about constant time on average ([[data-structures/hash-tables]]), so it is $O(n)$. That is about $5000$ times fewer basic steps. Each step uses a tiny amount of energy, but on a server running such checks constantly, for many customers, the difference becomes real electricity — and real hardware that does not need to be bought. Efficient code is not only faster; it is greener.
:::
:::

Other habits help too: sending less data (compressing images, not loading what the user does not need), letting devices sleep, scheduling heavy batch jobs for times and places where electricity is cleanest, supporting older devices and operating systems for longer so that users are not forced to replace working hardware, and choosing smaller AI models when they are good enough.

## E-waste {#sec-ewaste}

::: definition E-waste {#def-ewaste}
**Electronic waste** (e-waste, or **WEEE**, waste electrical and electronic equipment) is any discarded product with a plug, battery or cable: phones, computers, screens, chargers, toys, appliances. It contains **hazardous substances** — lead, mercury, cadmium, brominated flame retardants — that can harm health and ecosystems if dumped or burned, and **valuable materials** — gold, silver, copper, cobalt, rare earth elements — that can be recovered.
:::

The United Nations' *Global E-waste Monitor 2024* estimated that the world produced a record **62 million tonnes** of e-waste in 2022, about $7.8$ kg for every person on Earth, and that only **22.3%** of it was documented as properly collected and recycled. It projected 82 million tonnes by 2030, with e-waste growing about five times faster than documented recycling. Much of the rest is thrown away with household rubbish, stored in drawers, or exported — sometimes illegally — to countries where it is taken apart in informal workshops, where workers, including children, burn cables to recover copper and use acids to extract gold, poisoning themselves, the soil and the water.

Laws try to address this. The **Basel Convention** (1989) controls international movements of hazardous waste. In the EU and the UK, **WEEE regulations** make producers responsible for financing the collection and recycling of the products they sell, and retailers must offer ways to take back old equipment. In China, the **Regulations on the Administration of the Recovery and Disposal of Waste Electrical and Electronic Products** (废弃电器电子产品回收处理管理条例), in force since 2011, created a fund, paid into by producers, that supports licensed recycling of items such as televisions, computers and phones.

But recycling is not the first answer.

::: definition The waste hierarchy {#def-hierarchy}
The **waste hierarchy** ranks ways of dealing with products from best to worst for the environment: **reduce** (buy and make fewer, longer-lasting products), **reuse** (pass a working device on), **repair** (fix it and keep using it), **recycle** (recover the materials) and, last, **dispose** (landfill or incineration). Each step up the hierarchy keeps more of the embodied energy and materials in use.
:::

Recycling recovers some materials, but it destroys the embodied effort of manufacturing and cannot recover everything: many elements are present in such tiny amounts, or so mixed together, that recovering them is impractical. A phone that is repaired and used for three more years by someone else is far better than the best recycling.

::: quiz
Using the waste hierarchy, which is the best thing to do with a three-year-old laptop that works but is too slow for its owner's video editing?
- [ ] Recycle it at a certified e-waste facility
- [x] Wipe it securely and pass it on to someone whose needs it meets, or upgrade its memory or storage
- [ ] Keep it in a drawer in case it is needed one day
- [ ] Put it in the household bin, because it contains no batteries
::: solution
**Reuse** and **repair or upgrade** come above recycling in the hierarchy, because they keep the whole embodied effort of the laptop in use. Many people do not need a powerful machine; a school, charity or relative may. (Wipe the data first — [[computing-and-society/data-and-privacy]].) Recycling is the right choice once a device truly cannot be used. A drawer helps nobody, and the household bin is the worst option — and in many countries is not permitted for electronics.
:::
:::

## Designing for a longer life {#sec-design}

If keeping devices longer matters most, then designs and rules that make devices last are among the most effective environmental measures. Products can be made hard to keep: batteries glued in, parts paired by software so that only the manufacturer can replace them, repair manuals and spare parts unavailable, software updates stopped while the hardware still works. Critics call deliberate shortening of a product's life **planned obsolescence**; manufacturers often reply that thin, sealed designs are what customers want and that glued construction improves waterproofing. Whatever the motive, the effect on device lifetimes is real.

Governments have started to respond, especially in the EU. As of 2026:

- **A common charger**: since 28 December 2024, new phones, tablets, cameras, headphones and similar devices sold in the EU must have a USB-C port, and laptops must follow from 28 April 2026, so that chargers can be reused and sold separately.
- **Ecodesign rules for phones and tablets**: since 20 June 2025, new models sold in the EU must meet requirements on durability, on making spare parts available for seven years after a model stops being sold, and on providing operating system updates for at least five years after that point, and must carry an energy label with a repairability score.
- **The right to repair**: an EU directive adopted in 2024 requires manufacturers of certain products to offer repairs at reasonable prices and to make spare parts and information available.

These rules are new, and how well they work will become clear only over several years. Many people argue that similar rules should apply more widely; others warn that strict rules can raise prices or slow innovation. Software matters here too: a device whose operating system stops receiving security updates becomes unsafe to use online, even if the hardware is perfect, so the length of software support is as important for a device's life as the quality of its battery.

## Computing as part of the solution {#sec-solutions}

The same technology that consumes energy and materials is also essential to understanding and reducing environmental harm.

- **Climate science** depends on simulations run on some of the world's largest supercomputers, and on data from satellites, ocean floats and weather stations.
- **Monitoring**: satellite images analysed by software detect illegal deforestation, track ice loss, spot methane leaks and measure crop health across whole countries.
- **Energy systems**: as electricity comes more from wind and sun, which vary, **smart grids** use sensors and software to balance supply and demand, schedule charging of electric vehicles and storage for times of plentiful clean power, and reduce waste.
- **Efficiency**: route-planning algorithms cut fuel use for deliveries ([[algorithms-2/shortest-paths]]); building management systems heat and cool only the rooms in use; precision agriculture applies water and fertiliser only where needed.
- **Dematerialisation**: video calls can replace some travel, digital documents some paper, and streaming some physical discs — though rebound effects ([[#def-rebound]]) mean the savings must be checked, not assumed.

::: example Tablets instead of textbooks? {#ex-tablets}
A fictional school proposes giving every student a tablet and replacing all paper textbooks with digital ones, arguing that this will "save trees and be better for the environment". Evaluate the environmental claim.
::: solution
The claim considers only one side of the life cycle. **Paper:** textbooks have an environmental cost (forestry, pulping, printing, transport), but a textbook is used by several year groups over many years, and paper is widely recycled. **Tablets:** each has substantial embodied emissions and contains mined materials; it uses electricity; it may be replaced after a few years when batteries fade or software support ends; and it eventually becomes e-waste. Whether tablets are better depends on **how many textbooks each tablet replaces**, how long the tablets are kept, and whether students would own a device anyway. A tablet that replaces a dozen books for six years may compare well; one that replaces two books and is replaced after two years probably does not. Rebound effects matter too: students may also print digital materials. A strong evaluation would say that the claim is **not proven**, ask for a life-cycle comparison using the school's actual numbers, and suggest ways to improve the tablet option if it goes ahead (durable cases, long support, repair, refurbished devices, reuse at the end). It would also note that the decision has other, non-environmental factors — cost, learning, screen time, equality of access — which may matter more.
:::
:::

::: history
In 1865 William Stanley Jevons argued in *The Coal Question* that more efficient engines would increase coal use, the first statement of the rebound effect. The **Basel Convention** on hazardous waste was adopted in 1989 after scandals in which toxic waste from rich countries was dumped in poorer ones. In 1992 the US Environmental Protection Agency launched **Energy Star**, a label for energy-efficient computers and monitors that was adopted around the world; it popularised the "sleep mode" that most devices now use. The EU's first WEEE Directive (2003) made producers responsible for recycling their products. In 2007 the industry group The Green Grid introduced **power usage effectiveness**, and the first **Green500** list ranked the world's supercomputers by energy efficiency rather than speed. China's regulations on recycling waste electrical and electronic products took effect in 2011. The *Global E-waste Monitor 2024* and the International Energy Agency's *Energy and AI* report (2025) are among the main recent sources on the scale of the problem.
:::

## Where this leads

Data centres and the cloud are explained in [[networks-advanced/cloud-computing]]; the hardware inside devices in [[computer-hardware/the-cpu]] and [[computer-hardware/storage]]. Efficient algorithms are the subject of [[algorithms-2]]. [[computing-and-society/ai-in-society]] returns to the energy and water costs of AI, and [[computing-and-society/automation-and-work]] to the people who mine, assemble and recycle our devices.

::: summary
- A **life-cycle assessment** counts impacts from raw materials, manufacturing and transport (**embodied**) through use (**operational**) to end of life ([[#def-lca]]). For phones, tablets and laptops most emissions are embodied, so **keeping devices longer** is the most effective choice ([[#ex-keep]]).
- Mining for device materials (cobalt, lithium, rare earths, conflict minerals) causes environmental and human harm.
- **Data centres** used about $1.5\%$ of the world's electricity in 2024 (IEA), and demand is rising with AI. **PUE** measures overhead ([[#def-pue]]); the **carbon intensity** of the electricity usually matters even more ([[#ex-pue]]).
- **Rebound effects** can cancel efficiency savings ([[#def-rebound]]); be sceptical of striking statistics.
- Efficient **algorithms** and lean software save energy and extend device lives ([[#ex-algorithm]]).
- The world produced **62 million tonnes of e-waste** in 2022, only about $22\%$ documented as properly recycled. The **waste hierarchy** puts reduce, reuse and repair above recycling ([[#def-hierarchy]]); laws (Basel Convention, WEEE rules, China's 2011 regulations, EU common charger and ecodesign rules) push producers towards responsibility and longer-lasting designs.
- Computing also helps: climate modelling, satellite monitoring, smart grids and efficiency — when rebound effects are checked.
:::

## Exercises

::: exercise {level=1}
Name the five stages of a device's life in a life-cycle assessment, and give one environmental impact of each.
::: solution
**Raw materials:** mining damages land, uses water and can pollute rivers (and may involve dangerous labour). **Manufacturing:** large energy use for chip fabrication, water and chemical use. **Transport:** fuel for shipping and air freight. **Use:** electricity for the device and for the data centres and networks it relies on. **End of life:** hazardous substances released if dumped or burned informally; lost materials if not recycled.
:::
:::

::: exercise {level=1 check="1.25"}
A data centre uses $5$ GWh of energy in a year, of which $4$ GWh is used by its IT equipment. What is its PUE? (Enter the PUE.)
::: solution
By [[#eq-pue]], $\text{PUE} = \dfrac{5}{4} = 1.25$. For every unit of energy reaching the IT equipment, a further $0.25$ unit goes on cooling and other overheads.
:::
:::

::: exercise {level=1}
Put these in order according to the waste hierarchy, best first, and explain why the first is better than the last: recycling an old phone; buying a refurbished phone instead of a new one; replacing a phone's worn battery; throwing a phone in the household bin.
::: solution
Best to worst: **buying a refurbished phone** (reuse — and it also reduces demand for a new one), **replacing the battery** (repair), **recycling** the old phone, **household bin** (disposal). Reusing a phone keeps all its embodied energy and materials in use and avoids manufacturing a new one; the bin wastes all of it and may release hazardous substances.
:::
:::

::: exercise {level=2 check="20"}
Using the model of [[#ex-keep]] with embodied emissions of $80$ kg CO₂e and use emissions of $4$ kg CO₂e per year, find the emissions per year of use if the phone is kept for $5$ years. (Enter the value in kg CO₂e per year.)
::: solution
Total over $5$ years: $80 + 4 \times 5 = 100$ kg; per year $\dfrac{100}{5} = 20$ kg CO₂e. Equivalently $\dfrac{80}{5} + 4 = 16 + 4 = 20$. Kept only $2$ years, the figure would be $\dfrac{80}{2} + 4 = 44$ kg per year.
:::
:::

::: exercise {level=2}
A student changes the program of [[#ex-pue]] to compare more grids, but the output shows tonnes that are a thousand times too large. Find the bug.

```python
def yearly_emissions(it_kw, pue, grams_per_kwh):
    energy_kwh = it_kw * pue * 24 * 365
    tonnes = energy_kwh * grams_per_kwh / 1000
    return energy_kwh, tonnes
```
::: solution
Dividing by $1000$ converts grams to **kilograms**, not tonnes. A tonne is $1000$ kg $= 1\,000\,000$ g, so the line should be `tonnes = energy_kwh * grams_per_kwh / 1_000_000`. Unit errors like this are among the commonest bugs in scientific programs; naming variables with their units (`emissions_g`, `emissions_t`) and checking one value by hand catches them.
:::
:::

::: exercise {level=2}
Explain the rebound effect using an example from computing, and say why it means that making data centres more efficient will not necessarily reduce their total energy use.
::: solution
Example: as storing photos in the cloud became cheaper and more efficient per gigabyte, people stopped deleting photos and began storing thousands, including videos, so total storage — and the energy for it — grew. Similarly, as computing per unit of energy has become far more efficient, it has become cheap enough to use for streaming, AI and many other services that did not exist before. For data centres, a lower PUE or more efficient chips reduce the energy *per computation*; but if cheaper computation leads to many more computations — larger AI models, more services — total energy use can still rise. Efficiency improvements must therefore be combined with clean energy supply, and with asking whether every use is worth its cost.
:::
:::

::: exercise {level=3}
Write a function `best_option(options, years)` that takes a dictionary mapping an option name to a pair `(embodied, use_per_year)` in kg CO₂e and a number of years, and returns the name of the option with the lowest total emissions over that period. Use it to compare **keeping** an old laptop (embodied $0$, because it is already made; $40$ kg per year because it is inefficient) with **buying** a new one (embodied $250$ kg, $10$ kg per year), over $4$ years and over $10$ years. Comment on the result.
::: solution
```python
def best_option(options, years):
    best_name, best_total = None, None
    for name, (embodied, use_per_year) in options.items():
        total = embodied + use_per_year * years
        if best_total is None or total < best_total:
            best_name, best_total = name, total
    return best_name, best_total

options = {"keep old laptop": (0, 40), "buy new laptop": (250, 10)}
print(best_option(options, 4))
print(best_option(options, 10))
```

Output:

```text
('keep old laptop', 160)
('buy new laptop', 350)
```

Over $4$ years keeping the old laptop emits $0 + 40 \times 4 = 160$ kg against $250 + 10 \times 4 = 290$ kg for the new one. Over $10$ years keeping emits $400$ kg against $250 + 100 = 350$ kg, so buying new wins. The break-even point is where $40t = 250 + 10t$, i.e. $t = 8\tfrac13$ years. Comment: for a device that is used inefficiently and would be kept a very long time, replacing it can pay back its embodied emissions, but only after many years; in most realistic cases keeping (or upgrading) the existing device is better. And the comparison should include what happens to the old laptop: if it is reused by someone else, the new laptop does not "replace" it at all. The model also ignores the electricity's carbon intensity, which could change over the years.
:::
:::

::: exercise {level=3}
"Computing is bad for the environment." Write a balanced evaluation of this statement in about 250 words, using at least three pieces of evidence or reasoning from this chapter and reaching a conclusion.
::: solution
A model answer: Computing has real environmental costs. Manufacturing devices requires mining that damages land and can harm people, and for personal devices most life-cycle emissions are embodied in production, so short replacement cycles multiply the harm. Data centres used about $1.5\%$ of the world's electricity in 2024 according to the IEA, and demand is rising with AI; e-waste reached $62$ million tonnes in 2022, with only about $22\%$ properly recycled, and informal recycling poisons workers and land. Efficiency gains have often been offset by rebound effects. On the other hand, computing's share of global emissions is modest compared with sectors such as transport, heating and industry, and it is essential to reducing those: climate models, satellite monitoring of forests and methane, smart grids that make renewable electricity practical, and route optimisation. Many of computing's harms are not inevitable: low-carbon electricity cuts data-centre emissions dramatically, efficient algorithms reduce energy use, and longer device lives — supported by laws such as the EU's ecodesign and common-charger rules — reduce embodied emissions and e-waste. **Conclusion:** the statement is too simple. Computing as currently practised causes significant and growing harm, especially through manufacturing and e-waste, but much of that harm is a result of choices — how long devices are kept, where electricity comes from, how software is written — and computing is also one of the most important tools for protecting the environment. The better claim is that computing's environmental impact depends on how we design, power and use it. (Credit any balanced answer with evidence and a justified conclusion.)
:::
:::
