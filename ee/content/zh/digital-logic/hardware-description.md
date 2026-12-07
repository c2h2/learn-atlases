到目前为止，本课程中的每个设计都是手工绘制的：真值表、卡诺图、状态表、门级原理图。这对几十个门是可行的。一块现代芯片有数十亿个晶体管，一个学生项目的FPGA设计也可能有数万个LUT。在这样的规模上，设计者用文本、用**硬件描述语言**（HDL）来**描述**硬件，而把翻译成门电路的工作交给软件：**仿真器**执行描述以检查其行为，**综合**工具把它映射到单元库或FPGA资源上。然后**静态时序分析器**对照时钟检查每一条路径，所用的正是[[digital-logic/latches-flip-flops]]中的建立时间与保持时间约束。

本章介绍使用最广泛的HDL——Verilog——中可以综合为硬件的那个子集；说明前几章的模块如何用它编写；解释仿真与综合如何以不同方式解读同一段文本；发展静态时序分析；并汇集使大型设计得以工作的同步设计实践规则。另一种主要的HDL——VHDL——用更严格、更冗长的语法表达同样的思想；SystemVerilog（IEEE 1800，已吸收了Verilog）增加了用于验证的特性。在所有这些语言中，关键思想都是相同的：**你是在描述硬件，而不是在编写程序**。每一行都应对应一个你能画出来的电路。

## 模块与组合逻辑

Verilog设计的基本单位是**模块**：一个带有具名端口的块，就像一块带引脚的芯片。在模块内部，信号声明为**wire**（连线，被持续驱动）或**reg**（在过程块中赋值的变量；尽管名字如此，它不一定是寄存器）。信号可以是**向量**：`wire [7:0] a;`是一条8位总线，`a[7]`是最高有效位。

```verilog
module full_adder (
  input  wire a, b, cin,
  output wire s, cout
);
  assign s    = a ^ b ^ cin;                 // sum: parity of the three inputs
  assign cout = (a & b) | (cin & (a ^ b));   // carry: majority
endmodule
```

**连续赋值**`assign y = expression;`描述组合逻辑：只要右边的任何信号发生变化，`y`就被重新计算。运算符就是C语言中按位作用的那些：`~`（非）、`&`（与）、`|`（或）、`^`（异或），以及算术运算`+ - *`、比较`== != < >`、移位`<< >>`、拼接`{a, b}`和条件运算`s ? x : y`，后者综合为一个多路选择器。字面量带有宽度和基数：`4'b1010`、`8'hA5`、`16'd1000`。显式写出宽度可以避免一大类错误。

更大的设计通过**例化**模块并把它们连接起来构建，与在原理图上完全一样：

```verilog
module adder4 (
  input  wire [3:0] a, b,
  input  wire       cin,
  output wire [3:0] s,
  output wire       cout
);
  wire c1, c2, c3;   // internal carries
  full_adder fa0 (.a(a[0]), .b(b[0]), .cin(cin), .s(s[0]), .cout(c1));
  full_adder fa1 (.a(a[1]), .b(b[1]), .cin(c1),  .s(s[1]), .cout(c2));
  full_adder fa2 (.a(a[2]), .b(b[2]), .cin(c2),  .s(s[2]), .cout(c3));
  full_adder fa3 (.a(a[3]), .b(b[3]), .cin(c3),  .s(s[3]), .cout(cout));
endmodule
```

这就是[[digital-logic/combinational-building-blocks]]中的行波进位加法器，以**结构化**方式编写。同一个加法器也可以用**行为级**方式写成`assign {cout, s} = a + b + cin;`，此时综合工具会选择一种加法器结构——行波进位、超前进位或前缀加法器——来满足时序约束。算术运算的行为级描述几乎总是更可取：更短、更清晰，而且让工具能够优化。

### 过程式组合逻辑

更复杂的组合逻辑写在带有敏感列表`@(*)`的`always`块中，其含义是“任何输入变化时都重新求值”。在块内，`if`与`case`语句描述优先级逻辑与多路选择器：

```verilog
module mux4 (
  input  wire [1:0] sel,
  input  wire [7:0] d0, d1, d2, d3,
  output reg  [7:0] y
);
  always @(*) begin
    case (sel)
      2'd0: y = d0;
      2'd1: y = d1;
      2'd2: y = d2;
      default: y = d3;
    endcase
  end
endmodule
```

::: definition 可综合的组合always块 {#def-comb}
一个`always @(*)`块描述组合逻辑，当且仅当在穿过该块的**每一条**路径上，块中任何地方被赋值的**每一个**信号都被赋予了值，并且没有信号在赋值之前被读取。这类块中的赋值使用**阻塞**运算符`=`，它立即更新左边的值，所以后面的语句看到的是新值——就像一串门那样。
:::

如果某条路径没有给某个输出赋值，按照语言的语义，它保持原来的值——而保持一个值需要存储。于是综合工具会**推断出一个锁存器**，这几乎从来不是本意：

```verilog
always @(*) begin
  if (en) y = d;      // no else: y must hold its value when en = 0  ->  a latch
end
```

解决办法是在每条路径上给每个输出赋值，最简单的做法是在块的开头给出默认值（在`if`之前写`y = 8'd0;`），或者在每个`case`中包含`default`。

::: warning 推断出的锁存器
诸如“latch inferred for signal y”（为信号y推断出锁存器）之类的综合警告几乎总是一个错误。锁存器在其使能有效期间是透明的，所以电路的行为取决于门延迟，时序分析对它的处理不同于触发器，RTL仿真的结果也可能与门级网表不一致。要把推断出锁存器的警告当作错误对待，并在每次运行时检查综合报告中是否有这类警告。
:::

## 时序逻辑

触发器用一个由时钟沿触发的`always`块描述：

```verilog
module counter8 (
  input  wire       clk, rst, en,
  output reg  [7:0] q
);
  always @(posedge clk) begin
    if (rst)      q <= 8'd0;       // synchronous reset
    else if (en)  q <= q + 8'd1;   // count when enabled
  end                              // otherwise q holds: a register with enable
endmodule
```

在这里，在某条路径上**不**给`q`赋值恰恰是对的：在时钟控制的块中，“保持值”正是触发器所做的事。工具会构建一个8位寄存器、一个增量器，以及[[digital-logic/registers-counters#prop-synccount]]中的使能与复位多路选择器。**异步**复位的写法是把它加入敏感列表：`always @(posedge clk or posedge arst)`，并首先检测复位。

::: definition 阻塞赋值与非阻塞赋值 {#def-nonblocking}
在时钟控制的`always`块中，**非阻塞**赋值`q <= expr;`立即计算`expr`，但把对`q`的更新安排在当前仿真时间步的末尾，即由同一时钟沿触发的所有块都已计算完各自右边的值之后。因此，由同一时钟沿触发的所有非阻塞赋值读取的都是时钟沿**之前**的值，并一起更新，这正是共用一个时钟的一组触发器的行为。
:::

一旦一个寄存器驱动另一个寄存器，这种差别就很重要：

```verilog
always @(posedge clk) begin   // correct: a two-stage shift register
  q1 <= d;
  q2 <= q1;                   // reads the OLD q1
end

always @(posedge clk) begin   // wrong: q2 gets d in the same cycle
  q1 = d;
  q2 = q1;                    // reads the NEW q1; synthesis builds one register
end
```

避免麻烦的规则简单而普适：**在时钟控制的块中用`<=`，在组合块中用`=`，绝不在同一个块中混用。**

### 用Verilog编写有限状态机

推荐的风格与[[digital-logic/finite-state-machines]]的结构相对应：一个用于状态寄存器的时钟控制块，一个用于次态逻辑的组合块，以及单独的输出逻辑。下面是[[digital-logic/finite-state-machines#ex-101]]中的摩尔型101检测器：

```verilog
module detect101 (
  input  wire clk, rst, x,
  output wire z
);
  localparam S0 = 2'b00, S1 = 2'b01, S2 = 2'b10, S3 = 2'b11;
  reg [1:0] state, next;

  always @(posedge clk)              // state register
    if (rst) state <= S0;
    else     state <= next;

  always @(*) begin                  // next-state logic
    case (state)
      S0: next = x ? S1 : S0;
      S1: next = x ? S1 : S2;
      S2: next = x ? S3 : S0;
      S3: next = x ? S1 : S2;
      default: next = S0;            // safe recovery from illegal codes
    endcase
  end

  assign z = (state == S3);          // Moore output
endmodule
```

这段代码是状态表的直接转写，状态编码都有名字。综合工具会识别这种结构，可能对状态重新编码（例如在FPGA上用独热码），并化简逻辑——你根本不用画卡诺图。

::: quiz
对于8位信号`y`，哪段代码推断出触发器而没有锁存器？
- [ ] `always @(*) if (load) y = d;`
- [x] `always @(posedge clk) if (load) y <= d;`
- [ ] `always @(*) begin y = 8'd0; if (load) y <= d; end`
- [ ] `assign y = load ? d : y;`
::: solution
在时钟控制的块中，`load`为假时保持值正是带使能的寄存器所做的事，所以第二行给出八个触发器和一个多路选择器。第一行推断出锁存器（`load`为假时没有赋值）。第三行在组合块中混用了阻塞与非阻塞赋值，这是糟糕的风格，仿真结果也令人困惑。第四行是一个组合环路——`y`依赖于它自身而没有时钟——它综合为一个异步的类锁存器反馈电路，或者被拒绝。
:::
:::

## 仿真与测试平台

Verilog仿真器是**事件驱动**的：它维护一个信号发生变化的时刻队列，在每个时刻，对那些对这些变化敏感的块求值，直到不再有任何变化为止。信号是四值的：`0`、`1`、`x`（未知——例如未初始化的寄存器，或者两个冲突的驱动源）和`z`（高阻，未被驱动的三态）。传播到输出的`x`通常揭示了缺失的复位或未赋值的信号。

**测试平台**是一个没有端口的模块，它例化被测设计，产生时钟与激励，并检查输出。它使用没有硬件含义的结构——延迟`#5`、`initial`块、`$display`——而且永远不会被综合。

```verilog
module tb_detect101;
  reg  clk = 1'b0, rst = 1'b1, x = 1'b0;
  wire z;
  detect101 dut (.clk(clk), .rst(rst), .x(x), .z(z));

  always #5 clk = ~clk;              // 10 ns clock period

  reg [7:0] pattern = 8'b1010_1101;
  integer i;
  initial begin
    @(negedge clk) rst = 1'b0;       // release reset away from the active edge
    for (i = 7; i >= 0; i = i - 1) begin
      x = pattern[i];                // apply the next bit, MSB first
      @(negedge clk);                // one rising edge later, look at z
      $display("x=%b z=%b", x, z);
    end
    $finish;
  end
endmodule
```

激励在**下降**沿施加，使它在设计采样的上升沿附近保持稳定——这就是测试平台中满足建立时间与保持时间的对应做法。对于输入位$1, 0, 1, 0, 1, 1, 0, 1$，期望的输出列为$0, 0, 1, 0, 1, 0, 0, 1$：模式在第三、第五和第八位之后完成。好的测试平台会自己计算期望值（根据一个简单的参考模型）并自动比较，而不是依赖有人去读打印输出。

::: example 从Verilog到硬件 {#ex-synth}
对于下面的模块，综合工具会构建什么硬件？它含有多少个触发器？

```verilog
module edge_detect (
  input  wire clk, a,
  output wire rise
);
  reg a_d;
  always @(posedge clk) a_d <= a;
  assign rise = a & ~a_d;
endmodule
```
::: solution
时钟控制的块产生一个D触发器，存储上一个周期`a`的值。连续赋值是一个有一个输入取反的与门。所以在`a`为$1$而在上一个时钟沿为$0$的那个周期，`rise`为$1$：这是一个产生单周期脉冲的**上升沿检测器**，用一个触发器和一个门。它是米利型输出（以组合方式依赖于当前的`a`）；若`a`来自时钟域之外，它必须先经过一个同步器（[[digital-logic/latches-flip-flops#thm-mtbf]]），总共三个触发器。
:::
:::

## 静态时序分析

仿真针对你想到的测试用例检查**功能**。**静态时序分析**（STA）则把电路当作一个图，不用任何测试向量就对每一条路径检查**时序**。

::: definition 时序图、到达时间与裕量 {#def-sta}
同步电路的**时序图**对每个门输出（以及每个寄存器的输出与输入）有一个节点，从每个门输入到其输出有一条以该门延迟为权的边。路径从寄存器输出（在时钟沿之后$t_{pcq}$时发出）或原始输入开始，终止于寄存器输入或原始输出。节点的**到达时间**$AT(v)$是其信号可能稳定的最晚时刻；**要求时间**$RT(v)$是它在不违反下游建立时间约束的前提下可以稳定的最晚时刻。**裕量**为$RT(v) - AT(v)$。任何地方出现负裕量都是时序违例；**关键路径**穿过裕量最小的那些节点。
:::

::: theorem 到达时间与要求时间 {#thm-sta}
对无环时序图，到达时间满足

$$
AT(v) = \max_{u \to v}\bigl(AT(u) + d_{uv}\bigr),
$$ {#eq-at}

在寄存器输出处$AT = t_{pcq}$；要求时间满足

$$
RT(u) = \min_{u \to v}\bigl(RT(v) - d_{uv}\bigr),
$$ {#eq-rt}

在寄存器输入处$RT = T_c - t_{setup}$。两者都按拓扑顺序对节点做一遍扫描即可算出（$AT$向前，$RT$向后），所需时间与边数成正比。电路满足其建立时间约束，当且仅当每个裕量都非负。
:::

::: proof
寄存器之间的组合逻辑不含环（每个环都经过寄存器），所以该图是有向无环图，存在拓扑顺序。一个节点的信号在其最晚的输入稳定、再经过门延迟之后稳定；这就是[[#eq-at]]，而由于所有前驱在拓扑顺序中都位于$v$之前，处理$v$时它们的到达时间都已知。由归纳法，$AT(v)$是所有进入$v$的路径的路径延迟的最大值。对称地，$u$必须足够早地稳定，使每个后继都满足其自身的要求时间，这就是[[#eq-rt]]，按逆拓扑顺序计算；$RT(u)$是所有从$u$出发的路径上的最小值。寄存器输入满足建立时间当且仅当$AT \le T_c - t_{setup}$；而每个节点处$RT(v) - AT(v) \ge 0$当且仅当这在每个终点处成立，因为沿一条路径朝最坏终点方向的裕量是非增的。每条边在每遍扫描中被访问一次。
:::

保持时间分析是镜像：它使用**最小**延迟（最小延迟/contamination delay）与最早到达时间，$AT_{min}(v) = \min_u(AT_{min}(u) + d^{min}_{uv})$，并在寄存器输入处与$t_{hold}$比较。

::: widget graph
nodes: A@0,0; B@0,2; C@0,4; G1@2,1; G2@2,3; G4@4,4; G3@4,2; G5@6,3
edges: A>G1:40; B>G1:40; B>G2:60; C>G2:60; G1>G3:50; G2>G3:50; G2>G4:30; C>G4:30; G3>G5:45; G4>G5:45
algorithm: topo
caption: 下面例子的时序图。每条边带有它所进入的门的延迟（单位ps）。逐步执行拓扑排序：这就是时序分析器为计算到达时间而访问节点的顺序，每个节点都在其所有输入之后才被访问。拖动节点可以整理图形。
:::

::: example 一次静态时序分析 {#ex-sta}
寄存器以$t_{pcq} = 50\,\mathrm{ps}$驱动信号$A$、$B$、$C$。门$G_1$（输入$A, B$）延迟为$40\,\mathrm{ps}$，$G_2$（$B, C$）为$60\,\mathrm{ps}$，$G_3$（$G_1, G_2$）为$50\,\mathrm{ps}$，$G_4$（$G_2, C$）为$30\,\mathrm{ps}$，$G_5$（$G_3, G_4$）为$45\,\mathrm{ps}$；$G_5$驱动一个$t_{setup} = 30\,\mathrm{ps}$的寄存器。时钟周期为$250\,\mathrm{ps}$。求全部到达时间、要求时间与裕量，以及关键路径。
::: solution
**到达时间**（向前，[[#eq-at]]）：$AT(A) = AT(B) = AT(C) = 50$。$AT(G_1) = 50 + 40 = 90$；$AT(G_2) = 50 + 60 = 110$；$AT(G_3) = \max(90, 110) + 50 = 160$；$AT(G_4) = \max(110, 50) + 30 = 140$；$AT(G_5) = \max(160, 140) + 45 = 205\,\mathrm{ps}$。

**要求时间**（向后，[[#eq-rt]]）：$RT(G_5) = 250 - 30 = 220$。$RT(G_3) = RT(G_4) = 220 - 45 = 175$。$RT(G_1) = 175 - 50 = 125$；$RT(G_2) = \min(175 - 50, 175 - 30) = 125$。$RT(A) = 125 - 40 = 85$；$RT(B) = \min(125 - 40, 125 - 60) = 65$；$RT(C) = \min(125 - 60, 175 - 30) = 65$。

**裕量**（$RT - AT$）：$A$：$35$；$B$：$15$；$C$：$15$；$G_1$：$35$；$G_2$：$15$；$G_3$：$15$；$G_4$：$35$；$G_5$：$15\,\mathrm{ps}$。

所有裕量都为正，所以时序满足，并有$15\,\mathrm{ps}$余量。关键路径是裕量最小的链，$B$（或$C$）$\to G_2 \to G_3 \to G_5$，延迟为$50 + 60 + 50 + 45 = 205\,\mathrm{ps}$；最小时钟周期为$205 + 30 = 235\,\mathrm{ps}$。加快$G_1$或$G_4$毫无收益。
:::
:::

时序分析器还需要被告知哪些**不**必检查。**伪路径**是一条结构上存在、却永远不会被激活的路径（例如穿过两个选择信号互斥的多路选择器）；**多周期路径**是其结果每隔两三个周期才被采样一次的路径。这些**时序例外**连同时钟定义与输入/输出延迟，都是设计约束的一部分，而错误的例外正是芯片通过STA却在实验室中失效的经典原因。

::: widget plot
f: 1/x - D
x: 0.3, 3
y: -0.8, 2.5
sliders: D=0.69:0.2:1.5:0.01
hlines: 0
labels: \text{裕量 } T_c - (t_{pcq} + t_{pd} + t_{setup}) \text{（ns）}
caption: 关键路径的建立时间裕量随时钟频率（单位GHz）的变化，路径延迟$D = t_{pcq} + t_{pd} + t_{setup}$以纳秒计。裕量按$1/f$下降，在$f_{max} = 1/D$处穿过零；当$D = 0.69\,\mathrm{ns}$（[[digital-logic/latches-flip-flops#ex-timing]]中的路径）时，它是$1.45\,\mathrm{GHz}$。把鼠标悬停在给定的目标频率上，可以读出裕量。
:::

::: example 用流水线满足时序 {#ex-pipeline}
一块组合逻辑在两个寄存器之间有$t_{pd} = 1.2\,\mathrm{ns}$，寄存器的$t_{pcq} + t_{setup} = 0.1\,\mathrm{ns}$。目标时钟为$1\,\mathrm{GHz}$。这块逻辑可以用一个寄存器拆分为$0.7\,\mathrm{ns}$与$0.5\,\mathrm{ns}$两部分。比较拆分前后的最高频率、延迟与吞吐率。
::: solution
**拆分前：** $T_c \ge 1.2 + 0.1 = 1.3\,\mathrm{ns}$，$f_{max} = 769\,\mathrm{MHz}$：在$1\,\mathrm{GHz}$下的裕量为$1.0 - 1.3 = -0.3\,\mathrm{ns}$，违例。延迟：一个$1.3\,\mathrm{ns}$的周期。

**拆分后：** 两级分别需要$0.7 + 0.1 = 0.8\,\mathrm{ns}$与$0.5 + 0.1 = 0.6\,\mathrm{ns}$；较慢的一级决定$T_c \ge 0.8\,\mathrm{ns}$，$f_{max} = 1.25\,\mathrm{GHz}$，$1\,\mathrm{GHz}$的目标得以满足，并有$0.2\,\mathrm{ns}$的裕量。延迟：两个周期，在$1\,\mathrm{GHz}$下为$2\,\mathrm{ns}$——比之前更长。吞吐率：每周期一个结果，每秒$10^9$个，而之前至多$7.7\times10^8$个。

流水线以延迟（以及一个寄存器的面积与功耗）换取吞吐率。不平衡的拆分会浪费一部分收益：完美地拆分为$0.6 + 0.6$将允许$T_c = 0.7\,\mathrm{ns}$。
:::
:::

## 同步设计实践

静态时序分析、综合与仿真都建立在一些假设之上。遵守这些假设的设计能够被验证并能正常工作；违反它们的设计可能通过仿真，却仍在实验台上失效。这些假设就是**同步设计**的规则。

::: algorithm 同步设计规则 {#alg-sync}
1. **一个时钟，一种边沿。** 一个模块的所有触发器都由同一时钟的同一种边沿驱动，时钟经由专用的时钟网络分配（ASIC中的时钟树，FPGA中的全局时钟缓冲器）。
2. **时钟上不加逻辑。** 绝不用逻辑（门、计数器的某一位、多路选择器）驱动时钟输入。要让寄存器只在某些时候加载，就使用时钟**使能**。为节省功耗而做的时钟门控使用由工具插入的专用集成时钟门控单元。
3. **没有组合环路。** 每条反馈路径都经过一个触发器。
4. **同步每一个异步输入**，在使用之前先经过两级触发器同步器，并且只同步单个比特或格雷码值。
5. **审慎地复位。** 必要时可以异步地施加复位，但要同步地释放，使所有触发器在同一个周期离开复位状态。
6. **寄存输出**：在毛刺或长组合路径会损害接收方的地方，寄存模块（以及芯片）的输出。
7. **约束并分析。** 把每个时钟、每个输入与输出延迟都告诉时序工具；修复每一个负裕量和每一个无法解释的例外。
:::

复位规则值得举一个例子。若异步复位在靠近时钟沿时被释放，一些触发器可能在这个周期离开复位、另一些在下一个周期离开——这是恢复时间与移除时间违例，即复位版本的建立时间与保持时间——状态机可能从一个非法状态开始。**复位同步器**立即施加内部复位，但经过两个触发器才释放它：

```verilog
module reset_sync (
  input  wire clk, arst_n,      // asynchronous, active-low reset input
  output wire rst_n             // reset for the clock domain
);
  reg r1, r2;
  always @(posedge clk or negedge arst_n)
    if (!arst_n) {r2, r1} <= 2'b00;          // assert at once
    else         {r2, r1} <= {r1, 1'b1};     // release two edges later
  assign rst_n = r2;
endmodule
```

::: example 去抖的按钮 {#ex-debounce}
FPGA板上的一个按钮在每次按下或松开之后会抖动长达$5\,\mathrm{ms}$。按照上述规则，用Verilog设计一个以$50\,\mathrm{MHz}$为时钟的电路，产生一个干净、已同步的电平`btn_clean`，并在每次按下时产生一个单周期脉冲`press`。
::: solution
**结构。** (1) 一个两级触发器同步器把异步引脚引入时钟域。(2) 一个计数器测量已同步的输入与当前的干净输出不一致的时长；只有当不一致的时间超过抖动时间时，才更新干净输出。(3) [[#ex-synth]]中的上升沿检测器把干净电平变成脉冲。

**计数器规模。** $5\,\mathrm{ms}\times 50\,\mathrm{MHz} = 250\,000$个周期。一个18位计数器在$2^{18} = 262\,144$个周期$= 5.24\,\mathrm{ms}$后溢出，刚好比抖动时间长，所以在计数器达到最大值时更新输出。

```verilog
module debounce (
  input  wire clk, btn_pin,
  output reg  btn_clean,
  output wire press
);
  reg s1, s2;                        // synchroniser
  always @(posedge clk) begin
    s1 <= btn_pin;
    s2 <= s1;
  end

  reg [17:0] cnt;                    // time the input has disagreed
  always @(posedge clk) begin
    if (s2 == btn_clean)
      cnt <= 18'd0;                  // agreement: restart the timer
    else if (cnt == 18'h3FFFF) begin
      btn_clean <= s2;               // stable long enough: accept
      cnt <= 18'd0;
    end else
      cnt <= cnt + 18'd1;
  end

  reg clean_d;                       // edge detector
  always @(posedge clk) clean_d <= btn_clean;
  assign press = btn_clean & ~clean_d;
endmodule
```

一切都由同一个$50\,\mathrm{MHz}$时钟驱动，异步输入在使用前被同步，每次寄存器更新都用`<=`，而`press`恰好持续一个周期，所以它可以使能别处的计数器。（在实际设计中，`btn_clean`还应被赋予一个复位值。）该电路使用$2 + 18 + 1 + 1 = 22$个触发器。
:::
:::

::: quiz
一个在$100\,\mathrm{MHz}$时钟域中产生的信号被用在$33\,\mathrm{MHz}$时钟域中。它在快时钟域中是一个单周期脉冲。为什么在慢时钟域中用一个普通的两级触发器同步器不能可靠地工作？
- [ ] 因为在$33\,\mathrm{MHz}$下两个触发器永远不够
- [x] 因为$10\,\mathrm{ns}$的脉冲可能完全落在两个相隔$30\,\mathrm{ns}$的时钟沿之间，根本不会被采样到
- [ ] 因为脉冲必须先转换为格雷码
- [ ] 因为同步器只能从慢时钟域到快时钟域工作
::: solution
持续一个快周期（$10\,\mathrm{ns}$）的脉冲比慢时钟周期（$30\,\mathrm{ns}$）短，所以它常常被完全漏掉——这是功能失效，而不是亚稳态失效。应先把它转换为电平变化（每来一个脉冲就在快时钟域中翻转一个触发器），同步这个电平，再在慢时钟域中检测其边沿；或者使用握手。对于亚稳态，在$33\,\mathrm{MHz}$下两个触发器通常绰绰有余。
:::
:::

### 跨时钟域

大型系统有好几个时钟：处理器时钟、存储器接口时钟、USB时钟。从一个**时钟域**跨到另一个时钟域的信号，对接收方而言是异步的，需要按[[digital-logic/latches-flip-flops#thm-mtbf]]处理：

- **单个控制位**经过两级触发器同步器；若它是一个比接收方时钟周期还短的脉冲，就必须先展宽，或转换为翻转信号；
- **很少变化的多位值**用**握手**发送：发送方保持数据稳定并翻转一个请求位；接收方同步该请求，捕获（此时已稳定的）数据，并返回一个已同步的应答；
- **数据流**经过**异步FIFO**：一个在一个时钟域中写入、在另一个时钟域中读出的双端口存储器，其写指针与读指针在被同步到对方时钟域之前先转换为格雷码，使在变化中途被采样的指针至多错一个位置（[[digital-logic/number-systems#prop-gray]]）。比较同步后的指针，得到保守的“满”与“空”标志。

::: warning 仿真显示不出亚稳态与跨时钟域缺陷
RTL仿真器把每个触发器都当作理想的：恰在时钟沿变化的信号会被决断为这一边或那一边，绝不会悬在中间。因此，一个含有未同步跨时钟域的设计通常能完美地通过仿真，却在硬件中偶尔失效——也许一天一次，每次出现在不同的地方。这样的缺陷要靠设计规则和专门的**跨时钟域检查**工具（追踪时钟域之间的每一条路径）来发现，而不是靠仿真。
:::

::: application 设计流程
截至2026年，无论是ASIC还是FPGA，典型的数字设计流程依次为：用Verilog、SystemVerilog或VHDL编写RTL（也越来越多地由Chisel等更高层的语言生成，或通过高层次综合由C++生成）；用自检测试平台进行仿真（常采用UVM方法学），再加上形式化属性检查；代码规范检查与跨时钟域检查；按时序约束进行逻辑综合；布局布线（对ASIC还包括时钟树综合与保持时间修复）；在每个工艺、电压与温度角下进行静态时序分析；对FPGA则还有比特流生成。开源工具——用于仿真的Icarus Verilog与Verilator、用于综合的Yosys、用于物理设计的nextpnr与OpenROAD——如今已覆盖了面向FPGA和开放工艺设计套件的整个流程。
:::

::: history
早期的硬件描述语言出现于1960年代与1970年代，用于文档编写与仿真。Verilog由Gateway Design Automation公司的穆尔比（Phil Moorby）与戈埃尔（Prabhu Goel）于1984年前后作为一种仿真语言创建；Cadence公司于1989年收购了Gateway并开放了这门语言，它于1995年成为IEEE 1364标准，并于2009年并入SystemVerilog（IEEE 1800）。VHDL源于美国国防部的VHSIC计划，于1987年被标准化为IEEE 1076。从HDL进行逻辑综合在1980年代后期变得在商业上可行，尤其是借助Synopsys公司（成立于1986年）的工具。在1990年代，随着设计规模超出仿真所能覆盖的范围，静态时序分析取代了穷举式的门级时序仿真，成为签核的手段。
:::

## 后续内容

本章的Verilog风格将在[[computer-architecture/single-cycle-processor]]与[[computer-architecture/pipelining]]中用来构建完整的处理器，后者会系统地应用流水线。时序的物理一面——连线延迟、时钟分配与偏斜，以及翻转的能量代价——在[[digital-ic/interconnect]]、[[digital-ic/sequential-circuits-clocking]]与[[digital-ic/power-dissipation]]中展开。微控制器（[[embedded-systems/microcontrollers]]）正是这样的设计，只不过是从软件一侧来看。

::: summary
- HDL描述硬件：带端口的模块，像原理图一样被例化和连接。仿真执行描述；综合把它映射为门、LUT与触发器。
- `assign`与`always @(*)`描述组合逻辑；每个输出都必须在每条路径上被赋值，否则会推断出锁存器。在那里使用阻塞赋值`=`。
- `always @(posedge clk)`描述触发器；使用非阻塞赋值`<=`，使所有寄存器一起更新。绝不在同一个块中混用`=`与`<=`。
- 把有限状态机写成一个状态寄存器、一个带`default`的次态`case`块以及输出逻辑。
- 测试平台产生时钟与激励，在远离有效边沿处施加输入，并自动检查输出。
- 静态时序分析按拓扑顺序向前计算到达时间$AT(v) = \max(AT(u) + d)$，向后计算要求时间$RT(u) = \min(RT(v) - d)$；负裕量即违例；保持时间分析使用最小延迟。
- 流水线以延迟为代价提高时钟频率与吞吐率。
- 同步设计规则：一种时钟边沿，时钟上不加逻辑，没有组合环路，同步异步输入，同步释放复位，以及安全的跨时钟域处理（同步器、握手、格雷码指针FIFO）。
:::

## 习题

::: exercise 读字面量 {level=1 check="165"}
Verilog字面量`8'hA5`的十进制值是多少？用二进制如何书写？
::: solution
$\mathrm{A5}_{16} = 10\cdot16 + 5 = 165$，二进制为`8'b1010_0101`。
:::
:::

::: exercise 什么硬件？ {level=1}
下列每一行描述的是什么电路？(a) `assign y = s ? a : b;` (b) 对4位的`a`、`b`，`assign eq = (a == b);` (c) `always @(posedge clk) q <= d;`
::: solution
(a) 一个二选一多路选择器，$y = s\,a + \overline{s}\,b$。(b) 一个4位相等比较器：四个同或门和一个四输入与门。(c) 一个D触发器（`q`的每一位一个）。
:::
:::

::: exercise 建立时间裕量 {level=1 check="30e-12"}
一条寄存器到寄存器路径有$t_{pcq} = 50\,\mathrm{ps}$、$t_{pd} = 880\,\mathrm{ps}$、$t_{setup} = 40\,\mathrm{ps}$，时钟为$1\,\mathrm{GHz}$，没有偏斜。它的建立时间裕量是多少秒？
::: solution
$T_c - (t_{pcq} + t_{pd} + t_{setup}) = 1000 - 970 = 30\,\mathrm{ps} = 3\times10^{-11}\,\mathrm{s}$。
:::
:::

::: exercise 找出锁存器 {level=2}
下面的块本应是一个优先编码器。解释它为什么会推断出锁存器，并加以改正。

```verilog
always @(*) begin
  if      (req[3]) begin code = 2'd3; valid = 1'b1; end
  else if (req[2]) begin code = 2'd2; valid = 1'b1; end
  else if (req[1]) begin code = 2'd1; valid = 1'b1; end
  else if (req[0]) begin code = 2'd0; valid = 1'b1; end
end
```
::: solution
当`req`为`4'b0000`时没有任何分支执行，所以在这条路径上`code`与`valid`没有被赋值，必须保持原来的值：两者都被推断出锁存器。在块的开头加上默认值`code = 2'd0; valid = 1'b0;`，或者加上最后一个`else begin code = 2'd0; valid = 1'b0; end`。这样该块就是[[digital-logic/combinational-building-blocks#ex-prio]]中的组合优先编码器。
:::
:::

::: exercise 阻塞与非阻塞 {level=2}
在一个时钟上升沿之前，寄存器`a`与`b`分别为$3$与$5$。对于 (a) `always @(posedge clk) begin a <= b; b <= a; end`以及 (b) `always @(posedge clk) begin a = b; b = a; end`，时钟沿之后它们各是多少？
::: solution
(a) 两个右边都在任何更新之前求值，所以`a`变为$5$，`b`变为$3$：一次交换，正是两个交叉连接的触发器所做的事。(b) `a = b`立即把`a`置为$5$；然后`b = a`读到的是新值，所以`b`也变为$5$。阻塞版本描述的不是两个交换值的触发器，综合与仿真甚至可能对它的理解不一致。
:::
:::

::: exercise 到达时间 {level=2 check="175e-12"}
寄存器输出$X$与$Y$在$30\,\mathrm{ps}$时有效。$N_1 = \mathrm{NAND}(X, Y)$的延迟为$25\,\mathrm{ps}$，$N_2 = \mathrm{NOR}(Y, N_1)$为$35\,\mathrm{ps}$，$N_3 = \mathrm{XOR}(X, N_2)$为$55\,\mathrm{ps}$，$N_4 = \mathrm{AND}(N_1, N_3)$为$30\,\mathrm{ps}$。求$N_4$的到达时间（以秒计），以及若最小延迟等于传播延迟，$N_4$最早何时可能变化。
::: solution
最晚到达：$N_1 = 30 + 25 = 55$；$N_2 = \max(30, 55) + 35 = 90$；$N_3 = \max(30, 90) + 55 = 145$；$N_4 = \max(55, 145) + 30 = 175\,\mathrm{ps} = 1.75\times10^{-10}\,\mathrm{s}$。

最早变化（对输入取最小值）：$N_1 = 55$；$N_2 = \min(30, 55) + 35 = 65$；$N_3 = \min(30, 65) + 55 = 85$；$N_4 = \min(55, 85) + 30 = 85\,\mathrm{ps}$。在时钟沿之后$85$到$175\,\mathrm{ps}$之间，输出是不稳定的。
:::
:::

::: exercise 用Verilog编写十进制计数器 {level=2}
编写一个可综合的Verilog模块，实现从$0$计到$9$并回绕的同步计数器，带同步复位`rst`、使能`en`和终止计数输出`tc`，`tc`在计数值为$9$且`en`为$1$时为$1$。
::: solution
```verilog
module decade (
  input  wire       clk, rst, en,
  output reg  [3:0] q,
  output wire       tc
);
  assign tc = en & (q == 4'd9);
  always @(posedge clk) begin
    if (rst)       q <= 4'd0;
    else if (tc)   q <= 4'd0;
    else if (en)   q <= q + 4'd1;
  end
endmodule
```

回绕是在计数值为$9$时同步加载$0$（绝不是在检测到$10$时施加异步复位；见[[digital-logic/registers-counters]]）。级联：这个计数器的`tc`可以驱动下一个十进制位的`en`。
:::
:::

::: exercise 复位同步器 {level=3}
逐周期解释上面的`reset_sync`模块在`arst_n`下降（施加复位）以及在靠近时钟沿时上升（释放复位）时做了什么，以及为什么它的输出可以安全地驱动该时钟域的同步逻辑。
::: solution
**施加。** 当`arst_n`下降时，异步分支立即把`r1`与`r2`强制为$0$，不等待时钟，所以`rst_n`立刻变低，即使时钟已停止，该时钟域也会进入复位。

**释放。** 当`arst_n`上升时，触发器离开其异步复位。若这发生在靠近时钟沿时，`r1`在采样常数$1$时可能进入亚稳态——但`r2`在一个时钟之后才采样`r1`，所以`r2`有整整一个时钟周期的决断时间（[[digital-logic/latches-flip-flops#thm-mtbf]]）。在释放后的第一个或第二个上升沿，`r1`变为$1$，再过一个沿，`r2`（从而`rst_n`）变为$1$，与时钟**同步**。因此该时钟域中的每个触发器都在同一个时钟沿看到复位被释放，而它们异步复位引脚的类似建立/保持时间的恢复时间与移除时间在构造上就得到满足，因为`rst_n`与任何其他寄存器输出一样，只在时钟沿之后$t_{pcq}$时变化。
:::
:::

::: exercise 乘法器的流水线化 {level=3}
一个组合$16\times16$乘法器的$t_{pd} = 2.4\,\mathrm{ns}$；寄存器开销为$t_{pcq} + t_{setup} = 0.1\,\mathrm{ns}$。(a) 不做流水线时$f_{max}$是多少？(b) 若乘法器可以切分为$k$个相等的级，每个流水线寄存器增加同样的开销，给出$f_{max}$与以纳秒计的延迟作为$k$的函数，并对$k = 4$求值。(c) 为什么随着$k$增大，收益递减？
::: solution
(a) $T_c = 2.5\,\mathrm{ns}$，$f_{max} = 400\,\mathrm{MHz}$。

(b) 每级有$2.4/k$的逻辑，所以$T_c = 2.4/k + 0.1\,\mathrm{ns}$，$f_{max} = 1/(2.4/k + 0.1)$，延迟为$kT_c = 2.4 + 0.1k\,\mathrm{ns}$。对$k = 4$：$T_c = 0.7\,\mathrm{ns}$，$f_{max} = 1.43\,\mathrm{GHz}$，延迟$2.8\,\mathrm{ns}$。

(c) 随着$k$增大，$T_c$趋近于固定开销$0.1\,\mathrm{ns}$，所以无论逻辑切得多细，$f_{max}$都不可能超过$10\,\mathrm{GHz}$，而延迟、寄存器数量与时钟功耗却持续线性增长。实际上逻辑也无法切分成完全相等的级，而且时钟偏斜还会增加开销。
:::
:::

::: exercise 异步FIFO的指针 {level=3}
一个深度为$8$的异步FIFO使用4位写指针与读指针（多出的一位用于区分满与空），以格雷码在时钟域之间传递。证明：若写指针在读时钟域采样它时从$7$变为$8$，同步后的值只可能是$7$或$8$，并解释为什么这对“空”标志是安全的。
::: hint
写出$7$与$8$的格雷码。
:::
::: solution
在4位格雷码中（[[digital-logic/number-systems#def-gray]]），$7 = 0111 \to 0100$，$8 = 1000 \to 1100$：它们只在最高有效位上不同。每个同步触发器（在任何亚稳态决断之后）看到的要么是它自己那一位的旧值，要么是新值，而只有一位在变化，所以采样到的指针要么是$0100$（$7$），要么是$1100$（$8$）——绝不会是第三个值。在二进制中，$0111 \to 1000$改变全部四位，混合采样可能得到从$0$到$15$的任何值。

当读指针等于同步后的写指针时，读时钟域宣布“空”。如果在$8$已经写入的情况下它看到的是旧值$7$，它就会认为FIFO中的条目比实际少一个：它可能多报告一个周期的“空”，这是安全的（它会等待），但它绝不会读取一个尚未写入的条目。把同样的论证应用于写时钟域中的读指针，就使“满”标志也是保守的。
:::
:::
