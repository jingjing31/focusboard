@AGENTS.md

# FocusBoard — 个人任务与专注管理看板

## 项目目标

- 个人任务与专注管理网页应用
- 用户可以创建任务、完成任务、删除任务、设置优先级
- 用户可以使用 25 分钟专注计时器（番茄钟）
- 用户可以查看今日完成任务数和今日专注分钟数

## MVP 技术约束

- 使用 Next.js App Router
- 使用 TypeScript
- 使用 Tailwind CSS
- 第一版数据只保存在 localStorage
- 不使用数据库
- 不加入用户登录
- 不调用外部 API
- 不安装额外依赖，除非明确批准

## 开发规则

- 始终使用中文沟通
- 大范围修改前先说明计划
- 每次只开发一个明确阶段
- 保持组件结构清晰、适合初学者理解
- 每完成一个功能阶段后运行 `npm run lint` 和 `npm run build`
- 不执行 `git push`
- 不修改 `.env` 文件
- 不执行破坏性的 Git 命令（如 `git reset --hard`、`git push --force` 等）
