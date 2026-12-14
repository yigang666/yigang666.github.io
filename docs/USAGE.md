# 日常使用与维护手册

维护对象：liyigang.org。目标：保持英文求职网站简洁、可信、可复现；中文为独立路由。日常维护不需要登录服务器。

## 1. 首次下载和本地运行（macOS / Linux）

```sh
git clone https://github.com/yigang666/yigang666.github.io.git
cd yigang666.github.io
node -v
python3.12 --version
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r scripts/requirements-assets.txt
python scripts/generate_portfolio_assets.py
cd site/nextjs-terminal-site
npm ci
npm run dev
```

浏览器访问 http://localhost:3000/ 和 http://localhost:3000/zh/。Ctrl+C 停止开发服务。第二次运行先进入仓库根目录并激活虚拟环境，再进入站点目录启动。CI 当前使用 Node 20 与 Python 3.12；升级运行时需单独验证。

## 2. 常见修改对应文件

| 我要修改 | 文件 |
| --- | --- |
| 工作日期、公司、学校、联系邮箱、项目链接 | content/profile.json |
| 英文职位和职责、英文介绍 | content/en.json |
| 中文职位和职责、中文介绍 | content/zh.json |
| 技术博客 | content/blog/ 及三个 JSON 的对应条目 |
| PDF 排版 | scripts/resume_layout.py |
| 分享图与 sitemap | scripts/generate_portfolio_assets.py |
| 首页布局 | site/nextjs-terminal-site/pages/index.tsx |
| 导航、SEO、通用样式 | components/、lib/i18n.tsx、styles/globals.css（均在站点目录） |
| 部署与安全检查 | .github/workflows/ |

详细操作见下方内容维护章节。修改 JSON 后重新生成资产并构建，不能只改线上生成结果。

## 3. 发布前检查

从仓库根目录执行：

```sh
source .venv/bin/activate
python scripts/generate_portfolio_assets.py
cd site/nextjs-terminal-site
npm ci
npm run build
python -m http.server 8000 --directory out
```

在 http://localhost:8000/ 检查英文与中文首页、简历、项目、博客、页脚联系方式；点击项目案例、语言切换及外部链接；下载 PDF，用 Preview 打开确认一页、无重叠、日期正确。用浏览器响应式模式检查窄屏。静态导出使用 out/，不要用 npm start 验证。

## 4. 发布

正常内容改动建议建分支、commit、push、PR，检查 diff 与 Build 通过后合并 main。main 自动触发部署。参见 [运维与发布手册](operations.md)。不需要复制文件到服务器。若 GitHub Pages 失败，先看 Actions 日志；不要改 DNS 试图修复编译错误。

## 5. 每月维护

检查网站访问、PDF、链接、GitHub Actions 和安全告警；确认联系信息和履历；review Dependabot PR，避免同时升级多个耦合框架。每次重大更新记录在 [changelog](changelog.md)。外部账号的 MFA、续费和 DNS 配置需由有权限的维护者检查。

## 6. 文档边界

仓库内命令和结构以 2026-12-14 已读源码为基准。生产环境外部配置、浏览器视觉表现和每次部署的最新状态须重新验证；参见 [运维手册](operations.md)。

## 7. 内容、项目、博客和简历的具体维护

### 履历与资料

profile.json 的 experience / education 数组保存共享事实：id、company/institution、start、end（YYYY-MM）。en.json 和 zh.json 对应 experience 或 education 映射必须使用相同 ID。角色名称与职责写在对应语言的 role / bullets。不要为不同语言重复维护日期。缺失的核心翻译会导致构建失败。当前三段经历日期分别为 2025-06 至 2026-12、2021-05 至 2025-05、2019-12 至 2020-05；以后以本人确认的新事实为准。

新增一段经验示例（仅为结构演示，不是真实履历）：

```json
{"id":"new-role","company":"Example","start":"2027-01","end":null,"stage":null}
```

再为两个语言文件的 experience 添加 new-role，填入真实 role 和 bullets。注意：PDF 对单边日期目前有 earlier/later role 后缀；若以后新增在职岗位，须同时调整 period() 的格式与测试，不把未来日期当成已发生。

### 项目

profile.json 的 projects 数组包含 id、name、status（LIVE、SOURCE、INTERNAL）、url、tech；在两种语言 projects 映射增加同 ID 的 description。只有确认上线的项目才标 LIVE。要新增详情页，需同步更新 lib/projectCases.ts（或专门静态页面）、项目列表的链接规则、sitemap 路径和 CI 路由检查。当前四个案例包含真实 DNS 迁移、实验室初始化、排班工具和 Thought Engine。写清问题、设计、约束、验证、结果；不编造数据和生产上线经历。

### 博客

1. 在 profile.json 的 blog 数组添加唯一 slug、YYYY-MM-DD date、tags。
2. 在 en.json 和 zh.json 的 blog 映射添加同 slug 的 title、summary；允许只有一个语言，但另一语言会回退。
3. 在 content/blog/ 添加 slug.en.md、slug.zh.md，或兼容旧的 slug.md（中文默认）。
4. 构建并访问 /blog/slug/ 和 /zh/blog/slug/。无正文条目只显示摘要；缺少对应语言正文时列表及文章页会标明实际正文语言，不强制翻译；正文文件存在才导出详情页。
5. 不发布公司日志、内部 IP、员工信息、令牌、真实配置密钥或可识别截图。Markdown 支持 HTML，源文件必须可信。保持 slug 稳定。

### PDF

自动生成源：profile.json + en.json；脚本：scripts/generate_portfolio_assets.py；排版：scripts/resume_layout.py。当前为一页 A4、Times 字体、黑白、教育在前、经历居中、技能认证在底。执行：

```sh
source .venv/bin/activate
python scripts/generate_portfolio_assets.py
open site/nextjs-terminal-site/public/resume.pdf
```

Linux 可用 xdg-open 替代 open。修改后人工检查：姓名和邮箱、三段日期、完整 bullet、日期不与职位重叠、底部无裁切、可选中文本。PDF overflow 会令生成失败；不要靠极小字号硬塞内容。调整简历措辞须经过本人确认，网站和 PDF 同源。部署后访问 https://liyigang.org/resume.pdf 并重新下载，避免旧缓存。

### SEO 和资源

components/Seo.tsx 定义 canonical / alternate / OG 元数据；生成器负责 social.png 与 sitemap.xml。robots.txt 在 public/。新路由必须检查 canonical、语言映射和 sitemap。旧 /contact/ 与 /zh/contact/ 仅用于兼容，跳转至相应首页的 #contact，并从 sitemap 排除。分享图的职业标题当前写在 Python 脚本里，不会自动随 en.json 全部变更；更换定位时同步修改。更换头像使用 public/selfie.jpg，避免上传不必要的原始个人照片。
