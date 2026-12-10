import DynamicLucideIcon from "@/components/ui/DynamicLucideIcon";

export default function OverviewSplitSection({ overview, isServices }) {
  if (!overview.heading && !overview.paragraphs.length) return null;

  return (
    <section className="w-full bg-sky-50/60 py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="w-12 h-1 bg-emerald-600 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-blue-950 leading-tight">
            {overview.heading}
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          {overview.paragraphs.map((text, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-slate-700 leading-relaxed"
            >
              {text}
            </p>
          ))}

          {overview.highlights.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {overview.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-6 border ${
                    isServices
                      ? "bg-white border-emerald-200"
                      : "bg-white border-blue-100"
                  }`}
                >
                  <DynamicLucideIcon
                    name={item.icon}
                    className="w-6 h-6 text-emerald-700 mb-3"
                  />
                  <h3 className="font-semibold text-blue-950 text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
