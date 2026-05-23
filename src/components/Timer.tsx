import type { FocusData } from "@/types/focus-session";

interface TimerProps {
  focusData: FocusData;
  isLoaded: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onStartNew: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Timer({
  focusData,
  isLoaded,
  onStart,
  onPause,
  onResume,
  onReset,
  onStartNew,
}: TimerProps) {
  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border-[6px] border-zinc-100">
          <span className="text-sm text-zinc-400">加载中…</span>
        </div>
      </div>
    );
  }

  const { status, remainingSeconds, durationSeconds } = focusData.timer;

  const progressDeg =
    durationSeconds > 0 ? (remainingSeconds / durationSeconds) * 360 : 0;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* 进度环 */}
      <div
        className="relative flex h-40 w-40 items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(#18181b ${progressDeg}deg, #e4e4e7 ${progressDeg}deg)`,
        }}
      >
        <div className="flex h-[calc(100%-12px)] w-[calc(100%-12px)] items-center justify-center rounded-full bg-white">
          <div className="text-center">
            <span className="text-3xl font-bold tabular-nums text-zinc-900">
              {formatTime(remainingSeconds)}
            </span>
            <p className="mt-0.5 text-xs text-zinc-500">分钟</p>
          </div>
        </div>
      </div>

      {/* 状态提示 */}
      {status === "paused" && (
        <p className="text-sm text-zinc-500">已暂停</p>
      )}
      {status === "completed" && (
        <p className="text-sm font-medium text-green-600">本次专注已完成</p>
      )}

      {/* 按钮区域 */}
      <div className="flex gap-3">
        {status === "idle" && (
          <button
            onClick={onStart}
            className="rounded-lg bg-zinc-900 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            开始专注
          </button>
        )}

        {status === "running" && (
          <>
            <button
              onClick={onPause}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              暂停
            </button>
            <button
              onClick={onReset}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              重置
            </button>
          </>
        )}

        {status === "paused" && (
          <>
            <button
              onClick={onResume}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              继续
            </button>
            <button
              onClick={onReset}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              重置
            </button>
          </>
        )}

        {status === "completed" && (
          <button
            onClick={onStartNew}
            className="rounded-lg bg-zinc-900 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            开始新的专注
          </button>
        )}
      </div>
    </div>
  );
}
