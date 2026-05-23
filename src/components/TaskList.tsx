const sampleTasks = [
  { id: 1, title: "完成项目报告", priority: "高", done: false },
  { id: 2, title: "检查邮件", priority: "中", done: true },
  { id: 3, title: "准备周会演示", priority: "低", done: false },
];

const priorityStyle: Record<string, string> = {
  高: "text-red-600 bg-red-50",
  中: "text-yellow-600 bg-yellow-50",
  低: "text-green-600 bg-green-50",
};

export default function TaskList() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-zinc-900">今日任务</h2>
      </div>
      <ul className="divide-y divide-zinc-100">
        {sampleTasks.map((task) => (
          <li key={task.id} className="flex items-center gap-3 px-4 py-3">
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                task.done
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-300"
              }`}
            >
              {task.done && (
                <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2.5 6L5 8.5L9.5 3.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span className={`flex-1 text-sm ${task.done ? "text-zinc-400 line-through" : "text-zinc-800"}`}>
              {task.title}
            </span>
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityStyle[task.priority]}`}>
              {task.priority}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
