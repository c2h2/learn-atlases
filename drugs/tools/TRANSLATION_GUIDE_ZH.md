# Drug Atlas — Chinese translation guide (简体中文)

Target: mainland Simplified Chinese as in 《中国药典》, 《新编药物学》 and NMPA-approved package inserts.
Register: encyclopedic, neutral, concise (书面语). Never add advice, doses or facts that the English lacks.

## Files
- `data/zh/terms.json` — strings shared between records, `{section: {English: 中文}}`, sections `name`,
  `drug_class`, `originator`, `owner`, `rx_status`, `targets`. Keys must equal the English values
  exactly. Both the group pages and the records use it, so the same thing is always written the same way.
- `data/zh/<slug>.json` — one overlay per record with only the prose, same list lengths and order as English:
  `route_note`, `tagline`, `summary`, `mechanism` [..], `uses` [..], `history` [{`title`,`detail`}..] (no
  `year`), `discovery` {`by`,`note`}, `pk` {..}, `safety` {`common` [..],`serious` [..],`boxed_warning`},
  `facts` [..]. `brands` only if a brand entry contains English words to translate, e.g.
  "(with lamivudine)" → "（含拉米夫定）"; then give the full list. Leave out fields that are null or
  empty in English. Nothing else (no slug, aliases, references).

## Rules
- Drug names: 中国药品通用名称 (INN 中文译名): semaglutide 司美格鲁肽, pembrolizumab 帕博利珠单抗. If the
  Chinese name is not settled, keep the Latin name rather than invent one, and report it. In prose,
  use the name in `terms.json`.
- Brand names stay in Latin script; add the approved Chinese brand only when certain (Keytruda（可瑞达）).
- Companies: usual Chinese names — 辉瑞, 默沙东（美国默克，Merck & Co.）, 默克（德国，Merck KGaA）, 诺华, 罗氏,
  基因泰克, 阿斯利康, 葛兰素史克, 赛诺菲, 礼来, 强生, 杨森, 百时美施贵宝, 勃林格殷格翰, 武田, 安进, 吉利德, 艾伯维,
  雅培, 拜耳, 诺和诺德; small companies without a Chinese name stay in Latin script. generic (many) → 仿制药（多家）.
- People: foreign names stay Latin, with the usual Chinese form only for the very famous
  (弗莱明（Alexander Fleming）). Chinese people by Chinese name if certain (屠呦呦).
- Agencies: FDA, EMA, MHRA, PMDA stay; WHO → 世卫组织. approval → 批准; boxed warning → 黑框警告.
- Gene and protein symbols, trial names, code names, CYP enzymes, mutations, units: unchanged.
  receptor 受体, agonist 激动剂, antagonist 拮抗剂, inhibitor 抑制剂, prodrug 前体药物, half-life 半衰期,
  clearance 清除, first-pass 首过, hypersensitivity 超敏反应, prescription 处方药, OTC 非处方药.
- Every number, unit, year and condition must survive. Keep digits in the form of the English
  ("2.4 million" → "240万" is fine). Full-width punctuation ，。；：（）“” in Chinese text; no space
  between Chinese and numbers or Latin words.
- Translate faithfully even where the English looks wrong; list the problem in your report.

## Check
    python3 drugs/tools/validate_zh.py 03 04     # your batches: 0 errors; look at every number warning
