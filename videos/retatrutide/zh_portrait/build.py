#!/usr/bin/env python3
"""Portrait 4K Chinese explainer for retatrutide.

Female Edge voice (zh-CN-XiaoxiaoNeural), burned-in subtitles,
2160x3840. Reddit self-report results lead; grey-market talk is one bridge.
Source: peptide atlas page for retatrutide.
"""
import asyncio
import json
import math
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import edge_tts
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

ROOT = Path(__file__).resolve().parent
SLIDES = ROOT / "slides"
AUDIO = ROOT / "audio"
SCENES = ROOT / "scenes"
CUES = ROOT / "cues"
OUT = ROOT / "retatrutide_zh_4k.mp4"

W, H = 2160, 3840
FPS = 30
PAD = 0.38
VOICE = "zh-CN-XiaoxiaoNeural"
# Documentary pace. The fit step may replace this once.
RATE = "-4%"
TARGET_AUDIO = 545.0  # seconds of speech; pads add a little more

FZH = str(ROOT / "fonts" / "NotoSansSC-Bold.ttf")
FEN = FZH

TOP = (7, 11, 22)
BOT = (16, 32, 58)
WHITE = (248, 250, 252)
MUTED = (186, 198, 214)
DIM = (132, 146, 168)
CARD = (10, 16, 32)
SUBCARD = (5, 8, 18)
TRACK = (28, 40, 62)

THEMES = {
    "teal": (45, 212, 191),
    "amber": (251, 191, 36),
    "rose": (251, 113, 133),
    "violet": (196, 181, 253),
}


def S(chapter, theme, title, voice, blocks, lead="", tag=""):
    return {
        "chapter": chapter,
        "theme": theme,
        "title": title,
        "lead": lead,
        "tag": tag,
        "voice": voice.strip(),
        "blocks": blocks,
    }


# Voices are short sentences so each Edge sentence boundary is one subtitle.
SCENES_DATA = [
    S(
        "开场",
        "teal",
        "瑞他鲁肽",
        """
        瑞他鲁肽，是礼来正在研究的试验药。
        它每周注射一次。
        现在还没有任何国家批准。
        今天先看 Reddit 上，大家自己贴出来的结果。
        然后再对照正式的临床试验。
        数字来自肽图谱的公开页面。
        """,
        [
            {"t": "chips", "items": ["先讲论坛自述", "再讲临床试验", "尚未获批"]},
            {"t": "p", "text": "一条肽，同时作用在三种激素受体上。试验里最高剂量，六十八到八十周，平均减重大约百分之二十八到二十九。", "size": 58},
            {"t": "metrics", "items": [
                {"n": "39", "l": "个氨基酸"},
                {"n": "约 6 天", "l": "半衰期"},
                {"n": "每周 1 次", "l": "皮下注射"},
            ]},
        ],
        lead="RETATRUTIDE  ·  LY3437943",
    ),
    S(
        "论坛自述",
        "amber",
        "这些数字\n从哪来",
        """
        论坛这部分，主要来自 Retatrutide 版。
        2026 年 2 月到 11 月，有 91 篇进展帖。
        标题里同时写了用了多久，掉了多少。
        重复的帖子已经去掉。
        百分比只来自其中 20 篇。
        因为只有它们写了开始和现在的体重。
        另外还看了 2026 年 488 篇比较具体的帖。
        计数用的是 2026 年 11 月的存档。
        这些都是网友自述。
        没有人核对过瓶子里到底是什么。
        """,
        [
            {"t": "metrics", "items": [
                {"n": "91", "l": "篇进展帖"},
                {"n": "20", "l": "篇有前后体重"},
                {"n": "488", "l": "篇详细帖"},
            ]},
            {"t": "rows", "items": [
                ("时间", "2026 年 2 月–11 月"),
                ("版块", "r/Retatrutide"),
                ("存档", "Arctic Shift · 2026 年 11 月"),
                ("性质", "自述，产品未经核对"),
            ]},
        ],
        lead="r/Retatrutide 的帖子统计",
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "谁在发这些帖",
        """
        发帖的人，很多原来用替尔泊肽。
        也有人原来用司美格鲁肽。
        常见情况是，体重已经不怎么掉了。
        所以他们才换药。
        不少人还故意不加到试验的最高剂量。
        """,
        [
            {"t": "cards", "items": [
                {"k": "从哪转来", "h": "替尔泊肽，或司美格鲁肽", "b": "不少人是在前一种药上，体重已经进入平台期。"},
                {"k": "剂量习惯", "h": "常常故意不到最高档", "b": "试验里的顶格是每周 12 毫克。帖子里很多人停在更低的剂量。"},
            ]},
        ],
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "前三个月\n写下的体重",
        """
        先看前三个月，大家写出的体重。
        用了一个月，中位数减去 5.9 公斤。
        中间一半的人，在 3.9 到 7 公斤。
        这样的帖子有 18 篇。
        两个月，中位数是 9.1 公斤。
        中间一半从 6.8 到 15.4 公斤，共 16 篇。
        三个月，中位数是 13.6 公斤。
        中间一半大约 12 到 16.3 公斤，共 19 篇。
        """,
        [
            {"t": "bars", "fill": True, "unit": "公斤", "items": [
                {"label": "1 个月", "v": 5.9, "right": "5.9", "sub": "18 篇 · 中间一半 3.9–7.0"},
                {"label": "2 个月", "v": 9.1, "right": "9.1", "sub": "16 篇 · 中间一半 6.8–15.4"},
                {"label": "3 个月", "v": 13.6, "right": "13.6", "sub": "19 篇 · 中间一半 12.0–16.3"},
            ]},
        ],
        lead="中位数 · 减掉的公斤数",
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "半年到一年",
        """
        再往后看。
        4 到 6 个月，中位数是 19 公斤。
        一共 24 篇，中间一半在 13.9 到 23 公斤。
        其中 7 篇写了前后体重，大约掉了 16%。
        7 到 12 个月，中位数是 31.8 公斤。
        一共 14 篇，中间一半在 22.5 到 35.8 公斤。
        其中 6 篇写了前后体重，大约是体重的 25%。
        """,
        [
            {"t": "bars", "unit": "公斤", "items": [
                {"label": "4–6 个月", "v": 19.0, "right": "19.0", "sub": "24 篇 · 7 篇里约 16% 体重"},
                {"label": "7–12 个月", "v": 31.8, "right": "31.8", "sub": "14 篇 · 6 篇里约 25% 体重"},
            ]},
            {"t": "p", "text": "百分比不是 91 篇都能算。只有同时写下开始体重和现在体重的少数帖子，才能换成百分比。", "size": 48, "color": "muted"},
        ],
        lead="仍然是帖子标题里的中位数",
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "这个速度\n怎么看",
        """
        覆盖四周以上的有 86 篇。
        减重速度的中位数，大约每周 1 公斤。
        二期试验的 12 毫克组，24 周大约减 17.5%。
        48 周大约减 24.2%。
        两边的节奏，看上去接近。
        但论坛数字应当看成偏高的一头。
        减得顺利的人，更愿意出来发帖。
        很多人同时还在节食，或者锻炼。
        也有人加了别的药。
        至于瓶子里是什么、剂量准不准，都没法核对。
        """,
        [
            {"t": "big", "n": "1 公斤", "u": "每周", "s": "86 篇、四周以上的中位数速度"},
            {"t": "rows", "items": [
                ("二期 · 24 周 · 12 毫克", "约 −17.5%"),
                ("二期 · 48 周 · 12 毫克", "−24.2%"),
                ("怎么看待论坛数字", "偏高的估计"),
            ]},
            {"t": "callout", "text": "减得顺的人更爱发帖。节食、锻炼、另加的药，都混在里面。"},
        ],
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "他们写到的感觉",
        """
        大家写得最多的，是食欲掉得又快又明显。
        就算每周只有 0.5 到 2 毫克，也常在第一周感觉到。
        从替尔泊肽转过来的人，不少人说这次掉得更快。
        这里面包括已经卡住的人。
        也有人晒出血检。
        肝酶、甘油三酯和血糖变好了。
        精力则两边都有。
        有人说比替尔泊肽清醒，有人说更累。
        在 488 篇里，14% 提到食欲明显下降。
        10% 提到食物噪音消失。
        大约 9% 在讨论平台期。
        """,
        [
            {"t": "metrics", "items": [
                {"n": "14%", "l": "食欲下降"},
                {"n": "10%", "l": "食物噪音消失"},
                {"n": "9%", "l": "提到平台期"},
            ]},
            {"t": "p", "text": "分母是 2026 年 488 篇比较具体的帖。这是被提到的比例，不是发生率。", "size": 46, "color": "muted"},
            {"t": "rows", "items": [
                ("食欲", "常常第一周就感觉到"),
                ("转药的人", "不少人说比替尔泊肽更快"),
                ("血检", "有人贴出肝酶、血脂、血糖变好"),
                ("精力", "有人更好，有人更累"),
            ]},
        ],
        lead="488 篇详细帖里，被提到的比例",
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "不适也写得很集中",
        """
        不适和别的 GLP-1 药物很像。
        恶心、便秘、硫磺味的嗝，还有反酸。
        剂量加得越快，这些越明显。
        手表上，静息心率常每分钟快 5 到 15 下。
        还有一种比较特别的抱怨，叫感觉异常。
        皮肤刺痛、灼热，像被晒伤一样。
        正式试验里，也出现过同样的描述。
        剂量再高时，有人写疲劳，睡不好，提不起劲。
        酒也更容易上头。
        大约第 3 到第 4 个月，有人提到头发变稀。
        488 篇里被点名的比例，恶心是 8%。
        疲劳 6%，心率升高 3%，便秘 3%。
        皮肤刺痛是 2.5%。
        这是被写到的比例，不是真实发生率。
        """,
        [
            {"t": "rows", "items": [
                ("恶心", "8%"),
                ("疲劳", "6%"),
                ("心率升高", "3%"),
                ("便秘", "3%"),
                ("皮肤刺痛", "2.5%"),
            ]},
            {"t": "callout", "text": "静息心率常常每分钟快 5 到 15 下。感觉异常会像晒伤一样刺、一样烫。"},
            {"t": "p", "text": "加得越快，恶心和反酸越明显。头发变稀多被写在第 3 到第 4 个月。", "size": 48, "color": "muted"},
        ],
        lead="488 篇里被点到名的比例，不是发生率",
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "说自己打在哪里",
        """
        注射部位来自 40 个讨论。
        一共 2307 条评论。
        90 位用户说了自己打在哪里。
        一个人可以报好几个地方。
        腹部大约 78%，多半在肚脐周围。
        大腿大约 30%，是前面或外侧。
        臀部或侧腰大约 27%。
        上臂后侧大约 10%。
        不少帖子是因为打针处又红又痒才开的。
        所以不太常见的部位，比例会被抬高。
        司美格鲁肽和替尔泊肽的说明书，列的是腹部、大腿和上臂。
        论坛里常说，肚子起了风团，就换到侧腰、臀部或大腿。
        某个位置吸收更快，或者副作用更少，并没有被检验过。
        """,
        [
            {"t": "bars", "unit": "%", "items": [
                {"label": "腹部", "v": 78, "right": "78%", "sub": "多在肚脐周围"},
                {"label": "大腿", "v": 30, "right": "30%", "sub": "前侧或外侧"},
                {"label": "臀或侧腰", "v": 27, "right": "27%", "sub": "臀部上方、腰侧"},
                {"label": "上臂", "v": 10, "right": "10%", "sub": "上臂后侧"},
            ]},
            {"t": "p", "text": "90 人，一人可报多处，所以加起来超过 100%。40 个帖、2307 条评论。", "size": 46, "color": "muted"},
        ],
        lead="一个人可以报好几个部位",
        tag="自述 · 未经核实",
    ),
    S(
        "论坛自述",
        "amber",
        "帖子里常见的两种写法",
        """
        帖子里的用法，大致可以分成四类。
        下面只是转述他们怎么写的。
        不是建议任何人去试。
        第一类，是低剂量慢慢加。
        从每周 0.5 到 2 毫克开始。
        每次加 1 到 2 毫克。
        多数人最后停在每周 4 到 8 毫克。
        大家说得最多的一句是，用仍然有效的最低剂量。
        第二类，是照着试验阶梯走。
        2 毫克、4 毫克、8 毫克，再到 12 毫克。
        每一级大约四周。
        真正加到 12 毫克的人并不多。
        """,
        [
            {"t": "cards", "items": [
                {"k": "写法一 · 只转述", "h": "低剂量，慢慢加", "b": "从每周 0.5–2 毫克起，每次加 1–2 毫克。多数人写自己停在 4–8 毫克。口头禅是：仍然有效的最低剂量。"},
                {"k": "写法二 · 只转述", "h": "照试验的阶梯", "b": "2、4、8，再到 12 毫克，每一级大约四周。写到自己加到 12 毫克的人不多。"},
            ]},
            {"t": "callout", "text": "这是帖子里的写法，不是用法说明，也不是建议。"},
        ],
        tag="只转述 · 不是建议",
    ),
    S(
        "论坛自述",
        "amber",
        "另外两种写法",
        """
        第三类，每周大约 0.5 到 2 毫克。
        不设结束时间。
        用来维持体重，或者想撬动平台期。
        有人和低剂量替尔泊肽一起用。
        也有人和低剂量司美格鲁肽一起用。
        第四类，是再叠加卡格列肽。
        卡格列肽大约每周 0.5 到 2.4 毫克。
        有人分两瓶打，也有人用预先混好的瓶子。
        这个组合，没有任何临床试验。
        """,
        [
            {"t": "cards", "items": [
                {"k": "写法三 · 只转述", "h": "很低的剂量，一直用", "b": "每周大约 0.5–2 毫克，用来维持，或和低剂量替尔泊肽、司美格鲁肽一起，想推动平台期。"},
                {"k": "写法四 · 只转述", "h": "再加卡格列肽", "b": "大约每周 0.5–2.4 毫克。有人分两瓶，有人用预先混好的。没有任何临床试验试过这个组合。"},
            ]},
        ],
        tag="只转述 · 不是建议",
    ),
    S(
        "转场",
        "violet",
        "来源对不上号",
        """
        这些帖子几乎都来自还没获批的产品。
        来源没有被核实。
        成分和剂量都无法确认。
        这一点点到为止。
        下面改看礼来试验里，可以对上号的数字。
        """,
        [
            {"t": "big", "n": "先停在这里", "u": "", "s": "成分、剂量、纯净程度，帖子都证明不了。"},
            {"t": "p", "text": "后面的百分比，来自礼来自己的临床试验。那是另一组可以核对的数字。", "size": 56},
        ],
        lead="只说这一句",
    ),
    S(
        "它是什么",
        "teal",
        "一条肽\n三种受体",
        """
        瑞他鲁肽的编号是 LY3437943。
        它是一条 39 个氨基酸的肽。
        骨架来自 GIP。
        它同时激活三种受体。
        第一种是 GIP 受体。
        全称是葡萄糖依赖性促胰岛素多肽。
        第二种是 GLP-1 受体，也就是胰高血糖素样肽-1。
        第三种是胰高血糖素受体。
        可以把它想成替尔泊肽，再加一条胰高血糖素的作用。
        """,
        [
            {"t": "cards", "items": [
                {"k": "受体 1", "h": "GIP", "b": "葡萄糖依赖性促胰岛素多肽。骨架就从这种激素改出来。"},
                {"k": "受体 2", "h": "GLP-1", "b": "胰高血糖素样肽-1。替尔泊肽里已经有的那一路。"},
                {"k": "受体 3", "h": "胰高血糖素", "b": "多出来的一路。主要多在能量消耗和肝脏脂肪上。"},
            ]},
        ],
        lead="LY3437943  ·  39 个氨基酸",
    ),
    S(
        "它是什么",
        "teal",
        "不是三种都拉满",
        """
        和体内原来的激素比，它对 GIP 受体大约强 8.9 倍。
        对 GLP-1 受体，大约是天然激素的 0.4 倍。
        对胰高血糖素受体，大约是 0.3 倍。
        所以不是三种都拉满。
        GIP 这一边偏强，另外两个比较温和。
        2024 年的冷冻电镜看到，它以一整条螺旋贴上三种受体。
        前面大约 13 个氨基酸，伸进跨膜核心。
        后面贴住受体的胞外部分。
        三个复合物的形状非常像。
        差别主要在胞外环 1。
        """,
        [
            {"t": "metrics", "items": [
                {"n": "8.9×", "l": "GIP 受体"},
                {"n": "0.4×", "l": "GLP-1 受体"},
                {"n": "0.3×", "l": "胰高血糖素"},
            ]},
            {"t": "p", "text": "倍数都是相对体内原来的那种激素。GIP 更强，另外两个更温和。", "size": 52},
            {"t": "callout", "text": "2024 年的冷冻电镜：一整条螺旋贴上三种受体，差别主要在胞外环 1。"},
        ],
        lead="相对天然激素的效力",
    ),
    S(
        "它是什么",
        "teal",
        "多出来的那一路",
        """
        GLP-1 和 GIP 会在血糖高的时候，让胰岛素更容易分泌。
        脑内的 GLP-1 信号会压低食欲，让人吃得更少。
        这一点和替尔泊肽类似。
        多出来的胰高血糖素，主要作用在肝脏。
        肥胖小鼠里，它还提高了能量消耗。
        研究者认为，这让减重更多，肝脏脂肪也掉得更明显。
        对 2 型糖尿病，较高剂量能把糖化血红蛋白降低大约 2 个百分点。
        """,
        [
            {"t": "cards", "items": [
                {"k": "吃得更少", "h": "食欲下来", "b": "脑内 GLP-1 信号压低食欲。血糖高时，胰岛素也更容易分泌。"},
                {"k": "消耗更多", "h": "能量支出上去", "b": "胰高血糖素这一路主要在肝脏。肥胖小鼠里，能量消耗提高了。"},
                {"k": "血糖", "h": "大约 −2 个百分点", "b": "2 型糖尿病、较高剂量时，糖化血红蛋白大约降 2 个百分点。"},
            ]},
        ],
    ),
    S(
        "分子",
        "teal",
        "为什么能每周一次",
        """
        它能每周打一次，是因为第 17 位赖氨酸上挂着一条脂肪链。
        这是 20 个碳的脂肪二酸。
        中间经过伽马谷氨酸，和一段短链接子。
        这条尾巴黏上血液里的白蛋白。
        半衰期大约 6 天。
        序列里还有三个天然蛋白质不用的氨基酸。
        两个是氨基异丁酸，一个是甲基亮氨酸。
        肽的尾巴，和吉拉毒蜥的外泌肽-4 相同。
        艾塞那肽，就是从那条蜥蜴肽发展来的。
        """,
        [
            {"t": "big", "n": "约 6 天", "u": "半衰期", "s": "第 17 位赖氨酸上的脂肪链，黏住血液里的白蛋白。"},
            {"t": "rows", "items": [
                ("脂肪链", "20 个碳的二酸"),
                ("连接", "伽马谷氨酸 + 短链接子"),
                ("非天然氨基酸", "两个氨基异丁酸，一个甲基亮氨酸"),
                ("尾巴", "和外泌肽-4 相同，艾塞那肽的来源"),
            ]},
        ],
    ),
    S(
        "临床试验",
        "teal",
        "二期结果",
        """
        人体研究从 2019 年 3 月的单次给药试验开始。
        2022 年的论文里，打一次之后，体重下降最长维持 43 天。
        2023 年，新英格兰医学杂志发表了二期结果。
        338 名肥胖成人，12 毫克用到 48 周。
        平均减重 24.2%，安慰剂是 2.1%。
        同一天，柳叶刀发表了糖尿病二期。
        糖化血红蛋白最多降低大约 2.02 个百分点。
        """,
        [
            {"t": "big", "n": "24.2%", "u": "48 周 · 12 毫克", "s": "338 名肥胖成人。安慰剂是 2.1%。"},
            {"t": "rows", "items": [
                ("2019 年 3 月", "第一次人体给药"),
                ("单次给药", "体重下降最长约 43 天"),
                ("糖尿病二期", "糖化血红蛋白最多约 −2.02"),
            ]},
        ],
        lead="新英格兰医学杂志，2023",
    ),
    S(
        "临床试验",
        "teal",
        "三期减重",
        """
        三期里最常被引用的，是 2026 年 5 月的 TRIUMPH-1。
        2339 名没有糖尿病的成人，治疗了 80 周。
        4 毫克平均减重 19%。
        9 毫克是 25.9%，12 毫克是 28.3%。
        安慰剂是 2.2%。
        12 毫克这一组里，45.3% 的人体重至少掉了 30%。
        体重指数 35 及以上、用到 104 周的人，平均减重 30.3%。
        """,
        [
            {"t": "big", "n": "28.3%", "u": "80 周 · 12 毫克", "s": "2339 名没有糖尿病的成人。安慰剂 2.2%。"},
            {"t": "rows", "items": [
                ("4 毫克", "−19.0%"),
                ("9 毫克", "−25.9%"),
                ("12 毫克", "−28.3%"),
                ("至少减掉 30%", "12 毫克组里的 45.3%"),
                ("BMI ≥ 35 用到 104 周", "平均 −30.3%"),
            ]},
        ],
        lead="TRIUMPH-1  ·  2026 年 5 月",
    ),
    S(
        "临床试验",
        "teal",
        "不只是减重",
        """
        别的方向也报了阳性结果。
        肥胖合并糖尿病的 TRIUMPH-2，80 周最多减重 20.8%。
        有心血管疾病的 TRIUMPH-3，最多减重 22.6%。
        膝骨关节炎的 TRIUMPH-4，68 周时 12 毫克减重 28.7%。
        膝关节疼痛评分大约降了 74% 到 76%。
        安慰剂组的疼痛大约降了 40%。
        睡眠呼吸暂停的子研究里，指数最多下降 60.6%。
        脂肪肝的二期有 98 人。
        24 周时肝脏脂肪减少 82.4%，86% 的人回到正常。
        大约一万人的心血管和肾脏结局试验，还在进行。
        """,
        [
            {"t": "rows", "fill": True, "items": [
                ("TRIUMPH-2 · 糖尿病", "80 周最多 −20.8%"),
                ("TRIUMPH-3 · 心血管", "最多 −22.6%"),
                ("TRIUMPH-4 · 膝关节炎", "68 周 −28.7%"),
                ("膝关节疼痛", "约 −74% 到 −76%"),
                ("睡眠呼吸暂停", "指数最多 −60.6%"),
                ("脂肪肝 · 98 人", "肝脂 −82.4%，86% 正常"),
                ("心血管和肾脏结局", "约 1 万人，还在进行"),
            ]},
        ],
        lead="2025 到 2026 年报出的阳性结果",
    ),
    S(
        "安全性",
        "rose",
        "试验里的不适",
        """
        试验里常见恶心、腹泻、呕吐和便秘。
        还有食欲下降，以及心跳随剂量变快。
        肠胃反应大多是轻到中度。
        从更低的剂量开始，会少一些。
        12 毫克组因不适停药的比例，TRIUMPH-1 是 11.3%。
        TRIUMPH-4 是 18.2%，安慰剂大约 4% 到 5%。
        论坛里说的皮肤刺痛，试验里也有数字。
        TRIUMPH-4 的 12 毫克组，20.9% 报告感觉异常。
        安慰剂只有 0.7%。
        更少见的严重事件，完整数据还没有全部发表。
        """,
        [
            {"t": "rows", "items": [
                ("常见", "恶心、腹泻、呕吐、便秘"),
                ("心跳", "剂量越高，跳得越快"),
                ("12 毫克停药 · TRIUMPH-1", "11.3%"),
                ("12 毫克停药 · TRIUMPH-4", "18.2%"),
                ("安慰剂停药", "大约 4%–5%"),
                ("感觉异常 · TRIUMPH-4", "20.9%，安慰剂 0.7%"),
            ]},
            {"t": "callout", "text": "更少见的严重事件，完整的三期安全性数据还没有全部发表。"},
        ],
        lead="肠胃反应大多轻到中度，和加量的速度有关",
    ),
    S(
        "现在",
        "teal",
        "还没有获批",
        """
        到现在，没有一个国家批准它用来治疗。
        礼来计划在 2027 年第一季度，向美国 FDA 提交申请。
        在那之前，没有获批的剂量。
        试验里是在医疗监测下，每周皮下注射。
        并且从低剂量慢慢往上加。
        论坛自述的速度，看上去和二期高剂量组差不多。
        但那是愿意发帖的人，药也对不上号。
        试验里 28% 到 29% 的减重，来自有对照、有监测的正品。
        这些数字，都不是你自己的用药说明。
        """,
        [
            {"t": "rows", "items": [
                ("批准状态", "没有任何国家批准"),
                ("礼来的计划", "2027 年第一季度向 FDA 申请"),
                ("获批剂量", "还没有"),
                ("试验里的做法", "监测下每周注射，从低剂量往上加"),
            ]},
            {"t": "callout", "text": "论坛的每周 1 公斤，和试验的 28%–29%，都不是你自己的用药说明。"},
        ],
        lead="肽图谱公开页面上的资料，讲到这里",
    ),
]


class Fonts:
    def __init__(self):
        self._c = {}

    def __call__(self, path, size):
        key = (path, size)
        if key not in self._c:
            self._c[key] = ImageFont.truetype(path, size)
        return self._c[key]


def wrap(draw, text, font, max_w):
    lines = []
    for para in str(text).split("\n"):
        cur = ""
        for ch in para:
            trial = cur + ch
            if cur and draw.textlength(trial, font=font) > max_w:
                lines.append(cur)
                cur = ch
            else:
                cur = trial
        if cur:
            lines.append(cur)
    cleaned = []
    for line in lines:
        if cleaned and line[:1] in "，。；、！？,. ":
            cleaned[-1] += line[0]
            line = line[1:]
        if line:
            cleaned.append(line)
    return cleaned or [""]


def lh(size, factor=1.28):
    return int(size * factor)


def make_base():
    img = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / (H - 1)
        t = t * t * (3 - 2 * t)
        col = tuple(int(TOP[i] + (BOT[i] - TOP[i]) * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=col)
    noise = Image.effect_noise((W, H), 6).convert("RGB")
    img = Image.blend(img, noise, 0.035)
    return img


def pill(d, x, y, text, font, fg, bg):
    bb = d.textbbox((0, 0), text, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    pad_x, pad_y = 26, 14
    box = [x, y, x + tw + pad_x * 2, y + th + pad_y * 2]
    d.rounded_rectangle(box, radius=18, fill=bg)
    d.text((x + pad_x, y + pad_y - bb[1]), text, font=font, fill=fg)
    return box


def draw_paragraph(d, text, font, x, y, max_w, fill, gap):
    for line in wrap(d, text, font, max_w):
        d.text((x, y), line, font=font, fill=fill)
        y += gap
    return y


def render_blocks(d, blocks, accent, fonts, y, y_max, gap_boost=0):
    x = 124
    max_w = 1910
    for b in blocks:
        if y > y_max:
            print("  OVERFLOW before", b["t"], "y", y)
            break
        kind = b["t"]
        if kind == "p":
            size = b.get("size", 54)
            fill = {"muted": MUTED, "white": WHITE, "accent": accent}.get(b.get("color", "white"), WHITE)
            font = fonts(FZH, size)
            y = draw_paragraph(d, b["text"], font, x, y, max_w, fill, lh(size))
            y += 28 + gap_boost
        elif kind == "chips":
            cx = x
            font = fonts(FZH, 42)
            row_h = 0
            for item in b["items"]:
                bb = d.textbbox((0, 0), item, font=font)
                tw = bb[2] - bb[0] + 52
                th = bb[3] - bb[1] + 28
                if cx + tw > x + max_w:
                    cx = x
                    y += row_h + 16
                    row_h = 0
                pill(d, cx, y, item, font, accent, (18, 32, 52))
                cx += tw + 18
                row_h = max(row_h, th)
            y += row_h + 36 + gap_boost
        elif kind == "metrics":
            items = b["items"]
            n = len(items)
            gap = 28
            cw = (max_w - gap * (n - 1)) // n
            ch = 460 if b.get("fill") else 400
            for i, it in enumerate(items):
                bx = x + i * (cw + gap)
                d.rounded_rectangle([bx, y, bx + cw, y + ch], radius=32, fill=(16, 28, 48))
                nf = fonts(FZH, 108 if len(it["n"]) <= 5 else 72)
                d.text((bx + cw / 2, y + 100), it["n"], font=nf, fill=accent, anchor="mt")
                lf = fonts(FZH, 42)
                label_lines = wrap(d, it["l"], lf, cw - 40)
                ly = y + 270
                for line in label_lines:
                    d.text((bx + cw / 2, ly), line, font=lf, fill=WHITE, anchor="mt")
                    ly += 56
            y += ch + 40 + gap_boost
        elif kind == "bars":
            items = b["items"]
            vmax = max(it["v"] for it in items) or 1
            if b.get("fill"):
                row = max(240, min(440, (y_max - y - 16) / len(items)))
            else:
                row = 300
            bar_w = 1280
            thick = 36
            for it in items:
                d.text((x, y + 6), it["label"], font=fonts(FZH, 56), fill=WHITE)
                d.text((x + max_w, y), it["right"], font=fonts(FZH, 72), fill=accent, anchor="rt")
                by = y + 92
                d.rounded_rectangle([x, by, x + bar_w, by + thick], radius=18, fill=TRACK)
                fw = max(thick, int(bar_w * (it["v"] / (vmax * 1.08))))
                d.rounded_rectangle([x, by, x + fw, by + thick], radius=18, fill=accent)
                if it.get("sub"):
                    d.text((x, by + thick + 18), it["sub"], font=fonts(FZH, 42), fill=MUTED)
                y += row
            y += gap_boost
        elif kind == "rows":
            items = b["items"]
            if b.get("fill"):
                step = max(120, min(190, (y_max - y - 10) / len(items)))
            else:
                step = 124
            for left, right in items:
                if y > y_max - 20:
                    print("  OVERFLOW row", left)
                    break
                d.line([(x, y), (x + max_w, y)], fill=(36, 52, 74), width=2)
                y += 26
                d.text((x, y), left, font=fonts(FZH, 46), fill=MUTED)
                rf = fonts(FZH, 48)
                for size in (48, 40, 34):
                    rf = fonts(FZH, size)
                    if d.textlength(right, font=rf) <= 900:
                        break
                d.text((x + max_w, y), right, font=rf, fill=WHITE, anchor="rt")
                y += step - 26
            y += 12 + gap_boost
        elif kind == "cards":
            items = b["items"]
            gap = 22
            avail = y_max - y
            ch = int(min(400, (avail - gap * (len(items) - 1)) / max(1, len(items))))
            ch = max(ch, 240)
            for it in items:
                if y + 80 > y_max:
                    print("  OVERFLOW card", it.get("h"))
                    break
                d.rounded_rectangle([x, y, x + max_w, y + ch], radius=28, fill=(16, 28, 48))
                d.rectangle([x, y + 24, x + 10, y + ch - 24], fill=accent)
                d.text((x + 40, y + 24), it["k"], font=fonts(FZH, 36), fill=accent)
                d.text((x + 40, y + 78), it["h"], font=fonts(FZH, 52), fill=WHITE)
                by = y + 156
                bf = fonts(FZH, 42)
                for line in wrap(d, it["b"], bf, max_w - 80):
                    if by > y + ch - 48:
                        break
                    d.text((x + 40, by), line, font=bf, fill=MUTED)
                    by += 56
                y += ch + gap
            y += 8
        elif kind == "big":
            cjk = any(ord(ch) > 0x2E80 for ch in b["n"])
            size = 112 if (cjk and len(b["n"]) >= 5) or len(b["n"]) > 8 else 160
            d.text((x, y), b["n"], font=fonts(FZH, size), fill=accent)
            y += size + 48
            if b.get("u"):
                d.text((x, y), b["u"], font=fonts(FZH, 58), fill=WHITE)
                y += 86
            if b.get("s"):
                y += 8
                y = draw_paragraph(d, b["s"], fonts(FZH, 50), x, y, max_w, MUTED, 70)
            y += 24 + gap_boost
        elif kind == "callout":
            font = fonts(FZH, 46)
            lines = wrap(d, b["text"], font, max_w - 72)
            box_h = 36 + len(lines) * 62 + 28
            d.rounded_rectangle([x, y, x + max_w, y + box_h], radius=24, fill=(22, 36, 58))
            ly = y + 28
            for line in lines:
                d.text((x + 36, ly), line, font=font, fill=WHITE)
                ly += 62
            y += box_h + 28 + gap_boost
        else:
            print("unknown block", kind)
    return y


def render_slide(base, scene, index, total, fonts, path):
    img = base.copy()
    d = ImageDraw.Draw(img)
    accent = THEMES[scene["theme"]]
    # progress
    d.rounded_rectangle([56, 36, 2104, 52], radius=8, fill=TRACK)
    fw = int(2048 * (index + 1) / total)
    d.rounded_rectangle([56, 36, 56 + max(fw, 16), 52], radius=8, fill=accent)
    # panels
    d.rounded_rectangle([48, 78, 2112, 3056], radius=36, fill=CARD)
    d.rounded_rectangle([48, 3104, 2112, 3708], radius=36, fill=SUBCARD)
    d.rectangle([48, 3168, 2112, 3174], fill=accent)
    # footer
    foot = fonts(FZH, 40)
    d.text((1080, 3764), "肽图谱  ·  公开资料  ·  不是用药建议", font=foot, fill=DIM, anchor="mt")

    y = 118
    badge = f"{index + 1:02d}   {scene['chapter']}"
    box = pill(d, 112, y, badge, fonts(FZH, 40), accent, (16, 32, 52))
    if scene.get("tag"):
        tf = fonts(FZH, 36)
        tb = d.textbbox((0, 0), scene["tag"], font=tf)
        tw = tb[2] - tb[0]
        pill(d, 2048 - tw - 52, y, scene["tag"], tf, (254, 243, 199), (68, 48, 12))
    y = box[3] + 36

    title = scene["title"]
    tlen = len(title.replace("\n", ""))
    tsize = 132 if tlen <= 12 else 96
    tf = fonts(FZH, tsize)
    for line in title.split("\n"):
        for wline in wrap(d, line, tf, 1900):
            d.text((112, y), wline, font=tf, fill=WHITE)
            y += lh(tsize, 1.18)
    if scene.get("lead"):
        y += 8
        lf = fonts(FZH, 44)
        for line in wrap(d, scene["lead"], lf, 1900):
            d.text((112, y), line, font=lf, fill=MUTED)
            y += 60
    y += 28
    scratch = ImageDraw.Draw(Image.new("RGB", (W, H)))
    natural = render_blocks(scratch, scene["blocks"], accent, fonts, 0, 20000, 0)
    room = 2960 - y
    slack = room - natural
    boost = 0
    if slack > 40 and scene["blocks"]:
        boost = min(150, slack / len(scene["blocks"]))
        y += min(260, max(0, slack - boost * len(scene["blocks"])) * 0.55)
    end_y = render_blocks(d, scene["blocks"], accent, fonts, y, 2980, boost)
    if end_y > 3020:
        print(f"OVERFLOW scene {index} {scene['chapter']} end {end_y}")
    img.save(path, optimize=False)
    return end_y


def voice_chars():
    return sum(len(re.sub(r"\s+", "", s["voice"])) for s in SCENES_DATA)


def split_lines(text, limit=18):
    text = re.sub(r"\s+", "", text.strip())
    if not text:
        return []
    parts = re.findall(r"[^，。；、！？]+[，。；、！？]?", text)
    lines, cur = [], ""
    for p in parts:
        if not p:
            continue
        if len(cur + p) <= limit:
            cur += p
            continue
        if cur:
            lines.append(cur)
            cur = ""
        while len(p) > limit:
            lines.append(p[:limit])
            p = p[limit:]
        cur = p
    if cur:
        lines.append(cur)
    cleaned = []
    for line in lines:
        line = line.strip()
        if cleaned and line[:1] in "，。；、！？":
            cleaned[-1] += line[0]
            line = line[1:]
        if line:
            cleaned.append(line)
    return cleaned


def ticks(v):
    v = float(v)
    return v / 1e7 if v > 500 else v


def cues_from_bounds(bounds):
    cues = []
    for b in bounds:
        text = (b.get("text") or "").strip()
        if not text:
            continue
        start = ticks(b["offset"])
        dur = ticks(b["duration"])
        end = start + max(dur, 0.2)
        lines = split_lines(text, 18)
        cues.append({"start": start, "end": end, "text": "\n".join(lines), "raw": text})
    for i in range(len(cues) - 1):
        cues[i]["end"] = min(cues[i]["end"], cues[i + 1]["start"] - 0.03)
        if cues[i]["end"] <= cues[i]["start"]:
            cues[i]["end"] = cues[i]["start"] + 0.15
    return cues


async def synth_one(i, text, dest, rate):
    last = None
    for attempt in range(5):
        try:
            comm = edge_tts.Communicate(text, VOICE, rate=rate)
            audio = bytearray()
            bounds = []
            async for ch in comm.stream():
                if ch["type"] == "audio":
                    audio.extend(ch["data"])
                elif ch["type"] == "SentenceBoundary":
                    bounds.append({
                        "offset": ch["offset"],
                        "duration": ch["duration"],
                        "text": ch["text"],
                    })
            if len(audio) < 800:
                raise RuntimeError("audio too small")
            dest.write_bytes(bytes(audio))
            dest.with_suffix(".json").write_text(
                json.dumps(bounds, ensure_ascii=False), encoding="utf-8")
            return
        except Exception as exc:
            last = exc
            await asyncio.sleep(1.3 * (attempt + 1))
    raise RuntimeError(f"tts scene {i} failed: {last}")


async def synth_all(rate):
    folder = AUDIO / rate_slug(rate)
    folder.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(4)

    async def run(i, scene):
        dest = folder / f"{i:02d}.mp3"
        meta = dest.with_suffix(".json")
        if dest.exists() and meta.exists() and dest.stat().st_size > 800:
            return
        async with sem:
            print(f"tts {i:02d} {scene['chapter']}", flush=True)
            await synth_one(i, scene["voice"], dest, rate)

    await asyncio.gather(*(run(i, s) for i, s in enumerate(SCENES_DATA)))
    return folder


def probe(path):
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)],
        text=True,
    ).strip()
    return float(out)


def rate_slug(rate):
    return rate.replace("%", "").replace("+", "p").replace("-", "m")


def parse_rate(rate):
    return float(rate.replace("%", ""))


def format_rate(percent):
    percent = max(-30.0, min(25.0, percent))
    rounded = int(round(percent))
    if rounded > 0:
        return f"+{rounded}%"
    return f"{rounded}%"


def fit_rate(current_rate, audio_seconds):
    # Edge rate is a percent change from default speed.
    factor = 1 + parse_rate(current_rate) / 100
    new_factor = factor * (audio_seconds / TARGET_AUDIO)
    new_percent = (new_factor - 1) * 100
    return format_rate(new_percent)


def load_cues(folder, i, audio_dur):
    bounds = json.loads((folder / f"{i:02d}.json").read_text(encoding="utf-8"))
    cues = cues_from_bounds(bounds)
    if cues:
        cues[-1]["end"] = max(cues[-1]["end"], audio_dur)
    else:
        cues = [{"start": 0.0, "end": audio_dur, "text": SCENES_DATA[i]["voice"].strip(), "raw": ""}]
    return cues


def encode_scene(i, slide, audio, cues, dest, dur):
    CUES.mkdir(parents=True, exist_ok=True)
    filters = []
    for j, cue in enumerate(cues):
        lines = [ln.strip() for ln in cue["text"].split("\n") if ln.strip()]
        nlines = max(1, len(lines))
        size = 84 if nlines <= 2 else 72
        line_h = size + 22
        top = int(3390 - (nlines * line_h) / 2)
        top = max(3200, min(3460, top))
        t0 = max(0.0, cue["start"])
        t1 = max(t0 + 0.12, min(cue["end"], dur))
        for k, line in enumerate(lines):
            tf = CUES / f"{i:02d}_{j:02d}_{k}.txt"
            tf.write_text(line, encoding="utf-8")
            y = top + k * line_h
            filters.append(
                "drawtext="
                f"fontfile={FZH}:"
                f"textfile={tf}:"
                "expansion=none:"
                f"fontsize={size}:"
                "fontcolor=white:"
                "borderw=6:"
                "bordercolor=0x050812:"
                "x=(w-text_w)/2:"
                f"y={y}:"
                f"enable='between(t,{t0:.3f},{t1:.3f})'"
            )
    vf = ",".join(filters) + ",fps=30,format=yuv420p"
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-loop", "1", "-framerate", str(FPS), "-i", str(slide),
        "-i", str(audio),
        "-vf", vf,
        "-af", f"apad=pad_dur=1,atrim=0:{dur:.3f}",
        "-t", f"{dur:.3f}",
        "-r", str(FPS),
        "-c:v", "libx264", "-preset", "veryfast", "-tune", "stillimage",
        "-crf", "16", "-pix_fmt", "yuv420p",
        "-profile:v", "high", "-level", "5.2",
        "-g", "60",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "1",
        "-movflags", "+faststart",
        str(dest),
    ]
    subprocess.run(cmd, check=True)


def concat_scenes(paths, dest):
    lst = ROOT / "concat.txt"
    with lst.open("w", encoding="utf-8") as f:
        for p in paths:
            f.write(f"file '{p}'\n")
    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-f", "concat", "-safe", "0", "-i", str(lst),
            "-c", "copy", "-movflags", "+faststart",
            "-metadata", "title=瑞他鲁肽：论坛自述与临床试验",
            "-metadata", "comment=Portrait 4K Chinese explainer. Peptide atlas, retatrutide. Not medical advice.",
            str(dest),
        ],
        check=True,
    )


def render_all():
    fonts = Fonts()
    base = make_base()
    SLIDES.mkdir(parents=True, exist_ok=True)
    for i, scene in enumerate(SCENES_DATA):
        path = SLIDES / f"{i:02d}.png"
        end_y = render_slide(base, scene, i, len(SCENES_DATA), fonts, path)
        print(f"slide {i:02d} {scene['chapter']} y={end_y}", flush=True)


def audio_report(folder):
    total = 0.0
    reddit = 0.0
    print("--- scenes ---")
    for i, scene in enumerate(SCENES_DATA):
        dur = probe(folder / f"{i:02d}.mp3")
        total += dur
        if scene["chapter"] == "论坛自述":
            reddit += dur
        print(f"{i:02d} {dur:6.1f}s  {scene['chapter']}  {scene['title'].replace(chr(10), ' / ')}")
    print(f"audio {total:.1f}s = {total / 60:.2f} min")
    print(f"reddit chapter {reddit:.1f}s = {reddit / 60:.2f} min")
    print(f"with pads ~ {(total + len(SCENES_DATA) * PAD) / 60:.2f} min")
    return total


def ensure_audio():
    rate = RATE
    folder = asyncio.run(synth_all(rate))
    total = audio_report(folder)
    video_est = total + len(SCENES_DATA) * PAD
    if 480 <= video_est <= 600:
        return folder, rate
    new_rate = fit_rate(rate, total)
    print(f"refit rate {rate} -> {new_rate} to aim audio {TARGET_AUDIO:.0f}s", flush=True)
    if new_rate == rate:
        return folder, rate
    folder = asyncio.run(synth_all(new_rate))
    audio_report(folder)
    return folder, new_rate


def encode_one(folder, i):
    audio = folder / f"{i:02d}.mp3"
    slide = SLIDES / f"{i:02d}.png"
    adur = probe(audio)
    frames = math.ceil((adur + PAD) * FPS)
    dur = frames / FPS
    cues = load_cues(folder, i, adur)
    dest = SCENES / f"{i:02d}.mp4"
    print(f"encode {i:02d} {dur:.1f}s cues={len(cues)}", flush=True)
    encode_scene(i, slide, audio, cues, dest, dur)
    return dest


def encode_all(folder, only=None):
    SCENES.mkdir(parents=True, exist_ok=True)
    indices = [only] if only is not None else list(range(len(SCENES_DATA)))
    if len(indices) == 1:
        return [encode_one(folder, indices[0])]
    with ThreadPoolExecutor(max_workers=3) as pool:
        return list(pool.map(lambda i: encode_one(folder, i), indices))


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    chars = voice_chars()
    print(f"scenes={len(SCENES_DATA)} chars={chars} voice={VOICE} rate={RATE}")
    if mode == "check":
        for i, s in enumerate(SCENES_DATA):
            n = len(re.sub(r"\s+", "", s["voice"]))
            print(f"{i:02d} {n:4d}  {s['chapter']}  {s['title'].replace(chr(10), ' / ')}")
        return
    if mode in {"png", "all", "encode", "pilot"}:
        render_all()
    if mode == "png":
        return
    if mode in {"audio", "all", "encode", "pilot"}:
        folder, rate = ensure_audio()
        (ROOT / "rate.txt").write_text(rate + "\n" + str(folder) + "\n", encoding="utf-8")
    else:
        return
    if mode == "audio":
        return
    if mode == "pilot":
        encode_all(folder, only=3)
        encode_all(folder, only=0)
        return
    paths = encode_all(folder)
    concat_scenes(paths, OUT)
    dur = probe(OUT)
    print(f"DONE {OUT} {dur:.1f}s = {dur / 60:.2f} min")


if __name__ == "__main__":
    main()
