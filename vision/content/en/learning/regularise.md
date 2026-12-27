Two measurements of texture strength are taken from each tile. One measures the average absolute horizontal gradient and the other uses a slightly wider derivative filter. Across a training set their values can be nearly proportional. A regression model may then assign one a large positive coefficient and the other a negative coefficient, changing both dramatically when a single target changes a little. Their combined predictions on the training images can nevertheless look excellent. A small quadratic penalty changes which solution we prefer.

## Think in the space of training examples

:::definition Centred feature columns
Stack the measurements of one feature across training images into a column, subtract its training mean and divide by its Euclidean length when nonzero. Two such unit columns $a,b$ have dot product equal to their sample correlation $r$. In the plane they span, choose orthonormal coordinates with $a=(1,0)$ and $b=(r,\sqrt{1-r^2})$. These coordinates describe variation across examples.
:::

:::definition Ridge objective
With design matrix $X$ containing the two columns and centred target $y$, **ridge regression** chooses $w$ to minimise $\lVert Xw-y\rVert_2^2+\lambda\lVert w\rVert_2^2$ for $\lambda\ge0$. The first term rewards a good fit. The second charges for the sum of squared coefficients. The lab has no separate intercept because it models centred quantities.
:::

:::theorem A positive penalty makes the solution unique
For every $\lambda>0$, the unique ridge estimate satisfies $(X^\mathsf{T}X+\lambda I)w=X^\mathsf{T}y$, even for duplicate columns.
:::

:::proof
Differentiate the objective and divide its gradient by two to obtain $X^\mathsf{T}(Xw-y)+\lambda w$. At a stationary point this vanishes. For any nonzero $v$, the quadratic form of the coefficient matrix is $\lVert Xv\rVert^2+\lambda\lVert v\rVert^2>0$. Thus the matrix is positive definite and the stationary point is the unique minimum. The smallest eigenvalue has been increased by $\lambda$.
:::

## A perturbation along a weak direction

In the lab write $s=\sqrt{1-r^2}$ and set the target to $y=(1,e)$, where $e$ controls a small perturbation perpendicular to the first feature. The predicted point has coordinates $(w_1+rw_2,sw_2)$. For unpenalised independent columns, exact fitting requires $w_2=e/s$ and $w_1=1-re/s$. As the features become almost identical, $s$ becomes small and the coefficient response to a fixed perturbation grows.

:::example A small target change with a large coefficient change
At $r=0.99$ and zero penalty, compare target perturbations of 0.04 and −0.04.
:::solution
The perpendicular component is $s\approx0.1411$. The positive perturbation gives coefficients about $(0.7193,0.2836)$. Reversing the sign gives $(1.2807,-0.2836)$. The second weight changes by about 0.5671 for a target displacement of only 0.08. Both fits have zero residual in exact arithmetic.
:::
:::

:::widget regularise
title: A ridge fit with two features
similarity: 0.95
penalty: 0.1
error: 0.04
caption: The blue and orange arrows show feature columns, the dark point is the target and the green point is the fit. Set the penalty to zero and compare correlations 0.5, 0.95 and 0.99 while changing the sign of the perturbation. Then set the penalty to 0.1 and repeat. At correlation one inspect the rank and both coefficient bars.
:::

:::example Solve the displayed ridge system
Use $r=0.95,e=0.04,\lambda=0.1$. Write the two equations and evaluate the estimate.
:::solution
The diagonal entries are 1.1 and the two off-diagonal entries 0.95. The right side is $(1,0.95+\sqrt{0.0975}(0.04))$. The determinant is $1.21-0.9025=0.3075$. Solving gives $(0.6037,0.3536)$ approximately. The residual norm is about 0.09275 and the weight norm 0.6996.
:::
:::

:::example Duplicate columns
At correlation one with no penalty, what are all the least-squares solutions and which one is displayed?
:::solution
The prediction is $(w_1+w_2,0)$. Every pair summing to one minimises squared residual at $e^2$. The lab displays $(0.5,0.5)$, the minimum-length choice. Symmetry supplies a convention among infinitely many solutions. The rank readout refers to $X$ and remains one even after adding a penalty.
:::
:::

:::example Shrinking a shared signal
Keep duplicate columns and add a penalty of 0.1. Compute each coefficient and the fitted horizontal coordinate.
:::solution
The strictly convex problem is symmetric, so both coefficients equal $a$. Either equation gives $(2+0.1)a=1$. Each coefficient is about 0.47619 and the horizontal prediction about 0.95238. Shrinkage introduces bias even along the direction that the data can represent.
:::
:::

To choose a penalty, split by independent tile or acquisition session before computing feature means and lengths. Fit those preprocessing quantities on the training subset and use the same transformation on validation images. Compare the validation error of several penalties together with the stability of coefficients across repeated training subsets. A penalty that produces a tidy bar chart can still underfit a real texture relationship. The goal is reliable prediction on the intended distribution.

:::warning The units of a feature alter its penalty
Multiply one feature column by ten and the same prediction requires only one tenth of its former coefficient. Its squared penalty falls to one hundredth. Without an explicit scaling policy, a smaller fitted coefficient may reflect units as much as evidence. Duplicate measurements also cannot create information about variation absent from the training set.
:::

:::history Ridge regression (1970)
Hoerl and Kennard analysed biased estimates for regression problems with correlated predictors. The two-column problem makes the bias and sensitivity changes visible without a large data set.
:::

:::quiz
At correlation one, what changes when a positive ridge penalty is introduced?
- [ ] The columns become independent
- [x] The penalised solution becomes unique
- [ ] The target perturbation vanishes
:::solution
The extra diagonal term changes the system being solved while the original design remains rank deficient.
:::
:::

## Where this leads

Change the training images themselves in [[learning/augment]].

:::summary
- Correlation between normalised features is a dot product.
- A positive penalty lifts weak eigenvalues of the normal matrix.
- Choose feature units and validation procedures explicitly.
:::

## Exercises

:::exercise {level=1 check="1"}
What is the rank of two identical nonzero columns?
:::solution
They span one direction, so the rank is one.
:::
:::

:::exercise {level=1 check="0.5"}
For duplicate columns and zero penalty find the second minimum-norm coefficient.
:::solution
An equal split of one gives 0.5.
:::
:::

:::exercise {level=1 check="0.6"}
If $r=0.8$ find $s=\sqrt{1-r^2}$.
:::solution
The square root of 0.36 is 0.6.
:::
:::

:::exercise {level=2}
With $r=0.8,e=0.06$ and zero penalty, compute the coefficients.
:::solution
Here $s=0.6$. Thus $w_2=0.1$ and $w_1=1-0.08=0.92$.
:::
:::

:::exercise {level=2}
Find the penalty contribution for $w=(3,4)$ and $\lambda=0.2$.
:::solution
The squared norm is 25. Multiplication by 0.2 gives five.
:::
:::

:::exercise {level=2}
Does an exact training fit make the unpenalised coefficients uniquely meaningful?
:::solution
No. Duplicated features can give many exact fits and nearly duplicated features can make the coefficients highly sensitive to small changes.
:::
:::

:::exercise {level=3}
Compute the eigenvalues of the penalised two-column normal matrix.
:::hint
Try the sum and difference directions.
:::
:::solution
Vectors $(1,1)$ and $(1,-1)$ are eigenvectors of the matrix with diagonal $1+\lambda$ and off-diagonal $r$. Their eigenvalues are $1+\lambda+r$ and $1+\lambda-r$. The difference direction is weak near $r=1$ unless the penalty is positive.
:::
:::

:::exercise {level=3}
Prove the minimum-norm unpenalised solution for duplicate columns splits the coefficient equally.
:::hint
Complete the square after substituting the sum constraint.
:::
:::solution
All minimisers have $w_2=1-w_1$. Their squared norms are $w_1^2+(1-w_1)^2=2(w_1-1/2)^2+1/2$. The minimum occurs at $w_1=w_2=1/2$.
:::
:::
