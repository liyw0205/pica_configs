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
| 开心看漫画 | 1.0.0 | [kxmanhua.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/kxmanhua.js) |
| 大人漫画 | 1.0.0 | [drmh.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/drmh.js) |
| 肉肉漫画 | 1.0.0 | [rourou.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/rourou.js) |
| W漫画 | 1.0.0 | [wmanhua.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/wmanhua.js) |
| 阿吧漫画 | 1.0.0 | [abamh.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/abamh.js) |
| Komiic | 1.0.5 | [komiic.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/komiic.js) |

## 2026-12-11 迁移源批量更新

- 新增W漫画、阿吧漫画1.0.0，推荐列表增至15项；支持首页、搜索、完整目录与公开阅读，不改变已安装源的收藏、历史或下载。
- W漫画用官方POST目录接口补全HTML仅显示的最新12章，以章节ID保留同名章节。阅读只提取已验证的图片路径与页数字面量，并同目录核对，不执行网站脚本，不采集加载占位图或追随下一章。
- 阿吧漫画使用已实测的当前域名及网页R2封面地址；固定校验封面桥接与正文桥接的内层域名。正文沿同章分页读取，核对canonical、作品、章节、前后页，任一中间页失败都不返回半章。
- 阿吧当前搜索无分页，`page=2`仍返回第一页，因此只展示站点实际返回的单页结果，不制造重复页或推算未提供的总结果数。其静态目录与正文没有独立总数字段，不能检测服务器自己遗漏的节点。
- 永远漫画的正常图片API已验证，31张图片分七批返回，但正文CDN持续返回WAF 403；仅接口成功不足以推荐，继续暂缓，不绕过限制。漫小肆图片超时及其他入口超时/重置/拒绝仍待复验，不认定永久停站。

## 2026-12-11 批量源更新

- 新增开心看、大人漫画、肉肉漫画，推荐列表增至13项；三源独立保存作品和章节ID，支持首页、分页搜索、完整静态目录及公开阅读。
- 修正旧书源的路径及选择器：开心看目录倒序转正序，大人漫画使用真实的20字母章节ID并保留完整标题，肉肉漫画保留原始图片顺序及站点重复的画面引用。
- 阅读核对作品、章节和页面标题，限定站点链接与已验证的图片CDN，不执行站点脚本，不追随下一章。三站静态图片列表没有独立的总图数字段，完整响应及全部容器节点已验证，但不能凭空检测站点自己漏发的尾图。
- 漫小肆候选 `manxiaosi.js` 已实现并有宿主测试，但封面与首图持续超时，暂不加入推荐列表。后续以完整图片复验为前提，不把首页200当作通过。
- 永远正常图片API的后续结果见上节；快快连接拒绝，其他候选的超时、重置或占位图暂缓，不认定为永久停站，不改代理或猜测新域名。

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

`node test/manifest.mjs` 检查推荐列表、源身份、版本、更新地址及全部脚本语法，`node test/kuaikan.mjs` 验证快看受限解析器、权限和CDN校验。应用仓库的 `test/remote_source_fixture_test.dart`、`test/new_manga_sources_test.dart`、`test/kuaikan_source_test.dart`、`test/batch_dom_sources_test.dart` 与 `test/batch_migrated_sources_test.dart` 使用真实 QuickJS 宿主验证同步夹具、异常路径、封面与正文缓存和离线解码；在线可用性须另行验证，不能用静态测试替代。
