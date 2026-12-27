A producer asks for two estimates before a screening. How much room would a simple uncompressed sequence occupy, and could a compressed review copy fit a 75 MB transfer budget? Someone suggests halving the frame width to halve the file size. Decide when that suggestion helps, what it costs and which setting actually controls the estimate.

Use the silent 24-second reference for *The Last Lamp* as a sizing example. Treat its 1920 by 1080 design as a proposed output raster. The browser can scale an animation without storing every frame as a separate full-resolution image. The numbers below describe hypothetical rendered copies.

## Define what one frame contains

:::definition Packed RGB frame {#def-raster}
A **packed RGB frame** here has three colour channels with eight bits each and no alpha channel. That makes three bytes per pixel. Assume consecutive pixels and rows with no padding, headers or metadata. Keep the picture at 16:9, so a width $W$ corresponds to height $9W/16$.
:::

:::definition Average video bitrate {#def-stream}
The **average video bitrate** measures the encoded picture data per second over the programme. In this chapter Mb/s means millions of bits per second and MB means millions of bytes. A codec specifies how pictures are represented and reconstructed. A container can hold the encoded picture stream along with other tracks and timing information.
:::

:::example One packed image
How many bytes does a tightly packed 1920 by 1080 RGB frame require under these assumptions?
:::solution
Multiply 1920 by 1080 to get 2,073,600 pixels. At three bytes each, one frame occupies 6,220,800 bytes or 6.2208 MB. At 24 fps a second of these images occupies 149.2992 MB before any overhead.
:::
:::

## Choose the right size rule

:::theorem Two storage budgets {#the-budget}
For duration $T$ seconds and average bitrate $R$ Mb/s, the raw RGB estimate is $B_{\rm raw}=3W(9W/16)24T/10^6$ MB. The encoded video estimate is $B_{\rm enc}=RT/8$ MB. At fixed duration their ratio depends on width squared and the inverse of bitrate.
:::

:::proof
Multiply pixel count by bytes per pixel and then by the number of frames. Convert bytes to decimal MB. For encoded data, average rate times elapsed seconds gives megabits. Divide by eight bits per byte. The supplied average already accounts for how the encoder distributes bits among frames.
:::

:::widget codec
title: Frame size, bitrate and storage
width: 1920
rate: 20
seconds: 24
caption: Set Duration to 24 and Average bitrate to 20. Compare Width 1920 with 3840 and predict which dot will move. Return to 1920 and double the bitrate. Read the values under the chart. Equal horizontal distances on the logarithmic ruler represent equal factors.
:::

:::example The review copy
Estimate both versions of the 24-second film at 1920 by 1080 and 20 Mb/s. Does the picture stream fit 75 MB?
:::solution
The raw estimate is $6.2208\times576=3583.1808$ MB, about 3.58 decimal GB. The encoded estimate is $20\times24/8=60$ MB. That leaves 15 MB for deviations and other data. The size ratio is about 59.7 to one. Verify the finished file before promising a transfer.
:::
:::

:::example Halve the width
Reduce width to 960 while retaining 16:9 and the same average bitrate. Does this halve either estimate?
:::solution
Height becomes 540. Both dimensions halve, leaving a quarter of the pixels. Raw storage falls to 895.7952 MB. The encoded estimate stays 60 MB because the same average number of bits is spent per second. The smaller raster can sacrifice fine detail in the pier rails.
:::
:::

## Plan the encode and inspect its result

:::example Work backwards from a limit
A second route allows 50 MB total. Reserve 5 MB for all non-picture data and variation. What average picture bitrate fits 24 seconds?
:::solution
The picture budget is 45 MB or 360 megabits. Divide by 24 for 15 Mb/s. A target setting is a request to an encoder. Measure the actual result and keep the verified master untouched while trying another encode if needed.
:::
:::

:::intuition Make a compression comparison sheet
Choose three details from an original render. Try the fine edge of a rail, the smooth dusk sky and the bright moving core. Encode two review copies at different average rates while holding raster, frame rate, codec and other settings fixed. Record the file sizes and measured stream properties. Compare decoded frames at the same display scale, then play through the motion. Look for block boundaries, bands in gradients, disappearing lines and smearing around the moving edge. Keep the smaller version only if it serves the review purpose.
:::

:::quiz
Which change doubles the encoded estimate at fixed duration in this lab?
- [x] Double the average bitrate
- [ ] Double the width
- [ ] Halve both dimensions
:::solution
The encoded estimate is proportional to the supplied average bitrate.
:::
:::

:::warning Review the picture at its target bitrate
Real encoders may vary instantaneous bitrate and miss a target average. Extra tracks, container overhead, bit depth, chroma sampling and storage alignment matter in real workflows. Distinguish decimal MB from binary MiB. Two encodes of the same size can preserve very different image details.
:::

:::history From pictures to compressed streams
[MDN’s introduction to video processing](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API/Video_processing_concepts) explains the storage pressure that motivated compression and the distinction between image data and encoded chunks. Use those concepts when recording both frame properties and stream properties on a delivery sheet.
:::

## Where this leads

Fit a timed text layer to the delivered frame grid in [[finish/captions]].

:::summary
- State channels, bit depth and packing for raw estimates.
- At fixed aspect ratio the pixel count grows with squared width.
- Multiply average megabits per second by seconds and divide by eight for MB.
- Check both size and decoded picture quality.
:::

## Exercises

:::exercise Reduced height {level=1 check="540"}
At 16:9 and width 960, find the height in pixels.
:::solution
Multiply by $9/16$ to obtain 540.
:::
:::

:::exercise Bytes per pixel {level=1 check="3"}
Three eight-bit channels occupy how many bytes per pixel?
:::solution
Twenty-four bits divided by eight gives three.
:::
:::

:::exercise A higher rate {level=1 check="120"}
Estimate MB for 24 seconds at 40 Mb/s.
:::solution
Compute $24\times40/8=120$.
:::
:::

:::exercise A wider image {level=2 check="4"}
At fixed aspect ratio, by what factor does raw size grow from 1920 to 3840 width?
:::solution
Both dimensions double, giving four times the data.
:::
:::

:::exercise Bitrate from size {level=2 check="10"}
A picture stream uses 30 MB over 24 seconds. Find average Mb/s.
:::solution
Compute $30\times8/24=10$.
:::
:::

:::exercise Duration cap {level=2 check="32"}
For 80 MB of picture at 20 Mb/s, find maximum duration in seconds.
:::solution
Divide 640 megabits by 20 for 32 seconds.
:::
:::

:::exercise Add transparency {level=3}
How does one additional eight-bit alpha channel change raw size? Can you infer encoded size from that change alone?
:::hint
Count channel bytes separately from stream bits.
:::
:::solution
Packed storage goes from three to four bytes per pixel, a factor of $4/3$. Encoded storage depends on support for alpha, settings and the actual data rate.
:::
:::

:::exercise A missed estimate {level=3}
The file is 66 MB against a predicted 60 MB. What can you check before blaming the picture encoder?
:::hint
The file may contain more than the picture stream.
:::
:::solution
Confirm units, duration and track list. Measure the actual picture bitrate, separate container and other track bytes, and compare the result with the requested average.
:::
:::
