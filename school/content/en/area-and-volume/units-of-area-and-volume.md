There are $100$ centimetres in a metre. So how many square centimetres are there in a square metre? Many people say $100$ — but the real answer is $10\,000$. And a cubic metre holds not $100$ but $1\,000\,000$ cubic centimetres. Getting these conversions wrong can make an answer a hundred or a thousand times too small, which matters when you are ordering tiles, paying for carpet or working out how much water a tank holds. In this lesson you will see why area conversions use the **square** of the length conversion and volume conversions use the **cube**, and you will convert areas, volumes and capacities with confidence.

You will need the metric units of length from [[measurement/units-and-converting]], volumes from [[area-and-volume/prisms-and-cylinders]] and squares and cubes from [[integers-and-powers/powers-and-roots]].

## Units of area {#sec-area-units}

Recall the metric units of length:

$$
1 \text{ cm} = 10 \text{ mm}, \qquad 1 \text{ m} = 100 \text{ cm}, \qquad 1 \text{ km} = 1000 \text{ m}.
$$

A square centimetre is the area of a square with sides $1$ cm. Each side is $10$ mm long, so the square can be cut into $10$ rows of $10$ little squares, each $1$ mm by $1$ mm. That is $10 \times 10 = 100$ square millimetres.

::: widget array
rows: 10
cols: 10
max: 12
caption: A square of side $1$ cm, divided into squares of side $1$ mm: $10$ rows of $10$, so $1$ cm² $= 100$ mm². In the same way, a square metre is $100$ rows of $100$ square centimetres, which is $10\,000$ cm². Change the rows and columns to see a rectangle $1.2$ cm by $0.8$ cm: $12 \times 8 = 96$ mm².
:::

::: theorem Converting units of area {#thm-area-units}
If $1$ large unit of length $= k$ small units, then

$$
1 \text{ (large unit)}^2 = k^2 \text{ (small unit)}^2.
$$ {#eq-area-units}

To convert an area from the large unit to the small one, multiply by $k^2$; from the small unit to the large one, divide by $k^2$.
:::

::: proof
A square with side $1$ large unit has side $k$ small units. Its area in small square units is $k \times k = k^2$ ([[area-and-volume/area-of-polygons#thm-rectangle]]). It is also $1$ large square unit, so $1$ large square unit $= k^2$ small square units. Any area is a number of large square units, and each of them is $k^2$ small ones, so we multiply by $k^2$.
:::

| length | area |
|---|---|
| $1$ cm $= 10$ mm | $1$ cm² $= 10^2 = 100$ mm² |
| $1$ m $= 100$ cm | $1$ m² $= 100^2 = 10\,000$ cm² |
| $1$ m $= 1000$ mm | $1$ m² $= 1000^2 = 1\,000\,000$ mm² |
| $1$ km $= 1000$ m | $1$ km² $= 1000^2 = 1\,000\,000$ m² |

::: example Square metres and square centimetres {#ex-area-convert}
(a) Convert $3.5$ m² to cm². (b) Convert $48\,000$ cm² to m².
::: solution
Since $1$ m $= 100$ cm, $1$ m² $= 10\,000$ cm².

(a) $3.5 \times 10\,000 = 35\,000$ cm².

(b) $48\,000 \div 10\,000 = 4.8$ m².

Check that the answers make sense: the number of the **smaller** units is always the **larger** number.
:::
:::

::: warning Not 100!
The most common mistake in this topic is to convert $3.5$ m² to $350$ cm², using the length conversion $1$ m $= 100$ cm. But a square metre is $100$ cm **by** $100$ cm. $350$ cm² is only a square about $19$ cm by $19$ cm, the size of a small tile — nothing like $3.5$ m². When in doubt, draw the square and write its side in both units.
:::

::: quiz
How many square centimetres are there in $1$ m²?
- [ ] $100$
- [ ] $1000$
- [x] $10\,000$
- [ ] $1\,000\,000$
::: solution
$1$ m² is a square $100$ cm by $100$ cm, so it is $100 \times 100 = 10\,000$ cm².
:::
:::

### Convert the lengths first

Often the safest way to find an area in particular units is to convert the **lengths** before multiplying. A rug $250$ cm by $160$ cm has area $2.5 \times 1.6 = 4$ m², and also $250 \times 160 = 40\,000$ cm². Both are right, and $40\,000 \div 10\,000 = 4$ confirms it.

::: intuition Two lengths, two conversions
An area is a length multiplied by a length. When you change from metres to centimetres, **each** of the two lengths gets multiplied by $100$, so their product gets multiplied by $100 \times 100$. A volume is three lengths multiplied together, so it picks up the factor three times: $100 \times 100 \times 100$. The power in the unit — the $2$ in cm² or the $3$ in cm³ — tells you how many times to use the length factor.
:::

::: example Tiling a wall {#ex-tiles}
A wall $3$ m wide and $2.4$ m high is to be covered with square tiles of side $20$ cm. How many tiles are needed (ignoring cutting and gaps)?
::: solution
**Method 1: areas.** The wall has area $3 \times 2.4 = 7.2$ m² $= 7.2 \times 10\,000 = 72\,000$ cm². Each tile has area $20 \times 20 = 400$ cm². Number of tiles: $72\,000 \div 400 = 180$.

**Method 2: lengths.** Along the width, $300 \div 20 = 15$ tiles fit; up the height, $240 \div 20 = 12$. That is $15 \times 12 = 180$ tiles.

Both methods agree. A common wrong answer comes from comparing $7.2$ m² with $400$ cm² without converting: $7.2 \div 400$ is far less than one tile.
:::
:::

::: example Through several units {#ex-chain}
(a) A phone screen has area $9000$ mm². Write this in cm² and in m². (b) A town covers $0.6$ km². Write this in m².
::: solution
(a) $1$ cm² $= 100$ mm², so $9000$ mm² $= 9000 \div 100 = 90$ cm². Then $1$ m² $= 10\,000$ cm², so $90$ cm² $= 90 \div 10\,000 = 0.009$ m². (Directly: $1$ m² $= 1000^2 = 1\,000\,000$ mm², and $9000 \div 1\,000\,000 = 0.009$.)

(b) $1$ km² $= 1\,000\,000$ m², so $0.6$ km² $= 600\,000$ m².
:::
:::

::: remark A ladder of units
It helps to picture the units of area as a ladder, from the largest unit at the top to the smallest at the bottom:

$$
\text{km}^2 \xrightarrow{\times 1\,000\,000} \text{m}^2 \xrightarrow{\times 10\,000} \text{cm}^2 \xrightarrow{\times 100} \text{mm}^2.
$$

Going **down** the ladder to a smaller unit, you multiply by each step; going **up** to a larger unit, you divide. The steps are the squares of the length steps $1000$, $100$ and $10$. The volume ladder m³ $\to$ cm³ $\to$ mm³ has steps $1\,000\,000$ and $1000$, the cubes of $100$ and $10$. Before every conversion ask yourself: am I going to a smaller unit (there will be more of them, so multiply) or to a larger one (fewer of them, so divide)?
:::

### Hectares

Fields, farms and parks are measured in **hectares**.

::: definition Hectare {#def-hectare}
A **hectare** (ha) is the area of a square $100$ m by $100$ m:

$$
1 \text{ ha} = 100 \times 100 = 10\,000 \text{ m}^2, \qquad 1 \text{ km}^2 = 100 \text{ ha}.
$$
:::

A full-size football pitch, about $105$ m by $68$ m, is roughly three-quarters of a hectare. The second fact holds because a square kilometre is $1000$ m by $1000$ m, which is $10$ by $10$ squares of $100$ m by $100$ m.

::: example A field in hectares {#ex-hectare}
A rectangular field is $250$ m long and $180$ m wide. Find its area in hectares.
::: solution
Area $= 250 \times 180 = 45\,000$ m². Divide by $10\,000$: $45\,000 \div 10\,000 = 4.5$ ha.
:::
:::

## Units of volume and capacity {#sec-volume-units}

A cubic centimetre is a cube with edges $1$ cm $= 10$ mm. Its bottom layer is a $10$ by $10$ square of $1$ mm cubes, $100$ of them, and there are $10$ such layers. So $1$ cm³ $= 10 \times 10 \times 10 = 1000$ mm³.

::: theorem Converting units of volume {#thm-volume-units}
If $1$ large unit of length $= k$ small units, then

$$
1 \text{ (large unit)}^3 = k^3 \text{ (small unit)}^3.
$$ {#eq-volume-units}

To convert a volume from the large unit to the small one, multiply by $k^3$; from the small to the large, divide by $k^3$.
:::

::: proof
A cube with edges $1$ large unit has edges $k$ small units. Its volume in small cubic units is $k \times k \times k = k^3$ ([[area-and-volume/prisms-and-cylinders#thm-cuboid]]): $k$ layers of $k^2$ small cubes. It is also $1$ large cubic unit, so $1$ large cubic unit $= k^3$ small cubic units.
:::

| length | volume |
|---|---|
| $1$ cm $= 10$ mm | $1$ cm³ $= 10^3 = 1000$ mm³ |
| $1$ m $= 100$ cm | $1$ m³ $= 100^3 = 1\,000\,000$ cm³ |
| $1$ km $= 1000$ m | $1$ km³ $= 1000^3 = 1\,000\,000\,000$ m³ |

Capacity units are tied to volume units:

$$
1 \text{ ml} = 1 \text{ cm}^3, \qquad 1 \text{ litre} = 1000 \text{ cm}^3, \qquad 1 \text{ m}^3 = 1000 \text{ litres}.
$$ {#eq-capacity}

The last fact follows from the first two: $1$ m³ $= 1\,000\,000$ cm³ $= 1\,000\,000$ ml, and $1\,000\,000 \div 1000 = 1000$ litres. A litre is exactly a cube with edges $10$ cm — a cubic decimetre. A millilitre, a thousandth of a litre, is a cube with edges $1$ cm: roughly twenty drops of water, or a fifth of a teaspoon.

::: widget plot
f: x; x^2; x^3
x: 1, 10
y: 0, 1000
labels: \text{length factor } k; \text{area factor } k^2; \text{volume factor } k^3
points: 10, 10; 10, 100; 10, 1000
caption: When one unit of length is $k$ smaller units, the area conversion factor is $k^2$ and the volume factor is $k^3$. For centimetres to millimetres ($k = 10$, the marked points) the factors are $10$, $100$ and $1000$. The gap between them grows very fast: for metres to centimetres ($k = 100$) they are $100$, $10\,000$ and $1\,000\,000$.
:::

::: example A cubic metre {#ex-volume-convert}
A skip holds $2.4$ m³ of rubble. Write this volume in cm³ and in litres.
::: solution
$1$ m³ $= 1\,000\,000$ cm³, so $2.4$ m³ $= 2.4 \times 1\,000\,000 = 2\,400\,000$ cm³. In litres: $2\,400\,000 \div 1000 = 2400$ litres (or directly $2.4 \times 1000 = 2400$ litres).
:::
:::

::: example An aquarium {#ex-aquarium}
An aquarium is a cuboid $80$ cm long, $50$ cm wide and $40$ cm tall. How many litres of water does it hold? What is its volume in m³?
::: solution
$V = 80 \times 50 \times 40 = 160\,000$ cm³. In litres: $160\,000 \div 1000 = 160$ litres. In m³: $160\,000 \div 1\,000\,000 = 0.16$ m³. Check by converting the lengths first: $0.8 \times 0.5 \times 0.4 = 0.16$ m³. ✓
:::
:::

::: quiz
How many cm³ are there in $5$ litres?
- [ ] $500$
- [x] $5000$
- [ ] $50\,000$
- [ ] $5\,000\,000$
::: solution
$1$ litre $= 1000$ cm³, so $5$ litres $= 5000$ cm³.
:::
:::

### Compound units

Units such as grams per cubic centimetre (g/cm³) for density contain a unit of volume, so converting them uses the cube of the length factor too.

::: example Density of aluminium {#ex-density}
Aluminium has a density of $2.7$ g/cm³. Write this in kg/m³.
::: solution
Each cubic centimetre of aluminium has a mass of $2.7$ g. A cubic metre is $1\,000\,000$ cm³, so it has a mass of

$$
2.7 \times 1\,000\,000 = 2\,700\,000 \text{ g} = 2700 \text{ kg}.
$$

So the density is $2700$ kg/m³. In general $1$ g/cm³ $= 1000$ kg/m³: water, with density $1$ g/cm³, has a density of $1000$ kg/m³, so a cubic metre of water has a mass of a tonne.
:::
:::

## Areas on maps and models {#sec-maps}

The same reasoning tells you how areas behave on a scale drawing. On a map with scale $1 : n$, every length is multiplied by $n$ in real life, so every square of side $1$ cm on the map stands for a square of side $n$ cm: real areas are the map areas multiplied by $n^2$. For a model of a solid, volumes are multiplied by $n^3$.

::: example A lake on a map {#ex-map-area}
On a map with scale $1 : 50\,000$, a lake covers about $3$ cm². Estimate its real area in km² and in hectares.
::: solution
$1$ cm on the map is $50\,000$ cm $= 500$ m in real life. So $1$ cm² on the map is a real square $500$ m by $500$ m, of area $250\,000$ m². The lake covers about $3 \times 250\,000 = 750\,000$ m².

In km²: $750\,000 \div 1\,000\,000 = 0.75$ km². In hectares: $750\,000 \div 10\,000 = 75$ ha.
:::
:::

::: application Rain on a roof
Rainfall is measured as a depth, so the volume of rain is area × depth — but only after both are in the same units. $1$ mm of rain on $1$ m² is $1\,000\,000$ mm² $\times 1$ mm $= 1\,000\,000$ mm³ $= 1000$ cm³, exactly one litre. So "$1$ mm of rain" means one litre on every square metre, which makes it easy to work out how much water a roof can collect.
:::

::: history Metric units of area and volume
When France introduced the metric system in $1795$, it built the units of area and volume from the metre. The unit of land area was the **are**, a square $10$ m by $10$ m ($100$ m²), and the hectare is a hundred ares. The **litre** was the volume of a cube with edges $10$ cm. In $1901$ the litre was redefined as the volume of one kilogram of water, which turned out to be very slightly more than $1000$ cm³; to remove the confusion it was defined again, in $1964$, as exactly one cubic decimetre, $1000$ cm³.
:::

## Where this leads {#sec-leads}

Area and volume factors $k^2$ and $k^3$ are exactly the area and volume scale factors of similar shapes in [[similarity-circles-vectors/similarity]]. Converting compound units such as density (g/cm³ to kg/m³) uses the same ideas ([[ratio-and-proportion/rates-and-compound-measures]]), and very large or very small areas and volumes are best written in [[integers-and-powers/standard-form]].

::: summary
- If $1$ large unit $= k$ small units of length, then $1$ large unit² $= k^2$ small units², and $1$ large unit³ $= k^3$ small units³.
- $1$ cm² $= 100$ mm², $1$ m² $= 10\,000$ cm², $1$ km² $= 1\,000\,000$ m².
- $1$ cm³ $= 1000$ mm³, $1$ m³ $= 1\,000\,000$ cm³.
- $1$ ml $= 1$ cm³, $1$ litre $= 1000$ cm³, $1$ m³ $= 1000$ litres.
- $1$ hectare $= 10\,000$ m², and $1$ km² $= 100$ ha.
- When unsure, convert the lengths first and then multiply.
- On a $1 : n$ map, real areas are $n^2$ times the map areas.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-cm2-mm2 level=1 check="600"}
Convert $6$ cm² to mm².
::: solution
$1$ cm² $= 100$ mm², so $6$ cm² $= 600$ mm².
:::
:::

::: exercise {#exr-m2-cm2 level=1 check="20000"}
Convert $2$ m² to cm².
::: solution
$1$ m² $= 10\,000$ cm², so $2$ m² $= 20\,000$ cm².
:::
:::

::: exercise {#exr-litres level=1 check="4"}
Convert $4000$ cm³ to litres.
::: solution
$1$ litre $= 1000$ cm³, so $4000$ cm³ $= 4$ litres.
:::
:::

::: exercise {#exr-cm2-m2 level=2 check="7.5"}
Convert $75\,000$ cm² to m².
::: solution
$75\,000 \div 10\,000 = 7.5$ m².
:::
:::

::: exercise {#exr-m3-cm3 level=2 check="300000"}
Convert $0.3$ m³ to cm³.
::: solution
$0.3 \times 1\,000\,000 = 300\,000$ cm³.
:::
:::

::: exercise {#exr-ha level=2 check="10"}
A rectangular park is $400$ m long and $250$ m wide. Find its area in hectares.
::: solution
$400 \times 250 = 100\,000$ m², and $100\,000 \div 10\,000 = 10$ ha.
:::
:::

::: exercise {#exr-tank level=2 check="360"}
A water tank is a cuboid $1.2$ m by $0.5$ m by $0.6$ m. How many litres does it hold?
::: solution
$V = 1.2 \times 0.5 \times 0.6 = 0.36$ m³. Since $1$ m³ $= 1000$ litres, the tank holds $360$ litres.
:::
:::

::: exercise {#exr-carpet level=3 check="410.4"}
A rectangular room measures $450$ cm by $380$ cm. Carpet costs £24 per square metre. How much does it cost to carpet the room exactly, with no waste, in pounds?
::: hint
Convert the lengths to metres before multiplying.
:::
::: solution
The room is $4.5$ m by $3.8$ m, so its area is $4.5 \times 3.8 = 17.1$ m². The cost is $17.1 \times £24 = £410.40$.

(Working in cm² gives $450 \times 380 = 171\,000$ cm², and $171\,000 \div 10\,000 = 17.1$ m², the same.)
:::
:::

::: exercise {#exr-rain level=3 check="300000"}
During a storm $15$ mm of rain falls on a field of $2$ hectares. How many litres of rain fall on the field?
::: hint
Put everything in metres: the area in m² and the depth in m.
:::
::: solution
Area: $2$ ha $= 20\,000$ m². Depth: $15$ mm $= 0.015$ m. Volume $= 20\,000 \times 0.015 = 300$ m³. Since $1$ m³ $= 1000$ litres, that is $300\,000$ litres.
:::
:::

::: exercise {#exr-model level=3 check="20"}
A model car is made to a scale of $1 : 20$. The painted surface of the model has an area of $0.05$ m². What is the painted area of the real car, in m²?
::: hint
Every length of the real car is $20$ times the matching length of the model. What happens to areas?
:::
::: solution
Every length of the real car is $20$ times that of the model, so, as for units, every area is $20^2 = 400$ times as large. The real painted area is $0.05 \times 400 = 20$ m². (Multiplying by $20$ alone would give $1$ m², far too small for a car.)
:::
:::
