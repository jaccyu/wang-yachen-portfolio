import type { CaseStudy } from "@/data/portfolio";

export default function CaseStudyCard({ caseStudy, index }: { caseStudy: CaseStudy; index: number }) {
  return (
    <article className="soft-card overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-sage-700 px-3 py-1 text-xs font-bold text-white">案例 {index + 1}</span>
          <span className="text-sm font-bold text-sage-700">{caseStudy.subtitle}</span>
        </div>
        <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight text-bluegray-800">{caseStudy.title}</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {caseStudy.metrics.map(metric => (
            <div key={metric.label} className="rounded-2xl bg-sage-50/80 p-3">
              <b className="block text-lg text-bluegray-800">{metric.value}</b>
              <span className="text-xs font-bold text-bluegray-600">{metric.label}</span>
            </div>
          ))}
        </div>
        {caseStudy.process ? (
          <div className="mt-6 overflow-x-auto pb-2">
            <div className="flex min-w-max gap-2">
              {caseStudy.process.map((step, stepIndex) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-full border border-sage-500/20 bg-white px-3 py-2 text-sm font-bold text-bluegray-700">{step}</span>
                  {stepIndex < caseStudy.process!.length - 1 ? <span className="text-sage-500">→</span> : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-sage-700">背景</p>
            <p className="mt-2 text-sm leading-7 text-bluegray-600">{caseStudy.background}</p>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-sage-700">目标</p>
            <p className="mt-2 text-sm leading-7 text-bluegray-600">{caseStudy.goal}</p>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-sage-700">策略</p>
            <ul className="mt-2 space-y-2 text-sm leading-7 text-bluegray-600">
              {caseStudy.strategy.map(item => <li key={item}>• {item}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-sage-700">执行</p>
            <ul className="mt-2 space-y-2 text-sm leading-7 text-bluegray-600">
              {caseStudy.execution.map(item => <li key={item}>• {item}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-6 rounded-3xl bg-apricot-50 p-5">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-apricot-500">结果</p>
          <ul className="mt-2 space-y-2 text-sm leading-7 text-bluegray-700">
            {caseStudy.result.map(item => <li key={item}>• {item}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}
