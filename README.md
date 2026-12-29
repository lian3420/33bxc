# 33小纯努力中

🐬 让相同的合照碰在一起，解锁下一张。🕊️

![33小纯努力中](./res/share.jpg)

## 玩法

点击或轻触想落球的位置。按住并左右拖动可以调整位置，松手后落球。相同的两张合照会合成下一张，共有 11 级。

开局优先预加载《夏天的风》。场景就绪且任意一首歌可以播放时即可进入游戏。浏览器限制预加载或网络不畅时，音乐最多等待 4 秒。

第一次落球时会尝试播放背景音乐。右上角的音符可以播放或暂停，旁边的按钮切换到下一首。当前歌曲单曲循环。暂停背景音乐后，落地、合成和游戏结束音效仍然保留。

[查看 11 级合照图鉴](./assets/3chun-preview.png)

## 本地运行

在 VS Code 中用 Live Server 打开 `index.html`，或在已安装 Node.js 的环境中从项目根目录运行以下命令。

```sh
npx serve . -l 5000
```

打开 [本地游戏](http://localhost:5000/)。请使用 HTTP 服务，直接双击 HTML 文件可能导致 Cocos 场景无法加载。

## 更新内容

| 内容 | 文件 | 调整方法 |
| --- | --- | --- |
| 照片 | `res/raw-assets/` | 替换对应 PNG，保留文件名、宽高、透明边距和圆形轮廓。 |
| 歌单 | `bgm/`、`src/music.js` | 放入音频，将文件名按播放顺序写入 `tracks`。首项为开局曲目。 |
| 打击音量 | `src/extraSettings.js` | `impactVolume` 控制落地、连击和合成音效，当前为原音量的 20%，不影响背景音乐。 |
| 结算 | `gameover-motocar.mp3`、`src/project.js` | 游戏结束文字出现时播放根目录的音效。查看分数后，“那我吃你打不打？”下方会显示「点击小豚再来一次」。 |
| 回弹 | `src/extraSettings.js` | `fruitBounce` 同时控制碰撞弹性和入场、合成时的缩放回弹。当前为 0.8，原值为 1。 |
| 玩法 | `src/extraSettings.js` | `extraScore` 调整加分，`wuDi` 控制触顶判定，`firstFruit` 和 `setFruits` 控制出场顺序。 |
| 名称及分享图 | `index.html`、`res/icon.png`、`res/share.jpg` | 网页标题、主标题和分享信息保持一致。 |

## 静态托管

以包含 `index.html` 的目录为网站根目录，无需构建。保留 `src/`、`res/`、`bgm/` 以及根目录的脚本、样式和资源。公开站点的访客可以访问其照片和音频文件。发布前请确认素材的分享范围。

## 来源

本项目基于 [程序员鱼皮整理的 Cocos2d-JS 游戏项目](https://github.com/liyupi/daxigua) 改编，仅供技术学习和个人娱乐。请勿大规模传播或商用。

[原作者图文教程](https://mp.weixin.qq.com/s/H9VR1MWn-9bKSC_1l_MkJw) · [视频教程](https://www.bilibili.com/video/BV1Vy4y1n7KW/)
