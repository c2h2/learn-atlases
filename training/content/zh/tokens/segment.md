标牌工人要用一盒预印片段拼出 `dockside`。有一张长片正好覆盖全词，要八个点数。两张短片各需三个点数。先取最长可用片段很方便，今天却会多花两个点数。分词器怎样才能不逐一尝试所有购买序列，就找到最便宜的完整拼法？

把标牌换成一个八字母字符串。为每个词表条目给定固定代价，要求按原顺序准确覆盖，既无空缺也无重叠。这样就把切分变成了一个移动方向很有利的最短路径问题。

## 构造选择图 {#section-1}

::: definition 切分格图 {#segment-1}
长度为 $n$ 的字符串在偏移零到 $n$ 处设置边界。每当半开切片 $[i,j)$ 对应的片段属于词表，就从 $i$ 向 $j$ 画边。得到的**格图**把每种合法编码表示为零到 $n$ 的一条路径。要求每个片段至少消耗一个字符。
:::

::: example 画出出边 {#ex-segment-1}
词表为 `do`、`ck`、`dock`、`si`、`de`、`side` 和 `dockside`。零与四各有哪些出边？
::: solution
从零使用 `do`、`dock` 或 `dockside` 到达 2、4 或 8。从四使用 `si` 或 `side` 到达 6 或 8。全图有五条完整路径，整词边之外，每半各有两种拼法。
:::
:::

::: definition 可加一元代价 {#segment-2}
**一元**模型为每个片段赋分，不依赖相邻片段。若路径权重为各片段概率 $p(u)$ 的乘积，取负对数即可变成代价 $c(u)=-\ln p(u)$ 之和。实验直接使用可调的教学代价，不要求构成归一化概率表。
:::

::: example 比较完整候选 {#ex-segment-2}
默认时 `dock` 和 `side` 各需三，每个双字母片段需二。五种编码各花多少？
::: solution
按图中顺序为 8、6、7、7 和 8。两个四字母片段获胜。虽然两种选择在七平局，却都非最优。平局计数器只能数达到最小值的路径。
:::
:::

## 每个边界存一份答案 {#section-2}

::: theorem 最优前缀递推 {#segment-3}
令 $D(j)$ 为拼出结束于边界 $j$ 的前缀的最低代价。从 $D(0)=0$ 开始。其他边界在所有到达这里的边中取最小值。若没有可达前驱，最小值为无穷大。
:::

$$
D(j)=\min_{(i,j)\ \mathrm{edge}}\{D(i)+c(x[i:j])\}.
$$

::: proof
考虑到达 $j$ 的最优路径的最后一个片段。若之前到 $i$ 的路径比 $D(i)$ 贵，换上便宜前缀即可改善整条路径，因为末片段代价固定。这与最优性矛盾。所有候选前驱都在左边，因此正向扫一遍即可。
:::

::: example 计算三方平局 {#ex-segment-3}
将 `dock` 设四、`dockside` 设七。有几条最低代价的完整编码抵达终点？
::: solution
前缀 `dock` 可直接取或经 `do + ck`，代价都是四。加上 `side` 有两条代价七的路径，整词再贡献一条。使用 `si + de` 会在前缀上加四，多花一。
:::
:::

::: widget segment
dock: 3
whole: 8
caption: 从默认值开始保存对照。将前缀代价提高到 5，整词保持 8。找出新赢家并读取最优前缀值。移到 4 与 7 复现平局。只把整词代价降低 0.1，检查哪些绿色条消失。
:::

::: application 用 Python 还原路径
每当找到更低代价，就保存前驱和片段。分数数组告诉你价格，逆向沿前驱链走则告诉你买什么。此版本保留首先遇到的同价赢家。
:::

```python
text = "dockside"
cost = {"do":2,"ck":2,"dock":3,"si":2,"de":2,"side":3,"dockside":8}
d = [0] + [float("inf")]*len(text)
prev = {}
for j in range(1, len(d)):
    for piece, price in cost.items():
        i = j-len(piece)
        if i >= 0 and text[i:j] == piece and d[i]+price < d[j]:
            d[j], prev[j] = d[i]+price, (i, piece)
j, path = len(text), []
assert j in prev
while j:
    j, piece = prev[j]
    path.append(piece)
path.reverse()
assert "".join(path) == text and sum(cost[p] for p in path) == d[-1]
print(d[-1], path)
```

删去词典中的 `side` 再运行。后缀仍可通过两个较短片段到达。接着删去 `side` 和 `de`，保留整词。即使多个短前缀仍可达，此时只有长边能完成拼写。

## 识别何时需要更多状态 {#section-3}

::: example 加入转移价格 {#ex-segment-4}
若 `side` 紧跟单片段 `dock`，印刷工加收五。位置四只存最低代价前缀还够吗？
::: solution
默认时单片段前缀为三，拆分前缀为四。用 `side` 接续时，前者要十一，后者只要七。丢掉第二条前缀就丢掉这个候选。接续依赖前一片段时，应将它存入状态。
:::
:::

::: warning
终点不可达时，需要明确策略，例如给定代价的字节回退。不要悄悄沿不存在的前驱回溯。最优路径也不同于所有合法路径的总概率，后者需要将各路径权重相加。
:::

::: history 一种文本，多种切分（2018 年）
工藤拓提出使用多种切分的子词正则化方法，其中包括从一元模型采样。最优路径只是句子的一种编码。 参阅[子词正则化](https://arxiv.org/abs/1804.10959)。
:::

::: quiz
前驱链接提供什么量？

- [ ] 训练语料大小
- [x] 所选路径使用的前一个边界
- [ ] 所有路径的概率和
::: solution
链接指明进入当前边界的边，从而允许回溯。
:::
:::

::: summary
- 把片段表示成正向边。
- 简单递推使用固定可加代价。
- 保存选择以便还原。
- 检查平局、终点不可达及上下文依赖。
:::

## 习题 {#exercises}

::: exercise {#try-segment-1 level=1 check="9"}
八字母字符串含两端共几个边界？
::: solution
八段对应九个边界。
:::
:::

::: exercise {#try-segment-2 level=1 check="5"}
图中有几条合法路径？
::: solution
两半组合四条，加整词一条得五。
:::
:::

::: exercise {#try-segment-3 level=1 check="6"}
默认最低价多少？
::: solution
`dock` 与 `side` 各三，共六。
:::
:::

::: exercise {#try-segment-4 level=2 check="3"}
设置 4 和 7 时几条最优路径？
::: solution
两个前缀选择加整词边，共三条。
:::
:::

::: exercise {#try-segment-5 level=2 check="4"}
`dock` 代价设八。长四的最便宜前缀花多少？
::: solution
`do`、`ck` 各二，共四。
:::
:::

::: exercise {#try-segment-6 level=2}
为何排除零长度片段？
::: solution
它会形成边界到自身的边。简单正向递推就会依赖正在计算的状态本身。
:::
:::

::: exercise {#try-segment-7 level=3}
怎样不用逐条保存就统计全部最优编码？
::: solution
每个边界保存路径数，零位置初值一。严格改善时将计数替换为前驱计数，平局时加上该计数。忽略不可达前驱。
:::
:::

::: exercise {#try-segment-8 level=3}
建好含 $E$ 条边、$n+1$ 个顶点的格图后，时间代价多少？
::: solution
每个顶点和每条入边访问一次。算术耗时固定时，前向遍历需要 $O(n+E)$ 时间。产生候选边和比较文本的代价另计。
:::
:::
