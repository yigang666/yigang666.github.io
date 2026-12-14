export const cases = {
  'cloud-infrastructure-labs': {
    en: {title:'Cloud Infrastructure Labs', sections:[
      ['Goal','Practise reproducible infrastructure operations and document real evidence rather than claim experience from configuration alone.'],
      ['Approach','The repository defines a lab workflow: create an issue, perform the lab, capture sanitized evidence, document findings, validate, clean up and submit a pull request. The initial roadmap starts with Kubernetes cluster setup.'],
      ['Current status','The repository README reports that the project has been initialized and experiments have not yet been performed. No completed troubleshooting exercise or production deployment is claimed.'],
      ['Next validation','Complete the initial lab and record actual command output, troubleshooting findings and cleanup before marking it complete.']
    ]}, zh: {title:'云基础设施实验室',sections:[
      ['目标','练习可复现的基础设施运维，并记录真实证据，不仅仅展示配置。'],
      ['方法','通过 Issue、执行实验、脱敏证据、排障记录、验证、清理和 Pull Request 管理实验；路线图从 Kubernetes 集群搭建开始。'],
      ['当前状态','仓库 README 显示项目已初始化，尚未完成实验。不宣称已完成故障演练或生产部署。'],
      ['下一步验证','完成首个实验并记录实际命令输出、排障发现及清理过程，再标记完成。']
    ]},url:'https://github.com/yigang666/cloud-infrastructure-labs'
  },
  'shift-roster-planner':{
    en:{title:'Shift Roster Planner',sections:[
      ['Problem','Shift managers need to detect staffing shortages and evaluate proposed arrangements against work-hour and coverage rules.'],
      ['Design','A local Streamlit application imports roster data, checks coverage, advises arrangements and records agreement separately from feasibility. Shared storage uses snapshots and a CURRENT manifest.'],
      ['Operational safeguards','The documented workflow handles stale plans, checks relevant neighboring dates and keeps real employee data outside the repository.'],
      ['Validation and status','The README provides a fictional sample and pytest commands. Manager acceptance and policy confirmation are required before production use; no production rollout or measured improvement is claimed.']
    ]},zh:{title:'排班规划工具',sections:[
      ['问题','值班经理需要识别人员缺口，并依据覆盖和工时规则评估调整方案。'],
      ['设计','本地 Streamlit 应用支持排班导入、覆盖检查、方案建议和同意记录，将可行性与人员同意分开；共享数据使用快照和 CURRENT 清单。'],
      ['运维保障','文档说明如何处理过时方案，检查相邻日期，并要求真实员工资料不进入仓库。'],
      ['验证与状态','README 提供虚构示例与 pytest 命令。正式使用仍需要经理验收及政策确认，不宣称已经生产上线或取得量化改善。']
    ]},url:'https://github.com/yigang666/Shift-Roster-Planner'
  },
  'thought-engine':{
    en:{title:'Thought Engine',sections:[
      ['Problem','Provide a simple publishing flow for articles, with public reading and authenticated writing.'],
      ['Design','FastAPI and SQLite support article storage; Google sign-in protects upload and editing. The documented design uses stable slugs and redirects when article titles change.'],
      ['Security and operations','Session secrets and local OAuth configuration stay outside version control. Anonymous readers can view published content but cannot upload.'],
      ['Validation and status','The README documents pytest coverage for anonymous reading, rejected anonymous upload, and signed-in publishing with a stubbed token exchange. This portfolio entry is a source project, not a verified live deployment.']
    ]},zh:{title:'Thought Engine',sections:[
      ['问题','提供简单的文章发布流程，支持公开阅读及身份验证后的写作。'],
      ['设计','FastAPI 与 SQLite 提供文章存储，Google 登录保护上传及编辑；文档描述稳定 URL 与标题修改后的重定向。'],
      ['安全与运维','会话密钥与本地 OAuth 配置不进入版本控制，匿名访客可以阅读已发布文章但不能上传。'],
      ['验证与状态','README 记录 pytest 覆盖匿名阅读、拒绝匿名上传、模拟令牌交换后的登录发布。此作品为源码项目，未验证线上部署。']
    ]},url:'https://github.com/yigang666/thought-engine'
  }
} as const;
