import { workflows } from "@/data/portfolio";

export default function AIWorkflow() {
  return (
    <div className="relative">
      <div className="absolute left-5 top-0 hidden h-full w-px bg-sage-500/20 md:block" />
      <div className="grid gap-6">
        {workflows.ai.map((item, index) => (
          <div key={item.title} className="relative grid gap-4 md:grid-cols-[3.5rem_1fr]">
            <div className="relative z-10 hidden h-14 w-14 place-items-center rounded-full bg-sage-700 font-black text-white shadow-card md:grid">
              {index + 1}
            </div>
            <div className="soft-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-sage-50 text-sm font-black text-sage-700 md:hidden">{index + 1}</span>
                <h3 className="font-serif text-2xl font-semibold text-bluegray-800">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-bluegray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
