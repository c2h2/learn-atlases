<?php
declare(strict_types=1);
require __DIR__ . '/inc/bootstrap.php';
page_head(t('About') . ' · ' . t('Drug Atlas'));
if (is_zh()):
?>
<article class="drug"><h1>关于药物图谱</h1>
<p>本图谱收录五百种药物，涵盖各主要治疗领域，从有百年历史的天然产物到2020年代的基因疗法和细胞疗法。每条记录介绍药物的类别、作用机制、历史、研发它的企业或机构、目前销售它的企业，以及给药方式。</p>
<p>记录是人工编写的JSON文件，英文在<code>data/drugs/</code>，中文在<code>data/zh/</code>（格式见<code>tools/SCHEMA.md</code>）。内容依据监管机构说明书（FDA、EMA）、世界卫生组织《基本药物标准清单》、PubMed和企业公开文件。“持有企业”指2026年主要的上市许可持有人；专利已过期的药物标为“仿制药（多家）”。</p>
<p>这是一部百科，不是处方资料。剂量、相互作用以及是否适合某个人，应咨询临床医生并以官方说明书为准。美国、欧盟等地的批准情况与中国大陆可能不同。</p></article>
<?php else: ?>
<article class="drug"><h1>About the Drug Atlas</h1>
<p>Five hundred medicines chosen to cover every major therapeutic area, from century-old natural products to 2020s gene and cell therapies. Each record gives the drug's class, how it works, its history, the company that discovered it and the one that sells it now, and how it is given.</p>
<p>Records are hand-written JSON files in <code>data/drugs/</code> (schema in <code>tools/SCHEMA.md</code>). Facts come from regulator labels (FDA, EMA), the WHO Model List of Essential Medicines, PubMed and company filings. "Owner" is the main marketing-authorisation holder in 2026; for off-patent drugs it reads "generic (many)".</p>
<p>This is an encyclopedia, not prescribing information. Doses, interactions and suitability for a person are questions for a clinician and the official label.</p></article>
<?php endif; page_foot();
