export default function Timer() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[6px] border-zinc-200">
        <div className="text-center">
          <span className="text-3xl font-bold tabular-nums text-zinc-900">25:00</span>
          <p className="mt-0.5 text-xs text-zinc-500">分钟</p>
        </div>
      </div>
      <button
        className="rounded-lg bg-zinc-900 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        disabled
      >
        开始专注
      </button>
    </div>
  );
}
