"use client";

import { useTasks } from "@/hooks/useTasks";
import { useFocusTimer } from "@/hooks/useFocusTimer";
import StatCard from "@/components/StatCard";
import TaskInput from "@/components/TaskInput";
import TaskList from "@/components/TaskList";
import Timer from "@/components/Timer";

function getCompletedTodayCount(tasks: { completed: boolean; completedAt?: string }[]): number {
  const today = new Date().toLocaleDateString();
  return tasks.filter((t) => {
    if (!t.completed || !t.completedAt) return false;
    return new Date(t.completedAt).toLocaleDateString() === today;
  }).length;
}

function getTodayFocusMinutes(sessions: { completedAt: string; durationMinutes: number }[]): number {
  const today = new Date().toLocaleDateString();
  return sessions
    .filter((s) => new Date(s.completedAt).toLocaleDateString() === today)
    .reduce((sum, s) => sum + s.durationMinutes, 0);
}

export default function Home() {
  const { tasks, isLoaded: tasksLoaded, addTask, toggleTask, deleteTask } = useTasks();
  const { focusData, isLoaded: timerLoaded, start, pause, resume, reset, startNew } = useFocusTimer();

  const completedToday = tasksLoaded ? getCompletedTodayCount(tasks) : null;
  const todayMinutes = timerLoaded
    ? getTodayFocusMinutes(focusData.sessions)
    : null;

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
        <StatCard
          label="今日完成任务"
          value={completedToday === null ? "—" : completedToday}
          unit="个"
        />
        <StatCard
          label="今日专注"
          value={todayMinutes === null ? "—" : todayMinutes}
          unit="分钟"
        />
      </section>

      {/* 添加任务 */}
      <section className="mb-6">
        <TaskInput onAdd={addTask} />
      </section>

      {/* 任务列表 */}
      <section className="mb-8">
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          isLoaded={tasksLoaded}
        />
      </section>

      {/* 专注计时器 */}
      <section className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm">
        <h2 className="mb-6 text-sm font-semibold text-zinc-900">专注计时</h2>
        <Timer
          focusData={focusData}
          isLoaded={timerLoaded}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onReset={reset}
          onStartNew={startNew}
        />
      </section>
    </div>
  );
}
