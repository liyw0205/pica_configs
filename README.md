# pica_configs
Pica Comic 的配置文件仓库

## 注意
目前自定义漫画源处于测试阶段, api可能存在变动

## 列表

推荐列表：https://raw.githubusercontent.com/liyw0205/pica_configs/master/index.json

| 漫画源 | 版本 | 脚本 |
| --- | --- | --- |
| 包子漫画 | 1.0.2 | [baozi.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/baozi.js) |
| 再漫画 | 1.0.0 | [zaimanhua.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/zaimanhua.js) |
| 漫客栈 | 1.0.0 | [mkzhan.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/mkzhan.js) |
| 咚漫 | 1.0.0 | [dongman.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/dongman.js) |
| 新人漫画 | 1.0.0 | [xinmanhua.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/xinmanhua.js) |
| 图库漫画 | 1.0.0 | [tuku.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/tuku.js) |
| 笔趣漫画 | 1.0.0 | [biqumh.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/biqumh.js) |
| 漫画搬运 | 1.0.0 | [antbyw.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/antbyw.js) |
| 快看漫画 | 1.0.0 | [kuaikan.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/kuaikan.js) |
| Komiic | 1.0.5 | [komiic.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/komiic.js) |

## 2026-12-10 源更新

- 包子漫画修复首页、作者选择器及目录参数链接，支持同章多页并保序去重，不再遗漏章节尾图。
- 按用户要求移除拷贝漫画：删除旧 `copy_manga.js` 和独立候选 `kaobei.js`，均不提供安装或更新。旧 API 入口失效，候选图片 CDN 受限，不再继续适配或推荐。
- 再漫画、漫客栈、咚漫、新人漫画支持搜索、探索、目录及公开可读章节。付费、视频或访问受限章节不会绕过限制。
- 新人漫画仅处理已验证的80字节 JPEG 封装头，未知格式明确报错。
- 新增图库漫画、笔趣漫画、漫画搬运，支持探索、分页搜索、完整目录、公开阅读和封面请求。
- 图库直接解析完整原始目录，优先读取带签名的懒加载图片并核对页数；不追随“下一话”。站点搜索为宽泛匹配，不根据页面固定的10000结果提示推算总页数。
- 笔趣使用带搜索 Referer 的官方分页接口，按作品地址合并重复条目；目录保留真实章节ID，核对阅读页章节身份、连续图片索引和总图数。
- 漫画搬运保留目录分组并按组从旧到新排列，仅读取图片JSON；同章分页校验作品、章节、当前页及总图数，中途失败不会返回半章。
- 新增快看漫画，支持首页、完整单页搜索、完整目录和公开可读章节。只解析网页 Nuxt 字面量与受限引用，不执行站点脚本或使用失效的旧 `comicList` 模型。
- 快看读取原始 `comic_images` 完整数组并保留图片签名，不只取初始渲染的两张。每次阅读重新核对目录与阅读响应的作品、章节、免费和锁定标记；付费、VIP或访问受限章节明确标注并报错，不登录或绕过权限。
- 爱看漫当前访问被地区策略拒绝，已撤出推荐列表；仅保留爱看漫旧脚本，不删除已安装源数据。
- 漫画狗、SF漫画、看漫画尚未通过完整阅读实测，不加入推荐。

更新已安装的包子源即可获取修复；新源从推荐列表单独添加。撤出推荐不会自动删除本地源、收藏、历史和下载。

## 验证

`node test/manifest.mjs` 检查推荐列表、源身份、版本、更新地址及全部脚本语法，`node test/kuaikan.mjs` 验证快看受限解析器、权限和CDN校验。应用仓库的 `test/remote_source_fixture_test.dart`、`test/new_manga_sources_test.dart` 与 `test/kuaikan_source_test.dart` 使用真实 QuickJS 宿主验证同步夹具、异常路径、封面与正文缓存和离线解码；在线可用性须另行验证，不能用静态测试替代。
