You have room for a few hundred megabytes on a portable recorder. Will it hold a five-minute take of eight microphones? A short stereo recording on your phone is a poor guide. The answer is written in three settings and the time the record light will stay on. Once you know what one instant of audio contains, you can work out the rest.

## Unpack one instant of sound

:::definition Sample and sample frame {#def-frame}
A **sample** here is a number describing the waveform in one channel at one instant. A **sample frame** contains one sample from every recorded channel at that instant. The **sample rate** counts frames per second. A stereo file at 48 kHz contains 48,000 frames and 96,000 individual channel samples per second.
:::

:::definition Word length and PCM {#def-pcm}
In this uncompressed **pulse-code modulation** (PCM) model, every channel sample occupies a fixed number of bits. This is its stored **word length**. Eight bits make a byte. Packed 24-bit audio therefore occupies three bytes per sample, wherever the signal happens to sit on the meter.
:::

Count channels at the point where the DAW writes files. A single stereo track contributes two. Four microphones feeding four armed mono tracks contribute four. Eight other tracks already playing from disk consume playback resources but add no new recorded samples unless you route them into another recording.

:::example A pair at one instant
What does one frame of packed 24-bit stereo occupy? How much is written each second at 48 kHz?
:::solution
Two samples times three bytes gives six bytes per frame. Multiplying by 48,000 gives 288,000 bytes per second. This counts the audio data alone.
:::
:::

:::theorem A raw recording budget {#the-bytes}
With rate $R$ in frames per second, duration $t$ in seconds, $C$ channels and $b$ stored bits per sample, the payload contains $RtCb/8$ bytes. Here one MB equals one million bytes.
:::

:::proof
Recording for $t$ seconds produces $Rt$ frames. Each frame carries $C$ samples, and each sample costs $b/8$ bytes. Multiplying these factors also shows why a change to the channel count leaves the frame count alone.
:::

:::widget format
title: Choose a recording format
rate: 48
bits: 24
tracks: 8
minutes: 5
caption: Choose Compare for eight mono channels at 48 kHz and 24 bits. Double the channel count and inspect the columns of bytes. Reset and double the sample rate instead. Which readouts doubled in both trials?
:::

:::example The portable session
Find the payload and write rate for the original eight microphones. Use packed 24-bit samples at 48 kHz for five minutes.
:::solution
Five minutes gives 300 seconds, or 14,400,000 frames. Each frame costs 24 bytes. The result is 345.6 MB at 1.152 MB per second. A nominal 350 MB free leaves just 4.4 MB before overhead, a poor margin for a take that might run long.
:::
:::

## Choose the settings before recording

A higher rate can represent a wider audio bandwidth when the input and conversion filters support it. Increasing the bit depth of integer PCM makes the available amplitude steps finer. Neither choice fixes a distorted microphone signal. Begin with the project delivery requirements and the formats your device actually offers, then check that every application uses the intended rate.

:::example Recording to picture
A picture project requests 48 kHz. You have a stereo device offering 44.1 and 48 kHz, both at 24 bits. What is the storage difference per minute?
:::solution
The extra 3,900 frames per second cost $3900\times60\times6=1{,}404{,}000$ bytes per minute. Choosing 48 kHz meets the brief and avoids a later rate conversion for this material.
:::
:::

:::example Three attempts
You keep three five-minute eight-channel takes and a stereo rough mix at the same format and duration. Estimate the payload.
:::solution
Three takes use $3\times345.6=1036.8$ MB. Stereo costs one quarter as much as eight channels, or 86.4 MB. Together they need 1123.2 MB before extra files.
:::
:::

:::quiz
What changes the frame count of a fixed ten-second recording?
- [x] The sample rate
- [ ] The fader level
- [ ] The number of microphones
:::solution
Rate times duration gives the number of time instants stored.
:::
:::

:::intuition Check against a real file
Export exactly ten seconds of an original sound as packed 24-bit stereo at 48 kHz. Turn off automatic tail extension. Inspect file properties and calculate the expected 2,880,000 bytes of PCM. Compare with the byte count reported by the file manager. Repeat with ten seconds of silence using the same export settings. Similar file sizes confirm fixed-width storage. A large discrepancy calls for checking the format, channels and duration.
:::

:::warning Count stored bytes
Headers, metadata, disk allocation and backup files add space. Some systems store 24 meaningful bits inside a 32-bit word. A 32-bit floating-point file and a 32-bit integer file use equal-width words but interpret them differently. Compressed formats follow other size rules.
:::

:::history Extra information alongside audio
The [Broadcast Wave Format](https://tech.ebu.ch/news/broadcast-wave-files-second-coming-24may11) appeared in 1997 and gained further metadata fields in later editions. A file can identify its source or carry timing information in addition to its samples.
:::

## Where this leads

Use the frame count to set a processing deadline in [[studio/buffer]]. Inspect deliberate word-length reduction in [[print/wordlength]].

:::summary
- A frame contains all channels at one instant.
- Bit depth determines the packed bytes per sample.
- Count simultaneous inputs and retained takes separately.
- Allow space beyond the raw PCM estimate.
:::

## Exercises

:::exercise Wide stereo {level=1 check="8"}
How many bytes are in a 32-bit stereo frame?
:::solution
Two four-byte samples give eight bytes.
:::
:::

:::exercise Two seconds {level=1 check="88200"}
How many frames occur in two seconds at 44.1 kHz?
:::solution
Multiply 44,100 by two to get 88,200 frames.
:::
:::

:::exercise Count the inputs {level=1 check="6"}
Two mono tracks and two stereo tracks are recording. How many channels are written?
:::solution
Count $2+2(2)=6$ channels.
:::
:::

:::exercise Mono minute {level=2 check="5.76"}
Find decimal MB for one minute of 16-bit mono at 48 kHz.
:::solution
Multiply $48000\times60\times2$ bytes and divide by one million for 5.76 MB.
:::
:::

:::exercise A smaller word {level=2 check="75"}
Packed 24-bit samples occupy what percentage of 32-bit storage for identical audio duration and channels at the same rate?
:::solution
Three bytes out of four gives 75%.
:::
:::

:::exercise Silence between takes {level=2}
Why does leaving record running during a quiet discussion still consume disk space?
:::solution
Uncompressed PCM writes each frame on schedule, regardless of the amplitude values inside.
:::
:::

:::exercise A restricted card {level=3}
A card has 720 MB free. Reserve 120 MB. How many complete minutes fit at 1.152 MB per second?
:::hint
Remove the reserve before converting bytes to seconds.
:::
:::solution
600 MB allows about 520.83 seconds, or eight complete minutes. A ninth minute would require 622.08 MB of payload.
:::
:::

:::exercise Explain an overrun {level=3}
A file estimated at 345.6 MB measures about 460.8 MB. Channels, rate and length are correct. Propose a testable explanation.
:::hint
Find the ratio of observed to expected bytes.
:::
:::solution
The ratio is four thirds. A four-byte container for each three-byte sample fits exactly. Inspect the format information for stored word size and valid bits.
:::
:::
