到目前为止，我们的网页看起来很朴素：白色背景上用标准字体显示的黑色文字，粗体的标题，带下划线的蓝色链接。这是浏览器的**默认样式**，世界上所有没有设置样式的网页看起来都差不多。可是，同样的 HTML 可以打扮成完全不同的样子——活泼的或严肃的，明亮的或安静的，像报纸或像漫画。2003年，一个名为 *CSS Zen Garden*（CSS 禅意花园）的网站让这一点出了名：它提供一个固定不变的 HTML 网页，邀请设计师寄来样式表，结果几百个样式表把同样的文字变成了几百个看起来完全不同的网页。

负责打扮的语言就是 **CSS**。在这一章里，我们学习 CSS 规则是怎样构成的，把规则放在哪里才能让整个网站共用，颜色怎样写（包括到处都能见到的六位代码，例如 `#ff8800`），怎样选择字体，以及怎样用**选择器**和**类**让规则正好对准我们想要的元素。最后，我们要回答每个写 CSS 的人第一天就会遇到的问题：两条规则意见不一致时，哪一条获胜？

## 规则、选择器和属性 {#sec-rules}

样式表是由一条条**规则**组成的。每条规则说明给哪些元素设置样式，以及怎样设置。

::: definition CSS 规则 {#def-rule}
一条 **CSS 规则**有一个**选择器**，用来选出规则适用的元素，还有一个写在花括号里的**声明**块。每条声明由**属性**、冒号、**值**和分号组成：

```css
h1 {
  color: navy;
  font-size: 40px;
}
```

这里的选择器是 `h1`，所以规则适用于每个 `h1` 元素。它有两条声明：属性 `color` 的值是 `navy`（海军蓝），属性 `font-size` 的值是 `40px`（40像素）。
:::

在 CSS 里，空格和换行无关紧要，所以写在一行里的 `h1 { color: navy; font-size: 40px; }` 是同一条规则；上面那种每行一条声明的排法是通常的风格，因为它容易阅读，也容易修改。分号用来*隔开*声明——严格地说，最后一条声明可以不用分号，但养成总是写上的习惯，以后再加一行就不会出错。

CSS 里的注释写在 `/*` 和 `*/` 之间：

```css
/* 主标题：深蓝色，大号 */
h1 {
  color: navy;
}
```

::: example 第一个样式表 {#ex-first-css}
这个样式表会对网页做什么？

```css
body {
  background-color: lightyellow;
  font-family: Verdana, sans-serif;
}
h1 {
  color: darkgreen;
  text-align: center;
}
p {
  line-height: 1.5;
}
```

::: solution
- 整个网页的背景变成浅黄色，所有文字都用 Verdana 字体——如果访问者的设备上没有 Verdana，就用设备上标准的**无衬线**（sans-serif）字体（笔画末端没有叫作“衬线”的小装饰的字体）。
- 每个 `h1` 标题都是深绿色，并且居中。
- 每个段落的行距是字高的1.5倍，这让长段文字更容易阅读。

注意，标题也用了 Verdana，虽然没有哪条规则这样说。许多属性，包括字体和文字颜色，都会被**继承**：除非有规则另作规定，元素会沿用父元素的值。在 `body` 上设置一次字体，就为整个网页设置了字体。
:::
:::

## CSS 放在哪里 {#sec-where}

写 CSS 的地方有三处。

1. **外部样式表**：一个单独的文件，例如 `style.css`，在每个网页的 `<head>` 里链接到它：

   ```html
   <link rel="stylesheet" href="style.css">
   ```

   `rel="stylesheet"` 说明这是哪种文件；`href` 是它的 URL，相对于网页来写，和链接完全一样。
2. 在某个网页的 `<head>` 里放一个 **`<style>` 元素**，把规则写在里面。这些规则只影响那一个网页。
3. 在某个元素上写 **`style` 属性**：`<p style="color: red;">`。它只影响那一个元素。

::: theorem 使用一个外部样式表 {#thm-external}
把网站的样式放在一个外部样式表里，每个网页都链接到它。`<style>` 和 `style` 属性只用来做快速试验。
:::

::: proof
这就是把关注点分离（[[web-pages/how-a-web-page-is-made#thm-separation]]）付诸实践。使用一个外部样式表，网站的每个网页自动拥有同样的外观，修改设计只需要改一个文件，而且样式表只下载一次，其他网页都从浏览器的缓存里取用。如果使用 `style` 属性，同样的声明会被复制到几百个元素里；要修改设计，就得逐个编辑，HTML 也会变得很难读。
:::

::: example 从不同文件夹的网页链接 {#ex-link-css}
[[web-pages/links-and-images]] 里的那个网站，在顶层文件夹里 `index.html` 的旁边有 `style.css`，在文件夹 `pets` 里有一些网页。分别写出 `index.html` 和 `pets/cats.html` 所用的 `<link>` 元素。

::: solution
在 `index.html` 上：`<link rel="stylesheet" href="style.css">`。

在 `pets/cats.html` 上：`<link rel="stylesheet" href="../style.css">`——先向上一级文件夹，和任何相对 URL 一样。如果子文件夹里的某个网页突然看起来没有样式，而其他网页都正常，首先要检查的就是它的 `<link>` 里的路径是否写错了。在开发者工具里，Network（网络）选项卡会显示对 `style.css` 的请求失败，状态是404（未找到）。
:::
:::

## 颜色 {#sec-colours}

最常用的两个颜色属性是 `color`（文字的颜色）和 `background-color`（文字后面背景的颜色）。颜色值有好几种写法。

::: definition 颜色值 {#def-colour-values}
- **颜色名称**：CSS 认识将近150个名称，例如 `red`（红）、`navy`（海军蓝）、`tomato`（番茄红）、`gold`（金色）和 `lightyellow`（浅黄）。
- **RGB 值**：`rgb(255, 136, 0)` 给出红光、绿光和蓝光的量，每个都是0（没有）到255（最强）之间的整数。屏幕把这三种光混合起来，产生各种颜色：`rgb(0, 0, 0)` 是黑色，`rgb(255, 255, 255)` 是白色，`rgb(255, 255, 0)` 是黄色（红光加绿光）。
- **十六进制颜色**：`#ff8800` 用**十六进制**给出同样的三个数，每个占两位：红 `ff`，绿 `88`，蓝 `00`。
:::

为什么是0到255？每种光的量存储在一个8位的**字节**里，而8位有 $2^8 = 256$ 种组合，也就是0到255这些数。两位十六进制数正好是一个字节，因为每个十六进制数字代表4位二进制。所以，十六进制颜色就是把颜色的三个字节写成六个十六进制数字——设计师喜欢它就是这个原因。[[data-representation/hexadecimal]] 完整地讲解了十六进制；这里只需要知道一点：在两位的十六进制数里，第一位表示有几个十六，第二位表示有几个一，其中 A = 10，B = 11，……，F = 15。

::: widget binary
bits: 8
value: 136
hex: true
caption: 一个颜色通道就是一个字节。这是 #ff8800 中绿色的量：二进制10001000，十六进制88，十进制136。拨动各个位，得到255（十六进制 FF，最亮）和0（十六进制00，没有）。再找出128（十六进制80）：一半的亮度。一个字节能表示多少种不同的绿色的量？
:::

::: example 十六进制与 RGB 互相转换 {#ex-hex}
(a) 把 `#ff8800` 转换成 `rgb(…)` 值，并说说它大致是什么颜色。(b) 把 `rgb(51, 102, 204)` 写成十六进制颜色。

::: solution
(a) 两位一组拆开：`ff`、`88`、`00`。

- `ff` = $15 \times 16 + 15 = 255$（红色最强）；
- `88` = $8 \times 16 + 8 = 136$（绿色大约一半）；
- `00` = $0$（没有蓝色）。

所以 `#ff8800` 是 `rgb(255, 136, 0)`：最强的红色加上一些绿色，没有蓝色，也就是橙色。

(b) 把每个数除以16：$51 = 3 \times 16 + 3$，所以是 `33`；$102 = 6 \times 16 + 6$，所以是 `66`；$204 = 12 \times 16 + 12$，而12是 C，所以是 `cc`。这个颜色是 `#3366cc`，一种中等的蓝色。（大写或小写字母无关紧要：`#3366CC` 是同一种颜色。如果每一组的两个数字都相同，CSS 还允许用三位的简写形式：`#36c`。）
:::
:::

你不必在脑子里计算颜色：每种开发者工具里都有取色器，能用全部三种形式显示颜色。但是，能大致读懂十六进制代码——“红很多，绿一点，没有蓝：橙色”——有助于你看懂别人写的样式表。

::: warning 是 colour 还是 color？
CSS 使用美式拼写：`color`、`background-color`、`center`、`gray`。如果你按英式拼写写成 `colour: red;` 或 `text-align: centre;`，浏览器不认识这个属性或值，就会**一声不响地忽略这条声明**——没有错误提示，只是没有效果。其他会悄悄失效的声明还有：漏掉冒号（`color red;`），值和单位之间有空格（`font-size: 20 px;`），两条声明之间漏掉分号（两条会被当成一条有错的声明）。漏掉 `}` 更糟：下一条规则会被吞进这一条里。如果某个样式没有出现，就打开开发者工具：Styles（样式）面板会显示与该元素匹配的每条规则，浏览器看不懂的声明会被划掉，并标上警告标志。
:::

## 字体和文字 {#sec-fonts}

| 属性 | 例子 | 作用 |
|---|---|---|
| `font-family` | `Georgia, serif` | 字体；列出几种选择，使用第一种可用的 |
| `font-size` | `18px`、`1.5rem` | 字的大小 |
| `font-weight` | `bold`、`normal` | 粗细 |
| `font-style` | `italic` | 斜体字 |
| `text-align` | `left`、`center`、`right` | 各行靠左、居中或靠右对齐 |
| `line-height` | `1.5` | 行距，是字号的几倍 |
| `text-decoration` | `none`、`underline` | 文字下方（或穿过文字）的线；`none` 去掉链接的下划线 |

访问者的计算机只能显示它已有的字体。所以 `font-family` 要写成一个列表，最后是一种**通用字体族**——`serif`（衬线）、`sans-serif`（无衬线）或 `monospace`（等宽，每个字母一样宽，像代码那样）——通用字体族总是存在的。网站也可以让字体随网页一起下载，但每多一种字体，就多一个要下载的文件。

大小可以用**像素**（`px`）表示，也可以用 `rem`：`1rem` 是浏览器的标准文字大小（通常是16像素），所以 `1.5rem` 就是它的一倍半。当访问者在浏览器设置里调大文字时，以 `rem` 为单位的大小会跟着变大，这对看小字困难的人很重要，所以许多设计师喜欢用它来设置文字大小。

## 选择元素：选择器和类 {#sec-selectors}

选择器为 `p` 的规则会给*每个*段落设置样式。我们常常只想给其中一些设置样式：一个表示警告的段落，或者列表中已完成的任务。为此，我们在 HTML 里给元素贴上标记，再在选择器里使用这些标记。

::: definition 类和 id {#def-class}
**class** 属性给元素一个或多个标记，用空格隔开：`<p class="note">`，`<li class="done urgent">`。这种标记叫作**类**，许多元素可以共用一个类。**id** 属性给元素一个在所在网页上唯一的名字：`<p id="footer">`。起名字时，要描述这个元素*是什么*（`note`，注释；`done`，已完成），而不是它看起来什么样（`red-text`，红色文字）——外观可能会变，含义不会变。
:::

::: definition 选择器 {#def-selectors}
| 选择器 | 选中 |
|---|---|
| `p` | 每个 `p` 元素（**类型选择器**） |
| `.note` | 每个带有类 `note` 的元素（**类选择器**：类名前面加一个点） |
| `#footer` | 带有 `id="footer"` 的元素（**id 选择器**） |
| `p.note` | 每个带有类 `note` 的 `p` 元素（同时满足两者——没有空格） |
| `nav a` | `nav` 元素*里面任何位置*的每个 `a` 元素（**后代选择器**：一个空格） |
| `h1, h2` | 每个 `h1` 和每个 `h2`（**选择器组**：一个逗号） |
| `a:hover` | 鼠标指针停在上面时的 `a` 元素（**伪类**） |
:::

一个点、一个空格、一个逗号，这些小小的差别会完全改变意思，所以值得借助集合来体会一下。把网页上的元素想成一个大集合。类型选择器 `p` 选出一个集合，类选择器 `.note` 选出另一个集合。把它们连在一起写成 `p.note`，表示**同时**在两个集合里的元素——也就是重叠的部分。用逗号写成 `p, .note`，表示**至少**在其中一个集合里的元素。

::: widget venn
sets: 2
labels: 段落; note类
expr: 段落 & note类
caption: 左边的圆是网页上 p 元素的集合，右边的圆是带有 class="note" 的元素的集合。涂色的重叠部分就是 p.note 选中的元素。输入 段落 | note类 ，看看选择器组 p, .note 选中什么；输入 note类 - 段落 ，看看带有这个类但不是段落的元素（例如带有 class="note" 的 li）。
:::

::: example 选中了哪些元素？ {#ex-which}
对于下面的网页，每个选择器选中多少个元素：`p`、`.note`、`p.note`、`p, .note`、`ul li`、`#footer`、`p .note`？

```html
<h1>社团新闻</h1>
<p>欢迎来到新闻页。</p>
<p class="note">体育馆星期五关闭。</p>
<ul>
  <li class="note">请带上水壶。</li>
  <li>训练下午4点开始。</li>
</ul>
<p id="footer">由社团秘书撰写。</p>
```

::: solution
| 选择器 | 个数 | 哪些 |
|---|---|---|
| `p` | 3 | 三个段落 |
| `.note` | 2 | 第二个段落和第一个列表项 |
| `p.note` | 1 | 第二个段落 |
| `p, .note` | 4 | 三个段落和第一个列表项 |
| `ul li` | 2 | 两个列表项 |
| `#footer` | 1 | 最后一个段落 |
| `p .note` | 0 | 在 `p` *里面*、带有类 `note` 的元素——一个也没有 |

最后一个说明了空格有多重要：`p.note`（没有空格）是带有这个类的段落，`p .note`（有空格）是段落里面带有这个类的东西。每个答案都可以在控制台里验证：`document.querySelectorAll("p .note").length` 得到 `0`。JavaScript 使用的选择器和 CSS 一样，我们会在 [[web-pages/javascript-basics]] 里看到。
:::
:::

::: example 给菜单和待办清单设置样式 {#ex-classes}
写出 CSS，让 `nav` 里的链接在深蓝色背景上显示为白色、没有下划线，鼠标指针移到上面时变成橙色；并让带有类 `done` 的待办事项显示为灰色，并划掉。

::: solution
```css
nav {
  background-color: #1a237e;
}
nav a {
  color: white;
  text-decoration: none;
}
nav a:hover {
  color: orange;
}
li.done {
  color: gray;
  text-decoration: line-through;
}
```

配合这样的 HTML：

```html
<nav>
  <a href="index.html">首页</a>
  <a href="todo.html">待办</a>
</nav>
<ul>
  <li class="done">写好首页</li>
  <li>添加照片</li>
</ul>
```

`nav a` 只影响菜单里的链接；网页上的其他链接保持原来的样式。要把一项任务标记为已完成，只需把 HTML 中的 `<li>` 改成 `<li class="done">`，样式就会跟着变——我们从不在 HTML 里写“灰色”。
:::
:::

## 规则意见不一致时 {#sec-cascade}

如果两条规则给同一个元素的同一个属性设置了不同的值，会怎样？假设样式表里有 `p { color: blue; }` 和 `.note { color: green; }`。`<p class="note">` 和两条都匹配。浏览器总是用同一种方法解决这类冲突，这个过程叫作**层叠**（cascade）——也就是 CSS 里的 C。

::: theorem 层叠（简化版） {#thm-cascade}
当几条声明设置同一个元素的同一个属性时：

1. `style` 属性里的声明胜过样式表里的任何规则；
2. 否则，选择器更**具体**的规则获胜：id 选择器胜过类选择器，类选择器胜过类型选择器（id 更多的选择器更具体；id 一样多时，类更多的更具体；类也一样多时，类型更多的更具体）；
3. 如果选择器同样具体，**后**出现的规则获胜。

如果没有规则设置某个元素的某个属性，那么可继承的属性（例如 `color` 或 `font-family`）从父元素那里取值；其他属性取默认值。
:::

第2条背后的想法是：越具体的选择器，表达的愿望越特别。“所有段落都是蓝色”是一个笼统的愿望；“注释是绿色”涉及的元素更少；“页脚是红色”只涉及一个元素。如果笼统的愿望胜过特别的愿望，那就奇怪了。

::: example 谁获胜？ {#ex-cascade}
每段文字是什么颜色？

```css
p { color: blue; }
.note { color: green; }
p { color: purple; }
#footer { color: red; }
body { color: brown; }
```

```html
<p>一</p>
<p class="note">二</p>
<p class="note" id="footer">三</p>
<h2>四 <em>五</em></h2>
<div class="note" style="color: orange;">六</div>
```

::: solution
| 文字 | 颜色 | 原因 |
|---|---|---|
| 一 | 紫色 | 有两条 `p` 规则匹配，同样具体；后面的获胜 |
| 二 | 绿色 | `.note`（类）胜过两条 `p` 规则（类型），不管顺序如何 |
| 三 | 红色 | `#footer`（id）胜过 `.note` 和 `p` |
| 四 | 棕色 | 没有规则设置 `h2` 的颜色，所以它继承 `body` 的颜色 |
| 五 | 棕色 | 从 `h2` 继承，而 `h2` 又从 `body` 继承 |
| 六 | 橙色 | `style` 属性胜过样式表里的每条规则 |

（在控制台里用 `getComputedStyle` 读出浏览器计算的颜色，依次是 `rgb(128, 0, 128)`、`rgb(0, 128, 0)`、`rgb(255, 0, 0)`、两次 `rgb(165, 42, 42)` 和 `rgb(255, 165, 0)`：紫、绿、红、棕和橙。）
:::
:::

::: quiz
样式表里有 `#menu a { color: white; }`，后面还有 `a { color: yellow; }`。在带有 `id="menu"` 的元素里面，链接是什么颜色？
- [ ] 黄色，因为那条规则在后面
- [x] 白色，因为第一个选择器更具体
- [ ] 浏览器默认的链接颜色，因为规则有冲突
- [ ] 第一个链接是白色，其余是黄色
::: solution
“后面的获胜”只用来在*同样*具体的规则之间作决定。`#menu a` 里有一个 id，所以比 `a` 更具体，在它适用的地方都由它获胜。菜单外面的链接只匹配 `a`，是黄色的。
:::
:::

::: quiz
哪个选择器只选中在带有 `id="today"` 的元素里面、并带有类 `done` 的列表项？
- [ ] `#today, li.done`
- [x] `#today li.done`
- [ ] `#today.li.done`
- [ ] `today li .done`
::: solution
空格表示“在里面”：`#today li.done` 是 `#today` 里面某处带有类 `done` 的 `li`。用逗号的写法选中的是互相独立的两组元素；`#today.li.done` 是一个 id 为 `today`、并带有类 `li` 和 `done` 的元素；而没有 `#` 的 `today` 会去找一个名叫 `today` 的元素（并不存在）。
:::
:::

::: history 万维网的样式表
最早的浏览器让*读者*选择字体和颜色，网页作者几乎没有控制权。20世纪90年代中期，万维网流行起来，浏览器厂商在 HTML 里加入了 `<font color="red">` 这样的标签，把外观混进了内容里。1994年10月，与蒂姆·伯纳斯-李（Tim Berners-Lee）一起在 CERN 工作的哈肯·维姆·莱（Håkon Wium Lie）提出了《层叠 HTML 样式表》（*Cascading HTML Style Sheets*）：使用单独的规则，既有作者的，也有读者的，通过层叠结合起来。伯特·博斯（Bert Bos）加入了这项工作，W3C 在1996年12月发布了 CSS 第一级。此后多年，各浏览器对它的支持进展缓慢，而且参差不齐，所以2003年的 CSS Zen Garden 展示出仅凭一个样式表就能做到什么时，才会给人留下那么深刻的印象。如今 CSS 分成许多独立的模块来发展——颜色、字体、布局、动画——每个模块各自更新。
:::

## 接下来学什么

到目前为止，我们设置的是盒子里*内容*的样式：文字、颜色和字体。在 [[web-pages/page-layout]] 里，我们要设置盒子本身的样式——大小、边框和间距——并把它们排成能适应屏幕的行和列。类和选择器在 [[web-pages/javascript-basics]] 里还会出现，在那里，脚本用 `document.querySelector` 查找元素，并通过添加和去掉类来改变网页的样式。怎样选择对比度足够、人人都能看清的颜色，是 [[web-pages/publishing-and-accessibility]] 的一部分。

::: summary
- 一条 **CSS 规则**由**选择器**和花括号里的声明 `property: value;`（属性: 值;）组成。
- 把网站的样式放在一个**外部样式表**里，用 `<link rel="stylesheet" href="style.css">`（相对 URL）链接。
- 颜色：名称，或 `rgb(r, g, b)`（每个量为0–255），或十六进制 `#rrggbb`——每种颜色两位十六进制数字（一个字节）。
- CSS 按美式英语拼写 `color` 和 `center`；浏览器看不懂的东西都会被悄悄忽略，所以要用开发者工具检查。
- `font-family` 是一个列表，以 `serif`、`sans-serif` 或 `monospace` 结尾；颜色和字体从父元素**继承**。
- 选择器：`p`（类型），`.note`（类），`#footer`（id），`p.note`（两者都满足），`nav a`（在里面），`h1, h2`（任一个），`a:hover`。
- 按含义而不是按外观给类起名，用类而不是用 `style` 属性来设置样式。
- 发生冲突时，`style` 属性胜过样式表；然后是更**具体**的选择器获胜（id > 类 > 类型）；再然后是**后**出现的规则获胜。
:::

## 习题

::: exercise 说出各部分的名称 {level=1}
在规则 `.warning { background-color: gold; font-weight: bold; }` 中，指出选择器、每个属性和每个值，并说出这条规则影响哪些元素。

::: solution
选择器是 `.warning`。属性有 `background-color`（值为 `gold`）和 `font-weight`（值为 `bold`）。它影响每个带有类 `warning` 的元素，不管是哪种类型的元素，让它们有金色的背景和粗体的文字。
:::
:::

::: exercise 有多少绿色？ {level=1 check="102"}
在颜色 `#3366cc` 中，绿色的量是多少（0到255之间）？（输入这个数。）

::: solution
绿色那一组是 `66`，即 $6 \times 16 + 6 = 102$。（完整的颜色是 `rgb(51, 102, 204)`。）
:::
:::

::: exercise 写 CSS {level=1}
写一个样式表，让网页背景为 `#f0f8ff`，所有文字使用 Arial 字体（或任何无衬线字体），所有 `h2` 标题为栗色（`maroon`），每个带有类 `intro` 的段落字高20像素并且是斜体。

::: solution
```css
body {
  background-color: #f0f8ff;
  font-family: Arial, sans-serif;
}
h2 {
  color: maroon;
}
p.intro {
  font-size: 20px;
  font-style: italic;
}
```

如果只有段落带有这个类，单独写 `.intro` 也可以。字体设置在 `body` 上，由所有元素继承。
:::
:::

::: exercise 数一数匹配的元素 {level=2 check="4"}
对于 [[#ex-which]] 中的网页，选择器 `h1, p` 选中多少个元素？（输入元素的个数。）

::: solution
4个：`h1` 和三个段落。逗号表示“任一个”，所以凡是 `h1` 或 `p` 的元素都会被选中。
:::
:::

::: exercise 为什么没有效果？ {level=2}
这个样式表有四个错误，没有一条规则能按预期工作。找出并改正它们。

```css
body {
  background-colour: lightblue;
  font-family: Verdana sans-serif
}
h1 {
  color: navy
  text-align: centre;
}
note {
  color: red;
}
```

::: solution
1. `background-colour` 必须写成 `background-color`。
2. 字体列表的各个选择之间需要逗号：`Verdana, sans-serif;`。没有逗号，浏览器会把 `Verdana sans-serif` 读成*一种*字体的名字，而这种字体并不存在，于是退回到默认字体。（那里漏掉的分号没有造成问题，只是因为它是最后一条声明。）
3. 在 `h1` 规则里，`navy` 后面没有分号，所以 `color: navy text-align: centre;` 被当成一条有错的声明，两条都失效；而且 `centre` 必须写成 `center`。
4. `note` 选择的是*名叫* `note` 的元素，这种元素并不存在；类选择器需要一个点：`.note`。

```css
body {
  background-color: lightblue;
  font-family: Verdana, sans-serif;
}
h1 {
  color: navy;
  text-align: center;
}
.note {
  color: red;
}
```
:::
:::

::: exercise 什么颜色？ {level=2}
使用这个样式表，三个列表项分别是什么颜色？

```css
li { color: black; }
#jobs li { color: blue; }
.urgent { color: red; }
li.urgent { color: orange; }
```

```html
<ul id="jobs">
  <li>喂猫</li>
  <li class="urgent">交作业</li>
</ul>
<ul>
  <li class="urgent">给平板电脑充电</li>
</ul>
```

::: solution
- “喂猫”：蓝色。它匹配 `li`（一个类型）和 `#jobs li`（一个 id 和一个类型）；有 id 的第二个更具体。
- “交作业”：蓝色。它匹配全部四条规则。`#jobs li` 里有一个 id，而一个 id 胜过任意多个类，所以它胜过 `li.urgent` 和 `.urgent`。（出乎意料吧！如果作者想让紧急的任务显示为橙色，可以用选择器 `#jobs li.urgent`。）
- “给平板电脑充电”：橙色。它匹配 `li`、`.urgent` 和 `li.urgent`；`li.urgent` 有一个类和一个类型，比 `.urgent`（只有一个类）更具体。
:::
:::

::: exercise 给具体程度打分 {level=3}
比较选择器的一种方法是数出（id 的个数，类的个数，类型的个数），然后像比较一个数的各位数字那样比较，先比 id。给出 `nav a`、`.menu a:hover`（伪类算作类）、`#top`、`ul li.done` 和 `p` 的计数，并把这些选择器按从最不具体到最具体的顺序排列。

::: solution
| 选择器 | id | 类 | 类型 |
|---|---|---|---|
| `p` | 0 | 0 | 1 |
| `nav a` | 0 | 0 | 2 |
| `ul li.done` | 0 | 1 | 2 |
| `.menu a:hover` | 0 | 2 | 1 |
| `#top` | 1 | 0 | 0 |

从最不具体到最具体：`p`、`nav a`、`ul li.done`、`.menu a:hover`、`#top`。“像各位数字那样”比较：$(0,1,2)$ 小于 $(0,2,1)$，因为类的个数不同，所以根本不用看类型的个数；而 $(1,0,0)$ 因为有 id，胜过其他所有的。由于 id 的优势这么大，许多设计师在 CSS 里干脆不用 id 选择器，而使用类，这样规则更容易被覆盖。
:::
:::

::: exercise 深色主题 {level=3}
一个网站的所有网页都链接到 `style.css`，其中的规则和颜色是这样写的：

```css
body { background-color: white; color: #222222; }
nav { background-color: #eeeeee; }
a { color: #1a237e; }
```

说明怎样只修改 `style.css` 就让整个网站变成“深色主题”（深色背景、浅色文字），并写出新的规则。然后说明怎样利用 `body` 上的一个类，做一个能在两种主题之间切换的*开关*——哪一部分要用 JavaScript 写？

::: solution
修改这三条规则，例如：

```css
body { background-color: #121212; color: #eeeeee; }
nav { background-color: #333333; }
a { color: #90caf9; }
```

每个网页都使用同一个样式表，所以所有网页会同时改变——这就是关注点分离的作用。（链接的颜色也必须改：原来的深蓝色在深色背景上几乎看不见。）

要做开关，就保留浅色的规则，再加上只有当 `body` 带有类 `dark` 时才适用的规则：

```css
body.dark { background-color: #121212; color: #eeeeee; }
body.dark nav { background-color: #333333; }
body.dark a { color: #90caf9; }
```

这些规则比浅色的规则更具体，所以只要有这个类，它们就会获胜。开关本身是 HTML 里的一个按钮，唯一需要的 JavaScript 就是在按钮被点击时给 `body` 添加或去掉类 `dark`——[[web-pages/events-and-interaction]] 会讲怎样做。颜色仍然留在 CSS 里。
:::
:::
