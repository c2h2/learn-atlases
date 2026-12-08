Write down the rules for recognising a handwritten 7. A horizontal stroke at the top, then a diagonal stroke going down to the left… but some people cross their sevens, some curve the diagonal, some write the top stroke at a slant, and a careless 7 looks very like a 1. After an hour of rules you will still be failing on a third of real handwriting. Yet a small program that has *never been told any rules* can learn to read handwritten digits correctly more than $97\%$ of the time, from a few thousand labelled examples and an afternoon on a laptop. The program is a **neural network**.

A neural network is built from many copies of one very simple part, the **artificial neuron**, which you have almost met already: it computes a weighted sum of its inputs plus a bias, exactly like the line $\hat y = mx + c$ of [[ai-and-machine-learning/linear-regression]], and then passes the result through a simple non-linear function. Neurons are arranged in **layers**, each feeding the next. On its own one neuron can do very little; we will prove that it cannot even compute the exclusive-or of two bits. Put a few together in layers and they can compute anything we like, and — this is the remarkable part — they can be *trained* by the same gradient descent you used to fit a straight line. This chapter builds a neuron, wires neurons into a network by hand, and then writes a network in Python that learns for itself.

## Pictures as numbers

A network's inputs are numbers, so first the picture must become numbers. As [[ai-basics/how-computers-see]] explained, a digital image is a grid of pixels, each with a brightness.

::: widget pixels
width: 8
height: 8
image: 11111110; 00000110; 00000100; 00001100; 00001000; 00011000; 00010000; 00010000
caption: A handwritten 7 on an $8 \times 8$ grid, black ($1$) and white ($0$). Read row by row, the image is a list of $64$ numbers, and that list is the input to a neural network: one input per pixel. Click pixels to change the 7 into a 1 or a 4 and watch the numbers change. Real digit datasets use $28 \times 28 = 784$ pixels with $256$ shades of grey, scaled to numbers between $0$ and $1$.
:::

A network that reads digits takes these $64$ (or $784$) numbers as its input and produces ten numbers as its output, one for each digit $0$ to $9$; the largest output is its answer. Everything in between is neurons.

## The artificial neuron

::: definition Artificial neuron {#def-neuron}
An **artificial neuron** with inputs $x_1, \dots, x_n$ has a **weight** $w_i$ for each input and a **bias** $b$. It computes the weighted sum

$$
z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n + b ,
$$

and outputs $a = f(z)$, where $f$ is a fixed function called the **activation function**. The weights and bias are the neuron's parameters; $z$ is sometimes called its *pre-activation*.
:::

A large positive weight means "this input pushes the neuron to fire"; a negative weight means "this input holds it back"; the bias sets how easily it fires at all. Three activation functions are worth knowing.

::: definition Activation functions {#def-activation}
- The **step function**: $\operatorname{step}(z) = 1$ if $z \ge 0$, and $0$ otherwise.
- The **sigmoid** (or *logistic*) function: $\sigma(z) = \dfrac{1}{1 + e^{-z}}$, which rises smoothly from $0$ (for very negative $z$) through $\sigma(0) = \tfrac12$ to $1$ (for very positive $z$).
- The **rectified linear unit**: $\operatorname{ReLU}(z) = \max(0, z)$, which is $0$ for negative $z$ and $z$ itself for positive $z$.
:::

The step function gives a clean yes-or-no answer, which makes it easy to reason about, but it is useless for gradient descent: its graph is flat everywhere except at the jump, so its gradient is zero and tells the learner nothing. The sigmoid is a smoothed step whose slope is never zero, so small changes in the weights always change the output a little. ReLU is the most common choice in modern networks because it is very cheap to compute and its slope is $1$ for every positive $z$, which keeps the learning signal strong through many layers.

::: widget plot
f: 1/(1 + exp(-(w*x + b))); max(0, w*x + b)
x: -6, 6
y: -0.5, 3
sliders: w=1:-4:4:0.1; b=0:-5:5:0.1
labels: \sigma(wx + b); \operatorname{ReLU}(wx + b)
caption: A neuron with one input $x$, weight $w$ and bias $b$, with a sigmoid activation and with a ReLU activation. Increase $w$: the sigmoid becomes steeper, approaching a step function. Change $b$: the place where the neuron "switches on" moves to $x = -b/w$. Make $w$ negative: the neuron now fires for small $x$ instead of large. Every neuron in a network is a version of this curve, in more dimensions.
:::

::: example Neurons as logic gates {#ex-gates}
Show that a step neuron with weights $w_1 = w_2 = 1$ computes AND when $b = -1.5$ and OR when $b = -0.5$, for inputs that are $0$ or $1$.
::: solution
```python
def step(z):
    return 1 if z >= 0 else 0

def neuron(inputs, weights, bias):
    z = sum(x * w for x, w in zip(inputs, weights)) + bias
    return step(z)

print("x1 x2 AND OR")
for x1 in (0, 1):
    for x2 in (0, 1):
        a = neuron((x1, x2), (1, 1), -1.5)
        o = neuron((x1, x2), (1, 1), -0.5)
        print(f" {x1}  {x2}   {a}   {o}")
```

Output:

```text
x1 x2 AND OR
 0  0   0   0
 0  1   0   1
 1  0   0   1
 1  1   1   1
```

The weighted sum $x_1 + x_2$ counts how many inputs are on: $0$, $1$ or $2$. With $b = -1.5$, $z \ge 0$ only when the count is $2$, so the neuron fires only when both inputs are on — AND. With $b = -0.5$, it fires when the count is at least $1$ — OR. The bias acts as a threshold: "fire if at least $1.5$" or "fire if at least $0.5$". Geometrically, the neuron draws a straight line across the plane of inputs, $x_1 + x_2 = 1.5$ or $x_1 + x_2 = 0.5$, and fires on one side of it.
:::
:::

## What one neuron cannot do

The exclusive-or function, XOR, outputs $1$ when exactly one of its two inputs is $1$. Try to place a straight line that separates the points $(0, 1)$ and $(1, 0)$ (output $1$) from $(0, 0)$ and $(1, 1)$ (output $0$): the two kinds of point sit on opposite corners of a square, and no line can do it.

::: theorem A single neuron cannot compute XOR {#thm-xor}
There are no weights $w_1, w_2$ and bias $b$ for which a step neuron outputs $\operatorname{XOR}(x_1, x_2)$ for all four inputs $(x_1, x_2) \in \{0, 1\}^2$.
:::

::: proof
Suppose such $w_1, w_2, b$ existed. The four rows of the XOR table would require

- $(0, 0) \mapsto 0$: $\;b < 0$;
- $(1, 0) \mapsto 1$: $\;w_1 + b \ge 0$;
- $(0, 1) \mapsto 1$: $\;w_2 + b \ge 0$;
- $(1, 1) \mapsto 0$: $\;w_1 + w_2 + b < 0$.

Adding the second and third inequalities gives $w_1 + w_2 + 2b \ge 0$, that is, $w_1 + w_2 + b \ge -b$. By the first inequality $-b > 0$, so $w_1 + w_2 + b > 0$, which contradicts the fourth. So no such weights exist.
:::

The same argument works for any activation that turns a threshold on $z$ into a yes or no: a single neuron can only separate its inputs by a straight line (a flat plane in more dimensions). Functions whose classes can be separated that way are called **linearly separable**; XOR is the simplest function that is not.

## Layers: networks of neurons

The way round [[#thm-xor]] is to use more than one neuron. XOR is "at least one input is on, *and* not both are on", which is OR combined with NAND (not-AND) by an AND. Each of those three is a single neuron. So two neurons look at the inputs, and a third neuron looks at *their* outputs.

::: example A hand-built XOR network {#ex-xor-net}
Build XOR from three step neurons: $h_1 = \operatorname{OR}(x_1, x_2)$, $h_2 = \operatorname{NAND}(x_1, x_2)$ and $y = \operatorname{AND}(h_1, h_2)$, and check all four inputs.
::: solution
NAND is AND with every sign reversed: weights $-1, -1$ and bias $1.5$ give $z = 1.5 - (x_1 + x_2)$, which is $\ge 0$ unless both inputs are on.

```python
def step(z):
    return 1 if z >= 0 else 0

def neuron(inputs, weights, bias):
    z = sum(x * w for x, w in zip(inputs, weights)) + bias
    return step(z)

def xor_net(x1, x2):
    h1 = neuron((x1, x2), (1, 1), -0.5)       # OR
    h2 = neuron((x1, x2), (-1, -1), 1.5)      # NAND
    return neuron((h1, h2), (1, 1), -1.5)     # AND of the two hidden neurons

for x1 in (0, 1):
    for x2 in (0, 1):
        print(x1, x2, "->", xor_net(x1, x2))
```

Output:

```text
0 0 -> 0
0 1 -> 1
1 0 -> 1
1 1 -> 0
```

The hidden neurons $h_1$ and $h_2$ each draw one straight line across the input square; the output neuron fires only in the strip between the two lines, which contains exactly $(0, 1)$ and $(1, 0)$. The middle layer has **re-described** the inputs in a way that makes the problem linearly separable for the last neuron. That is what hidden layers do in every neural network.
:::
:::

The same network as a circuit of logic gates is shown below; each gate is one neuron.

::: widget gates
circuit: H1 = A OR B; H2 = A NAND B; Y = H1 AND H2
inputs: A; B
outputs: Y
caption: The XOR network of [[#ex-xor-net]] as logic gates: the OR gate and the NAND gate are the two hidden neurons, and the AND gate is the output neuron. Tap the switches $A$ and $B$ to try all four inputs and watch the signal pass through the hidden layer. Compare the truth table with XOR. A trained network does the same kind of thing, but with smooth neurons and weights it has found for itself.
:::

::: definition Feed-forward neural network {#def-network}
A **feed-forward neural network** (or *multilayer perceptron*) arranges neurons in **layers**. The **input layer** is just the feature values. Each following layer is a list of neurons, each of which takes as its inputs **all** the outputs of the previous layer (the layers are *fully connected*). The last layer is the **output layer**; the layers in between are **hidden layers**. Computing the outputs from the inputs, layer by layer, is the **forward pass**. A network with many hidden layers is called **deep**, which is where the name *deep learning* comes from.
:::

::: example A forward pass by hand {#ex-forward}
A network has two inputs, a hidden layer of three ReLU neurons, and one output neuron with no activation (it outputs $z$ itself). The hidden neurons have weights and biases $(1, -1; 0)$, $(-2, 1; 1)$ and $(0.5, 0.5; -1)$, and the output neuron has weights $(2, -1, 4)$ and bias $-1$. Compute the output for the input $(x_1, x_2) = (2, 1)$, and count the network's parameters.
::: solution
Hidden layer:

- $h_1 = \operatorname{ReLU}(1 \cdot 2 - 1 \cdot 1 + 0) = \operatorname{ReLU}(1) = 1$;
- $h_2 = \operatorname{ReLU}(-2 \cdot 2 + 1 \cdot 1 + 1) = \operatorname{ReLU}(-2) = 0$;
- $h_3 = \operatorname{ReLU}(0.5 \cdot 2 + 0.5 \cdot 1 - 1) = \operatorname{ReLU}(0.5) = 0.5$.

Output: $y = 2 \cdot 1 - 1 \cdot 0 + 4 \cdot 0.5 - 1 = 2 - 0 + 2 - 1 = 3$.

Neuron $h_2$ is "switched off" for this input, so its weight in the output layer makes no difference here; for other inputs it will. Parameters: each hidden neuron has $2$ weights and $1$ bias ($3 \times 3 = 9$), and the output neuron has $3$ weights and $1$ bias ($4$), so $13$ parameters in all.
:::
:::

In general a fully connected layer with $m$ inputs and $n$ neurons has $mn$ weights and $n$ biases. A digit reader with $784$ inputs, two hidden layers of $16$ neurons and $10$ outputs therefore has $784 \times 16 + 16 + 16 \times 16 + 16 + 16 \times 10 + 10 = 13\,002$ parameters. Nobody could set thirteen thousand numbers by hand. They have to be learned.

::: warning Hidden layers need non-linear activations
If you leave out the activation function in the hidden layer, the network collapses into a single linear model, however many layers it has: a weighted sum of weighted sums is just another weighted sum ([[#exr-linear]]). Such a network cannot compute XOR, by [[#thm-xor]], or read handwriting. The small bend in ReLU or the S-shape of the sigmoid is what gives depth its power. Forgetting the activation is an easy slip when writing a network by hand, and the symptom is a network that trains but never does better than a straight line.
:::

::: quiz
A network has $10$ inputs, one hidden layer of $8$ neurons and $3$ output neurons, fully connected. How many parameters does it have?
- [ ] $21$
- [ ] $104$
- [x] $115$
- [ ] $240$
::: solution
The hidden layer has $10 \times 8 = 80$ weights and $8$ biases; the output layer has $8 \times 3 = 24$ weights and $3$ biases. The total is $80 + 8 + 24 + 3 = 115$. The answer $104$ forgets the biases; $21$ counts neurons, not parameters.
:::
:::

## Training a network

Training a network is the same problem as fitting a line: choose the parameters to make a loss small. For the XOR network we can use the mean squared error between the output $y$ and the target $t$, averaged over the training examples, and gradient descent: nudge every weight and bias a little against its gradient, many times. The new difficulty is computing the gradient. A weight in the hidden layer affects the loss only *indirectly*, by changing a hidden neuron's output, which changes the output neuron's input, which changes the output, which changes the loss. Calculus has exactly the tool for a chain of effects like this: the **chain rule**, which says that the rates of change along the chain multiply.

For a sigmoid neuron we also need the slope of the sigmoid itself, and it has a neat form.

::: theorem The slope of the sigmoid {#thm-sigmoid}
For every $z$, $\sigma'(z) = \sigma(z)\bigl(1 - \sigma(z)\bigr)$.
:::

::: proof
Write $\sigma(z) = (1 + e^{-z})^{-1}$. By the chain rule,

$$
\sigma'(z) = -(1 + e^{-z})^{-2} \cdot (-e^{-z}) = \frac{e^{-z}}{(1 + e^{-z})^2} = \frac{1}{1 + e^{-z}} \cdot \frac{e^{-z}}{1 + e^{-z}} .
$$

The first factor is $\sigma(z)$, and the second is $\frac{(1 + e^{-z}) - 1}{1 + e^{-z}} = 1 - \sigma(z)$.
:::

So once a neuron has computed its output $a = \sigma(z)$ in the forward pass, its slope is simply $a(1 - a)$, with no extra exponentials. This makes the backward calculation cheap.

::: algorithm Backpropagation for one hidden layer {#alg-backprop}
```text
For one training example (x, t), with sigmoid neurons and loss (y - t)^2:
1. Forward pass: compute each hidden output h_j and the output y.
2. Output error:  d_o <- 2 * (y - t) * y * (1 - y)          (dLoss/dz at the output)
3. Hidden errors: FOR each hidden neuron j
                      d_j <- d_o * w_o[j] * h_j * (1 - h_j)   (dLoss/dz at neuron j)
4. Gradient descent, with learning rate r:
       w_o[j]   <- w_o[j]   - r * d_o * h_j       for each j
       b_o      <- b_o      - r * d_o
       w_h[j][i] <- w_h[j][i] - r * d_j * x_i     for each j and each input i
       b_h[j]   <- b_h[j]   - r * d_j
   (compute every d before changing any weight)
```
:::

Read step 3 as "blame passed backwards": the output neuron's error $d_o$ is shared out among the hidden neurons in proportion to the weights connecting them to the output, and scaled by each hidden neuron's own slope. Step 4 then has the same shape as gradient descent for a line: the gradient of a weight is the error at the neuron it feeds *times the input that flows through it*. With more layers, step 3 is simply repeated, layer by layer from the output back to the input, hence the name **backpropagation** — the errors propagate backwards through the network.

::: example A network that learns XOR {#ex-train-xor}
Train a network with $2$ inputs, $3$ hidden sigmoid neurons and $1$ sigmoid output on the four XOR examples, starting from random weights, with learning rate $0.5$, for $10\,000$ passes through the data (called **epochs**).
::: solution
```python
import math
import random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

data = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]   # XOR
H = 3                                    # hidden neurons
random.seed(1)
w_h = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(H)]
b_h = [0.0] * H
w_o = [random.uniform(-1, 1) for _ in range(H)]
b_o = 0.0
rate = 0.5

def forward(x):
    h = [sigmoid(w_h[j][0] * x[0] + w_h[j][1] * x[1] + b_h[j]) for j in range(H)]
    y = sigmoid(sum(w_o[j] * h[j] for j in range(H)) + b_o)
    return h, y

for epoch in range(1, 10001):
    loss = 0
    for x, target in data:
        h, y = forward(x)
        loss += (y - target) ** 2
        # backpropagation: how the loss changes with each pre-activation
        d_o = 2 * (y - target) * y * (1 - y)
        d_h = [d_o * w_o[j] * h[j] * (1 - h[j]) for j in range(H)]
        # gradient descent step on every weight and bias
        for j in range(H):
            w_o[j] -= rate * d_o * h[j]
            w_h[j][0] -= rate * d_h[j] * x[0]
            w_h[j][1] -= rate * d_h[j] * x[1]
            b_h[j] -= rate * d_h[j]
        b_o -= rate * d_o
    if epoch in (1, 1000, 2000, 5000, 10000):
        print(f"epoch {epoch:5d}  loss {loss / 4:.4f}")

for x, target in data:
    print(x, "target", target, "output", round(forward(x)[1], 3))
```

Output:

```text
epoch     1  loss 0.2813
epoch  1000  loss 0.0021
epoch  2000  loss 0.0008
epoch  5000  loss 0.0003
epoch 10000  loss 0.0001
(0, 0) target 0 output 0.007
(0, 1) target 1 output 0.989
(1, 0) target 1 output 0.989
(1, 1) target 0 output 0.015
```

`random.seed(1)` makes the "random" starting weights the same every time the program runs, so you will see exactly this output; change the seed and the numbers change. The network starts by outputting about $0.5$ for everything (a loss near $0.25$), and within a thousand epochs it has found weights that separate the cases. Its outputs are not exactly $0$ and $1$ — a sigmoid never reaches them — but rounding gives XOR perfectly. Nobody told the hidden neurons to become OR and NAND; they found their own way of re-describing the inputs. If you print `w_h` after training you will see large weights of mixed signs, and with a different seed a different but equally successful set.

This program updates the weights after every single example rather than after averaging over all four. That is **stochastic gradient descent**, mentioned in [[ai-and-machine-learning/linear-regression]]: each step uses a noisy estimate of the gradient, which is cheaper and works well in practice.
:::
:::

::: warning Do not start all the weights equal
If every hidden neuron starts with the same weights, they compute the same output, receive the same error in step 3, and change by the same amount in step 4 — so they stay identical for ever, and three hidden neurons behave like one. Running [[#ex-train-xor]] with every weight set to $0.5$ instead of a random value gives a final loss of $0.1753$ and outputs $0.017, 0.659, 0.659, 0.66$: the network never learns XOR, and after training the three rows of `w_h` are exactly equal. Random starting weights **break the symmetry**, so different neurons can learn different jobs.
:::

### What makes training hard

Even with random starts, training can fail. The loss of a network is not a simple bowl like the loss of a straight line; it has many valleys, and gradient descent may settle in one that is not the lowest, a **local minimum**. With only two hidden neurons, our XOR network gets stuck in about one start in six ([[#exr-seeds]]); with three it succeeds for every seed tried. Larger networks than strictly necessary, sensible random starting weights and well-chosen learning rates make training far more reliable, which is one reason real networks are big.

Training also costs a great deal of arithmetic. Each step of gradient descent needs a forward and a backward pass through every weight, for every example in the batch. A network with a billion parameters trained on a trillion examples needs a number of multiplications with more than twenty digits; this is why networks are trained on graphics processors, which do thousands of multiplications at once. And a network with many parameters can overfit, memorising its training examples just as the unpruned decision tree did, so it must be tested on held-out data ([[ai-and-machine-learning/training-and-testing]]).

::: quiz
In [[#alg-backprop]], a hidden neuron's output is $h_j = 0.999$. What can you say about how fast its incoming weights learn?
- [ ] Very fast, because the neuron is strongly active
- [x] Very slowly, because $h_j(1 - h_j)$ is tiny
- [ ] They do not change at all
- [ ] It depends only on the learning rate
::: solution
$h_j(1 - h_j) = 0.999 \times 0.001 \approx 0.001$, so $d_j$, and with it the change in the neuron's incoming weights, is about a thousand times smaller than for a neuron with $h_j = 0.5$ (where $h_j(1-h_j) = 0.25$). A saturated sigmoid neuron learns very slowly. This "vanishing gradient", repeated through many layers, made deep sigmoid networks hard to train, and it is one reason ReLU, whose slope is $1$ for positive inputs, replaced the sigmoid in hidden layers.
:::
:::

::: history
Warren McCulloch and Walter Pitts described a mathematical model of a neuron as a threshold unit in 1943 and showed that networks of such units can compute logical functions, much as in [[#ex-xor-net]]. In 1958 Frank Rosenblatt introduced the **perceptron**, a neuron with a rule for learning its weights from examples, and built it as a machine that learned to recognise simple shapes. In their 1969 book *Perceptrons*, Marvin Minsky and Seymour Papert proved limits of single-layer perceptrons, including the XOR result of [[#thm-xor]]; at the time nobody knew a practical way to train hidden layers, and interest in neural networks fell. In 1986 David Rumelhart, Geoffrey Hinton and Ronald Williams showed in *Nature* how backpropagation trains hidden layers to learn useful internal representations. The breakthrough to today's scale came in 2012, when a deep network trained on graphics processors by Alex Krizhevsky, Ilya Sutskever and Hinton won the ImageNet image recognition challenge by a wide margin.
:::

## Where this leads

Image-recognition networks add **convolutional** layers, in which each neuron looks only at a small patch of the image and the same weights are reused across the whole picture, as the edge detectors of [[ai-basics/how-computers-see]] did. Language models are neural networks whose inputs are words turned into vectors ([[ai-and-machine-learning/language-models]]). How to tell whether a trained network is any good is the subject of [[ai-and-machine-learning/training-and-testing]]. For the full mathematics of backpropagation, automatic differentiation and modern optimisers, see the [Large Language Models Atlas: neural networks](/a/llm/lesson.php?c=neural-networks&l=perceptrons-mlps) course.

::: summary
- An **artificial neuron** computes $z = \sum w_i x_i + b$ and outputs $f(z)$ for an **activation function** $f$ such as step, sigmoid $\sigma(z) = 1/(1 + e^{-z})$, or ReLU $\max(0, z)$.
- A single neuron separates its inputs by a straight line, so it cannot compute XOR ([[#thm-xor]]); a **hidden layer** re-describes the inputs so that the next layer can.
- A **feed-forward network** has fully connected layers; a layer with $m$ inputs and $n$ neurons has $mn + n$ parameters. Hidden layers need non-linear activations.
- Networks are trained by **gradient descent**; **backpropagation** computes the gradients by the chain rule, passing errors from the output back through the layers ([[#alg-backprop]]), using $\sigma' = \sigma(1 - \sigma)$ ([[#thm-sigmoid]]).
- Weights must start **random** to break symmetry; training can still stick in local minima, and large networks need lots of computation and testing on held-out data.
:::

## Exercises

::: exercise {level=1 check="2"}
A ReLU neuron has weights $(0.5, -1, 2)$ and bias $-1$. What does it output for the input $(4, 1, 1)$? And for $(0, 3, 1)$? (Enter the first output.)
::: solution
For $(4, 1, 1)$: $z = 0.5 \times 4 - 1 \times 1 + 2 \times 1 - 1 = 2 - 1 + 2 - 1 = 2$, and $\operatorname{ReLU}(2) = 2$. For $(0, 3, 1)$: $z = 0 - 3 + 2 - 1 = -2$, and $\operatorname{ReLU}(-2) = 0$.
:::
:::

::: exercise {level=1 check="0.881"}
A sigmoid neuron with one input has weight $w = 3$ and bias $b = -1$. Find its output for $x = 1$, to three decimal places, and for $x = \tfrac13$. (Enter the output for $x = 1$.)
::: solution
For $x = 1$, $z = 3 - 1 = 2$ and $\sigma(2) = \frac{1}{1 + e^{-2}} \approx \frac{1}{1.1353} \approx 0.881$. For $x = \tfrac13$, $z = 0$ and $\sigma(0) = \tfrac12$: the neuron is exactly undecided at $x = -b/w = \tfrac13$. In Python, `1 / (1 + math.exp(-2))` gives `0.8807970779778823`.
:::
:::

::: exercise {level=1 check="43"}
How many parameters (weights and biases) does a fully connected network with $4$ inputs, one hidden layer of $5$ neurons and $3$ outputs have? (Enter the number.)
::: solution
Hidden layer: $4 \times 5 = 20$ weights and $5$ biases. Output layer: $5 \times 3 = 15$ weights and $3$ biases. Total $20 + 5 + 15 + 3 = 43$.
:::
:::

::: exercise {level=2}
Find weights and a bias for a step neuron with **three** inputs, each $0$ or $1$, that outputs $1$ when at least two of the inputs are $1$ (a majority vote). Check your answer with the `neuron` function of [[#ex-gates]] on all eight inputs.
::: solution
Use weights $(1, 1, 1)$, so that $z$ counts the inputs that are on, and bias $-1.5$, so that the neuron fires when the count is at least $1.5$, that is, at least $2$.

```python
for x1 in (0, 1):
    for x2 in (0, 1):
        for x3 in (0, 1):
            print(x1, x2, x3, neuron((x1, x2, x3), (1, 1, 1), -1.5))
```

prints `1` exactly for the four rows `0 1 1`, `1 0 1`, `1 1 0` and `1 1 1`. Any bias strictly between $-2$ and $-1$ works too.
:::
:::

::: exercise {level=2 #exr-linear}
A student writes a two-layer network with **no** activation in the hidden layer: $h_j = w_{j1}x_1 + w_{j2}x_2 + b_j$ for $j = 1, 2$, and output $y = v_1 h_1 + v_2 h_2 + c$. Show that $y$ is a linear function $y = A x_1 + B x_2 + C$ and find $A$, $B$ and $C$ in terms of the parameters. Why does this mean the network cannot learn XOR, even with a step function on the output?
::: solution
Substituting,

$$
y = v_1(w_{11}x_1 + w_{12}x_2 + b_1) + v_2(w_{21}x_1 + w_{22}x_2 + b_2) + c = A x_1 + B x_2 + C ,
$$

with $A = v_1 w_{11} + v_2 w_{21}$, $B = v_1 w_{12} + v_2 w_{22}$ and $C = v_1 b_1 + v_2 b_2 + c$. So the whole network is equivalent to a single neuron with weights $A$, $B$ and bias $C$. Putting a step function on the output gives a single step neuron, which cannot compute XOR by [[#thm-xor]]. The hidden layer added parameters but no power; the non-linear activation is what makes the hidden layer useful.
:::
:::

::: exercise {level=2}
This forward pass for the XOR network of [[#ex-train-xor]] runs without errors, but after $10\,000$ epochs the loss is still $0.2662$ and every output is about $0.5$. Find the bug.

```python
def forward(x):
    h = [sigmoid(w_h[j][0] * x[0] + w_h[j][1] * x[0] + b_h[j]) for j in range(H)]
    y = sigmoid(sum(w_o[j] * h[j] for j in range(H)) + b_o)
    return h, y
```
::: solution
Both hidden weights multiply `x[0]`: the second term should be `w_h[j][1] * x[1]`. The network never sees the second input, so it must give the same output for $(0, 0)$ and $(0, 1)$ (targets $0$ and $1$), and for $(1, 0)$ and $(1, 1)$ (targets $1$ and $0$). The best it can do is output $0.5$ for everything, with mean squared error $0.25$; because the weights are updated after each example, they keep being pulled to and fro, and the reported loss stays a little above that. A loss stuck at the value of "always guess the average" usually means that the model is not receiving the information it needs — here, through a typing slip that copy-and-paste makes easy.
:::
:::

::: exercise {level=3 check="0.25"}
A single sigmoid neuron with one input has $w = 0$ and $b = 0$. Do one step of gradient descent by hand on the example $x = 1$, $t = 1$, with loss $(y - t)^2$ and learning rate $1$, using [[#alg-backprop]] with no hidden layer. What are the new $w$ and $b$, and what does the neuron now output for $x = 1$? (Enter the new $w$.)
::: solution
Forward: $z = 0$, $y = \sigma(0) = 0.5$. Error at the neuron: $d = 2(y - t) \cdot y(1 - y) = 2(-0.5)(0.25) = -0.25$. Updates: $w \gets 0 - 1 \times (-0.25) \times 1 = 0.25$ and $b \gets 0 - 1 \times (-0.25) = 0.25$. New output for $x = 1$: $z = 0.25 + 0.25 = 0.5$ and $\sigma(0.5) \approx 0.622$, closer to the target $1$ than $0.5$ was. The loss has fallen from $0.25$ to about $(0.622 - 1)^2 \approx 0.143$.
:::
:::

::: exercise {level=3 #exr-seeds}
Turn the training code of [[#ex-train-xor]] into a function `train(H, seed)` that returns the four outputs rounded to two decimal places. For $H = 2$ and $H = 3$, run it for every seed from $1$ to $30$ and list the seeds for which the rounded outputs are not exactly XOR. What does this suggest about network size?
::: hint
Move everything from `random.seed` to the end of the training loop inside the function, and define `forward` inside it too, so that it uses that run's weights. Test success with `all(round(y) == t for y, (_, t) in zip(outputs, data))`.
:::
::: solution
```python
import math
import random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

data = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]   # XOR

def train(H, seed, rate=0.5, epochs=10000):
    random.seed(seed)
    w_h = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(H)]
    b_h = [0.0] * H
    w_o = [random.uniform(-1, 1) for _ in range(H)]
    b_o = 0.0

    def forward(x):
        h = [sigmoid(w_h[j][0] * x[0] + w_h[j][1] * x[1] + b_h[j]) for j in range(H)]
        return h, sigmoid(sum(w_o[j] * h[j] for j in range(H)) + b_o)

    for _ in range(epochs):
        for x, target in data:
            h, y = forward(x)
            d_o = 2 * (y - target) * y * (1 - y)
            d_h = [d_o * w_o[j] * h[j] * (1 - h[j]) for j in range(H)]
            for j in range(H):
                w_o[j] -= rate * d_o * h[j]
                w_h[j][0] -= rate * d_h[j] * x[0]
                w_h[j][1] -= rate * d_h[j] * x[1]
                b_h[j] -= rate * d_h[j]
            b_o -= rate * d_o
    return [round(forward(x)[1], 2) for x, _ in data]

for H in (2, 3):
    stuck = [seed for seed in range(1, 31)
             if not all(round(y) == t for y, (_, t) in zip(train(H, seed), data))]
    print("H =", H, "stuck for seeds", stuck)
```

Output:

```text
H = 2 stuck for seeds [9, 11, 20, 26, 29]
H = 3 stuck for seeds []
```

With two hidden neurons — the smallest number that can compute XOR — $5$ of the $30$ starts end in a local minimum; for example seed $9$ gives outputs $0.01, 0.99, 0.48, 0.48$, getting two cases right and giving up on the other two. With three hidden neurons every start succeeds. A network with some spare capacity has more ways to reach a good solution, which is one reason practitioners use networks larger than the bare minimum (and then guard against overfitting by testing).
:::
:::
