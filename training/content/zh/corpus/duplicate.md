两份快讯分别写着“the red boat waits at pier two in fog”和“the tan boat waits at pier two in fog”。只差一个词。若任务是预测下个短语，两者提供的观测几乎相同。若任务是寻找红船，颜色变化就很重要。重复检测器应该向核查者提供重叠程度及其位置的证据。

先用空格分隔的小写单词，同时保留原文以便检查。本章在小窗口内判断是否完全相等。从文本到最终分数之间没有学习出的表示或外部服务。你可以在纸上还原整个比较。

## 滑动定宽窗口 {#section-1}

::: definition 连续词片段 {#duplicate-1}
宽度为 $k$ 的**连续词片段**由相邻 $k$ 个单词组成。窗口每次移动一个词。长度为 $n$ 的简报提供 $\max(0,n-k+1)$ 个窗口。将片段收进集合会舍弃重复出现的次数与开始位置。
:::

::: example 标出受影响窗口 {#ex-duplicate-1}
宽度取二。把 red 换成 tan 后，第一份快讯的哪些窗口在第二份中消失？
::: solution
`the red` 与 `red boat` 消失，替换为 `the tan` 与 `tan boat`。其余六对共享，从 `boat waits` 到 `in fog`。每份简报都有八种不同词对。
:::
:::

::: definition 杰卡德相似度 {#duplicate-2}
对并集非空的片段集合 $A$ 和 $B$，**杰卡德相似度**是并集中同时出现在两者里的不同片段比例。值为一表示集合相同。保存数值时也保留共同窗口作为证据。
:::

$$
J(A,B)=\frac{\lvert A\cap B\rvert}{\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert}.
$$

::: example 在边界作决定 {#ex-duplicate-2}
宽度二、阈值 60% 时，会标记这两份快讯吗？
::: solution
并集有 $8+8-6=10$ 对，其中六对共有，所以 $J=6/10=0.6$。实验把等于阈值也标记。若要求严格大于，此对会进入不同流程。
:::
:::

## 量化一次修改的影响 {#section-2}

::: theorem 受影响窗口的上界 {#duplicate-3}
修改从零编号的第 $j$ 个词，最多影响 $k$ 个宽为 $k$ 的窗口。在 $1\le k\le n$ 时，受影响窗口的有效起点从 $\max(0,j-k+1)$ 到 $\min(j,n-k)$，包含两端。
:::

::: proof
起点为 $i$ 的窗口包含被改词，当且仅当 $i\le j\le i+k-1$。解出 $i$，在裁去边界前有 $k$ 个可行整数。与零到 $n-k$ 的合法起点求交。靠近首尾词时交集变小。
:::

::: widget duplicate
width: 2
edits: 1
threshold: 60
caption: 替换词数保持一，阈值保持 60%。比较宽度一、二、三。数出碰到改动词的橙色条。再用宽度二替换两个词。先核对共享窗口数，再读相似度。只改阈值，观察哪些量不变。
:::

::: example 改变边界词 {#ex-duplicate-3}
宽度三时，比较替换首词与第二词。假设改变的窗口都是新的，各简报内部的窗口互不相同。
::: solution
共有七个窗口。首词只影响一个，因此 $J=6/8=0.75$。第二词影响两个，得 $J=5/9$，约 0.556。仅凭改动词数无法预测分数。
:::
:::

::: application 用 Python 打印差异
构造元组集合，明确单词边界。打印五种宽度下的计数，检查从首份简报移除的词对。用断言把代码与手算联系起来。
:::

```python
def shingles(text, k):
    words = text.split()
    return {tuple(words[i:i+k]) for i in range(len(words)-k+1)}
a = "the red boat waits at pier two in fog"
b = a.replace("red", "tan")
for k in range(1, 6):
    x, y = shingles(a, k), shingles(b, k)
    common, union = len(x & y), len(x | y)
    print(k, common, union, round(common/union, 4))
    if k == 2:
        assert (common, union) == (6, 10)
        print(sorted(x-y))
```

排序可让不同 Python 会话得到稳定的解释。试试整条简报都用同一个词。此时集合大小会远小于窗口数。如果核查者需要定位每处匹配，另存位置列表。

## 从一对文档到处置决定 {#section-3}

::: example 沿链追踪 {#ex-duplicate-4}
三份文档的特征集为 $\{a,b\}$、$\{a,b,c\}$ 与 $\{b,c\}$。核查者把相似度至少 0.6 的配对分组。两端也一定达到阈值吗？
::: solution
相邻相似度都是 $2/3$，两端三个特征中只共享 $b$，得到 $1/3$。把连通链分在一起可避免同族跨集，但有可能合并不同材料。删除代表文档前要核查两端。
:::
:::

::: application 检查重复页脚有多长
假设每份简报正文贡献八个不同的词对，标准页脚另有相同的十二个词对。两篇正文之间没有共同词对，也都不与页脚重合。两份集合交集有十二项，并集有 28 项。若阈值是 0.4，仅凭页脚就能把它们连在一起。标出模板区间，排除它后再比一次，记录比值从 $12/28$ 降至零的变化。
:::

::: warning
两篇文本都短于窗口时并集为空。应交给事先说明的短文本规则。还要检查共同套话与局部复制段落，前者会夸大全文分数，后者的重叠可能被全文分数掩盖。
:::

::: history 长段重复内容（2021 年）
李等人在文档和子串两个尺度上研究重复问题，实验把重复现象与记忆、评测材料混入训练集联系起来。 参阅[去重与语言模型质量](https://arxiv.org/abs/2107.06499)。
:::

::: quiz
检测器报告宽度一的集合相同。能推出什么？

- [ ] 两篇文本长度相同。
- [ ] 单词次序相同。
- [x] 两篇文本中的单词经过归一化和去重后，所得集合相同。
::: solution
集合成员不记录顺序和出现次数。重复一个词也可以不改变集合。
:::
:::

::: summary
- 注明归一化方法与窗口宽度。
- 统计不同的共享特征与并集特征。
- 检查分数背后的具体位置。
- 区分划分时分组与决定删除什么。
:::

## 习题 {#exercises}

::: exercise {#try-duplicate-1 level=1 check="8"}
九个词有几个宽度二窗口？
::: solution
起点有 $9-2+1=8$ 个。
:::
:::

::: exercise {#try-duplicate-2 level=1 check="7"}
九个词有几个宽度三窗口？
::: solution
九减二得七。
:::
:::

::: exercise {#try-duplicate-3 level=1 check="1"}
九词简报有几个宽度三窗口含末词？
::: solution
只有最后一个窗口以它结尾，所以为一。
:::
:::

::: exercise {#try-duplicate-4 level=2 check="3/5"}
两集合各八项，共六项。求杰卡德相似度。
::: solution
并集十项，六除十得 0.6。
:::
:::

::: exercise {#try-duplicate-5 level=2 check="4"}
实验宽度二时，替换 red 和 two 后还剩几对共享词对？
::: solution
每项改变各影响两个不同窗口。原有八个还剩四个。
:::
:::

::: exercise {#try-duplicate-6 level=2}
给出词集合相同、计数不同的两个序列。
::: solution
`red blue` 与 `red red blue` 都只含红和蓝两种词，长度不同。
:::
:::

::: exercise {#try-duplicate-7 level=3}
短答案被复制进长得多的文档。提出另一种重叠度量。
::: solution
在短答案片段数非零时，用共享片段数除以短答案片段数。即使全文杰卡德很小，这种有向包含率也能达到一。
:::
:::

::: exercise {#try-duplicate-8 level=3}
按归一化形式比较后为何保留原始大小写与标点？
::: solution
归一化可能把不同名称、标识或表达式变成同一序列。核查者需要原始语境判断共享证据是否有意义，以及是否应排除某份文本。
:::
:::
