"use client";

import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import TaskList from "@/components/TaskList";

type Filter = "all" | "active" | "completed";

const FILTER_OPTIONS: { key: Filter; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "active", label: "进行中" },
  { key: "completed", label: "已完成" },
];

export default function TasksPage() {
  const { tasks, isLoaded, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<Filter>("all");

  const filteredTasks = (() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  })();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">任务管理</h1>
      <p className="mt-1 text-sm text-zinc-500">
        共 {tasks.length} 个任务
        {isLoaded && tasks.length > 0 && (
          <>，未完成 {tasks.filter((t) => !t.completed).length} 个</>
        )}
      </p>

      {/* 筛选标签 */}
      <div className="mt-6 mb-6 flex gap-2">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            onClick={() => setFilter(opt.key)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filter === opt.key
                ? "bg-zinc-900 text-white"
                : "bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        isLoaded={isLoaded}
      />
    </div>
  );
}
