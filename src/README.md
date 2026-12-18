# 从源码重建研究站

浏览时直接使用仓库里的 `site/` 即可。修改网页、听辨标注或技法对照时，在仓库根目录用 Python 3.9 或更新版本执行以下命令。脚本只用 Python 标准库，全程离线。

```sh
python src/build.py
python src/build.py --check
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

打开 [本地首页](http://127.0.0.1:8000/) 或 [《相遇坨使》18.59 至 22.26 秒](http://127.0.0.1:8000/play/?i=17&a=18.59&b=22.26&ref=6112&x=0&y=2.5383&tab=freq)。网页从站点根目录请求媒体与数据，需要把 `site/` 作为 HTTP 服务的根目录。

## 修改位置

| 文件 | 修改内容 |
| --- | --- |
| `shell.html`、`css/` | 页面结构、播放器布局、配色和移动端样式 |
| `js/state.js`、`js/listen.js`、`js/tabs.js`、`js/cloud-cases.js` | 标签页、搜索、逐句对照和技法卡片 |
| `js/cloud-play.js`、`js/cloud-reels.js` | A/B 试听、视频定位、切换和片段停点 |
| `js/cloud-cache.js`、`js/cloud-prefetch.js`、`js/share-*.js` | 浏览器缓存、预取顺序、分享入口和后台索引 |
| `data/research.json` | 公开的投稿信息、听辨记录、技法对照、原声编号及统计结果 |
| `data/media.json` | 已处理的媒体分段时间、字节长度、初始化头及浏览器缓存版本 |

例如，要修改某一组技法说明，可以在 `research.json` 的 `l` 数组里按标题搜索。每组按分类、标题、听辨说明、选段列表、VEGAS 试剪建议排列。选段编号为正时对应投稿，为负时取绝对值对应素材库原声。起止时间的单位为秒。

## 构建范围

脚本复用仓库已有的媒体文件，输出 `site/index.html`、`site/play/index.html`、`site/style.css`、`site/lab.js` 和按内容命名的 `site/library-*.json`。首页内嵌开场片段，分享页会优先请求链接中指定的片段。两种入口都内嵌播放器脚本。

`--check` 只读校验分段尺寸与这五项生成物的字节内容。更新听辨数据后，索引文件名可能改变。脚本会保留旧索引，便于兼容已经打开的页面。

媒体转码、听辨标注、频率统计和资料下载包均已独立整理。改动标注时，涉及的汇总数据和下载表格需同步更新。若替换媒体，还需同步更新 `media.json` 的对应时间表、字节长度和 `cacheId`。
