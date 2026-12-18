# 同一句话，白井嘿子怎么把它唱进几首不同的歌

《我的费脊背（补档）》《乱舞春秋》《白龙马》《青花瓷》《素颜》共 221 个观察段。五份本地研究副本从头到尾分段听，约每 0.10 秒检查一次字幕区。表内是**原投稿秒数**，通常记第一帧识别到的绿字，少数无字、被遮挡或弱对比的位置按听辨估计。止秒接下一行，便于连续复听。时间仅用于定位，不能据此恢复作者事件边界。

[逐段 CSV](https://shirai-audio-lab.blondecream2.chatgpt.site/files/table-05.csv) 一行对应一次字幕变化或听感变化。屏幕字保留谐音、大小写和故意省略，听辨栏记能听到的声音，不用原曲歌词填空。未逐字区分被盖住的底层原唱。[素材编号](https://shirai-audio-lab.blondecream2.chatgpt.site/files/sources.csv)沿用原库编号，点击编号可听素材录音。除特别写明的波形查验，**素材号均指用于复听的候选**。台词、口气和频谱即使都相符，也无法确定作者电脑里的原文件。不同切片可能取自同一次直播。

## 先在同一句里找可以动的地方

### 1. 说的道理，唱速和移调可以分开改

对照 [9047 啊米浴说的道理](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3)。在 [29·45.62](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=45) 先唱本段一直在重复的「什么」，接原唱腔后半段。《青花瓷》[80·66.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=66) 从第一声「啊」开始唱，用整个原句填满长句。到「道理」附近，两首把相似的弯音都留住了。

| 片段 | 成片窗口起点（秒） | 对上的素材原声（秒） | 频谱移位估计（半音） |
|---|---|---|---|
| 白龙马 | 47.28、47.42、47.56、47.70、47.84、47.98 | 1.95、2.22、2.46、2.66、2.86、3.05 | +3、+3、+1、+1、+1、+1 |
| 青花瓷 | 69.48、69.62、69.76、70.04、70.18、70.32、70.60 | 1.94、2.12、2.22、2.49、2.60、2.72、2.86 | +7、+7、+7、+5、+5、+5、+5 |

只取两行里共同覆盖的原声 1.95–2.86 秒左右，《白龙马》用约 0.56 秒，《青花瓷》用约 1.12 秒。前者快了近一倍，尾部的频谱移位却比后者低约 4 个半音。**试剪时把原声内部的滑音保住，先把元音占用的拍数定下来，再分前后两段调音高**。仅靠一条改变速度并联动变调的操作解释不了这个差别。

算法将素材原声和成片都转为 16 kHz 单声道，用 40 ms Hann 窗、10 ms 步长，在每八度 36 格的对数频率轴上扣掉平滑谱包络。每次对齐 180 ms，遍历整半音移位和若干局部速率，表中只列在原音上连续向前且音节可复核的一组。表内匹配窗口的平均余弦相似度约 0.51–0.76。它估计的是混合音频里一条显著谱形的位移，无法判定实际按键、具体音名或插件。未列的窗口存在多解。

《说的道理》也出现在 [78·66.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=66)、[78·78.01](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=78) 和《素颜》[14·31.82](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=31)、[14·53.01](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=53)、[14·59.31](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=59)、[14·96.12](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=96)。按用户提供的来源将 9044、9047、9049、9050、9051 放在同一家族。另有一句「把道理摆在你的台面上」来自日常说话，编号 8830，分开记。

### 2. 一条游戏解说，拆成问句、解释和拖腔

听 [6433 为什么现在还不Q，Q打断别人的E啊](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) 后约 5 秒。原来先催 Q，再说打断别人的 E，最后解释减伤。

- 《乱舞春秋》[78·41.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=41) 先唱减伤，插一声啊哈，再回到 Q 啊、打断别人的 E 啊。倒的是分句，分句里的语序仍然通顺。
- 《白龙马》[29·34.38](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=34) 截到 E，把字母的元音当长音用。人声换成整齐的「什么」连问后，前面的解释就不再需要。
- 《素颜》[14·37.92](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=37) 直接用最后一句，连「他妈」里的两个音也唱进去。屏幕写成「他们」。

同样可听 [7207 不是急眼了，狗东西说不明白](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7207.mp3) 的 3.7 秒以后。「狗东西」在《素颜》[14·15.20](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=15) 被写成「购东西」，《白龙马》[29·57.91](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=57) 的绿字省去它，声音还在。《乱舞春秋》[78·27.73](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=27) 唱到「说不明白」就走，约十二秒后接回「穷抬杠」。

### 3. 确认复用时先分清半秒、整句和整段

| 片段 | 参考窗口（秒） | 在同片找到的起点（秒） | 单声道采样相关 |
|---|---|---|---|
| 我的费脊背，尾部「吧吧」 | 本机 [5785 猪鼻巴巴](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/5785.mp3) 1.45–2.00 | 108.422、109.933、111.422、144.222、145.657、151.362、152.831、154.232 | 0.496–0.537 |
| 我的费脊背，数拍句 | 103.10–106.30 | 131.729、146.008 | 0.362、0.487 |
| 乱舞春秋，第一轮副歌 | 67.10–88.65 | 145.030、189.561 | 0.332、0.361 |
| 素颜，咳声那句 | 56.60–58.90 | 79.154 | 0.758 |
| 青花瓷，开头的尖叫 | 0.50–17.10 | 89.389 | 0.852 |

使用本机 16 kHz 单声道波形，在听辨预期时间前后 0.72 秒滑动，报告归一化点积的峰值。第一行直接拿原素材对成片。第 137 秒另一次听感近似，但相关绝对值仅 0.23，没计入这八次。进一步只留 5785 的 1.72–2.02 秒，成片对应起点依次为 108.692、110.203、111.692、144.492、145.927、151.632、153.101、154.502 秒，相关升至 0.780–0.855。前后两个窗口的差别说明最有把握的是末一声。4836 是 5785 的近同切片。其余各行比较的是同一投稿内部的混音，伴奏也会产生相关，不能据此认定每条人声轨都被整轨复制。

「吧吧」三连、单次、两连、再三连，字幕只写一行，很容易误算成四次。一个词在一首歌里返回多次，和一个词在不同歌曲里都出现，应该分别计数。

## 跨曲复听索引

下表按同一候选在几首歌中出现排序。相同原声的多个切片不宜直接相加。以下仅统计本表五首，不能外推到全部投稿。

| 本机候选 | 曲数 | 表内行数 | 复听位置（每首取首次） |
|---|---:|---:|---|
| [8959 老想着刷b三狼](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 4 | 7 | [78·34.60](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=34)、[29·24.41](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=24)、[80·20.12](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=20)、[14·12.43](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=12) |
| [8485 低分狗](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3) | 3 | 7 | [78·22.02](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=22)、[80·57.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=57)、[14·34.92](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=34) |
| [8830 把道理摆在你的台面上](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 3 | 6 | [47·87.42](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=87)、[78·56.72](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=56)、[14·40.63](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=40) |
| [6433 为什么现在还不Q，Q打断别人的E啊](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) | 3 | 5 | [78·41.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=41)、[29·34.38](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=34)、[14·37.92](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=37) |
| [9047 啊米浴说的道理](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3) | 3 | 5 | [78·78.01](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=78)、[29·45.62](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=45)、[80·66.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=66) |
| [9078 铸币](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9078.mp3) | 3 | 5 | [78·122.62](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=122)、[29·55.31](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=55)、[80·55.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=55) |
| [7207 不是急眼了，狗东西说不明白](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7207.mp3) | 3 | 4 | [78·27.73](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=27)、[29·57.91](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=57)、[14·15.20](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=15) |
| [8437 RQ](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8437.mp3) | 3 | 4 | [78·30.63](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=30)、[29·55.31](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=55)、[80·55.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=55) |
| [8503 你在装nmb cnm跪下！](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8503.mp3) | 3 | 4 | [78·23.02](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=23)、[80·24.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=24)、[14·34.92](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=34) |
| [8794 急眼了](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8794.mp3) | 3 | 4 | [78·58.12](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=58)、[80·30.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=30)、[14·46.33](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=46) |
| [8327 太监传话](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8327.mp3) | 3 | 3 | [78·114.11](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=114)、[29·53.01](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=53)、[80·39.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=39) |
| [6083 尊尼获嘉这个冲击波杠精你跟我说话来](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6083.mp3) | 2 | 5 | [78·69.90](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=69)、[80·53.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=53) |
| [8478 他就是死妈](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8478.mp3) | 2 | 4 | [47·105.81](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=105)、[80·28.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=28) |
| [9049 没出生在我心](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9049.mp3) | 2 | 4 | [78·66.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=66)、[14·96.12](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=96) |
| [6064 咳嗽](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6064.mp3) | 2 | 3 | [29·7.43](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=7)、[14·56.51](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=56) |
| [8620 哈比下](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8620.mp3) | 2 | 3 | [47·91.92](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=91)、[14·20.51](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=20) |
| [8844 操作](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8844.mp3) | 2 | 3 | [78·122.62](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=122)、[80·17.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=17) |
| [7028 你去带上啊](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7028.mp3) | 2 | 2 | [78·48.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=48)、[14·43.43](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=43) |
| [7068 就打猪逼](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7068.mp3) | 2 | 2 | [78·37.20](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=37)、[29·26.01](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=26) |
| [7496 脑门上纹个急，下巴上纹个了](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7496.mp3) | 2 | 2 | [80·42.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=42)、[14·18.00](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=18) |
| [8623 奥利安费](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8623.mp3) | 2 | 2 | [78·60.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=60)、[80·61.84](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=61) |
| [8642 jkl ming ning ruo xiye ....](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8642.mp3) | 2 | 2 | [78·106.91](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=106)、[29·48.20](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=48) |
| [8937 白字](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8937.mp3) | 2 | 2 | [47·46.41](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=46)、[80·79.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=79) |
| [8945 直播间](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8945.mp3) | 2 | 2 | [47·46.41](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=46)、[80·79.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=79) |
| [8948 破防](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8948.mp3) | 2 | 2 | [80·42.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=42)、[14·18.00](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=18) |
| [9079 铸币吧](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9079.mp3) | 2 | 2 | [78·141.91](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=141)、[80·17.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=17) |

## 五首逐段对照

为避免把近音误认作字幕，左侧照录清晰的作者大字，右侧另记听辨。小号的底片歌词与片尾对白只做必要说明。音量忽高忽低，建议低音量起听。

### 47　[电棍：我的费脊背（补档）](https://www.bilibili.com/video/BV1rz4y1K7NC/)

| 原片秒数 | 绿字 | 听辨 | 原声候选 | 观察 |
|---|---|---|---|---|
| [0.00–28.93](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=0) | 编曲 | 先是高低两种啊声来回，随后像捏着鼻子哼，换粗哑短吼才进词 |  | 约 12 秒、23 秒各换一组音色 |
| [28.93–31.93](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=28) | 有些事我都已忘记 | 有些事我都已忘记 |  | 「有」突然拔高，字间能听见几种不同的口型 |
| [31.93–34.40](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=31) | 但我现在还记得 | 但我现在还记得 |  | 前半压低，到尾字抬起 |
| [34.40–36.00](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=34) | 在一个晚上 | 在一个晚上 |  | 「一」尖，「上」短 |
| [36.00–37.40](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=36) | 我的妈咪问我 | 我的妈咪问我 |  | 「妈」比前后音更响 |
| [37.40–40.11](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=37) | 今天怎么不DJ | 今天怎么不打胶 |  | 放慢后听感更接近「打胶」 |
| [40.11–41.91](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=40) | 我说在我的想象中 | 我说在我的想象中 |  | 两个「想」近似连打 |
| [41.91–43.31](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=41) | 有一个新玩具 | 有一个飞机杯 |  | 后面反复用到这三个音，未找到可信整条同名原声 |
| [43.31–45.31](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=43) | 与众不同最时尚 | 与众不同最时尚 |  | 「与」低音拉住，接着小字连排 |
| [45.31–46.41](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=45) | DJ肯定棒 | 打胶肯定棒 |  | 与 37 秒对应 |
| [46.41–49.62](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=46) | 整个直播间找遍所有的白字 | 整个直播间找遍所有的白字儿 | [8945](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8945.mp3)、[8937](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8937.mp3) | 候选，末字带儿化 |
| [49.62–51.95](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=49) | 都没有 | 都——没有！ | [8910](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8910.mp3) | 「都」拖低，接突然变亮的一声，没有紧接下一句 |
| [51.95–54.42](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=51) | 他说选购会找到的 | 他说炫狗会找到的 | [6105](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6105.mp3) | 候选，「选购」按人名听，绿字起点约数 |
| [54.42–57.92](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=54) | 韭菜韭菜会给我补补 | 韭菜韭菜会给我补补 | [9084](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9084.mp3) | 候选，重复「韭菜」，末尾两下收短 |
| [57.92–63.43](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=57) | 第二天我再次寻找依然没有发现 | 第二天我再次寻找依然没有发现 |  | 先低后高，一口气扫过「依然没有发现」，后面留空 |
| [63.43–66.33](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=63) | 一个月后我去了南潼的城市 | 一个月后我去了南通的城市 |  | 「南通／男同」同音，屏幕写法按画面保留 |
| [66.33–69.20](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=66) | 这里的选购称它DJ之都 | 这里的炫狗称它……之都 | [6105](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6105.mp3) | 候选，又用「选购」，中间 DJ 听不清 |
| [69.20–70.80](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=69) | 时间过得很快 | 时间过得很快 |  | 压入低区 |
| [70.80–72.11](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=70) | 哈姆就要降临 | 哈姆就要降临 |  | 「哈姆」短到难锁定版本 |
| [72.11–74.51](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=72) | 我想我必须要自工 | 我想我必须要自宫 |  | 最后两个音拖开 |
| [74.51–77.61](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=74) | 当我正要ga时 我看到一家专卖店 | 当我正要嘎时 我看到一家专卖店 |  | 「嘎」独占一下停顿，「一家专卖店」接得快 |
| [77.61–80.61](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=77) | 那就是我要的新玩具 | 那就是我要的飞机杯 |  | 同 41.91 秒的尾词 |
| [80.61–81.72](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=80) | 我的新玩具 | 我的飞机杯 |  | 趁热重复尾词 |
| [81.72–83.52](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=81) | 时尚时尚最时尚 | 时尚时尚最时尚 |  | 前两次是同节奏，第三次前添「最」 |
| [83.52–86.12](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=83) | 最后的时光里我情不自禁 | 最后的时光里 我情不自禁 | [8856](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8856.mp3) | 前半有同名原句，84.45 秒附近能对上原声 0.62 秒附近 |
| [86.12–87.42](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=86) | 无绿字 | 磨擦／摩擦 |  | 连到下一句 |
| [87.42–89.20](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=87) | 在这光滑台面上 | 在这光滑台面上 | [8830](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 「台面上」带儿化，88.78 秒附近对上原声末段，删掉前面的「把道理摆在你的」 |
| [89.20–91.92](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=89) | 无绿字 | 来！一声高叫 |  | 没有待唱的字，仍有两下很突出的声响 |
| [91.92–94.93](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=91) | 哈碧下 我看到自己的兄弟 | 哈比下 我看到自己的兄弟 | [8620](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8620.mp3) | 对照开头，后半换词 |
| [94.93–97.73](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=94) | 有时很ruan 有时很应 | 有时很软 有时很硬 |  | 句式成对，末字对答 |
| [97.73–100.30](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=97) | 感到一种力量驱使我的 | 感到一种力量使我……鸡巴？ |  | 尾部听感与字幕不同，末两字不确定 |
| [100.30–103.20](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=100) | 有了新玩具 自工都不怕 | 有了飞机杯 自宫都不怕 |  | 前面的两个替代词合在一起 |
| [103.20–105.81](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=103) | 一下两下 一下两下 | 一发两发 一发两发 |  | 更像 f 音，第二个「发」是大张口的长喊，也容易听成「下」 |
| [105.81–107.51](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=105) | 一下一下就是 | 一发一发就是死妈 | [8478](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8478.mp3) | 「就是死妈」跨过字幕切换，107.20 秒附近对上原声 0.67 秒附近 |
| [107.51–111.91](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=107) | 是铸币的吧吧 | 是猪逼的爸爸／吧吧，连三次 | [5785](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/5785.mp3) | 波形核对末两音，约 108.422、109.933、111.422 秒各一次 |
| [111.91–115.02](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=111) | 无绿字 | 摩擦 摩擦，摩擦 摩擦 |  | 声响跨出上一行绿字 |
| [115.02–117.62](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=115) | 我给自己打着-- | 我给自己打着飞机 |  | 「飞机」仍唱出来了 |
| [117.62–120.32](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=117) | 这是我生命中汉好的时刻 | 这是我生命中……好的时，咳嗽 |  | 最末的「刻」换成一口咳声。未认定具体文件 |
| [120.32–123.22](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=120) | 我要完成我最喜欢的舞蹈 | 我要完成我最喜欢的舞蹈 |  | 最后几个字挤得紧 |
| [123.22–125.63](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=123) | 在这美丽的哈碧霞 | 在这美丽的哈比下 | [8620](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8620.mp3) | 把喊声当句尾 |
| [125.63–127.43](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=125) | 在这美丽的台面上 | 在这美丽的台面上 | [8830](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 复用「在这美丽的」，把后半换成台面上 |
| [127.43–129.93](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=127) | 我告诉自己这是真的 | 我告诉自己这是真的 |  | 「真的」收脆 |
| [129.93–131.63](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=129) | 这不是梦 | 这不是梦 |  | 末尾放低，空一下再回副歌 |
| [131.63–134.50](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=131) | 一下两下 一下两下 | 一发两发 一发两发 |  | 回听 103 秒 |
| [134.50–136.10](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=134) | 一下一下就是 | 一发一发就是死妈 | [8478](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8478.mp3) | 同 105.81 秒 |
| [136.10–137.70](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=136) | 是铸币的吧吧 | 是猪逼的爸爸／吧吧，约一次 |  | 与 5785 的波形相关偏低，保留听辨，不计入强匹配 |
| [137.70–138.91](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=137) | 无绿字 | 摩擦 摩擦 |  | 含一遍应答即转台面 |
| [138.91–141.10](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=138) | 在这光滑台面上 | 在这光滑台面上 | [8830](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 再现 87 秒 |
| [141.10–143.31](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=141) | 无绿字 | 来！一声高叫 |  | 同 89 秒 |
| [143.31–146.11](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=143) | 是铸币的吧吧 | 是猪逼的爸爸／吧吧，两次 | [5785](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/5785.mp3) | 波形核对末两音，144.222 和 145.657 秒 |
| [146.11–148.62](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=146) | 一下两下 一下两下 | 一发两发 一发两发 |  | 同一轮里又退回数拍句 |
| [148.62–150.42](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=148) | 一下一下就是 | 一发一发就是死妈 | [8478](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8478.mp3) | 同 105.81 秒 |
| [150.42–154.82](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=150) | 是铸币的吧吧 | 是猪逼的爸爸／吧吧，连三次 | [5785](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/5785.mp3) | 波形核对末两音，151.362、152.831、154.232 秒 |
| [154.82–156.12](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=154) | 无绿字 | 摩擦 摩擦 |  | 这次接台面和结尾 |
| [156.12–158.20](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=156) | 在这光滑台面上 | 在这光滑台面上 | [8830](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 重复 87 秒 |
| [158.20–168.92](https://www.bilibili.com/video/BV1rz4y1K7NC/?p=1&t=158) | 无绿字 | 来！短高叫，再转鼻音尾奏 |  | 回到片头第二组音色，最后一声明显向下拖 |

### 78　[电棍：乱舞春秋](https://www.bilibili.com/video/BV1o84y1d7jv/)

| 原片秒数 | 绿字 | 听辨 | 原声候选 | 观察 |
|---|---|---|---|---|
| [0.00–22.02](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=0) | 编曲时间 | 短促尖叫逐步延长，随后切进快速重复的笑声 |  | 前约 11 秒依次拉开，鼓进来后循环收密 |
| [22.02–23.02](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=22) | 低分分够击败 | 低分分狗鸡巴 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3) | 候选，同一个「分」打两次 |
| [23.02–24.02](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=23) | 你装纳米在 | 你装你妈…… | [8503](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8503.mp3) | 倒置「你在装」，最后一个字不确定 |
| [24.02–25.12](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=24) | 输了你活该 | 输了你活该 | [8524](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8524.mp3) | 省原句头一个「你」 |
| [25.12–26.13](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=25) | 盲僧都不在 | 盲僧都不在 | [8944](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8944.mp3) | 原句还有「没有在」，此处压短 |
| [26.13–27.73](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=26) | 哎呀气急败坏 饭菜 | 哎呀气急败坏，后两字近「饭菜」 | [7048](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7048.mp3) | 候选，截掉中间字 |
| [27.73–29.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=27) | 不是够东西你什么都说不明白 | 不是，狗东西你什么都说不明白 | [7207](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7207.mp3) | 对照 3.7 秒以后，后半「穷抬杠」挪到下一组 |
| [29.93–30.63](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=29) | 给你解开 | 给你解开 |  | 「开」上挑 |
| [30.63–31.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=30) | RQQQ铸铸币吧 | R Q Q Q 猪猪逼吧 | [8437](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8437.mp3)、[6112](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6112.mp3) | Q 和「猪」分别重触发 |
| [31.93–33.13](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=31) | 这怎么这么菜 | 这怎么这么菜 | [6112](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6112.mp3) | 接回「猪逼吧」的后半，截「啊」 |
| [33.13–34.60](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=33) | CCC纳米冲刺来 | 操操操你妈，冲刺来？ |  | 先连三个短擦音，后半存疑 |
| [34.60–36.20](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=34) | 比三狼狼 剑魔带上 | B三狼狼 剑魔带上 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3)、[8551](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8551.mp3) | 三狼尾字重复，剑魔切入 |
| [36.20–37.20](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=36) | 老想 | 老他妈想 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 把原来在「三狼」之前的开头挪到这里 |
| [37.20–39.51](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=37) | 来今天就打铸币 装纳米装 | 来今天就打猪逼，装你妈装 | [7068](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7068.mp3)、[8503](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8503.mp3) | 「来」「今天」「就打猪逼」可在一段里拆取 |
| [39.51–41.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=39) | 什么操作 穷抬杠 | 什么逼操作 穷抬杠 | [7177](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7177.mp3)、[7207](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7207.mp3) | 前句可对照酒桶，后句接回 27.73 秒的原录音 |
| [41.31–43.91](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=41) | 不是 E百分之七十减伤 | 不是你妈逼，E他妈百分之七十减伤 | [6433](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) | 后半取原声结尾，前置到 Q 之前 |
| [43.91–44.71](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=43) | 啊哈 | 一小声尖笑 |  | 隔开两段游戏话 |
| [44.71–45.61](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=44) | Q啊 | Q啊 | [6433](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) | 回到原音中部 |
| [45.61–48.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=45) | 打断别人的E啊 | 打断别人的E啊 | [6433](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) | 拉开「别人」和末尾 E 啊，接回前一句的因果说明 |
| [48.31–50.92](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=48) | 哎哟 你去带上 | 哎哟，你去带上 | [7028](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7028.mp3) | 「带上」有明显的咬字和抬高 |
| [50.92–52.32](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=50) | 不然纱完了 | 不然……完了 |  | 中间词存疑 |
| [52.32–53.82](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=52) | 哎哟这个先锋 | 哎哟这个先锋 | [7172](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7172.mp3) | 原声后半拖腔被切掉 |
| [53.82–55.32](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=53) | 干什么玩意儿啊 | 干什么玩意儿啊 | [7164](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7164.mp3) | 候选，也见 8545 的后半 |
| [55.32–56.72](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=55) | 见 一个个旧件 | 贱，一个个贱？ |  | 字音短而密 |
| [56.72–58.12](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=56) | 我道理就摆在你台面 | 我道理就摆在你台面 | [8830](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 倒转「把道理摆在」的语法，结尾截在「面」 |
| [58.12–58.62](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=58) | 急眼 | 急眼 | [8794](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8794.mp3) | 两个字之间几乎没停 |
| [58.62–59.23](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=58) | 优势要出拳 | 优势要出拳 | [8461](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8461.mp3) | 原话「为什么优势的人要出拳」，这里删「的人」 |
| [59.23–60.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=59) | 这个游戏都十年 | ……这个游戏都十年 | [9061](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9061.mp3) | 开头另有两个很短的音 |
| [60.93–62.73](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=60) | 安费 喂喂喂喂喂 | 安费，喂喂喂喂喂 | [8623](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8623.mp3)、[8877](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8877.mp3) | 候选，「费」接同韵的「喂」 |
| [62.73–64.13](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=62) | 别追追 别追别 | 别追追，别追别 | [6045](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6045.mp3) | 把「追」重打一次，结尾再换回「别」 |
| [64.13–66.93](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=64) | 啦啦啦啦啦啦啦啦 | 啦啦啦啦啦啦啦啦 |  | 接「别追啦」尾音，音色明显下沉 |
| [66.93–69.90](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=66) | 啊哦么出生在我心 | 啊哦么出生在我心 | [9049](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9049.mp3) | 《说的道理》原唱腔，第一轮副歌起 |
| [69.90–72.71](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=69) | 钢筋获嘉尊尼 | 臭鸡巴杠精 获嘉尊尼 | [6083](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6083.mp3) | 原声开头和结尾对调，「尊尼获嘉」内部按两字换序 |
| [72.71–75.11](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=72) | WCWC一得阁拉米 | 我操我操，一得阁拉米 | [8613](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8613.mp3) | 喊声两下接短句 |
| [75.11–78.01](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=75) | ——— 我—— | ……我操死你…… | [8811](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8811.mp3) | 候选，字幕只留「我」，前后有数个音节 |
| [78.01–80.91](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=78) | 啊哦米浴说的道理 | 啊米浴说的道理 | [9047](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3) | 《说的道理》原唱腔 |
| [80.91–83.92](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=80) | 技能放得像纳米猜谜 | 技能放得像你妈猜谜 |  | 前段近说话，尾部在「谜」上保持 |
| [83.92–86.22](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=83) | 哎呀哎呀虚空卡卡比 | 哎呀哎呀虚空卡卡比 | [8737](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8737.mp3) | 「哎呀」「卡」各重复，原句末尾的「兽说」截掉 |
| [86.22–89.22](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=86) | ——— 我—— | ……我操死你…… | [8811](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8811.mp3) | 听辨候选，再次只给一个绿字 |
| [89.22–99.90](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=89) | 中场休息 | 笑、抽气、短叫交替，有低笑和高笑两层 |  | 用笑声接管节奏，伴奏照走 |
| [99.90–102.00](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=99) | 偷别人外卖 我赚了七块 | 偷别人外卖 我赚了七块 | [8820](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8820.mp3) | 「我赚」可作候选，未定位完整原句 |
| [102.00–103.10](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=102) | 八分出自剑来 | 八分 出自剑来 | [8989](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8989.mp3) | 前两字单独接上 |
| [103.10–104.20](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=103) | 弹幕的常态 | 弹幕的常态 | [8783](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8783.mp3) | 只认出「弹幕」的切片 |
| [104.20–105.61](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=104) | Q都会Q歪来 | ……Q都会Q歪来 |  | 开头有额外两个快音 |
| [105.61–106.91](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=105) | 我德玛西亚还在不在 | 我德玛西亚还在不在 |  | 「在不在」迅速收尾 |
| [106.91–108.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=106) | 名拧到惹啊得晒 | Ming、Ning、Doinb？、惹晒 | [8642](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8642.mp3) | 原声开头点名，截掉 JKL 和后面的人名，中间一个读音不清 |
| [108.31–111.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=108) | 凯南充能门开 WC选购他没有击败 | 凯南……开，我操炫狗他没有鸡巴 | [8607](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8607.mp3) | 中间塞入「我操炫狗」，「凯南」后两三个音存疑 |
| [111.31–114.11](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=111) | 哈哈哈哈 奥奥奥奥 | 四个哈转四个嗷 |  | 从较短的开口音换成较长圆唇音 |
| [114.11–116.92](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=114) | 传话肽键 额哦啊奥 | 传话太监，额哦啊奥 | [8327](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8327.mp3) | 候选，与原声「太监传话」调换顺序 |
| [116.92–119.62](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=116) | 低低分分 WWCC | 低低分分，我我操操 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3) | 一组字各重复一次，末两字分开重打 |
| [119.62–122.62](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=119) | 比我段位高 啊哦啊哦 | 比我段位高，啊哦啊哦 | [8516](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8516.mp3) | 删掉原句开头的「你」和后半，补两组叫声 |
| [122.62–125.33](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=122) | 酒桶这波铸币操作 | 酒桶这波猪逼操作 | [9075](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9075.mp3)、[9078](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9078.mp3)、[8844](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8844.mp3) | 前四字顺下来，插「猪逼」才落到「操作」 |
| [125.33–128.13](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=125) | 跳 跳 跳 | 跳你妈……跳你妈跳 | [7415](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7415.mp3) | 只写三个「跳」，还能听到「你妈」 |
| [128.13–130.83](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=128) | 低低分分 WWCC | 低低分分，我我操操 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3) | 回到 116.92 秒 |
| [130.83–133.70](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=130) | 比我段位高 啊哦啊哦 | 比我段位高，啊哦啊哦 | [8516](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8516.mp3) | 同上一轮 |
| [133.70–136.40](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=133) | 酒桶这波铸币操作 | 酒桶这波猪逼操作 | [9075](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9075.mp3)、[9078](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9078.mp3)、[8844](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8844.mp3) | 同上一轮 |
| [136.40–139.21](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=136) | 跳 跳 跳 | 跳你妈……跳你妈跳 | [7415](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7415.mp3) | 同上一轮 |
| [139.21–141.91](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=139) | 低低分分 WCC | 低低分分，我操操 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3) | 第三圈只保留开头 |
| [141.91–143.31](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=141) | 铸铸币币 | 猪猪逼逼吧 | [9079](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9079.mp3) | 这次落在「吧」，没有接段位高 |
| [143.31–144.81](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=143) | 哇袄 | 大幅上挑的喊声 |  | 引入第二轮副歌 |
| [144.81–147.81](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=144) | 啊哦么出生在我心 | 啊哦么出生在我心 | [9049](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9049.mp3) | 《说的道理》，第二轮 |
| [147.81–150.62](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=147) | 钢筋获嘉尊尼 | 臭鸡巴杠精 获嘉尊尼 | [6083](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6083.mp3) | 复现第一轮 |
| [150.62–153.02](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=150) | WCWC一得阁拉米 | 我操我操，一得阁拉米 | [8613](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8613.mp3) | 复现第一轮 |
| [153.02–155.92](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=153) | ——— 我—— | ……我操死你…… | [8811](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8811.mp3) | 候选 |
| [155.92–158.89](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=155) | 啊哦米浴说的道理 | 啊米浴说的道理 | [9047](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3) | 《说的道理》 |
| [158.89–161.85](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=158) | 技能放得像纳米猜谜 | 技能放得像你妈猜谜 |  | 复现第一轮 |
| [161.85–164.13](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=161) | 哎呀哎呀虚空卡卡比 | 哎呀哎呀虚空卡卡比 | [8737](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8737.mp3) | 复现第一轮，绿字切换约数 |
| [164.13–166.90](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=164) | ——— 我—— | ……我操死你…… | [8811](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8811.mp3) | 候选 |
| [166.90–179.71](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=166) | 啊哈啊哈啊哈啊哈啊哈啊哈啊哈啊哈 | 尖而长的啊哈两音反复，上层一声追一声 |  | 极高的笑叫承担旋律 |
| [179.71–189.42](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=179) | 无绿字 | 短笑重新加入，低声层也变密 |  | 可回听 89 秒，未认定逐样本相同 |
| [189.42–192.43](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=189) | 啊哦么出生在我心 | 啊哦么出生在我心 | [9049](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9049.mp3) | 《说的道理》，第三轮 |
| [192.43–195.23](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=192) | 钢筋获嘉尊尼 | 臭鸡巴杠精 获嘉尊尼 | [6083](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6083.mp3) | 复现第一轮 |
| [195.23–197.43](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=195) | WCWC一得阁拉米 | 我操我操，一得阁拉米 | [8613](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8613.mp3) | 复现第一轮 |
| [197.43–200.50](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=197) | ——— 我—— | ……我操死你…… | [8811](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8811.mp3) | 候选 |
| [200.50–203.50](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=200) | 啊哦米浴说的道理 | 啊米浴说的道理 | [9047](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3) | 《说的道理》 |
| [203.50–206.41](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=203) | 技能放得像纳米猜谜 | 技能放得像你妈猜谜 |  | 复现第一轮 |
| [206.41–208.71](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=206) | 哎呀哎呀虚空卡卡比 | 哎呀哎呀虚空卡卡比 | [8737](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8737.mp3) | 复现第一轮 |
| [208.71–211.51](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=208) | ——— 我—— | ……我操死你…… | [8811](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8811.mp3) | 候选 |
| [211.51–222.70](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=211) | 无绿字 | 底下的歌声转清楚，穿插几声尖叫 |  | 原曲段，未把伴奏当作电棍素材登记 |
| [222.70–228.13](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=222) | 无绿字 | 喂喂喂，接「我在配唱」，点鸡排饭、加蛋的对白 | [8877](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8877.mp3) | 开头喂喂喂作候选，后面是 MV 对白 |
| [228.13–251.20](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=228) | 副歌部分 | 高频尖叫和底层哈哈声压在原唱上 |  | 绿字不再逐句写，笑声与原唱同时出现 |
| [251.20–277.50](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=251) | 副歌部分 | 笑声反复，间或听到低一截的喊声 |  | 不硬认成同一条笑声 |
| [277.50–285.35](https://www.bilibili.com/video/BV1o84y1d7jv/?p=1&t=277) | 副歌部分 | 最后一个啊急剧向下滑，接静尾 |  | 画面黑下去后仍留字 |

### 29　[电棍：白龙马](https://www.bilibili.com/video/BV17C92YBEmb/)

| 原片秒数 | 绿字 | 听辨 | 原声候选 | 观察 |
|---|---|---|---|---|
| [0.00–7.43](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=0) | 编曲时间 | 先听到钟、弦乐和长音 |  | 留出一小段原伴奏 |
| [7.43–12.25](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=7) | 编曲时间 | 咳嗽重打，短短一组后留出气声，再用长咳作答 | [6064](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6064.mp3) | 候选。原素材本身就有一声后接轻咳的节奏 |
| [12.25–19.71](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=12) | 编曲时间 | 咳声再起，后段换更低更长的呃声 |  | 后半听到近干呕的喉音 |
| [19.71–21.91](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=19) | 白龙马 | 操——你——妈 |  | 三字同节拍，末字开口拖长 |
| [21.91–24.41](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=21) | 咦噫咦 | 咦，噫，咦 |  | 三声间的上滑很明显，词按近形记 |
| [24.41–26.01](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=24) | 老刷比三狼 | 老刷B三狼 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 从「你老他妈想着刷你的B三狼」里去掉铺垫，保留「老」和「刷」后面的内容 |
| [26.01–29.22](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=26) | 来就打铸币 | 来，就打猪逼 | [7068](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7068.mp3) | 对照原音约 0.9 秒起的第二次「就打猪逼」 |
| [29.22–34.38](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=29) | 字幕 | 飞八分钱，干飞马 | [9036](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9036.mp3) | 绿字只写「字幕」。本机广西话 9036 的 0.00、0.21、0.36、0.65、0.90、1.05、1.13 秒对成片 29.34、30.04、30.46、31.30、32.00、32.42、32.70 秒，移调近 0 半音。9034 是同句短版 |
| [34.38–38.52](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=34) | Q打断别人的E | Q打断别人的E—— | [6433](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) | 截原音后段，到 E 上拖住，不接「减伤」 |
| [38.52–40.93](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=38) | 什么细胞增殖 | 什么小逼崽子 |  | 「什么」声音更重，后半换人声质地 |
| [40.93–43.33](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=40) | 什么重拳出击 | 什么重拳出击 |  | 「什么」在接近相同的拍位重起 |
| [43.33–45.62](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=43) | 什么最忠诚的 | 什么……操……？ |  | 听感不清，保留屏幕词 |
| [45.62–48.20](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=45) | 什么说的道理 | 什么说的道理 | [9047](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3) | 《说的道理》截「啊米浴」之后，前面统一接「什么」 |
| [48.20–50.60](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=48) | 什么导惹啊惹晒 | 什么 Doinb？惹晒 | [8642](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8642.mp3) | 候选，末段与点名相似 |
| [50.60–53.01](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=50) | 什么采纳目标 | 什么操你妈逼 |  | 按发音，未锁定某一次同句录音 |
| [53.01–55.31](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=53) | 什么传话肽键 | 什么传话太监 | [8327](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8327.mp3) | 候选，把原声「太监传话」换序 |
| [55.31–57.91](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=55) | 什么RQ铸币 | 什么RQ猪逼 | [8437](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8437.mp3)、[9078](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9078.mp3) | 候选，保留两段不同的声线 |
| [57.91–62.92](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=57) | 不是你什么都说不明白你在这穷抬杠 | 不是，狗东西你什么都说不明白，你在这穷抬杠 | [7207](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7207.mp3) | 绿字略去「狗东西」，前段很快，最后「抬杠」拉开，不再接连续的「什么」 |
| [62.92–67.12](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=62) | 你-你- CCB | 你妈你爸，操臭逼？ |  | 最末 i 音拉长，辅音不够清楚 |
| [67.12–67.71](https://www.bilibili.com/video/BV17C92YBEmb/?p=1&t=67) | 无绿字 | 短暂尾声 |  | 停在最后一下 |

### 80　[电棍：青花瓷](https://www.bilibili.com/video/BV1bh4y1o77W/)

这份副本有多处突发近静音。对单声道文件逐 10 ms 检查，峰值低于满幅 0.002 的连续窗口列在表内。能确认声音断了，原因未知。

| 原片秒数 | 绿字 | 听辨 | 原声候选 | 观察 |
|---|---|---|---|---|
| [0.00–17.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=0) | 编曲时间 | 短尖叫两下接高长音，跑动和长拖交替 |  | 整段尾奏再现 |
| [17.52–20.12](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=17) | 酒桶操作 铸币吧 | 酒桶操作 猪逼吧 | [9074](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9074.mp3)、[8844](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8844.mp3)、[9079](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9079.mp3) | 前三个词组按原长短重新排 |
| [20.12–22.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=20) | woc比狼三 | 我操 B狼三 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 「三狼」两个字反序 |
| [22.04–24.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=22) | 打野走位的好汉 | 打野走位，好汉 | [6093](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6093.mp3)、[8624](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8624.mp3) | 「的」弱，开头取「打野的走位」，结尾换好汉 |
| [24.52–26.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=24) | 你装纳米装 | 你装你……装 | [8503](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8503.mp3) | 25.61–25.82 秒整段声音接近断掉，中间不补字 |
| [26.44–28.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=26) | 老想比三狼 | 老他妈想B三狼 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 这次恢复三狼顺序，拿掉中间的「着刷你的」 |
| [28.92–30.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=28) | 跟白字一样 | 跟白字一样 | [8478](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8478.mp3) | 原句含「直播间所有白字一样」，只选几个字 |
| [30.92–35.24](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=30) | 急眼了欧欧内的手好汉 | 急眼了，欧欧内的手，好汉 | [8794](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8794.mp3)、[6097](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6097.mp3) | 「欧」打两下，后半接完「好汉」 |
| [35.24–37.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=35) | 扛大总管 必离谱 | 扛大总管，逼离谱 | [8833](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8833.mp3)、[8950](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8950.mp3) | 候选，第二句开头短促 |
| [37.92–39.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=37) | 白银穷抬杠 | 白银穷抬杠 | [8939](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8939.mp3)、[8951](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8951.mp3) | 保留「杠」的鼻音 |
| [39.92–42.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=39) | 肽键传话 救一下 | 太监传话 救一下 | [8327](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8327.mp3) | 次序同原声。与《白龙马》《乱舞春秋》里「传话太监」相反 |
| [42.44–44.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=42) | 脑门纹破防 | 脑门纹破防 | [7496](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7496.mp3)、[8948](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8948.mp3) | 「脑门上纹个急」拿掉上、个，换掉急 |
| [44.04–46.72](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=44) | 脑子里想着 你怎么还嘴 | 脑子里想着，你怎么还…… |  | 最后一字不够清楚 |
| [46.72–53.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=46) | 刷了我刷不了的三狼 | 刷了我刷不了的三狼 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 「刷」两次，三狼隔着几个字才接上，「狼」拖到伴奏下一拍 |
| [53.04–55.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=53) | 钢筋获嘉尊尼 | 杠精获嘉尊尼 | [6083](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6083.mp3) | 原句语块倒序 |
| [55.04–57.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=55) | 我RQ铸币 | 我RQ猪逼 | [8437](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8437.mp3)、[9078](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9078.mp3) | 「逼」延长 |
| [57.52–59.52](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=57) | 低分够哈比比 | 低分狗 哈比比 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3)、[5835](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/5835.mp3) | 候选，收尾重复「比」 |
| [59.52–61.84](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=59) | 你们聊贵宾 | 你……了个…… |  | 60.05–60.29 和 60.91–61.60 秒响度几乎落空，研究者确认原句『你妈了个逼』，8506 可对照，静音不计为调音 |
| [61.84–64.04](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=61) | 凑金币 奥利安费 | 臭鸡…… 奥利安费 | [8623](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8623.mp3) | 62.83–62.96 秒近静音，后半仍清楚 |
| [64.04–66.44](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=64) | all all all all in | all all all all in | [8612](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8612.mp3) | 只重复前半的 all，到第四下才唱 in |
| [66.44–70.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=66) | 啊米浴说的道理 | 啊米浴说的道理 | [9047](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9047.mp3) | 《说的道理》原唱腔，开头和尾巴都有长滑音 |
| [70.92–72.84](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=70) | 钢筋获嘉尊尼 | 杠精获嘉尊尼 | [6083](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6083.mp3) | 回到 53 秒 |
| [72.84–75.40](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=72) | 我RQ铸币 | 我RQ猪逼 | [8437](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8437.mp3)、[9078](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9078.mp3) | 同上轮 |
| [75.40–77.32](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=75) | 低分够哈比比 | 低分狗 哈比比 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3)、[5835](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/5835.mp3) | 候选 |
| [77.32–79.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=77) | 解开了死局 | 解开了死局 | [9066](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9066.mp3) | 「死局」为候选，前半从其他音节拼入 |
| [79.92–81.80](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=79) | 直播间白字 | 直播间……白字 | [8945](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8945.mp3)、[8937](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8937.mp3) | 80.99–81.38 秒近静音 |
| [81.80–83.40](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=81) | 必谱必谱离 | 逼谱逼谱离 | [8950](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8950.mp3) | 把「离谱」尾部提前，重打后才接「离」 |
| [83.40–88.92](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=83) | 无绿字 | 只剩几截尾音 |  | 84.16–84.75 和 85.10–85.78 秒近静音 |
| [88.92–107.01](https://www.bilibili.com/video/BV1bh4y1o77W/?p=1&t=88) | 尾奏时间 | 开头整段尖叫重现 |  | 原片 0.50 秒起 16.60 秒与 89.389 秒起波形相关约 0.852 |

### 14　[电棍：素颜](https://www.bilibili.com/video/BV1Q9iZYUEhB/)

| 原片秒数 | 绿字 | 听辨 | 原声候选 | 观察 |
|---|---|---|---|---|
| [0.00–12.43](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=0) | 编曲时间 | 短笑接低声，几组高音再接上一口上扬的怪叫 |  | 底下的原伴奏仍可听，绿字提前说明此段功能 |
| [12.43–15.20](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=12) | 你老想着刷你那比三狼 | 你老他妈想着刷你那B三狼 | [8959](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8959.mp3) | 绿字删「他妈」，原录音语气仍在。与《白龙马》同一句，保留的字多得多 |
| [15.20–18.00](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=15) | 购东西你什么都说不明白你在这穷抬杠 | 狗东西你什么都说不明白你在这穷抬杠 | [7207](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7207.mp3) | 从 3.7 秒后切入，两个分句挤进约 2.8 秒 |
| [18.00–20.51](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=18) | 我脑门上纹个破防 | 我脑门上纹个破防 | [7496](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7496.mp3)、[8948](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8948.mp3) | 「脑门上纹个急」切到「个」，急换破防 |
| [20.51–22.01](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=20) | 哈比下老爷爷一样耶 | 哈比下 老爷爷…… | [8620](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8620.mp3)、[8728](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8728.mp3) | 后半被尖叫盖住，两个来源均为候选 |
| [22.01–23.61](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=22) | 无绿字 | 一声尖叫过渡 |  | 没有字，和前段喊声连着 |
| [23.61–26.61](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=23) | 听说你还在搞什么三创 | 听说你还在搞什么……创 |  | 三创／原创较难分 |
| [26.61–29.42](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=26) | 搞来搞去托马斯班一样 | 搞来搞去他妈……逼一…… |  | 中间字不按绿字补齐 |
| [29.42–31.82](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=29) | 哦额啊啊啊啊啊哦 | 急促高叫分成多次短起音 |  | 结尾音区继续抬高 |
| [31.82–34.92](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=31) | homo一床上 | homo 一床上 | [9044](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9044.mp3) | 《说的道理》原唱腔，开头已由连续叫声代替，末尾「上」抻长 |
| [34.92–37.92](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=34) | 低分够你装牛魔装 | 低分狗你装你妈装 | [8485](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8485.mp3)、[8503](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8503.mp3) | 「装」首尾出现两次 |
| [37.92–40.63](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=37) | E他们百分之七十减伤 | E他妈百分之七十减伤 | [6433](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6433.mp3) | 截在原录音最末句，前面的 Q 没有出现 |
| [40.63–43.43](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=40) | 道理摆在你台面上 | 道理摆在你台面上 | [8830](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8830.mp3) | 另一条「把道理摆在你的台面上」，与《说的道理》分开统计 |
| [43.43–46.33](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=43) | 你是—么你去带上 | 你是傻逼吗，你去带上 | [7028](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7028.mp3) | 「带上」上扬，绿字以横线替代中间几个音 |
| [46.33–50.80](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=46) | 我做我的肽键 又何必急眼 | 我做我的太监 又何必急眼 | [8757](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8757.mp3)、[8794](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8794.mp3) | 候选。两个词分别占前后半的句末 |
| [50.80–53.01](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=50) | 哎呀WC别 | 哎呀我操别 |  | 「别」引下句 |
| [53.01–56.51](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=53) | 灭霸别谢 | 灭霸别谢 | [9051](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9051.mp3) | 《说的道理》只取「黑狗灭霸别写」后半，末字拉得很长 |
| [56.51–59.31](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=56) | 如果再看你一眼 | 如果再……咳……你一眼 | [6064](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6064.mp3) | 候选，咳声压在「看」的位置，整句在 79 秒附近复现 |
| [59.31–62.12](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=59) | 阿玛波比是我碟 | 阿玛，波比是我爹 | [9050](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9050.mp3) | 《说的道理》原唱腔 |
| [62.12–65.72](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=62) | 上网十年对线就会俩字 | 上网十年对线就会俩字 | [7199](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7199.mp3)、[8765](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8765.mp3) | 同一条原声中间加「对线」，跳过后面的「急了」 |
| [65.72–67.82](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=65) | 舔着个碧莲 | 舔个逼脸 | [7199](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7199.mp3) | 同一长句的后段，单独切片另见 8968 |
| [67.82–70.62](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=67) | 抓牛魔这里有眼 | 抓你妈 这里有眼 |  | 「抓」和「你妈」很响 |
| [70.62–73.43](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=70) | WC封面的够炫 | 我操封面的狗炫 | [7399](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/7399.mp3) | 候选，原话是「我操，炫狗在封面」，改掉几个词的顺序 |
| [73.43–76.23](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=73) | 鸟鸣涧 谷洱源 | 你妈贱……幼儿园？ |  | 后半像换了一层较低的音，存疑 |
| [76.23–78.93](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=76) | 冲刺does急了眼 | 冲刺……急了眼 | [8538](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8538.mp3)、[8794](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8794.mp3) | 候选，中间两个音未定 |
| [78.93–81.90](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=78) | 如果再看你一眼 | 如果再……咳……你一眼 | [6064](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/6064.mp3) | 候选，重复前句，56.60 秒起 2.30 秒与 79.154 秒起波形相关约 0.758 |
| [81.90–84.91](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=81) | 无绿字 | 一段带笑的爆音 |  | 红衣人画面，笑声音色连续变化 |
| [84.91–90.31](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=84) | 禁止 | 你不要说……飞马……飞八分钱 |  | 提到「飞八分钱」，中间仍不清楚 |
| [90.31–93.31](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=90) | 耶耶耶耶耶耶耶 | 耶声连打，接一串快颤的笑 |  | 重音逐渐挤在一起 |
| [93.31–96.12](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=93) | 咦咦真的有火箭 | 咦咦……有火箭 | [2332](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/2332.mp3) | 候选，画面和口型支持张顺飞，原声的「这都有」也可能是这里的来源 |
| [96.12–98.72](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=96) | 么书生 在我心 | 么出生在我心 | [9049](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/9049.mp3) | 《说的道理》原唱腔，谐音另写「书生」 |
| [98.72–106.73](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=98) | 大家好啊我是棍电 | 大家好啊，我是棍——电—— | [8622](https://shirai-audio-lab.blondecream2.chatgpt.site/samples/8622.mp3) | 「大家好啊」尽量连读，后面把「电棍」两个字对调，各自长拖 |
| [106.73–107.13](https://www.bilibili.com/video/BV1Q9iZYUEhB/?p=1&t=106) | 无绿字 | 伴奏收尾 |  | 末一声很短 |
