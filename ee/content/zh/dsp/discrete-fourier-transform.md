手机上的频谱分析应用以$44.1\,\mathrm{kHz}$采集$4096$个麦克风信号样本，并且大约每秒十次画出一条曲线，显示从$0$到$22\,\mathrm{kHz}$各个频率上有多少能量。它无法用[[signals-systems/discrete-time-fourier]]中的DTFT做到这一点：DTFT需要信号从$n = -\infty$到$\infty$的每一个样本，并产生一个连续频率变量的函数。而应用手里只有一个有限的数据块，也必须给出一个有限的数字列表。完成这件事的变换是**离散傅里叶变换（DFT）**：输入$N$个样本，输出$N$个复频率值，由一个有限和计算。

DFT是计算机实际计算的变换，因而是傅里叶理论与实践之间的桥梁。本章我们定义它，证明它的输出是DTFT的样本，并弄清这种采样在时域中造成什么后果。我们推导它的性质，其中最重要也最不直观的一条是：DFT相乘对应的是**圆周**卷积而不是线性卷积；然后我们学习如何仍然用DFT来计算滤波器所执行的普通卷积，办法是补零以及重叠相加法和重叠保留法。实信号DFT的解释——泄漏、频点与分辨率——在这里引入，并在[[dsp/spectral-analysis]]中完成；如何快速计算DFT则是[[dsp/fast-fourier-transform]]的内容。

## DFT及其逆变换 {#sec-definition}

全章中我们记

$$
W_N = e^{-j2\pi/N},
$$

它是一个$N$次本原单位根：$W_N^N = 1$，而$W_N^k$（$k = 0, 1, \dots, N - 1$）是单位圆上等间隔分布的$N$个点。

::: definition 离散傅里叶变换 {#def-dft}
序列$x[n]$（$0 \le n \le N - 1$）的**$N$点DFT**为

$$
X[k] = \sum_{n=0}^{N-1}x[n]\,W_N^{kn} = \sum_{n=0}^{N-1}x[n]\,e^{-j2\pi kn/N},\qquad k = 0, 1, \dots, N - 1,
$$ {#eq-dft}

**逆DFT（IDFT）**为

$$
x[n] = \frac1N\sum_{k=0}^{N-1}X[k]\,W_N^{-kn},\qquad n = 0, 1, \dots, N - 1.
$$ {#eq-idft}

下标$k$是**频点**编号；频点$k$对应归一化频率$\omega_k = 2\pi k/N$，对以速率$f_s$采得的样本，对应$f_k = kf_s/N$赫兹。
:::

::: theorem 反演 {#thm-inversion}
IDFT [[#eq-idft]]由DFT [[#eq-dft]]恢复出$x[n]$。关键的恒等式是单位根的正交性：

$$
\sum_{k=0}^{N-1}W_N^{k(n - m)} = \begin{cases} N, & n - m \equiv 0 \pmod N,\\ 0, & \text{其他}.\end{cases}
$$ {#eq-orthogonality}
:::

::: proof
若$n - m$是$N$的倍数，则每一项都是$1$，和为$N$。否则$q = W_N^{n - m} \ne 1$，由几何级数，$\sum_{k=0}^{N-1}q^k = (1 - q^N)/(1 - q) = 0$，因为$q^N = W_N^{N(n-m)} = 1$。现在把[[#eq-dft]]（求和变量取$m$）代入[[#eq-idft]]的右边，并交换有限和的次序：

$$
\frac1N\sum_{k=0}^{N-1}\sum_{m=0}^{N-1}x[m]W_N^{km}W_N^{-kn} = \frac1N\sum_{m=0}^{N-1}x[m]\sum_{k=0}^{N-1}W_N^{k(m - n)} = \frac1N\,x[n]\cdot N = x[n],
$$

因为当$0 \le m, n \le N - 1$时，内层和仅在$m = n$时非零。
:::

写成矩阵形式，$\mathbf X = \mathbf F_N\mathbf x$，其中$\mathbf F_N$是$N\times N$的**DFT矩阵**，其元素为$(\mathbf F_N)_{kn} = W_N^{kn}$。反演定理表明$\mathbf F_N^{-1} = \frac1N\mathbf F_N^*$（共轭矩阵，由于$\mathbf F_N$是对称的，它也是共轭转置），所以$\frac{1}{\sqrt N}\mathbf F_N$是酉矩阵：除一个比例因子外，DFT是把$\C^N$旋转到采样复指数基上的一个旋转。对$N = 4$，$W_4 = -j$，

$$
\mathbf F_4 = \begin{bmatrix}1 & 1 & 1 & 1\\ 1 & -j & -1 & j\\ 1 & -1 & 1 & -1\\ 1 & j & -1 & -j\end{bmatrix}.
$$

::: example 一个四点DFT {#ex-dft4}
计算$x = \{1, 2, 3, 4\}$的DFT，用帕塞瓦尔关系$\sum\lvert x[n]\rvert^2 = \frac1N\sum\lvert X[k]\rvert^2$加以验证，并用IDFT恢复$x[1]$。
::: solution
逐行乘以$\mathbf F_4$：

$$
\begin{aligned}
X[0] &= 1 + 2 + 3 + 4 = 10,\\
X[1] &= 1 - 2j - 3 + 4j = -2 + 2j,\\
X[2] &= 1 - 2 + 3 - 4 = -2,\\
X[3] &= 1 + 2j - 3 - 4j = -2 - 2j.
\end{aligned}
$$

$X[0]$是样本之和（直流项）。$X[3] = X[1]^*$，我们将看到对实的$x$总是如此。帕塞瓦尔关系：$\sum x^2 = 1 + 4 + 9 + 16 = 30$，而$\frac14(100 + 8 + 4 + 8) = 30$。$n = 1$处的IDFT使用共轭行$1, j, -1, -j$：$x[1] = \frac14\big(10 + j(-2 + 2j) - (-2) - j(-2 - 2j)\big) = \frac14(10 - 2j - 2 + 2 + 2j - 2) = \frac14\cdot8 = 2$。
:::
:::

直接计算很容易编程。下面的标准库Python程序逐字实现[[#eq-dft]]和[[#eq-idft]]（代价为$N^2$次复数乘法），并重做上面的例子；我们还用它把两个DFT相乘，其含义将在[[#sec-circular]]中解释。

```python
import cmath

def dft(x):
    N = len(x)
    return [sum(x[n] * cmath.exp(-2j * cmath.pi * k * n / N) for n in range(N))
            for k in range(N)]

def idft(X):
    N = len(X)
    return [sum(X[k] * cmath.exp(2j * cmath.pi * k * n / N) for k in range(N)) / N
            for n in range(N)]

def show(v):
    return [complex(round(z.real, 4), round(z.imag, 4)) for z in v]

x = [1, 2, 3, 4]
h = [1, 1, 0, 0]
X, Hk = dft(x), dft(h)
print(show(X))
print(show(idft([a * b for a, b in zip(X, Hk)])))
```

```text
[(10-0j), (-2+2j), (-2-0j), (-2-2j)]
[(5+0j), (3-0j), (5-0j), (7+0j)]
```

（`-0j`项是大小为$10^{-15}$的舍入残差，打印时带上了符号。）第二行并不是$x$与$h = \{1, 1\}$的线性卷积，后者应为$\{1, 3, 5, 7, 4\}$：最后一个样本$4$被加到了第一个样本上。解释这一点是本章的主要任务。

::: widget complexplane
mode: roots
n: 8
caption: 单位圆上的八个点$W_8^{-k} = e^{j2\pi k/8}$是八点DFT的频率：频点$k$把信号与序列$e^{j2\pi kn/8}$做相关，该序列每次沿这个八边形跨$k$个点。改变$n$可以看到其他DFT长度的频率网格。频点$N/2$（点$-1$）是奈奎斯特频率；它以上的频点是负频率$k - N$。
:::

## DFT是DTFT的样本 {#sec-sampling}

把$x[n]$（$0 \le n \le N - 1$）在该范围之外补零延拓。它的DTFT为$X(e^{j\omega}) = \sum_{n=0}^{N-1}x[n]e^{-j\omega n}$，与[[#eq-dft]]比较，

$$
X[k] = X(e^{j\omega})\Big|_{\omega = 2\pi k/N}.
$$ {#eq-dft-samples}

有限序列的DFT就是DTFT在$N$个等间隔频率上的采样。这令人放心，但引出两个问题。如果序列比$N$长，或者是无限长的，会怎样——什么样的序列以给定DTFT的样本作为它的DFT？既然在一个域中采样通常意味着在另一个域中周期重复，DFT对序列“做了”什么？

::: theorem 对DTFT采样 {#thm-sampling-dtft}
设$x[n]$是任一绝对可和序列，其DTFT为$X(e^{j\omega})$，并令$\tilde X[k] = X(e^{j2\pi k/N})$，$0 \le k \le N - 1$。则$\tilde X[k]$的IDFT是**时域混叠**序列

$$
\tilde x[n] = \sum_{r=-\infty}^{\infty}x[n - rN],\qquad 0 \le n \le N - 1.
$$ {#eq-time-aliasing}

特别地，若$x[n]$在$0 \le n \le N - 1$之外为零，则$\tilde x[n] = x[n]$，这些样本确定了$x$（从而确定了整个DTFT）；若$x$比$N$长，这些样本只确定卷绕后的和。
:::

::: proof
把DTFT代入IDFT并交换求和次序（绝对可和保证了这样做是允许的）：

$$
\frac1N\sum_{k=0}^{N-1}\Big(\sum_{m=-\infty}^{\infty}x[m]e^{-j2\pi km/N}\Big)e^{j2\pi kn/N} = \sum_{m=-\infty}^{\infty}x[m]\,\frac1N\sum_{k=0}^{N-1}W_N^{k(m - n)}.
$$

由[[#eq-orthogonality]]，当$m = n + rN$（$r$为某个整数）时内层和为$1$，否则为$0$，于是剩下$\sum_rx[n + rN]$，这与把$r$换成$-r$的[[#eq-time-aliasing]]相同。
:::

这是时间与频率互换后的采样定理。以速率$f_s$在时间上对信号采样，会使其频谱每隔$f_s$重复一次（[[signals-systems/sampling]]）；以间隔$2\pi/N$对频谱采样，会使序列每隔$N$个样本重复一次。若序列不长于$N$，各个副本互不重叠，没有任何损失。否则它们重叠相加，这就是**时域混叠**。

::: example 对无限长序列的DTFT采样 {#ex-time-aliasing}
$x[n] = (0.5)^nu[n]$的DTFT为$X(e^{j\omega}) = 1/(1 - 0.5e^{-j\omega})$。在$N = 4$个频率上对它采样，并求出以这些样本为其4点DFT的序列。
::: solution
由[[#thm-sampling-dtft]]，答案为$\tilde x[n] = \sum_{r\ge0}(0.5)^{n + 4r} = (0.5)^n\sum_{r\ge0}(0.0625)^r = \dfrac{(0.5)^n}{1 - 0.5^4}$，$0 \le n \le 3$（[[#eq-time-aliasing]]中只有$r \le 0$的项有贡献，即向左平移的副本）：

$$
\tilde x = \{1.0667,\ 0.5333,\ 0.2667,\ 0.1333\}.
$$

对四个样本$1/(1 - 0.5W_4^k)$数值计算IDFT，得到相同的值。指数序列在$n = 3$以后的尾部被折回到前四个样本上，使每个样本都乘以因子$1/0.9375$。若$N = 16$，这个因子就是$1/(1 - 0.5^{16}) = 1.000015$：当$x[n]$在$N$个样本内衰减到可忽略的值时，时域混叠也可忽略。
:::
:::

### 补零与栅栏效应

把序列的DTFT采得更密很容易：在序列后面添加零使其变长，再取更长的DFT。把长度为$L$的序列**补零**到长度$N > L$，不改变它的DTFT（多出的样本为零），但在$N$个点而不是$L$个点上对它采样。

::: example 补零显示了什么 {#ex-zero-padding}
计算$x = \{1, 1, 1, 1\}$的4点DFT，以及同一序列补四个零后的8点DFT。用DTFT $X(e^{j\omega}) = e^{-j3\omega/2}\sin(2\omega)/\sin(\omega/2)$解释两者。
::: solution
4点DFT：$X[0] = 4$，由[[#eq-orthogonality]]，对$k = 1, 2, 3$有$X[k] = \sum_{n=0}^{3}(-j)^{kn} = 0$。DFT表明“纯直流”，这是对的：这四个样本恰好是常数的一个周期。

8点DFT：$X[k] = \sum_{n=0}^{3}e^{-j\pi kn/4}$，得

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|---|---|---|
| $X[k]$ | $4$ | $1 - 2.414j$ | $0$ | $1 - 0.414j$ | $0$ | $1 + 0.414j$ | $0$ | $1 + 2.414j$ |
| $\lvert X[k]\rvert$ | $4$ | $2.613$ | $0$ | $1.082$ | $0$ | $1.082$ | $0$ | $2.613$ |

幅度是$\lvert\sin(2\omega)/\sin(\omega/2)\rvert$在$\omega = \pi k/4$处的值：对$k = 1$，$\sin(\pi/2)/\sin(\pi/8) = 1/0.3827 = 2.613$。4点DFT恰好在狄利克雷核的零点处对其采样；8点DFT还在零点之间采样，从而显示出旁瓣。两者都正确；它们是同一DTFT的不同样本。补零并不增加关于信号的信息，它只是对我们已有的频谱进行插值。
:::
:::

::: warning 补零不能提高分辨率
人们很容易以为，把$256$个样本的记录补零到$4096$点就得到了“细16倍的频率分辨率”。它得到的是同一DTFT间隔密16倍的样本，而DTFT的主瓣宽度仍由$256$个数据样本决定。在时长为$T = 256/f_s$秒的记录中，相距$20\,\mathrm{Hz}$的两个单音只有当$T \gtrsim 1/(20\,\mathrm{Hz})$时才能分开，不管添加多少个零。分辨率来自记录长度；补零只是让画出的曲线更光滑，峰值更容易定位。
:::

DFT是一道**栅栏**：我们只能透过$\omega_k = 2\pi k/N$处的缝隙看到DTFT。恰好落在频点上的单音表现为一条单独的谱线；落在频点之间的单音则表现为一片展开的值，峰值较小，并泄漏到其他每一个频点中。这是只观测$N$个样本——相当于乘以一个隐含的矩形窗——的结果。

::: widget plot
f: sqrt(sum(cos(k*(x - pi*(4 + d)/8)), k, 0, 15)^2 + sum(sin(k*(x - pi*(4 + d)/8)), k, 0, 15)^2)
x: 0, pi
y: 0, 17
sliders: d=0:0:1:0.01
vlines: 0; pi/8; pi/4; 3*pi/8; pi/2; 5*pi/8; 3*pi/4; 7*pi/8; pi
piticks: true
labels: \lvert X(e^{j\omega})\rvert\ \text{（}e^{j\omega_0 n}\text{ 的 }16\text{ 个样本）}
caption: 复单音在$\omega_0 = 2\pi(4 + d)/16$处的$16$个样本的DTFT幅度；灰线是16点DFT的频点$\omega_k = 2\pi k/16$。当$d = 0$时，单音位于频点$4$上，曲线在那里经过$16$，在其他每个频点上经过零，DFT显示为一条单独的谱线。把$d$移到$0.5$：单音落在频点$4$与$5$之间，两者读数都约为$10.2$（$3.9\,\mathrm{dB}$的“扇贝”损失），而其他每个频点都出现了泄漏。
:::

## DFT的性质 {#sec-properties}

由于DFT只知道样本$0$到$N - 1$，又由于按[[#thm-sampling-dtft]]，这些样本的行为如同一个周期序列的一个周期，DFT中所有的下标运算都是**模$N$**的。我们用$((n))_N$表示把$n$按模$N$约化到$\{0, \dots, N-1\}$中。移位$m$的**圆周移位**为$x[((n - m))_N]$：样本向右移动$m$位，从末端掉出去的样本在开头重新出现。**圆周反转**为$x[((-n))_N]$，它保留$x[0]$并把其余样本的次序颠倒。

::: theorem DFT的性质 {#thm-dft-props}
设$x[n] \leftrightarrow X[k]$与$y[n] \leftrightarrow Y[k]$是$N$点DFT对。

1. **线性：**$ax[n] + by[n] \leftrightarrow aX[k] + bY[k]$。
2. **圆周时移：**$x[((n - m))_N] \leftrightarrow W_N^{km}X[k]$。
3. **调制：**$W_N^{-ln}x[n] \leftrightarrow X[((k - l))_N]$。
4. **共轭对称性：**若$x$为实序列，则$X[((N - k))_N] = X^*[k]$；所以$X[0]$为实数，$N$为偶数时$X[N/2]$为实数，且$\lvert X[k]\rvert$关于$N/2$对称。
5. **对偶性：**若$x[n] \leftrightarrow X[k]$，则$X[n] \leftrightarrow Nx[((-k))_N]$。
6. **帕塞瓦尔关系：**$\displaystyle\sum_{n=0}^{N-1}x[n]y^*[n] = \frac1N\sum_{k=0}^{N-1}X[k]Y^*[k]$，特别地$\sum\lvert x[n]\rvert^2 = \frac1N\sum\lvert X[k]\rvert^2$。
7. **圆周卷积：**$(x \circledast_N y)[n] \leftrightarrow X[k]\,Y[k]$，其中$(x \circledast_N y)[n] = \sum_{m=0}^{N-1}x[m]\,y[((n - m))_N]$。
:::

::: proof
(2) $\sum_nx[((n - m))_N]W_N^{kn}$：令$l = ((n - m))_N$；当$n$取遍$0, \dots, N-1$时，$l$也取遍这些值，而由于$W_N^{kN} = 1$，$W_N^{kn} = W_N^{k(l + m)}$。所以和为$W_N^{km}X[k]$。(3) $\sum_nx[n]W_N^{(k - l)n} = X[((k - l))_N]$，这又是$W_N$的周期性。(4) 对实的$x$取[[#eq-dft]]的共轭：$X^*[k] = \sum x[n]W_N^{-kn} = \sum x[n]W_N^{(N - k)n} = X[((N - k))_N]$。(5) 把[[#eq-dft]]与在$-k$处取值的[[#eq-idft]]的$N$倍比较。

(6) 把$X$和$Y$的IDFT代入左边，并利用[[#eq-orthogonality]]把关于$k$和$k'$的二重和压缩为$k = k'$：

$$
\sum_nx[n]y^*[n] = \frac{1}{N^2}\sum_{k,k'}X[k]Y^*[k']\sum_nW_N^{-(k - k')n} = \frac1N\sum_kX[k]Y^*[k].
$$

(7) 对圆周卷积取DFT并交换求和次序：$\sum_mx[m]\sum_ny[((n - m))_N]W_N^{kn} = \sum_mx[m]W_N^{km}Y[k] = X[k]Y[k]$，内层和用到了(2)。
:::

性质4使存储和解释实信号DFT的工作量减半：只有频点$0$到$N/2$是独立的，实数据画出的“频谱”只显示这些频点。性质2表明，圆周移位只改变DFT的相位，改变量与频率成正比，正如延迟对DTFT的作用。性质7对计算最为重要。

::: quiz
长度为$N = 10$的实序列有$X[3] = 1 + 2j$。下列哪一项必然成立？
- [ ] $X[-3] = 1 + 2j$
- [x] $X[7] = 1 - 2j$
- [ ] $X[3]$必须是实数
- [ ] $X[13] = 1 - 2j$
::: solution
对实的$x$，$X[((N - k))_N] = X^*[k]$，所以$X[10 - 3] = X[7] = (1 + 2j)^* = 1 - 2j$。$0, \dots, 9$以外的下标按模$10$取，所以“$X[-3]$”和“$X[13]$”分别指$X[7]$和$X[3]$，即$1 - 2j$和$1 + 2j$，与第一个和最后一个选项矛盾。只有$X[0]$和$X[5]$必然是实数。
:::
:::

## 圆周卷积与线性卷积 {#sec-circular}

DTFT的卷积性质说，滤波使频谱相乘；性质7说，DFT相乘执行的是**圆周**卷积。只有当圆周卷绕不造成损害时，两者才一致。

::: example 手算圆周卷积 {#ex-circular}
计算$x = \{1, 2, 3, 4\}$与$h = \{1, 1, 0, 0\}$的4点圆周卷积，与线性卷积比较，并解释[[#sec-definition]]中程序的输出。
::: solution
由于$h[((n - m))_4]$仅在$((n - m))_4 \in \{0, 1\}$时非零，每个输出为$y[n] = x[n] + x[((n - 1))_4]$：

$$
y[0] = x[0] + x[3] = 5,\quad y[1] = x[1] + x[0] = 3,\quad y[2] = 5,\quad y[3] = 7 .
$$

线性卷积为$x * h = \{1, 3, 5, 7, 4\}$，长度为$5$。圆周卷积的结果就是把线性卷积的第五个样本卷绕到第一个样本上：$1 + 4 = 5$。这正是程序的输出，因为把两个4点DFT相乘计算的就是圆周卷积。
:::
:::

这个例子说明了一般规律，它由[[#thm-sampling-dtft]]得出。乘积$X(e^{j\omega})H(e^{j\omega})$是线性卷积$x * h$的DTFT；在$N$个点上采样，它就是$x * h$的时域混叠版本的DFT。所以圆周卷积就是按模$N$卷绕后的线性卷积。

::: theorem 用DFT计算线性卷积 {#thm-linear-via-dft}
设$x$的长度为$L$，$h$的长度为$M$。则$x$与$h$（都补零到长度$N$）的$N$点圆周卷积等于

$$
(x \circledast_N h)[n] = \sum_{r}(x * h)[n + rN],\qquad 0 \le n \le N - 1,
$$

且它对所有$n$都等于线性卷积$x * h$当且仅当$N \ge L + M - 1$。若$N < L + M - 1$，则前$L + M - 1 - N$个样本被卷绕破坏，其余样本是正确的。
:::

::: proof
线性卷积的长度为$L + M - 1$，其DTFT为$X(e^{j\omega})H(e^{j\omega})$，由[[#eq-dft-samples]]，后者在$2\pi k/N$处的样本为$X[k]H[k]$（补零后序列的DFT）。由[[#thm-sampling-dtft]]，这些样本的IDFT是时域混叠后的线性卷积，这就是第一个结论。平移$\pm N$的副本与未平移的那个重叠，当且仅当$L + M - 1 > N$，此时重叠部分是长度为$L + M - 1 - N$的尾部，落在$n = 0, 1, \dots, L + M - 2 - N$上。
:::

因此，用DFT对一个数据块滤波的做法是：把$x$和$h$都补零到$N \ge L + M - 1$，取它们的DFT，相乘，再取IDFT。对长FIR滤波器，一旦用FFT来计算DFT，这就比直接卷积便宜得多，这种方法称为**快速卷积**。

### 长信号的滤波：重叠相加法与重叠保留法

实时滤波器不能等待全部输入。输入被切成若干块，每一块用固定大小$N$的DFT处理，所用方法有两种。设FIR滤波器长度为$M$。

::: algorithm 重叠相加法与重叠保留法 {#alg-overlap}
选择DFT大小$N$（通常是$2$的幂），并预先计算$H[k]$，即$h$补零到$N$后的$N$点DFT。令$L = N - M + 1$。

**重叠相加法。**把$x$分成互不重叠的块$x_r[n] = x[n + rL]$，$0 \le n \le L - 1$。对每一块，补零到$N$，计算$Y_r[k] = X_r[k]H[k]$和$y_r = \mathrm{IDFT}(Y_r)$，它就是长度为$L + M - 1 = N$的完整线性卷积$x_r * h$。把重叠的尾部相加：$y[n] = \sum_ry_r[n - rL]$，每一块的最后$M - 1$个样本与下一块的前$M - 1$个样本重叠。

**重叠保留法。**取长度为$N$、每隔$L$个样本开始一次的重叠输入块，每块包含前一块的最后$M - 1$个样本，后跟$L$个新样本。计算与$h$的$N$点圆周卷积。由[[#thm-linear-via-dft]]，其前$M - 1$个样本被卷绕破坏；丢弃它们，保留后$L$个，它们是正确的输出样本。
:::

两种方法产生的输出与直接卷积完全相同（舍入误差除外）。重叠相加法需要把重叠的尾部相加；重叠保留法不需要加法，但要复制重叠的输入。两者都使输出延迟至少一个数据块，这在助听器和现场扩声中很重要，在离线处理中则无关紧要。

::: example 选择块大小 {#ex-block-size}
要用重叠保留法、以大小为$N = 256$、$512$或$1024$的FFT，把一个$101$抽头的FIR均衡器作用于$48\,\mathrm{kHz}$的音频。利用每次变换$\frac N2\log_2N$次复数乘法的FFT代价（在[[dsp/fast-fourier-transform]]中推导），比较每个输出样本的代价与直接卷积的代价，并给出$N = 512$时的块时延。对$1001$抽头的滤波器重复这一比较。
::: solution
每一块需要一次正向FFT、与$H[k]$的$N$次复数乘法和一次逆FFT：共$N\log_2N + N$次复数乘法，产生$L = N - M + 1$个新输出。对$M = 101$：

| $N$ | $L = N - 100$ | 每块复数乘法次数 | 每个输出样本 |
|---|---|---|---|
| $256$ | $156$ | $2304$ | $14.8$ |
| $512$ | $412$ | $5120$ | $12.4$ |
| $1024$ | $924$ | $11\,264$ | $12.2$ |

一次复数乘法是四次实数乘法，所以$N = 512$时每个输出样本约需$50$次实数乘法，而直接卷积需要$101$次：节省了一半。（[[dsp/fast-fourier-transform]]中处理实信号的技巧还能把FFT的代价再减半。）超过$N = 512$几乎没有帮助，而时延却在增大：$N = 512$时，处理器必须先收集$L = 412$个新样本（在$48\,\mathrm{kHz}$下为$8.6\,\mathrm{ms}$），才能计算它们的输出。

对$M = 1001$和$N = 2048$：$L = 1048$，每块$2048\times11 + 2048 = 24\,576$次复数乘法，每个样本$23.5$次，约$94$次实数乘法，而直接卷积为$1001$次——便宜十倍以上。取$N = 4096$（$L = 3096$）时降到$17.2$次复数乘法，约$69$次实数乘法。经验法则是在约$2M$到$8M$之间选择$N$：滤波器越长，快速卷积的优势越大。
:::
:::

::: quiz
用$256$点DFT以重叠保留法实现一个$64$抽头FIR滤波器。每一块产生多少个输出样本，丢弃的是哪些？
- [ ] $256$；不丢弃
- [ ] $192$；最后$64$个
- [x] $193$；前$63$个
- [ ] $193$；最后$63$个
::: solution
由[[#thm-linear-via-dft]]，块长$N = 256$、$M = 64$时，卷绕破坏每个圆周卷积的前$M - 1 = 63$个样本。其余$L = N - M + 1 = 193$个是有效输出，所以每个新块使输入前进$193$个样本。
:::
:::

::: application 实践中的快速卷积
音乐制作中的卷积混响把实测的音乐厅冲激响应——常常长达两三秒，在$48\,\mathrm{kHz}$下为$100\,000$个抽头或更多——作用于干声录音。直接卷积每个通道每秒需要数十亿次乘法；用大FFT的重叠保留法只需几千万次。为了避免一个巨大数据块带来的时延，实时混响器使用**分段卷积**：把冲激响应切成大小递增的若干段，前面的段用小FFT处理（低时延），后面的段用大FFT处理（低代价）。同样的思想也用于会议电话中声学回声消除器的长自适应滤波器。
:::

::: history
构成DFT的有限三角和，早在傅里叶研究热传导之前，就已被亚历克西斯·克莱罗（Alexis Clairaut）于1754年、约瑟夫-路易·拉格朗日（Joseph-Louis Lagrange）于1762年用于插值，并被卡尔·弗里德里希·高斯（Carl Friedrich Gauss）于1805年前后用于拟合小行星轨道。它们直到数字计算机出现后才成为“DFT”：詹姆斯·库利（James Cooley）与约翰·图基（John Tukey）于1965年发表快速算法之后，托马斯·斯托克姆（Thomas Stockham）于1966年展示了如何用它进行快速卷积，而重叠相加法与重叠保留法由斯托克姆和赫尔姆斯（Helms）在20世纪60年代末描述。频点、泄漏和栅栏等术语则因弗雷德里克·哈里斯（Fredric Harris）1978年关于窗函数的综述而广为流行。
:::

## 后续内容

直接计算DFT需要$N^2$次复数乘法，对$N = 4096$约为$1700$万次——这就是没有人直接计算它的原因。[[dsp/fast-fourier-transform]]把这个数字降到约$25\,000$。DFT透过栅栏、在一个隐含的矩形窗之后看到的频谱，是[[dsp/spectral-analysis]]的出发点，那里将讨论窗函数、平均以及含噪频谱的统计性质。对频谱采样与时域混叠之间的关系将在[[dsp/fir-filter-design]]中再次出现，其中频率采样法通过指定滤波器的DFT来设计滤波器；DFT矩阵则在[[dsp/multirate-processing]]的DFT滤波器组和OFDM传输（[[communication-systems/wireless-communication]]）中再次出现。

::: summary
- $N$点DFT $X[k] = \sum_{n=0}^{N-1}x[n]W_N^{kn}$把$N$个样本映射为$N$个频率值；由于单位根的正交性，IDFT是它的逆。
- 频点$k$是频率$\omega_k = 2\pi k/N$，即$f_k = kf_s/N$；$N/2$以上的频点是负频率，实信号满足$X[N - k] = X^*[k]$。
- DFT是对DTFT的采样；在$N$个点上对DTFT采样，会使序列在时间上以周期$N$发生混叠。
- 补零是对同一DTFT更密的采样；它不能提高分辨率，分辨率由记录长度决定。
- 所有下标运算都是模$N$的：移位是圆周移位，DFT相乘执行的是圆周卷积。
- 当$N \ge L + M - 1$时，圆周卷积等于线性卷积；否则前$L + M - 1 - N$个样本被卷绕破坏。
- 重叠相加法与重叠保留法逐块对长信号滤波；借助FFT，对于长于几十个抽头的滤波器，它们胜过直接卷积，代价是一个数据块的时延。
:::

## 习题

::: exercise 冲激 {level=1}
求$\delta[n] = \{1, 0, 0, 0\}$与$\delta[n - 1] = \{0, 1, 0, 0\}$的4点DFT。它们有什么关系？
::: solution
$\delta[n] \leftrightarrow \{1, 1, 1, 1\}$：每个频率上能量相等。$\delta[n - 1] \leftrightarrow W_4^k = \{1, -j, -1, j\}$。由移位性质，后者是前者乘以$W_4^{k}$：幅度相同，相位线性增加。
:::
:::

::: exercise 频点间隔 {level=1 check="44100/4096"}
对以$44.1\,\mathrm{kHz}$采样的音频做$4096$点DFT。以赫兹计的频点间隔是多少？哪个频点最接近$1\,\mathrm{kHz}$？
::: solution
$\Delta f = f_s/N = 44100/4096 = 10.77\,\mathrm{Hz}$。$1000/10.77 = 92.9$，所以频点$93$（$1001.4\,\mathrm{Hz}$）最近。
:::
:::

::: exercise 交替序列 {level=1}
计算$x = \{1, -1, 1, -1\}$的4点DFT并加以解释。
::: solution
$X[k] = \sum_n(-1)^n(-j)^{kn}$。$X[0] = 0$，$X[1] = 1 + j - 1 - j = 0$，$X[2] = 1 + 1 + 1 + 1 = 4$，$X[3] = 0$。全部能量都在频点$2 = N/2$即奈奎斯特频率上，因为$(-1)^n = e^{j\pi n}$。帕塞瓦尔关系：$4 = \frac14\cdot16$。
:::
:::

::: exercise 一个圆周卷积 {level=2}
直接计算$\{1, 2, 0, 0\}$与$\{3, 0, 0, 1\}$的4点圆周卷积，并说明多大的DFT能给出线性卷积。
::: solution
$y[n] = \sum_mx[m]h[((n - m))_4]$，其中只有$x[0] = 1$，$x[1] = 2$非零：$y[n] = h[n] + 2h[((n - 1))_4]$，所以$y[0] = 3 + 2\cdot1 = 5$，$y[1] = 0 + 2\cdot3 = 6$，$y[2] = 0 + 0 = 0$，$y[3] = 1 + 0 = 1$：$\{5, 6, 0, 1\}$。线性卷积的长度为$2 + 4 - 1 = 5$（它是$\{3, 6, 0, 1, 2\}$，把最后一个样本卷绕到第一个上得$5$）；DFT大小$N \ge 5$即可重现它。
:::
:::

::: exercise 采样余弦的DFT {level=2}
不计算任何求和，求$x[n] = \cos(2\pi\cdot3n/8)$（$0 \le n \le 7$）的8点DFT。
::: solution
$\cos(2\pi\cdot3n/8) = \frac12\big(W_8^{-3n} + W_8^{3n}\big) = \frac12\big(W_8^{-3n} + W_8^{-5n}\big)$。由[[#eq-orthogonality]]，$W_8^{-ln}$的DFT为$8\delta[k - l]$，所以$X[3] = X[5] = 4$，其他频点都为$0$。频点$5$是负频率$-3$。单音在记录中恰好完成三个周期，所以没有泄漏。
:::
:::

::: exercise 多大的DFT？ {level=2 check="128"}
要通过DFT相乘用一个$30$抽头的FIR滤波器对$50$个样本的信号滤波。最小的DFT大小是多少？可用的最小的$2$的幂是多少？
::: solution
$N \ge L + M - 1 = 50 + 30 - 1 = 79$。最小的$2$的幂是$128$。
:::
:::

::: exercise 扇贝损失 {level=2 check="-20*log10(16*sin(pi/32))"}
用16点DFT分析复单音$e^{j\omega_0n}$，$\omega_0 = 2\pi\cdot4.5/16$。求$\lvert X[4]\rvert$与$\lvert X[8]\rvert$，以及最大频点相对于同幅度、恰在频点上的单音的损失分贝数（答案框填以分贝计的负数）。
::: hint
$X[k] = \sum_{n=0}^{15}e^{j2\pi(4.5 - k)n/16}$是几何级数；其模为$\lvert\sin(\pi(k - 4.5))/\sin(\pi(k - 4.5)/16)\rvert$。
:::
::: solution
$\lvert X[4]\rvert = \lvert\sin(-\pi/2)/\sin(-\pi/32)\rvert = 1/0.09802 = 10.20$，$\lvert X[5]\rvert$与之相同。$\lvert X[8]\rvert = 1/\sin(3.5\pi/16) = 1/0.6344 = 1.576$。恰在频点上的单音给出$16$。损失为$20\log_{10}(10.20/16) = -3.91\,\mathrm{dB}$，这是矩形窗最坏情况下的**扇贝损失**。其他每个频点都出现了泄漏，它仅按$1/\lvert k - 4.5\rvert$衰减。
:::
:::

::: exercise 帕塞瓦尔关系 {level=3}
利用矩阵形式$\mathbf X = \mathbf F_N\mathbf x$和$\mathbf F_N^*\mathbf F_N = N\mathbf I$这一事实证明$\sum_{n=0}^{N-1}\lvert x[n]\rvert^2 = \frac1N\sum_{k=0}^{N-1}\lvert X[k]\rvert^2$，并由此推出：每个样本方差为$\sigma^2$的白噪声的DFT在每个频点上都有$\E\lvert X[k]\rvert^2 = N\sigma^2$。
::: hint
$\sum\lvert X[k]\rvert^2 = \mathbf X^H\mathbf X$，其中$^H$表示共轭转置。对噪声，计算$\E\lvert X[k]\rvert^2 = \sum_n\sum_m\E\{x[n]x^*[m]\}W_N^{k(n - m)}$。
:::
::: solution
$\mathbf F_N$是对称的，所以$\mathbf F_N^H = \mathbf F_N^*$，而$\mathbf F_N^*\mathbf F_N = N\mathbf I$正是逐个元素写出的[[#eq-orthogonality]]。于是$\mathbf X^H\mathbf X = \mathbf x^H\mathbf F_N^H\mathbf F_N\mathbf x = N\mathbf x^H\mathbf x$，这就是帕塞瓦尔关系。对零均值白噪声，$\E\{x[n]x^*[m]\} = \sigma^2\delta[n - m]$，所以对每个$k$，二重和都压缩为$\sum_n\sigma^2 = N\sigma^2$。位于频点$k$、幅度为$A$的单音给出$\lvert X[k]\rvert = NA$，即$\lvert X[k]\rvert^2 = N^2A^2$，所以每个频点的单音噪声比与$N$成正比增长：这就是DFT的**处理增益**，将在[[dsp/spectral-analysis]]中使用。
:::
:::

::: exercise 重叠保留法为何丢弃前面的样本 {level=3}
在块长为$N$、滤波器长度为$M$的重叠保留法中，第$r$个输入块为$x_r[n] = x[n + rL - (M - 1)]$，$0 \le n \le N - 1$，其中$L = N - M + 1$。直接由圆周卷积的定义证明：当$M - 1 \le n \le N - 1$时$(x_r \circledast_N h)[n] = y[n + rL - (M - 1)]$，其中$y = x * h$；并证明当$n < M - 1$时这一般不成立。
::: solution
由于$m \ge M$时$h[m] = 0$，$(x_r \circledast_N h)[n] = \sum_{m=0}^{M-1}h[m]\,x_r[((n - m))_N]$。若$n \ge M - 1$，则对所有$0 \le m \le M - 1$有$0 \le n - m \le N - 1$，所以不发生卷绕，和为$\sum_mh[m]x[n - m + rL - (M - 1)] = y[n + rL - (M - 1)]$。若$n < M - 1$，则$m > n$的项用的是$x_r[n - m + N]$，即块末尾的样本，而不是线性卷积所需要的更早的输入；这些输出是错误的，因而被丢弃。有效输出$n = M - 1, \dots, N - 1$是$y$的$L$个连续样本，而相邻块前进$L$，所以它们恰好拼接成完整的输出。
:::
:::
