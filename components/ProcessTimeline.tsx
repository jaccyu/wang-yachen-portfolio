export default function ProcessTimeline({ steps }: { steps: string[] }) {
  return (
    <div className="soft-card overflow-hidden p-5 sm:p-7">
      <div className="grid gap-4 md:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step} className="relative rounded-3xl border border-sage-500/10 bg-white/62 p-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sage-700 text-sm font-black text-white">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-bluegray-800">{step}</h3>
            <p className="mt-3 text-sm leading-7 text-bluegray-600">
              {index < steps.length - 1 ? "进入下一步前先明确本环节的判断标准，减少内容生产中的无效返工。" : "把内容结果回收到策略里，形成下一轮增长假设。"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
