An activation near the end of a convolutional network may depend on a large area of the original image even if every filter uses only three neighbouring positions. But a wide span can contain holes. Some input sites may reach the chosen output through several routes while another site only one pixel away has no connection at all. To describe how much context a feature can use, we will calculate the span, the distinct input sites and the number of paths separately.

## Trace one output back to its inputs

:::definition Theoretical receptive field
For a chosen output, its **theoretical receptive field** is the set of input locations connected to it through the computation graph. We count possible connections before considering specific weights or nonlinear gates. In one dimension its span is the largest connected index minus the smallest plus one. The number of distinct connected sites may be smaller.
:::

:::definition Jump and dilation
The **jump** $J$ measures the distance in original input pixels between adjacent centres of a feature map. At the input $J=1$. A length-three filter with dilation $d$ samples three sites at offsets $-d,0,d$ measured in its input grid. A stride $s$ spaces adjacent output centres $s$ steps apart in that same grid.
:::

:::theorem Propagating the receptive-field span
On an unbounded regular grid, a layer with kernel length $k$, dilation $d$ and stride $s$ transforms incoming span $R$ and jump $J$ into $R'=R+(k-1)dJ$ and $J'=sJ$.
:::

:::proof
The extreme sampled centres of a single kernel are separated by $(k-1)d$ positions of the incoming grid. Their separation in original input units is $(k-1)dJ$. Adding the width of one incoming receptive field yields the total span between outer endpoints. Adjacent output centres differ by $s$ incoming positions, each worth $J$ pixels. This argument uses the incoming jump for the span before updating the jump.
:::

:::example A stride affects the following layer
Start with $R=J=1$. Apply a three-tap filter with stride two and unit dilation. Then add another three-tap filter with unit stride and unit dilation.
:::solution
The first layer sees three adjacent inputs and its outputs are spaced two pixels apart, giving $(R,J)=(3,2)$. The second sees three such centres and adds $2(1)(2)=4$ pixels to the span. The result is $(7,2)$. Multiplying the first layer's own span increment by its stride would overcount.
:::
:::

## Keep a set of reachable indices

To find gaps, trace backwards from output index zero. A position $x$ in a length-three layer depends on the previous grid positions $sx-d,sx,sx+d$. Replace every current position by these three predecessors and merge duplicate indices. Repeat through the stack. This is also a useful manual audit when two architectures report identical spans but differ in how they cover texture detail.

:::widget receptive
title: Receptive-field tracing
stride: 2
dilation: 2
layers: 3
caption: The selected output is at the top of the diagram. Blue dots are intermediate activations and orange dots mark distinct connected inputs. Only the first layer has adjustable stride and only the second has adjustable dilation. Set two layers, stride two and dilation two. Count the grey holes at the bottom. Add a third layer and predict which holes disappear.
:::

:::example Two missed pixels
For the two-layer setting in the experiment, list the exact predecessor groups.
:::solution
The second layer selects positions −2, zero and two. At the original input those centres become −4, zero and four, each with neighbours one pixel away. The groups are $(-5,-4,-3)$, $(-1,0,1)$ and $(3,4,5)$. The span is eleven but only nine sites occur. Positions −2 and two are missing.
:::
:::

:::example Fill the gaps with an extra layer
Keep the same stride and dilation but add a third layer with unit stride and unit dilation. What is now reachable?
:::solution
The top layer selects three neighbouring second-layer outputs. Their receptive patterns are the previous set shifted by −2, zero and two input pixels. The combined set covers every integer from −7 to seven. This gives span fifteen, fifteen distinct sites and $3^3=27$ paths. Some routes end on the same input.
:::
:::

:::example Same span, different support
Compare two length-three layers with first stride one and second dilation four against three layers with first stride two and second dilation one.
:::solution
The first span is $3+2(4)=11$ with nine sampled positions and two gaps. The second span is $3+4+4=11$, with contiguous support from −5 to five. Their jumps also differ, one versus two. A shared theoretical width alone cannot tell us which input pixels each output can use.
:::
:::

The arrangement of paths has another consequence. With two unit-stride length-three layers and every kernel weight equal to one, the effective coefficients at the five input positions are $(1,2,3,2,1)$. The centre receives three path contributions while each endpoint receives only one. If a learned weight vanishes or a rectifier is inactive, the actual sensitivity can be smaller still. To measure that sensitivity for a particular image, differentiate the chosen output with respect to its input entries.

:::warning A boundary can shrink the available image evidence
The diagram assumes centred windows and no image boundary. In a padded network, some theoretical sites may supply zeros or reflected copies. A stack with branches may combine maps with different offsets even when their spans agree. Check the alignment of centres at every merge, especially when combining coarse predictions with a finer spatial map.
:::

:::history Computing dependencies in network graphs
Araujo, Norris and Sim's 2019 article [Computing Receptive Fields of Convolutional Neural Networks](https://distill.pub/2019/computing-receptive-fields/) develops the bookkeeping for single paths and networks with multiple routes.
:::

:::quiz
Which quantity can exceed the receptive-field span on a one-dimensional grid?
- [ ] Number of distinct sampled indices
- [x] Number of connecting paths
- [ ] Number of missing indices inside the span
:::solution
Several paths may end at a common input.
:::
:::

## Where this leads

Add a second route through a block in [[networks/residual]].

:::summary
- Use the incoming jump to calculate span expansion.
- A wide span can contain gaps.
- Theoretical connections set an upper limit on available context.
:::

## Exercises

:::exercise {level=1 check="3"}
One length-three, unit-dilation filter has what span in input pixels?
:::solution
It samples three adjacent sites, spanning three.
:::
:::

:::exercise {level=1 check="81"}
How many paths occur after four three-tap layers in the diagram?
:::solution
Three choices at each of four steps yield $3^4=81$.
:::
:::

:::exercise {level=1 check="2"}
What jump follows a stride-two layer when the input jump is one?
:::solution
Multiply one by two to get two.
:::
:::

:::exercise {level=2}
Starting from span five and jump three, add a three-tap layer of dilation two. Find the new span.
:::solution
The increment is $2(2)(3)=12$, so the total is 17.
:::
:::

:::exercise {level=2}
Which predecessors feed index two at stride three and dilation two?
:::solution
The centre is six and the offsets are −2, zero and two, giving four, six and eight.
:::
:::

:::exercise {level=2}
Why can increasing the stride of the only layer leave the receptive-field width unchanged?
:::solution
Stride changes the distance between neighbouring outputs. One output still draws from the same local kernel pattern.
:::
:::

:::exercise {level=3}
For exactly two layers in the lab derive a condition for contiguous input support.
:::hint
Compare spacing of group centres with group width.
:::
:::solution
The three groups of length three are centred at $-sd,0,sd$ for first stride $s$ and second dilation $d$. They meet or overlap without a missing index exactly when $sd\le3$. Larger spacing leaves $sd-3$ missing sites between each pair.
:::
:::

:::exercise {level=3}
In two dimensions, two unit-stride three by three layers use all-one kernels. How many paths reach the central input and a corner of the resulting field?
:::hint
Multiply the one-dimensional counts.
:::
:::solution
In each dimension the central position has three paths and an outer endpoint has one. Horizontal and vertical choices combine independently, giving nine paths to the centre and one to a corner of the five by five field.
:::
:::
