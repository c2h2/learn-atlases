A camera reports a dimensionless edge measurement $x$ on three calibration tiles. The target contrast values happen to be one, two and three, exactly matching the three measured features. A model with one adjustable multiplier should be able to reproduce them. We could write down the ideal multiplier immediately. Knowing it in advance makes this a particularly useful test of a learning algorithm, because we can explain every step and detect precisely when the algorithm starts to fail.

## A one-dimensional loss landscape

:::definition Empirical squared loss
For training pairs $(x_i,y_i)$ and predictor $\hat y_i=wx_i$, define $L(w)=\frac{1}{2n}\sum_i(wx_i-y_i)^2$. The factor one half simplifies differentiation. Dividing by the sample count makes a repeated copy of the entire set produce the same objective. We use all three tiles on every step.
:::

:::definition Gradient descent
The **gradient** in one dimension is the derivative $L'(w)$. A gradient descent step with positive learning rate $\eta$ sets $w_{k+1}=w_k-\eta L'(w_k)$. The negative sign points locally towards decreasing loss when the derivative is nonzero. The amount of movement also depends on the chosen learning rate and the numerical scale of the features.
:::

:::example Build the parabola
Use pairs $(1,1),(2,2),(3,3)$. Write the loss and gradient explicitly. Evaluate them at weight zero.
:::solution
Each residual is $x_i(w-1)$. The sum of the squared features is fourteen, so $L(w)=14(w-1)^2/6=7(w-1)^2/3$. Its derivative is $14(w-1)/3$. At zero the loss is $7/3$ and the gradient $-14/3$, indicating a positive step in the weight.
:::
:::

:::theorem Exact convergence condition for the tile model
For a starting weight different from one, this update converges to one precisely when $0<\eta<3/7$. The signed error $e_k=w_k-1$ is multiplied by $q=1-14\eta/3$ at each step.
:::

:::proof
Subtract one from the update and insert the derivative. The right side factors as $(1-14\eta/3)(w_k-1)$. Iterating gives $e_k=q^ke_0$. This tends to zero for a nonzero initial error exactly when $\lvert q\rvert<1$. Solving $-1<1-14\eta/3<1$ yields the interval. The loss is proportional to the error squared, so each step multiplies it by $q^2$.
:::

## Distinguish crossing the minimum from leaving it

:::widget descent
title: Gradient descent on a loss curve
step: 0.2
iterations: 4
start: 0
caption: Keep the starting weight at zero and reset steps to zero. Advance through the first four updates at rate 0.2. Try 0.3, 0.42 and 0.5 in turn. Compare the sign and magnitude of the error factor with the sequence of points on the curve. The plot widens to include growing iterates, so use the numerical loss to judge divergence.
:::

:::example Fast approach from one side
At the initial rate 0.2 and starting weight zero, calculate the first and fourth weights without repeated differentiation.
:::solution
The multiplier is $1-14(0.2)/3=1/15$. Starting error is −1. After one update the weight is $1-1/15=14/15$. After four it is $1-1/15^4\approx0.99998025$. The rounded lab loss can read zero even though the mathematical error is still nonzero.
:::
:::

:::example Oscillation with progress
At learning rate 0.3, will the first step from zero overshoot? What happens on the second step?
:::solution
The multiplier is −0.4. Starting at error −1 produces errors 0.4 and −0.16, hence weights 1.4 and 0.84. Although the iterates alternate across the minimum, each loss is only 0.16 times the previous one. Crossing the minimum can still be productive.
:::
:::

:::example A step that is too large
At learning rate 0.5 compare the first two errors and their losses with the starting values.
:::solution
The multiplier is $-4/3$. The errors from zero become $4/3$ and $-16/9$. Each loss grows by a factor $16/9$. The local derivative points in a useful direction at the start of each step, yet the chosen distance carries the estimate far enough past the minimum to increase the objective.
:::
:::

You can check an implementation before training a larger model by approximating the derivative with a centred difference. Compare $[L(w+h)-L(w-h)]/(2h)$ with the analytic value at a few points away from the minimum. For this quadratic the two agree exactly in real arithmetic for any nonzero $h$. In floating-point arithmetic extremely small increments can disappear when subtracting nearly equal losses. Vary the increment and look for a range of stable agreement.

A second diagnostic is to make a change of units. If each input feature is multiplied by ten with targets fixed, the optimum weight becomes one tenth. The loss curvature grows by a factor of one hundred. A learning rate that previously converged quickly can now diverge. Rescaling the learning rate by the reciprocal factor restores the old error multiplier. This is one reason to document how inputs are normalised alongside every reported training setting.

:::warning The threshold belongs to this particular loss
A network can have different curvatures in different parameter directions, and noisy minibatch gradients change the path from one update to the next. A decreasing training loss by itself cannot establish that predictions improve on unseen data. Check a separate validation set and distinguish a failed optimiser from a model whose fitted solution generalises poorly.
:::

:::history Learning internal representations (1986)
Rumelhart, Hinton and Williams illustrated how propagating error derivatives backwards could train networks with hidden units. Backpropagation computes derivatives through several dependent operations. The rule for taking a step after obtaining those derivatives is a separate design choice.
:::

:::quiz
A quadratic update has error factor −0.8. What follows for a nonzero initial error?
- [ ] Divergence
- [x] Alternating convergence
- [ ] A stationary estimate
:::solution
The negative sign switches sides and the magnitude below one shrinks the error.
:::
:::

## Where this leads

Examine what happens when two features carry nearly the same information in [[learning/regularise]].

:::summary
- The gradient measures the local slope of the chosen objective.
- For this quadratic the signed error follows a geometric sequence.
- Learning rate and feature scale must be considered together.
:::

## Exercises

:::exercise {level=1 check="1"}
What weight minimises the tile loss?
:::solution
All three residuals vanish at one.
:::
:::

:::exercise {level=1 check="14"}
Find the sum of squared training inputs.
:::solution
The sum is $1+4+9=14$.
:::
:::

:::exercise {level=1 check="0.16"}
If the error factor is −0.4, what factor multiplies loss?
:::solution
Square the factor to obtain 0.16.
:::
:::

:::exercise {level=2}
Find the learning rate that reaches the optimum in one step from any starting weight.
:::solution
Set $q=0$, giving $\eta=3/14$.
:::
:::

:::exercise {level=2}
What happens at the boundary $\eta=3/7$?
:::solution
The factor is −1. A nonzero initial error alternates sign forever with unchanged magnitude and loss.
:::
:::

:::exercise {level=2}
For $w=4$ find the gradient and loss.
:::solution
The error is three, so the gradient is fourteen and the loss $7(9)/3=21$.
:::
:::

:::exercise {level=3}
Prove that central differences give the exact derivative for this quadratic in real arithmetic.
:::hint
Use the difference of two squares.
:::
:::solution
Let $e=w-1$. Expanding $(e+h)^2-(e-h)^2$ leaves $4eh$. Multiply by $7/3$ and divide by $2h$ to obtain $14e/3$, which is the derivative.
:::
:::

:::exercise {level=3}
Remove the factor one half in the loss definition. Derive the new stable interval for positive learning rates.
:::hint
Compare the new gradient with the old one.
:::
:::solution
Doubling the loss doubles its derivative. The new factor is $1-28\eta/3$. Requiring magnitude below one gives $0<\eta<3/14$. The optimum is unchanged.
:::
:::
