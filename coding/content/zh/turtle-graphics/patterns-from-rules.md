仔细看看蜗牛的壳。它是一条螺旋线，每绕一圈都比前一圈大一点点。向日葵的种子排成一行行弯弯的弧线，从中间向外伸展。雪花的每一条臂上，都长着和其他臂一样的小枝。这些东西都不是有人用手一条线一条线画出来的。它们都是一遍又一遍地遵循一条**简单的规则**长出来的：加一点点，转一点点，再做一遍同样的事。

海龟程序也可以这样。在[[turtle-graphics/stars-and-spirals]]里，一条螺旋线从一条规则里长了出来：“让下一条线长8步”。在这最后一章里，我们用这样的规则，在每次循环时改变各种各样的东西：整个图形的大小、边数、颜色、位置。我们还会把过程组合成更大的图案，比如用枝条组成的雪花，和用雪花组成的天空。小小的规则，大大的图画。

## 改变一个数的规则 {#sec-rules}

::: definition 规则 {#def-rule}
图案中的**规则**说明一样东西怎样**开始**，以及每次循环怎样**变化**：例如，“从大小10开始，每次加5”。在程序里，开始是循环前面的一行（`size = 10`），变化是循环里面的一行（`size = size + 5`）。
:::

一条规则依次产生的数，叫作一个**数列**：10，15，20，25……在下面的流程图里，你可以看着一条规则产生它的数列，根本用不着海龟。

::: widget flowchart
nodes: s,start,开始; a,process,size = 10; d,decision,size <= 50？; o,io,输出 size; p,process,size = size + 10; e,stop,结束
edges: s>a>d; d>o,是; o>p; p>d; d>e,否
run: true
caption: 规则“从10开始，每次加10”，当 size 大于50时停止。一步一步地执行，观察变量 size 和输出。它输出了什么数列？（10，20，30，40，50。）流程图停止时，size 的值是多少？
:::

::: theorem 规则会走到哪里 {#thm-rule}
如果一个数从 **s** 开始，每次循环增加 **d**，那么第 **k** 次循环时它是

**s + (k − 1) × d。**

例如，s = 10，d = 5 时，第3次循环时它是10 + 2 × 5 = 20。
:::

要“减1”，是因为第1次循环时还什么都没有加。我们在方形螺旋线里遇到过同样的情况：第1条线是8，第2条线是16，第20条线是8 + 19 × 8 = 160。

::: example 正方形隧道 {#ex-tunnel}
这个程序画出什么？最后一个正方形有多大？

```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

size = 10
for i in range(24):
    square(size)
    t.left(15)
    size = size + 5

turtle.done()
```

::: solution
每次循环，海龟画一个正方形，转15°，然后规则让下一个正方形大5步。所有正方形共用一个角，也就是出发点，就像[[turtle-graphics/repeat-inside-repeat#ex-ring]]里的那一圈正方形，但现在每一个都比上一个大一点点，也多转了一点点。这些正方形一边绕圈一边变大，像一条扭转的隧道，又像一个贝壳。

转过的度数加起来是24 × 15 = 360°，所以画完最后一个正方形以后，海龟又和开始时一样面朝右。正方形的边长是10，15，20……第24个是10 + 23 × 5 = **125**步。
:::
:::

下面的图执行的是同一个循环。`set size 10` 是规则的开始，`add size 5` 是变化（在 Python 里是 `size = size + 5`）；正方形之间的转角是滑块上的 `a`。

::: widget turtle
program: set size 10; repeat 24 [repeat 4 [forward size; left 90]; left a; add size 5]
sliders: a=15:0:30:1
heading: 0
grid: false
size: 400
speed: 40
drawn: true
caption: 正方形隧道，每次增大5，正方形之间转 a 度。a = 15 时，转过的度数加起来是360°。试试 a = 0（正方形里套正方形）、5、10和30。哪一个最像贝壳？
:::

## 不只是改变大小 {#sec-more}

规则可以改变程序里的任何一个数：边长、转角、边数。我们还可以依次使用一个列表里的颜色，就像[[turtle-graphics/pen-and-colour#ex-rainbow]]里的彩虹六边形那样。

::: example 边越来越多的多边形 {#ex-growing-sides}
这个程序画出什么？

```python
import turtle

t = turtle.Turtle()
t.pensize(4)

def polygon(sides, length):
    for i in range(sides):
        t.forward(length)
        t.left(360 / sides)

sides = 3
for colour in ["red", "orange", "green", "blue", "purple"]:
    t.color(colour)
    polygon(sides, 60)
    sides = sides + 1

turtle.done()
```

::: solution
循环对5种颜色各执行一次。每次画一个边长为60的多边形，然后规则让边数加一。所以它画出一个红色的**三角形**、一个橙色的**正方形**、一个绿色的**五边形**、一个蓝色的**六边形**和一个紫色的**七边形**（7条边）。它们都从出发点开始，立在同一条长60的底边上，每个新图形都比上一个更大、更圆，所以看起来像一套互相嵌套的图形。

这里有两样东西一起变化：颜色来自列表，边数来自规则 `sides = sides + 1`。
:::
:::

::: widget turtle
program: width 4; set sides 3; color red; repeat sides [forward 60; left 360/sides]; add sides 1; color orange; repeat sides [forward 60; left 360/sides]; add sides 1; color green; repeat sides [forward 60; left 360/sides]; add sides 1; color blue; repeat sides [forward 60; left 360/sides]; add sides 1; color purple; repeat sides [forward 60; left 360/sides]; add sides 1
heading: 0
grid: false
size: 300
speed: 6
caption: 边越来越多的多边形。五次循环都展开写了出来，列表里的每种颜色对应一次；但边数和程序里一样来自规则：前面是 set sides 3，每个多边形后面是 add sides 1。一步一步地执行，注意每个多边形都从同一个角开始、在同一个角结束，所以它们共用底边。如果列表里有第六种颜色，下一个会是什么多边形？
:::

::: algorithm 用规则设计图案 {#alg-design}
1. 选一个**图形**，把它写成一个结束在开始的地方的过程。
2. 选出每次要**变化**的东西：大小、转角、边数、颜色或位置。
3. 选定**规则**：开始的值（循环前面）和变化（循环里面）。
4. 选定循环**多少次**。用规则算出最大的值，这样你就知道图案能不能放进屏幕。
5. 预测图画，运行程序，然后一次只调整一个数。
:::

::: warning 长得太快的图案
如果规则每次加得很多，或者循环的次数很多，图形很快就会大得超出窗口，图画就跑到边缘外面去了。运行之前，用规律 s + (k − 1) × d 检查最大的尺寸。大图案画起来也可能很花时间：`t.speed(0)` 让海龟画得尽可能快，`t.hideturtle()` 把箭头藏起来，免得它挡住图画。
:::

::: quiz
一条规则从10开始，每次循环加5。第6次循环时，值是多少？
- [ ] 30
- [x] 35
- [ ] 40
- [ ] 60
::: solution
10 + (6 − 1) × 5 = 10 + 25 = **35**。数一数：10，15，20，25，30，35。
:::
:::

## 用过程设计图案 {#sec-designs}

用规则可以让图案长出来。另一种办法，是用零件把它搭出来：每个零件都是一个过程，里面用到更小的过程。在[[turtle-graphics/procedures]]里，我们已经开始这样做了。

::: example 雪花 {#ex-snowflake}
一片雪花有6条臂，每条臂的末端有一个小小的 V 形。编写 `branch(length)` 画一条臂，编写 `snowflake(length)` 画整片雪花。

::: solution
```python
import turtle

t = turtle.Turtle()

def branch(length):
    t.forward(length)
    t.left(45)
    t.forward(length / 3)
    t.back(length / 3)
    t.right(90)
    t.forward(length / 3)
    t.back(length / 3)
    t.left(45)
    t.back(length)

def snowflake(length):
    for i in range(6):
        branch(length)
        t.left(60)

snowflake(80)

turtle.done()
```

`branch`（枝条）沿着臂走出去，然后画 V 形：它左转45°，画一条短短的小枝，长度是臂的三分之一，再退回来；右转90°，画另一条小枝，再退回来；然后左转45°，重新面朝臂的方向。最后它一路**退回**到中间。所以，`branch` 结束在开始的地方，面朝原来的方向。正因为这样，`snowflake`（雪花）只要把它调用6次，每次之间转360 ÷ 6 = 60°就行了。
:::
:::

::: widget turtle
program: repeat 6 [forward s; left 45; forward s/3; back s/3; right 90; forward s/3; back s/3; left 45; back s; left 60]
sliders: s=80:20:150:10
heading: 0
grid: false
size: 400
speed: 12
caption: 这就是 snowflake(s)：branch(s) 的过程体，后面转60度，一共六次。一步一步地画完一条臂，看海龟回到中间。然后移动滑块：雪花的每个部分都一起变大，因为每个长度都是由 s 算出来的。
:::

::: example 满天雪花 {#ex-sky}
使用 `snowflake` 和[[turtle-graphics/pen-and-colour#ex-jump]]中的 `jump_to`，画出一排四片雪花，每一片都比前一片大。

::: solution
过程都保持原样。主程序同时使用两条规则：一条管位置，一条管大小。

```python
x = -180
size = 20
for i in range(4):
    jump_to(x, 0)
    snowflake(size)
    x = x + 120
    size = size + 10
```

（把这几行放在 `jump_to`、`branch` 和 `snowflake` 的 `def` 后面。）这些雪花的臂长是20、30、40和50，它们的中心在 x = −180、−60、60和180处。x 的规则让每一片都在前一片右边120步处；大小的规则让每一片都更大。三个短短的过程，加上一个带有两条规则的循环，就画出了一整幅由144条线组成的图画。
:::
:::

::: widget turtle
program: set x -180; set size 20; repeat 4 [penup; goto x 0; pendown; repeat 6 [forward size; left 45; forward size/3; back size/3; right 90; forward size/3; back size/3; left 45; back size; left 60]; add x 120; add size 10]
heading: 0
grid: false
size: 520
speed: 40
drawn: true
caption: 满天雪花，jump_to 和 snowflake 在循环里面展开写了出来。两条规则在循环的末尾：add x 120 和 add size 10。一步一步地执行，看图下方方框里的 x 和 size 在每片雪花之后怎样变化。
:::

::: history
1968年，生物学家阿里斯蒂德·林登迈尔（Aristid Lindenmayer）发明了一种描述植物怎样生长的方法：用简单的规则改写一串字母。这种方法现在叫作 **L 系统**（L-system）。后来，人们把这些字母变成了海龟命令：F 表示前进，+ 和 − 表示左转和右转，括号表示“记住你在哪里，待会儿再回到这里”。几条规则一遍又一遍地使用，就能画出蕨类、树木和灌木，看起来逼真得惊人。普热梅斯瓦夫·普鲁辛凯维奇（Przemysław Prusinkiewicz）和阿里斯蒂德·林登迈尔的著作《植物的算法之美》（*The Algorithmic Beauty of Plants*，1990年）里，到处都是这样画出来的植物。
:::

## 自己试一试

**你的画廊。**用[[#alg-design]]中的步骤，设计三个你自己的图案：一个改变大小，一个改变转角，一个改变颜色。给每个图案起个名字。把它们打印出来，或者拿给别人看，请他们猜一猜规则是什么。

**森林。**编写 `tree(size)`（树）：先画树干（一条向上的线），再在顶上画一个三角形的树冠，最后回到树干的底部。然后用一个循环，加上管位置和管大小的规则，画出一排从小到大的树。再加上颜色。

## 接下来学什么

海龟课程到这里就结束了，但其中的思想还会继续。循环、变量、带参数的过程，以及每次改变一个数的规则，是一切编程的骨架。在[[python-1]]里，你会不用海龟而使用它们，来处理数、文字和列表；在[[animations-and-games]]里，你会用它们让屏幕上的东西每秒移动很多次。如果你想学更多的海龟数学，《海龟几何》（*Turtle Geometry*，见本课程的参考资料）会带你走得远得多。

::: summary
- 一条**规则**有开始（循环前面）和变化（循环里面）。它产生的数组成一个**数列**。
- 从 s 开始、每次增加 d 的数，在第 k 次循环时是 **s + (k − 1) × d**。用它来检查图案放不放得下。
- 什么都可以变化：大小、转角、边数、颜色（来自列表）、位置。几条规则可以同时起作用。
- 用**结束在开始的地方**的过程来搭图案：枝条组成雪花，雪花组成天空。
- 画大图案时，`t.speed(0)` 和 `t.hideturtle()` 很有帮助。
:::

## 习题

::: exercise 下一个是多少 {level=1 check="50"}
一条规则从20开始，每次循环加10。第4次循环时，值是多少？（填写这个数。）

::: solution
20，30，40，**50**。用规律算：20 + (4 − 1) × 10 = 50。
:::
:::

::: exercise 找出规则 {level=1}
在这个程序里，哪一行设定规则的开始，哪一行是变化？

```python
turn = 50
for i in range(30):
    t.forward(100)
    t.left(turn)
    turn = turn + 2
```

::: solution
`turn = 50`（循环前面）设定开始。`turn = turn + 2`（循环里面）是变化。每条线都长100，但每次转的度数都比上一次大2°。
:::
:::

::: exercise 隧道里有几条线 {level=1 check="96"}
[[#ex-tunnel]]中的隧道程序画了多少条线？（填写这个数。）

::: solution
24个正方形，每个有4条边：24 × 4 = **96** 条线。
:::
:::

::: exercise 越来越大的三角形 {level=2}
编写一个程序，从同一个角开始画10个等边三角形，第一个边长为20，每个都比前一个大15，每画完一个三角形就转36°。最后一个三角形的边长是多少？

::: solution
```python
import turtle

t = turtle.Turtle()

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

size = 20
for i in range(10):
    triangle(size)
    t.left(36)
    size = size + 15

turtle.done()
```

转过的度数加起来是10 × 36 = 360°。最后一个三角形的边长是20 + 9 × 15 = **155**。
:::
:::

::: exercise 数一数前进了几次 {level=2 check="18"}
调用[[#ex-snowflake]]中的 `snowflake(80)` 时，`t.forward` 执行了几次？（填写这个数。）

::: solution
每次执行 `branch`，都会调用 `t.forward` 3次：画臂一次，画两条小枝各一次。`snowflake` 调用 `branch` 6次：6 × 3 = **18**。（`t.back` 也执行了18次，但它走在已经画好的线上。）
:::
:::

::: exercise 最大的正方形 {level=2 check="105"}
一个程序画20个正方形。第一个边长为10，每个都比前一个大5。第20个正方形有多大？（填写这个数。）

::: solution
10 + (20 − 1) × 5 = 10 + 95 = **105**步。
:::
:::

::: exercise 越来越小的规则 {level=3 check="10"}
一条规则从 `size = 200` 开始，每次循环先画一个这么大的正方形，再执行 `size = size - 20`。在大小变成0之前，可以画多少个正方形？（填写这个数。）

::: solution
正方形的边长是200，180，160，140，120，100，80，60，40，20：一共 **10** 个正方形。画完第10个以后，`size` 变成0，而边长为0的正方形什么也画不出来。用 Python 检验：

```python
size = 200
count = 0
for i in range(10):
    count = count + 1
    size = size - 20
print(count, size)
```

输出：

```text
10 0
```

所以 `for i in range(10):` 是正确的循环：如果循环11次或更多，大小就会变成0，然后变成负数（边长为−20的正方形会倒着画，画在出发点的左下方）。
:::
:::

::: exercise 一列雪花 {level=3}
修改[[#ex-sky]]中的满天雪花程序，让它画出排成一**列**的3片雪花，一片在另一片上面，臂长是30、40和50，最下面一片的中心在 (0, −150)。要保证它们不重叠。

::: hint
因为有小枝，臂长为50的雪花，从中心向上和向下大约各伸出60。各个中心之间必须相隔多远？
:::
::: solution
现在规则改变的是 y，而不是 x。斜着的臂和它们的小枝，从各自的中心向上和向下大约伸出36、48和60步（因为有小枝，所以比臂长多一点）。所以，最大的两片相邻雪花，中心之间的距离必须大于48 + 60 = 108。让中心相隔130就很安全：

```python
y = -150
size = 30
for i in range(3):
    jump_to(0, y)
    snowflake(size)
    y = y + 130
    size = size + 10
```

各个中心在 y = −150、−20和110处。
:::
:::
