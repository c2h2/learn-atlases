看看孩子们画自己的家：这儿是一座房子，天空的角上有一个太阳，旁边有一棵树，底下是一片绿草。各个部分是**分开**的，而且**颜色不同**。可是到目前为止，我们的海龟画出来的全都是一条黑线，从头连到尾，好像画笔永远离不开纸一样。

在这一章里，我们要来控制画笔。我们把它抬起来，移动而不画线，再把它放下。我们用**坐标**让海龟直接去屏幕上的任何地方。我们还要选择线有多粗、是什么颜色，以及怎样给图形填上颜色。最后，我们把这些全都用上，画出一幅风景。

## 抬笔，落笔 {#sec-pen}

::: definition 抬笔和落笔 {#def-pen}
`t.penup()` 把海龟的画笔从纸上抬起来：从这以后，海龟可以移动而不画线。`t.pendown()` 把画笔放回纸上，移动时又会画线。新海龟一开始是落着笔的。
:::

抬起画笔不会让海龟移动或转弯，它只影响接下来的移动会不会画线。

::: example 两个分开的正方形 {#ex-apart}
画两个边长为60的正方形，让它们并排，中间隔开40，并且没有线把它们连起来。

::: solution
```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

square(60)
t.penup()
t.forward(100)
t.pendown()
square(60)

turtle.done()
```

画完第一个正方形，海龟在它的左下角，面朝右。抬着笔，海龟走了100步：其中60步沿着第一个正方形的底边，40步穿过空隙。这时什么也没画。然后落笔，第二个正方形从第一个的起点右边100步处开始画。

如果没有 `t.penup()`，这段路就会沿着底部画出一条线，把两个正方形连起来。
:::
:::

::: widget turtle
program: repeat 4 [forward 60; left 90]; penup; forward 100; pendown; repeat 4 [forward 60; left 90]
heading: 0
grid: true
size: 400
speed: 4
caption: 例题里的两个正方形。一步一步地执行，看图下方的方框：穿过空隙时，方框里显示画笔是抬起的，海龟的颜色也变浅了。要让一条线把两个正方形连起来，你会去掉哪条命令？
:::

::: example 虚线 {#ex-dashed}
这个程序画出什么？海龟最后停在哪里？

```python
import turtle

t = turtle.Turtle()
for i in range(6):
    t.forward(20)
    t.penup()
    t.forward(10)
    t.pendown()

turtle.done()
```

::: solution
每次循环，海龟画20步，抬笔，走10步而不画线，再落笔。循环六次，就画出一条**虚线**：一共6段，每段长20，中间的空隙是10。

每次循环海龟移动20 + 10 = 30步，所以它停在出发点右边6 × 30 = **180**步的地方。最后一段线在170处结束；最后的10步是空隙，后面什么也没有。
:::
:::

## 坐标和 goto {#sec-goto}

抬着笔走过去是可以的，但要算出走多远、往哪边转，可能有点麻烦。要是能直接说“去*那个*地方”，就容易多了。要做到这一点，我们需要一种办法，给屏幕上的每个地方都起个名字。

::: definition 坐标 {#def-coordinates}
海龟屏幕上的每个点都有两个**坐标**，写作 **(x, y)**。**x** 表示这个点在中心右边多远（负数表示在左边）。**y** 表示它在中心上边多远（负数表示在下边）。屏幕的中心是 **(0, 0)**。
:::

所以，(100, 50) 在中心右边100步、上边50步。(−100, 50) 在左边100步、上边50步。(0, −80) 在正下方80步。这就像在地图或方格上找一个格子，我们在[[floor-robots/grids-and-squares]]里做过，只不过这里的数可以是负数。在本课程的海龟图里，x 和 y 显示在图下方的方框里。

::: theorem goto 做什么 {#thm-goto}
`t.goto(x, y)` 让海龟沿直线移动到点 (x, y)。如果落着笔，它会**画出**这条线。它**不会**改变海龟的朝向。`t.home()` 相当于先执行 `t.goto(0, 0)`，再转到面朝右。
:::

要跳到一个地方而不画线，我们先抬笔。这件事经常要做，所以值得为它编写一个过程。

::: example 一排三个正方形 {#ex-jump}
编写过程 `jump_to(x, y)`，让海龟移动到 (x, y) 而不画线。用它画三个边长为50的正方形，左下角分别在 (−150, 0)、(−25, 0) 和 (100, 0)。

::: solution
```python
import turtle

t = turtle.Turtle()

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

jump_to(-150, 0)
square(50)
jump_to(-25, 0)
square(50)
jump_to(100, 0)
square(50)

turtle.done()
```

每个正方形都从左下角开始画。因为 `goto` 不会让海龟转弯，所以它每次都面朝右，三个正方形都是端端正正的。它们之间的空隙是125 − 50 = 75步。
:::
:::

::: widget turtle
program: penup; goto -150 0; pendown; repeat 4 [forward 50; left 90]; penup; goto -25 0; pendown; repeat 4 [forward 50; left 90]; penup; goto 100 0; pendown; repeat 4 [forward 50; left 90]
heading: 0
grid: true
size: 400
speed: 4
caption: 三个正方形。每个 jump_to(x, y) 都展开写成 penup、goto、pendown，每个 square(50) 都展开写成它的循环。一步一步地执行，看图下方方框里的 x 和 y：每次 goto 都让海龟直接到达一个角，而朝向始终是0°。要想看到跳跃时画出的线，你会去掉哪些命令？
:::

::: warning 落着笔时，goto 会画线
落着笔执行 `t.goto(x, y)`，会一路画出一条直线，常常是一条长长的斜线，横穿你的图画。如果出现了一条你没料到的线，就找一找哪个 `goto` 前面没有 `penup`。在 `penup` 之后，也要记得 `pendown`：如果忘了，海龟会高高兴兴地跑来跑去，却什么也不画。落着笔时，`t.home()` 回到中心也会画出一条线。
:::

::: quiz
一只新海龟执行 `t.goto(100, -50)`。现在它在哪里？面朝哪边？
- [ ] 上边100步、左边50步，面朝上
- [x] 右边100步、下边50步，面朝右
- [ ] 右边100步、下边50步，面朝它来的方向
- [ ] 仍然在中心，因为 goto 只会让它转弯
::: solution
x = 100 表示右边100步；y = −50 表示**下边**50步。`goto` 不改变朝向，所以海龟虽然朝右下方移动了，却仍然面朝右。（因为落着笔，它还从中心画出了一条斜线。）
:::
:::

## 粗细和颜色 {#sec-colour}

`t.pensize(5)` 让画笔变成5步粗（新海龟的画笔是1步粗）。`t.color("red")` 让画笔变成红色。注意拼写：在 Python 代码里永远写美式拼写 `color`，不写英式拼写 colour。颜色的名字是英文单词，要放在引号里。

Python 认识几百种颜色的名字。有一些很好记：`"red"`（红）、`"orange"`（橙）、`"yellow"`（黄）、`"green"`（绿）、`"blue"`（蓝）、`"purple"`（紫）、`"pink"`（粉红）、`"brown"`（棕）、`"grey"`（灰）、`"black"`（黑）和 `"white"`（白）。

::: example 彩虹六边形 {#ex-rainbow}
画一个六边形，边要粗一些，每条边用彩虹里的一种不同的颜色。

::: solution
我们可以让循环依次取出一个颜色列表里的名字。**列表**写在方括号里，各项之间用逗号隔开：

```python
import turtle

t = turtle.Turtle()
t.pensize(6)
for colour in ["red", "orange", "yellow", "green", "blue", "purple"]:
    t.color(colour)
    t.forward(80)
    t.left(60)

turtle.done()
```

这个循环对列表里的每一项执行一次。第一次，`colour` 是 `"red"`；第二次，它是 `"orange"`；就这样继续下去，一共六次。所以六边形的每条边都用下一种颜色来画。转角是60°，和画任何正六边形一样，因为列表里有6种颜色。
:::
:::

::: widget turtle
program: width 6; color red; forward 80; left 60; color orange; forward 80; left 60; color yellow; forward 80; left 60; color green; forward 80; left 60; color blue; forward 80; left 60; color purple; forward 80; left 60
heading: 0
grid: false
size: 300
speed: 3
caption: 彩虹六边形，把循环一条边一条边地展开写了出来。每条“color”命令都会改变画笔，影响它后面的所有线，直到下一条“color”为止。如果只留下第一条 color 命令，把其他的都去掉，会怎么样？
:::

::: warning 颜色的名字必须拼写正确
`t.color("bleu")` 会让程序停下来，错误信息的最后一行是

```text
turtle.TurtleGraphicsError: bad color string: bleu
```

而不加引号的 `t.color(blue)` 会得到 `NameError: name 'blue' is not defined`，因为没有引号，Python 就以为 `blue` 是一个变量的名字。颜色的名字要放在引号里，并按美式英语拼写：`"gray"` 和 `"grey"` 都可以用，但命令本身只能写 `color`，绝不能写 `colour`。
:::

## 给图形填颜色 {#sec-fill}

要给图形涂上颜色，我们得告诉海龟图形从什么时候开始，到什么时候结束。

::: algorithm 给图形填上颜色 {#alg-fill}
1. 选颜色：`t.color("black", "yellow")` 把画笔（线条）的颜色设为黑色，把填充的颜色设为黄色。
2. 在画图形之前，调用 `t.begin_fill()`。
3. 画出图形（用循环、过程或 `t.circle`）。
4. 调用 `t.end_fill()`。海龟刚刚绕了一圈的图形，就会填上填充的颜色。
:::

::: example 红绿灯 {#ex-traffic-light}
画一个红绿灯：一个宽80、高220的灰色盒子，里面有红、黄、绿三盏灯，每盏灯都是半径为25的实心圆。

::: solution
```python
import turtle

t = turtle.Turtle()

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

def light(y, colour):
    jump_to(0, y)
    t.color("black", colour)
    t.begin_fill()
    t.circle(25)
    t.end_fill()

# 盒子
jump_to(-40, -110)
t.color("black", "grey")
t.begin_fill()
for i in range(2):
    t.forward(80)
    t.left(90)
    t.forward(220)
    t.left(90)
t.end_fill()

light(-85, "green")
light(-25, "yellow")
light(35, "red")

turtle.done()
```

盒子是从 (−40, −110) 到 (40, 110) 的长方形，填成灰色。它必须**最先**画，因为每次填充都会盖住那里原来的东西：如果最后才画盒子，它就会把灯遮住。

`t.circle(25)` 画一个圆，圆心在海龟**左边**25步处。我们的海龟面朝右，所以圆心在它上方25步处。因此，`light(-85, "green")` 让绿灯的底部在 y = −85 处，圆心在 y = −60 处。黄灯的圆心在 y = 0 处，红灯的圆心在 y = 60 处，所以灯与灯之间有10步的空隙。
:::
:::

::: widget turtle
program: penup; goto -40 -110; pendown; color black grey; begin_fill; repeat 2 [forward 80; left 90; forward 220; left 90]; end_fill; penup; goto 0 -85; pendown; color black green; begin_fill; circle 25; end_fill; penup; goto 0 -25; pendown; color black yellow; begin_fill; circle 25; end_fill; penup; goto 0 35; pendown; color black red; begin_fill; circle 25; end_fill
heading: 0
grid: true
size: 300
speed: 12
drawn: true
caption: 红绿灯程序，每次调用 jump_to 和 light 都展开写了出来。先按重置，再一步一步地执行：只有到了 end_fill，海龟绕着图形走完一整圈以后，颜色才会出现。每个圆都从灯的底部开始，按逆时针方向绕一圈，因为圆心在海龟的左边。
:::

::: example 房子和太阳 {#ex-scene}
把学过的全都用上：画一幅风景，有黄色的太阳、带红色屋顶的粉红色房子，还有一条绿色的草地线。线条要粗一些。

::: solution
```python
import turtle

t = turtle.Turtle()
t.pensize(3)

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

# 太阳
jump_to(-150, 100)
t.color("orange", "yellow")
t.begin_fill()
t.circle(40)
t.end_fill()

# 墙
jump_to(0, -100)
t.color("brown", "pink")
t.begin_fill()
square(120)
t.end_fill()

# 屋顶
jump_to(0, 20)
t.color("brown", "red")
t.begin_fill()
triangle(120)
t.end_fill()

# 草地
jump_to(-200, -100)
t.color("green")
t.forward(400)

turtle.done()
```

每个部分的做法都一样：跳到起点，选颜色，开始填充，画图形，结束填充。墙是从 (0, −100) 开始画的正方形，所以它的顶边在 y = 20 处；屋顶是立在这条边上的三角形。草地没有填充，只是沿着墙的底部画的一条长长的绿线。用 `#` 写的注释标出了各个部分，这样你就很容易找到想修改的地方。
:::
:::

::: widget turtle
program: width 3; penup; goto -150 100; pendown; color orange yellow; begin_fill; circle 40; end_fill; penup; goto 0 -100; pendown; color brown pink; begin_fill; repeat 4 [forward 120; left 90]; end_fill; penup; goto 0 20; pendown; color brown red; begin_fill; repeat 3 [forward 120; left 120]; end_fill; penup; goto -200 -100; pendown; color green; forward 400
heading: 0
grid: false
size: 440
speed: 12
drawn: true
caption: 整幅风景，过程的调用都展开写了出来。一步一步地执行，找出四个部分：太阳、墙、屋顶和草地。注意，只写一种颜色的 t.color("green") 会设置画笔的颜色（也会设置填充的颜色，不过它后面没有再填充什么）。
:::

::: history
你正在使用的海龟，是奥地利的一位教师格雷戈尔·林格尔（Gregor Lingl）为 Python 编写的。2008年，Python 2.6 和 Python 3.0 发布时，他的扩展海龟模块取代了原来那个更简单的旧模块。直到今天，它仍然是每一份 Python 的一部分。因为它随 Python 一起提供，所以只要电脑上有 Python，谁都可以马上开始画画，不用再安装别的东西。
:::

## 自己试一试

**你自己的风景。**给房子和太阳加上一棵树：用棕色的长方形当树干，上面画一个填成绿色的圆。然后给房子加上一扇门和一扇窗。先在方格纸上设计好，标出每个部分的坐标，再为每个部分编写一个过程。

**海龟的样子。**在 `t = turtle.Turtle()` 后面加上 `t.shape("turtle")`，箭头就变成了一只小海龟。加上 `t.speed(1)`，看它慢慢地画；或者加上 `t.speed(0)`，让它画得尽可能快。在末尾加上 `t.hideturtle()`，就能看到没有海龟挡着的图画。

## 接下来学什么

有了画笔和颜色，我们就能画出既巧妙又漂亮的图案。在[[turtle-graphics/stars-and-spirals]]里，我们画星形和螺旋线；在[[turtle-graphics/patterns-from-rules]]里，每绕一次循环，我们就让颜色和大小变化一点点。坐标还会在[[animations-and-games]]里再次出现，角色在那里用 x 和 y 在舞台上移动；数学里的图象也要用到坐标，请看[中小学数学图谱](/a/school/)。

::: summary
- `t.penup()` 让海龟移动而不画线；`t.pendown()` 让它重新画线。
- 每个点都有**坐标 (x, y)**：x 向右，y 向上，中心是 (0, 0)。负数表示向左或向下。
- `t.goto(x, y)` 直接移动到一个点，落着笔就会画线，但不转弯。过程 `jump_to(x, y)`（抬笔，goto，落笔）很好用。
- `t.pensize(n)` 设置线的粗细；`t.color("red")` 设置颜色。颜色的名字要放在引号里；命令的拼写是 `color`。
- 填充：`t.color(线条颜色, 填充颜色)`，`t.begin_fill()`，画图形，`t.end_fill()`。先画图画里靠后面的东西。
- `t.circle(r)` 画一个圆，圆心在海龟左边 r 步处。
:::

## 习题

::: exercise 空隙 {level=1}
这个程序画出什么？

```python
t.penup()
t.forward(100)
t.pendown()
t.forward(50)
```

::: solution
只有一条线，**50步长**，从中心右边100步处开始，到右边150步处结束。前100步是抬着笔走的，所以没有留下线。
:::
:::

::: exercise 它在哪里？ {level=1}
一只海龟在 (−100, 50)。用文字说说这是屏幕上的哪个地方。

::: solution
x = −100：中心**左边100步**。y = 50：中心**上边50步**。所以它在屏幕的左上部分。
:::
:::

::: exercise 拼写 {level=1}
每一行都有一个错误。把它们改正确。

```python
t.colour("red")
t.color(green)
t.color("bleu")
```

::: solution
```python
t.color("red")
t.color("green")
t.color("blue")
```

命令的拼写是 `color`。颜色的名字需要引号。蓝色的拼写是 `blue`。
:::
:::

::: exercise 更长的虚线 {level=2 check="240"}
把[[#ex-dashed]]中的虚线程序改成 `for i in range(8):`。海龟停在出发点右边多少步处？（填写这个数。）

::: solution
每次循环海龟移动20（画线）+ 10（不画线）= 30步。8 × 30 = **240**。
:::
:::

::: exercise 先 goto 再 forward {level=2 check="50"}
一只新海龟执行：

```python
t.penup()
t.goto(0, 100)
t.pendown()
t.forward(50)
```

最后它的 x 坐标是多少？（填写这个数。）

::: solution
`goto(0, 100)` 让它一直向上走到 (0, 100)，但**没有让它转弯**：它仍然面朝右。所以 `forward(50)` 让它向右走50步，到达 (50, 100)。它的 x 坐标是 **50**。（它的 y 坐标是100。）
:::
:::

::: exercise 一列三个 {level=2}
使用[[#ex-jump]]中的 `jump_to` 和 `square`，画三个边长为40的正方形，一个在另一个上面，中间的空隙是20，最下面一个的左下角在 (0, −100)。

::: solution
每个正方形高40，每个空隙是20，所以每个正方形的起点都比下面那个高60：

```python
jump_to(0, -100)
square(40)
jump_to(0, -40)
square(40)
jump_to(0, 20)
square(40)
```

（程序要以 `import turtle` 和 `t = turtle.Turtle()` 开头，把这几行放在 `jump_to` 和 `square` 的 `def` 后面。）
:::
:::

::: exercise 多余的线 {level=3}
小乔的图画应该是两个分开的圆，可是有一条线把它们连在了一起。找出错误，并把它改正确。

```python
t.circle(30)
t.goto(100, 0)
t.circle(30)
```

::: solution
执行 `t.goto(100, 0)` 时落着笔，所以它从第一个圆画了一条线，一直连到第二个圆的起点。要先抬笔，到了以后再落笔：

```python
t.circle(30)
t.penup()
t.goto(100, 0)
t.pendown()
t.circle(30)
```
:::
:::

::: exercise 旗子 {level=3}
画一面旗子：一根棕色的旗杆，从 (−100, −100) 开始，高200步；旗杆的顶端有一个宽120、高80的红色长方形，里面填成红色。旗子的上边应该和旗杆的顶端一样高。

::: solution
```python
import turtle

t = turtle.Turtle()

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

# 旗杆
jump_to(-100, -100)
t.pensize(5)
t.color("brown")
t.goto(-100, 100)

# 旗子
t.pensize(1)
jump_to(-100, 20)
t.color("red", "red")
t.begin_fill()
for i in range(2):
    t.forward(120)
    t.left(90)
    t.forward(80)
    t.left(90)
t.end_fill()

turtle.done()
```

旗杆从 y = −100 一直到 y = 100；因为落着笔，所以用 `goto` 就能画出来。旗子高80，顶端必须在 y = 100 处，所以它的左下角在 (−100, 20)。执行了这么多次 `goto`，海龟仍然面朝右，所以长方形画在旗杆的右边。

::: widget turtle
program: penup; goto -100 -100; pendown; width 5; color brown; goto -100 100; width 1; penup; goto -100 20; pendown; color red red; begin_fill; repeat 2 [forward 120; left 90; forward 80; left 90]; end_fill
heading: 0
grid: true
size: 300
speed: 4
drawn: true
caption: 旗子程序，jump_to 展开写了出来。一步一步地执行，在图下方的方框里检查各个角：旗杆的顶端在 (−100, 100)，旗子的四个角是 (−100, 20)、(20, 20)、(20, 100) 和 (−100, 100)。
:::
:::
:::
