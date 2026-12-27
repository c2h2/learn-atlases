Imagine adding a block to an existing image model just to refine a feature slightly. A plain block must learn how to reproduce most of its input while making the small change. With a shortcut carrying the original feature directly to the output, the learned part can focus on predicting the correction. This simple rearrangement changes the derivatives passed through a stack. It also creates some surprising cases in which the shortcut and the learned branch cancel.

## Learn the change to a feature

:::definition Residual block
An additive **residual block** maps $x$ to $x+F(x)$ when the branch output has the same shape and alignment as the input. The direct path is an identity shortcut. If spatial resolution or channel count changes, an explicit projection $P$ may be needed, giving $Px+F(x)$. That projection has its own derivative and can change what information passes through.
:::

:::definition Input sensitivity
For a scalar stack with input $x_0$ and final output $x_n$, the derivative $\partial x_n/\partial x_0$ describes the first-order effect of perturbing the input. In backpropagation an upstream derivative of the loss with respect to $x_n$ is multiplied by this factor to reach $x_0$. Derivatives with respect to the trainable weights are separate quantities.
:::

:::example A small desired correction
A scalar input has value ten and the desired output is eleven. Compare a plain branch $wx$ and a residual branch $x+wx$.
:::solution
The plain map needs $w=1.1$. The residual form needs $w=0.1$, contributing one while the shortcut carries ten. To reproduce the input exactly the two required weights become one and zero. This example describes two parameterisations of the same family of scalar maps.
:::
:::

:::theorem Derivative through a repeated linear branch
For $n$ scalar blocks whose branch multiplier is $w$, a plain stack has input derivative $w^n$. The additive residual stack has derivative $(1+w)^n$ without any further nonlinearity.
:::

:::proof
Each plain block satisfies $x_{j+1}=wx_j$ and has derivative $w$. The residual form has $x_{j+1}=x_j+wx_j$ with derivative $1+w$. By the chain rule the derivative across all blocks is the product of the individual factors. The derivative across zero blocks is one, which anchors the two curves at the same initial value.
:::

## Watch the products grow and shrink

:::widget residual
title: Plain and residual paths
weight: 0.2
depth: 5
caption: The blue curve gives the derivative through the plain stack. Orange shows the additive shortcut stack. With branch weight 0.2, vary depth from one to twelve. The vertical axis rescales to fit both sequences. Compare the numeric readouts when one curve appears flat. Now try zero, −0.2 and −1. Follow which derivatives change sign.
:::

:::example Five positive branches
At weight 0.2 and depth five, calculate both input derivatives. What happens to an upstream loss derivative of two?
:::solution
The plain product is $0.2^5=0.00032$. The residual product is $1.2^5=2.48832$. The loss derivatives reaching the input are respectively 0.00064 and 4.97664. A shortcut has produced amplification here. It has no built-in mechanism that keeps every product close to one.
:::
:::

:::example An exact cancellation
Set $w=-1$ and choose three blocks. Why does the orange sequence disappear after its first point?
:::solution
The residual branch computes $x-x=0$. Its derivative is $1-1=0$, and every product containing that block vanishes. The plain branch multiplies by −1 at each block, so its derivative at depth three is −1. A direct identity contribution can be cancelled by the learned contribution.
:::
:::

:::example Unequal branches
Two residual blocks use independent weights 0.5 and −0.25. Compute the output at input four and its derivative with respect to the first weight.
:::solution
The first output is six and the second $0.75(6)=4.5$. The derivative with respect to the first weight is the input four multiplied by the remaining block factor 0.75, giving three. The input derivative is $1.5(0.75)=1.125$. These values answer different sensitivity questions.
:::
:::

Expand a two-block scalar residual derivative as $(1+w_2)(1+w_1)=1+w_1+w_2+w_2w_1$. The constant term follows both shortcuts, the two linear terms visit one branch each and the product visits both. With many blocks there are many such terms, including short routes through relatively few learned transformations. Their signs and sizes determine whether the contributions reinforce or cancel. Counting routes alone is therefore an incomplete description of how gradients behave.

For a feature vector the derivative of an identity residual block becomes the matrix $I+J_F(x)$, where $J_F$ is the Jacobian of the branch at the current input. An incoming column gradient $g$ at the output passes backwards as $g+J_F(x)^\mathsf{T}g$. This equation identifies a direct contribution and an input-dependent correction. When debugging a real block, inspect the sizes of both terms on representative examples and verify that the two tensors being added refer to the same spatial positions.

:::warning A scalar stack leaves important details out
Real blocks can include convolution, normalisation, nonlinear activations and changing channel counts. An activation after the addition can gate the direct derivative as well as the learned one. The curves show a controlled product calculation. They cannot predict the accuracy, training speed or stability of a particular deep network without information about those additional operations.
:::

:::history Residual learning (2015)
He and colleagues released a preprint describing residual blocks with shortcut connections for training deep image classifiers. The identity shortcut in the lab is one particularly simple form of their residual construction.
:::

:::quiz
At branch multiplier zero and any positive depth, what is the residual input derivative?
- [ ] Zero
- [x] One
- [ ] It equals the depth
:::solution
Every block acts as the identity and contributes a derivative of one.
:::
:::

## Where this leads

Reconstruct a higher-resolution spatial map in [[networks/upsample]].

:::summary
- An identity shortcut carries the input alongside a learned correction.
- The derivative of a scalar residual block includes an additive one.
- Products can grow, decay or cancel depending on branch derivatives.
:::

## Exercises

:::exercise {level=1 check="0.25"}
Find the plain derivative for weight 0.5 and depth two.
:::solution
Multiply $0.5(0.5)=0.25$.
:::
:::

:::exercise {level=1 check="2.25"}
At the same settings find the residual derivative.
:::solution
The product is $1.5^2=2.25$.
:::
:::

:::exercise {level=1 check="-1"}
Which scalar branch weight makes a residual block's derivative vanish?
:::solution
Solve $1+w=0$ to obtain −1.
:::
:::

:::exercise {level=2}
Evaluate the sign of the plain derivative at $w=-0.2$ after seven blocks.
:::solution
Seven negative factors give a negative product. Its magnitude is $0.2^7=0.0000128$.
:::
:::

:::exercise {level=2}
A block adds a three-channel tensor to a five-channel tensor. What must change?
:::solution
Use compatible channel counts and spatial alignment, for example by projecting the three-channel shortcut into five channels with a pointwise linear map.
:::
:::

:::exercise {level=2}
For $F(x)=x^2$ find the residual derivative at $x=2$.
:::solution
Differentiate $x+x^2$ to obtain $1+2x=5$ there.
:::
:::

:::exercise {level=3}
Find the complete interval of real $w$ for which the magnitude of the residual derivative tends to zero as depth grows.
:::hint
Consider the powers of the absolute block factor.
:::
:::solution
The base must obey $\lvert1+w\rvert<1$. Subtract one from the double inequality to obtain $-2<w<0$. At either boundary the magnitude stays one.
:::
:::

:::exercise {level=3}
Suppose the same parameter $w$ is tied across $n$ residual blocks. Derive the derivative of final output with respect to that shared parameter.
:::hint
Differentiate the complete scalar expression before substituting numbers.
:::
:::solution
The output is $x_0(1+w)^n$. Differentiation gives $nx_0(1+w)^{n-1}$. The factor $n$ appears because changing the shared value changes every block at once.
:::
:::
