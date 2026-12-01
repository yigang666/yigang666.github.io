# Yigang Li — Site Content

---

## about

name: Yigang Li
role: Software Engineer
role_zh: 软件工程师
location: Singapore
location_zh: 新加坡
tagline: Software Engineer, targeting Cloud & Infrastructure / DevOps · Singapore
tagline_zh: 软件工程师，目标方向为云与基础设施 / DevOps · 新加坡
company: CrimsonLogic Pte Ltd
bio: Software engineer in Singapore. Day-to-day work covers incident response under existing SOPs and SLAs, deployments across SIT, UAT, and production, and application performance monitoring with Dynatrace.
bio_zh: 新加坡的软件工程师。日常工作包括按既定 SOP 与 SLA 处理事故响应，协调 SIT、UAT 与生产环境的部署，以及使用 Dynatrace 进行应用性能监控。

### focus
- Infrastructure Reliability
- CI/CD Automation
- Application Performance Monitoring
- Incident Response

### focus_zh
- 基础设施稳定性
- CI/CD 自动化
- 应用性能监控
- 事故响应

### technologies
- Linux
- Bash
- Python
- Docker
- Nginx
- GitHub Actions
- Jenkins
- Dynatrace
- Java
- SQL
- Terraform (learning · DNS module only)
- Next.js

### technologies_zh
- Linux
- Bash
- Python
- Docker
- Nginx
- GitHub Actions
- Jenkins
- Dynatrace
- Java
- SQL
- Terraform（学习中 · 仅 DNS 模块）
- Next.js

---

## contact

email: lyg19960729@gmail.com
phone: +65 8839 5081
linkedin: https://www.linkedin.com/in/yigang-li
github: https://github.com/yigang666

---

## resume

### experience

#### CrimsonLogic Pte Ltd
role: Software Engineer
role_zh: 软件工程师
period: May 2021 – Present
- Managed incident response following established SOPs and SLAs to ensure service continuity
zh- 遵循既定 SOP 和 SLA 处理事故响应，确保服务连续性
- Utilized Dynatrace for application performance monitoring and proactive issue detection
zh- 使用 Dynatrace 进行应用性能监控与主动问题发现
- Performed bug fixing and coordinated deployments across SIT, UAT, and production environments
zh- 修复缺陷并协调 SIT、UAT 与生产环境的部署工作
- Conducted sanity testing post-deployment to validate system functionality
zh- 执行部署后健全性测试以验证系统功能

#### Robert Bosch (SEA) Pte Ltd
role: Software Engineer (Internship)
role_zh: 软件工程师（实习）
period: Dec 2019 – Apr 2020
- Built and maintained Debian packages using Bash and Python scripting
zh- 使用 Bash 和 Python 脚本构建并维护 Debian 软件包
- Managed project tracking via Jira on the Track & Release workflow
zh- 通过 Jira 管理 Track & Release 工作流中的项目跟踪
- Configured and maintained Jenkins server builds for automated CI pipelines
zh- 配置并维护 Jenkins 服务器以支持自动化 CI 流水线

### education

#### Singapore Management University
degree: B.Sc. Information Systems
degree_zh: 信息系统理学学士
period: July 2016 – May 2020

### skills

#### technical
- Linux
- Bash
- Python
- Docker
- Nginx
- GitHub Actions
- Jenkins
- Dynatrace
- Java
- SQL
- Terraform (learning · DNS module only)
- Next.js

#### technical_zh
- Linux
- Bash
- Python
- Docker
- Nginx
- GitHub Actions
- Jenkins
- Dynatrace
- Java
- SQL
- Terraform（学习中 · 仅 DNS 模块）
- Next.js

#### certifications
- RHCSA | https://rhtapps.redhat.com/verify?certId=250-058-419

#### languages
- Mandarin (Native)
- English (Professional working proficiency)

#### languages_zh
- 普通话（母语）
- 英语（专业工作水平）

---

## projects

### yigang666.github.io
status: LIVE
url: https://github.com/yigang666/yigang666.github.io
description: Personal portfolio. GitHub Actions is split into Build and Deploy, the Docker image is multi-stage (Node build, Nginx serve), and security-scan.yml runs CodeQL, npm audit, and Trivy. Includes a Terraform module for optional Cloudflare DNS / custom domain (not yet applied).
description_zh: 个人作品集。GitHub Actions 拆分为 Build 与 Deploy，Docker 镜像为多阶段构建（Node 构建、Nginx 托管），security-scan.yml 运行 CodeQL、npm audit 与 Trivy。包含用于可选 Cloudflare DNS / 自定义域名的 Terraform 模块（尚未 apply）。
tech: Next.js, TypeScript, GitHub Actions, Docker, Nginx, Terraform

### thought-engine
status: SOURCE
url: https://github.com/yigang666/thought-engine
description: FastAPI app that stores articles in SQLite. Google sign-in is required to upload. Tests run with pytest. This repository is not a live deployment.
description_zh: 使用 FastAPI 与 SQLite 存储文章。上传需要 Google 登录。测试使用 pytest。该仓库不是已上线的部署。
tech: Python, FastAPI, SQLite, pytest

### Shift-Roster-Planner
status: SOURCE
url: https://github.com/yigang666/Shift-Roster-Planner
description: Python and Streamlit tool for ITOC shift roster arrangement, with pytest tests.
description_zh: 用于 ITOC 排班安排的 Python / Streamlit 工具，包含 pytest 测试。
tech: Python, Streamlit, pytest

---

## blog

### Building a CI/CD Pipeline for Static Sites on GitHub Actions
title_zh: 使用 GitHub Actions 为静态网站搭建 CI/CD 流水线
slug: cicd-github-actions
date: 2026-11-24
tags: CI/CD, GitHub Actions, Next.js, DevOps
summary: Step-by-step walkthrough of creating a build, test, and deploy pipeline for a Next.js static export site using GitHub Actions and GitHub Pages.
summary_zh: 使用 GitHub Actions 和 GitHub Pages 为 Next.js 静态导出网站创建构建、测试和部署流水线的完整步骤。

### RHCSA Study Notes: Key Concepts for Red Hat Certification
title_zh: RHCSA 学习笔记：红帽认证核心知识点
slug: rhcsa-study-notes
date: 2026-11-24
tags: Linux, RHCSA, Red Hat, Certification
summary: Notes from preparing for the RHCSA exam — systemd, SELinux, storage management, and user/group administration on RHEL.
summary_zh: RHCSA 考试备考笔记，涵盖 systemd、SELinux、存储管理以及 RHEL 上的用户与组管理。

### Setting Up Dynatrace APM for Java Microservices
title_zh: 为 Java 微服务配置 Dynatrace APM
slug: dynatrace-apm-java
date: 2026-11-24
tags: Dynatrace, Java, Monitoring, APM
summary: A practical guide to instrumenting Java applications with Dynatrace OneAgent — covering auto-discovery, custom dashboards, and SLA alerting.
summary_zh: 使用 Dynatrace OneAgent 对 Java 应用进行埋点的实践指南，涵盖自动发现、自定义仪表盘和 SLA 告警配置。
