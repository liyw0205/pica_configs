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
| Komiic | 1.0.5 | [komiic.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/komiic.js) |

## 2026-12-10 源更新

- 包子漫画修复首页、作者选择器及目录参数链接，支持同章多页并保序去重，不再遗漏章节尾图。
- kaobei.org 是独立 QingTianCMS 站点，使用新 key，不是旧 copy_manga API 的域名替换；不会迁移旧收藏、历史或下载。[候选脚本 kaobei.js](https://raw.githubusercontent.com/liyw0205/pica_configs/master/kaobei.js) 已完成适配，但最新复测图片 CDN 出现403验证页，暂不加入推荐。
- 再漫画、漫客栈、咚漫、新人漫画支持搜索、探索、目录及公开可读章节。付费、视频或访问受限章节不会绕过限制。
- 新人漫画仅处理已验证的80字节 JPEG 封装头，未知格式明确报错。
- 爱看漫当前访问被地区策略拒绝，旧 copy_manga 入口失效，均撤出推荐列表；保留旧脚本与已安装源数据。
- 漫画狗、SF漫画、看漫画尚未通过完整阅读实测，不加入推荐。

更新已安装的包子源即可获取修复；新源从推荐列表单独添加。撤出推荐不会自动删除本地源、收藏、历史和下载。

## 验证

`node test/manifest.mjs` 检查推荐列表、源身份、版本、更新地址及全部脚本语法。应用仓库的 `test/remote_source_fixture_test.dart` 使用真实 QuickJS 宿主验证同步夹具及异常路径；在线可用性须另行验证，不能用静态测试替代。
