interface DayStat {
  label: string;
  value: number;
}

interface BarChartProps {
  data: DayStat[];
  emptyMessage: string;
}

export default function BarChart({ data, emptyMessage }: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 0);

  if (maxValue === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white px-4 py-12 text-center shadow-sm">
        <p className="text-sm text-zinc-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-4 pb-4 pt-6 shadow-sm">
      {/* 柱状区域 */}
      <div className="flex items-end justify-around gap-1" style={{ height: 144 }}>
        {data.map((day) => {
          const height = day.value > 0 ? Math.max(4, (day.value / maxValue) * 120) : 0;
          return (
            <div key={day.label} className="flex flex-1 flex-col items-center gap-1">
              {/* 数值 */}
              <span className="text-xs font-medium tabular-nums text-zinc-700">
                {day.value > 0 ? day.value : 0}
              </span>
              {/* 柱 */}
              {day.value > 0 ? (
                <div
                  className="w-full max-w-10 rounded-t bg-zinc-800 transition-[height]"
                  style={{ height }}
                />
              ) : (
                <div className="w-full max-w-10 self-end border-t border-zinc-200" />
              )}
            </div>
          );
        })}
      </div>
      {/* 横轴标签 */}
      <div className="mt-3 flex items-start justify-around gap-1 border-t border-zinc-100 pt-2">
        {data.map((day) => (
          <span key={day.label} className="flex-1 text-center text-xs text-zinc-400">
            {day.label}
          </span>
        ))}
      </div>
    </div>
  );
}
