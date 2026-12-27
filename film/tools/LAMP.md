# The Last Lamp · 最后一盏灯

## Edit the six shots

Extract the whole folder and open `index.html` in a browser. No network connection, installation or server is needed to edit and preview. A browser may skip preview frames if rendering is slow. Stop and step to inspect individual images. The film is silent.

1. Watch the approved 24-second cut. Select D and loop the shot. Does the cart appear to hesitate?
2. Set D to 48 frames and F to 168. The beam now has more time, but the cart has less time to choose. Check the resulting 576 frames with the ruler.
3. Save the edit list under a new name. It contains the frame counts, not rendered pictures. Reload the file before closing the project to confirm it works. The list uses zero-based frames and excludes each out point. Loading or rendering always recalculates boundaries from the six lengths.
4. To change the artwork, edit a copy of `last-lamp.js` with a text editor. The functions `shotA` through `shotF` take elapsed time as a fraction of shot duration. In a shot of N frames the samples run from 0 to (N−1)/N. Refresh the page and load your edit list again to review it.

## Optional full-resolution render

The renderer uses Node.js, puppeteer-core, Chromium or Google Chrome, and FFmpeg with libx264. Install these for your system, then in the extracted folder run the following commands. The dependency installation requires a connection. If Chrome is not detected, set the environment variable `CHROME` to the full path of the browser executable.

```sh
npm install --no-save puppeteer-core
node render-lamp.js master.mp4 approved.json
node render-lamp.js recut.mp4 last-lamp.json
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,field_order,r_frame_rate,nb_frames,color_range,color_space,color_primaries,color_transfer recut.mp4
```

Use your saved filename for `last-lamp.json`. Choose a fresh output name on each run. The second command renders the original timing and the third renders your cut. Expect 1920 × 1080 at 24/1 fps and one H.264 picture stream. In the 48/168 experiment the last output frame is 575. The web copy signals limited range, BT.709 matrix and primaries, and the drawing's sRGB transfer (iec61966-2-1). The master is a viewing copy and the original artwork remains editable in the source. Browser rasterization and encoders can differ between machines.

## 六个镜头的剪辑练习

完整解压后用浏览器打开 `zh.html`。预览与剪辑无需联网、安装软件或启动服务器。机器较慢时，预览可能跳帧，暂停后逐帧检查即可。这是一部无声短片。

1. 先看一遍 24 秒定剪版。选中 D 并开启循环，观察小车的犹豫。
2. 将 D 改为 48 帧、F 改为 168 帧。光束停留更久，小车作出选择的时间更短。在刻度条上核对总长是否仍为 576 帧。
3. 用新文件名保存剪辑表。文件只记录帧数和边界，不含画面。关闭项目前先读回剪辑表核对。帧号从零开始，出点不属于本镜。读取或渲染时均按六个时长重算边界。
4. 要改画面，可用文本编辑器打开 `last-lamp.js` 的副本。函数 `shotA` 至 `shotF` 的参数是镜头已过时长的比例，N 帧镜头的采样从 0 到 (N−1)/N。修改后刷新页面并重新载入剪辑表。

## 选做的全高清输出

需要 Node.js、puppeteer-core、Chromium 或 Google Chrome，以及支持 libx264 的 FFmpeg。按操作系统安装后，在解压目录中执行上方的命令。安装依赖时需要联网。如无法定位浏览器，请把环境变量 `CHROME` 设为浏览器可执行文件的完整路径。

第二条命令使用定剪表，第三条使用你的剪辑表。请把 `last-lamp.json` 换成实际保存的文件名，每次输出均选用新的文件名。最后一条命令应显示一路 1920 × 1080、每秒 24 帧的 H.264 画面。上面 48/168 帧的实验中，末帧编号为 575。网页副本标记为有限范围、BT.709 矩阵和色度原色，以及原画的 sRGB 传递特性（iec61966-2-1）。视频供观看，画面源文件仍可编辑。不同机器上的浏览器栅格化和编码结果可能略有差异。
