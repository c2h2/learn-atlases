你在浏览器里输入 `https://www.example.org/timetable?year=10`，然后按回车。不到半秒，一个页面出现了，有学校的标志，有给课程表上色的样式表，还有一段突出显示今天的脚本。这半秒钟背后藏着惊人的工作量：浏览器把网址拆开，向域名系统询问服务器的 IP 地址，打开一个 TCP 连接，设置好加密，发送一条简短的文本消息请求这个页面，收到一个装着页面的文本回复，注意到页面还需要标志、样式表和脚本，于是又逐一请求它们——也许是向不同的服务器。

这一章一步一步地跟踪这段旅程。万维网是最重要的客户端—服务器系统（[[networks-advanced/client-server-and-peer-to-peer]]）：浏览器是客户端，网站服务器是服务器，它们之间的协议是 **HTTP**，即超文本传输协议。我们将把 URL 拆开，跟踪一次 DNS 查询怎样穿过层层的域名服务器，阅读真实的 HTTP 请求和响应——它们是纯文本，我们会用自己的 Python 服务器来产生它们——并学习方法、状态码、首部和 Cookie 各起什么作用。最后我们讲用 JSON 返回数据的网络接口（Web API），以及 HTTPS 中的 S 增加了什么，下一章会深入解释它。

## 加载一个页面时发生了什么

下面是整个旅程的概要。这一章的其余部分会补充每一步的细节。

::: algorithm 加载网页 {#alg-load-page}
```text
1. 解析 URL：方案 https，主机 www.example.org，路径 /timetable，查询 year=10。
2. DNS：查出 www.example.org 的 IP 地址（从缓存中，或者询问解析器）。
3. TCP：与那个地址的443端口建立连接（三次握手）。
4. TLS：商定加密密钥，并检查服务器的证书（仅限 HTTPS）。
5. HTTP：发送请求：GET /timetable?year=10，带有 Host、Cookie 等首部。
6. HTTP：接收响应：状态码（200 OK）、首部和 HTML 页面。
7. 解析 HTML；对它引用的每个图像、样式表和脚本，从第2步开始重复
   （常常重用同一个连接），把它取来。
8. 排版并绘制页面；运行页面的脚本，脚本可能发出更多的请求。
```
:::

## URL

::: definition URL {#def-url}
**URL**（统一资源定位符，uniform resource locator）是万维网上一个资源的地址。它的各个部分是

```text
https://www.example.org:443/school/timetable?year=10&week=B#monday
└─┬─┘   └──────┬──────┘ └┬┘└───────┬───────┘ └─────┬─────┘ └──┬──┘
方案         主机      端口      路径           查询      片段
```

**方案**（scheme，使用哪种协议：`http`、`https`）、**主机**（host，域名或 IP 地址）、可选的**端口**（port，`http` 默认是$80$，`https` 默认是$443$）、**路径**（path，那台服务器上的哪个资源）、可选的**查询**（query，`?` 后面的若干 `name=value` 对），以及 `#` 后面可选的**片段**（fragment），它指出页面中的某一部分，从不发送给服务器——浏览器用它来滚动页面。
:::

Python 的标准库可以替你把 URL 拆开。

```python
from urllib.parse import urlsplit, parse_qs

u = urlsplit("https://www.example.org:443/school/timetable?year=10&week=B#monday")
print(u.scheme)
print(u.hostname)
print(u.port)
print(u.path)
print(u.query)
print(u.fragment)
print(parse_qs(u.query))
```

输出：

```text
https
www.example.org
443
/school/timetable
year=10&week=B
monday
{'year': ['10'], 'week': ['B']}
```

`parse_qs` 为每个名字给出一个**列表**，因为查询中可以重复同一个名字（`?tag=maths&tag=physics`）。在 URL 中有特殊含义的字符，例如空格、`&` 和 `#`，出现在值里面时必须进行**百分号编码**：空格变成 `%20`，`&` 变成 `%26`。

## 找到服务器：深入 DNS

URL 的主机部分是一个名字，但 IP 数据包需要的是地址。在 [[networks-and-security/ip-and-dns]] 里，你认识了**域名系统**，它就像互联网的电话簿。它并不是一本簿子，而是一个分布式的、分层次的数据库，分散在几百万台服务器上。

域名要从右往左读。`www.example.org` 在 `example.org` 里面，`example.org` 在**顶级域** `org` 里面，而 `org` 在没有名字的**根**里面。每一级都把下一级名字的责任**委派**出去：根服务器知道哪些服务器负责 `org`；`org` 的服务器知道哪些服务器负责 `example.org`；而那些服务器——这个域的**权威**服务器，由域名的拥有者或其托管公司运行——知道 `www.example.org` 的地址。

::: widget graph
nodes: 根@2,3; org@0,2; uk@2,2; com@4,2; example@-0.5,1; wikipedia@0.5,1; ac@1.5,1; gov@2.5,1; shop@4,1; www@-1,0; mail@0,0
edges: 根-org; 根-uk; 根-com; org-example; org-wikipedia; uk-ac; uk-gov; com-shop; example-www; example-mail
title: DNS 层次结构的一部分
caption: 每个节点是一个标签；完整的域名从一个节点向上一直读到根，所以最左边的叶子是 `www.example.org`，它的邻居是 `mail.example.org`。每个父节点把它的子节点委派给子节点自己的域名服务器。拖动节点把这棵树整理好，并找出解析器为了得到 `www.example.org` 的地址所走的路径：根，然后是 `org`，再然后是 `example.org`。
:::

::: definition DNS 解析 {#def-dns-resolution}
你的设备并不自己搜索这个层次结构。它询问一个**递归解析器**（通常由你的互联网服务提供商、学校或某个公共 DNS 服务运行），由解析器代它搜索：解析器询问一台**根服务器**，根服务器指引它去找顶级域的服务器；它询问其中一台，那台服务器指引它去找这个域的**权威**服务器；它再询问其中一台，得到答案。每个答案都带有**生存时间**（TTL），说明它可以**缓存**多少秒；在这段时间内，解析器和你的设备保存着答案，不再询问。
:::

DNS 保存好几种**记录**。最常见的是 `A`（IPv4 地址）、`AAAA`（IPv6 地址）、`CNAME`（这个名字是另一个名字的别名）、`MX`（这个域的邮件服务器）和 `NS`（一个区域被委派给哪些域名服务器）。

::: example 缓存为空时的一次查询 {#ex-dns-lookup}
一名学生的笔记本电脑需要 `www.example.org` 的地址，笔记本电脑和学校的解析器都没有缓存任何东西。列出所有的问题和回答。然后解释：如果答案的 TTL 是$3600$，一分钟后第二名学生查询同一个名字时会发生什么。
::: solution
| # | 谁问 | 问谁 | 问题 | 回答 |
|---|---|---|---|---|
| 1 | 笔记本电脑 | 学校解析器 | `www.example.org` 的地址？ | （解析器开始工作） |
| 2 | 解析器 | 一台根服务器 | `www.example.org` 的地址？ | “去问 `org` 的服务器，它们的地址是这些” |
| 3 | 解析器 | 一台 `org` 服务器 | `www.example.org` 的地址？ | “去问 `example.org` 的服务器，它们的地址是这些” |
| 4 | 解析器 | 一台 `example.org` 服务器 | `www.example.org` 的地址？ | `A 203.0.113.7`，TTL $3600$ |
| 5 | 解析器 | 笔记本电脑 | — | `203.0.113.7` |

解析器把答案保存$3600$秒（一小时），也保存 `org` 和 `example.org` 的指引信息。一分钟后第二名学生询问时，解析器立即从缓存中回答，不向任何其他服务器发消息。这就是 DNS 能为几十亿台设备服务的原因：大多数问题都由用户附近的缓存回答，根服务器很少被问到。代价是，地址改变之后，最多要经过一个 TTL 的时间，所有人才会知道。
:::
:::

DNS 的问题很小，通常通过 **UDP** 发往端口$53$（[[networks-advanced/tcp-ip-stack#def-udp]]）；如果没有回答，解析器就再问一次。传统的 DNS 不加密，所以路径上的任何人都能看到你查询了哪些名字；为了保护隐私，较新的变体用 TLS 或 HTTPS 来承载 DNS。

## HTTP 请求与响应

HTTP 是客户端—服务器模式的应用层协议：客户端发送一个**请求**，服务器发回一个**响应**，然后这次交换就结束了。在 HTTP/1.1 中，两者都是纯文本——每一行以回车符和换行符 `\r\n` 结束——所以你可以用自己的眼睛读懂它们。

::: definition HTTP 请求与响应 {#def-http}
一个 **HTTP 请求**由这些部分组成：一个**请求行**——**方法**、**路径**（连同查询，如果有的话）和协议版本，例如 `GET /timetable?year=10 HTTP/1.1`——然后是形如 `Name: value` 的**首部**行，然后是一个空行，然后是可选的**主体**（例如表单中的数据）。

一个 **HTTP 响应**由这些部分组成：一个**状态行**——版本、三位数的**状态码**和简短的原因，例如 `HTTP/1.1 200 OK`——然后是首部行，然后是一个空行，然后是**主体**：所请求的 HTML 页面、图像、JSON 数据或其他内容。
:::

请求课程表的一个最简单的请求是这样的：

```text
GET /timetable?year=10 HTTP/1.1
Host: www.example.org
User-Agent: ExampleBrowser/1.0
Accept: text/html
Accept-Language: zh-CN

```

`Host` 首部在 HTTP/1.1 中是必需的，因为一个 IP 地址上的一台服务器常常托管许多网站；它说明要的是哪一个网站。`Accept` 和 `Accept-Language` 说明客户端偏好哪些类型的内容和哪些语言。

### 网站服务器就是一个套接字服务器

为了看清 HTTP 没有什么神奇之处，下面用上一章的套接字工具写一个网站服务器。它读取请求行，跳过首部，然后手工写出响应。它有三个页面：一个 HTML 格式的主页，一份以 JSON 数据给出的菜单，以及一个**重定向**到新地址的旧地址。

```python
import json, socketserver

MENU = {"monday": "pasta bake", "tuesday": "vegetable curry"}

def respond(path):
    """对请求的路径，返回（状态行，内容类型，主体）。"""
    if path == "/":
        return "200 OK", "text/html", "<h1>食堂</h1><p>请看 /api/menu</p>"
    if path == "/api/menu":
        return "200 OK", "application/json", json.dumps(MENU)
    if path == "/old-menu":
        return "301 Moved Permanently", "text/plain", "已移到 /api/menu"
    return "404 Not Found", "text/plain", "没有这个页面：" + path

class WebHandler(socketserver.StreamRequestHandler):
    def handle(self):
        request_line = self.rfile.readline().decode("ascii").strip()   # 例如 GET / HTTP/1.1
        while self.rfile.readline() not in (b"\r\n", b"\n", b""):      # 跳过首部
            pass
        method, path, version = request_line.split()
        status, ctype, body = respond(path)
        data = body.encode("utf-8")
        head = ("HTTP/1.1 " + status + "\r\n" +
                "Content-Type: " + ctype + "; charset=utf-8\r\n" +
                "Content-Length: " + str(len(data)) + "\r\n")
        if status.startswith("301"):
            head += "Location: /api/menu\r\n"
        head += "Connection: close\r\n\r\n"
        self.wfile.write(head.encode("ascii") + data)

socketserver.TCPServer.allow_reuse_address = True    # 允许快速重新启动
with socketserver.TCPServer(("127.0.0.1", 8765), WebHandler) as server:
    server.serve_forever()
```

运行它，然后在同一台计算机上用浏览器打开 `http://127.0.0.1:8765/`：你会看到标题“食堂”。浏览器看不出这个服务器只是二十来行 Python。现在让我们自己来当浏览器，通过套接字手工发送一个请求，并打印原始的响应：

```python
import socket

request = ("GET /api/menu HTTP/1.1\r\n"
           "Host: 127.0.0.1:8765\r\n"
           "User-Agent: raw-example\r\n"
           "\r\n")
with socket.create_connection(("127.0.0.1", 8765)) as sock:
    sock.sendall(request.encode("ascii"))
    response = b""
    while True:                       # 一直读，直到服务器关闭连接
        chunk = sock.recv(4096)
        if not chunk:
            break
        response += chunk
print(response.decode("utf-8"))
```

输出：

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 54
Connection: close

{"monday": "pasta bake", "tuesday": "vegetable curry"}
```

`Content-Type` 告诉客户端怎样解释主体；`Content-Length` 说明后面的主体有多少字节，客户端靠它知道响应在哪里结束（也就是 [[networks-advanced/client-server-and-peer-to-peer]] 中消息边界的问题）；`Connection: close` 说明服务器之后会关闭连接。真正的服务器通常让连接保持打开，用于后续的请求，这样每次都省去一次 TCP 握手和 TLS 握手。

### 方法

方法说明客户端希望对资源做什么。

| 方法 | 含义 | 请求中有主体吗？ | 安全吗？ | 幂等吗？ |
|---|---|---|---|---|
| `GET` | 把这个资源发给我 | 没有 | 是 | 是 |
| `HEAD` | 像 `GET` 一样，但只要首部 | 没有 | 是 | 是 |
| `POST` | 这里有数据：请处理它（提交表单、创建新的东西） | 有 | 否 | 否 |
| `PUT` | 把这个保存为该路径上的资源（创建或替换） | 有 | 否 | 是 |
| `DELETE` | 删除这个资源 | 没有 | 否 | 是 |

**安全**的方法只读取；它绝不应该改变服务器上的任何东西。**幂等**的方法不管执行一次还是多次，效果都相同：把同一个文件放上去两次，留下的是一份；删除两次，它还是被删除了。`POST` 两者都不是——提交订单两次可能会买下两件东西——所以在重新发送表单之前，浏览器会提醒你。

### 状态码

状态码的第一个数字给出它的类别。

| 类别 | 含义 | 常见的状态码 |
|---|---|---|
| `1xx` | 信息 | `101 Switching Protocols`（切换协议） |
| `2xx` | 成功 | `200 OK`（成功）、`201 Created`（已创建）、`204 No Content`（无内容） |
| `3xx` | 重定向：到别处去找 | `301 Moved Permanently`（永久移动）、`302 Found`（临时移动）、`304 Not Modified`（未修改） |
| `4xx` | 客户端错误：请求有错 | `400 Bad Request`（错误的请求）、`401 Unauthorized`（未认证）、`403 Forbidden`（禁止访问）、`404 Not Found`（未找到）、`429 Too Many Requests`（请求过多） |
| `5xx` | 服务器错误：服务器出了故障 | `500 Internal Server Error`（服务器内部错误）、`503 Service Unavailable`（服务不可用） |

`401` 的意思是“你还没有证明自己是谁”（请先登录）；`403` 的意思是“我知道你是谁，但你没有权限”。`304 Not Modified` 回答的是这样的请求：“只有在我缓存的副本之后它有改动，才发给我”，这样就完全省去了主体。程序可以按第一个数字给任何状态码分类：

::: widget tracer
code: code = 404 | kind = code // 100 | if kind == 2: |     print("success") | elif kind == 3: |     print("redirection: look elsewhere") | elif kind == 4: |     print("client error: fix the request") | elif kind == 5: |     print("server error: try again later") | else: |     print("informational")
vars: code; kind
title: 给状态码分类
caption: 一步一步执行：`404 // 100` 是$4$，所以程序报告客户端错误（client error）。跟踪器里的程序是固定的，但请先预测它对$301$、$503$和$101$会打印什么，再对照表格检查你的推理——并注意为什么用$100$作整除能取出第一个数字。
:::

Python 的 `urllib.request` 是一个小型的 HTTP 客户端。它会自己跟随重定向，遇到 `4xx` 和 `5xx` 响应时会引发 `HTTPError`：

```python
import json
import urllib.request, urllib.error

for path in ["/api/menu", "/old-menu", "/timetable"]:
    try:
        with urllib.request.urlopen("http://127.0.0.1:8765" + path) as reply:
            print(path, "->", reply.status, reply.url)
            menu = json.loads(reply.read())
            print("  星期二：", menu["tuesday"])
    except urllib.error.HTTPError as error:
        print(path, "->", error.code, error.reason)
```

我们的服务器运行时，输出是：

```text
/api/menu -> 200 http://127.0.0.1:8765/api/menu
  星期二： vegetable curry
/old-menu -> 200 http://127.0.0.1:8765/api/menu
  星期二： vegetable curry
/timetable -> 404 Not Found
```

::: example 跟随重定向 {#ex-redirect}
解释输出中 `/old-menu` 那一行：程序请求的是 `/old-menu`，它的响应是 `301`，但程序打印的却是 `200` 和一个不同的 URL。
::: solution
服务器用 `301 Moved Permanently` 和首部 `Location: /api/menu` 回答了 `/old-menu`。`urlopen` 看到重定向，所以没有返回那个响应，而是发送了**第二个**请求 `GET /api/menu`，并返回对它的响应：`200 OK`，其中 `reply.url` 设为最终到达的地址。浏览器也是这样做的，所以网站重新组织之后，旧的链接仍然能用。（`301` 告诉客户端和搜索引擎这次移动是永久的，所以它们可以更新自己的记录；`302` 是临时的重定向。）
:::
:::

::: quiz
一名学生的程序为一个存在的页面发送了正确的请求，但服务器的数据库崩溃了。服务器应该发送哪个状态码？
- [ ] `404 Not Found`
- [ ] `400 Bad Request`
- [x] `503 Service Unavailable`（或者 `500`）
- [ ] `200 OK`，页面中带有错误信息
::: solution
请求没有问题，所以这不是 `4xx`（客户端）错误；问题出在服务器一方，所以状态码属于 `5xx` 类：如果服务暂时不可用，就是 `503`，或者使用通用的 `500 Internal Server Error`。用 `200 OK` 发送错误页面是一种常见的坏习惯：读取状态码的程序和缓存会以为一切正常。
:::
:::

## 无状态与 Cookie

HTTP 是**无状态**的：每个请求单独处理，服务器不会自动记住同一个浏览器以前的请求。这让服务器保持简单——网站背后一千台服务器中的任何一台都能处理任何请求——但是，有登录、购物车或已保存偏好的网站，需要在一个个请求之间认出你。解决的办法就是 **Cookie**。

::: definition Cookie {#def-cookie}
**Cookie** 是一小段数据，即一个 `name=value` 对，服务器在响应中发送 `Set-Cookie` 首部，请浏览器保存它。此后浏览器向同一个网站发送每个请求时，都会在 `Cookie` 首部中把它送回去，直到它过期。`Set-Cookie` 上的属性控制着它：`Max-Age` 或 `Expires`（保存多久；两者都没有时，浏览器关闭时就删除它）、`Path` 和 `Domain`（随哪些请求发送）、`Secure`（只通过 HTTPS 发送）、`HttpOnly`（页面上的脚本不能读取它）和 `SameSite`（从其他网站发起的请求是否带上它）。
:::

登录之后的**会话 Cookie** 通常保存着一个很长的随机**会话标识符**。服务器保存一张把标识符对应到账户的表；Cookie 本身不含口令或个人资料，而对于猜不出它的人来说，这个随机值毫无用处。Python 的 `http.cookies` 模块可以构造和读取 Cookie 首部：

```python
from http.cookies import SimpleCookie

# 登录成功之后服务器发送的内容
jar = SimpleCookie()
jar["session"] = "k7Qz91xT"
jar["session"]["path"] = "/"
jar["session"]["secure"] = True
jar["session"]["httponly"] = True
jar["session"]["samesite"] = "Lax"
jar["theme"] = "dark"
jar["theme"]["max-age"] = 31536000          # 一年，单位是秒
print(jar.output())

# 此后浏览器向同一个网站发送每个请求时送回的内容
incoming = SimpleCookie("session=k7Qz91xT; theme=dark")
print({name: morsel.value for name, morsel in incoming.items()})
```

输出：

```text
Set-Cookie: session=k7Qz91xT; HttpOnly; Path=/; SameSite=Lax; Secure
Set-Cookie: theme=dark; Max-Age=31536000
{'session': 'k7Qz91xT', 'theme': 'dark'}
```

（真正的会话标识符要长得多——至少有$128$个随机的位——这样才无法被猜到。）

::: example 一步一步看登录 {#ex-session}
描述一名学生登录作业网站，然后打开她的作业列表时的请求和响应。
::: solution
1. `GET /login`——服务器用 `200 OK` 回复登录表单。
2. `POST /login`，用户名和口令放在**主体**中（绝不放在 URL 中，否则会保存在浏览器历史和服务器日志里）。通过 HTTPS 时，主体是加密的。服务器检查口令，创建一个随机的会话标识符，保存“这个标识符属于这名学生，两小时内有效”，并回复 `302 Found`，带有 `Location: /homework` 和 `Set-Cookie: session=…; Secure; HttpOnly`。
3. 浏览器跟随重定向：`GET /homework`，带有首部 `Cookie: session=…`。服务器查找这个标识符，找到这名学生，用 `200 OK` 回复*她的*作业列表。
4. 以后的每个请求都带着同一个 Cookie。她退出登录时，服务器从表中删除这个标识符，所以即使有人复制了这个 Cookie，它也不再有用。
:::
:::

Cookie 也可以用来跟踪人。如果一家广告公司的内容出现在许多网站上，由它设置的 Cookie（**第三方 Cookie**）会从每个包含其内容的网站发送给这家公司，让它能拼出一个人浏览网页的情况。所以英国和欧盟的法律要求，网站在设置对服务并非必需的 Cookie 之前要征得同意；浏览器也越来越多地限制第三方 Cookie。清除你的 Cookie 会让你退出各个网站，并删除这些跟踪信息。

## 网络接口与 JSON

并不是每个 HTTP 响应都是给人看的页面。**网络接口**（Web API，API 即应用程序编程接口）是一组为程序返回**数据**的 URL：天气服务、公交时刻表、学校的午餐菜单。最常见的格式是 **JSON**（JavaScript Object Notation，JavaScript 对象表示法），这是一种文本格式，可以表示对象（`{"name": value}`）、数组（`[…]`）、字符串、数、`true`、`false` 和 `null`——与 Python 的字典、列表、字符串、数、`True`、`False` 和 `None` 形式相同。许多接口遵循 **REST** 风格，其中每个 URL 指名一个资源，由 HTTP 方法对它进行操作：`GET /api/homework/17` 读取第$17$项，`POST /api/homework` 创建新的一项，`PUT /api/homework/17` 替换它，`DELETE /api/homework/17` 删除它。

::: example 读取 JSON {#ex-json}
预测输出，然后解释各个类型。

```python
import json

text = '{"day": "monday", "dishes": ["焗意面", "沙拉"], "price": 2.5, "vegetarian": true}'
meal = json.loads(text)
print(meal["dishes"][1], len(meal["dishes"]), meal["price"] * 2, meal["vegetarian"])
print(type(meal), type(meal["dishes"]))
print(json.dumps({"ok": False, "count": None, "day": meal["day"]}))
```
::: solution
输出：

```text
沙拉 2 5.0 True
<class 'dict'> <class 'list'>
{"ok": false, "count": null, "day": "monday"}
```

`json.loads` 把 JSON 文本变成 Python 的值：对象变成 `dict`，数组变成 `list`，`2.5` 变成 `float`，`true` 变成 Python 的 `True`。`json.dumps` 则相反，把 `False` 变成 `false`，把 `None` 变成 `null`。JSON 的字符串必须使用双引号，所以在 Python 中整段文本用单引号括起来。
:::
:::

## HTTPS

普通的 HTTP 以可读的文本传送。任何能看到数据包的人——在共用的 Wi-Fi 网络上，在互联网服务提供商那里，在路径上的任何一台路由器那里——都能读取页面、表单数据和 Cookie，甚至可以修改它们。**HTTPS** 就是通过 **TLS** 连接（[[networks-advanced/encryption-and-keys]]）发送的 HTTP。它增加了三项保证：

- **保密性**：请求和响应，包括路径、首部、Cookie 和主体，都是加密的。观察者仍然能看到你连接了哪台服务器，以及大致有多少数据流动，但看不到说了什么。
- **完整性**：数据在传送途中的任何改动都会被发现。
- **身份认证**：服务器用**证书**证明自己确实是地址栏中那个域名的拥有者，所以你不是在和冒名顶替者对话。

HTTPS 使用端口$443$。截至2026年，绝大多数网页都通过 HTTPS 加载，浏览器会把普通 HTTP 页面标为“不安全”。

::: warning 小锁并不表示“这个网站是安全的”
小锁（或地址中的 `https`）表示你的连接是加密的，并且你正在与**那个域名**的真正拥有者对话。它完全没有说明这个拥有者是否诚实。一家假商店，或者一个模仿银行设计的钓鱼网页，可以为它自己的相似域名拥有完全有效的证书——而且大多数确实都有。要检查域名本身，对意外消息中的链接保持怀疑，并记住：“安全连接”的意思是对话是私密的，而不是对方值得信任。
:::

::: history
欧洲核子研究中心的软件工程师蒂姆·伯纳斯-李（Tim Berners-Lee）在1989年3月提出了一个由互相链接的文档构成的系统。到1990年底，他已经写出第一个网站服务器、第一个浏览器，以及 HTML 和 HTTP 的最初版本；1991年8月，万维网在欧洲核子研究中心之外也能使用了；1993年，欧洲核子研究中心把万维网软件放入公有领域。HTTP/1.0 的文档发表于1996年，HTTP/1.1 发表于1997年，它增加了 `Host` 首部和持久连接。Cookie 由网景公司的卢·蒙图利（Lou Montulli）于1994年发明，最初是为了记住购物车里的内容。HTTP/2（2015年）用二进制帧发送请求和响应，并让许多请求和响应在一个连接上交错传送；HTTP/3（2022年）运行在基于 UDP 的 QUIC 之上。两者都保留了同样的方法、首部和状态码，所以这一章的文本形式仍然是理解 HTTP 的正确方式。
:::

## 接下来学什么

HTTPS 中的 `S` 建立在下一章 [[networks-advanced/encryption-and-keys]] 的思想之上：两台从未见过面的计算机，怎样在所有人都在听的情况下商定一个秘密的密钥，以及证书怎样证明一台服务器是谁。网站服务器接受的每一种输入——URL、表单、Cookie、首部——都可能遭到攻击，[[networks-advanced/network-security]] 将讨论这个问题。怎样用 HTML、CSS 和 JavaScript 制作网页本身，是 [[web-pages]] 的主题；大学水平的应用层完整讲解在[计算机科学图谱：应用层](/a/cs/lesson.php?c=networks&l=application-layer)。

::: summary
- 加载页面：解析 **URL**（方案、主机、端口、路径、查询、片段），在 **DNS** 中查询主机，打开 **TCP** 连接，为 HTTPS 设置 **TLS**，发送 **HTTP 请求**，接收**响应**，然后取来页面引用的每个资源。
- **DNS** 是一个分布式的层次结构：递归解析器先问根服务器，再问顶级域服务器，最后问这个域的权威服务器；答案在 TTL 时间内被**缓存**。
- HTTP **请求**由方法、路径和版本，首部，空行和可选的主体组成；**响应**由状态行、首部、空行和主体组成。网站服务器就是说这种格式的套接字服务器。
- **方法**：`GET`（安全）、`POST`、`PUT`、`DELETE`、`HEAD`。**状态码**：`2xx` 成功，`3xx` 重定向，`4xx` 客户端错误，`5xx` 服务器错误。
- HTTP 是**无状态**的；**Cookie**（先是 `Set-Cookie`，此后每个请求都带 `Cookie`）让服务器能认出浏览器，例如借助一个随机的会话标识符。
- **网络接口**向程序返回数据，通常是 **JSON**。**HTTPS** = 基于 TLS 的 HTTP：提供保密性、完整性和服务器身份认证——但不保证网站是诚实的。
:::

## 习题

::: exercise URL 的各个部分 {level=1}
对于 `http://library.example.org:8080/search?q=networks&page=2#results`，写出方案、主机、端口、路径、查询和片段。哪个部分不发送给服务器？
::: solution
方案是 `http`；主机是 `library.example.org`；端口是$8080$（不是默认的$80$，所以必须写出来）；路径是 `/search`；查询是 `q=networks&page=2`；片段是 `results`。片段不发送：浏览器自己留着它，并滚动到页面中名为 `results` 的部分。
:::
:::

::: exercise 状态码 {level=1}
哪个状态码最合适？(a) 找到了页面，正在发送。(b) 页面已经永久移到新地址。(c) 用户已经登录，但请求的是只有教师才能看的页面。(d) 这台服务器上不存在这个地址。(e) 一个程序在一分钟内发送了$500$个请求，服务器暂时拒绝更多的请求。
::: solution
(a) `200 OK`。(b) `301 Moved Permanently`，带有 `Location` 首部。(c) `403 Forbidden`——服务器知道用户是谁，但他没有权限（`401` 则表示还没有登录）。(d) `404 Not Found`。(e) `429 Too Many Requests`。
:::
:::

::: exercise 数一数请求 {level=1 check="16"}
一个网页的 HTML 引用了$2$个样式表、$1$个脚本和$12$个图像，都在同一台服务器上。什么都没有缓存。浏览器加载整个页面，包括页面本身，要发送多少个 HTTP 请求？（填这个数。）
::: solution
$1$（HTML 页面）$+ 2 + 1 + 12 = 16$个请求。有了持久连接，它们可以都通过一个或少数几个 TCP 连接传送；用 HTTP/2 时，可以在单个连接上交错传送；但仍然是$16$对请求和响应。第二次访问时，其中许多可能由浏览器的缓存回答，或者得到 `304 Not Modified`。
:::
:::

::: exercise 写出请求 {level=2}
写出浏览器加载 `https://www.example.org/news/today?lang=en` 时发送的 HTTP/1.1 请求（请求行和 `Host` 首部；你也可以加上其他首部）。然后解释：浏览器已经查到了服务器的 IP 地址，为什么还需要 `Host` 首部？
::: solution
```text
GET /news/today?lang=en HTTP/1.1
Host: www.example.org
Accept: text/html

```

（后面跟一个空行；使用 HTTPS 时，这整段文本都在 TLS 连接里面发送到端口$443$）。

许多网站可以共用一个 IP 地址——一家托管公司可能在一台服务器上运行几千个网站。IP 地址只能把请求送到那台机器；`Host` 首部告诉网站服务器，这个请求是给它的**哪一个**网站的。没有它，服务器就无法区分对 `www.example.org/news/today` 的请求和对它托管的另一个网站上 `/news/today` 的请求。
:::
:::

::: exercise 传送中的 Cookie {level=2}
一个网站的响应包含 `Set-Cookie: basket=b91x; Path=/; Max-Age=3600` 和 `Set-Cookie: lang=fr`。(a) 浏览器在向同一个网站发送下一个请求时，会送出哪些 Cookie？放在哪个首部里？(b) 用户关闭浏览器，两天后再回来，每个 Cookie 会怎样？(c) 网站为什么不应该把用户的姓名和住址保存在 Cookie 中？
::: solution
(a) 两个都送出：`Cookie: basket=b91x; lang=fr`。

(b) `lang` 没有 `Max-Age` 或 `Expires`，所以它是会话 Cookie，浏览器关闭时就被删除。`basket` 的有效期是$3600$秒（一小时），所以两天之后它也过期了。两个都不会送出。

(c) Cookie 保存在用户的设备上，并随每个请求发送；任何能使用这台设备的人都能读取它们，如果没有设置 `HttpOnly`，页面上的任何脚本也能读取；通过普通 HTTP 时，它们以可读的形式传送。用户还可以编辑它们。个人数据应当留在服务器上，Cookie 里只保存一个指向这些数据的随机标识符。
:::
:::

::: exercise 一个 JSON 接口 {level=2}
一个接口对 `GET /api/clubs` 返回这段 JSON：

```text
{"clubs": [{"name": "国际象棋", "day": "Tue", "places": 4},
           {"name": "机器人", "day": "Thu", "places": 0},
           {"name": "合唱团", "day": "Tue", "places": 12}]}
```

写一个 Python 程序解析它（把它粘贴到一个字符串里），打印星期二（`Tue`）仍有名额的社团的名字，然后打印所有社团剩余名额的总数。
::: solution
```python
import json

text = '''{"clubs": [{"name": "国际象棋", "day": "Tue", "places": 4},
           {"name": "机器人", "day": "Thu", "places": 0},
           {"name": "合唱团", "day": "Tue", "places": 12}]}'''
data = json.loads(text)

for club in data["clubs"]:
    if club["day"] == "Tue" and club["places"] > 0:
        print(club["name"])
print("剩余名额：", sum(club["places"] for club in data["clubs"]))
```

输出：

```text
国际象棋
合唱团
剩余名额： 16
```
:::
:::

::: exercise 拒绝其他方法 {level=3}
这一章的网站服务器忽略了方法：它对 `POST /api/menu` 的回答与 `GET /api/menu` 完全一样；而且，如果请求行不是由三部分组成，处理程序就会因 `ValueError` 而崩溃。修改它，使得：(a) 不是恰好三个词的请求行得到 `400 Bad Request`；(b) `GET` 以外的任何方法得到 `405 Method Not Allowed`（不允许的方法），并带有首部 `Allow: GET`。给出 `urllib` 对一个 `POST` 的报告。
::: solution
把拆分请求行和调用 `respond` 的那两行替换为

```python
        parts = request_line.split()
        if len(parts) != 3:
            status, ctype, body = "400 Bad Request", "text/plain", "请求行格式错误"
        elif parts[0] != "GET":
            status, ctype, body = "405 Method Not Allowed", "text/plain", "只允许 GET"
        else:
            status, ctype, body = respond(parts[1])
```

并在处理 `Location` 的几行之后加上

```python
        if status.startswith("405"):
            head += "Allow: GET\r\n"
```

用下面的程序测试

```python
import urllib.request, urllib.error

req = urllib.request.Request("http://127.0.0.1:8765/api/menu", data=b"day=friday", method="POST")
try:
    urllib.request.urlopen(req)
except urllib.error.HTTPError as e:
    print(e.code, e.reason, e.headers["Allow"])
```

会打印 `405 Method Not Allowed GET`，而原始请求 `HELLO` 会收到 `HTTP/1.1 400 Bad Request`，主体是 `请求行格式错误`。服务器绝不应该因为客户端发来了意料之外的东西就崩溃，或者表现得不可预测：它应该清楚地说明哪里错了。
:::
:::

::: exercise 安全与幂等 {level=3}
(a) 一个学校网站让教师通过访问 `GET /homework/delete?id=17` 来删除一项作业。解释因为使用了 `GET` 而可能出错的两件事。(b) 一个手机应用发送 `POST /api/orders` 来购买午餐，但在响应到达之前连接断开了。应用不知道订单有没有下成功。为什么简单地再发送一次请求是不安全的？怎样设计接口才能使重试是安全的？
::: solution
(a) `GET` 本应是**安全**的，各处的软件都假设它是安全的。浏览器可能会**预取**页面上的链接，以便加载得更快；搜索引擎的爬虫或检查链接的工具可能会跟随找到的每个链接；链接还可能从电子邮件中被点击，或者从浏览器历史中再次打开——其中每一种都会在没有人想这样做的情况下删除作业。此外，这个操作会作为一个普通的链接留在浏览器历史和服务器日志中，任何人都可以再次访问它。删除应当使用 `DELETE`（或由表单发出的 `POST`），并且服务器应当检查教师的会话和权限。

(b) `POST` 不是幂等的：如果第一个请求*确实*到达了服务器，只是响应丢失了，再发送一次就会订第二份午餐。一种设计是让应用先创建一个唯一的**订单标识符**，并随订单一起发送（例如 `PUT /api/orders/<id>`，或者一个带有“幂等键”首部的 `POST`）。服务器把标识符与每个订单一起保存；如果带有同一个标识符的请求再次到达，它返回原来那个订单的结果，而不是创建新的订单。这样，应用需要重试多少次都可以。
:::
:::
