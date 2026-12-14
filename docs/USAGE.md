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

详细操作见 [内容维护](content.md)。修改 JSON 后重新生成资产并构建，不能只改线上生成结果。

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

在 http://localhost:8000/ 检查英文与中文首页、简历、项目、博客、联系页；点击项目案例、语言切换及外部链接；下载 PDF，用 Preview 打开确认一页、无重叠、日期正确。用浏览器响应式模式检查窄屏。静态导出使用 out/，不要用 npm start 验证。

## 4. 发布

正常内容改动建议建分支、commit、push、PR，检查 diff 与 Build 通过后合并 main。main 自动触发部署。参见 [CI/CD](cicd.md)。不需要复制文件到服务器。若 GitHub Pages 失败，先看 Actions 日志；不要改 DNS 试图修复编译错误。

## 5. 每月维护

检查网站访问、PDF、链接、GitHub Actions 和安全告警；确认联系信息和履历；review Dependabot PR，避免同时升级多个耦合框架。每次重大更新记录在 changelog。外部账号的 MFA、续费和 DNS 配置需由有权限的维护者检查。

## 6. 文档边界

仓库内命令和结构以 2026-12-14 已读源码为基准。生产环境外部配置、浏览器视觉表现和每次部署的最新状态须重新验证；参见 [运维手册](operations.md)。
