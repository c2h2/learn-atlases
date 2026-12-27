港务部门有一叠只包含四种单词的单据。读者已经认识单个字母。选哪些较长片段，可以让这叠单据用更少的符号表示？试着选一对高频符号，重写整叠材料，再问同一个问题。观察每次决定如何改变下一轮的候选项。

我们使用 ASCII 词 `port`、`ports`、`fort` 和 `sort`。每个字母占一字节，最初的字母对与字节对因此一致。本练习将每个词独立处理，不加结束标记。实际分词器对边界、空白和初始字母表可以有不同选择。

## 按当前表示统计出现次数 {#section-1}

::: definition 加权对计数 {#merges-1}
**对计数**是两个当前符号依次相邻出现的次数。某个词型出现 $f$ 次，该词内每个相邻位置就计 $f$ 次。重复词型可以只存一份，另附频数。
:::

::: example 解决第一次平局 {#ex-merges-1}
额外加入两个 `port` 后，按词表顺序频数为 4、3、2、1。实验中哪对获胜？
::: solution
每个词都有 `o r` 与 `r t`，两者计数都为十。实验按配对标签的字典升序处理平局，选 `o r`。竞争者 `p o` 只在前两种词中出现，得七。
:::
:::

::: definition 有序合并规则 {#merges-2}
一次**合并**创建一个新符号，表示所选相邻对的拼接。从左往右替换匹配对，同一轮内每次出现不能重复使用。按学习顺序保存规则。后来的规则可能用到前面创建的符号。
:::

::: example 重新计数 {#ex-merges-2}
前两次合并后 `ports` 表示为何？为何不能再用 `r t` 的旧计数？
::: solution
先得到 `p or t s`。字母 `r` 已在更大符号内部，旧相邻对消失。新对 `or t` 在整叠材料中出现十次，赢得下一轮。复数变成 `p ort s`。
:::
:::

## 追踪节省的工作量 {#section-2}

::: theorem 精确长度减少量 {#merges-3}
对频数为 $f_j$ 的词型 $j$，令 $m_j$ 为一轮实际完成的无重叠替换次数。加权总符号数减少 $\sum_j f_jm_j$。原始配对计数可能大于这一节省量。
:::

::: proof
每次替换消耗两个当前符号、输出一个，恰好省一个位置。不相交的替换没有共享位置，因此节省量可相加。再乘频数，就计入了一个已存词型代表的所有实际副本。
:::

::: example 核查三轮 {#ex-merges-3}
初始材料用 $4(4)+3(5)+2(4)+1(4)=43$ 个符号。三轮后剩多少？
::: solution
前两轮各省十。第三轮在前两个词型合并 `p ort`，省七。剩余 $43-10-10-7=16$。四个单符号 port，三个双符号复数，两个双符号 fort，一个双符号 sort。
:::
:::

::: widget merges
rounds: 3
copies: 2
caption: 额外副本设二，从零逐步调到三轮。核对各轮总量。继续把请求合并数加到八，对照实际执行次数。把额外副本设零，先预测哪些计数改变，再看各词行。
:::

::: application 用 Python 学习规则
为每个词存一个词元列表，每轮扫描所有相邻对。排序键先用计数的负值，再用配对本身。应用规则后拼回各表示，检查仍能还原原词。
:::

```python
from collections import Counter
freq = {"port":4, "ports":3, "fort":2, "sort":1}
pieces = {w:list(w) for w in freq}
for step in range(8):
    counts = Counter()
    for w, xs in pieces.items():
        for pair in zip(xs, xs[1:]):
            counts[pair] += freq[w]
    if not counts:
        break
    pick = min(counts, key=lambda k: (-counts[k], k))
    for w, xs in pieces.items():
        out, i = [], 0
        while i < len(xs):
            size = 2 if tuple(xs[i:i+2]) == pick else 1
            out.append("".join(xs[i:i+size]))
            i += size
        assert "".join(out) == w
        pieces[w] = out
    print(pick, sum(freq[w]*len(pieces[w]) for w in freq))
```

循环在六条有效规则后结束，因为此时每个词已是单个符号。若要再减少，就得改变边界策略。初始字母表和规则列表共同决定可表示哪些字符串及如何表示。

## 测试易出问题的连续字母 {#section-3}

::: example 三个相邻副本 {#ex-merges-4}
`a a a` 中能数出几对 `a a`，能替换几次？
::: solution
有两对，从位置零和一开始，共用中间符号。从左至右产生 `aa a`，只节省一个位置。若报告省了两个，长度台账就对不上。
:::
:::

::: warning
在评测文本上学习规则会让它的频率影响表示。比较前冻结词表和合并顺序。推理时保持相同的规范化和边界策略。每步贪心选择无法保证固定规则数下全局切分最短。
:::

::: history 用子词合并处理低频词（2015 年）
森里希、哈多和伯奇把字节对编码用于神经翻译的子词切分。合并规则使模型得以用已知片段组成不常见的词。 参阅[用子词处理神经翻译中的低频词](https://arxiv.org/abs/1508.07909)。
:::

::: quiz
合并 `o r` 后，`fort` 中必须新统计哪个候选对？

- [ ] `o r`
- [ ] `r t`
- [x] `or t`
::: solution
当前表示为 `f or t`，相邻关系由当前符号决定。
:::
:::

::: summary
- 按词频给配对加权。
- 指定平局处理与词边界。
- 每轮后重数。
- 同时验证还原和实际长度节省。
:::

## 习题 {#exercises}

::: exercise {#try-merges-1 level=1 check="10"}
默认设置共有多少次单词出现？
::: solution
四、三、二、一相加为十。
:::
:::

::: exercise {#try-merges-2 level=1 check="7"}
默认最初有几个 `p o`？
::: solution
两个适用词型频数四与三，共七。
:::
:::

::: exercise {#try-merges-3 level=1 check="33"}
第一轮后加权长度是多少？
::: solution
43 减十得 33。
:::
:::

::: exercise {#try-merges-4 level=2 check="16"}
默认三轮后还剩几个符号？
::: solution
从 43 减十、十和七，得十六。
:::
:::

::: exercise {#try-merges-5 level=2 check="2"}
五个相同字母排成一串，一轮合并相邻副本可替换几次？
::: solution
取两对不相交配对，第五个字母落单，替换两次。
:::
:::

::: exercise {#try-merges-6 level=2}
为何带频数存词，不把每个副本都存一遍？
::: solution
相同出现对计数的贡献是线性的。相乘即可复现相同配对直方图，减少重复扫描。
:::
:::

::: exercise {#try-merges-7 level=3}
用实验学出的六条规则编码 `forts`。假设所有输入字母都已知。
::: hint
按学习顺序执行规则。
:::
::: solution
前两条创建 `ort`。两条 port 规则都不适用于 f 开头。fort 规则得到 `fort s`，没有规则再连接末对。
:::
:::

::: exercise {#try-merges-8 level=3}
提出一个针对平局处理变更的回归测试。
::: solution
保留 `o r` 与 `r t` 计数相同的语料，存预期首对并记录中间词元序列。即使中间编号全变，只比较最终解码文本也可能通过。
:::
:::
