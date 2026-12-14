上一章的脚本在网页加载后从头到尾运行一次，然后就停了。用数据生成一个列表，这就足够了，但要做游戏、测验或计算器还不行。它们需要一个会**等待**的网页——静静地等着，直到访问者做了什么，就作出反应，然后继续等待。一个数自己被按了几次的按钮；一个随着你输入就换算温度的输入框；一个在你按下“打分”的瞬间就批改答案的测验。在这些例子里，*什么时候*发生什么，不由程序决定，而由访问者决定。

你以前就这样编过程序。在 Scratch 里，脚本以帽子形状的积木开头：`当绿旗被点击`、`当角色被点击`、`当按下 [空格] 键`。每个帽子积木都等待某件事发生，然后运行它下面的积木。在 JavaScript 里，这“某件事”叫作**事件**，等待它的代码叫作**事件监听器**。在这一章里，我们将监听点击、输入和按键，读取访问者在表单里输入的内容，并把所有这些组合成一个小小的测验网页。

## 事件和监听器 {#sec-events}

::: definition 事件和事件监听器 {#def-event}
**事件**是网页上发生的、由浏览器通报的某件事：点击按钮（`"click"`），输入框里的文字改变（`"input"`），按下某个键（`"keydown"`），发送表单（`"submit"`），网页加载完成（`"load"`）。**事件监听器**是一个函数，每当某个元素上发生某种事件时，浏览器就运行它。用 `addEventListener` 来添加监听器：

```javascript
button.addEventListener("click", sayHello);
```

意思是“每当 `button` 被点击时，就运行函数 `sayHello`”。这样使用的函数常常叫作**事件处理函数**。
:::

Scratch 的帽子积木都有直接对应的写法：

| Scratch | JavaScript |
|---|---|
| `当角色被点击` | `element.addEventListener("click", …)` |
| `当按下 [空格] 键` | `document.addEventListener("keydown", …)`，并判断 `event.key === " "` 是否成立 |
| `当绿旗被点击` | 脚本本身，它在网页加载后运行 |
| `当接收到 [消息]` | 你自己的函数，由几个监听器调用 |

::: example 点击计数器 {#ex-counter}
制作一个网页，上面有一个会数自己被按了多少次的按钮，还有一个“重置”按钮。

::: solution
`counter.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <title>计数器</title>
    <script src="counter.js" defer></script>
  </head>
  <body>
    <p>按钮按过<span id="count">0</span>次。</p>
    <button id="add">按我</button>
    <button id="reset">重置</button>
  </body>
</html>
```

`counter.js`：

```javascript
let count = 0;
const display = document.querySelector("#count");
const addButton = document.querySelector("#add");
const resetButton = document.querySelector("#reset");

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function reset() {
  count = 0;
  display.textContent = count;
}

addButton.addEventListener("click", addOne);
resetButton.addEventListener("click", reset);
```

网页加载时，脚本从头到尾运行：创建 `count`，找到三个元素，添加两个监听器——然后就结束了。在有人点击之前，什么也不会发生。点击*按我*三次以后，网页显示*按钮按过3次。*；按*重置*后再按一次，显示*按钮按过1次。*（让它在恰好按过1次时换一种说法，是 [[#ex-plural]] 的内容。）在无界面浏览器里按这个顺序点击按钮，得到的正是这两条消息。

变量 `count` 是在函数*外面*声明的，所以它在两次点击之间会保留自己的值。如果在 `addOne` 里面声明它，每次点击它都会重新从0开始，网页就总是显示1。`<span>` 是包在数字外面的行内盒子，这样脚本就可以只改变数字，而不用重写整个句子。
:::
:::

::: warning 是 addOne 还是 addOne()？
`addButton.addEventListener("click", addOne);` 把*函数本身*交给浏览器，以后再运行。一个非常常见的错误是写成

```javascript
addButton.addEventListener("click", addOne());
```

带上括号，`addOne()` 在添加监听器的时候就**立刻被调用**了——所以网页马上就显示1——而交给 `addEventListener` 的是函数的*结果*，也就是 `undefined`。浏览器会悄悄忽略值为 `undefined` 的监听器，所以之后点击没有任何反应，也没有错误信息。把这一行读出来：“被点击时，运行 addOne”，而不是“现在就运行 addOne”。
:::

处理函数常常很短，而且只用一次，所以可以不起名字，直接写在调用里——这叫作**匿名函数**：

```javascript
resetButton.addEventListener("click", function () {
  count = 0;
  display.textContent = count;
});
```

这两种写法的作用完全一样。注意末尾的括号是怎样关闭的：`}` 结束函数，`);` 结束对 `addEventListener` 的调用。

## 会等待的程序 {#sec-event-driven}

由监听器构成的程序叫作**事件驱动**的程序。它的组织方式与 [[web-pages/javascript-basics]] 里的程序很不一样。

::: algorithm 浏览器怎样运行事件驱动的网页 {#alg-event-loop}
```text
1. 加载网页，从头到尾运行它的脚本。
   （脚本设置变量，并添加监听器。）
2. 只要网页还开着，就重复：
     等待，直到有事件发生（点击、按键、输入……）；
     对添加在那个元素的那种事件上的每个监听器：
         把监听器函数从头运行到尾；
     更新屏幕。
```
:::

在实际编程中，有两个重要的结论。第一，监听器应该很快做完自己的工作并结束：它运行的时候，浏览器无法对其他任何事情作出反应，所以含有很长循环的监听器会让网页卡死。第二，要让一次点击影响下一次点击，唯一的办法是使用放在监听器*外面*的变量——就像上面的 `count`。这些变量就是网页的**状态**：网页记住的一切。设计交互网页的一个好办法，是列出它可能的各种状态，以及让它从一种状态变到另一种状态的事件，也就是画成一个**状态机**。

::: widget fsm
states: 浅色=浅色主题; 深色=深色主题
start: 浅色
transitions: 浅色,点击,深色; 深色,点击,浅色
caption: 把主题开关看作状态机：有两种状态，一种事件，也就是点击开关，它让状态来回切换。多点几次按钮。网页必须记住自己处于哪种状态；在代码里，这个记忆就是 body 上的一个类（有没有 dark），监听器负责切换它——见 [[#ex-theme]]。
:::

::: example 主题开关 {#ex-theme}
在 [[web-pages/css-styling]] 里（最后一道习题），我们为 `body.dark` 写了 CSS 规则。写出在浅色主题和深色主题之间切换的按钮和脚本，并让按钮上的文字说明点击后会切换到哪种主题。

::: solution
```html
<button id="theme">深色主题</button>
```

```javascript
const themeButton = document.querySelector("#theme");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "浅色主题";
  } else {
    themeButton.textContent = "深色主题";
  }
});
```

`classList.toggle("dark")` 在没有这个类时添加它，有这个类时去掉它——正好是状态机里的两个箭头。`classList.contains("dark")` 询问我们现在处于哪种状态。脚本里一种颜色也没有提到：颜色留在样式表里，脚本只改变状态。
:::
:::

游戏的状态更多。一个简单的街机游戏可能处于菜单、进行中、暂停或结束状态，同一个键在不同的状态下可能有不同的含义——空格键在菜单里是开始游戏，在游戏进行中却是让玩家跳起来。

::: widget fsm
states: 菜单=菜单; 进行=进行中; 暂停=已暂停; 结束=游戏结束
start: 菜单
transitions: 菜单,开始,进行; 进行,暂停游戏,暂停; 暂停,继续,进行; 进行,输了,结束; 结束,重新开始,菜单
caption: 一个小游戏的各种状态，以及在它们之间切换的事件。试试这个顺序：开始、暂停游戏、继续、输了、重新开始。然后试试在菜单里按“暂停游戏”：没有对应的箭头，所以写得好的游戏在那种状态下会直接忽略这个事件。在代码里，状态就是一个变量，每个监听器一开始都先检查它，例如 if (state === "playing")。
:::

::: quiz
在计数器网页上，把 `let count = 0;` 这一行从脚本的开头移到 `addOne` 里面的第一行。点击*按我*五次以后，网页显示什么？
- [ ] 按钮按过5次。
- [x] 按钮按过1次。
- [ ] 按钮按过0次。
- [ ] 控制台里出现一个错误
::: solution
每次点击都从头运行 `addOne`，所以每次点击都会创建一个新的、等于0的 `count`，再加上1。网页在两次点击之间什么也记不住。需要从一个事件保留到下一个事件的状态，必须放在监听器外面的变量里。
:::
:::

## 读取访问者输入的内容 {#sec-input}

[[web-pages/forms]] 里的每种表单控件都有 `value` 属性，存放访问者输入或选择的内容。有两种事件特别有用：

- `"input"`：输入框的**值每次改变时**都会发生——每次按键、粘贴或删除之后——所以网页可以在访问者输入的同时作出反应；
- `"submit"`：**表单**被发送时发生，不管是点击提交按钮还是按回车。

::: definition 读取控件 {#def-value}
对于文本框、数字框、电子邮件框或 `<select>`，`element.value` 是它当前的值，**总是字符串**（如果什么都没输入，就是空字符串 `""`）。做算术之前，要用 `Number(…)` 转换。对于复选框，`element.checked` 是 `true` 或 `false`。对于表单里的一组单选按钮，`form.elements.groupName.value` 是被选中按钮的 `value`，如果都没选就是 `""`。
:::

::: example 实时换算器 {#ex-converter}
制作一个网页，在访问者输入的同时把摄氏温度换算成华氏温度。

::: solution
```html
<label for="celsius">温度（°C）</label>
<input type="number" id="celsius">
<p id="answer">请输入温度。</p>
```

```javascript
const box = document.querySelector("#celsius");
const answer = document.querySelector("#answer");

box.addEventListener("input", function () {
  if (box.value === "") {
    answer.textContent = "请输入温度。";
    return;
  }
  const c = Number(box.value);
  const f = c * 9 / 5 + 32;
  answer.textContent = `${c} °C 等于 ${f} °F`;
});
```

输入3，显示*3 °C 等于 37.4 °F*；紧接着再输入一个7，立刻显示*37 °C 等于 98.6 °F*；把两个数字都删掉，又变回*请输入温度。*；输入 -40，显示 *-40 °C 等于 -40 °F*。（这些就是我们在无界面浏览器里照样输入时它显示的消息。）

`if` 处理输入框为空的情况：`Number("")` 是 `0`，所以没有它的话，清空输入框会显示*0 °C 等于 32 °F*。`return` 提前结束监听器。标签是正式的 `<label>`，正如 [[web-pages/forms#thm-label]] 所要求的——交互网页也必须能用读屏软件操作。
:::
:::

::: warning "2" + "3" 是 "23"
一个网页有两个数字框和一个“相加”按钮，按钮的监听器是这样写的：

```javascript
const a = document.querySelector("#a").value;
const b = document.querySelector("#b").value;
document.querySelector("#out").textContent = a + b;
```

输入2和3，点击“相加”，显示的是 **23**。即使在 `type="number"` 的输入框里，`value` 也是字符串，而 `+` 会把字符串连接起来。要先转换：`Number(a) + Number(b)` 得到5。这是交互网页里最常见的一个错误，而且隐藏得很好，因为只用一个输入框来测试永远发现不了它。
:::

### 留在网页上的表单

提交表单时，浏览器通常会把数据发送到表单的 `action` URL，并加载一个新网页，就像 [[web-pages/forms#sec-where]] 里讲的那样。如果打算由脚本自己来处理答案，就必须阻止这件事。

::: theorem 阻止网页重新加载 {#thm-prevent-default}
如果 `"submit"` 监听器要在网页上处理数据，就先调用 `event.preventDefault()`。监听器的参数会收到一个**事件对象**，它描述发生了什么；它的方法 `preventDefault()` 取消浏览器对这个事件的通常反应——在这里，就是发送表单并加载新网页。
:::

::: proof
如果没有 `preventDefault()`，监听器会运行并改变网页——然后浏览器继续执行默认动作，加载 `action` 的 URL（如果没有 `action`，就重新加载同一个网页）。网页的新副本从头开始，所以监听器所做的改变刚出现就消失了：分数一闪就不见了。有了 `preventDefault()`，默认动作就不会发生，所以网页和它的全部状态都保持监听器留下的样子。使用 `"submit"` 事件，而不是按钮上的 `"click"`，还有第二个好处：访问者按回车时它也会运行，而且浏览器仍然会先检查 `required` 和其他验证属性。
:::

## 测验网页 {#sec-quiz}

现在可以把所有东西组合起来了。

::: example 自动打分的测验 {#ex-quiz}
制作一个有三道题的测验：两道选择题，一道输入数字的题。按下*给我打分*，网页上就显示得分；如果得了满分，就加上类 `perfect`。

::: solution
`quiz.html` 的主体（头部用 `defer` 链接 `quiz.js`）：

```html
<h1>网页小测验</h1>
<form id="quiz">
  <fieldset>
    <legend>1. 哪种语言描述网页的外观？</legend>
    <input type="radio" id="q1a" name="q1" value="html">
    <label for="q1a">HTML</label>
    <input type="radio" id="q1b" name="q1" value="css">
    <label for="q1b">CSS</label>
    <input type="radio" id="q1c" name="q1" value="js">
    <label for="q1c">JavaScript</label>
  </fieldset>
  <fieldset>
    <legend>2. 哪个标签用来制作链接？</legend>
    <input type="radio" id="q2a" name="q2" value="a">
    <label for="q2a">&lt;a&gt;</label>
    <input type="radio" id="q2b" name="q2" value="link">
    <label for="q2b">&lt;link&gt;</label>
  </fieldset>
  <p>
    <label for="q3">3. 在 JavaScript 里，6 * 7 是多少？</label>
    <input type="number" id="q3" name="q3">
  </p>
  <button type="submit">给我打分</button>
</form>
<p id="result"></p>
```

`quiz.js`：

```javascript
const form = document.querySelector("#quiz");
const result = document.querySelector("#result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let score = 0;
  if (form.elements.q1.value === "css") {
    score = score + 1;
  }
  if (form.elements.q2.value === "a") {
    score = score + 1;
  }
  if (Number(form.elements.q3.value) === 42) {
    score = score + 1;
  }
  result.textContent = `满分3分，你得了${score}分。`;
  if (score === 3) {
    result.classList.add("perfect");
  } else {
    result.classList.remove("perfect");
  }
});
```

我们在无界面浏览器里测试过它。什么都不答就提交，得到*满分3分，你得了0分。*选择 CSS 和 `<link>`，并输入42，得到*满分3分，你得了2分。*，而且网页没有重新加载。把第二题的答案改成 `<a>` 再打分，得到*满分3分，你得了3分。*，并带有类 `perfect`。

需要注意的地方：分数在监听器*里面*从0开始，因为每次打分都是重新开始（与计数器不同）；输入的答案先用 `Number` 转换，再用 `===` 比较；`else` 会去掉那个类，这样得了满分之后再得较低的分，就不会还保持突出显示。答案写在脚本里，所以任何打开开发者工具的人都能看到——用来练习没问题，但真正计分的测验必须在服务器上打分。
:::
:::

## 按键 {#sec-keys}

按键以 `"keydown"` 事件的形式通报。在整个 `document` 上监听，不管访问者在网页的什么地方，都能捕捉到按键。事件对象的 `key` 属性说明按的是哪个键：`"a"`、`"A"`（同时按着 Shift）、`" "`（空格键）、`"Enter"`（回车）、`"ArrowLeft"`（←）、`"ArrowRight"`（→）、`"ArrowUp"`（↑）、`"ArrowDown"`（↓）。

::: example 沿着跑道移动 {#ex-keys}
用文字画出一条有十个位置的跑道，上面有一个“玩家” `@`，左右方向键每次让它移动一个位置，但不会离开跑道。

::: solution
```html
<p>请使用左右方向键。</p>
<pre id="track"></pre>
```

```javascript
const track = document.querySelector("#track");
let position = 0;

function draw() {
  track.textContent = "-".repeat(position) + "@" + "-".repeat(9 - position);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight" && position < 9) {
    position = position + 1;
  } else if (event.key === "ArrowLeft" && position > 0) {
    position = position - 1;
  }
  draw();
});

draw();
```

网页一开始显示 `@---------`。按三次 → 之后，显示 `---@------`；然后按 ← 和 A 键，得到 `--@-------`（A 不符合任何一个条件，所以什么都不动）；再按三次 ←，得到 `@---------`——第三次被忽略了，因为在最左端 `position > 0` 为假。`<pre>` 元素用等宽字体显示文字，并保留其中的空格，所以跑道能对齐。`"-".repeat(3)` 是 `"---"`。

条件 `position < 9` 和 `position > 0` 让玩家留在跑道上；它们相当于 Scratch 游戏里“如果碰到舞台边缘”的检查。注意，`draw()` 在脚本末尾被调用了一次，用来在按任何键之前画出起始位置。真正的游戏会在 `<canvas>` 元素上绘图，而不是用文字，但结构是一样的——状态放在变量里，监听器改变状态，一个函数画出状态。
:::
:::

::: quiz
在跑道的例子里，玩家在位置9（最右端），访问者按了五次 →，再按两次 ←。玩家在哪里？
- [ ] 2
- [x] 7
- [ ] 12
- [ ] 9
::: solution
在位置9，`position < 9` 为假，所以按五次 → 什么也不发生。按两次 ← 各减去1：$9 - 2 = 7$。
:::
:::

交互网页必须让每个人都能使用。可以点击的东西要用真正的 `<button>` 元素，而不是带有点击监听器的 `<div>`：按钮可以用 Tab 键到达，用回车或空格键按下，读屏软件也会读出它是按钮，而 `<div>` 这些都做不到。另外，任何需要方向键的游戏，如果可能，也应该为使用触摸屏的人提供按钮。

::: history 事件与万维网
事件处理函数在1996年随 JavaScript 一起出现在 Netscape Navigator 2.0 里，写成 HTML 中的属性，例如 `<button onclick="addOne()">`。在旧网页里你仍然会见到这种写法，但它把行为混进了内容里。方法 `addEventListener` 让脚本与 HTML 分开，还允许同一个事件有几个监听器，它在2000年由 W3C 定为标准，不过有一种使用广泛的浏览器直到2011年才支持它。如今，事件不只用于网页：手机应用、桌面程序和游戏几乎都是事件驱动的，核心都是一个等待事情发生的循环。
:::

## 接下来学什么

有了事件，本课程就具备了网页应用的全部组成部分：结构、样式和行为。[[web-pages/publishing-and-accessibility]] 检查做好的网站，让每个人都能使用它——包括上面提到的键盘和读屏软件的检查——并把它发布到网上。像本章这样的状态机，会在 [[theory-of-computation]] 里认真学习。怎样规划、测试并制作一个更大的交互项目，是 [[software-projects]] 的主题。

::: summary
- **事件**是发生的某件事（`click`、`input`、`keydown`、`submit`）；**事件监听器**是每当它发生时浏览器就运行的函数：`element.addEventListener("click", handler)`。
- 传递的是函数 `handler`，而不是 `handler()`。
- 事件驱动的网页先设置监听器，然后**等待**。监听器外面的变量在事件之间保存网页的**状态**；状态机是规划它的好办法。
- `element.value` 是输入的内容——**总是字符串**；用 `Number` 转换。`checked` 是复选框的状态；`form.elements.name.value` 是选中的单选按钮。
- `"input"` 事件在每次改变时发生，用于实时更新；`"submit"` 事件在发送表单时发生——调用 `event.preventDefault()` 就能留在网页上。
- `document.addEventListener("keydown", …)` 和 `event.key` 对按键作出反应。
- 使用真正的按钮和标签，这样交互网页才能用键盘和读屏软件操作。
:::

## 习题

::: exercise 哪个事件？ {level=1}
对下面每种情况，你会监听哪个元素上的哪个事件？(a) “按下‘开始’按钮时，启动计时器。”(b) “访问者输入消息时，显示还剩多少个字符。”(c) “玩家按空格键时，跳起来。”(d) “发送订单表单时，改为显示一条感谢消息。”

::: solution
(a) “开始”按钮上的 `"click"`。(b) 消息框（或多行文本框）上的 `"input"`。(c) `document` 上的 `"keydown"`，并检查 `event.key === " "`。(d) 表单上的 `"submit"`，并使用 `event.preventDefault()`。
:::
:::

::: exercise 数一数点击 {level=1 check="13"}
一个网页显示一个数，从0开始，有三个按钮：+1（加1）、×2（加倍）和“重置”（设为0）。一位访问者依次按下 +1、×2、+1、×2、×2、+1。显示的数是多少？（输入这个数。）

::: solution
$0 \to 1 \to 2 \to 3 \to 6 \to 12 \to 13$。每次点击都运行一次它的监听器，按点击发生的顺序，改变同一个状态变量。
:::
:::

::: exercise 沉默的按钮 {level=1}
这个网页一加载就显示“点到了！”，之后点击按钮却没有任何反应。控制台里也没有错误。解释原因并改正。

```javascript
const button = document.querySelector("#go");
const message = document.querySelector("#message");

function showMessage() {
  message.textContent = "点到了！";
}

button.addEventListener("click", showMessage());
```

::: solution
带括号的 `showMessage()` 在添加监听器的时候就立刻调用了函数——所以“点到了！”马上出现——并把它的结果 `undefined` 传给 `addEventListener`，后者会忽略它，也不报错。应该传递函数本身：

```javascript
button.addEventListener("click", showMessage);
```
:::
:::

::: exercise 把两个输入框相加 {level=2}
一个网页有两个数字框 `#a` 和 `#b`，还有一个按钮。写出监听器，把它们的和显示在 `#out` 里。解释没有 `Number` 会出什么问题，以及有一个框为空时你的程序会显示什么。改进它，让它在这种情况下显示“请把两个框都填上。”。

::: solution
```javascript
document.querySelector("#go").addEventListener("click", function () {
  const a = document.querySelector("#a").value;
  const b = document.querySelector("#b").value;
  const out = document.querySelector("#out");
  if (a === "" || b === "") {
    out.textContent = "请把两个框都填上。";
  } else {
    out.textContent = Number(a) + Number(b);
  }
});
```

没有 `Number`，`value` 给出的是字符串，`+` 会把它们连接起来：2和3得到 `23`。没有 `if`，空的框会变成 `Number("")`，也就是0，所以求和时会悄悄地把缺少的数当作0——答案错了，却没有任何提示。
:::
:::

::: exercise 剩余字符 {level=2}
为一个最多50个字符的消息框写出 HTML 和 JavaScript，并在它下面显示一行字，在访问者输入的同时说明还剩多少个字符（空的时候是“还剩50个字符”）。（提示：字符串的 `length` 是它的字符个数。）

::: solution
```html
<label for="msg">你的消息</label>
<textarea id="msg" maxlength="50" rows="3"></textarea>
<p id="left">还剩50个字符</p>
```

```javascript
const box = document.querySelector("#msg");
const left = document.querySelector("#left");

box.addEventListener("input", function () {
  const remaining = 50 - box.value.length;
  left.textContent = `还剩${remaining}个字符`;
});
```

输入“Hello”，就会显示*还剩45个字符*。`maxlength="50"` 阻止访问者继续输入，所以 `remaining` 绝不会小于0。（想做得更讲究一些，可以在 `remaining` 是1时写“只剩1个字符”。）
:::
:::

::: exercise 一次与多次 {level=2 #ex-plural}
修改 [[#ex-counter]] 中计数器的 `addOne`，让网页在计数是1时显示*按钮只按过1次。*，其他时候显示*按钮按过……次。*（在英文网页里这种区分必不可少，因为英文写作 1 time，但 2 times。）修改时要让 `reset` 也同样生效，并且不要复制代码。

::: solution
修改 HTML，让脚本控制整个句子：`<p id="count">按钮按过0次。</p>`。然后把显示的工作放进一个函数里，供两个监听器使用：

```javascript
function show() {
  if (count === 1) {
    display.textContent = "按钮只按过1次。";
  } else {
    display.textContent = `按钮按过${count}次。`;
  }
}

function addOne() {
  count = count + 1;
  show();
}

function reset() {
  count = 0;
  show();
}
```

这和 [[#ex-keys]] 中的 `draw()` 是同样的模式：用一个函数显示当前的状态，每当状态改变就调用它。这样，显示状态的规则只写在一个地方。
:::
:::

::: exercise 显示正确答案 {level=3}
扩展 [[#ex-quiz]] 的测验，让每道题的 `fieldset`（第3题是 `p`）在打分后得到类 `right` 或 `wrong`，并用 CSS 给正确的答案加上绿色边框，给错误的答案加上红色边框。要确保第二次打分时边框能正确更新。

::: solution
在 HTML 里给三个容器加上 id——`<fieldset id="box1">`、`<fieldset id="box2">`、`<p id="box3">`——并写一个设置类的辅助函数：

```javascript
function mark(boxId, isRight) {
  const box = document.querySelector(boxId);
  box.classList.remove("right", "wrong");
  if (isRight) {
    box.classList.add("right");
  } else {
    box.classList.add("wrong");
  }
  return isRight;
}
```

在提交监听器里，`preventDefault()` 之后：

```javascript
let score = 0;
if (mark("#box1", form.elements.q1.value === "css")) {
  score = score + 1;
}
if (mark("#box2", form.elements.q2.value === "a")) {
  score = score + 1;
}
if (mark("#box3", Number(form.elements.q3.value) === 42)) {
  score = score + 1;
}
```

在 CSS 里：

```css
.right { border: 3px solid green; }
.wrong { border: 3px solid red; }
```

先去掉两个类，再添加其中一个，这样第二次打分才会正确：否则，先答错后答对的题会同时带有两个类。颜色不应该是唯一的信号——分不清红色和绿色的人会看不出来——所以最好再加上文字，例如让 `legend` 的文字以“✓ 正确”或“✗ 错误”结尾。
:::
:::

::: exercise 交通灯 {level=3}
一个网页模拟英国的交通灯，它的顺序是红 → 红黄同亮 → 绿 → 黄 → 红。一个按钮*下一步*让它往前走一步。(a) 把它画成状态机。(b) 写出脚本，把状态放在一个变量里，并在段落 `#light` 里显示状态。(c) 按多少次*下一步*，才能让灯从红色又回到红色？

::: solution
(a) 四种状态：红、红黄、绿、黄，一种事件：*下一步*。红 → 红黄 → 绿 → 黄 → 红。

(b)

```javascript
const light = document.querySelector("#light");
let state = "red";

function show() {
  if (state === "red") {
    light.textContent = "红灯：停";
  } else if (state === "redamber") {
    light.textContent = "红黄灯同亮：准备";
  } else if (state === "green") {
    light.textContent = "绿灯：道路畅通就可以走";
  } else {
    light.textContent = "黄灯：如果能安全停下就停";
  }
}

document.querySelector("#next").addEventListener("click", function () {
  if (state === "red") {
    state = "redamber";
  } else if (state === "redamber") {
    state = "green";
  } else if (state === "green") {
    state = "amber";
  } else {
    state = "red";
  }
  show();
});

show();
```

(c) 四次：循环里的每个箭头各一次。监听器只改变状态，然后调用 `show()`，所以“接下来发生什么”和“看起来怎样”这两项工作是分开的；以后的版本只要修改 `show`，就能把文字换成三个彩色的圆圈。
:::
:::
