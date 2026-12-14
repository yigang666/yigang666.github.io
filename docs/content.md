# 内容、项目、博客和简历维护

## 履历与资料

profile.json 的 experience / education 数组保存共享事实：id、company/institution、start、end（YYYY-MM）。en.json 和 zh.json 对应 experience 或 education 映射必须使用相同 ID。角色名称与职责写在对应语言的 role / bullets。不要为不同语言重复维护日期。缺失的核心翻译会导致构建失败。当前三段经历日期分别为 2025-06 至 2026-12、2021-05 至 2025-05、2019-12 至 2020-05；以后以本人确认的新事实为准。

新增一段经验示例（仅为结构演示，不是真实履历）：

```json
{"id":"new-role","company":"Example","start":"2027-01","end":null,"stage":null}
```

再为两个语言文件的 experience 添加 new-role，填入真实 role 和 bullets。注意：PDF 对单边日期目前有 earlier/later role 后缀；若以后新增在职岗位，须同时调整 period() 的格式与测试，不把未来日期当成已发生。

## 项目

profile.json 的 projects 数组包含 id、name、status（LIVE、SOURCE、INTERNAL）、url、tech；在两种语言 projects 映射增加同 ID 的 description。只有确认上线的项目才标 LIVE。要新增详情页，需同步更新 lib/projectCases.ts（或专门静态页面）、项目列表的链接规则、sitemap 路径和 CI 路由检查。当前四个案例包含真实 DNS 迁移、实验室初始化、排班工具和 Thought Engine。写清问题、设计、约束、验证、结果；不编造数据和生产上线经历。

## 博客

1. 在 profile.json 的 blog 数组添加唯一 slug、YYYY-MM-DD date、tags。
2. 在 en.json 和 zh.json 的 blog 映射添加同 slug 的 title、summary；允许只有一个语言，但另一语言会回退。
3. 在 content/blog/ 添加 slug.en.md、slug.zh.md，或兼容旧的 slug.md（中文默认）。
4. 构建并访问 /blog/slug/ 和 /zh/blog/slug/。无正文条目只显示摘要；正文文件存在才导出详情页。
5. 不发布公司日志、内部 IP、员工信息、令牌、真实配置密钥或可识别截图。Markdown 支持 HTML，源文件必须可信。保持 slug 稳定。

## PDF

自动生成源：profile.json + en.json；脚本：scripts/generate_portfolio_assets.py；排版：scripts/resume_layout.py。当前为一页 A4、Times 字体、黑白、教育在前、经历居中、技能认证在底。执行：

```sh
source .venv/bin/activate
python scripts/generate_portfolio_assets.py
open site/nextjs-terminal-site/public/resume.pdf
```

Linux 可用 xdg-open 替代 open。修改后人工检查：姓名和邮箱、三段日期、完整 bullet、日期不与职位重叠、底部无裁切、可选中文本。PDF overflow 会令生成失败；不要靠极小字号硬塞内容。调整简历措辞须经过本人确认，网站和 PDF 同源。部署后访问 https://liyigang.org/resume.pdf 并重新下载，避免旧缓存。

## SEO 和资源

components/Seo.tsx 定义 canonical / alternate / OG 元数据；生成器负责 social.png 与 sitemap.xml。robots.txt 在 public/。新路由必须检查 canonical、语言映射和 sitemap。分享图的职业标题当前写在 Python 脚本里，不会自动随 en.json 全部变更；更换定位时同步修改。更换头像使用 public/selfie.jpg，避免上传不必要的原始个人照片。
