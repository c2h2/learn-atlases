The school café sells cold drinks, and on hot days it runs out. The manager has written down the midday temperature and the number of cold drinks sold on five days:

| temperature (°C) | 12 | 15 | 18 | 21 | 24 |
|---|---|---|---|---|---|
| drinks sold | 20 | 26 | 35 | 40 | 49 |

Tomorrow's forecast is $20$ °C. How many drinks should she put in the fridge?

The numbers rise steadily — about $2$ or $3$ more drinks for each degree — so it is natural to draw a straight line through the points and read off the value at $20$ °C. But *which* straight line? Put a ruler on the graph and everyone draws a slightly different one. This chapter gives a precise answer: the line that makes the **mean squared error** of [[ai-and-machine-learning/how-machines-learn]] as small as possible. We find it in two quite different ways. The first is an exact formula, discovered over two hundred years ago, which works only for this kind of model. The second is **gradient descent**, a step-by-step method that is slower here but works for almost any model with adjustable numbers — it is how the neural networks of [[ai-and-machine-learning/neural-networks]] and the language models behind chatbots are trained. Linear regression is the best place to learn it, because here we can check every step against the exact answer.

## The model: a straight line

::: definition Simple linear regression {#def-linreg}
A **simple linear regression** model predicts a numerical label $y$ from one numerical feature $x$ by a straight line

$$
\hat y = m x + c ,
$$

with two parameters: the **slope** (or *gradient*, or *weight*) $m$ and the **intercept** (or *bias*) $c$. For training data $(x_1, y_1), \dots, (x_n, y_n)$ the **residual** of example $i$ is $y_i - \hat y_i$, and the parameters are chosen to minimise the mean squared error

$$
L(m, c) = \frac{1}{n} \sum_{i=1}^{n} \bigl(m x_i + c - y_i\bigr)^2 .
$$ {#eq-loss}

The line that minimises $L$ is the **least-squares line** (or *line of best fit*).
:::

In machine learning books the slope is usually called $w$ (for *weight*) and the intercept $b$ (for *bias*), and the model is written $\hat y = wx + b$. It is the same model; we use $m$ and $c$ because they match the $y = mx + c$ you know from straight-line graphs. Notice that $L$ is a function of the *parameters* $m$ and $c$: the data are fixed, and every choice of line gets a score. Training means finding the lowest point of that function.

Why squares, rather than the sizes of the errors? We saw two reasons in the previous chapter: squares are never negative, and they punish one large error more than several small ones. There is a third, practical reason: with squares, the lowest point can be found exactly with a little algebra, as we now show.

## The least-squares formula

We need the means of the data and two sums.

::: definition Means and sums of squares {#def-sums}
For data $(x_1, y_1), \dots, (x_n, y_n)$ write $\bar x = \frac1n \sum x_i$ and $\bar y = \frac1n\sum y_i$ for the means, and

$$
S_{xx} = \sum_{i=1}^{n} (x_i - \bar x)^2, \qquad S_{xy} = \sum_{i=1}^{n} (x_i - \bar x)(y_i - \bar y), \qquad S_{yy} = \sum_{i=1}^{n} (y_i - \bar y)^2 .
$$
:::

::: theorem The least-squares line {#thm-ls}
If the $x_i$ are not all equal, the mean squared error $L(m, c)$ is smallest when

$$
m = \frac{S_{xy}}{S_{xx}}, \qquad c = \bar y - m \bar x .
$$ {#eq-ls}

In particular, the least-squares line passes through the point of means $(\bar x, \bar y)$.
:::

::: proof
We use one fact about any list of numbers $u_1, \dots, u_n$ with mean $\bar u$: for every number $c$,

$$
\sum (u_i - c)^2 = \sum (u_i - \bar u)^2 + n(\bar u - c)^2 .
$$

(Write $u_i - c = (u_i - \bar u) + (\bar u - c)$ and expand the square: the cross term is $2(\bar u - c)\sum(u_i - \bar u)$, which is $0$ because the values $u_i - \bar u$ add up to zero.) So the sum is smallest when $c = \bar u$: **the number closest to a list of numbers, in the least-squares sense, is their mean.**

*Choosing $c$.* Fix $m$ and put $u_i = y_i - m x_i$. Then $L = \frac1n \sum (u_i - c)^2$ (the sign inside the square does not matter), which is smallest when $c = \bar u = \bar y - m \bar x$. That is the second formula.

*Choosing $m$.* With this best $c$, each $u_i - \bar u = (y_i - \bar y) - m(x_i - \bar x)$, so

$$
nL = \sum \bigl((y_i - \bar y) - m(x_i - \bar x)\bigr)^2 = S_{yy} - 2m S_{xy} + m^2 S_{xx} .
$$

This is a quadratic in $m$ with positive leading coefficient $S_{xx}$ (positive because the $x_i$ are not all equal). Completing the square,

$$
S_{xx}\Bigl(m - \frac{S_{xy}}{S_{xx}}\Bigr)^2 + S_{yy} - \frac{S_{xy}^2}{S_{xx}} ,
$$

which is smallest when the bracket is zero, that is, $m = S_{xy}/S_{xx}$. Finally, at $x = \bar x$ the line gives $m\bar x + c = m\bar x + \bar y - m\bar x = \bar y$, so it passes through $(\bar x, \bar y)$.
:::

::: example The café line by hand {#ex-cafe-hand}
Find the least-squares line for the café data and predict the sales at $20$ °C.
::: solution
The means are $\bar x = \frac{12 + 15 + 18 + 21 + 24}{5} = 18$ and $\bar y = \frac{20 + 26 + 35 + 40 + 49}{5} = 34$. Now tabulate the deviations from the means.

| $x$ | $y$ | $x - \bar x$ | $y - \bar y$ | $(x - \bar x)^2$ | $(x - \bar x)(y - \bar y)$ |
|---|---|---|---|---|---|
| 12 | 20 | $-6$ | $-14$ | 36 | 84 |
| 15 | 26 | $-3$ | $-8$ | 9 | 24 |
| 18 | 35 | $0$ | $1$ | 0 | 0 |
| 21 | 40 | $3$ | $6$ | 9 | 18 |
| 24 | 49 | $6$ | $15$ | 36 | 90 |
| | | | **sum** | $S_{xx} = 90$ | $S_{xy} = 216$ |

So $m = \frac{216}{90} = 2.4$ and $c = 34 - 2.4 \times 18 = 34 - 43.2 = -9.2$. The least-squares line is

$$
\hat y = 2.4x - 9.2 ,
$$

and at $20$ °C it predicts $2.4 \times 20 - 9.2 = 38.8$, so about $39$ drinks. A cautious manager might stock a few more, since the line predicts the *average* sales at that temperature, and real days scatter around it.
:::
:::

::: example The formula in Python {#ex-cafe-code}
Write a function `fit_line(xs, ys)` that returns $m$ and $c$ by [[#eq-ls]], and use it to check [[#ex-cafe-hand]] and to find the mean squared error of the fitted line.
::: solution
```python
# Midday temperature (degrees C) and cold drinks sold at a school cafe
temps  = [12, 15, 18, 21, 24]
drinks = [20, 26, 35, 40, 49]

def fit_line(xs, ys):
    """Least-squares slope m and intercept c for y = m*x + c."""
    n = len(xs)
    x_bar = sum(xs) / n
    y_bar = sum(ys) / n
    s_xy = sum((x - x_bar) * (y - y_bar) for x, y in zip(xs, ys))
    s_xx = sum((x - x_bar) ** 2 for x in xs)
    m = s_xy / s_xx
    c = y_bar - m * x_bar
    return m, c

m, c = fit_line(temps, drinks)
print("m =", round(m, 4), " c =", round(c, 4))
mse = sum((m * x + c - y) ** 2 for x, y in zip(temps, drinks)) / len(temps)
print("MSE =", round(mse, 4))
print("prediction at 20 C:", round(m * 20 + c, 1))
```

Output:

```text
m = 2.4  c = -9.2
MSE = 0.72
prediction at 20 C: 38.8
```

`zip(xs, ys)` pairs up the two lists, so the loop sees $(12, 20)$, $(15, 26)$ and so on. The residuals $y - \hat y$ are $0.4$, $-0.8$, $1.0$, $-1.2$, $0.6$; their squares add up to $3.6$, and $3.6 / 5 = 0.72$. By [[#thm-ls]], no other straight line has a smaller MSE on these five days. Notice that the residuals add up to $0$: that is the statement $c = \bar u$ in the proof, the line is "balanced" among the points. The function would divide by zero if all the $x$ values were equal, exactly the case the theorem excludes: a vertical cloud of points has no best non-vertical line.
:::
:::

Try the figure below. It always shows the least-squares line of whatever points it is given, together with the residuals.

::: widget regression
points: 12,20; 15,26; 18,35; 21,40; 24,49
degree: 1
residuals: true
x: 0, 30
y: -15, 60
caption: The café data and their least-squares line $\hat y = 2.4x - 9.2$, with the residuals drawn as vertical segments. Drag any point and the line jumps to the new best fit, always passing through the point of means. Drag the point at $24$ °C down to about $10$ drinks: one unusual day swings the line a long way, because squaring makes a large residual very costly. The value $R^2$ shown is the fraction of the variation in sales that the line explains; it is $1$ only when every point is on the line.
:::

## What the slope and intercept tell us

The parameters of a linear model are not just numbers: they can be read. The slope $m = 2.4$ says that, in these data, each extra degree of temperature goes with about $2.4$ more drinks sold. The intercept $c = -9.2$ is the prediction at $0$ °C, and it is negative: the line predicts *minus* nine drinks on a freezing day.

That is nonsense, and it is a useful nonsense, because it reminds us that the line was fitted to temperatures between $12$ and $24$ °C. Inside that range — **interpolation** — the prediction is likely to be reasonable. Outside it — **extrapolation** — we are assuming that the straight-line pattern continues, and nothing in the data says that it does. On a $40$ °C day the line predicts $87$ drinks, but the café may only have $60$ in stock, or the school may close.

::: warning Correlation is not causation, and lines do not extrapolate
A good straight-line fit shows that two quantities move together in the data. It does not show that one *causes* the other: ice-cream sales and sunburn both rise in summer, but ice cream does not cause sunburn — hot sunny weather causes both. And a line fitted over one range of $x$ says nothing reliable about $x$ far outside that range. When you report a regression, state the range of the data, and be suspicious of any prediction outside it.
:::

::: quiz
A model predicts the price of a second-hand phone as $\hat y = 450 - 90a$, where $a$ is its age in years, fitted to phones aged $0$ to $4$ years. Which statement is correct?
- [ ] A phone aged $6$ years is worth $-£90$.
- [x] On average, each extra year of age goes with a price £90 lower.
- [ ] Every new phone costs exactly £450.
- [ ] Being older causes the price to fall by exactly £90 per year for every phone.
::: solution
The slope $-90$ is the change in the *predicted* price per year of age. The prediction for $6$ years is $450 - 540 = -90$, an extrapolation outside the data that is obviously wrong. The intercept $450$ is the predicted price at age $0$, an average, not an exact price for every new phone. And the model describes a pattern in the data, not an exact rule for each phone.
:::
:::

## Gradient descent

The formula [[#eq-ls]] is special to straight lines and squared errors. For a neural network with thousands of parameters there is no formula; instead we *walk downhill*. Imagine the loss $L(m, c)$ as a landscape: each point on the ground is a choice of $(m, c)$, and the height is the loss. We start somewhere, look at the slope of the ground under our feet, and take a small step in the steepest downhill direction. Then we repeat.

The slope of the ground in each direction is given by a derivative. If you have studied differentiation, you can check that

$$
\frac{\partial L}{\partial m} = \frac{2}{n}\sum_{i=1}^{n} (\hat y_i - y_i)\, x_i , \qquad \frac{\partial L}{\partial c} = \frac{2}{n}\sum_{i=1}^{n} (\hat y_i - y_i) ,
$$ {#eq-grad}

where $\hat y_i = m x_i + c$. (Differentiate $(mx_i + c - y_i)^2$ with respect to $m$, treating $c$ as a constant, by the chain rule: $2(mx_i + c - y_i) \cdot x_i$.) If you have not, read $\frac{\partial L}{\partial m}$ as "how fast the loss changes when $m$ is nudged up a little, with $c$ kept fixed". You can always check such a formula numerically: compute $L(m + 0.0001, c) - L(m, c)$ and divide by $0.0001$.

The pair of these two numbers is the **gradient** of $L$. It points uphill, so we step the other way.

::: algorithm Gradient descent for a straight line {#alg-gd}
```text
INPUT  data (x_1, y_1), ..., (x_n, y_n), a learning rate r > 0, a number of steps T
m <- 0, c <- 0                                   (or any starting values)
REPEAT T times
    FOR i <- 1 TO n:  e_i <- m * x_i + c - y_i       (errors y_hat - y)
    g_m <- (2 / n) * (e_1 * x_1 + ... + e_n * x_n)
    g_c <- (2 / n) * (e_1 + ... + e_n)
    m <- m - r * g_m
    c <- c - r * g_c                             (both updates use the old m and c)
ENDREPEAT
OUTPUT m, c
```
:::

The **learning rate** $r$ sets the size of each step. It is a hyperparameter, like $k$ in nearest neighbours. Look at the signs: if the predictions are mostly too low, the errors $e_i$ are negative, so $g_c$ is negative and $c - r g_c$ *increases* $c$, lifting the line. If the line is too steep where $x$ is large, the errors with large $x_i$ are positive, $g_m$ is positive, and $m$ decreases. Each step corrects the line in the direction that the errors say it is wrong.

::: example Gradient descent by hand and by program {#ex-gd}
Three points are $(1, 2)$, $(2, 3)$, $(3, 5)$. By [[#thm-ls]] their least-squares line is $\hat y = 1.5x + \frac13$ (check: $\bar x = 2$, $\bar y = \frac{10}3$, $S_{xx} = 2$, $S_{xy} = 3$). Carry out the first step of gradient descent from $m = c = 0$ with learning rate $0.1$, then run $200$ steps in Python.
::: solution
At $m = c = 0$ every prediction is $0$, so the errors $\hat y_i - y_i$ are $-2, -3, -5$. Then

$$
g_m = \tfrac23\bigl((-2)(1) + (-3)(2) + (-5)(3)\bigr) = \tfrac23(-23) \approx -15.333, \qquad g_c = \tfrac23(-2 - 3 - 5) \approx -6.667 ,
$$

and the new parameters are $m = 0 - 0.1 \times (-15.333) = 1.5333$ and $c = 0 - 0.1 \times (-6.667) = 0.6667$. In one step the line has jumped from flat to quite close to the data.

```python
xs = [1, 2, 3]
ys = [2, 3, 5]
n = len(xs)

m, c = 0.0, 0.0          # start anywhere
rate = 0.1               # learning rate
for step in range(1, 201):
    errors = [m * x + c - y for x, y in zip(xs, ys)]      # y_hat - y
    grad_m = 2 / n * sum(e * x for e, x in zip(errors, xs))
    grad_c = 2 / n * sum(errors)
    m = m - rate * grad_m
    c = c - rate * grad_c
    if step in (1, 2, 3, 10, 50, 100, 200):
        loss = sum((m * x + c - y) ** 2 for x, y in zip(xs, ys)) / n
        print(f"step {step:3d}: m = {m:.4f}, c = {c:.4f}, MSE = {loss:.4f}")
```

Output:

```text
step   1: m = 1.5333, c = 0.6667, MSE = 0.2163
step   2: m = 1.3689, c = 0.5867, MSE = 0.0671
step   3: m = 1.3899, c = 0.5884, MSE = 0.0649
step  10: m = 1.4056, c = 0.5478, MSE = 0.0622
step  50: m = 1.4644, c = 0.4144, MSE = 0.0565
step 100: m = 1.4894, c = 0.3573, MSE = 0.0556
step 200: m = 1.4991, c = 0.3354, MSE = 0.0556
```

Step 1 agrees with the hand calculation. The loss falls quickly at first and then very slowly: after $3$ steps the MSE is already $0.0649$, but it takes $200$ steps to get $m$ and $c$ within about $0.002$ of the exact values $1.5$ and $0.3333$, where the MSE is $\frac1{18} \approx 0.0556$. Notice that both gradients are computed from the *same* errors before either parameter changes, as the algorithm requires.
:::
:::

The figure draws the loss landscape of these three points as a contour map — like the contour lines of a hill on a walking map — with $m$ across and $c$ up.

::: widget gradientdescent
f: ((x + y - 2)^2 + (2*x + y - 3)^2 + (3*x + y - 5)^2)/3
start: 0, 0
rate: 0.1
steps: 60
x: -1, 3
y: -2, 2.5
caption: The mean squared error of the line $\hat y = mx + c$ on the points $(1, 2)$, $(2, 3)$, $(3, 5)$, as a function of $m$ (across) and $c$ (up). The lowest point is at $(1.5, \tfrac13)$. The path shows gradient descent from $(0, 0)$ with learning rate $0.1$: a big first step, a sharp turn, then a long slow walk along the floor of a narrow valley. Increase the learning rate to $0.15$ and watch the path zig-zag across the valley; at $0.2$ it leaps further out each step and the loss curve climbs — the method diverges.
:::

::: example A learning rate that is too large {#ex-diverge}
Run the program of [[#ex-gd]] with `rate = 0.2`, printing every step for six steps.
::: solution
Changing `rate` to `0.2` and the loop to `range(1, 7)`, printing at every step, gives:

```text
step   1: m = 3.0667, c = 1.3333, MSE = 18.7763
step   2: m = -0.6578, c = -0.3200, MSE = 27.8494
step   3: m = 3.8927, c = 1.6676, MSE = 41.3231
step   4: m = -1.6411, c = -0.7803, MSE = 61.3315
step   5: m = 5.1132, c = 2.1780, MSE = 91.0435
step   6: m = -3.1072, c = -1.4504, MSE = 135.1649
```

The first step overshoots: $m$ jumps to $3.07$, twice as steep as it should be. The next gradient points back, and the step overshoots again, further, to $-0.66$. Each step lands further from the minimum than the last, and the loss *grows*, roughly by a factor of $1.5$ per step. After $50$ steps the numbers would be astronomically large. The learning rate must be small enough for the curvature of the landscape: halve it and the method converges again.
:::
:::

::: warning Choosing the learning rate
Too large a learning rate makes gradient descent overshoot and diverge, as in [[#ex-diverge]]; too small a learning rate makes it crawl, so it appears to stop before reaching the minimum. If the loss goes **up**, or jumps about, reduce the learning rate (try dividing by $10$). If it falls steadily but very slowly, increase it a little. Always print or plot the loss during training: it is the single most useful thing to watch. And remember the sign: the update is $m \gets m - r \cdot g_m$; a plus sign walks uphill.
:::

::: quiz
At the current parameters, $g_m = 4$ and $g_c = -2$, and the learning rate is $0.5$. What does one step of gradient descent do?
- [ ] $m$ increases by $2$ and $c$ decreases by $1$
- [x] $m$ decreases by $2$ and $c$ increases by $1$
- [ ] $m$ decreases by $4$ and $c$ increases by $2$
- [ ] $m$ and $c$ both decrease
::: solution
The update subtracts the learning rate times the gradient: $m \gets m - 0.5 \times 4 = m - 2$ and $c \gets c - 0.5 \times (-2) = c + 1$. A positive gradient means the loss goes up as the parameter increases, so we decrease it; a negative gradient means the opposite.
:::
:::

### Why use gradient descent at all?

For one straight line the formula wins: it is exact and instant. Gradient descent earns its place because it only needs one thing — a way to compute the gradient of the loss — and that is available for an enormous range of models. Add more features ($\hat y = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$, called **multiple linear regression**) and the update rule simply gains one line per weight. Replace the straight line by a neural network and the same loop trains it; only the calculation of the gradient changes. Modern systems use a variant called **stochastic gradient descent**, which estimates the gradient from a small random batch of examples at each step rather than all of them, because the full dataset may contain billions of examples.

Gradient descent is also sensitive to the scale of the features, just as nearest neighbours were. If $x$ values are large (temperatures around $18$ rather than around $0$), the loss changes much faster in the $m$ direction than in the $c$ direction, the valley in the landscape becomes long and thin, and a learning rate small enough to be safe for $m$ makes $c$ crawl. Centring the feature (subtracting its mean) or scaling it fixes this, as [[#exr-centre]] shows.

::: history
Adrien-Marie Legendre published the method of least squares in 1805, as an appendix to a work on the orbits of comets. Carl Friedrich Gauss, who had used the method earlier to predict where the newly discovered dwarf planet Ceres would reappear, published his own account in 1809 and connected it with the theory of errors of measurement. The word *regression* comes from Francis Galton, who in 1886 studied the heights of parents and children and noticed that children of very tall parents tend to be tall, but less extremely so — their heights "regress" towards the average. Gradient descent is usually credited to Augustin-Louis Cauchy, who proposed it in 1847 for solving systems of equations from astronomy. Two centuries later, the same two ideas — minimise a squared error; walk downhill along the gradient — are at the core of machine learning.
:::

## Where this leads

A straight line has two parameters; [[ai-and-machine-learning/neural-networks]] stacks many simple units, each a weighted sum like $wx + b$, into a model with thousands of parameters, and trains them all with exactly the gradient descent loop of [[#alg-gd]]. [[ai-and-machine-learning/training-and-testing]] asks how to tell whether a fitted model will predict well on new data, and why a very flexible curve can fit training points perfectly and still predict badly. For the statistics of regression — confidence in the slope, $R^2$, residual plots — see [School Maths Atlas: scatter graphs](/a/school/lesson.php?c=probability-and-statistics&l=scatter-graphs) and, at university level, [Large Language Models Atlas: linear regression](/a/llm/lesson.php?c=ml-fundamentals&l=linear-regression).

::: summary
- Simple linear regression predicts $\hat y = mx + c$ and chooses $m$ and $c$ to minimise the mean squared error $L(m, c)$ ([[#eq-loss]]).
- The least-squares line has $m = S_{xy}/S_{xx}$ and $c = \bar y - m\bar x$ ([[#thm-ls]]); it passes through $(\bar x, \bar y)$ and its residuals add up to zero.
- The slope is the predicted change in $y$ per unit of $x$; predictions outside the range of the data (extrapolation) are unreliable, and a fit says nothing about cause and effect.
- **Gradient descent** repeatedly moves each parameter against its gradient: $m \gets m - r\,\partial L/\partial m$, $c \gets c - r\,\partial L/\partial c$ ([[#alg-gd]]).
- The **learning rate** $r$ must be small enough not to diverge and large enough to make progress; watch the loss as training runs.
- Gradient descent needs only the gradient, so it works for models with no formula — which is why it trains neural networks.
:::

## Exercises

::: exercise {level=1 check="29.2"}
Use the café model $\hat y = 2.4x - 9.2$ to predict the number of drinks sold at $16$ °C. Is this interpolation or extrapolation? (Enter the prediction.)
::: solution
$2.4 \times 16 - 9.2 = 38.4 - 9.2 = 29.2$, so about $29$ drinks. $16$ °C lies inside the range $12$–$24$ °C of the data, so this is interpolation, and the prediction is reasonably trustworthy.
:::
:::

::: exercise {level=1}
A model for the value of a car is $\hat y = 15\,000 - 1200a$, where $\hat y$ is in pounds and $a$ is the age in years, fitted to cars aged $1$ to $10$ years. Explain in words what the numbers $15\,000$ and $-1200$ mean, and what the model predicts for a car aged $15$ years. Should you believe that prediction?
::: solution
The slope $-1200$ means that, in these data, each extra year of age goes with a value about £1200 lower on average. The intercept $15\,000$ is the predicted value at age $0$; since the data start at age $1$ it is itself a small extrapolation. At $15$ years the model predicts $15\,000 - 18\,000 = -£3000$, which is impossible: a car cannot have a negative value. The straight-line pattern cannot continue beyond about $12$ years, so the prediction should not be believed. Cars lose value fast at first and then more slowly, so a curve would fit better over a wider range of ages.
:::
:::

::: exercise {level=1 check="1.6"}
Find the least-squares line for the points $(1, 1)$, $(2, 3)$, $(3, 4)$, $(4, 6)$ using [[#eq-ls]]. (Enter the slope $m$.)
::: solution
$\bar x = 2.5$ and $\bar y = 3.5$. The deviations are $x - \bar x = -1.5, -0.5, 0.5, 1.5$ and $y - \bar y = -2.5, -0.5, 0.5, 2.5$. So $S_{xx} = 2.25 + 0.25 + 0.25 + 2.25 = 5$ and $S_{xy} = 3.75 + 0.25 + 0.25 + 3.75 = 8$, giving $m = 8/5 = 1.6$ and $c = 3.5 - 1.6 \times 2.5 = -0.5$. The line is $\hat y = 1.6x - 0.5$; `fit_line([1, 2, 3, 4], [1, 3, 4, 6])` returns `(1.6, -0.5)`.
:::
:::

::: exercise {level=2 check="1"}
Two training points are $(1, 2)$ and $(2, 4)$. Starting from $m = 0$, $c = 0$ with learning rate $0.1$, carry out one step of gradient descent. (Enter the new value of $m$.)
::: solution
At $m = c = 0$ the errors $\hat y - y$ are $-2$ and $-4$. So $g_m = \frac22\bigl((-2)(1) + (-4)(2)\bigr) = -10$ and $g_c = \frac22(-2 - 4) = -6$. The new values are $m = 0 - 0.1 \times (-10) = 1$ and $c = 0 - 0.1 \times (-6) = 0.6$. (The exact least-squares line through these two points is $\hat y = 2x$, which passes through both; gradient descent moves towards it.)
:::
:::

::: exercise {level=2}
A student's gradient descent program prints a loss that grows every step, even with a tiny learning rate of `0.0001`. Here is the update part of the loop. Find the bug.

```python
    grad_m = 2 / n * sum(e * x for e, x in zip(errors, xs))
    grad_c = 2 / n * sum(errors)
    m = m + rate * grad_m
    c = c + rate * grad_c
```
::: solution
The updates add the gradient instead of subtracting it. The gradient points in the direction in which the loss *increases*, so `m + rate * grad_m` climbs uphill, and the loss grows however small the learning rate is (a smaller rate only makes it climb more slowly). The fix is `m = m - rate * grad_m` and `c = c - rate * grad_c`. A loss that rises steadily from the first step suggests a sign error; a loss that rises after jumping about suggests a learning rate that is too large.
:::
:::

::: exercise {level=2}
Prove that the residuals $y_i - \hat y_i$ of the least-squares line always add up to zero. Then use this to explain why the line passes through $(\bar x, \bar y)$ in a different way from the proof of [[#thm-ls]].
::: solution
With $c = \bar y - m\bar x$,

$$
\sum (y_i - \hat y_i) = \sum (y_i - m x_i - \bar y + m\bar x) = \sum (y_i - \bar y) - m\sum(x_i - \bar x) = 0 - 0 = 0,
$$

since deviations from a mean always add up to zero. Dividing by $n$: the mean of the $y_i$ equals the mean of the $\hat y_i$. But the mean of $\hat y_i = m x_i + c$ is $m\bar x + c$. So $m\bar x + c = \bar y$, which says that the point $(\bar x, \bar y)$ lies on the line.
:::
:::

::: exercise {level=3 #exr-centre}
Run gradient descent on the raw café data (temperatures $12$–$24$) for $200$ steps with learning rate $0.002$, and then on the **centred** temperatures $x - 18$ for $200$ steps with learning rate $0.02$. Compare each result with the exact answer $m = 2.4$, $c = -9.2$ (for the centred data, convert back using $c_{\text{raw}} = c - 18m$). Explain the difference.
::: hint
Write a function `train(xs, ys, rate, steps)` containing the loop of [[#ex-gd]] that returns `m, c`. A learning rate much above $0.002$ makes the raw version diverge; try it.
:::
::: solution
```python
temps  = [12, 15, 18, 21, 24]
drinks = [20, 26, 35, 40, 49]
n = len(temps)
mean_t = sum(temps) / n
xs = [t - mean_t for t in temps]          # centred temperatures

def train(xs, ys, rate, steps):
    m, c = 0.0, 0.0
    for _ in range(steps):
        errors = [m * x + c - y for x, y in zip(xs, ys)]
        grad_m = 2 / n * sum(e * x for e, x in zip(errors, xs))
        grad_c = 2 / n * sum(errors)
        m, c = m - rate * grad_m, c - rate * grad_c
    return m, c

m, c = train(xs, drinks, 0.02, 200)
print("centred:  m =", round(m, 4), " c =", round(c, 4), " c - m*18 =", round(c - m * mean_t, 4))
m, c = train(temps, drinks, 0.002, 200)
print("raw temps: m =", round(m, 4), " c =", round(c, 4))
```

Output:

```text
centred:  m = 2.4  c = 33.9903  c - m*18 = -9.2097
raw temps: m = 1.9306  c = -0.2819
```

With centred temperatures, $200$ steps give $m = 2.4$ and $c \approx 34$ (the mean sales, as it should be when $\bar x = 0$), which converts back to $c_{\text{raw}} \approx -9.21$ — essentially the exact answer. With raw temperatures, after the same number of steps $m = 1.93$ and $c = -0.28$, both far from the answer. The raw temperatures are all around $18$, so the loss is very sensitive to $m$ (each change in $m$ is multiplied by $x \approx 18$) and insensitive to $c$. A learning rate small enough to keep the $m$ steps stable makes the $c$ steps tiny, and the parameters creep along a long, narrow valley. Centring makes the valley round, so one learning rate suits both parameters. This is the same lesson as feature scaling in [[ai-and-machine-learning/nearest-neighbours]].
:::
:::

::: exercise {level=3 check="-4/35"}
On a sixth day, at $30$ °C, the café sold only $10$ drinks because it closed at noon for a fire drill. Add $(30, 10)$ to the data and refit the least-squares line with `fit_line`. What is the new slope, and what does the new line predict at $24$ °C? What should an analyst do about such a point? (Enter the new slope as an exact fraction.)
::: solution
`fit_line([12, 15, 18, 21, 24, 30], [20, 26, 35, 40, 49, 10])` returns `(-0.11428571428571428, 32.285714285714285)`. The new means are $\bar x = 20$ and $\bar y = 30$; $S_{xx} = 64 + 25 + 4 + 1 + 16 + 100 = 210$ and $S_{xy} = (-8)(-10) + (-5)(-4) + (-2)(5) + (1)(10) + (4)(19) + (10)(-20) = 80 + 20 - 10 + 10 + 76 - 200 = -24$, so $m = -24/210 = -4/35 \approx -0.114$ and $c = 30 + \frac{4}{35} \times 20 = \frac{226}{7} \approx 32.29$.

One unusual day has turned an increasing line into a slightly *decreasing* one, and at $24$ °C the new line predicts about $29.5$ drinks against the $49$ actually sold on the $24$ °C day. A point far from the others in $x$ has great **leverage** on a least-squares line, and its huge residual is squared. The analyst should not silently delete inconvenient data, but this point was produced by a different process (a half-day), so it is right to exclude it and *say so*, or to add a feature (hours open) that explains it.
:::
:::
