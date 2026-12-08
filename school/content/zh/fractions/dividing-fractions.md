聚会上有$3$个比萨，每个孩子分半个比萨。可以分给几个孩子？每个比萨够$2$个孩子吃，所以$3$个比萨够$6$个孩子吃。我们刚刚算出了$3 \div \frac{1}{2} = 6$。除以二分之一，结果反而变大了！很多人都会觉得意外。这一课我们学习分数除以整数、除以分数，并弄明白那条有名的法则“颠倒相乘”为什么成立。

还记得除法的两种意义（[[written-methods/short-division]]）：$12 \div 3$可以表示“把$12$平均分成$3$份”，也可以表示“$12$里面有几个$3$？”这两种意义对分数都有帮助。

## 分数除以整数 {#sec-by-whole}

还剩半个比萨，$3$个孩子平均分。每个孩子分到多少？我们要算$\frac{1}{2} \div 3$：把这一半平均分成$3$份。

::: theorem 分数除以整数 {#thm-by-whole}
分数除以整数$n$，就等于用分母乘$n$：
$$
\frac{a}{b} \div n = \frac{a}{b \times n}.
$$ {#eq-by-whole}
例如$\frac{1}{2} \div 3 = \frac{1}{6}$，$\frac{3}{4} \div 2 = \frac{3}{8}$。这和求这个分数的$\frac{1}{n}$是一样的：$\frac{a}{b} \div n = \frac{1}{n} \times \frac{a}{b}$。
:::

::: proof
把这个分数的每一块都平均分成$n$个小块。整体现在有$b \times n$个这样的小块，所以每个小块是$\frac{1}{b \times n}$。我们的分数里现在有$a \times n$个小块，把它们平均分成$n$份，每份是$a$个小块。所以每份是$\frac{a}{b \times n}$。
:::

::: example 分半个比萨 {#ex-half-pizza}
$3$个孩子平均分半个比萨。每个孩子分到整个比萨的几分之几？
::: solution
$\frac{1}{2} \div 3 = \frac{1}{2 \times 3} = \frac{1}{6}$。

想象一下：把比萨的每一半都切成$3$块；整个比萨现在有$6$块，每个孩子分到其中一块，是比萨的$\frac{1}{6}$。
:::
:::

::: example 分子能整除时 {#ex-numerator}
计算$\frac{6}{7} \div 3$。
::: solution
把$6$个七分之一平均分成$3$份，每份是$2$个七分之一，因为$6 \div 3 = 2$：
$$
\frac{6}{7} \div 3 = \frac{2}{7}.
$$

用法则算也一样：$\frac{6}{7 \times 3} = \frac{6}{21}$，约分后是$\frac{2}{7}$。
:::
:::

::: quiz
$\frac{2}{5} \div 4$等于多少？
- [ ] $\frac{8}{5}$
- [x] $\frac{1}{10}$
- [ ] $\frac{2}{9}$
::: solution
$\frac{2}{5} \div 4 = \frac{2}{5 \times 4} = \frac{2}{20} = \frac{1}{10}$。平均分以后每份会变小，所以$\frac{8}{5}$（它更大）不可能是对的。
:::
:::

## 里面有几个？ {#sec-how-many}

现在来**除以**一个分数。这时用“里面有几个？”的意义最好。$3 \div \frac{1}{2}$问的是：$3$里面有几个二分之一？

::: widget numberline
range: 0, 3
step: 1/4
format: mixed
jumps: +3/4; +3/4; +3/4; +3/4
stepwise: true
caption: 3里面能跳几次四分之三？一直按“下一跳”，直到到达3，数一数跳了几次。所以3 ÷ 3/4 = 4。每个整体是4个四分之一，所以3个整体是12个四分之一，12个四分之一正好是4组“3个四分之一”。
:::

::: example 3里面有几个二分之一 {#ex-halves}
计算$3 \div \frac{1}{2}$和$2 \div \frac{1}{4}$。
::: solution
每个整体里有$2$个二分之一，所以$3$个整体里有$3 \times 2 = 6$个二分之一：$3 \div \frac{1}{2} = 6$。

每个整体里有$4$个四分之一，所以$2$个整体里有$2 \times 4 = 8$个四分之一：$2 \div \frac{1}{4} = 8$。

除以$\frac{1}{2}$和乘$2$一样；除以$\frac{1}{4}$和乘$4$一样。
:::
:::

::: example 3里面有几个四分之三 {#ex-three-quarters}
一位园丁有$3$升植物营养液。每株植物需要$\frac{3}{4}$升。她可以给几株植物施肥？
::: solution
我们要算$3 \div \frac{3}{4}$：$3$里面有几个$\frac{3}{4}$？

$3$升是$3 \times 4 = 12$个四分之一升。每株植物用$3$个四分之一升。所以她可以给$12 \div 3 = 4$株植物施肥。

看看我们做了什么：先乘$4$，再除以$3$。这和乘$\frac{4}{3}$是一样的：$3 \times \frac{4}{3} = \frac{12}{3} = 4$。
:::
:::

## 颠倒相乘 {#sec-flip}

::: definition 倒数 {#def-reciprocal}
把一个分数的分子和分母调换位置，得到的分数叫作它的**倒数**。$\frac{3}{4}$的倒数是$\frac{4}{3}$；$\frac{1}{2}$的倒数是$\frac{2}{1} = 2$；$5 = \frac{5}{1}$的倒数是$\frac{1}{5}$。一个数和它的倒数相乘，积总是$1$：$\frac{3}{4} \times \frac{4}{3} = \frac{12}{12} = 1$。
:::

::: theorem 除以一个分数 {#thm-flip}
除以一个分数，等于乘这个分数的倒数：
$$
\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}.
$$ {#eq-flip}
例如$\frac{2}{3} \div \frac{4}{5} = \frac{2}{3} \times \frac{5}{4} = \frac{10}{12} = \frac{5}{6}$。
:::

::: proof
像[[#ex-three-quarters]]那样，想一想里面有几个$\frac{c}{d}$。除以$\frac{1}{d}$，是问里面有几个大小是$\frac{1}{d}$的小块，而每个整体里有$d$个这样的小块，所以除以$\frac{1}{d}$就是乘$d$。可是$\frac{c}{d}$是$c$个这样的小块，每一组是它的$c$倍大，所以能放下的组数只有$c$分之一：我们还要除以$c$。乘$d$再除以$c$，就是乘$\frac{d}{c}$。

一个总是管用的检查：除法可以用乘回去来检查。这里$\left(\frac{a}{b} \times \frac{d}{c}\right) \times \frac{c}{d} = \frac{a}{b} \times 1 = \frac{a}{b}$，因为$\frac{d}{c} \times \frac{c}{d} = 1$。✓
:::

::: example 分数除以分数 {#ex-frac-frac}
计算$\frac{3}{4} \div \frac{1}{8}$。
::: solution
把第二个分数颠倒过来，再相乘：
$$
\frac{3}{4} \div \frac{1}{8} = \frac{3}{4} \times \frac{8}{1} = \frac{24}{4} = 6.
$$

这是合理的：$\frac{3}{4} = \frac{6}{8}$，$6$个八分之一里正好有$6$个八分之一。
:::
:::

::: example 带分数 {#ex-mixed}
$1\frac{3}{4}$升果汁，可以装满几个半升的瓶子？
::: solution
把带分数化成假分数：$1\frac{3}{4} = \frac{7}{4}$。
$$
\frac{7}{4} \div \frac{1}{2} = \frac{7}{4} \times \frac{2}{1} = \frac{14}{4} = 3\frac{2}{4} = 3\frac{1}{2}.
$$

所以可以装满$3$个瓶子，剩下的还能把第四个瓶子装一半。检查：$3\frac{1}{2} \times \frac{1}{2} = \frac{7}{2} \times \frac{1}{2} = \frac{7}{4} = 1\frac{3}{4}$。✓
:::
:::

::: widget fractionbar
fractions: 3/4; 1/8
mode: compare
caption: 上面是四分之三，下面是八分之一。上面那段下面能放下几块下面这样大的块？六块，所以3/4 ÷ 1/8 = 6。把下面的分数改成1/4，再改成3/8：现在能放下几块？
:::

::: warning 颠倒第二个分数，不是第一个
在$\frac{2}{3} \div \frac{4}{5}$中，要颠倒的是除数$\frac{4}{5}$。如果颠倒第一个，得到$\frac{3}{2} \times \frac{4}{5} = \frac{12}{10}$，这是错的。检查一下：$\frac{2}{3}$比$\frac{4}{5}$小一点，所以$\frac{2}{3}$里面放不下一整个$\frac{4}{5}$。正确答案$\frac{5}{6}$比$1$小一点；$\frac{12}{10}$却比$1$大。
:::

::: quiz
$\frac{1}{2} \div \frac{1}{6}$等于多少？
- [ ] $\frac{1}{12}$
- [ ] $\frac{1}{3}$
- [x] $3$
::: solution
$\frac{1}{2} \times \frac{6}{1} = \frac{6}{2} = 3$。想象一下：二分之一是$3$个六分之一，所以里面有$3$个六分之一。
:::
:::

::: remark 另一种方法：通分
我们也可以先把分母变成一样的再除：$\frac{3}{4} \div \frac{1}{8} = \frac{6}{8} \div \frac{1}{8}$。现在问的是$6$个八分之一里有几个$1$个八分之一，答案是$6 \div 1 = 6$。分母相同时，只要把分子相除。
:::

::: history 把除数颠倒过来
印度数学家摩诃毗罗（Mahāvīra）在公元$850$年左右写的算术书里，给出了这条法则：除以一个分数，就把除数的分子和分母调换，然后相乘。早了好几百年的中国《九章算术》用另一种方法做分数除法：先通分，就像上面的说明那样。
:::

::: note 给家长和老师
“颠倒相乘”很快，可是把它当作窍门来学的孩子，常常颠倒错了分数，或者在做乘法时也颠倒。先花时间用真实的东西做“里面有几个？”的题：$3$杯里有几个半杯，$2$米里有几段四分之一米。马立平（Liping Ma）在一项有名的研究中发现，很多老师会计算$1\frac{3}{4} \div \frac{1}{2}$，却编不出一个和它相配的故事；一个好故事就是课文里的“$1\frac{3}{4}$升果汁可以装满几个半升的瓶子？”鼓励孩子用乘回去的方法检查。
:::

## 接下来学什么 {#sec-leads}

在[[fractions/fractions-of-quantities]]里，要用除以分数的方法由部分求整体。小数除法的道理也差不多（[[decimals-and-percentages/calculating-with-decimals]]），倒数还会在代数和[[ratio-and-proportion]]里再次出现。

::: summary
- 分数除以整数$n$，就是把它平均分成$n$份：$\frac{a}{b} \div n = \frac{a}{b \times n}$。
- **除以**一个分数，问的是“里面有几个？”：$3 \div \frac{1}{2} = 6$。
- 除以一个小于$1$的分数，结果会变大。
- $\frac{c}{d}$的**倒数**是$\frac{d}{c}$；一个数和它的倒数相乘，积是$1$。
- **颠倒相乘：**$\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}$。只颠倒第二个分数。
- 带分数先化成假分数。
- 用乘回去的方法检查除法。
:::

## 练习 {#sec-exercises}

::: exercise {#exr-third-by-two level=1 check="1/6"}
计算$\frac{1}{3} \div 2$。
::: solution
$\frac{1}{3 \times 2} = \frac{1}{6}$。三分之一的一半是六分之一。
:::
:::

::: exercise {#exr-four-by-third level=1 check="12"}
$4$里面有几个三分之一？计算$4 \div \frac{1}{3}$。
::: solution
每个整体里有$3$个三分之一，所以$4$个整体里有$4 \times 3 = 12$个三分之一。$4 \div \frac{1}{3} = 12$。
:::
:::

::: exercise {#exr-eight-ninths level=1 check="2/9"}
计算$\frac{8}{9} \div 4$。
::: solution
把$8$个九分之一平均分成$4$份：每份是$8 \div 4 = 2$个九分之一。$\frac{8}{9} \div 4 = \frac{2}{9}$。
:::
:::

::: exercise {#exr-sixths level=2 check="4"}
计算$\frac{2}{3} \div \frac{1}{6}$。
::: solution
$\frac{2}{3} \times \frac{6}{1} = \frac{12}{3} = 4$。（三分之二是$4$个六分之一。）
:::
:::

::: exercise {#exr-three-fifths level=2 check="4/5"}
计算$\frac{3}{5} \div \frac{3}{4}$。
::: solution
$\frac{3}{5} \times \frac{4}{3} = \frac{12}{15} = \frac{4}{5}$。
:::
:::

::: exercise {#exr-two-half level=2 check="10"}
计算$2\frac{1}{2} \div \frac{1}{4}$。
::: solution
$2\frac{1}{2} = \frac{5}{2}$，$\frac{5}{2} \times \frac{4}{1} = \frac{20}{2} = 10$。（$2\frac{1}{2}$里有$10$个四分之一。）
:::
:::

::: exercise {#exr-ribbon level=2 check="8"}
一条$6$米长的丝带，剪成每段长$\frac{3}{4}$米的小段。一共有几段？
::: solution
$6 \div \frac{3}{4} = 6 \times \frac{4}{3} = \frac{24}{3} = 8$段。检查：$8 \times \frac{3}{4} = \frac{24}{4} = 6$。✓
:::
:::

::: exercise {#exr-glasses level=3 check="6"}
一个壶能装$2\frac{1}{4}$升水。一个杯子能装$\frac{3}{8}$升。一满壶水可以倒满几杯？
::: hint
把$2\frac{1}{4}$写成假分数，或者写成八分之几。
:::
::: solution
$2\frac{1}{4} = \frac{9}{4}$。然后$\frac{9}{4} \div \frac{3}{8} = \frac{9}{4} \times \frac{8}{3} = \frac{72}{12} = 6$。

另一种方法：$2\frac{1}{4} = \frac{18}{8}$，$18$个八分之一可以分成$18 \div 3 = 6$组“$3$个八分之一”。所以是$6$杯。
:::
:::

::: exercise {#exr-think level=3 check="8"}
我想了一个数。用它除以$\frac{2}{3}$，得到$12$。我想的数是多少？
::: hint
用乘法把除法还原。
:::
::: solution
除以$\frac{2}{3}$得到$12$，所以这个数是$12 \times \frac{2}{3} = \frac{24}{3} = 8$。

检查：$8 \div \frac{2}{3} = 8 \times \frac{3}{2} = \frac{24}{2} = 12$。✓
:::
:::
