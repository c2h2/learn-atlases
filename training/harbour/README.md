# Harbour reports · 港口简报

This is the complete project for the [LLM Training Atlas](https://f.g77k.com/a/training/workshop.php?lang=en). The only third-party dependency is NumPy. All 576 reports are generated locally. The one-block causal Transformer has 3,136 learned numbers and trains on a CPU. Run the commands below from the extracted folder. If your Python command is `python3`, substitute it throughout.

这是[大语言模型训练图谱](https://f.g77k.com/a/training/workshop.php?lang=zh)的完整配套项目。唯一的第三方依赖是 NumPy，全部 576 条简报都在本地生成。单块因果 Transformer 共有 3,136 个可学习参数，在 CPU 上即可训练。解压后在本目录中运行以下命令。如果电脑上使用的是 `python3`，请把命令中的 `python` 一并换成它。

## Try both runs · 比较两次运行

Use Python 3.10 or later with NumPy in your normal Python environment. If NumPy is missing, install it with `python -m pip install numpy`. The reference runs used Python 3.14.4 and NumPy 2.5.5. A different build, BLAS library or processor may change the last digits. Choose a fresh filename for every log and checkpoint you want to keep.

请在常用 Python 环境中使用 Python 3.10 或更新版本以及 NumPy。若未安装 NumPy，可运行 `python -m pip install numpy`。参考运行使用 Python 3.14.4 与 NumPy 2.5.5。编译版本、线性代数库或处理器不同，末位数字可能发生变化。需要保留的日志和检查点请分别取新文件名。

```sh
python -m unittest -v
python harbour.py --log full.json
python harbour.py --small --log small.json
python harbour.py --steps 80 --save after80.npz
python harbour.py --resume after80.npz --steps 240 --log restarted.json
```

The tests check all twelve parameter arrays by central differences, future masking, row sums, split integrity, a short learning run and exact same-environment recovery. Compare the final measurements in the full and restarted runs. A restart log begins at the saved update. The scheduler in this project is a constant rate. Batch indices are generated from the seed and indexed by completed update number. The checkpoint includes the row order, seed, update count, rate, parameters and both Adam moments. Keep the code, NumPy version and settings fixed for a replay.

测试覆盖全部十二组参数的中心差分、未来位置遮蔽、概率行和、划分完整性、短程学习与同环境精确恢复。比较完整运行和重启运行的最终读数。重启日志从已保存的更新步开始。本项目使用固定学习率，批次索引由种子生成，按已完成的更新步数定位。检查点保存行序、种子、更新计数、学习率、模型参数与 Adam 两组矩。重放时请保持代码、NumPy 版本与设置一致。

## What is being predicted? · 预测什么？

```text
0      1     2    3   4     5  6    7    8     9    10   11
<bos>  ferry blue via south at dawn post three flag blue <eos>
```

An input has 11 positions. Row zero predicts `ferry`. Row 9 sees `flag` and predicts a colour. It cannot see the answer at position 10. Row 10 predicts the end marker. The flag repeats the earlier colour. Each example supplies 11 categorical targets and contributes a mean negative log probability in natural units. The accuracy column tests the top choice at row 9 over the entire 27-word vocabulary.

输入有 11 个位置。第 0 行预测 `ferry`，第 9 行看到 `flag` 并预测颜色，看不到第 10 个位置的答案。第 10 行预测结束标记。旗色重复前文的颜色。每条样本提供 11 个分类目标，损失为以自然对数计算的平均负对数概率。准确率栏检查第 9 行在全部 27 个词中得分最高的词。

- 6 ports × 6 posts × 4 times × 4 colours. Port and post IDs start at 0. Compute `(port + post) % 6` to assign a route. Residues 0–3 train the model, 4 validates it, 5 is reserved for the final test.
- 6 个港口 × 6 个泊位 × 4 个时段 × 4 种颜色。港口和泊位从 0 编号。用 `(港口编号 + 泊位编号) % 6` 分配航线。余数 0 至 3 用于训练，4 用于验证，5 留到最后测试。
- Compare both curves at updates 80 and 240. Which run best predicts the whole report? Which words can the grammar predict perfectly? Which remain uncertain?
- 比较第 80 与第 240 步的两组曲线。哪种训练更能预测整份简报？哪些词可以根据语法准确预测，哪些仍不确定？

## Test once the plan is fixed · 固定方案后再测试

```sh
python harbour.py --test --log final.json
```

The published final-run protocol uses 240 updates at 0.009 with seed 17, two heads, learned positions, pre-RMSNorm and a tanh feed-forward layer. Each update samples 24 reports with replacement. In the full run the final flag predictor scores 96/96 on the reserved routes. A bigram table that chooses the most frequent follower of `flag` with a fixed tie break scores 24/96. Test routes are new combinations of known words. This checks a narrow copying skill within a fixed grammar. The test set has now been inspected. For a new selection experiment, plan independent groups and keep the new final results out of tuning.

公开的最终实验方案使用 240 次更新，学习率为 0.009，种子为 17。模型有两个注意力头、可学习位置、前置均方根归一化和双曲正切前馈层。每步有放回抽取 24 条简报。完整训练的最终模型在保留航线上的旗色得分为 96/96。一个只看 `flag` 之后最高频词、平局时按固定规则选择的二元表得分为 24/96。测试航线是已知词的新组合，只检验固定语法内的一项复制技能。这套测试结果已公开。重新做模型选择实验时，应预先设计独立的分组并封存新的最终测试结果。

The file `measurements.json` contains the reference curves, attention and probability probes, and route counts. Running `python record.py` writes a fresh copy in the current directory and produces `session.json`, the starting arrays and batches used by the in-browser trainer. Inspect `run` and `update` in `harbour.py` to follow every operation.

文件 `measurements.json` 记录了参考曲线、注意力与概率探针以及航线计数。运行 `python record.py` 会在当前目录重新写入该文件，并生成供浏览器训练使用的初始数组与批次文件 `session.json`。打开 `harbour.py` 中的 `run` 和 `update` 即可逐项跟踪计算。

## Inspect the changing predictions · 检查预测如何变化

A low average loss can hide a difficult target. In each observation, `position` gives eleven mean negative log probabilities in the same order as the input rows. Select row 7 in the browser to compare the train and validation losses for predicting a post number, then select row 9 for the repeated colour. After training, use the slider to inspect step 80 and step 240 without changing any weights.

低平均损失可能掩盖单个困难目标。每条观测中的 `position` 按输入行顺序列出十一个平均负对数概率。在浏览器选择第 7 行比较预测泊位号的训练与验证损失，再选第 9 行查看重复旗色。训练结束后用滑块检查第 80 步与第 240 步，权重保持不变。

`head_probe(w, rows, muted=(1,))` returns the 27 probabilities at row 9 with the eight output channels of head 1 removed. The other choices are `()`, `(0,)` and `(0, 1)`. In the saved measurements, `head_probes` is indexed by removal choice (neither head removed, remove 0, remove 1, remove both), input colour ID and output word ID. The training algorithm never removes heads. The browser JSON includes that same probe for each saved update, keyed by `muted_heads` and `words`.

`head_probe(w, rows, muted=(1,))` 将头 1 的八个输出通道去掉，返回第 9 行的 27 个概率。其他选择为 `()`、`(0,)` 与 `(0, 1)`。测量文件中的 `head_probes` 按移除方案（都保留、去掉 0、去掉 1、全去掉）、输入旗色编号和输出词编号索引。训练算法从不移除注意力头。浏览器导出的 JSON 在每个测量步都提供同一组探针，可用 `muted_heads` 和 `words` 查找。

