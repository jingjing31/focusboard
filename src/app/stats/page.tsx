"use client";

import { useTasks } from "@/hooks/useTasks";
import { useFocusTimer } from "@/hooks/useFocusTimer";
import { getLocalDateKey, getLocalDateKeyFromISO, getPastDaysRange } from "@/lib/date";
import StatCard from "@/components/StatCard";
import BarChart from "@/components/BarChart";

export default function StatsPage() {
  const { tasks, isLoaded: tasksLoaded } = useTasks();
  const { focusData, isLoaded: timerLoaded } = useFocusTimer();
  const isLoaded = tasksLoaded && timerLoaded;
  const sessions = focusData.sessions;

  const todayKey = getLocalDateKey();

  // 今日统计
  const completedToday = isLoaded
    ? tasks.filter(
        (t) => t.completed && t.completedAt && getLocalDateKeyFromISO(t.completedAt) === todayKey
      ).length
    : null;

  const todayMinutes = isLoaded
    ? sessions
        .filter((s) => getLocalDateKeyFromISO(s.completedAt) === todayKey)
        .reduce((sum, s) => sum + s.durationMinutes, 0)
    : null;

  const todaySessions = isLoaded
    ? sessions.filter((s) => getLocalDateKeyFromISO(s.completedAt) === todayKey).length
    : null;

  // 最近 7 天
  const days = getPastDaysRange(7);

  const taskChartData = days.map((d) => ({
    label: d.label,
    value: tasks.filter(
      (t) => t.completed && t.completedAt && getLocalDateKeyFromISO(t.completedAt) === d.dateKey
    ).length,
  }));

  const focusChartData = days.map((d) => ({
    label: d.label,
    value: sessions
      .filter((s) => getLocalDateKeyFromISO(s.completedAt) === d.dateKey)
      .reduce((sum, s) => sum + s.durationMinutes, 0),
  }));

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">专注统计</h1>

      {/* 概览卡片 */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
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
        <StatCard
          label="完成次数"
          value={todaySessions === null ? "—" : todaySessions}
          unit="次"
        />
      </section>

      {/* 7 天任务 */}
      <section className="mt-8">
        <h2 className="mb-4 text-sm font-semibold text-zinc-900">最近 7 天任务完成</h2>
        {isLoaded ? (
          <BarChart
            data={taskChartData}
            emptyMessage="最近 7 天还没有完成任务"
          />
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white px-4 py-12 text-center shadow-sm">
            <p className="text-sm text-zinc-400">加载中…</p>
          </div>
        )}
      </section>

      {/* 7 天专注 */}
      <section className="mt-8 mb-8">
        <h2 className="mb-4 text-sm font-semibold text-zinc-900">最近 7 天专注分钟</h2>
        {isLoaded ? (
          <BarChart
            data={focusChartData}
            emptyMessage="最近 7 天还没有专注记录"
          />
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white px-4 py-12 text-center shadow-sm">
            <p className="text-sm text-zinc-400">加载中…</p>
          </div>
        )}
      </section>
    </div>
  );
}
