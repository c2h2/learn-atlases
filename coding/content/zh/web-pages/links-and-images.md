一个网页是一张海报。许多网页连在一起就是一个网站——而千千万万个网站连在一起，就是万维网。把它们连起来的，是毫不起眼的**链接**：一段可以点击、带你去别处的文字。万维网的英文 World Wide Web 里的“web”是“蜘蛛网”的意思，说的就是所有这些链接在网页之间纵横交错，好像蜘蛛网上的丝线。

到目前为止，我们的网页都是单独的文本文件。在这一章里，我们要加上让万维网成为万维网的两样东西：网页之间的链接，以及图片。这两样都需要写出所指对象的*地址*，所以我们会花些时间讲地址，特别是像 `../images/cat.jpg` 这样的**相对**地址，它们是学生网站里链接失效、图片丢失的主要原因。我们还要学习用文字描述每张图片，让看不见图片的访问者也能了解。最后，我们会搭建一个由几个网页组成的小网站，每个网页上都有菜单。

## 链接 {#sec-links}

::: definition 链接 {#def-link}
**链接**（又叫**超链接**）用 `a` 元素制作（a 代表 *anchor*，“锚”）。它的 `href` 属性（代表 *hypertext reference*，“超文本引用”）给出要去的地址，它的内容就是访问者点击的东西：

```html
<a href="about.html">关于我们社团</a>
```

浏览器用下划线和不同的颜色显示链接文字，鼠标移到上面时，指针会变成一只手。点击链接，就会加载 `href` 中那个地址的网页。
:::

链接是*行内*元素，和 `<strong>` 一样：它放在段落、列表项或标题里面，是文字的一部分。

```html
<p>第一次来之前，请先阅读<a href="rules.html">社团规则</a>。</p>
```

链接的内容不一定是文字。把图像放在 `<a>` 元素里，图像就可以点击了；大多数网站的标志就是这样带你回到首页的。

::: example 三种链接 {#ex-link-kinds}
说明下面每个链接的作用。

```html
<a href="games.html">我们的游戏</a>
<a href="https://www.example.com/">示例网站</a>
<a href="#method">跳到做法</a>
```

::: solution
1. `games.html` 是一个文件名，前面没有文件夹也没有服务器，所以浏览器会**在当前网页所在的文件夹里**寻找 `games.html`，并加载它。
2. `https://www.example.com/` 是完整的地址，所以不管当前网页在哪里，浏览器都会去那台服务器。（`example.com` 是专门留给这类例子使用的名字；它真的存在，显示一个简短的网页。）
3. `#method` 以 `#` 开头，所以它指向**同一个网页**的某个部分：带有 `id="method"` 的元素，例如 `<h2 id="method">做法</h2>`。点击它，网页就会滚动到那个标题。一个 `id` 在它所在的网页里必须是唯一的——两个元素绝不能共用一个。这种链接很适合放在长网页顶部的目录里。

它们还可以组合起来：`recipes.html#method` 会打开另一个网页，并滚动到它的 `method` 标题处。
:::
:::

::: warning “点击这里”
链接文字应该说明链接通向哪里。“点击这里”“这个链接”或“更多”没有告诉读者任何信息，而且许多人不会一行一行地读网页：使用读屏软件的人经常让软件列出网页上的所有链接，如果列出来的是十个“点击这里”，就毫无用处。搜索引擎也会利用链接文字来了解目标网页讲的是什么。

- 不好：`想看我们的比赛结果，请<a href="results.html">点击这里</a>。`
- 更好：`看看我们的<a href="results.html">比赛结果</a>。`

使用 `target="_blank"` 时也要小心，它会在新标签页里打开链接。突然冒出来的新标签页会让许多访问者摸不着头脑，尤其是在手机上和使用读屏软件时，而且“后退”按钮也不起作用了。尽量少用，用的时候要在链接文字里说明（“（在新标签页中打开）”）。
:::

## 地址：绝对地址与相对地址 {#sec-addresses}

每个链接和每张图像都需要一个地址。地址有两种写法。

::: definition 绝对 URL 和相对 URL {#def-relative}
**绝对 URL** 是完整的地址，以协议开头：`https://www.example.com/pets/cats.html`。在任何网页上，它的意思都一样。

**相对 URL** 是*相对于它所在的网页*来写的。它没有协议和服务器名，浏览器从**包含当前网页的文件夹**出发，推算出完整的地址：

- `cats.html` 表示同一个文件夹里的文件 `cats.html`；
- `pets/cats.html` 表示进入文件夹 `pets`，再找文件 `cats.html`；
- `../index.html` 表示**向上**一级文件夹（`..` 是包含当前文件夹的那个文件夹），再找文件 `index.html`。
:::

链接到*别人的*网站时，用绝对 URL。在*你自己的*网站的网页之间链接时，用相对 URL。相对 URL 更短，最重要的是，整个网站搬家以后它们依然有效：无论从你自己的计算机、从U盘还是从服务器打开，网站都一样能用，因为文件之间的相对位置没有变。

下面是放在文件夹 `site` 里的一个小网站。文件夹和文件组成一棵树，就像网页的元素一样。

```text
site
├── index.html
├── about.html
├── pets
│   ├── cats.html
│   └── dogs.html
└── images
    ├── logo.png
    └── cat.jpg
```

要写一个相对 URL，就要在这棵树里找出从当前网页所在的文件夹到目标文件的路线。每**向上**一步写作 `..`，每**向下**一步写文件夹或文件的名字，各步之间用 `/` 隔开。

::: algorithm 沿着相对 URL 走 {#alg-relative}
```text
1. 从包含当前网页的文件夹出发。
2. 在每个“/”处把相对 URL 切成几个部分。
3. 从左到右，对每个部分：
     如果是“..”，就向上移到父文件夹；
     如果是“.”，就留在原处；
     否则，就向下进入叫这个名字的文件夹（或找到叫这个名字的文件）。
4. 最后到达的地方就是目标。如果那个文件不存在，
   这个链接就是失效的。
```
:::

::: widget graph
nodes: site@3,3; index.html@0.5,2; about.html@1.75,2; pets@3.25,2; images@5,2; cats.html@2.75,1; dogs.html@3.9,1; logo.png@4.75,1; cat.jpg@5.9,1
edges: site-index.html; site-about.html; site-pets; site-images; pets-cats.html; pets-dogs.html; images-logo.png; images-cat.jpg
algorithm: bfs
start: pets
caption: 网站的文件夹树。我们要在网页 cats.html 上写链接，它位于文件夹 pets 里，所以搜索从 pets 开始。运行到底，然后点击任意一个文件，查看从 pets 出发的路线。在树上每向上一步是一个“..”，每向下一步是一个名字：去 cat.jpg 的路线是向上到 site，向下到 images，再向下到 cat.jpg，所以链接是 ../images/cat.jpg。把起点改成 site，就能看到从 index.html 出发的路线。
:::

::: example 写相对 URL {#ex-relative}
在网页 `pets/cats.html` 上，写出下列文件的相对 URL：(a) `dogs.html`，(b) 首页 `index.html`，(c) 图片 `cat.jpg`。在首页 `index.html` 上，写出下列文件的相对 URL：(d) `cats.html`，(e) `logo.png`。

::: solution
从 `pets/cats.html` 出发时，我们从文件夹 `pets` 开始。

(a) `dogs.html` 在同一个文件夹里：**`dogs.html`**。
(b) `index.html` 在上一级文件夹里：**`../index.html`**。
(c) `cat.jpg` 要先向上一级，再向下进入 `images`：**`../images/cat.jpg`**。

从 `index.html` 出发时，我们从文件夹 `site` 开始。

(d) 向下进入 `pets`：**`pets/cats.html`**。
(e) 向下进入 `images`：**`images/logo.png`**。

如果网站发布在 `https://www.example.com/`（`site` 里的内容放在最顶层），浏览器就会把 (c) 变成 `https://www.example.com/images/cat.jpg`。这类答案都可以在控制台里用 JavaScript 的 `URL` 来验证：`new URL("../images/cat.jpg", "https://www.example.com/pets/cats.html").href` 得到 `'https://www.example.com/images/cat.jpg'`。
:::
:::

::: warning 每个网页上都用同样的链接
链接是相对于它*所在*的网页的。链接 `images/cat.jpg` 在 `index.html` 上有效，但把它复制到 `pets/cats.html` 里，浏览器就会去找 `pets/images/cat.jpg`，而这个文件并不存在——图片就丢失了。图片“在一个网页上能显示，在另一个网页上却不行”，这是最常见的原因。把菜单或图片从一个网页复制到另一个文件夹里的网页时，每个相对 URL 都要重新写。（以 `/` 开头的地址，例如 `/images/cat.jpg`，意思是“从网站的最顶层开始”，在每个网页上都一样，但只有网站放到服务器上以后才有效；如果直接从磁盘打开，`/` 表示整个硬盘的最顶层。）
:::

::: quiz
网页 `games/quiz.html` 里有 `<a href="../about.html">关于</a>`。这个链接会打开哪个文件？
- [ ] `games/about.html`
- [x] 包含 `games` 的那个文件夹里的 `about.html`
- [ ] `games/../quiz.html`
- [ ] 链接失效，因为 `about.html` 不在 `games` 里
::: solution
我们从当前网页所在的文件夹 `games` 出发；`..` 带我们向上到包含它的文件夹（网站的最顶层），在那里找到 `about.html`。
:::
:::

## 图像 {#sec-images}

::: definition img 元素 {#def-img}
`<img>` 是显示图片的空元素。它的 `src` 属性（*source*，来源）是图像文件的 URL，`alt` 属性（*alternative text*，**替代文字**）用文字简短地描述图片：

```html
<img src="images/cat.jpg" alt="一只橘猫在纸箱里睡觉" width="400" height="300">
```

`width` 和 `height` 属性给出图片的宽和高，以像素为单位。它们可以省略，但写上以后，浏览器在图片下载之前就能为它留出合适的空间，这样加载网页时文字不会跳来跳去。
:::

浏览器会用单独的请求向服务器索取图像文件，这在 [[web-pages/how-a-web-page-is-made#ex-requests]] 里已经见过。网上的图像通常使用下面几种格式之一：

| 格式 | 扩展名 | 适合 |
|---|---|---|
| JPEG | `.jpg` | 照片（有损压缩：文件小，只损失一点点细节） |
| PNG | `.png` | 截图、标志、边缘清晰的示意图；可以有透明的部分 |
| GIF | `.gif` | 简单的小动画 |
| WebP | `.webp` | 较新的格式，照片和图形都适用，通常比 JPEG 或 PNG 小 |
| SVG | `.svg` | 由形状和线条组成的图画，放到多大都很清晰 |

大小很重要。手机直接拍出的照片可能宽达4,000像素，有好几兆字节；而在网页上，它的显示宽度很少会超过1,000像素左右。把照片放到网站上之前，先做一个较小的副本，网页的加载速度就会快很多倍。[[data-representation/images]] 解释了图像文件的大小怎样取决于分辨率和颜色深度。

### 替代文字

许多人使用万维网时看不到图片：有盲人，他们用**读屏软件**听网页；有网速很慢、关掉了图像的人；还有图片加载失败的每一个人。对他们来说，`alt` 文字*代替*了图片。搜索引擎也用它来了解图片显示的是什么。

::: theorem 怎样写替代文字 {#thm-alt}
每个 `<img>` 都必须有 `alt` 属性。

1. 如果图片提供信息，替代文字就用一个短语或短句，说出看得见的访问者能从图中了解到什么。不要以“……的图像”开头或结尾——读屏软件本来就会说明这是图像。
2. 如果图片是链接或按钮，替代文字说明它通向哪里或有什么作用（“首页”），而不是它长什么样。
3. 如果图片纯粹是装饰，没有增加任何信息，就写 `alt=""`（空的），让读屏软件跳过它。
:::

::: proof
替代文字会在文中同样的位置被读出来，*代替*图片。所以检验替代文字好不好，就看这一点：如果用替代文字换掉图片，读者会不会失去他们需要的东西？对提供信息的图片来说，说出图片要点的描述就合格了；对链接来说，读者需要知道它通向哪里，而不是知道它是“一个蓝色的房子形状”；对装饰来说，任何描述都是他们不得不听完的噪音，所以沉默最好。完全不写 `alt` 是最糟的：许多读屏软件这时会读出文件名，例如“IMG 下划线 4071 点 JPG”。
:::

::: example 选择替代文字 {#ex-alt}
为每张图片写替代文字。

1. 在介绍学校郊游的网页上，一张全班在城堡前的照片。
2. 页眉里的社团标志，它是通往首页的链接。
3. 两节之间画的一条波浪线，只是装饰。
4. 一张条形图，显示有12名学生选择足球，8名选择舞蹈，5名选择国际象棋。

::: solution
1. `alt="学校郊游时我们班在城堡前"`——这是读者想从照片中了解的。
2. `alt="编程社首页"`——链接的作用。
3. `alt=""`——装饰。
4. 图表的要点是它的数据，所以替代文字应该给出数据：`alt="最受欢迎社团的条形图：足球12，舞蹈8，国际象棋5"`。如果图表更大，还要把数字写在网页的正文或表格里，让每个人都能读到。
:::
:::

### 带说明的图片

要给图片加上看得见的说明，就把它放在 `<figure>` 元素里，再配一个 `<figcaption>`：

```html
<figure>
  <img src="images/cat.jpg" alt="一只橘猫在纸箱里睡觉" width="400" height="300">
  <figcaption>比起昂贵的猫窝，橘子酱更喜欢纸箱。</figcaption>
</figure>
```

图片说明是给所有人看的，它为图片补充内容；替代文字是给看不见图片的人的，它代替图片。两者不应该只是互相重复。

### 这是谁的图片？

你在网上找到的图片属于制作它们的人。未经许可就把图片复制到自己的网站上，可能会违反著作权法，即使你的网站不以赚钱为目的也一样；直接链接到别人服务器上的图像文件（于是由他们的服务器花钱把图片发给你的访问者）也很不礼貌。请使用你自己的照片和图画、许可证允许再次使用的图片（例如许多知识共享（Creative Commons）图片——要按要求署名），或者先征得许可。未经本人允许，绝不要把别人的照片放到网上，尤其是其他孩子的照片。在发布之前，[[web-pages/publishing-and-accessibility]] 会再次讲到版权和隐私。

## 搭建一个小网站 {#sec-site}

网站需要有办法让人四处走动：一个**导航菜单**，每个网页上都有同样的链接，通常放在靠近顶部的地方。菜单就是一个链接的列表，所以用列表来标记，放在 `<nav>` 元素里。

::: example 带菜单的网站 {#ex-site}
搭建上面那个网站的首页和网页 `pets/cats.html`，每个网页都带有链接到“首页”“关于”“猫”和“狗”的菜单。然后点击每个链接进行检查。

::: solution
`index.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>我们的宠物</title>
  </head>
  <body>
    <header>
      <a href="index.html"><img src="images/logo.png" alt="我们的宠物首页" width="120" height="60"></a>
      <nav>
        <ul>
          <li><a href="index.html">首页</a></li>
          <li><a href="about.html">关于</a></li>
          <li><a href="pets/cats.html">猫</a></li>
          <li><a href="pets/dogs.html">狗</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>我们的宠物</h1>
      <p>来认识一下八（2）班的动物们。</p>
    </main>
  </body>
</html>
```

`pets/cats.html` 的结构相同，但每个相对 URL 都必须从文件夹 `pets` 出发：

```html
<header>
  <a href="../index.html"><img src="../images/logo.png" alt="我们的宠物首页" width="120" height="60"></a>
  <nav>
    <ul>
      <li><a href="../index.html">首页</a></li>
      <li><a href="../about.html">关于</a></li>
      <li><a href="cats.html">猫</a></li>
      <li><a href="dogs.html">狗</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1>猫</h1>
  <figure>
    <img src="../images/cat.jpg" alt="一只橘猫在纸箱里睡觉" width="400" height="300">
    <figcaption>橘子酱，它的主人是小丽。</figcaption>
  </figure>
</main>
```

检查时，打开每个网页，点击菜单里的每个链接（包括指向网页自己的链接）和标志。在 `cats.html` 上，四个菜单链接和标志分别通向 `index.html`、`about.html`、`cats.html`、`dogs.html` 和 `index.html`，两张图片都会出现。加载失败的图像会显示替代文字（或一个小小的“破损图片”图标）——这是快速发现错误路径的好办法。
:::
:::

对小网站来说，把同样的菜单复制到每个网页里，再手工修改路径，是没问题的。大型网站则用程序生成网页，这样菜单只需要写一次——你以后做项目时也许也会这样做。

链接还决定了一个网站逛起来方不方便。我们可以把网站画成一个**有向图**：每个网页是一个节点，每个链接是一个箭头。那么，从首页到任何其他网页所需的点击次数，就是沿着箭头走的最短路线的长度。

::: widget graph
nodes: 首页@2,3; 关于@0,2; 宠物@2,2; 游戏@4,2; 猫@1.4,1; 狗@2.6,1; 测验@4,1; 分数@4,0
edges: 首页>关于; 首页>宠物; 首页>游戏; 宠物>猫; 宠物>狗; 猫>狗; 狗>猫; 游戏>测验; 测验>分数; 关于>首页; 宠物>首页; 猫>首页; 狗>首页; 游戏>首页; 测验>首页; 分数>首页
algorithm: bfs
start: 首页
caption: 一个由八个网页组成、没有完整菜单的网站：每个箭头是一个链接。从“首页”开始的广度优先搜索给每个网页标上 d，即到达它所需的最少点击次数。哪个网页最难到达？现在把起点改成“猫”：从“猫”到“分数”要点击几次？如果每个网页上都有一个链接到“首页”“关于”“宠物”和“游戏”的菜单，那么从任何网页到其他任何网页都只要点击两次以内。
:::

::: quiz
在图中的网站上，一位访问者正在“分数”页。到达“狗”页最少要点击多少次？
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
::: solution
“分数”页只有一个链接，通向“首页”（点击1次）。从“首页”到“宠物”（2次），再从“宠物”到“狗”（3次）。没有更短的路线，因为“分数”页没有通向其他地方的链接。
:::
:::

::: history 万维网之前的超文本
把文档链接起来的想法，比能够显示它们的计算机还要早。1945年，美国工程师范内瓦·布什（Vannevar Bush）描述了“memex”，一张想象中的书桌，研究者可以用“路径”把文档连接起来，以后再沿着路径查看。20世纪60年代，特德·尼尔森（Ted Nelson）创造了**超文本**（hypertext）一词，用来称呼带有链接的文本；1968年，道格拉斯·恩格尔巴特（Douglas Engelbart）的团队演示了用鼠标点击的链接。蒂姆·伯纳斯-李（Tim Berners-Lee）在1989—1991年的贡献，是把超文本放到了互联网上：任何网页都可以用 URL 链接到世界上任何服务器上的任何其他网页。图片来得稍晚一些：`<img>` 元素由马克·安德森（Marc Andreessen）在1993年提出，他是 Mosaic 浏览器的制作者之一，而 Mosaic 是第一个能在网页文字中间显示图片的流行浏览器。
:::

## 接下来学什么

有了几个网页和图片，网站现在需要统一的外观：[[web-pages/css-styling]] 用一个共用的样式表让每个网页都有同样的颜色和字体，每个网页用 `<link>` 元素里的相对 URL 链接到它；[[web-pages/page-layout]] 把菜单列表变成一排按钮。在 [[web-pages/publishing-and-accessibility]] 里检查整个网站时，还会再讲到替代文字和链接文字。由网页和链接组成的图，正是搜索引擎寻找网页时所用的思想，见 [[how-the-internet-works/search-engines]]；广度优先搜索会在 [[algorithms-2/graph-search]] 里认真学习。

::: summary
- **链接**写作 `<a href="地址">文字</a>`。链接文字应该说明它通向哪里——绝不要写“点击这里”。
- **绝对 URL**（`https://…`）在每个网页上都一样，用来链接其他网站。**相对 URL** 从**当前网页所在的文件夹**开始推算：写名字表示向下，`..` 表示向上，`/` 隔开各步。在自己的网站里使用相对 URL。
- `#id` 链接到同一网页上带有那个 `id` 的元素。
- `<img src="…" alt="…" width="…" height="…">` 显示图片。使用照片前先把它缩小。
- **每张图像都需要替代文字**：说出图片告诉读者什么，或者带链接的图片有什么作用；装饰用 `alt=""`。
- 把相对 URL 复制到另一个文件夹里的网页上，通常就会失效；要检查每个网页上的每个链接和每张图片。
- 尊重版权：使用自己的图片，或使用开放许可的图片并署名，或者先征得许可。
- 网站的链接组成一个有向图；在每个网页上放一个菜单，就能让每个网页都只隔几次点击。
:::

## 习题

::: exercise 写链接 {level=1}
用 HTML 写出：(a) 文字为“开放时间”的链接，通向同一文件夹里的网页 `times.html`；(b) 文字为“国家中小学智慧教育平台”的链接，通向 `https://basic.smartedu.cn/`；(c) 文字为“回到顶部”的链接，通向同一网页上带有 `id="top"` 的元素。

::: solution
(a) `<a href="times.html">开放时间</a>`
(b) `<a href="https://basic.smartedu.cn/">国家中小学智慧教育平台</a>`
(c) `<a href="#top">回到顶部</a>`——并且在网页顶部的某个地方要有一个元素，例如 `<h1 id="top">…</h1>`。
:::
:::

::: exercise 绝对还是相对？ {level=1}
说出每个 URL 是绝对的还是相对的：`contact.html`、`https://www.example.com/contact.html`、`../images/map.png`、`#prices`、`games/snake.html`。对于相对的 URL，说说浏览器还需要什么信息才能找到文件。

::: solution
只有 `https://www.example.com/contact.html` 是绝对的。其他都是相对的：浏览器需要知道它们所在网页的地址，因为它要从那个网页的文件夹出发（对于 `#prices`，则是在那个网页里滚动）。
:::
:::

::: exercise 更好的替代文字 {level=1}
改进每个 `alt`：(a) `<img src="dog.jpg" alt="dog.jpg">`；(b) 在通往商店购物篮的链接上，`<img src="basket.png" alt="一个篮子图标的图像">`；(c) 一条装饰花边，`<img src="border.png" alt="一条漂亮的星星花边">`。

::: solution
(a) 按照狗在这个网页上的意义来描述它，例如 `alt="我们的狗胡椒正在接飞盘"`——文件名说明不了任何事情。(b) 说出链接的作用：`alt="购物篮"`（绝不要写“……的图像”）。(c) 装饰：`alt=""`。
:::
:::

::: exercise 它通向哪里？ {level=2}
一个网站的结构如下：

```text
site
├── index.html
├── images
│   └── logo.png
├── pets
│   └── dogs.html
└── games
    ├── quiz.html
    └── levels
        └── level1.html
```

在网页 `games/levels/level1.html` 上，写出下列文件的相对 URL：(a) `level2.html`（与 `level1.html` 在同一个文件夹里），(b) `quiz.html`，(c) `logo.png`，(d) `dogs.html`。

::: solution
我们从 `games/levels` 出发。

(a) `level2.html`
(b) `../quiz.html`——向上到 `games`。
(c) `../../images/logo.png`——向上到 `games`，再向上到 `site`，然后向下进入 `images`。
(d) `../../pets/dogs.html`。

用 JavaScript 的 `URL` 验证，假设网页是 `https://www.example.com/games/levels/level1.html`：四个答案在那台服务器上分别变成 `/games/levels/level2.html`、`/games/quiz.html`、`/images/logo.png` 和 `/pets/dogs.html`。
:::
:::

::: exercise 消失的照片 {level=2}
小明的网站有 `index.html`，有一个文件夹 `photos`，里面有 `Beach.JPG`，还有一个文件夹 `trips`，里面有 `summer.html`。小明在 `summer.html` 里写了 `<img src="photos/beach.jpg" alt="日落时的海滩">`。在他的笔记本电脑上，图片没有出现。找出两个错误，并给出正确的标签。

::: solution
1. 路径从文件夹 `trips` 出发，所以 `photos/beach.jpg` 表示 `trips/photos/beach.jpg`。小明需要先向上一级：`../photos/…`。
2. 文件叫 `Beach.JPG`，而不是 `beach.jpg`。有些计算机不区分大小写，但大多数网页服务器会区分，所以即使在家里看起来能用，上线后也会失效。最好把文件改名为 `beach.jpg`（小写），并使用

```html
<img src="../photos/beach.jpg" alt="日落时的海滩">
```
:::
:::

::: exercise 目录 {level=2}
一个长网页有三节，标题分别是“规则”“计分”和“小提示”。写出放在顶部、链接到每一节的目录，以及三个带有合适 `id` 的标题。

::: solution
```html
<nav>
  <h2>目录</h2>
  <ol>
    <li><a href="#rules">规则</a></li>
    <li><a href="#scoring">计分</a></li>
    <li><a href="#tips">小提示</a></li>
  </ol>
</nav>

<h2 id="rules">规则</h2>
<p>…</p>
<h2 id="scoring">计分</h2>
<p>…</p>
<h2 id="tips">小提示</h2>
<p>…</p>
```

每个 `id` 在网页上只出现一次，每个 `href` 都是 `#` 后面跟着完全相同的 `id`。
:::
:::

::: exercise 网页之间的点击 {level=3 check="4"}
在第二幅图中那个由八个网页组成的网站上，从“猫”页到“分数”页最少需要点击多少次？（输入点击次数。）

::: solution
4次。“猫”页的链接通向“狗”和“首页”。只有从“测验”才能到达“分数”，只有从“游戏”才能到达“测验”，只有从“首页”才能到达“游戏”。所以最短的路线是猫 → 首页 → 游戏 → 测验 → 分数。在图中从“猫”开始广度优先搜索，“分数”的标签是 d = 4。如果每个网页的菜单里都加上通向“游戏”的链接，就能减少到3次。
:::
:::

::: exercise 一个菜单用于所有网页 {level=3}
小雅想把网站的菜单只写一次，然后把同样的代码粘贴到每个网页里，不管它在哪个文件夹。(a) 解释为什么 [[#ex-site]] 里的相对链接做不到这一点。(b) 解释网站放到服务器上以后，以 `/` 开头的链接（例如 `/pets/cats.html`）怎样解决这个问题，以及为什么她直接从磁盘打开文件时这种链接不起作用。(c) 提出一种组织*小型*网站的办法，让普通的相对链接在每个网页上都一样。

::: solution
(a) 相对 URL 取决于它所在网页的文件夹：`pets/cats.html` 在 `index.html` 上是对的，在 `pets/dogs.html` 上却是错的，在那里它表示 `pets/pets/cats.html`。

(b) 以 `/` 开头的 URL 是从*网站的最顶层*（服务器的根目录）开始推算的，而不是从当前文件夹，所以 `/pets/cats.html` 在网站的每个网页上都表示同一个文件。从磁盘打开时，“最顶层”是整个硬盘的最顶层（在 Windows 上类似 `C:/`），所以 `/pets/cats.html` 会到那里去找 `pets` 文件夹，而它并不存在。（许多编辑器都能为你启动一个小型的本地网页服务器，开发时用它就能避免这个问题。）

(c) 把所有 HTML 网页都放在同一个顶层文件夹里（例如 `index.html`、`cats.html`、`dogs.html`、`about.html`），只把图像和样式表放进子文件夹。这样，每个网页上的链接都是 `cats.html` 和 `images/cat.jpg` 这种形式，在每个网页上都一样。
:::
:::
