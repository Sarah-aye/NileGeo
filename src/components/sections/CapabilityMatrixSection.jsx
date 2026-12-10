import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CapabilityMatrixSection({ groups, isServices }) {
  if (!groups.length) return null;

  return (
    <section
      className={`w-full py-20 lg:py-24 ${
        isServices ? "bg-emerald-950 text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {groups.map((group) => (
            <div
              key={group.heading}
              className={`flex flex-col justify-between p-8 border ${
                isServices
                  ? "border-emerald-800 bg-emerald-900/40"
                  : "border-slate-200 bg-sky-50/40"
              }`}
            >
              <div>
                <h3
                  className={`font-serif text-2xl font-bold pb-4 mb-6 border-b ${
                    isServices
                      ? "border-emerald-700 text-emerald-300"
                      : "border-blue-950/20 text-blue-950"
                  }`}
                >
                  {group.heading}
                </h3>
                <ul className="flex flex-col gap-3.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`group flex items-center justify-between text-sm font-medium transition-colors ${
                          isServices
                            ? "text-slate-100 hover:text-emerald-300"
                            : "text-slate-700 hover:text-blue-900"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
