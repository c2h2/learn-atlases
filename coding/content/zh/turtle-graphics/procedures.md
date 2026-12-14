海龟认识 `forward`、`back`、`left` 和 `right`，却不认识 `square`（正方形）。每次想画正方形，我们都得把整个循环再写一遍：

```python
for i in range(4):
    t.forward(80)
    t.left(90)
```

要是能教海龟一个新词，该多好啊！那样我们只要说 `square()`，海龟就知道该做什么，就像别人对你说“把鞋带系好”，你马上就知道怎么做，不需要别人一步一步地讲鞋带怎么绕。

在 Python 里，我们正好可以这样做。把步骤写一遍，给它们起个名字，从此就能把这个名字当作新命令来用。这样一组有名字的步骤，叫作**过程**。在这一章里，我们要编写自己的过程，给它们加上**参数**，让一个过程就能画出任意大小的正方形或任意形状的正多边形，再用它们拼出完整的图画。

## 教海龟一个新词 {#sec-def}

::: definition 过程 {#def-procedure}
**过程**是一组有名字的指令。我们用 `def` 把它**定义**一次，以后每当想执行这些指令时，就写出它的名字和括号来**调用**它。（在 Python 里，过程叫作**函数**。）
:::

下面是一个名叫 `square` 的过程：

```python
def square():
    for i in range(4):
        t.forward(100)
        t.left(90)
```

第一行说的是：“我要定义一条叫作 `square` 的新命令。”它需要有单词 `def`、名字、一对括号和一个冒号。属于这个过程的行叫作**过程体**，它们缩进在第一行下面，就像循环里的行一样。

::: example 两个正方形 {#ex-two-squares}
这个程序画出什么？

```python
import turtle

t = turtle.Turtle()

def square():
    for i in range(4):
        t.forward(100)
        t.left(90)

square()
t.left(45)
square()

turtle.done()
```

::: solution
Python 从上到下读程序。读到 `def square():` 时，它**什么也不画**：它只是学会了这个新词，并记住过程体，留着以后用。

然后 `square()` **调用**这个过程：Python 执行它的过程体，海龟画出一个边长为100的正方形，最后回到出发点，面朝右。`t.left(45)` 让它转45°。第二个 `square()` 再执行一遍过程体，画出第二个正方形，它倾斜了45°。

画出来的是共用一个角的两个正方形，其中一个转了半个直角。海龟停在共用的那个角上，朝向是45。
:::
:::

::: theorem 先定义，再调用 {#thm-define-call}
`def` 只是**教会** Python 这个过程；在它被**调用**之前，什么也不会发生。每次调用都会从上到下执行整个过程体，然后程序从调用的下一行继续执行。`def` 必须出现在第一次调用**之前**。
:::

::: warning 要有括号，顺序要对
调用需要括号：`square()`。如果你只写 `square`，Python 不会抱怨，但也不会执行这个过程，所以什么也画不出来。这是最难发现的错误之一，因为没有错误信息。

另一个常见的错误是在 `def` 的上面就调用过程：

```python
t = turtle.Turtle()
square(50)

def square(size):
    ...
```

Python 走到 `square(50)` 时还没有学过这个词，于是停下来，显示

```text
NameError: name 'square' is not defined
```

把所有的 `def` 都放在靠近开头的地方，也就是 `t = turtle.Turtle()` 的后面，再把调用放在它们的下面。
:::

## 参数：任意大小的正方形 {#sec-parameters}

我们的 `square()` 总是画出边长为100的正方形。想画小正方形和大正方形，就得为每种大小各写一个过程。更好的办法是，让调用它的人说出要多大。

::: definition 参数 {#def-parameter}
**参数**是写在 `def` 括号里的名字，例如 `def square(size):` 中的 `size`（大小）。调用过程时，例如 `square(40)`，在执行过程体期间，参数就取调用时给出的值（这里是40）。
:::

```python
def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)
```

在过程体里面，`size` 代表调用时写在括号里的那个数。`square(40)` 画出边长为40的正方形；`square(150)` 画出边长为150的正方形。调用时写的那个数，有时叫作**实参**。

::: example 正方形里的正方形 {#ex-nested-squares}
这个程序画出什么？

```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

square(20)
square(40)
square(60)
square(80)

turtle.done()
```

::: solution
每次调用都从同一个角开始画正方形，因为每画完一个正方形，海龟都会回到家，面朝右。第一个边长是20，接着是40，然后是60，最后是80。画出来的是**四个一个套一个的正方形**，它们共用左下角，就像一套画框叠放在墙角里。程序画了4 × 4 = 16条线。
:::
:::

用滑块看看不同大小的 `square(size)`。（图里不能定义过程，所以这里显示的是把数代进去以后的 `square` 过程体。）

::: widget turtle
program: repeat 4 [forward size; left 90]
sliders: size=80:10:180:10
heading: 0
grid: true
size: 400
speed: 8
drawn: true
caption: 这就是 square(size) 做的事。移动滑块：同样的四行代码，可以画出小正方形，也可以画出大正方形。注意，每个正方形都从同一个角开始，也在同一个角结束，海龟面朝右。
:::

调用过程时，到底发生了什么？我们可以用一只“假装的海龟”来观察，它不画图，而是把命令输出来。在下面的图里一步一步地执行，看看每次调用时 `size` 的值。

::: widget tracer
code: def square(size): |     for i in range(4): |         print("forward", size) |         print("left 90") | square(50) | square(20)
caption: 一步一步地执行程序。到了调用 square(50) 的地方，size 变成50，过程体开始执行，四次输出 forward 50 和 left 90。然后程序回来，调用 square(20)：现在 size 是20。调用栈面板显示正在执行的是哪一次调用。
:::

## 不止一个参数 {#sec-polygon}

一个过程可以有好几个参数，用逗号隔开。[[turtle-graphics/regular-polygons#thm-polygon-rule]]需要两个数：有几条边，每条边多长。

::: example 多边形过程 {#ex-polygon}
编写过程 `polygon(sides, length)`，它能画出任意正多边形。用它画一个边长为100的三角形、一个边长为50的六边形，以及一个边长为25的十二边形。

::: solution
```python
import turtle

t = turtle.Turtle()

def polygon(sides, length):
    for i in range(sides):
        t.forward(length)
        t.left(360 / sides)

polygon(3, 100)
polygon(6, 50)
polygon(12, 25)

turtle.done()
```

在调用 `polygon(6, 50)` 中，第一个数交给第一个参数，第二个数交给第二个参数：`sides` 是6，`length` 是50。顺序很重要：`polygon(50, 6)` 会画出一个有50条边的图形，每条边只有短短的6步。

三个图形都从同一个角开始，所以它们叠在一起：一个大三角形、一个六边形和一个圆圆的小十二边形，都立在同一条线上。程序画了3 + 6 + 12 = 21条线。
:::
:::

::: widget turtle
program: repeat sides [forward length; left 360/sides]
sliders: sides=6:3:10:1; length=50:20:100:10
heading: 0
grid: true
size: 640
speed: 10
drawn: true
caption: polygon(sides, length) 的过程体。移动滑块，画出 polygon(3, 100)，再画 polygon(6, 50)，再画 polygon(12, 25)。哪个滑块改变形状，哪个只改变大小？
:::

::: quiz
使用上面的 `polygon` 过程，哪个调用会画出边长为70的正方形？
- [ ] `polygon(70, 4)`
- [x] `polygon(4, 70)`
- [ ] `polygon(4)`
- [ ] `polygon(square, 70)`
::: solution
第一个数是边数，第二个数是边长，所以是 `polygon(4, 70)`。`polygon(70, 4)` 会画出一个有70条短边的图形；`polygon(4)` 会出错，因为这个过程需要两个数。
:::
:::

## 用过程搭出图画 {#sec-building}

一个过程可以调用另一个过程。这样，我们就能用小零件搭出大图画，每个零件都有自己的名字，就像房子是用砖砌成的，而砖是用黏土做成的。

::: example 花朵过程 {#ex-flower}
利用 `square(size)` 编写 `flower(petals, size)`，它画出一圈正方形；再画两朵大小不同的花。

::: solution
```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

def flower(petals, size):
    for i in range(petals):
        square(size)
        t.left(360 / petals)

flower(12, 80)
flower(6, 40)

turtle.done()
```

`flower`（花）就是[[turtle-graphics/repeat-inside-repeat#ex-ring]]里的那一圈正方形，只是现在内层循环藏在了 `square` 里面。读一读 `flower`，我们马上就能看出它做什么：“画一个正方形，再转弯，做 `petals` 次”（petals 就是花瓣的意思）。`flower(12, 80)` 画出12个边长为80的正方形；然后 `flower(6, 40)` 在中间画出6个小一些的正方形，叠在上面。海龟一共画了12 × 4 + 6 × 4 = 72条线。
:::
:::

::: algorithm 用过程搭出一幅画 {#alg-build}
1. 把图画分成几个部分（墙、屋顶、窗户……），给每个部分起一个名字。
2. 为每个部分编写一个过程，用一个参数表示大小。让每个过程都**结束在开始的地方，面朝原来的方向**，这样各个部分就很容易拼在一起。
3. 为整幅画编写一个过程，按顺序调用各个部分，并在它们之间移动海龟。
4. 先单独测试每个过程，再把它用到更大的过程里。
:::

::: example 一条街的房子 {#ex-house}
用一个正方形和一个三角形编写 `house(size)`，再并排画出一座大房子和一座小房子。

::: solution
```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

def house(size):
    square(size)
    t.left(90)
    t.forward(size)
    t.right(90)
    triangle(size)
    t.right(90)
    t.forward(size)
    t.left(90)

house(100)
t.forward(150)
house(50)

turtle.done()
```

`house`（房子）先画出墙，沿着左墙向上走到左上角，再画一个立在墙顶上的三角形当作屋顶，最后往下走回开始的地方，面朝右。因为 `house` 结束在开始的地方，所以主程序很简单：一座大房子，沿着地面走150步，再一座小房子。两座房子之间的地面，就是这段路中不属于墙的那一部分：一条50步长的线。
:::
:::

::: history
过程从一开始就是 Logo 的一部分。在 Logo 里，教海龟一个新词的办法是先写 `TO SQUARE`，再写指令，最后写 `END`；从那以后，`SQUARE` 用起来就和自带的命令一模一样。西摩·帕珀特（Seymour Papert）和他的同事们认为，这是他们能带给孩子的最有力量的思想之一：你可以自己扩充计算机的语言，并把一个大问题分成有名字的小部分来解决。Python 的 `def` 就是同样的思想。
:::

## 自己试一试

**工具箱。**新建一个名叫 `shapes.py` 的文件，里面放上过程 `square(size)`、`triangle(size)` 和 `polygon(sides, length)`。逐个测试它们。然后加上 `flower(petals, size)`，画出三朵大小不同、叠在一起的花。

**你自己的街道。**加上一个 `door(size)`（门）过程，让 `house` 可以调用它，在墙的底边中间画一个小长方形。画一条街，上面有三座大小不同的房子。要让门的大小合适，你需要修改哪些尺寸？

## 接下来学什么

在[[turtle-graphics/pen-and-colour]]里，我们会抬起画笔，移动而不画线，还会加上颜色，这样图画的各个部分就不必再用线连在一起了。在[[turtle-graphics/patterns-from-rules]]里，我们用小小的过程搭出大大的图案。函数是编程中最重要的工具之一，在[[python-1]]和以后的课程里，你会遇到还能送回一个答案的函数。

::: summary
- **过程**（在 Python 里叫作**函数**）是一组有名字的指令。`def name():` 定义它；`name()` 调用它。
- 定义时什么也不画。每次调用都执行整个过程体，然后从调用后面继续执行。先定义，再调用。
- **参数**，例如 `def square(size):` 中的 `size`，取调用时给出的值，所以 `square(40)` 和 `square(150)` 画出不同的大小。
- 有好几个参数时，调用中的值按顺序交给各个参数：在 `polygon(6, 50)` 中，边数是6，边长是50。
- 过程可以调用别的过程。用一个个零件搭出图画，每个零件都结束在开始的地方。
- 调用时忘了括号（把 `square()` 写成 `square`），什么也不会执行，也不会报错。
:::

## 习题

::: exercise 定义还是调用？ {level=1}
在这个程序里，哪些行**定义**过程，哪些行**调用**过程？

```python
def line(length):
    t.forward(length)

line(50)
t.left(90)
line(80)
```

::: solution
`def line(length):`（连同它的过程体 `t.forward(length)`）**定义**了这个过程。`line(50)` 和 `line(80)` **调用**它。（`t.left(90)` 调用的是海龟自带的命令。）
:::
:::

::: exercise 一个大正方形 {level=1}
使用本章的 `square(size)`，`square(150)` 会画出什么？海龟最后停在哪里？

::: solution
一个边长为**150**的正方形，位于出发点的右上方。海龟最后回到出发点，面朝右，因为四次90°的转弯加起来是360°。
:::
:::

::: exercise 排好顺序 {level=1}
这个程序停了下来，显示 `NameError: name 'square' is not defined`。把它改正确。

```python
import turtle

t = turtle.Turtle()
square(50)

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

turtle.done()
```

::: solution
调用 `square(50)` 出现在 `def` 之前，所以 Python 还不认识这个词。把调用移到定义的下面：

```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

square(50)

turtle.done()
```
:::
:::

::: exercise 三角形过程 {level=2}
编写过程 `triangle(size)`，画一个等边三角形；再用它从同一个角开始，画出边长为60、120和180的三角形。

::: solution
```python
import turtle

t = turtle.Turtle()

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

triangle(60)
triangle(120)
triangle(180)

turtle.done()
```

每个三角形都结束在开始的地方，面朝右，所以三个三角形都立在同一条线上，共用左边的那个角。
:::
:::

::: exercise 数一数有几条线 {level=2 check="10"}
使用[[#ex-polygon]]中的 `polygon(sides, length)`，下面的程序画了多少条线？（填写这个数。）

```python
polygon(6, 30)
polygon(4, 50)
```

::: solution
`polygon(6, 30)` 把循环执行6次，`polygon(4, 50)` 执行4次：6 + 4 = **10** 条线。
:::
:::

::: exercise 它走了多远？ {level=2 check="720"}
在这个程序里，海龟一共走了多少步？（填写这个数。）

```python
square(30)
square(60)
square(90)
```

::: solution
每个正方形有4条边：4 × 30 + 4 × 60 + 4 × 90 = 120 + 240 + 360 = **720** 步。
:::
:::

::: exercise 全都一样大 {level=3}
不管阿里怎样调用他的过程，画出来的正方形都一样大。找出错误，并把它改正确。

```python
def square(size):
    for i in range(4):
        t.forward(100)
        t.left(90)

square(30)
square(60)
square(90)
```

::: solution
过程体里用的是数 `100`，而不是参数 `size`。调用确实把 `size` 设成了30、60和90，但过程体里没有任何地方用到它，所以每次调用都画一个边长为100的正方形，叠在上一个的上面。改正的办法是写成 `t.forward(size)`。只有过程体里用到了参数，参数才会起作用。
:::
:::

::: exercise 旋转的多边形 {level=3}
编写过程 `spin(sides, length, copies)`，利用 `polygon(sides, length)`，把 `copies` 个正多边形画成一圈。然后用它画一圈8个边长为50的五边形。这次调用画了多少条线？

::: solution
```python
import turtle

t = turtle.Turtle()

def polygon(sides, length):
    for i in range(sides):
        t.forward(length)
        t.left(360 / sides)

def spin(sides, length, copies):
    for i in range(copies):
        polygon(sides, length)
        t.left(360 / copies)

spin(5, 50, 8)

turtle.done()
```

`spin`（旋转）用到了[[turtle-graphics/repeat-inside-repeat#thm-ring]]：每画完一个多边形，就转360 ÷ copies 度，这里是360 ÷ 8 = 45°。这次调用画了8 × 5 = **40** 条线。现在，一个过程就能画出上一章的每一个圆环：`spin(4, 80, 12)` 就是那朵用正方形组成的花。
:::
:::
