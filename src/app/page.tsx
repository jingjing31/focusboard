import StatCard from "@/components/StatCard";
import TaskInput from "@/components/TaskInput";
import TaskList from "@/components/TaskList";
import Timer from "@/components/Timer";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      {/* 标题区域 */}
      <section className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
          FocusBoard
        </h1>
        <p className="mt-2 text-zinc-500">专注你的每一天</p>
      </section>

      {/* 统计卡片 */}
      <section className="mb-8 grid grid-cols-2 gap-4">
        <StatCard label="今日完成任务" value={5} unit="个" />
        <StatCard label="今日专注" value={125} unit="分钟" />
      </section>

      {/* 添加任务 */}
      <section className="mb-6">
        <TaskInput />
      </section>

      {/* 任务列表 */}
      <section className="mb-8">
        <TaskList />
      </section>

      {/* 专注计时器 */}
      <section className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm">
        <h2 className="mb-6 text-sm font-semibold text-zinc-900">专注计时</h2>
        <Timer />
      </section>
    </div>
  );
}
