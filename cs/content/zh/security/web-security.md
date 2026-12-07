你在一个浏览器标签页里登录着自己的银行，在另一个标签页里看一份菜谱。菜谱页面来自一个你从未听说过的服务器，它还带来了一个广告网络的脚本、第三家公司的字体和第四家公司的视频播放器。所有这些代码都在你的计算机上运行，就在保存着你银行会话的同一个程序里，离你的账户余额只有几个像素之遥。这并非每天都酿成灾难，是**浏览器安全模型**的功劳：这是一套由浏览器实施的规则，规定哪些代码可以看到哪些数据。而它有时仍然酿成灾难，是因为这些规则有边缘，也因为构建在 Web 上的应用总在犯三个老错误——让数据在服务器上被解释为代码（**注入**），让数据在浏览器中被解释为代码（**跨站脚本**），以及让一个站点花掉用户在另一个站点拥有的权限（**跨站请求伪造**）。

本章研究这个模型和这三个错误，大部分篇幅用于防御：参数化查询、上下文相关的输出编码、内容安全策略、cookie 属性和防伪造令牌。对每一种缺陷，我们都提出[[security/security-principles]]中的问题——什么是被信任的，不可信的输入从哪里进入，以及哪种设计能消除整个一类缺陷而不只是其中一例。示例都是为本课编写的玩具程序，在你自己的机器上针对内存数据库或普通字符串运行；这里的任何内容都不应拿到你不拥有或未获授权测试的站点上去尝试。HTTP 本身——请求、响应、首部字段、cookie 和 TLS——见[[networks/application-layer]]，SQL 见[[databases/sql]]。

## 浏览器安全模型

浏览器是一个运行互不信任的程序的操作系统：每个页面都是某人的代码，而用户的数据——cookie、保存的口令、其他页面的内容——必须受到保护、免遭其侵害。保护的单位不像[[security/access-control]]中那样是用户或程序，而是代码的来源之处。

::: definition 源 {#def-origin}
一个 URL 的**源**（origin）是三元组（协议，主机，端口），其中省略的端口表示该协议的默认端口（`http` 为$80$，`https` 为$443$）。如果两个 URL 的三元组相等，就称它们是**同源的**（same-origin），否则是**跨源的**（cross-origin）。路径、查询和片段不起任何作用。
:::

::: example 比较源 {#ex-origins}
下列 URL 中哪些与 `https://shop.example/cart` 同源？
::: solution
```python
from urllib.parse import urlsplit

DEFAULT_PORT = {"http": 80, "https": 443}

def origin(url):
    """URL 的源：三元组（协议，主机，端口）。"""
    u = urlsplit(url)
    return (u.scheme, u.hostname, u.port or DEFAULT_PORT[u.scheme])

base = "https://shop.example/cart"
for other in ["https://shop.example/pay?id=7",
              "https://shop.example:443/",
              "http://shop.example/cart",
              "https://shop.example:8443/cart",
              "https://img.shop.example/logo.png",
              "https://shop.example.evil.test/cart"]:
    same = origin(base) == origin(other)
    print(f"{other:38} {'same origin' if same else 'cross-origin'}")
```

```console
https://shop.example/pay?id=7          same origin
https://shop.example:443/              same origin
http://shop.example/cart               cross-origin
https://shop.example:8443/cart         cross-origin
https://img.shop.example/logo.png      cross-origin
https://shop.example.evil.test/cart    cross-origin
```

路径不同仍是同源；协议、端口或主机不同则不是。子域是一个不同的主机。最后一行是人们容易看错的：主机是**完整的**名字 `shop.example.evil.test`，它属于控制 `evil.test` 的人，无论它前两个标签看起来多么令人放心。主机是作为完整名字、从右向左读来比较的。
:::
:::

::: definition 同源策略 {#def-sop}
在**同源策略**（same-origin policy，SOP）下，运行在一个文档中的脚本，只有当另一个资源——另一个窗口或框架的 DOM、它自己发出的请求的响应、该源的本地存储——与该文档同源时，才可以读取和修改该资源的内容与状态。包含在页面中的脚本以**页面**的源运行，无论脚本文件本身是从哪里加载的。
:::

这个策略是浏览器的引用监视器（[[security/access-control#def-refmon]]）：菜谱页面无法伸手进入银行的标签页，无法读取银行的页面，也无法查看银行存储的数据，因为它的源不同。现代浏览器用操作系统的隔离来支撑这条规则，把不同的站点放在不同的进程中（**站点隔离**，site isolation），这样即使一个页面渲染器被攻破——见[[security/memory-safety]]——也无法读取另一个站点的内存。

这个策略的三个特点决定了后面的一切。

**它限制的是读，而不是发送。** 一个页面可以引发对任何源的请求：它可以嵌入来自任何地方的图片、脚本、样式表和框架，可以链接到任何地方，也可以向任何地方提交表单。Web 正是建立在这种嵌入之上的，不可能把它收回。页面不能做的是**读取**一个跨源请求的响应（它看到的是一张被渲染出来的图片、一段被执行的脚本、一个它无法窥视内部的框架）。跨站请求伪造就生存在“可以发送”与“可以读取”之间的缝隙里。

**被包含的脚本是被完全信任的。** 定义中的第二句话意味着，一个从广告网络或公共库托管站加载脚本的页面，把页面拥有的一切权力都交给了那个脚本。包含第三方代码，就是决定扩大可信计算基；**子资源完整性**（subresource integrity）——一个给出脚本文件预期哈希值的属性——至少能把代码钉死在经过评审的那个版本上。

**放宽是显式的。** **跨源资源共享**（cross-origin resource sharing，CORS）让服务器可以选择允许被读取：一个带有首部 `Access-Control-Allow-Origin: https://shop.example` 的响应告诉浏览器，来自该源的脚本可以读取它。对于可能以普通表单所不能的方式改变状态的请求，浏览器会先发送一个**预检**（preflight）`OPTIONS` 请求来征求许可。CORS 是一个由资源所有者发布、由浏览器实施的访问控制表；一个把任何请求源都回显到该首部中、同时又允许携带凭据的服务器，等于为自己关掉了同源策略。

### Cookie 与环境权限

HTTP 是无状态的，所以一个已登录的会话由一个**会话 cookie** 来表示：认证（[[security/authentication]]）之后，服务器发送带有一个长随机标识符的 `Set-Cookie: session=…`，浏览器在之后发往该服务器的请求中把它送回。这个标识符是一种持有者凭据（bearer credential）：在会话的生存期内，谁出示了它，谁**就是**该用户。

关键的规则是浏览器如何决定何时附加一个 cookie：依据请求的**目的地**，而不是依据是哪个页面引发了它。历史上，任何发往 `bank.example` 的请求都会携带 `bank.example` 的 cookie，即使该请求是由另一个站点上的表单触发的。无需请求者指明就被自动行使的权限，称为**环境权限**（ambient authority），它是混淆代理（confused deputy）问题的前提条件（[[security/access-control]]）。cookie 的各种属性就是为收窄它而存在的。

| 属性 | 作用 | 防御什么 |
|---|---|---|
| `Secure` | 只通过 HTTPS 发送 | 会话泄露给在路观察者（[[security/network-security#def-net-adversary]]） |
| `HttpOnly` | 脚本无法通过 `document.cookie` 读取 | 被注入的脚本窃取 cookie |
| `SameSite=Strict`、`Lax` 或 `None` | 控制 cookie 是否随跨站请求一起发送 | 跨站请求伪造 |
| `__Host-` 名称前缀 | cookie 必须是 `Secure` 的，绑定到确切的主机和路径 `/` | 兄弟子域覆盖该 cookie |

::: definition 站点与同站请求 {#def-site}
一个 URL 的**站点**（site）是它的协议连同它的**可注册域名**（registrable domain）：名字在其下注册的公共后缀（`com`、`co.uk`……）再加上一个标签。如果发起请求的页面的站点等于其目标的站点，就称该请求是**同站的**（same-site），否则是**跨站的**（cross-site）。
:::

所以 `https://shop.example` 和 `https://img.shop.example:8443` 是不同的源，却是同一个站点。同源是更细的关系，它支配脚本的访问；同站是更粗的关系，它支配 `SameSite` cookie。两者都是等价关系，这正是它们能用作边界的原因：它们把所有 URL 划分为互不相交的类。

::: widget relation
set: A; B; C; D; E
pairs: A,A; B,B; C,C; D,D; E,E; A,B; B,A
view: properties
name: S
caption: 五个 URL 上的同源关系：A 为 `https://shop.example/cart`，B 为 `https://shop.example/pay`，C 为 `http://shop.example/`，D 为 `https://shop.example:8443/`，E 为 `https://img.shop.example/`。只有 A 和 B 同源，所以等价类为$\{A, B\}$、$\{C\}$、$\{D\}$、$\{E\}$，读数也确认了这是一个等价关系。现在点击矩阵中的条目，改为构造**同站**关系：A、B、D 和 E 有相同的协议 `https` 和相同的可注册域名 `shop.example`，所以它们之间的所有有序对都属于该关系，而 C 单独成类。只加入其中一部分有序对，看传递性如何失效——一个不是等价关系的“边界”会让访问权通过中间者从一个类泄漏到另一个类。
:::

::: quiz
位于 `https://news.example/story` 的一个页面包含 `<script src="https://cdn.widgets.test/share.js">`。`share.js` 以哪个源的权限运行？

- [x] `https://news.example`——它能读取和改变页面能读取和改变的一切。
- [ ] `https://cdn.widgets.test`——它被限制在自己的源内。
- [ ] 都不是；跨源脚本会被同源策略阻止。
- [ ] 两个源都是。
::: solution
由[[#def-sop]]，脚本以包含它的文档的源运行。同源策略并不阻止跨源的脚本**包含**；它只阻止跨源的**读取**。因此新闻站点已把 `cdn.widgets.test` 纳入了自己的可信计算基：如果该主机被攻破或修改了这个文件，脚本就能读取页面、页面的非 `HttpOnly` cookie 以及用户输入的任何内容。子资源完整性和内容安全策略能够限制这种信任。
:::
:::

## 注入

Web 应用会拼装文本，交给其他程序去解释：给数据库的 SQL，给浏览器的 HTML，给 shell 的命令行，给文件系统的路径。注入就是在这些文本中本应是**数据**的一部分被解释器当作**结构**来读取时发生的事情。

::: definition 注入 {#def-injection}
设一个应用由一个固定模板和一个不可信的输入$x$构造字符串$q(x)$，并把它交给一个按某种文法对其进行语法分析的解释器。$x$的预期角色是语法分析树的单个叶子——一个字面值。如果对某个输入$x$，$q(x)$的语法分析树不具有这种形状——$x$贡献了运算符、关键字、分隔符或额外的语句，使得被执行之物的**结构**依赖于输入——就称发生了一次**注入**（injection）。
:::

这种语法观点（源自 Su 与 Wassermann，2006）立刻说明了这种缺陷为何如此普遍——任何带分隔符的语言都有它——以及真正的修复必须达到什么：结构必须在数据到来之前就已确定。

::: example 用字符串拼出的 SQL 及其修复 {#ex-sqli}
一个登录函数对照一张表检查用户名和口令。（这是一个玩具：真实系统绝不以明文存储口令；见[[security/authentication]]。）在三个输入上比较两种实现。

```python
import sqlite3

db = sqlite3.connect(":memory:")                 # 一个玩具数据库，只在内存中
db.execute("CREATE TABLE users (name TEXT, password TEXT, role TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?, ?)",
               [("alice", "correct horse", "admin"), ("bob", "hunter2", "user")])

def login_unsafe(name, password):
    query = ("SELECT name, role FROM users WHERE name = '" + name +
             "' AND password = '" + password + "'")          # 缺陷：输入变成了 SQL 文本
    return db.execute(query).fetchall()

def login_safe(name, password):
    query = "SELECT name, role FROM users WHERE name = ? AND password = ?"
    return db.execute(query, (name, password)).fetchall()    # 值单独传递

for name, password in [("bob", "hunter2"), ("bob", "wrong"), ("alice", "' OR '1'='1")]:
    print(repr(password), login_unsafe(name, password), login_safe(name, password))
```
::: solution
```console
'hunter2' [('bob', 'user')] [('bob', 'user')]
'wrong' [] []
"' OR '1'='1" [('alice', 'admin'), ('bob', 'user')] []
```

在普通输入上，两个函数的结果一致。在第三个输入上，不安全的函数构造出文本

```sql
SELECT name, role FROM users WHERE name = 'alice' AND password = '' OR '1'='1'
```

输入中的引号提前结束了字符串字面量，输入的其余部分被当作 SQL 进行语法分析：条件现在是 `(name = 'alice' AND password = '') OR ('1' = '1')`，它对每一行都为真，所以查询返回所有用户，而一个检查“查询是否返回了一行？”的调用者会接受这次登录。用[[#def-injection]]的话来说，输入本应是一个叶子——一个字符串字面量——却为树贡献了一个 `OR` 结点。

安全的函数发送带有 `?` 占位符的查询文本，而把值作为**单独的参数**发送。数据库在没有这些值的情况下对文本进行一次语法分析；随后第三个输入被作为一个十个字符的字符串与存储的口令相比较，一个也不匹配，结果为空。输入中没有任何字符是特殊的，因为输入从未被当作 SQL 进行语法分析。
:::
:::

::: proposition 参数化查询不可能被注入 {#prop-param}
设一个查询以含有占位符的模板$t$连同一列值的形式提交，而解释器 (i) 单独对$t$进行语法分析，得到一棵每个占位符对应一个叶子的树，然后 (ii) 在每个占位符叶子绑定到相应的值的情况下执行这棵树，从不对这些值进行语法分析。那么对所有的值，被执行的树都具有相同的结构，即$t$的结构，不可能通过这些值发生[[#def-injection]]意义下的注入。
:::

::: proof
由 (i)，树只是$t$的函数，而$t$由程序员固定。由 (ii)，一个值只作为其叶子的内容影响执行：它作为该列类型的一个数据被比较、存储或返回。文法从不作用于这个值，所以它的任何字符都不可能被识别为运算符、分隔符或关键字。因此，无论值是什么，被执行的树的结构都是$t$的结构，这恰恰就是不存在注入。
:::

这个命题有一个程序员有时会忽略的条件：$t$本身不得依赖于不可信的输入。占位符代表的是**值**；它们不能代表表名、列名或 `ASC`/`DESC`。当这些部分必须可变时——一张可排序的表——要从程序中一个固定的**白名单**（allow list）里选取它们（`{"name": "name", "date": "created_at"}`），而绝不从请求文本中取。存储过程和对象关系映射器出于同样的原因、在同样的条件下是安全的：在它们绑定值时是安全的，一旦在其内部拼接查询就不安全了。

### 其他解释器中的同一种缺陷

::: example 一条 shell 命令 {#ex-command}
一个服务通过运行 `wc` 程序来统计用户指定的文件的字节数。在一个为展示差别而选的无害输入上，比较启动它的两种方式。

```python
import subprocess

def count_unsafe(filename):
    return subprocess.run("wc -c " + filename, shell=True,          # 缺陷：由 shell 对输入进行语法分析
                          capture_output=True, text=True).stdout

def count_safe(filename):
    return subprocess.run(["wc", "-c", "--", filename],             # 一个参数，从不被语法分析
                          capture_output=True, text=True).stdout

name = "notes.txt; echo INJECTED"
print(repr(count_unsafe(name)))
print(repr(count_safe(name)))
```
::: solution
当前目录中有一个六字节的文件 `notes.txt` 时：

```console
'6 notes.txt\nINJECTED\n'
''
```

在第一个版本中，字符串被交给一个 shell，其文法把 `;` 当作命令分隔符：运行了两条命令，而第二条是由输入选定的。这里它只打印了一个单词；要点在于，是**用户**决定了服务执行哪个程序。第二个版本把一个参数向量直接传给操作系统。不涉及任何 shell，所以输入没有可以颠覆的文法：`wc` 接收到一个参数，寻找一个名字是这 24 个古怪字符的文件，找不到，于是什么也不向标准输出打印。`--` 标志着选项的结束，使以 `-` 开头的名字也不会被当作选项——这是低一个层次上的同一种数据与结构的混淆。
:::
:::

凡是为解释器拼装字符串的地方，这种模式都会重复出现：LDAP 过滤器、XPath 表达式、模板引擎、其各行之后会被解析的日志文件、由含换行符的输入构造的 HTTP 首部，以及文件路径——在那里 `../` 组件会走出预定的目录（**路径遍历**，path traversal；应当解析路径并检查结果位于允许的目录之内，更好的做法是把标识符映射到文件，根本不把输入用作路径）。这些防御构成一个层级。

1. **使用一个把结构与数据分开的接口**：参数化查询、参数向量、针对 HTML、JSON 和 URL 的结构化构造器。这能消除这一类缺陷（[[#prop-param]]）。
2. **按照输入应有的样子验证它**——一个整数、一个日期、一个来自固定列表的名字——拒绝其余的。这在任何地方都是好的做法，能缩小问题，但单靠验证无法解决一般情形，因为合法数据中也含有“特殊”字符：有人就叫 O'Brien。
3. **针对目标语言转义**，使用正是为该上下文编写的库函数，并且只在不存在结构化接口的地方这样做。
4. **限制损害**：应用的数据库账户应当只拥有它需要的权限——不能修改模式，不能访问其他应用的表（[[security/security-principles#def-saltzer-schroeder]]）——而显示给用户的错误消息不应包含查询文本。

::: warning "我们过滤掉了危险字符，所以是安全的"
删除或拒绝一份“坏”字符串列表，是对注入最常见的错误修复。它在两个方向上都会失败。它破坏合法输入——带撇号的名字、提到 SQL 关键字的文章、带 `<` 号的数学。而且它是不完整的，因为什么是危险的取决于解释器以及在输出中的确切位置，而这样的位置有很多，编码方式也有很多；为其中一种写的列表对其他几种毫无意义。根本的错误在于把**输出上下文**的性质当作了**输入**的性质。输入验证检查的是数据是否符合它所声称的样子；让数据不变成代码的，是编码这一步——在数据被放入查询、页面或命令的那一刻施加，并且针对那个上下文来选择。黑名单（deny list）只是最后的、补充性的一层，永远不是修复。
:::

## 跨站脚本

跨站脚本是对网页的注入：解释器是受害者的浏览器，语言是 HTML 和 JavaScript。

::: definition 跨站脚本 {#def-xss}
如果由一方提供的内容能够作为应用之源的某个页面的一部分，被递送到另一个用户的浏览器，并使浏览器把其中一部分解释为脚本，就称该 Web 应用存在**跨站脚本**（cross-site scripting，XSS）漏洞。它是

- **存储型**（stored）的，如果内容被服务器保存下来（一条评论、一个个人资料字段、一个文件名），并提供给每一个查看它的人；
- **反射型**（reflected）的，如果内容随请求传送——通常是诱使受害者打开的一个 URL——并在响应中被回显；
- **基于 DOM**（DOM-based）的，如果是页面自己的脚本从 URL 或其他来源取得内容，并在浏览器中把它写入文档，而不涉及服务器。
:::

这个名称是历史遗留的，而且有误导性：并不需要跨越任何站点。要紧的是[[#def-sop]]的后果。被注入的脚本**在应用的源中**运行，所以同源策略——用户抵御其他站点的全部保护——对它不起作用。它能读取页面以及用户在其中输入的任何内容，读取未标记为 `HttpOnly` 的 cookie，并发送服务器无法与用户本人请求区分开的请求，连同任何防伪造令牌一起。存储型 XSS 除了让受害者浏览一个页面之外不需要受害者的任何配合：2005 年 10 月的 Samy 蠕虫就是这样在 MySpace 的个人资料之间传播的，不到一天就到达了一百多万份个人资料。

### 输出编码

修复方法由[[#def-injection]]推出：当数据被放入页面时，对它进行编码，使浏览器的语法分析器必须在那个位置上把它当作数据来读。

::: proposition HTML 转义保持文本不变 {#prop-escape}
设$\mathit{esc}(s)$把字符串$s$中的每个 `&` 替换为 `&amp;`，每个 `<` 替换为 `&lt;`，每个 `>` 替换为 `&gt;`，每个 `"` 替换为 `&quot;`，每个 `'` 替换为 `&#x27;`。那么$\mathit{esc}(s)$不含字符 `<`、`>`、`"`、`'` 中的任何一个，并且其中的每个 `&` 都是这五个字符引用之一的开头。因此，当$\mathit{esc}(s)$被插入为一个普通 HTML 元素的内容，或插入到一个带引号的属性值内部时，语法分析器产生一个等于$s$的单一文本值，而不产生任何元素、属性或脚本。
:::

::: proof
这五个字符中的每一个都被替换为一个不含 `<`、`>`、`"`、`'` 的字符串，其他字符则照抄，所以结果中不出现这四个字符中的任何一个。结果中的 `&` 只作为某个替换串的第一个字符出现，因而是五个引用之一的开头。在元素内容中，HTML 语法分析器只在遇到 `<`（标签的开始）时离开文本模式，并把 `&` 当作字符引用的开始；在带引号的属性值中，它只在遇到配对的引号时离开该值。`<`、`"`、`'` 都不出现，所以语法分析器一直停留在文本模式或属性值内部，直到$\mathit{esc}(s)$结束，并把每个引用解码为它所替换的那个字符。因此解码出的文本就是$s$，除此之外不产生任何东西。
:::

这个命题是针对两种上下文陈述的，而这一限制正是问题的核心：**正确的编码取决于数据去往何处**。

::: example 针对上下文编码 {#ex-contexts}
一条评论含有类似标记的文本。针对页面中四个不同的位置对它进行编码。

```python
import html, json
from urllib.parse import quote

comment = '<script>alert(1)</script> & "quotes"'

print(html.escape(comment, quote=False))          # HTML 文本内容
print(html.escape(comment, quote=True))           # 双引号属性值内部
print(quote(comment, safe=""))                    # 一个 URL 查询参数
print(json.dumps(comment).replace("<", "\\u003c"))  # JSON 数据块中的一个字符串
```
::: solution
```console
&lt;script&gt;alert(1)&lt;/script&gt; &amp; "quotes"
&lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;quotes&quot;
%3Cscript%3Ealert%281%29%3C%2Fscript%3E%20%26%20%22quotes%22
"<script>alert(1)</script> & \"quotes\""
```

每一行都是同一份数据，针对不同的语法分析器被处理得无害。在元素内容中，只有 `<` 和 `&` 可能改变语法分析；在属性值中，引号也必须编码，否则值会提前结束。在 URL 参数中，百分号编码使 `&` 和其他字符不会被当作 URL 语法来读。在嵌入页面的一块 JSON 中，字符串必须是合法的 JSON，**并且**不得含有会被 HTML 语法分析器当作外层元素结束的序列，因此要处理 `<`。在第三个位置使用第一种编码，或在第四个位置使用第三种编码，都是错误的。有些位置根本没有安全的编码——直接放进脚本代码的数据、放进不带引号的属性的数据，或作为整个链接目标的数据（此时还必须对照诸如 `http` 和 `https` 这样的白名单检查协议）——那里的规则是不要把不可信的数据放进去。
:::
:::

在一个大型应用中，没有人能手工把四种编码都用对，所以工程上的答案是让编码成为默认行为：

- **自动转义的模板。** 现代模板引擎和前端框架会针对上下文对每个插入的值进行编码，除非程序员显式地把它标记为可信的标记。于是 XSS 就需要**写出**某种东西——一个“raw”过滤器、`dangerouslySetInnerHTML`——评审人员或代码检查工具（linter）都可以搜索它。
- **安全的 DOM 接口。** 在浏览器代码中，用 `element.textContent = value` 来赋值不可信的文本，它创建一个文本结点；绝不要用 `element.innerHTML = value`，它会调用 HTML 语法分析器。在受支持的地方，**Trusted Types** 能让页面完全禁止对这类调用语法分析器的接收点（sink）进行字符串赋值。
- **针对富文本的净化。** 当必须允许用户使用某些标记（粗体、链接）时，用一个仍在维护的净化器（sanitiser）库对他们的 HTML 进行语法分析，并根据元素和属性的白名单重建它。不要试图用正则表达式来做这件事。

### 内容安全策略及其他层次

编码消除缺陷；接下来的层次则假定有一处被漏掉了。

**内容安全策略**（content security policy，CSP）是一个响应首部，应用在其中告诉浏览器页面的脚本可以来自哪里。一个严格的策略，例如

```text
Content-Security-Policy: script-src 'nonce-R4nd0mPerResponse'; object-src 'none'; base-uri 'none'
```

表示只有带着本次响应的随机 **nonce** 的 `<script>` 元素才可以运行。应用把 nonce 放在自己的 script 元素上；被注入页面的文本不知道这个 nonce（它对每次响应都是新的），所以浏览器拒绝运行它，内联的事件处理属性也会被拒绝。因此，CSP 是一条由浏览器实施的、针对脚本执行的默认拒绝规则——这是[[security/security-principles#prop-layers]]意义上的纵深防御，其失效方式在很大程度上独立于编码层。实践证明，列出允许的主机而不是使用 nonce 的策略要弱得多，因为允许的主机上任何可执行的东西都会被允许。

两个更廉价的层次对它加以补充。`HttpOnly` 会话 cookie 不能被脚本读取，所以被注入的脚本无法简单地把会话带走（它仍然可以在页面内行事）。而敏感操作——更改口令或电子邮件地址、付款——应当要求输入当前口令或一个新的第二因素，这是在会话中行事的脚本所没有的。

::: quiz
一个页面用自动转义的模板插入用户的显示名：`<p>Hello, {{ name }}</p>`。同一个名字也被一段脚本用 `greeting.innerHTML = "Hello, " + name` 插入。哪个说法是正确的？

- [ ] 两者都是安全的，因为模板转义了这个名字。
- [ ] 两者都不安全，因为这个名字是不可信的。
- [x] 模板是安全的；脚本是一个基于 DOM 的 XSS 缺陷，应当使用 `textContent`。
- [ ] 只要会话 cookie 是 `HttpOnly` 的，脚本就是安全的。
::: solution
模板针对元素内容对值进行编码（[[#prop-escape]]）。脚本绕过了模板：它把原始值拼接进一个字符串，并通过 `innerHTML` 交给 HTML 语法分析器，于是名字中的标记变成了元素。服务器端的转义无济于事，因为这个值是作为数据到达页面的，然后在浏览器中被变成了标记。`greeting.textContent = "Hello, " + name` 创建一个文本结点，不涉及任何语法分析器。`HttpOnly` 只限制 XSS 的一种后果；它并不能阻止脚本注入。
:::
:::

## 跨站请求伪造

注入让服务器或浏览器运行攻击者的**代码**。第三种经典缺陷不需要任何代码跨越任何边界：它让用户的浏览器发送攻击者的**请求**。

::: definition 跨站请求伪造 {#def-csrf}
**跨站请求伪造**（cross-site request forgery，CSRF）是用户浏览器中另一个站点的页面引发的、发往某个应用的改变状态的请求，应用之所以接受它，是因为浏览器自动给它附上了用户的凭据。如果对于某个改变状态的操作，服务器对请求所检查的一切都能由这样的页面提供——URL 和参数是可预测的，用户意图的唯一证据是一个 cookie——那么该应用就是易受攻击的。
:::

::: example 一个伪造请求的剖析 {#ex-csrf}
位于 `bank.example` 的一家银行让已登录的客户通过提交表单来转账，表单发送带有字段 `to` 和 `amount` 的 `POST /transfer`。会话由一个未设置 `SameSite` 属性的 cookie 标识，所用的浏览器也不施加任何默认值。客户仍处于登录状态，打开了一个无关站点上的页面。描述一笔转账如何会因此发生，攻击者能看到什么、不能看到什么，以及缺少了什么。
::: solution
另一个站点的页面包含一个表单，其目标是银行的转账 URL，两个字段已经填好，另有一行脚本在页面加载时提交该表单。同源策略允许这样做：向另一个源提交表单是**发送**，而[[#def-sop]]并不限制发送。浏览器构造请求

```text
POST /transfer HTTP/1.1
Host: bank.example
Origin: https://recipes.test
Cookie: session=7f3a…
Content-Type: application/x-www-form-urlencoded

to=12345678&amount=500
```

并附上会话 cookie，因为该请求是发**往** `bank.example` 的。服务器发现一个有效的会话和格式良好的参数，于是执行了转账。

攻击者从未得知 cookie，也无法读取银行的响应——两者都受同源策略保护——但它两者都不需要：损害是请求的副作用。银行的服务器是一个**混淆代理**（[[security/access-control]]）：它持有客户的、被自动出示的权限，并代表一个并非客户发出的请求行使了这一权限。缺少的是任何表明该请求来自银行自己页面的证据。注意，事实上有一条证据是存在的，却被忽略了：`Origin` 首部指明了引发该请求的站点。
:::
:::

这个定义提示了防御方法：去掉自动附加的凭据，或者给请求加上某种跨站页面无法提供的东西。

### SameSite cookie

`SameSite` 属性（[[#def-site]]）把自动附加的凭据从跨站请求中去掉。

| 由另一个站点的页面引发的请求 | `Strict` | `Lax` | `None` |
|---|---|---|---|
| 用户点击链接进入该应用（顶层 `GET`） | 不发送 | 发送 | 发送 |
| 用 `POST` 向该应用提交表单 | 不发送 | 不发送 | 发送 |
| 对该应用的图片、框架或脚本请求 | 不发送 | 不发送 | 发送 |
| **由同一站点的页面引发的任何请求** | 发送 | 发送 | 发送 |

使用 `Lax` 时，[[#ex-csrf]]中伪造的 `POST` 到达时不带会话 cookie，会因未认证而被拒绝，而进入该站点的普通链接仍会发现用户处于登录状态。自 2020 年起，各主要浏览器一直在逐步把未设置该属性的 cookie 默认当作 `Lax` 处理，这在应用没有任何改动的情况下就从 Web 上消除了大量 CSRF。仍有三点局限。`Lax` 在跨站的顶层 `GET` 导航中仍会发送 cookie，所以一个其 `GET` 请求会改变状态的应用（`GET /delete?id=7`）仍然暴露在外——HTTP 规定 `GET` 必须是安全的，这里就有一条遵守它的安全理由。边界是**站点**而不是源，所以兄弟子域上的页面——也许是一个运营得不那么仔细的子域——算作同站。此外，各浏览器和各版本之间的细节和默认值也不尽相同。因此，`SameSite` 是一个出色的默认层，但它本身不是全部的防御。

### 防伪造令牌

经典的防御是给每个改变状态的请求加上一个秘密。

::: algorithm 同步令牌检查 {#alg-csrf-token}
**准备。** 创建会话时，服务器用一个密码学随机数生成器选取一个至少$128$个随机位的 **CSRF 令牌**$t$，并把它与会话关联起来（或者像下面那样，用带密钥的 MAC 从会话标识符导出它）。

1. 在提供给该会话的每个页面中，服务器把$t$作为隐藏字段嵌入每个表单（或者把它提供给页面自己的脚本，由脚本在一个自定义请求首部中发送它）。
2. 对每一个使用改变状态的方法（`POST`、`PUT`、`PATCH`、`DELETE`）的请求，服务器读取提交上来的令牌$t'$。
3. 如果$t'$缺失，或者与 cookie 所指明的会话的令牌不同（以常数时间比较），就以状态码$403$拒绝该请求，并且不做任何其他事情。
4. 否则处理该请求。
:::

```python
import hashlib, hmac, secrets

SERVER_KEY = secrets.token_bytes(32)              # 只有服务器知道

def csrf_token(session_id):
    """绑定到一个会话的令牌：会话标识符的 HMAC-SHA-256。"""
    return hmac.new(SERVER_KEY, session_id.encode(), hashlib.sha256).hexdigest()

def accept(session_id, submitted_token):
    expected = csrf_token(session_id)
    return hmac.compare_digest(expected, submitted_token or "")   # 常数时间比较

alice, mallory = secrets.token_hex(16), secrets.token_hex(16)
print(accept(alice, csrf_token(alice)))           # 站点自己的表单
print(accept(alice, None))                        # 伪造的请求：有 cookie 但没有令牌
print(accept(alice, csrf_token(mallory)))         # 攻击者自己的有效令牌，会话不对
```

```console
True
False
False
```

第三行很重要：攻击者可以登录该应用，得到一个完全有效的令牌——**属于攻击者自己会话的**令牌。把令牌绑定到会话，使它对其他任何人的会话都毫无用处。（MAC 见[[cryptography/hash-mac]]；在真实应用中，请使用框架的 CSRF 保护，它实现了这一机制及其各种边角情形，不要自己去写。）

::: proposition 针对令牌的伪造 {#prop-token}
设一个会话的令牌有$b$个均匀随机位，只在应用自己的源的页面中递送，并且没有被任何其他缺陷泄露。那么，一个提交$q$个伪造请求的跨站页面，其中任何一个被[[#alg-csrf-token]]接受的概率至多为$q \cdot 2^{-b}$。
:::

::: proof
由同源策略（[[#def-sop]]），跨站页面无法读取应用的页面或响应，并且按假设它没有关于令牌的其他信息来源，所以它提交的每个值都与令牌独立。提交的值等于一个均匀随机的$b$位令牌的概率为$2^{-b}$，而第 3 步会拒绝每一个值不同的请求。对$q$个请求使用联合界，至少有一个被接受的概率至多为$q \cdot 2^{-b}$。
:::

当$b = 128$时，对任何可行的$q$，这个界都可以忽略不计。这些假设也指明了这项防御失效的方式。如果应用有一个 XSS 缺陷，被注入的脚本就在应用的源中运行，从页面中读出令牌并提交它：**XSS 能击败基于令牌的 CSRF 保护**，这是 XSS 是更严重缺陷的原因之一。如果令牌被放在 URL 中，它们就会通过日志、浏览器历史和 `Referer` 首部泄露出去。而且检查必须覆盖**每一个**改变状态的端点——框架因此在全局范围内施加它（[[security/security-principles#def-saltzer-schroeder]]，完全仲裁）。

第三个层次几乎不花什么代价：**检查请求从哪里来**。浏览器会在跨源请求和改变状态的请求中发送 `Origin` 首部，现代浏览器还会加上 `Sec-Fetch-Site`，它直接说明请求是同源的、同站的还是跨站的。一个拒绝 `Origin` 存在且不是自己的那些改变状态请求的服务器，单凭这一点就能挡住[[#ex-csrf]]。

::: example 防御的分层 {#ex-layers}
一个应用采用了 (1) `SameSite=Lax` 会话 cookie、(2) [[#alg-csrf-token]]的令牌检查，以及 (3) 拒绝带有外来 `Origin` 的改变状态请求。对下列每种情形，说明哪些层次仍在保护 `POST /transfer`：(a) 一个用户使用忽略 `SameSite` 的旧浏览器；(b) `blog.bank.example` 上的一个博客被攻破；(c) 一个开发者新增了一个端点，并为方便起见让它免于令牌检查；(d) 银行自己的搜索页面中有一个 XSS 缺陷。
::: solution
(a) 第 1 层不存在；第 2 层和第 3 层各自都会拒绝这次伪造（没有令牌；外来的源）。(b) 博客是同**站**的，所以第 1 层会发送 cookie；第 2 层成立，因为博客的源不同，它无法读取银行的页面来获得令牌；第 3 层成立，因为 `Origin` 是 `https://blog.bank.example`，而不是银行的。(c) 对该端点第 2 层不存在；第 1 层和第 3 层仍会拒绝跨站的 `POST`。(d) 脚本在银行自己的源中运行：请求是同站的，带着脚本从页面中读出的令牌，并且具有银行的 `Origin`。没有哪一个 CSRF 层次能帮上忙，因为这已经不是一个跨站请求了；防御手段是针对 XSS 的那些，以及对转账进行重新认证。每一层在不同的假设下失效，这正是组合起来能有力对抗 (a)–(c) 的原因，而 (d) 则表明信任边界真正在哪里。
:::
:::

## 实践中：清单上的其余部分

注入、XSS 和 CSRF 是经典问题，但对真实事件的调查——OWASP Top 10，首次发布于 2003 年，每隔几年修订一次——表明 Web 应用以其他方式失败的频率至少一样高。在 2021 年版中，第一位是**失效的访问控制**（broken access control），而注入（现在与 XSS 合并计算）排在第三。

- **失效的访问控制。** 服务器执行一个操作，却不检查**这个**用户是否可以对**这个**对象执行它：发票按编号获取，任何已登录用户都能获取任何编号。检查必须在服务器上、对每一个请求、针对所请求的对象进行（[[security/access-control#def-refmon]]）；在页面中隐藏一个按钮不是检查，难以猜测的标识符也不是访问控制机制。
- **服务器端请求伪造**（server-side request forgery，SSRF）。一个获取用户所提供 URL 的功能（链接预览、导入）可能被指向只有服务器才能访问的地址，例如内部服务或云服务商的元数据端点。要通过一个组件来获取，它解析名字、拒绝内部地址范围、不盲目跟随重定向；并对网络进行分段（[[security/network-security]]），使 Web 层无法访问它不需要的东西。
- **点击劫持**（clickjacking）。一个恶意页面把应用显示在一个不可见的框架中，并诱使用户在上面点击。响应首部 `Content-Security-Policy: frame-ancestors 'none'`（或一个允许嵌入者的列表）告诉浏览器不要在其他站点的框架中显示该页面。
- **传输。** 一切都通过 HTTPS 提供，并发送 `Strict-Transport-Security`，使浏览器今后拒绝对该站点使用普通 HTTP（HSTS，RFC 6797，2012）；否则在路攻击者就能读取会话 cookie 或改写页面（[[networks/application-layer]]、[[cryptography/protocols]]）。
- **会话管理。** 用密码学随机数生成器生成会话标识符，在登录时签发一个新的，让它们过期，并在注销时在服务器上使其失效。
- **有漏洞的组件。** 一个应用的大部分代码是别人的库；知道部署了哪些版本并及时更新它们，是 Web 安全的一部分（[[security/secure-development]]）。

::: history
卢·蒙图利（Lou Montulli）于 1994 年在 Netscape 浏览器中加入了 cookie，同源策略则于 1995–96 年随 Netscape Navigator 2 中的 JavaScript 一起出现；此后 Web 的安全模型一直是围绕这两个决定修修补补的。诺姆·哈迪（Norm Hardy）早在 1988 年就描述了混淆代理问题，远在 Web 赋予它最常见的形式之前。SQL 注入由杰夫·福里斯特尔（Jeff Forristal）以“rain.forest.puppy”的笔名在 *Phrack* 第 54 期（1998）上公开描述。“跨站脚本”这个名称是在 Microsoft 创造的，2000 年 2 月的一份 CERT 公告使这个问题受到广泛关注；Samy 蠕虫（2005）展示了存储型 XSS 在社交网络上能做什么。彼得·沃特金斯（Peter Watkins）于 2001 年为跨站请求伪造命名，亚当·巴特（Adam Barth）、科林·杰克逊（Collin Jackson）和约翰·米切尔（John Mitchell）2008 年的论文为其防御奠定了系统的基础。`HttpOnly` cookie 于 2002 年出现在 Internet Explorer 中；苏振东（Zhendong Su）和加里·瓦瑟曼（Gary Wassermann）于 2006 年给出了注入的语法定义。内容安全策略源自 Mozilla 于 2010 年发表的工作，并在随后几年成为 W3C 推荐标准；CORS 于 2014 年标准化；源的概念和 cookie 于 2011 年分别在 RFC 6454 和 RFC 6265 中得到规范，HSTS 于 2012 年在 RFC 6797 中得到规范。浏览器于 2020 年开始默认把 cookie 当作 `SameSite=Lax` 处理。自 2003 年以来，OWASP Top 10 一直在跟踪不断变化的常见失效清单。
:::

## 后续内容

本章的缺陷是课程中其他地方遇到过的思想的实例。注入是与[[security/memory-safety]]在机器指令层次上研究过的同一种数据被当作代码的混淆，它的疗法——在数据到来之前确定结构——与内存安全语言属于同一类疗法：一种消除整类缺陷的设计。CSRF 是一个混淆代理，失效的访问控制是一个缺失的引用监视器，两者都来自[[security/access-control]]；会话建立在[[security/authentication]]之上。使 HTTPS 和 `Secure` cookie 成为必需的网络攻击者见[[security/network-security]]，而 cookie 和脚本向第三方透露了用户的什么，是[[security/privacy]]的主题。[[security/secure-development]]展示污点分析如何自动发现从不可信来源到危险接收点的数据流，以及如何在设计时选择构造上就安全的接口。底层的协议见[[networks/application-layer]]，查询语言见[[databases/sql]]。

::: summary
- 浏览器按**源**——协议、主机和端口（[[#def-origin]]）——隔离内容。**同源策略**（[[#def-sop]]）阻止跨源**读取**，而不阻止跨源**发送**，并且被包含在页面中的脚本以该页面的权限运行。
- cookie 按目的地附加——这是**环境权限**。`Secure`、`HttpOnly` 和 `SameSite` 收窄它；`SameSite` 在更粗的**站点**边界上起作用（[[#def-site]]）。
- **注入**（[[#def-injection]]）是输入改变了解释器所执行之物的结构。**参数化查询**和参数向量消除这一类缺陷（[[#prop-param]]）；验证和转义是次要的，黑名单不是修复。
- **XSS**（[[#def-xss]]）是对页面的注入；脚本在源内部运行，所以同源策略帮不上忙。通过自动转义的模板和安全的 DOM 接口，默认地**针对上下文**对输出进行编码（[[#prop-escape]]、[[#ex-contexts]]）；再加上基于 nonce 的 **CSP** 和 `HttpOnly` cookie 作为更多的防御层。
- **CSRF**（[[#def-csrf]]）从另一个站点花掉用户的环境权限。用 `SameSite` cookie、绑定到会话的**令牌**（[[#alg-csrf-token]]、[[#prop-token]]）和 `Origin` 检查来防御，并且绝不在 `GET` 上改变状态。XSS 能击败这三者。
- 在服务器上对每个对象和每个请求检查授权；谨慎获取用户提供的 URL；禁止被嵌入框架；使用带 HSTS 的 HTTPS；保持组件更新。
:::

## 习题

::: exercise 同源与否？ {level=1}
对页面 `http://intranet.test:8080/wiki/home`，说明下列每个 URL 是否同源：(a) `http://intranet.test:8080/admin`；(b) `http://intranet.test/wiki/home`；(c) `https://intranet.test:8080/wiki/home`；(d) `http://INTRANET.test:8080/`；(e) `http://www.intranet.test:8080/wiki/home`。
::: solution
该页面的源是（`http`，`intranet.test`，$8080$）。(a) 同源：只有路径不同。(b) 跨源：端口默认为$80$。(c) 跨源：协议不同。(d) 同源：主机名不区分大小写，路径无关紧要。(e) 跨源：`www.intranet.test` 是一个不同的主机（尽管是同一个站点）。
:::
:::

::: exercise 一个太短的令牌 {level=1 check="65536"}
一个自制的 CSRF 令牌只有$16$个随机位，并在整个会话中保持不变。需要多少个各带不同猜测值的伪造请求，才能保证其中一个被接受？（输入这个数。）
::: solution
可能的令牌共有$2^{16} = 65{,}536$个，所以每个都试一次必然包含正确的那个。单个页面几分钟内就能提交这么多请求。[[#prop-token]]给出界$q \cdot 2^{-16}$，它在$q = 65{,}536$时达到$1$；若有$128$位，同样的攻击就不可行了。
:::
:::

::: exercise 哪一种 XSS？ {level=1}
把下列每个缺陷归类为存储型、反射型或基于 DOM 的（[[#def-xss]]），并说出修复方法：(a) 一个论坛显示每个用户保存在数据库中的签名，而没有编码；(b) 一个搜索页面打印“No results for …”，后接查询参数，而没有编码；(c) 一个页面的脚本读取 URL 中 `#` 之后的部分，并把它赋给某个元素的 `innerHTML`。
::: solution
(a) 存储型：内容被保存下来并提供给每个读者；在输出时用自动转义的模板进行编码（或者，如果签名允许包含标记，就让它们通过一个基于白名单的净化器）。(b) 反射型：内容来自请求并在响应中被回显；在输出时编码。(c) 基于 DOM 的：服务器从未见到这个片段；是页面自己的脚本把它变成了标记。使用 `textContent`，并考虑用 Trusted Types 禁止这类赋值。在所有三种情形中，基于 nonce 的内容安全策略都是第二层防御。
:::
:::

::: exercise 会话标识符中的位数 {level=2 check="131"}
某框架生成$22$个字符的会话标识符，每个字符从$62$个字母和数字中均匀、独立地选取。一个标识符有多少位熵？（输入位数，四舍五入到最接近的整数。）
::: solution
$22 \log_2 62 = 22 \times 5.954 \approx 130.99$，所以约$131$位——轻松超过通常对持有者凭据所要求的$128$位。这个计算假定使用的是密码学随机数生成器；来自可预测生成器的标识符，其熵远小于其长度所暗示的。
:::
:::

::: exercise 四种情形下的 SameSite {level=2}
某站点把 `session` 设为 `SameSite=Lax`，把 `prefs` 设为 `SameSite=Strict`。下列请求各会附带两个 cookie 中的哪些：(a) 在一个网页邮件服务中阅读电子邮件时，点击指向该站点的链接；(b) 另一个站点上的表单向该站点提交一个 `POST`；(c) 另一个站点上一个以该站点的某个 URL 为源的 `<img>`；(d) 来自该站点自己某个页面的 `POST`？对于一个只用 `Strict` cookie 来维持会话的站点，(a) 意味着什么？
::: solution
(a) 一次跨站的顶层 `GET`：`session`（Lax）会被发送，`prefs`（Strict）不会。(b) 跨站 `POST`：两者都不发送。(c) 跨站子资源请求：两者都不发送。(d) 同站：两者都发送。使用 `Strict` 会话 cookie 时，从电子邮件或另一个站点点击链接进来的用户，看起来处于未登录状态，尽管会话是存在的；想要 `Strict` 保护的站点常常使用两个 cookie——一个允许阅读页面的 `Lax` cookie，和一个改变状态的操作所必需的 `Strict` cookie。
:::
:::

::: exercise 一张可排序的表 {level=2}
一个商品列表必须能按请求中指定的列和方向排序。解释为什么列名不能使用占位符，并写一个能抵御注入的安全函数。用一个合法请求和一个不是允许列的排序值来测试它。
::: solution
占位符把**值**绑定到一个已经过语法分析的查询的叶子上（[[#prop-param]]）；列名或方向是查询结构的一部分，在对模板进行语法分析时就必须已知。所以结构必须来自程序，由请求来选择——而不是复制。

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (name TEXT, price INTEGER)")
db.executemany("INSERT INTO products VALUES (?, ?)", [("pen", 3), ("ink", 9), ("book", 5)])

SORT_COLUMNS = {"name": "name", "price": "price"}      # 请求中的值 -> 列名
DIRECTIONS = {"asc": "ASC", "desc": "DESC"}

def products(max_price, sort="name", direction="asc"):
    column = SORT_COLUMNS.get(sort)
    order = DIRECTIONS.get(direction)
    if column is None or order is None:
        raise ValueError("unknown sort order")         # 拒绝；不要猜
    query = f"SELECT name, price FROM products WHERE price <= ? ORDER BY {column} {order}"
    return db.execute(query, (max_price,)).fetchall()

print(products(10, "price", "desc"))
print(products(5))
try:
    products(10, "secret_cost")
except ValueError as e:
    print("rejected:", e)
```

```console
[('ink', 9), ('book', 5), ('pen', 3)]
[('book', 5), ('pen', 3)]
rejected: unknown sort order
```

插入查询中的文本总是程序中写好的四个常量之一，所以可能的模板集合是有限且固定的；请求只是在它们之中进行选择，而价格仍然作为值来绑定。
:::
:::

::: exercise 待在目录之内 {level=2}
一个下载处理程序按照从 URL 中取得的名字，提供 `/srv/app/uploads` 中的文件。写一个函数，返回要提供的路径或者拒绝，并解释为什么检查名字中不含 `..` 是错误的做法。
::: solution
```python
from pathlib import Path

ROOT = Path("/srv/app/uploads")

def resolve(name):
    """返回一个上传文件的路径；如果名字离开了上传目录，则返回 None。"""
    p = (ROOT / name).resolve()
    return p if p.is_relative_to(ROOT) else None

for name in ["cat.png", "2026/cat.png", "../config.ini", "/etc/hostname"]:
    print(f"{name:16} -> {resolve(name)}")
```

```console
cat.png          -> /srv/app/uploads/cat.png
2026/cat.png     -> /srv/app/uploads/2026/cat.png
../config.ini    -> None
/etc/hostname    -> None
```

该函数计算出操作系统实际会打开的路径——`resolve` 去掉 `..` 组件并跟随符号链接——然后对照策略“在上传目录之内”检查这个**结果**。在输入中搜索 `..` 是一个作用于输入的黑名单，就像上面的警告所说的那样：它漏掉了绝对路径（如最后一行所示），也漏掉了之后才被解码的编码和符号链接，而且它会拒绝含有两个点的合法名字。要在你将要使用的那个值上检查你所关心的性质。更好的做法是，用生成的标识符存储上传文件，并在一张表中查找路径，这样用户提供的文本就永远不会被用作路径。
:::
:::

::: exercise 转义的顺序 {level=3}
$\mathit{esc}$的一个实现依次执行五次全局替换。(a) 证明：如果首先替换 `&`，那么对每个$s$，把$\mathit{esc}(s)$中的五种引用解码都能得回$s$。(b) 举例说明**最后**替换 `&` 是错误的，并说出用户会看到什么。(c) 解释为什么把一个正确的$\mathit{esc}$施加两次是一个正确性缺陷，而不是一个安全缺陷。
::: solution
(a) 第一步之后，$s$中的每个 `&` 都变成了 `&amp;`，字符串中不再含有其他的 `&`。后面四步把 `<`、`>`、`"`、`'` 替换为含有一个新的 `&`、但不含这四个字符中任何一个的引用，而且这些步骤都不查找 `&`，所以它们既不会重新编码已有的 `&`，也不会相互干扰。因此结果恰好是把$s$的每个字符独立地替换为它的引用（或它自身）所得到的字符串，也就是[[#prop-escape]]中的$\mathit{esc}(s)$。解码从左向右读它；每个 `&` 恰好是五种引用之一的开头，该引用解码为单个原始字符，而其他所有字符保持不变，所以解码得到的字符串就是$s$。

(b) 取$s =$ `a<b`。先替换 `<` 得到 `a&lt;b`；最后再替换 `&` 得到 `a&amp;lt;b`，浏览器把它解码并显示为 `a&lt;b`，而不是 `a<b`。输出仍然是无害的，但显示的文本是错的。

(c) 把一个正确的$\mathit{esc}$施加两次得到$\mathit{esc}(\mathit{esc}(s))$，由[[#prop-escape]]，它被显示为文本$\mathit{esc}(s)$——用户在本该是 `<` 的地方看到 `&lt;`。不会产生任何标记，因为$\mathit{esc}$的输出从不含有能够开启标记的字符，所以这不是一个漏洞。危险的错误是相反的那种：编码零次。这种不对称性正是“在输出时、恰好一次、默认地编码”之所以是稳健规则的原因：数据以原始形式存储，由知道上下文的模板层来编码。
:::
:::

::: exercise 谁的发票？ {level=3}
一个端点 `GET /invoice?id=102` 把具有该编号的发票返回给任何已登录的用户。(a) 说出这个缺陷的名称，并解释为什么针对注入、XSS 或 CSRF 的防御都不能解决它。(b) 在一个玩具数据集上实现缺失的检查。(c) 一位同事提议用随机的 128 位标识符取代发票编号，而不是增加检查。评价这一提议。
::: solution
(a) 这是失效的访问控制——一种“不安全的直接对象引用”（insecure direct object reference）。请求格式良好，来自用户自己的浏览器并经用户同意，不含任何代码：没有任何东西被注入或伪造。服务器只是没有去问这个用户是否可以读取这个对象，所以违反了完全仲裁（[[security/access-control#def-refmon]]）。

(b)

```python
INVOICES = {101: {"owner": "alice", "total": 40}, 102: {"owner": "bob", "total": 75}}

def get_invoice_unsafe(user, invoice_id):
    return INVOICES.get(invoice_id)                    # 缺陷：任何已登录用户、任何发票

def get_invoice_safe(user, invoice_id):
    inv = INVOICES.get(invoice_id)
    if inv is None or inv["owner"] != user:            # 针对这个用户为这个对象授权
        return None                                    # “不存在”和“不是你的”给出相同的回答
    return inv

print(get_invoice_unsafe("alice", 102))
print(get_invoice_safe("alice", 102))
print(get_invoice_safe("alice", 101))
```

```console
{'owner': 'bob', 'total': 75}
None
{'owner': 'alice', 'total': 40}
```

安全的版本从服务器端的会话中取得用户，而绝不从请求参数中取得，并且在两种失败情形下都回答“未找到”，使响应不会透露哪些发票编号是存在的。

(c) 不可猜测的标识符使**枚举**变得不可行，这是有用的额外一层，但它们把标识符变成了一种持有者凭据：它会出现在 URL、日志、浏览器历史、电子邮件和 `Referer` 首部中，无法针对某一个人撤销，一旦被分享或泄露就毫无保护作用。它还让策略处于未被陈述的状态：系统中没有任何地方说明谁可以读取什么。(b) 中的检查才是机制；随机标识符可以加在它之上，而不能替代它。
:::
:::
