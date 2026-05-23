# FocusBoard — 个人任务与专注管理看板

简洁高效的个人任务与专注管理网页应用。

## 已实现功能

- **任务管理**：创建、完成、取消完成、删除任务，支持低/中/高三个优先级
- **任务筛选**：按全部、进行中、已完成筛选任务列表
- **专注计时器**：25 分钟番茄钟，支持开始、暂停、继续、重置
- **计时持久化**：刷新页面后计时器自动恢复正确剩余时间
- **今日统计**：首页实时展示今日完成任务数和今日专注分钟数
- **7 天趋势**：统计页展示最近 7 天任务完成数和专注分钟数的条形图
- **数据持久化**：所有数据保存在浏览器 localStorage，刷新不丢失
- **响应式布局**：适配桌面与手机浏览

## 技术栈

- [Next.js](https://nextjs.org/) 16 (App Router)
- TypeScript
- Tailwind CSS 4
- localStorage（无后端数据库）

## 页面说明

| 路径 | 页面 | 功能 |
|------|------|------|
| `/` | 首页 | 今日统计卡片、添加任务、任务列表、专注计时器 |
| `/tasks` | 任务管理 | 全部 / 进行中 / 已完成筛选 |
| `/stats` | 专注统计 | 今日概览、最近 7 天任务与专注趋势图 |

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 浏览器打开
# http://localhost:3000
```

## 构建与检查

```bash
# 代码检查
npm run lint

# 生产构建
npm run build
```

## 数据存储

所有数据保存在浏览器的 localStorage 中，无服务端存储：

| Key | 内容 |
|-----|------|
| `focusboard-tasks` | 任务列表（含标题、优先级、完成状态、时间戳） |
| `focusboard-focus-data` | 计时器状态 + 已完成专注记录 |

可在 DevTools → Application → Local Storage 中查看或清除数据。

## 项目目录

```
src/
├── app/                  # Next.js App Router 页面
│   ├── layout.tsx        # 根布局
│   ├── page.tsx          # 首页
│   ├── tasks/page.tsx    # 任务管理页
│   └── stats/page.tsx    # 专注统计页
├── components/           # UI 组件
│   ├── Navbar.tsx        # 顶部导航栏
│   ├── StatCard.tsx      # 统计卡片
│   ├── TaskInput.tsx     # 任务输入区
│   ├── TaskList.tsx      # 任务列表
│   ├── Timer.tsx         # 专注计时器
│   └── BarChart.tsx      # 条形图
├── hooks/                # 自定义 Hook
│   ├── useTasks.ts       # 任务 CRUD + localStorage
│   └── useFocusTimer.ts  # 计时器状态机 + 专注记录
├── lib/
│   └── date.ts           # 日期工具函数
└── types/                # TypeScript 类型定义
    ├── task.ts
    └── focus-session.ts
```

## 后续可扩展方向

- 自定义专注时长
- 专注完成浏览器通知与音效
- 任务标签与分类
- 任务截止日期
- 数据导出/导入
- 暗色模式

## 截图

> 截图将在此处补充。

---

*Made with Next.js & Tailwind CSS*
