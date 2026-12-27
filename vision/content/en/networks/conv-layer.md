A vertical edge detector that recognises a mark at the left of an image should usually work near the right as well. A convolutional layer encodes that expectation by reusing a small collection of numbers across space. Its output can contain hundreds of responses even when the detector itself has only ten adjustable parameters. The distinction between a parameter and an activation becomes clear when we compute several responses on a tiny input and then change the step between them.

## One detector, many positions

:::definition Kernel and feature map
An input activation array has height $H$, width $W$ and $C$ channels. One **kernel** contains weights for a local spatial window across all input channels. At every allowed output location take the dot product between these weights and the corresponding input patch, then add a shared bias. The resulting grid of scores is a **feature map**. Multiple kernels generate multiple output channels.
:::

:::definition Stride and padding
A **stride** $s$ advances the window by $s$ input locations per output step. Symmetric **padding** $p$ adds $p$ cells to each side of a spatial axis, with zeros in this lab. We use the neural network convention of pairing the kernel with the patch in its displayed order. This operation is cross-correlation in the strict signal-processing terminology.
:::

:::theorem Output length along one axis
For positive integer stride $s$, unit dilation and kernel length $k$ fitting the padded input, the output length is $1+\lfloor(W+2p-k)/s\rfloor$. Apply the same rule separately to height.
:::

:::proof
The first valid window begins at padded coordinate zero. Window number $j$ starts at $js$ and finishes at $js+k-1$. Its last index must be no greater than $W+2p-1$. Thus $j\le(W+2p-k)/s$. The greatest allowed integer is the floor of that ratio. Counting from zero adds one to the largest index.
:::

:::example Output shapes on a square
A nine by nine single-channel image is processed with a three by three kernel. Compare stride one with padding one, stride two with padding one and stride two without padding.
:::solution
For the first setting each side is $1+(9+2-3)=9$. At stride two each becomes $1+\lfloor8/2\rfloor=5$. Without padding at stride two it becomes $1+\lfloor6/2\rfloor=4$. The score counts are 81, 25 and 16, while the same kernel and bias are used throughout.
:::
:::

## Inspect the arithmetic of a learned layer

In the experiment the image contains ones in columns zero to two and fives farther right. An additional two is added below row four. A sample detector has rows $(-1,0,1)$, $(-2,0,2)$ and $(-1,0,1)$, with bias one. We fix these values to make the horizontal contrast calculation easy to inspect. In training they could all be adjusted by the gradient of an objective.

:::widget conv-layer
title: Stride and padding
stride: 1
pad: 1
index: 0
caption: The orange squares identify one output and the input patch it uses. The output index counts across each row from zero and then continues on the next row. At stride one and padding one compare indices zero, one, two and three. Remove padding and predict which index first sees the vertical contrast. Watch the parameter count as you change stride.
:::

:::example A boundary response
At the initial output $(0,0)$, why does the layer give four even though no real vertical edge lies there?
:::solution
The padded patch has rows $(0,0,0),(0,1,1),(0,1,1)$. Only two positive terms survive on the right, contributing two and one. Add the bias one to obtain four. The contrast is partly between the observed image and the artificial padding.
:::
:::

:::example Across the true edge
Set padding to zero and stride to one. Compute the scores at output columns zero and one on the first row.
:::solution
The first patch has three identical rows of ones. Negative and positive weights cancel, leaving the bias one. The next patch includes columns one, two and three, each row $(1,1,5)$. The horizontal difference is four and the row weights sum to four. The output is $4(4)+1=17$.
:::
:::

:::example Colour input and multiple filters
A dense convolutional layer takes three input channels and produces eight output channels with three by three kernels and one bias per output channel. How many adjustable values does it contain?
:::solution
Each output channel uses $3(3)(3)=27$ weights and one bias. Eight channels therefore require $8(27+1)=224$ parameters. A larger input image creates more activations and requires more computation without adding new weights to this layer.
:::
:::

Weight sharing also determines how learning signals combine. Suppose a single filter weight multiplies input value two at one output location and value five at another. If the loss derivatives with respect to these two scores are three and minus one, the shared weight receives the sum $3(2)-1(5)=1$ from these positions. The same reasoning sums bias derivatives directly, since the derivative of each score with respect to the shared bias is one.

:::warning A shared filter has a sampling grid
For unit stride away from boundaries, translating the input by an integer pixel translates the response by the same amount. With stride two a one-pixel shift changes the sampled phase. Zero padding also introduces position-dependent context. Check border behaviour and the stride before assuming that a feature has the same response to a translated image.
:::

:::history Learning filters for documents (1998)
LeCun and colleagues described convolutional networks for reading handwritten digits and integrating learned components into document recognition. Local connections and shared weights let a detector respond at several positions in a document image.
:::

:::quiz
Which change increases the number of parameters in this dense convolutional layer?
- [ ] Increasing the input width only
- [ ] Reducing the stride only
- [x] Adding another output channel with its own weights
:::solution
A new output channel requires another kernel and bias.
:::
:::

## Where this leads

Introduce nonlinearity and reduce spatial resolution in [[networks/pool]].

:::summary
- A kernel is shared across output locations.
- Count complete windows along each padded axis.
- Input size changes activation counts independently of parameter counts.
:::

## Exercises

:::exercise {level=1 check="10"}
Find parameters for one three by three single-channel filter with bias.
:::solution
Nine weights plus one bias give ten.
:::
:::

:::exercise {level=1 check="4"}
For $W=9,k=3,p=0,s=2$ find output width.
:::solution
Use $1+\lfloor6/2\rfloor=4$.
:::
:::

:::exercise {level=1 check="1"}
What is the lab score on an interior constant patch?
:::solution
The kernel sums to zero and the bias contributes one.
:::
:::

:::exercise {level=2}
Compute width for $W=10,k=3,p=0,s=3$.
:::solution
The starts are zero, three and six. Start nine would overrun, so the answer is three.
:::
:::

:::exercise {level=2}
A one by one dense convolution mixes 16 inputs into four outputs with biases. Count parameters.
:::solution
Each output channel uses 16 weights and one bias, giving $4(17)=68$.
:::
:::

:::exercise {level=2}
What would flipping the displayed kernel horizontally do to an interior score of 17?
:::solution
The weighted sum of sixteen reverses sign while the bias stays one, giving −15.
:::
:::

:::exercise {level=3}
For stride one derive the symmetric padding required to keep an odd-width kernel's output width equal to its input width.
:::hint
Solve the shape equation for $p$.
:::
:::solution
Set $W+2p-k+1=W$. Cancelling $W$ yields $p=(k-1)/2$, an integer for odd $k$. An even kernel needs unequal total padding on the two sides to preserve width at unit stride.
:::
:::

:::exercise {level=3}
Compare the default layer's parameter count with separate weights at each output position, including one independent bias per position.
:::hint
Separate scores computed from adjustable numbers stored.
:::
:::solution
There are 81 outputs. Giving each ten independent parameters requires 810. Sharing uses ten, a factor of 81 fewer. Both still evaluate a local dot product at every site.
:::
:::
