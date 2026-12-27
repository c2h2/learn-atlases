首词总是 `ferry`。下一个可能是 `amber`、`blue`、`jade` 或 `red`。之后是港口、时间和泊位号。在首次颜色之后相隔七个位置，模型读到 `flag`。此时它的任务是预测先前见过的颜色。我们可将这项特定能力与必须预测的其他词分开检验。

打开上方 CPU 项目，训练前先检查初始预测。浏览器与 Python 实现采用相同的模拟简报。本章通过枚举构建语料。使用人工语法，便可逐条核算样本、每条留出航线和各个预测目标。

## 读一条完整样本 {#section-1}

::: definition 港口语法 {#reports-1}
从零至五各选一个港口 $p$ 和泊位 $s$，再从零至三各选一个时段与颜色。将对应词放入固定框架，同一颜色插入两次。加入起始与结束标记。七个固定符号与二十个字段词合成含 27 个不同词元的词表。
:::

`<bos> ferry blue via south at dawn post three flag blue <eos>`

::: example 转换索引 {#ex-reports-1}
示例调用 `report(2, 2, 0, 1)`。为何泊位编号为二却出现 `three`？
::: solution
函数在港口、泊位、时段和颜色列表内采用从零开始的索引。泊位索引二选中第三个词 `three`。最终词表编号又不同。`three` 的词表编号为 23，出现在序列位置八，由模型第七行预测。
:::
:::

::: definition 移位目标 {#reports-2}
含首尾标记时，一条简报有十二个词元。输入包含位置零至十。目标第 $i$ 行存位置 $i+1$ 的词元。损失平均每条简报的十一个预测误差。在因果掩码下，第九行可看到位置二的早期颜色和位置九的 `flag`，而位置十重复的答案被隐藏。
:::

::: example 统计每次更新的预测 {#ex-reports-2}
一次更新有放回抽取 24 条简报。用了多少监督预测，其中多少问重复颜色？
::: solution
共有 $24\times11=264$ 个目标。恰有 24 个问重复颜色，每次抽取一条就有一个，即使两次抽到相同行也一样。故复制任务占训练均值各项的十一分之一。
:::
:::

## 生成变体前先留出组合 {#section-2}

::: theorem 均衡航线划分 {#reports-3}
按余数 $(p+s)\bmod6$ 为整条航线 $(p,s)$ 分配集合。余数零至三是训练，四是验证，五是保留测试。每个单独的港口和泊位都在每个集合中出现，一条航线却绝不跨两个集合。
:::

::: proof
固定一个港口。将该港口编号按模六加到六个泊位编号上，会给出六个编号的一种排列，故每个余数恰好出现一次。港口有六种选择，每个余数便有六条航线。由对称性，固定泊位时覆盖相同。每条航线允许四种时段和四种颜色。十六种变体都继承同一划分，因为这两个字段均未参与余数规则。
:::

$$
\begin{gathered}N_{\rm train}=4\cdot6\cdot16=384,\\[3pt] N_{\rm valid}=N_{\rm test}=6\cdot16=96.\end{gathered}
$$

::: example 移动一个泊位 {#ex-reports-3}
固定港口二。比较泊位编号一、二与三。工作坊的颜色探针用哪条航线？
::: solution
余数为三、四、五。航线依次属于训练、验证、测试。颜色探针采用泊位二的黎明样本。本章实验起初在泊位三，向左移动一格即可查看工作坊航线。
:::
:::

::: widget reports
port: 2
post: 3
colour: 1
caption: 保持初始港口与泊位，在四种旗色编号间切换。打印出的两个颜色词应始终一致，划分不变。改为扫描泊位编号，数本行有几格属于训练，再在另一列核验推导。
:::

## 审计生成的数组 {#section-3}

::: application 用 Python 枚举全部简报
在解压后的示例目录中与 `harbour.py` 一起运行。检查词元位置四和八构成的航线对，测试互斥性，并逐行核对先前与重复的颜色。此审计无须训练。
:::

```python
import harbour as hb
from collections import Counter
parts = hb.datasets()
seen_routes = set()
for name, rows in parts.items():
    routes = Counter(map(tuple, rows[:, [4,8]]))
    assert seen_routes.isdisjoint(routes)
    seen_routes.update(routes)
    assert set(routes.values()) == {16}
    assert (rows[:,2] == rows[:,10]).all()
    print(name, rows.shape, len(routes), rows[:,1:].size)
assert len(seen_routes) == 36
print(" ".join(hb.WORDS[j] for j in hb.report(2,2,0,1)))
```

训练数组形状 $(384,12)$，有 4,224 个移位目标。验证与测试各有 1,056 个目标。这段代码核查测试输入的设计，没有按测试性能选择检查点。

::: example 推导语法基准 {#ex-reports-4}
若从 384 条训练可能中均匀抽一条，已知此分布的预测器每目标理想期望负对数概率是多少？
::: solution
每条完整简报概率为 $1/384$。沿正确条件概率相乘得此数。负对数概率之和期望为 $\ln384$ 纳特，除十一后每目标约 0.541。此基准依赖所述分布。
:::
:::

::: warning
把未见航线概率全部置零的预测器可能在训练分布上最优，却在留出航线上表现很差。固定语法让字段重组泛化可测，但不检验新词、自由句法或关于港口的事实知识。
:::

::: history 刻意缩小语言环境（2023 年）
TinyStories 研究考察简化文本与小模型能力的关系。港口任务进一步缩小语言范围，使用可以完整枚举的语法。 参阅[小故事与小型语言模型](https://arxiv.org/abs/2305.07759)。
:::

::: quiz
此划分确切留出了什么？

- [ ] 港口词 `south` 的每次出现
- [ ] 颜色词 `blue` 的每次出现
- [x] 特定有序港口与泊位组合
::: solution
模运算规则按组合分组。每个单独字段值在各集合中都有出现。
:::
:::

::: summary
- 枚举所有字段与标记。
- 按位置核对各目标移位。
- 扩展时间与颜色前先分航线。
- 说明划分可测什么。
:::

## 习题 {#exercises}

::: exercise {#try-reports-1 level=1 check="36"}
有多少种港口和泊位对？
::: solution
六港口乘六泊位得 36。
:::
:::

::: exercise {#try-reports-2 level=1 check="16"}
一条航线有几条简报？
::: solution
四时段乘四颜色得十六。
:::
:::

::: exercise {#try-reports-3 level=1 check="576"}
总共生成几条简报？
::: solution
36 乘十六得 576。
:::
:::

::: exercise {#try-reports-4 level=2 check="4224"}
完整枚举一次有几个训练目标？
::: solution
384 乘十一得 4,224。
:::
:::

::: exercise {#try-reports-5 level=2 check="9"}
从零编号的哪一查询行预测第二个颜色？
::: solution
答案位于位置十，因此第九行预测它。
:::
:::

::: exercise {#try-reports-6 level=2}
为何随机按简报划分不适合此问题？
::: solution
同一航线不同时段或颜色可能同时进入训练与评估。留出简报可能不需要任何新航线组合。
:::
:::

::: exercise {#try-reports-7 level=3}
固定港口时推导可能训练泊位数及其均匀条件熵，单位为纳特。
::: hint
利用四个训练余数。
:::
::: solution
恰有四个泊位编号产生这些余数。在均匀训练简报中，给定港口后每个概率四分之一，条件熵为 $\ln4$。
:::
:::

::: exercise {#try-reports-8 level=3}
如何划分才能针对颜色提出另一种更难的问题？
::: solution
留出包含某个特定颜色的所有简报，并定义如何提供它的词表项。这样就没有训练例教授该颜色的输入或输出用法。它评价未见值的行为，不能再单独检验已知航线字段的重组。
:::
:::
