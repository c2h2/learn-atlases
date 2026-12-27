The first pot of clear soup warmed in just under three minutes. A second pot on the same ring is still cool after four. The new pot contains twice as much soup. Has something gone wrong with the cooker?

Make a small ledger for the soup. On one side write the energy needed to raise its temperature. On the other write how much energy reaches it each second. A clock connects the two columns.

## What a degree costs {#section-1}

::: definition Specific heat capacity {#warm-1}
The **specific heat capacity** $c$ measures the energy needed to warm one unit of mass by one degree. For a thin, water-like soup take $c=4.18$ kilojoules per kilogram per degree Celsius. A kilojoule contains 1,000 joules.
:::

::: theorem Energy for a temperature rise {#warm-2}
For mass $m$ and rise $\Delta T=T_{\rm end}-T_{\rm start}$, the energy transferred to the soup is $Q=mc\Delta T$. Assume constant heat capacity, even mixing and no change of state.
:::

::: proof
One kilogram warming by one degree needs $c$ units of energy. When all $m$ kilograms undergo that change, the requirement is $mc$. Each further degree costs the same under the constant-$c$ assumption. Multiplying by the total number of degrees gives $mc\Delta T$.
:::

::: example A pot from the counter {#ex-warm-1}
A kilogram of soup goes from 20 °C to 60 °C. How much energy reaches the soup?
::: solution
The rise is 40 degrees. Multiply $1\times4.18\times40=167.2$ kJ. A pot going from 10 °C to 50 °C would need the same energy in this model.
:::
:::

## A watt is a rate {#section-2}

::: definition Useful power {#warm-3}
The **useful power** $P$ here is the rate at which energy increases the soup's temperature. One watt is one joule per second. If that rate is steady, a duration $t$ seconds supplies $Pt$ joules.
:::

::: example Minutes on the clock {#ex-warm-2}
How long does the first pot need at 1,000 W of useful power?
::: solution
Convert 167.2 kJ to 167,200 J. Divide by 1,000 J per second to obtain 167.2 seconds. Two whole minutes account for 120 seconds, leaving about 47 seconds.
:::
:::

::: widget warm
mass: 1
power: 1000
rise: 40
caption: Save the first pot with Compare. Set the mass to 2 kg and keep the same rise and power. The graph rescales its time axis for each pot. Compare the seconds below it and the rate in degrees per minute.
:::

::: example Four minutes later {#ex-warm-3}
After four minutes at the same power, what is the rise in the double batch?
::: solution
The soup has gained $240\times1000=240000$ J. Each degree costs $2\times4180=8360$ J, so the rise is about 28.7 degrees. Reaching 40 degrees of rise would take 334.4 seconds, well over five minutes.
:::
:::

::: quiz
With mass and target rise fixed, what halves the heating time?

- [ ] Halving the useful power
- [x] Doubling the useful power
- [ ] Doubling the starting temperature
::: solution
The energy requirement stays fixed. Delivering twice as many joules each second halves the number of seconds required.
:::
:::

## Measure the rate you really have {#section-3}

The number printed on an appliance describes its input under specified conditions. Some energy warms the pan, some escapes to the air and some leaves with water vapour. A thermometer and a clock let us estimate the part we wanted.

::: example A measured interval {#ex-warm-4}
A 1.5 kg potful gains 10 degrees in 75 seconds. Infer the average useful power over this interval.
::: solution
Divide $1.5\times4180\times10=62700$ J by 75 s to get 836 W. Repeat the estimate over a warmer interval. A falling value could reflect larger losses or a heater cycling off.
:::
:::

::: warning
A probe resting on the base can read the hot metal. Measure in the stirred liquid. These calculations describe warming only. They cannot decide when food is safe to eat.
:::

::: history Stirring and warming (1850)
James Joule published measurements of the mechanical equivalent of heat. Friction in a stirred liquid let him compare a known amount of work with a small temperature rise.
:::

::: summary
- Work with the temperature change.
- Use kilograms with 4.18 kJ per kilogram per degree.
- Convert to joules before dividing by watts.
- Doubling mass doubles the time at fixed useful power.
- Estimate useful power over a measured interval.
:::

## Exercises {#exercises}

::: exercise {#try-warm-1 level=1 check="35"}
Find the rise in degrees from 18 °C to 53 °C.
::: solution
Subtract the starting temperature from the final one, $53-18=35$.
:::
:::

::: exercise {#try-warm-2 level=1 check="41.8"}
How many kilojoules warm 0.5 kg by 20 degrees?
::: solution
Multiply $0.5\times4.18\times20=41.8$ kJ.
:::
:::

::: exercise {#try-warm-3 level=1 check="30000"}
At 500 W how many joules arrive in one minute?
::: solution
Each of the 60 seconds contributes 500 J, giving 30,000 J.
:::
:::

::: exercise {#try-warm-4 level=2 check="209"}
At 800 W how many seconds does the opening pot need for its full rise?
::: solution
Divide the same 167,200 J by 800 W to obtain 209 seconds.
:::
:::

::: exercise {#try-warm-5 level=2 check="25"}
A kilogram gains 104.5 kJ. Find its rise in degrees.
::: solution
One degree uses 4.18 kJ, so the gain buys $104.5/4.18=25$ degrees.
:::
:::

::: exercise {#try-warm-6 level=2 check="50"}
A heater takes 1,600 W and the soup receives 800 W as warming. What percentage reaches that use?
::: solution
Divide useful power by input power and multiply by 100. Half the input gives 50%.
:::
:::

::: exercise {#try-warm-7 level=3}
A 2 kg batch gains 20 degrees in 200 seconds. A second batch gains 20 in 300 seconds on the same setting. Can you deduce its mass?
::: hint
State an assumption about useful power.
:::
::: solution
If useful power and specific heat stay the same, mass scales with time, giving $2\times300/200=3$ kg. The setting alone does not establish equal useful power.
:::
:::

::: exercise {#try-warm-8 level=3}
A graph of temperature against time becomes nearly flat while vapour leaves the pot. Where has the incoming energy gone?
::: hint
Think about what is crossing the surface.
:::
::: solution
Water can absorb energy as it changes to vapour. Heat also escapes through the walls. A small temperature rise can coexist with large energy transfers.
:::
:::
