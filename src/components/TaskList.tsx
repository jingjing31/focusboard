import type { Task } from "@/types/task";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isLoaded: boolean;
}

const PRIORITY_LABEL: Record<Task["priority"], string> = {
  high: "高",
  medium: "中",
  low: "低",
};

const PRIORITY_STYLE: Record<Task["priority"], string> = {
  high: "text-red-600 bg-red-50",
  medium: "text-yellow-600 bg-yellow-50",
  low: "text-green-600 bg-green-50",
};

const FOCUS_RING = "focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 focus-visible:outline-none";

export default function TaskList({ tasks, onToggle, onDelete, isLoaded }: TaskListProps) {
  if (!isLoaded) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white px-4 py-12 text-center shadow-sm">
        <p className="text-sm text-zinc-400">正在加载任务…</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white px-4 py-12 text-center shadow-sm">
        <p className="text-sm text-zinc-400">还没有任务，点击上方添加第一个吧</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-zinc-900">今日任务</h2>
      </div>
      <ul className="divide-y divide-zinc-100">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => onToggle(task.id)}
              aria-label={task.completed ? `将"${task.title}"标记为未完成` : `标记"${task.title}"为已完成`}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${FOCUS_RING} ${
                task.completed
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-300 hover:border-zinc-400"
              }`}
            >
              {task.completed && (
                <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 6L5 8.5L9.5 3.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <span className={`min-w-0 flex-1 break-words text-sm ${task.completed ? "text-zinc-400 line-through" : "text-zinc-800"}`}>
              {task.title}
            </span>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLE[task.priority]}`}>
              {PRIORITY_LABEL[task.priority]}
            </span>
            <button
              onClick={() => onDelete(task.id)}
              aria-label={`删除任务"${task.title}"`}
              className={`ml-1 shrink-0 rounded p-0.5 text-zinc-300 transition-colors hover:text-red-500 ${FOCUS_RING}`}
            >
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M5 2a1 1 0 011-1h4a1 1 0 011 1v1h3a.5.5 0 010 1h-.4l-.57 9.1A1.5 1.5 0 0111.54 15H4.46a1.5 1.5 0 01-1.49-1.4L2.4 4H2a.5.5 0 010-1h3V2zm1 1h4V2H6v1z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
