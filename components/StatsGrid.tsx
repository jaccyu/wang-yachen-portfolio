import type { StatItem } from "@/data/portfolio";

export default function StatsGrid({ stats }: { stats: StatItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(item => (
        <div key={item.label} className="soft-card p-5 transition hover:-translate-y-1 hover:shadow-soft">
          <p className="text-sm font-bold text-sage-700">{item.label}</p>
          <b className="mt-3 block font-serif text-4xl font-semibold text-bluegray-800">{item.value}</b>
          {item.note ? <p className="mt-3 text-sm leading-6 text-bluegray-600">{item.note}</p> : null}
        </div>
      ))}
    </div>
  );
}
