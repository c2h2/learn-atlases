A small catalogue contains drawings of a red kite, a striped bowl and a white lighthouse, each with a short description. One question starts from a drawing and asks for the best matching sentence. Another starts from a sentence and asks for the best drawing. Both can use exactly the same table of similarities. Even so, the best answer in one direction may fail to point back to its partner. Reading the table by rows and by columns reveals why.

## Place different inputs in a common space

:::definition Dual encoder
An **image encoder** maps a picture to a feature vector. A separate **text encoder** maps a sentence to a vector of the same dimension. After unit normalisation, define the similarity $S_{ij}=u_i^\mathsf{T}v_j$ between image $i$ and text $j$. Learning aims to make relevant pairs more similar than competing pairs. Equal vector length alone cannot establish a meaningful alignment.
:::

:::definition Directional retrieval
For an image query, rank texts along one **row** of $S$. For a text query, rank images down one **column**. The lab pairs image $i$ with text $i$, so diagonal entries are the intended matches. For every direction, the model divides the candidate similarities by temperature $T>0$ and normalises within that candidate list.
:::

:::theorem A shared score can yield two probabilities
For paired index $i$, the image-to-text probability of its match is $e^{S_{ii}/T}/\sum_j e^{S_{ij}/T}$. The reverse probability is $e^{S_{ii}/T}/\sum_j e^{S_{ji}/T}$. They are equal precisely when those two denominators agree.
:::

:::proof
Both directions choose the same positive pair and hence the same strictly positive numerator. The row denominator includes the chosen image with all texts. The column denominator includes the chosen text with all images. Dividing one fraction by the other leaves the reciprocal ratio of their denominators. This gives equality only when the two candidate sums match.
:::

## Read the three by three experiment

To make the geometry reproducible, every vector in the lab is a point on a unit circle. The three image directions start at 30, 65 and 130 degrees. Text directions start at ten, 80 and 145 degrees. Only the first vector of each kind moves. Each matrix entry is the cosine of the difference in degrees. The examples use these synthetic directions as given measurements. No language or vision model runs inside the page.

:::example Compare the first row and column
At the initial settings, compute the three similarities for image zero and the three similarities for text zero.
:::solution
The row uses angle differences 20, 50 and 115 degrees, giving approximately $(0.9397,0.6428,-0.4226)$. The column uses differences 20, 55 and 120 degrees, giving $(0.9397,0.5736,-0.5000)$. The first pair wins both ways. Its nearest rival is stronger in the row.
:::
:::

:::widget alignment
title: Image and text similarities
image: 30
word: 10
temp: 0.4
caption: The upper bars show texts ranked against image zero and the lower bars images against text zero. Keep temperature at 0.4 and move the first image from 30 to 50 degrees. Compare the selected labels. Restore the image angle and move the first text to 60 degrees. Which direction now loses the intended match?
:::

:::example Two losses for one pairing
At initial temperature 0.4, evaluate the negative log probability of the intended first pair in each direction.
:::solution
Normalising the scaled first row gives approximately $(0.6626,0.3154,0.0220)$. The first column gives $(0.7004,0.2804,0.0192)$. Thus the two losses are approximately 0.4116 and 0.3561. Their mean for this pair is about 0.3839. A full batch objective would also include the other diagonal pairs.
:::
:::

:::example One-way mismatch
With the first image at 50 degrees and the first text at ten, which partners win?
:::solution
The image is 40 degrees from text zero but only 30 from text one. It therefore selects T1. Text zero is 40 degrees from image zero and 55 from image one, so it still selects I0. A nearest neighbour in one direction need not be a mutual nearest neighbour.
:::
:::

:::example Swap the direction of failure
Leave image zero at 30 degrees and move text zero to 60 degrees. Explain the change.
:::solution
Image zero is now 30 degrees from text zero and 50 from text one, so it retrieves T0. Text zero is only five degrees from image one at 65, so it retrieves I1. Raising or lowering positive temperature cannot reverse this strict comparison because cosine similarity order is preserved.
:::
:::

To evaluate a real gallery, decide how many correct captions or images a query can have. For each query, record the rank of the first relevant result and whether any relevant item appears among the first $k$. Averaging this indicator over queries gives a common retrieval success measure called recall at $k$ in image–text benchmarks. Also inspect both directions separately. A generic sentence such as a bright object on a table could reasonably apply to several pictures.

A useful error audit keeps the candidates fixed and changes one word at a time in the query. Compare striped bowl with plain bowl, then a blue bowl with a red bowl. Record whether the intended change affects the ordering, and check that the gallery actually contains both alternatives. A retrieval system can appear insensitive to a visual attribute simply because every available candidate shares it.

:::warning Softmax weight depends on the gallery
Adding many similar distractors can reduce the reported weight of the best pair even when its similarity and ranking remain unchanged. Treat the bars as probabilities within this specific comparison set. They cannot establish whether a caption is factually true, whether an absent category should be rejected, or whether one training pairing captures every valid description.
:::

:::history A common image and text space (2021)
The CLIP paper described learning image and text representations by identifying matching pairs in a batch. A similarity matrix makes the separate row and column objectives of a paired batch visible in one place.
:::

:::quiz
The best text in an image's row is T0. What further comparison tests mutual retrieval?
- [ ] Read the image row again
- [x] Rank all images in the T0 column
- [ ] Sum all matrix entries
:::solution
The reverse query fixes the text and varies the image.
:::
:::

## Where this leads

Plan independent tests of a learned representation in [[evaluation/splits]].

:::summary
- Normalise comparable image and text embeddings.
- Read rows for image queries and columns for text queries.
- Define relevance and the candidate gallery before evaluating retrieval.
:::

## Exercises

:::exercise {level=1 check="9"}
How many entries are in the similarity table for three images and three texts?
:::solution
The product is $3(3)=9$.
:::
:::

:::exercise {level=1 check="1"}
Find similarity between equal unit directions.
:::solution
Their angular difference is zero, so the cosine is one.
:::
:::

:::exercise {level=1 check="0"}
Two unit directions differ by 90 degrees. Find their dot product.
:::solution
The cosine of a right angle is zero.
:::
:::

:::exercise {level=2}
What is the similarity of image one and text one in the lab?
:::solution
The angle difference is fifteen degrees, giving $\cos15^\circ\approx0.9659$.
:::
:::

:::exercise {level=2}
Two opposite-direction losses for a pair are 0.2 and 0.6. Compute their equal average.
:::solution
Add and divide by two to get 0.4.
:::
:::

:::exercise {level=2}
Three of four queries have a relevant item among the first two. Find the stated recall at two.
:::solution
The indicator average is $3/4=0.75$.
:::
:::

:::exercise {level=3}
Construct a two by two similarity example where both images select the first text but only the first image is its best partner.
:::hint
Put both images closer to the first text on a circle.
:::
:::solution
Use image angles zero and 30 degrees and text angles zero and 120 degrees. The rows are $(1,-0.5)$ and approximately $(0.866,0)$. Both prefer text zero, whose first column is highest at image zero.
:::
:::

:::exercise {level=3}
Add a duplicate of a rival text to an image query. Derive the new probability of the intended text from its old probability $p$ and the rival's old probability $r$.
:::hint
Express both old weights as multiples of the old normaliser.
:::
:::solution
If the old denominator is $Z$, the rival's unnormalised weight is $rZ$. Adding the copy gives denominator $Z(1+r)$ and leaves the intended numerator $pZ$ unchanged. The new probability is $p/(1+r)$.
:::
:::
