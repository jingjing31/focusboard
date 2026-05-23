interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
}

export default function StatCard({ label, value, unit }: StatCardProps) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white px-6 py-5 text-center shadow-sm">
      <span className="text-3xl font-bold text-zinc-900">
        {value}
        {unit && <span className="ml-1 text-lg font-medium text-zinc-500">{unit}</span>}
      </span>
      <span className="mt-1 text-sm text-zinc-500">{label}</span>
    </div>
  );
}
