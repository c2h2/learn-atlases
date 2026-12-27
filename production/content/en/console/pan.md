A mono knock moves from the left speaker to the centre and seems to lose strength. The track meter before the panner does not move. Look at the meters on the stereo output. A pan control changes two gains at once, and the rule linking them determines how much reaches each side during the journey.

## Read one source through two gains

:::definition Mono panner {#def-pan}
A **mono panner** sends one waveform to left and right outputs with gains $L$ and $R$. Here a position $u$ of zero means hard left, 0.5 means centre and one means hard right. The slider displays this interval as 0 to 100 percent. Both outputs carry the same waveform shape when both gains are positive.
:::

:::definition Pan law {#def-law}
A **pan law** is the rule for turning position into channel gains. The linear option uses $L=1-u$ and $R=u$. The equal-power option uses $L=\cos(\pi u/2)$ and $R=\sin(\pi u/2)$. Both deliver the full input to just one channel at either endpoint.
:::

:::example A linear centre
With linear panning at 50 percent, what are the gains and levels on the two outputs?
:::solution
Each side receives half the amplitude. Relative to a hard-panned channel each reads about −6.02 dB. Squaring the two gains and adding gives $0.25+0.25=0.5$. Total channel power is half the endpoint value in this calculation.
:::
:::

:::theorem What each rule preserves {#the-pan}
Linear panning keeps the arithmetic sum $L+R=1$. Equal-power panning keeps the sum of squared gains $L^2+R^2=1$. These are two different predictions you can test on the stereo meters and in a mono fold-down.
:::

:::proof
The linear expression adds to one by cancellation of $u$. Squaring and adding gives $1-2u+2u^2$, smallest at the centre. For the other law the sine and cosine of a common angle have squares that add to one. Each channel carries the source mean square multiplied by its own gain squared, so their separate powers sum to a constant.
:::

:::widget pan
title: Place a mono source in stereo
position: 50
law: 1
caption: Save the centre with Equal power at one. Change the law to zero and compare the two centre gains. Follow the blue left curve and purple right curve as you move to 25 percent. At low volume use Stereo test at the left, centre and right positions to check the playback route.
:::

:::example An equal-power centre
A mono source peaks at −12 dBFS before panning. What peaks should appear at the centre under the equal-power rule?
:::solution
Each gain is $1/\sqrt{2}$, approximately 0.707 or −3.01 dB. Each channel peaks around −15.01 dBFS. Summing the two channel powers restores the original power. Sending both waveforms to the same mono output involves a different operation.
:::
:::

## Choose a rule for the job

:::example One quarter of the way across
At position 25 percent, calculate the linear gains and power sum.
:::solution
Left is 0.75 and right is 0.25, so the channel amplitudes differ by a ratio of three. The power sum is $0.75^2+0.25^2=0.625$. The graph reads 62.5 percent. Listen at this point before deciding whether to move the part further.
:::
:::

:::example A mono check changes the balance
A player averages left and right to make mono. How do the equal-power centre and hard-left settings compare?
:::solution
Hard left gives half the input after averaging. Centre gives about 0.707 of the input because the two copies coincide. The centre is about 3.01 dB higher in that mono feed. Linear panning would yield half the input at either position.
:::
:::

An existing stereo track raises another question. A balance control may only turn down one of its two original channels. If an important detail exists solely on that side, the detail can disappear as you move the balance away from it. Inspect the processor mode before applying the mono model to a stereo recording.

:::intuition Audit a moving sound
Place your mono knock on a channel with all sends muted. Read the two peak meters after the panner at the left edge, centre and right edge. Record the centre loss per side. Draw a slow pan across an otherwise steady section and listen from the usual monitoring position. Check the movement again through headphones and a summed mono bus. Note where the sound seems strongest on each path. If the session offers a choice of pan laws, save both versions and check any existing centre levels before changing the project default.
:::

:::quiz
What is held constant by the equal-power law here?
- [ ] The level of the right channel
- [ ] The arithmetic sum of gains
- [x] The sum of the squared channel gains
:::solution
Each side contributes a squared gain to the total power calculation.
:::
:::

:::warning Two channels and one room
The calculation concerns electrical signals in separate channels. Speaker placement, room reflections, head position and playback processing affect the sound that reaches each ear. A constant meter sum cannot guarantee constant perceived loudness across the room.
:::

:::history A panner for a single channel
[Ardour’s mono panner](https://manual.ardour.org/mixing/panning/mono_panner/) exposes one position control for a single-channel source. Separating position from stereo width helps explain why a stereo strip can offer other controls.
:::

## Where this leads

Change the relationship between the channels themselves in [[console/mono]].

:::summary
- Panning a mono source applies two channel gains.
- Linear panning holds the gain sum constant.
- Equal-power panning holds the squared sum constant.
- Check the mono feed and the physical listening position.
:::

## Exercises

:::exercise Hard left {level=1 check="0"}
At hard left, what is the right amplitude gain?
:::solution
It is zero under either rule.
:::
:::

:::exercise Linear centre power {level=1 check="50"}
What percentage of endpoint power remains at the linear centre?
:::solution
Each side contributes 25 percent, giving fifty.
:::
:::

:::exercise Equal-power total {level=1 check="100"}
At position 70 percent under equal-power panning, what percentage of endpoint power remains?
:::solution
The squared gains always sum to one, giving 100 percent.
:::
:::

:::exercise Right gain {level=2 check="0.8"}
For linear position 80 percent, find the right amplitude multiplier.
:::solution
Right gain equals the position fraction, 0.8.
:::
:::

:::exercise Power at 80 {level=2 check="68"}
For linear position 80 percent, find total power as a percentage.
:::solution
Squares of 0.2 and 0.8 sum to 0.68, giving 68 percent.
:::
:::

:::exercise Per-side level {level=2}
Estimate each equal-power centre peak for a −6 dBFS source.
:::solution
Add about −3.01 dB to get −9.01 dBFS.
:::
:::

:::exercise Infer the law {level=3}
The centred source gives roughly 6 dB less per side than when hard panned. What rule is consistent, and how could you test further?
:::hint
Compare the centre and one intermediate point.
:::
:::solution
The linear rule fits the centre. Measure at 25 percent. It predicts amplitude gains of 0.75 and 0.25. Other laws may share a centre level yet differ in between.
:::
:::

:::exercise Follow a mono sum {level=3}
Under linear panning, prove that a mono average carries half the source at every position.
:::hint
Factor out the common waveform.
:::
:::solution
The two copies share waveform $x$. Their average is $((1-u)x+ux)/2=x/2$ for every $u$. This assumes aligned channels with no later processing.
:::
:::
