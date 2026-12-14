每当你搜索东西、登录学校的系统、参加投票，或在网上商店选择T恤的尺码时，你都在填写**表单**。表单是万维网中方向相反的那一部分：不是服务器把网页发给你，而是*你*把信息发给服务器。带有表单的网页不再是一张海报，而是一场对话的开始。

在这一章里，我们用 HTML 制作表单：文本框、按钮、复选框、从几个选项中选一个的控件，以及下拉菜单。我们将学习为什么每个输入框都需要一个**标签**，浏览器怎样在发送之前检查输入的内容，以及——最重要的——按下按钮以后信息去了哪里，谁能看到它。最后这个问题和代码一样重要。表单是在向别人索取信息，所以制作表单是一份责任。

::: warning 练习用的表单与真实信息
本课程中的表单是用来练习的。绝不要制作向访问者索取真实个人信息的表单——全名、地址、电话号码、出生日期、照片、密码——也绝不要把你自己的真实信息填进练习用的表单，或填进任何你不信任的表单。请使用编造的数据，例如“Sam”和 `sam@example.com`（域名 `example.com` 是专门留给例子用的，所以没有真人会在那里收到邮件）。如果一个真实的项目确实需要收集信息，要和老师一起规划。
:::

## 第一个表单 {#sec-first-form}

::: definition 表单和表单控件 {#def-form}
**表单**是一个 `<form>` 元素，里面包含**表单控件**：访问者可以在其中输入、勾选、选择或按下的元素。最常见的控件是 `<input>`，它是一个空元素，`type` 属性决定它是哪种控件。每个要发送数据的控件都有 `name` 属性；发送表单时，浏览器把每个控件的名字和它的值一起发出去，组成一个**名值对**，例如 `nickname=Sam`。表单里的 `<button>` 用来发送（**提交**）表单。
:::

::: example 搜索框 {#ex-search}
下面是最小的有用的表单：一个框和一个按钮。每个部分起什么作用？

```html
<form action="search.html" method="get">
  <label for="q">搜索社团网站</label>
  <input type="search" id="q" name="q">
  <button type="submit">搜索</button>
</form>
```

::: solution
- `<form action="search.html" method="get">` 开始一个表单。`action` 是提交表单时数据要发往的 URL；`method` 说明怎样发送（后面详细讲）。
- `<label for="q">` 是告诉访问者这个框用来做什么的文字。它的 `for` 属性与输入框的 `id` 相同，这样标签就和输入框连在了一起。
- `<input type="search" id="q" name="q">` 是一个单行文本框（`search` 也是文本框，有些浏览器会给它加一个小小的“清除”叉号）。它的 `id` 供标签使用，`name` 供数据使用。
- `<button type="submit">` 发送表单。在文本框里按回车效果相同。

如果访问者输入 *robots* 并按下“搜索”，浏览器就会打开 `search.html?q=robots`：先是 `action` 里写的网页，后面跟着一个 `?` 和名值对。真正的搜索页会在服务器上运行一个程序，它读取 `q=robots`，并生成一个搜索结果网页。
:::
:::

注意 `id` 和 `name` 这两个不同的属性，初学者常常把它们弄混。`id` 在网页内部标识元素——供标签、CSS（`#q`）和 JavaScript 使用。`name` 是数据离开网页时所带的名字。它们常常取同样的值，就像这里一样，但作用不同；而且没有 `name` 的控件根本不会被发送。

## 标签 {#sec-labels}

::: theorem 每个控件都需要标签 {#thm-label}
给每个表单控件配一个看得见的 `<label>`，并把两者连在一起：可以让 `for` 与控件的 `id` 相同，也可以把控件放在标签里面：`<label>昵称 <input type="text" name="nickname"></label>`。
:::

::: proof
连在一起的标签能做到三件事，而只是写在框旁边的文字做不到。(1) 访问者进入输入框时，读屏软件会读出标签——“昵称，编辑文本”——所以盲人访问者知道该输入什么；单独的文字没有和框连起来，读屏软件只会说“编辑文本”。(2) 点击标签，光标就会进入输入框，或者勾选复选框，这让每个人都有了大得多的点击目标，在手机上尤其有用。(3) 输入时标签一直看得见，所以你可以随时核对这个框是做什么用的。
:::

::: warning 占位文字不是标签
`placeholder` 属性在空的输入框里显示灰色的示例文字（占位文字）：`<input type="email" placeholder="sam@example.com">`。它看起来是节省空间的妙招，但一开始输入它就消失了，颜色常常太浅看不清，而且许多读屏软件不把它当作标签。占位文字只能用来给出答案的*例子*，并且要另外配上正式的标签。
:::

## 控件的种类 {#sec-controls}

| 控件 | HTML | 用于 |
|---|---|---|
| 文本框 | `<input type="text">` | 短文字：昵称、城镇 |
| 电子邮件 | `<input type="email">` | 电子邮件地址（手机会显示带 @ 的键盘） |
| 数字 | `<input type="number" min="1" max="10">` | 某个范围内的整数（带有上下箭头） |
| 密码 | `<input type="password">` | 显示为圆点的文字 |
| 复选框 | `<input type="checkbox">` | 是/否；一组里可以同时勾选几个 |
| 单选按钮 | `<input type="radio">` | 从一组中选择**恰好一个** |
| 下拉菜单 | `<select>` 配合 `<option>` | 从列表中选一个（节省空间） |
| 多行文本框 | `<textarea rows="4"></textarea>` | 几行文字 |
| 日期 | `<input type="date">` | 日期，可以从日历中挑选 |
| 滑块 | `<input type="range" min="0" max="10">` | 大致的数量 |
| 按钮 | `<button type="submit">` | 发送表单 |

单选按钮的英文名是 **radio button**（收音机按钮），来自老式汽车收音机上的按钮：按下一个，其他的就会弹起来。浏览器知道哪些按钮是一组，因为它们的 `name` 相同。选中其中一个，就会取消之前选中的那个。还要注意一件你做不到的事：一旦选中了组里的某一个，再点它一次并不能取消，所以没有办法回到“什么都没选”（除非重置整个表单）。在下面这幅图里，一步一步地看看这一组可能的状态。

::: widget fsm
states: 未选=什么都没选; S=小号; M=中号; L=大号
start: 未选
transitions: 未选,小号,S; 未选,中号,M; 未选,大号,L; S,小号,S; S,中号,M; S,大号,L; M,小号,S; M,中号,M; M,大号,L; L,小号,S; L,中号,M; L,大号,L
caption: 把一组三个单选按钮看作状态机：每个圆圈是这一组可能的一种状态，每个箭头是一次点击。按不同的顺序点击按钮。不管你怎么做，这一组总是恰好处于一种状态——最多选中一个尺码——而且没有箭头回到“什么都没选”。如果必须允许“无所谓”，就要为它单独设一个单选按钮。复选框则不同：每个复选框都有自己的两种状态，勾选和未勾选，与其他的无关。
:::

::: example 社团报名表 {#ex-signup}
写一个用来加入（虚构的）学校社团的表单，询问昵称、年龄（11到14岁）、T恤尺码（三选一）、哪个社团（从列表中选），以及是否想收到通讯。

::: solution
```html
<form action="thanks.html" method="get">
  <p>
    <label for="nickname">昵称</label>
    <input type="text" id="nickname" name="nickname" required maxlength="20">
  </p>
  <p>
    <label for="age">年龄</label>
    <input type="number" id="age" name="age" min="11" max="14">
  </p>
  <fieldset>
    <legend>T恤尺码</legend>
    <input type="radio" id="size-s" name="size" value="S">
    <label for="size-s">小号</label>
    <input type="radio" id="size-m" name="size" value="M">
    <label for="size-m">中号</label>
    <input type="radio" id="size-l" name="size" value="L">
    <label for="size-l">大号</label>
  </fieldset>
  <p>
    <label for="club">社团</label>
    <select id="club" name="club">
      <option value="chess">国际象棋</option>
      <option value="coding" selected>编程</option>
      <option value="drama">戏剧</option>
    </select>
  </p>
  <p>
    <input type="checkbox" id="news" name="news" value="yes">
    <label for="news">给我发送社团通讯</label>
  </p>
  <button type="submit">加入</button>
</form>
```

需要注意的地方：

- 三个单选按钮共用 `name="size"`，所以只能选中一个；每个都有自己的 `id` 供标签使用，还有一个选中时会被发送的 `value`。`<fieldset>` 把它们归为一组，`<legend>` 是整组的标签——读屏软件会先说“T恤尺码，分组”，再读“小号，单选按钮”。
- 每个 `<option>` 都有要发送的 `value` 和要显示的文字；`selected` 让“编程”成为一开始的选择。
- 复选框只有在勾选时才发送 `news=yes`；如果没有勾选，就不会发送任何关于它的内容。
- 每个控件放在各自的 `<p>` 里，只是为了让它独占一行；用 CSS 可以把表单排得更整齐（例如，用弹性布局把每个标签和输入框排成一行）。

如果访问者输入 *Sam & Max*，填入12，选择“大号”，并勾选通讯，浏览器就会发送这些名值对：

```text
nickname=Sam & Max
age=12
size=L
club=coding
news=yes
```
:::
:::

::: quiz
一个表单有“是”和“否”两个单选按钮，但访问者可以同时选中两个。最可能的错误是什么？
- [ ] 它们的 `name` 相同
- [x] 它们的 `name` 不同
- [ ] 它们的 `id` 不同
- [ ] 它们缺少 `<fieldset>`
::: solution
浏览器按 `name` 给单选按钮分组：名字相同的按钮组成一组，其中只能选中一个。如果名字不同，每个按钮就自成一组。`id` 不同是正确的，也是必需的，每个标签对应一个。
:::
:::

## 检查输入 {#sec-validation}

人们输入时会出错：年龄框里输入了字母，电子邮件地址漏掉了 @，不该空着的框空着。HTML5 让浏览器能在表单发送*之前*检查许多这类问题。这叫作**验证**。

::: definition 验证属性 {#def-validation}
- `required`——输入框不能为空（单选按钮组必须选中一个）。
- `min` 和 `max`——允许的最小和最大的数（或日期）。数字框还只允许整数，除非 `step` 另有规定（`step="0.5"`）。
- `maxlength` 和 `minlength`——允许的最长和最短的文字。
- `type="email"`——文字必须具有电子邮件地址的样子。

访问者提交时，浏览器检查每个控件。如果有任何一项检查不通过，它就不发送表单；它会在第一个问题旁边显示一条消息，例如*值必须小于或等于14。*，并把光标放到那里。
:::

::: example 浏览器接受什么？ {#ex-validate}
一个表单里有 `<input type="number" name="n" min="1" max="10">` 和 `<input type="email" name="e" required>`。浏览器接受下面哪些值？

(a) 数字框：0、1、5.5、10、11、什么都不填；
(b) 电子邮件框：什么都不填、`sam`、`sam@example`、`sam@example.com`、`sam @example.com`。

::: solution
(a) 接受1和10——边界值本身是允许的。0和11超出了范围。5.5被拒绝，因为除非 `step` 另有规定，数字框只允许以1为一步的整数。*空的*框被接受：数字框没有 `required`，所以允许留空。

(b) 空的框被拒绝（`required`），`sam`（没有 @）和 `sam @example.com`（有空格）也被拒绝。`sam@example` 和 `sam@example.com` 都被接受。前一个令人意外，但浏览器只检查文字是否有地址的*样子*——某些字符，一个 @，再加某些字符——而不检查这个地址是否存在。（这些答案是对每个值调用浏览器自己的 `checkValidity()` 方法验证过的。）
:::
:::

最后这一点引出了关于验证的最重要的规则。

::: theorem 服务器必须再检查一遍 {#thm-server-check}
在浏览器里做的检查能帮助诚实的访问者改正错误，但不能依赖它们。网站在使用数据之前，必须在服务器上把所有数据再检查一遍。
:::

::: proof
浏览器的检查在*访问者的*计算机上运行，而网站的主人控制不了那台计算机。任何人都可以打开开发者工具，从自己那份网页里删掉 `required` 或 `max` 属性，或者使用不做检查的旧浏览器，或者用一个根本不是浏览器的程序向 `action` 的 URL 发送数据。所以，到达服务器的数据可能违反表单规定的任何规则。只有在网站主人能够控制的服务器上所做的检查才可以信任。这就是联网系统把所有输入都当作不可信的原因——保护数据库免受注入命令攻击，用的也是同样的思想，见 [[networks-and-security/defences]]。
:::

## 信息去了哪里 {#sec-where}

提交表单时，浏览器把名值对变成一段文本，发送到 `action` 里的 URL。`method` 说明怎样发送。

::: definition GET 和 POST {#def-get-post}
使用 `method="get"` 时，数据加在 URL 末尾的 `?` 后面，写成用 `&` 连接的 `name=value` 对：

```text
thanks.html?nickname=Sam+%26+Max&age=12&size=L&club=coding&news=yes
```

空格变成 `+`，在 URL 里有特殊含义的字符写成 `%` 加一个十六进制代码——值里面的 `&` 变成 `%26`，这样就不会被误认为是名值对之间的 `&`。GET 适合搜索和筛选：这样的 URL 可以加入书签，也可以分享。

使用 `method="post"` 时，同样的文本放在**请求里面**发送，而不在 URL 里。POST 适合任何会改变服务器上内容的操作（加入社团、发布消息），以及任何私密的内容：URL 里的数据会留在浏览器的历史记录和服务器保存的记录里。
:::

::: widget packets
message: nickname=Sam+%26+Max&age=12&size=L&club=coding&news=yes
size: 6
seed: 2
caption: 报名表的数据正装在数据包里前往服务器。运行它，看看这些碎片怎样沿不同的路线穿过网络，又怎样按顺序重新排好。途中的每台路由器都会传递这些数据包；使用 HTTPS 时，它们的内容是加密的，所以路由器读不懂，但收到它们的网站能读到全部内容。
:::

::: quiz
哪个表单应该使用 `method="post"` 而不是 `method="get"`？
- [ ] 图书馆目录的搜索框
- [ ] 按价格给商品列表排序的下拉菜单
- [x] 在班级博客上发表评论的表单
- [ ] 选择显示日历中哪个月份的表单
::: solution
发表评论会改变服务器上的内容（存储了一条新评论），所以应该用 POST。另外三个只是*请求*一个网页——搜索结果、排好序的列表、某个月份——适合用 GET：得到的 URL 可以加入书签或分享，再次加载也没有坏处。
:::
:::

另一端的服务器运行一个程序——用 Python、PHP、JavaScript 或别的语言编写——它读取这些名值对，再次检查（[[#thm-server-check]]），然后用它们做些事情：存入数据库，发送电子邮件，或生成一个搜索结果网页。编写这样的程序超出了本课程的范围；[[databases-and-sql/why-databases]] 说明了数据通常存放在哪里。直接从磁盘打开、没有服务器的表单，不会把数据送到什么有用的地方：浏览器只是加载 `action` 的网页，把数据放在它的 URL 里。在 [[web-pages/events-and-interaction]] 里，我们会改用 JavaScript *在网页里*读取表单的值，这完全不需要服务器——测验网页就是这样给你的答案打分的。

::: example 隐私检查 {#ex-privacy}
一名学生为班级的“最喜欢的书”调查设计了一个表单，有这些输入框：全名、家庭住址、出生日期、电子邮件、最喜欢的书，以及为什么喜欢它。她应该保留哪些？

::: solution
对每个输入框都问一问：*这个信息要用来做什么？* 这项调查需要最喜欢的书和喜欢的理由。家庭住址和出生日期完全用不上，所以应该去掉；收集不需要的信息，只会增加泄露的风险。匿名调查也不需要全名和电子邮件——如果她想避免重复投票，用班级代码或名字（不带姓）就够了。改进后的表单有三个输入框：名字（选填）、最喜欢的书（必填）和理由（选填）。这条原则——只为了说得清的目的，收集需要的数据——叫作**数据最小化**，它是英国、欧盟、中国和许多其他地方的数据保护法律的一部分（见 [[computing-and-society/data-and-privacy]]）。
:::
:::

在任何真实的表单里输入之前，先看三样东西：地址栏里的挂锁和 `https://`（这样数据在途中是加密的）；网站是不是你认识并信任的（仔细检查地址——诈骗网站会模仿真网站的外观，见 [[digital-citizenship/spotting-scams]]）；以及它索取的每项信息有没有理由。如果拿不准，就问问信任的大人。

::: history 万维网上的表单
最早的网页只能读。表单于1993年出现在 Mosaic 等试验性的浏览器里，1995年随 HTML 2.0 成为标准的一部分——从那一刻起，万维网成了可以*做*事情的地方：搜索、订购、注册、发帖。在将近二十年里，对表单输入的每项检查都得用 JavaScript 编写，而且许多表单用读屏软件很难操作。2014年完成的 HTML5 增加了用于电子邮件地址、数字、日期和滑块的控件，以及 `required`、`min` 和 `max` 检查，让浏览器能自己完成最常见的工作——而且对每个人都以同样的方式工作，包括使用辅助技术的人。
:::

## 接下来学什么

接下来的两章用 JavaScript 让网页“活”起来。在 [[web-pages/javascript-basics]] 里，我们学习这种语言；在 [[web-pages/events-and-interaction]] 里，我们读取访问者在表单中输入的内容并立刻作出反应，不用向服务器发送任何东西——会自己打分的测验、计算器、密码强度检测器。表单数据在网络中的旅程在 [[networks-and-security/protocols-and-layers]] 里讲，HTTP 的请求和响应在 [[networks-advanced/the-web-and-http]] 里详细讲解。

::: summary
- `<form>` 包含**控件**；按下 `<button type="submit">` 时，每个控件的 `name` 和值作为一个**名值对**发送出去。
- `id` 把控件与它的标签（以及 CSS 和 JavaScript）连起来；`name` 给它的数据命名。
- **每个控件都需要一个连在一起的 `<label>`**（`for` = `id`）。占位文字不是标签。
- 控件：`text`、`email`、`number`、`password`、`checkbox`、`radio`（`name` 相同 = 一组，恰好选中一个）、`<select>`、`<textarea>`、`date`、`range`。用带有 `<legend>` 的 `<fieldset>` 给单选按钮分组。
- `required`、`min`、`max`、`maxlength` 和 `type="email"` 让浏览器在发送之前检查输入——只检查它的样子。**服务器必须总是再检查一遍。**
- `action` 是数据要去的地方；`method="get"` 把数据放在 URL 里，`method="post"` 把数据放在请求里面。
- 只收集你需要的信息，使用 HTTPS，绝不在练习用的表单里收集或输入真实的个人信息。
:::

## 习题

::: exercise 选择控件 {level=1}
下面每种情况你会用哪种控件？(a) 票的张数，从1到6；(b) “我同意社团规则”；(c) 从一道测验题的四个答案中选一个；(d) 从将近200个国家的列表中选一个；(e) 几句话的留言；(f) 比赛的日期。

::: solution
(a) `<input type="number" min="1" max="6">`。(b) 复选框。(c) 四个 `name` 相同的单选按钮，放在 `fieldset` 里，用题目作 `legend`。(d) `<select>` 下拉菜单（200个单选按钮会占满网页）。(e) `<textarea>`。(f) `<input type="date">`。
:::
:::

::: exercise 加上标签 {level=1}
改写下面的代码，让每个输入框都有一个正确连接的标签。

```html
<form>
  最喜欢的颜色：<input type="text" name="colour">
  <input type="checkbox" name="subscribe"> 用电子邮件告诉我最新消息
</form>
```

::: solution
```html
<form>
  <p>
    <label for="colour">最喜欢的颜色</label>
    <input type="text" id="colour" name="colour">
  </p>
  <p>
    <input type="checkbox" id="subscribe" name="subscribe" value="yes">
    <label for="subscribe">用电子邮件告诉我最新消息</label>
  </p>
</form>
```

每个标签的 `for` 都与一个 `id` 相同。现在点击“用电子邮件告诉我最新消息”就会勾选复选框，读屏软件也会把每个标签和它的控件一起读出来。（把每个控件放在自己的 `<label>` 里面也是正确的。）
:::
:::

::: exercise 接受几个？ {level=1 check="3"}
一个输入框是 `<input type="number" min="1" max="10">`。提交表单时，浏览器接受下面几个值：0、1、5.5、10、11、7？（输入被接受的值的个数。）

::: solution
3个：1、10和7。0和11超出了范围，5.5不是整数，除非 `step` 允许，数字框会拒绝它。
:::
:::

::: exercise 预测 URL {level=2}
访问者在文本框里输入 *red fox*，选择第二个选项，不勾选复选框，然后提交这个表单。浏览器会打开哪个 URL？

```html
<form action="animals.html" method="get">
  <input type="text" name="q" value="">
  <select name="sort">
    <option value="az">按字母顺序</option>
    <option value="new">最新</option>
  </select>
  <input type="checkbox" name="photos" value="yes">
  <button>开始</button>
</form>
```

::: solution
`animals.html?q=red+fox&sort=new`

文本框发送 `q=red fox`，其中的空格写成 `+`；下拉菜单发送所选选项的 `value`，即 `new`（而不是它的文字“最新”）；没有勾选的复选框什么也不发送。表单里的 `<button>` 默认会提交表单。（真正的表单还需要给三个控件都加上标签！）
:::
:::

::: exercise 混乱的单选按钮 {level=2}
找出并改正测验表单中这道题的问题。访问者可以选中好几个答案，而且点击文字没有任何反应。

```html
<p>CSS 代表什么？</p>
<input type="radio" name="a1" value="cascading"> Cascading Style Sheets（层叠样式表）
<input type="radio" name="a2" value="computer"> Computer Style Sheets（计算机样式表）
<input type="radio" name="a3" value="creative"> Creative Style Sheets（创意样式表）
```

::: solution
三个按钮的名字不同，所以每个都自成一组，可以全部选中；要给它们同样的名字。那些文字是单独的文字，不是标签，所以点击它们没有反应，读屏软件也无法把它们和按钮联系起来；要给每个按钮一个 `id` 和一个标签。另外，题目应该是 `fieldset` 的 `legend`：

```html
<fieldset>
  <legend>CSS 代表什么？</legend>
  <input type="radio" id="q1-a" name="q1" value="cascading">
  <label for="q1-a">Cascading Style Sheets（层叠样式表）</label>
  <input type="radio" id="q1-b" name="q1" value="computer">
  <label for="q1-b">Computer Style Sheets（计算机样式表）</label>
  <input type="radio" id="q1-c" name="q1" value="creative">
  <label for="q1-c">Creative Style Sheets（创意样式表）</label>
</fieldset>
```
:::
:::

::: exercise 制作反馈表单 {level=2}
写一个收集学校网站反馈的表单，用 POST 发送到 `feedback.html`，要有：一个必填的1到5分的评分（控件由你选择），一组复选框，询问访问者使用过哪些网页（首页、社团、新闻），一条选填的、最多500个字符的评论，以及一个发送按钮。不要询问姓名或电子邮件。

::: solution
一种可能的答案：

```html
<form action="feedback.html" method="post">
  <fieldset>
    <legend>这个网站对你有多大用处？</legend>
    <input type="radio" id="r1" name="rating" value="1" required>
    <label for="r1">1</label>
    <input type="radio" id="r2" name="rating" value="2">
    <label for="r2">2</label>
    <input type="radio" id="r3" name="rating" value="3">
    <label for="r3">3</label>
    <input type="radio" id="r4" name="rating" value="4">
    <label for="r4">4</label>
    <input type="radio" id="r5" name="rating" value="5">
    <label for="r5">5</label>
  </fieldset>
  <fieldset>
    <legend>你使用过哪些网页？</legend>
    <input type="checkbox" id="p-home" name="pages" value="home">
    <label for="p-home">首页</label>
    <input type="checkbox" id="p-clubs" name="pages" value="clubs">
    <label for="p-clubs">社团</label>
    <input type="checkbox" id="p-news" name="pages" value="news">
    <label for="p-news">新闻</label>
  </fieldset>
  <p>
    <label for="comment">有什么意见吗？（选填）</label>
    <textarea id="comment" name="comment" rows="4" maxlength="500"></textarea>
  </p>
  <button type="submit">发送反馈</button>
</form>
```

在一个单选按钮上写 `required`，整组就都是必填的。一组复选框可以共用一个名字：如果勾选了两个，就会发送两个名值对，`pages=home&pages=news`。反馈适合用 POST，因为它是在发送要存储的内容，而不是请求一个网页。
:::
:::

::: exercise 破解你自己的表单 {level=3}
一个网页用 `<input type="number" name="tickets" min="1" max="5">` 出售抽奖券。一步一步地说明，访问者怎样才能发送 `tickets=500`，而不违反任何法律、也不使用任何特殊软件（只在自己屏幕上的那份网页里操作），以及网站的服务器应该怎样应对。为什么这并不会让 `max` 属性变得没有用？

::: solution
访问者打开开发者工具，在 Elements 面板里找到这个输入框，删掉 `max="5"`（或把它改成1000）——这只修改了他自己浏览器里的那份网页。现在浏览器的检查允许500，提交时就会发送 `tickets=500`。（他也可以用别的程序来发送这个请求。）所以服务器必须再检查一遍（[[#thm-server-check]]）：它的程序应该拒绝任何不是1到5的整数的值，并返回一个有帮助的错误网页。

`max` 仍然有用：它在发送任何内容之前，就立刻告诉诚实的访问者限制是多少，并用他们自己的语言给出清楚的提示。浏览器的检查是为了方便，服务器的检查是为了安全。好的网站两样都有。
:::
:::

::: exercise 真正需要什么？ {level=3}
一所（虚构的）学校想做一个预约家长会面谈的在线表单。初稿询问：家长全名、孩子全名、孩子的班级、家长的电话号码、家庭住址、孩子的出生日期、任课老师，以及希望的时间。对每一项，决定是否保留，并说明理由。然后说说表单应该使用哪种 `method`、为什么，以及网页的地址必须以什么开头。

::: solution
- 家长姓名、孩子的姓名和班级：**保留**——老师必须知道谁要来、谈的是哪个孩子。
- 任课老师和希望的时间：**保留**——它们就是预约本身。
- 电话号码：**也许保留，作为选填**——如果预约需要改动，它会有用，但电子邮件地址或学校现有的联系系统可能已经能满足需要。
- 家庭住址和孩子的出生日期：**去掉**——学校已经有这些信息，预约也用不到它们。再收集一次只会增加风险。

表单应该使用 `method="post"`，因为它会创建一个预约（改变了服务器上的内容），而且包含个人数据，不应该出现在 URL、浏览器历史记录或服务器的地址记录里。网页必须通过 HTTPS 提供（地址以 `https://` 开头），这样数据在前往学校服务器的途中是加密的。学校的服务器在存储之前，必须再次检查每个值。
:::
:::
