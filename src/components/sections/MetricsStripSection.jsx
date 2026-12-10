import DynamicLucideIcon from "@/components/ui/DynamicLucideIcon";

export default function MetricsStripSection({ metrics }) {
  if (!metrics.length) return null;

  return (
    <section className="w-full bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:divide-x-reverse divide-slate-200">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="py-6 sm:py-2 sm:px-8 first:ps-0 last:pe-0 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between text-emerald-700">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-900">
                  {metric.label}
                </span>
                <DynamicLucideIcon
                  name={metric.icon}
                  className="w-5 h-5 text-emerald-600"
                />
              </div>
              <p className="font-serif text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight">
                {metric.count}
              </p>
              {metric.detail && (
                <p className="text-sm text-slate-600 leading-snug">
                  {metric.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
