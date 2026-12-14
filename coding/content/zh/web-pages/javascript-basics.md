HTML 和 CSS 描述的是静止不动的网页。要让网页*做*点什么——计算你的得分，检查你的答案，在你按下按钮时改变颜色，用数据生成一个列表——就需要一种编程语言，而每个浏览器里都内置的那一种，就是 **JavaScript**。每一部带有网页浏览器的手机、平板电脑和计算机都能运行它，什么都不用安装。

你懂的 JavaScript 比你想象的要多。在 Scratch 里，你用变量记录分数，用“如果”积木作判断，用“重复执行”积木一遍又一遍地做事情，还制作过自己的积木。JavaScript 里的思想完全一样，只是写成文字，而不是彩色的积木。这一章逐一讲解这些思想，把每一个都与 Scratch 作比较（如果你学过 Python，也与 Python 比较），然后用它们来做让 JavaScript 与众不同的事：在网页打开着的时候改变它。下一章我们再加上**事件**，让这些变化在访问者点击或输入时发生。

## 运行 JavaScript {#sec-running}

用 `<script>` 元素把 JavaScript 代码放进网页。和 CSS 一样，最好放在单独的文件里：

```html
<script src="script.js" defer></script>
```

这一行放在 `<head>` 里。`src` 是脚本文件的 URL（和其他 URL 一样，用相对 URL）；`defer` 告诉浏览器立刻下载脚本，但要等到读完整个 HTML、建好 DOM **之后**才运行。注意，`<script>` 不是空元素：即使有 `src`，它也需要结束标签。

要查看脚本在做什么，我们使用开发者工具（F12）的**控制台**。`console.log(…)` 在那里写一条消息，就像 Python 的 `print` 或 Scratch 的“说”积木：

```javascript
console.log("来自 JavaScript 的问候！");
console.log(6 * 7);
```

控制台里的输出：

```text
来自 JavaScript 的问候！
42
```

访问者从来不会看到控制台，所以 `console.log` 是给*你*这个程序员用来了解情况的工具。你也可以像 [[web-pages/how-a-web-page-is-made#ex-console]] 里那样，直接在控制台里输入 JavaScript 来试一试。本章中每个不改变网页的程序都用 **Node.js** 运行过，它是一个在浏览器之外运行 JavaScript 的程序，所示的输出就是它打印的原样结果；改变网页的程序则在真正的浏览器里运行过。

每条 JavaScript 语句都以分号 `;` 结尾。（JavaScript 常常能猜出漏掉的分号应该在哪里，但有时会猜错，所以我们总是写上。）注释以 `//` 开头，一直到这一行的末尾。

## 变量和值 {#sec-variables}

::: definition JavaScript 中的变量 {#def-let}
**变量**是一个有名字的、存放值的地方。它用 `let` 或 `const` 创建（**声明**）：

```javascript
let score = 0;        // 变量，它的值可以改变
const name = "小美";  // 常量：它的值永远不能改变
```

用 `let` 声明的变量，可以用 `=`（赋值）得到新的值：`score = score + 10;`。试图给 `const` 赋新的值，程序就会报错并停止。JavaScript 的三种基本类型的值是：**数**（`42`、`3.5`），写在引号里的文本，即**字符串**（`"小美"` 或 `'小美'`），以及**布尔值** `true`（真）或 `false`（假）。
:::

凡是不会改变的都用 `const`，其余的用 `let`；这样，读代码的人一眼就能看出哪些值是会改变的。（较旧的代码用 `var` 而不是 `let`；它的工作方式略有不同，我们不使用它。）

::: example 用 Scratch 和 JavaScript 记录分数 {#ex-score}
在 Scratch 里：

```text
当绿旗被点击
将 [分数] 设为 (0)
将 [分数] 增加 (10)
将 [分数] 增加 (5)
说 (连接 (小美得了) 和 (分数))
```

用 JavaScript 写出同样的程序，并给出输出。

::: solution
```javascript
let score = 0;
score = score + 10;
score += 5;
const name = "小美";
console.log(name + "得了" + score + "分");
console.log(`${name}得了${score}分`);
```

输出：

```text
小美得了15分
小美得了15分
```

`score += 5` 是 `score = score + 5` 的简写——相当于“将……增加”积木。两行 `console.log` 展示了组成消息的两种方法。第一种用 `+` 把字符串连接起来，就像 Scratch 的“连接”积木。第二种是**模板字符串**：写在反引号 `` ` ``（在大多数键盘上，是数字1左边的那个键）里的字符串，其中的 `${…}` 会被替换为花括号里内容的值。模板字符串更容易读，就像 Python 的 f 字符串。
:::
:::

算术运算符有 `+`、`-`、`*`、`/` 和 `%`（余数：`7 % 2` 是 `1`）。与 Python 不同，JavaScript 的整数和小数是同一种数，所以 `7 / 2` 是 `3.5`；要向下取整，就用 `Math.floor(7 / 2)`，结果是 `3`。JavaScript 的数和 Python 的小数一样，用二进制浮点数存储，所以 `0.1 + 0.2` 的结果是 `0.30000000000000004`。

::: warning + 有时是连接而不是相加
两边都是数时，`+` 的意思是“相加”；只要有一边是字符串，意思就是“连接”。而且与 Python 不同，把两者混在一起时 JavaScript 不会抱怨——它会悄悄地把数变成字符串：

```javascript
console.log("5" + 3);
console.log("5" * 3);
console.log(5 + 3 + "1");
console.log("1" + 5 + 3);
```

```text
53
15
81
153
```

`"5" + 3` 是连接，得到字符串 `"53"`。`*` 对字符串没有意义，所以 `"5" * 3` 会把 `"5"` 变成数，得到 `15`。`+` 从左到右计算：在 `5 + 3 + "1"` 里，先算 $5 + 3 = 8$，然后 `8 + "1"` 连接成 `"81"`；在 `"1" + 5 + 3` 里，全都是连接。这一点很重要，因为**在表单里输入的内容总是字符串**，即使看起来像数。要做加法，先把它变成数：`Number("12") + 1` 得到 `13`。
:::

## 判断 {#sec-if}

JavaScript 的 `if` 和 Scratch 的“如果……那么……否则”积木以及 Python 的 `if` 作用一样。条件写在圆括号里，代码块写在花括号里。

::: definition if、else if、else {#def-if-js}
```javascript
if (condition1) {
  // 条件1为真时运行
} else if (condition2) {
  // 条件1为假而条件2为真时运行
} else {
  // 两个条件都不为真时运行
}
```

条件从上往下依次判断，只有第一个条件为真的代码块会运行。比较运算符有 `===`（等于）、`!==`（不等于）、`<`、`>`、`<=` 和 `>=`；条件可以用 `&&`（与）、`||`（或）和 `!`（非）组合起来。
:::

哪些语句属于 `if`，由花括号决定，而不是由缩进决定——但还是要缩进两个或四个空格，让人能看清结构。编辑器会替你做这件事。

::: example 等级 {#ex-grade}
写一个函数 `grade`，分数在80分及以上时给出“A”，65–79分给出“B”，50–64分给出“C”，50分以下给出“未达标”，并用92、65、64和12分来测试它。

::: solution
```javascript
function grade(mark) {
  if (mark >= 80) {
    return "A";
  } else if (mark >= 65) {
    return "B";
  } else if (mark >= 50) {
    return "C";
  } else {
    return "未达标";
  }
}

for (const m of [92, 65, 64, 12]) {
  console.log(m, grade(m));
}
```

输出：

```text
92 A
65 B
64 C
12 未达标
```

判断 `mark >= 65` 时，我们已经知道分数低于80，所以不需要写 `mark >= 65 && mark < 80`。测试用的分数选在边界上和边界旁边，如果把 `>=` 误写成 `>`，在这些地方就会暴露出来。（函数和 `for … of` 循环在下面讲解。）`console.log` 里用逗号隔开几个值，打印时它们之间会有空格，和 Python 的 `print` 一样。
:::
:::

::: theorem 判断相等要用 === {#thm-triple-equals}
用 `===` 和 `!==` 比较值。只有两个值类型相同并且相等时，`===` 才为真。较旧的运算符 `==` 和 `!=` 会先把值转换成同一种类型，这会产生意想不到的结果。
:::

::: proof
只要类型不同，这两种相等就可能给出不同的答案：

```javascript
console.log("5" == 5, "5" === 5, 0 == "", 0 === "");
```

```text
true false true false
```

使用 `==` 时，字符串 `"5"` 被转换成数5，所以 `"5" == 5` 为真；更奇怪的是，空字符串会转换成0，所以 `0 == ""` 也为真。使用 `===` 时不做任何转换：字符串永远不等于数。因此，用 `==` 比较输入的答案，程序可能会接受不该接受的答案，或者掩盖某个值类型不对的事实。使用 `===`，你看到的是什么，比较的就是什么。
:::

还有，绝不要在条件里写单个 `=`：`if (count = 10)` 不是比较，而是*赋值*：把10存入 `count`。又因为10被当作真，所以 `if` 的代码块总会运行。JavaScript 不会报错——这是应该首先排查的错误之一。

## 循环 {#sec-loops}

Scratch 有“重复执行 (10) 次”“重复执行”和“重复执行直到”。JavaScript 的循环是 `for` 和 `while`。

::: definition for 循环和 while 循环 {#def-loops}
**计数循环**

```javascript
for (let i = 1; i <= 5; i++) {
  // 循环体
}
```

的括号里有三个部分：**开始**（`let i = 1`），每次重复之前检查的**判断**（`i <= 5`），以及每次重复之后执行的**更新**（`i++`，它把 `i` 加1）。所以循环体运行时，`i` 依次等于1、2、3、4和5。

**while 循环** `while (condition) { … }` 只要条件为真就重复执行循环体，相当于 Scratch 的“重复执行直到”，只是条件反过来。

循环 `for (const item of list) { … }` 对列表（**数组**）的每一项运行一次循环体，就像 Python 的 `for item in list:`。
:::

计数循环的各个部分按固定的顺序运行，画成一幅图，标出程序接下来能走到哪里，最容易看明白。

::: widget graph
nodes: 开始@0,1; 判断@1,1; 循环体@1,0; 更新@2,0; 之后@2.5,1
edges: 开始>判断; 判断>循环体; 循环体>更新; 更新>判断; 判断>之后
caption: for (let i = 1; i <= 5; i++) { 循环体 } 的流程。“开始”是 let i = 1，只做一次。“判断”是 i <= 5：如果为真，就运行循环体，然后更新 i++，再回到判断；如果为假，程序就离开循环，走到“之后”。用手指沿着箭头走，依次取 i = 1, 2, …：判断一共检查了几次？（六次：五次为真，一次为假。）可以拖动节点重新排列这幅图。
:::

::: example 乘法表 {#ex-times}
打印7的乘法表，从 1 × 7 到 5 × 7。

::: solution
```javascript
for (let i = 1; i <= 5; i++) {
  console.log(`${i} x 7 = ${i * 7}`);
}
```

输出：

```text
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35
```

在 Scratch 里，这相当于“重复执行 (5) 次”，加上一个从1开始、每次重复结束时增加1的变量 `i`；`for` 循环把开始、判断和改变写在了同一行里。常见的失误是写成 `i < 5`，这样算到 4 × 7 就停了——这就是**差一错误**。要检查循环的第一次和最后一次。
:::
:::

::: example 直到总和超过20 {#ex-while}
这个程序打印什么？画出跟踪表。

```javascript
let total = 0;
let n = 1;
while (total < 20) {
  total = total + n;
  n = n + 1;
}
console.log(total, n);
```

::: solution
| 步骤 | `total` | `n` | `total < 20`？ |
|---|---|---|---|
| 开始 | 0 | 1 | true |
| 1 | 1 | 2 | true |
| 2 | 3 | 3 | true |
| 3 | 6 | 4 | true |
| 4 | 10 | 5 | true |
| 5 | 15 | 6 | true |
| 6 | 21 | 7 | false |

输出：

```text
21 7
```

程序依次加上1、2、3……，直到总和不再小于20。如果事先不知道需要重复多少次，`while` 循环就是合适的选择。一定要让循环体里的某条语句改变条件，否则循环永远不会结束，网页就会卡死。
:::
:::

## 函数 {#sec-functions}

在 Scratch 里，你可以用*制作新的积木*来做自己的积木。在 JavaScript 里，你编写**函数**。

::: definition 函数 {#def-function}
**函数**是一段有名字的代码，需要时随时可以运行（**调用**）：

```javascript
function toFahrenheit(c) {
  return c * 9 / 5 + 32;
}
```

`c` 是**参数**：调用函数时接收一个值的变量。`return` 结束函数并返回一个值。调用 `toFahrenheit(100)` 会让 `c` 等于100来运行函数体，它的值是 `212`。
:::

```javascript
console.log(toFahrenheit(100), toFahrenheit(0), toFahrenheit(37), toFahrenheit(-40));
```

```text
212 32 98.6 -40
```

有了函数，我们就能给一个想法起名字，单独测试它，并多次使用它。JavaScript 还有许多内置的函数和方法：`Math.round(2.5)` 是 `3`，`Math.max(3, 9, 4)` 是 `9`，`Math.random()` 给出从0到1（不包括1）的一个随机数，`"Hello".length` 是 `5`，`"hello".toUpperCase()` 是 `"HELLO"`。

::: quiz
这个程序打印什么？

```javascript
let a = 4;
let b = a * 3;
a = a + 1;
console.log(a + b);
```
- [ ] `15`
- [x] `17`
- [ ] `20`
- [ ] `"512"`
::: solution
`b` 在它那一行运行时算出来是 $4 \times 3 = 12$。后来把 `a` 改成5，并不会改变 `b`：变量存放的是值，而不是公式。所以 `a + b` 是 $5 + 12 = 17$。两个都是数，所以 `+` 是相加。
:::
:::

## 改变网页 {#sec-dom}

现在来看看浏览器里的 JavaScript 与计算机上的 Python 有什么不同：脚本可以读取并改变网页。它通过 **DOM** 来做这件事，也就是 [[web-pages/html-structure#def-dom]] 里讲的元素树。脚本可以用变量 `document` 访问整棵树。

::: definition 查找并改变元素 {#def-query}
- `document.querySelector(selector)` 返回与 CSS 选择器匹配的**第一个**元素，如果没有就返回 `null`。`document.querySelectorAll(selector)` 返回所有匹配的元素。
- 元素的 `textContent` 是它里面的文字；给它赋值就会替换那些文字。
- 元素的 `style` 存放它的行内样式，属性名用**驼峰式**书写：`element.style.color = "red";`，`element.style.backgroundColor = "gold";`。
- `element.classList.add("done")`、`.remove("done")` 和 `.toggle("done")` 分别添加、去掉或切换一个类。
- `document.createElement("li")` 创建一个新元素，`parent.append(child)` 把它添加为 `parent` 的最后一个子元素。
:::

这里的选择器就是 [[web-pages/css-styling#def-selectors]] 里的那些。“第一个”是指按 HTML 的顺序排在最前面的——我们已经看到，这就是对树进行深度优先遍历的顺序。

::: widget graph
nodes: body@3,4; nav@1.5,3; main@4.5,3; ul 1@1.5,2; h1@3.5,2; ul 2@5.5,2; 首页@1,1; 游戏@2,1; 贪吃蛇@5,1; 测验@6,1
edges: body>nav; body>main; nav>ul 1; main>h1; main>ul 2; ul 1>首页; ul 1>游戏; ul 2>贪吃蛇; ul 2>测验
algorithm: dfs
start: body
caption: 一个网页的树，nav 里有菜单列表，main 里有游戏列表；四个列表项用它们的文字来标记。运行深度优先搜索：“发现”的顺序就是文档顺序。document.querySelector("li") 返回按这个顺序遇到的第一个 li——菜单里的“首页”，这也许不是你想要的那个。document.querySelector("main li") 跳过菜单，返回“贪吃蛇”。
:::

::: example 用数据生成列表 {#ex-todo}
网页 `todo.html` 的主体如下，它的头部包含 `<script src="todo.js" defer></script>`：

```html
<h1 id="title">我的待办清单</h1>
<p class="count">任务：</p>
<ul id="tasks"></ul>
```

运行这个脚本以后，网页显示什么？

```javascript
const tasks = ["喂猫", "做完作业", "练钢琴"];
const list = document.querySelector("#tasks");
for (const task of tasks) {
  const item = document.createElement("li");
  item.textContent = task;
  list.append(item);
}
document.querySelector(".count").textContent = `任务：${tasks.length}`;
document.querySelector("#title").style.color = "darkgreen";
```

::: solution
网页显示一个深绿色的标题、段落*任务：3*，以及一个带圆点的列表：

```text
我的待办清单

任务：3

• 喂猫
• 做完作业
• 练钢琴
```

数组 `tasks` 存放三个字符串，`tasks.length` 是3。循环对每项任务运行一次：创建一个新的 `li` 元素，把任务的文字放进去，再把它追加到空的 `ul` 里。在开发者工具的 Elements 面板里，列表现在包含三个 `<li>` 元素，而文件 `todo.html` 里一个也没有——这正是*查看源代码*与实时 DOM 的区别。标题多了 `style="color: darkgreen;"`。

这种模式——数据放在数组里，用循环为每一项创建一个元素——正是大多数网站显示消息列表、商品列表或搜索结果的方法。
:::
:::

::: warning 无法读取 null 的属性
如果脚本在浏览器建好它要找的元素*之前*运行，`querySelector` 就什么也找不到，返回 `null`，而第一次试图使用这个结果时，脚本就会停止，并在控制台里显示类似这样的错误（意思是“未捕获的类型错误：无法读取 null 的属性”）：

```text
Uncaught TypeError: Cannot read properties of null (reading 'append')
```

头部里的 `<script>` 没有 `defer` 时，就会发生这种情况：浏览器一遇到它就运行，这时还没有读到主体。如果选择器拼错了，也会出现同样的错误——把 `"#tasks"` 写成 `"#task"`，或者写成没有 `#` 的 `"tasks"`。改正的办法：使用 `defer`（或者把 `<script>` 放在主体的最末尾），并在控制台里用 `document.querySelector("#tasks")` 检查选择器，它应该显示那个元素，而不是 `null`。
:::

像 [[#ex-todo]] 的最后一行那样直接改变样式，是可行的，但这把外观放进了脚本里。通常更好的做法是添加或去掉一个*类*，把颜色留给样式表：`heading.classList.add("finished")`，再在 CSS 里写 `.finished { color: darkgreen; }`。这样，设计师不用碰代码就能改变颜色——又是关注点分离。

::: quiz
在上面树形图所示的网页上，`document.querySelectorAll("li").length` 的结果是什么？如果没有元素带有类 `new`，`document.querySelector(".new")` 的结果是什么？
- [ ] `2` 和一个错误
- [x] `4` 和 `null`
- [ ] `4` 和一个空字符串
- [ ] `2` 和 `undefined`
::: solution
网页里有四个 `li` 元素——菜单里两个，`main` 里两个——`querySelectorAll` 会把它们全部找到。没有元素匹配时，`querySelector` 返回 `null`，意思是“什么都没有”；只有当程序后来试图把这个 `null` 当作元素使用时，才会出错。
:::
:::

::: history 五月里的十天
1995年5月，在网景公司（Netscape，当时最流行的浏览器就出自这家公司）工作的布兰登·艾克（Brendan Eich）接到任务，要为网页创造一种简单的脚本语言。他用大约十天写出了第一个版本。它起初叫 Mocha，后来叫 LiveScript，最后定名为 JavaScript——选这个名字，部分原因是想借 Java 语言的名气，而两者其实并没有密切的关系。为了防止它分裂成互不兼容的版本，1997年它以 **ECMAScript** 的名称成为标准，这至今仍是它的正式名称。2015年的一次大更新（ECMAScript 2015，常称为 ES6）增加了本章使用的 `let`、`const`、模板字符串和 `for … of` 循环。如今，JavaScript 不仅在每个浏览器里运行，也在服务器和应用程序里运行，是世界上使用最广泛的编程语言之一。
:::

## 接下来学什么

到目前为止，我们的脚本只在网页加载时运行一次。在 [[web-pages/events-and-interaction]] 里，它们会等待事情发生——一次点击、一次按键、在表单里输入——再作出反应，网上的测验、游戏和计算器就是这样工作的。本章的思想和 Python 里的一样；[[python-1/variables-and-values]]、[[python-1/decisions-with-if]] 和 [[python-2/functions]] 对每一个都讲得更深入，[[algorithms-1/tracing-algorithms]] 则练习像 [[#ex-while]] 中那样的跟踪表。

::: summary
- 在头部用 `<script src="script.js" defer></script>` 加入 JavaScript；`defer` 让它在网页读完之后运行。`console.log` 打印到开发者控制台。
- `let` 声明变量，`const` 声明常量。值有：数、字符串、布尔值；还有数组，例如 `["a", "b"]`。
- `+` 把数相加，但只要有一边是字符串就**连接**；来自表单的文字是字符串——用 `Number(…)` 转换。模板字符串：`` `分数：${score}` ``。
- `if (…) { } else if (…) { } else { }`；用 **`===`** 和 `!==` 比较；用 `&&`、`||`、`!` 组合。绝不要在条件里用 `=`。
- `for (let i = 1; i <= 5; i++)` 用来计数；`while (…)` 一直重复到条件不成立；`for (const x of list)` 逐项处理列表。要检查第一次和最后一次重复。
- `function name(parameter) { … return value; }` 制作你自己的积木。
- `document.querySelector` 查找与 CSS 选择器匹配的第一个元素（或返回 `null`）；可以改变 `textContent`、`style`，更好的是改变 `classList`；用 `createElement` 和 `append` 创建并添加新元素。
:::

## 习题

::: exercise 预测输出 {level=1}
这个程序打印什么？

```javascript
let a = 4;
let b = a * 3;
a = a + 1;
console.log(a, b);
console.log("a" + a);
console.log(a > b || a === 5);
```

::: solution
```text
5 12
a5
true
```

`b` 是12，在 `a` 变成5之前就已经算好了。`"a" + a` 把字符串 `"a"` 和数5连接起来。`a > b` 为假，但 `a === 5` 为真，而 `||` 只需要有一边为真。
:::
:::

::: exercise 从 Scratch 到 JavaScript {level=1}
用 JavaScript 写出这个 Scratch 脚本，用 `console.log` 代替“说”。

```text
当绿旗被点击
将 [生命] 设为 (3)
重复执行 (3) 次
  将 [生命] 增加 (-1)
  说 (连接 (剩余生命：) 和 (生命))
如果 <(生命) = (0)> 那么
  说 (游戏结束)
```

::: solution
```javascript
let lives = 3;
for (let i = 1; i <= 3; i++) {
  lives = lives - 1;
  console.log("剩余生命：" + lives);
}
if (lives === 0) {
  console.log("游戏结束");
}
```

输出：

```text
剩余生命：2
剩余生命：1
剩余生命：0
游戏结束
```
:::
:::

::: exercise 字符串还是数？ {level=1}
写出每个表达式的值：`"3" + 4`、`3 + 4`、`"3" * 4`、`"2" + 2 + 2`、`2 + 2 + "2"`、`Number("3") + 4`。

::: solution
`"34"`、`7`、`12`、`"222"`、`"42"`、`7`。对于 `+`，只要有一边是字符串就表示连接，从左到右进行；`*` 总是表示相乘，所以它会把字符串转换成数。
:::
:::

::: exercise 把奇数加起来 {level=2 check="100"}
这个程序打印什么？（输入这个数。）

```javascript
let s = 0;
for (let i = 1; i < 20; i += 2) {
  s = s + i;
}
console.log(s);
```

::: solution
`i` 依次取1、3、5、……、19（每次增加2，而21通不过判断 `i < 20`），所以 `s` 是 $1 + 3 + 5 + \dots + 19 = 100$。程序打印 `100`。（前 $n$ 个奇数的和总是 $n^2$；这里 $n = 10$。）
:::
:::

::: exercise 两个错误 {level=2}
这个程序应该在数完十次重复之后打印“十”。它确实打印了“十”，但 `count` 是错的。找出这两个错误。为什么第二个错误会掩盖第一个？

```javascript
let count = 0;
for (let i = 0; i <= 10; i++) {
  count = count + 1;
}
if (count = 10) {
  console.log("十");
}
```

::: solution
1. `i` 从0到10，*包括两端*，一共11个值，所以 `count` 变成11——这是差一错误。应该用 `i < 10`（或者从1开始）。
2. `if (count = 10)` 把10赋值给 `count`，而不是作比较；值10被当作真，所以总会打印“十”。应该用 `===`。

因为有第2个错误，不管 `count` 是多少，程序都会打印“十”，所以看不出第1个错误。（在 `if` 之后，`count` 甚至就是10，把11掩盖了。）在 `if` 之前用 `console.log(count)` 打印这个变量，就能发现问题：它显示 `11`。
:::
:::

::: exercise 你自己的函数 {level=2}
写一个函数 `isEven(n)`，如果 `n` 是偶数就返回 `true`，否则返回 `false`，再写一个循环，用它打印1到10的每个偶数。然后写一个函数 `initials(first, last)`，返回英文姓名的首字母缩写，例如 `initials("Ada", "Byron")` 返回 `"A.B."`。（提示：`"Ada"[0]` 是 `"A"`。）

::: solution
```javascript
function isEven(n) {
  return n % 2 === 0;
}

for (let i = 1; i <= 10; i++) {
  if (isEven(i)) {
    console.log(i);
  }
}

function initials(first, last) {
  return first[0] + "." + last[0] + ".";
}

console.log(initials("Ada", "Byron"));
```

输出：

```text
2
4
6
8
10
A.B.
```

`n % 2 === 0` 本身就是 `true` 或 `false`，所以可以直接返回，不需要 `if`。
:::
:::

::: exercise 网页上的倒计时 {level=3}
一个网页里有 `<p id="msg">你好</p>`，并运行这个脚本（带有 `defer`）。之后段落里显示什么？然后修改脚本，通过添加类 `alert`，让段落的文字同时变成红色，并写出这个类的 CSS 规则。

```javascript
const msg = document.querySelector("#msg");
let text = "";
for (let i = 3; i > 0; i--) {
  text = text + i + "... ";
}
msg.textContent = text + "出发！";
```

::: solution
这个循环是*倒着*数的：`i` 依次是3、2、1（`i--` 减去1，而0通不过 `i > 0`）。`text` 逐渐变成 `"3... 2... 1... "`，所以段落显示：

```text
3... 2... 1... 出发！
```

原来的“你好”被替换掉了，而不是在后面添加。在脚本里加一行：

```javascript
msg.classList.add("alert");
```

并在样式表里加上：

```css
.alert {
  color: red;
}
```
:::
:::

::: exercise 平方表 {level=3}
一个网页里有一个空的有序列表 `<ol id="squares"></ol>`。写一个脚本，在里面填入十项，从 `1 x 1 = 1` 到 `10 x 10 = 100`，并给答案是偶数的项加上类 `even`。有多少项得到这个类？如果要改为显示前20个平方数，你会改哪一行？

::: solution
```javascript
const list = document.querySelector("#squares");
for (let i = 1; i <= 10; i++) {
  const item = document.createElement("li");
  const square = i * i;
  item.textContent = `${i} x ${i} = ${square}`;
  if (square % 2 === 0) {
    item.classList.add("even");
  }
  list.append(item);
}
```

一个数是偶数时，它的平方才是偶数，所以有五项（2、4、6、8和10的平方）得到这个类。在浏览器里，`document.querySelectorAll(".even").length` 得到 `5`。要显示20个平方数，只需把循环的判断改成 `i <= 20`。网页还需要一条 `.even` 的 CSS 规则，例如浅色的背景，才能让这个类看得出来。
:::
:::
