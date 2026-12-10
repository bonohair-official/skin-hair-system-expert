# Bono Hair | Your Trusted Skin Hair System Expert

Bono Hair 的独立 PU 底材指南站。本站为沙龙、造型师和补发专业人员提供选型与服务指南，官网承接具体批发产品和询价。

## 本地运行

需要 Node.js 24 与 npm。

```bash
npm ci
npm run dev
npm run check
npm run build
node scripts/verify-build.mjs
npm run preview
```

默认从网站根路径预览。测试 GitHub Pages 项目路径时，对检查、构建、预览进程使用相同的 `BASE_PATH=/skin-hair-system-expert`，然后打开 `http://localhost:4321/skin-hair-system-expert/`。开发端口与预览端口以终端显示为准。

内部英文稿和临时图片位于另行交付的 `review/`。把此目录放在项目根目录，然后用 `EDITORIAL_PREVIEW=true npm run dev` 开启内部审阅，或用 `EDITORIAL_PREVIEW=true npm run build` 后运行 `EDITORIAL_PREVIEW=true npm run preview`。公开仓库忽略该目录，GitHub Actions 会拒绝启用内部审阅模式。请使用本地预览审阅待确认的文案。

## 编辑与发布内容

1. 在 `src/data/editorial.json` 中填入已批准的首页和 About。可以从审阅包复制确认后的字段。首页入口用对应指南的 slug 连接文章。只有已生成的指南会出现在首页主题区和相关文章区。About 有完整数据后才进入导航和站点地图。
2. 根据 `templates/guide.md` 把已审核文章放入 `src/content/guides/`。每篇指定唯一且稳定的 `slug`。正文由模板添加大标题，Markdown 从二级标题开始。用 `related` 添加其他指南的 slug。日期可只有首次发布日期，只有内容实质更新时才填写更新日期。
3. 用 `category` 决定目录分组。在同一组用 `order` 排序，未指定顺序的按发布日期从新到旧排列。只有 `status: published` 会生成公开文章、目录和相关推荐。公开 Git 仓库的源文件可被读取，待审批草稿保存在 `review/` 或团队工作区。
4. 文章菜单和按钮由稿件位置决定。官网 CTA 在 front matter 的 `cta.label` 和 `cta.url` 填写。首页 CTA 的对应字段是 `home.catalog.link`。链接使用已获批准的 `https://www.bonohair.com/` 目标。缺少目标时省略相应配置。
5. 可选来源参数集中在 `src/data/editorial.json` 的 `utm`，其字段为 `source`、`medium`、`campaign`。已有的查询项会保留。启用后在 Bono Hair 官网的流量获取报表中，按会话来源／媒介及广告系列筛选。首版保持关闭。
6. 首页和底厚指南链接至 Bono Hair 男士 Skin 批发类目。其他产品和询价链接按每篇指南的主题审核后加入。

### 图片替换清单

公开图片存入 `public/images/`，首页与分享图写在 `src/data/editorial.json`，文章封面写在各自的 Markdown 头部。内部审阅的图片单独存于 `review/public/images/`。替换图片时更新宽、高和移动版来源。正式内容图根据实际画面加替代文字。装饰性配图可以留空 `alt`。

| 位置 | 当前图片路径，相对于 `public/` | 建议比例 | 设置 |
| --- | --- | --- | --- |
| 首页首屏 | `images/salon-fitting-1080.webp` 与 `images/salon-fitting-720.webp` | 4:3，重要主体置于中间 | `home.hero` |
| 首页底厚、植发工艺、清洁三张卡片 | `images/bh4-thin-pu-base.jpg`、`images/hairline-check.webp`、`images/pu-base-adhesive-cleanup.webp` | 4:3，手机裁为 16:9 | `home.topics[].image` |
| 首页发际线专题 | `images/hairline-check.webp` | 4:3 | `home.feature.image` |
| 底厚、植发工艺、清洁指南封面及目录缩略图 | 同三张卡片图 | 桌面封面裁为 16:7，目录卡片 4:3 | Markdown 的 `cover` |
| 分享图 | 待确认 | 1200 × 630 px | `shareImage`。文章优先使用带替代文字的正式封面 |
| 指南正文图 | 按稿件而定 | 按原图比例 | Markdown 正文。可用 `<img>` 提供 width 与 height。正文图默认延迟加载 |

## GitHub Pages

1. 目标仓库为 `bonohair-official/skin-hair-system-expert`，默认 `main`。由仓库维护者或管理员在 **Settings → Pages → Build and deployment → Source → GitHub Actions** 启用发布。
2. `.github/workflows/deploy-pages.yml` 在 PR 和 `main` 推送时运行检查与静态构建。验收部署须在 Actions 中选择 `main` 并手动运行 **Deploy GitHub Pages**。构建和产物校验成功后才执行部署，部署环境链接显示实际地址。
3. **首次 Pages 验收**在文案和图片获准公开后运行，保留 `indexable` 的默认值 `false`。页面声明 `noindex, follow`，站点地图省略。Actions 默认从 Pages 读取域名和部署路径。
4. **正式索引**在验收通过后重新运行同一工作流，并将 `indexable` 设为 `true`。默认项目地址使用 `SITE_URL=https://bonohair-official.github.io` 和 `BASE_PATH=/skin-hair-system-expert`。可用同名仓库变量覆盖 Pages 提供的域名和部署路径。自有域名按 GitHub 的域名和 DNS 流程设置，使用 `BASE_PATH=/`。索引构建需要已批准的首页和至少一篇已发布指南。
5. 从 Actions 实际部署地址打开首页、指南、图片和不存在的路径，检查直接刷新、HTTP 404、站外 CTA、初始 HTML 和 canonical。可索引后检查 sitemap。默认地址的 Search Console URL 前缀是 `https://bonohair-official.github.io/skin-hair-system-expert/`，提交 `https://bonohair-official.github.io/skin-hair-system-expert/sitemap.xml`。如更改正式域名，使用实际部署地址。只有站点部署在根路径时，本项目的 robots.txt 才声明 sitemap。

参见 [Astro 的 GitHub Pages 指南](https://docs.astro.build/en/guides/deploy/github/) 和 [GitHub Pages 工作流文档](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
