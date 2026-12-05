import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Compass } from "lucide-react";

export default function MiddleSection({ lang = "en", dict }) {
  const isArabic = lang === "ar";

  const deliverable = dict.deliverables;
  return (
    <section className="py-20 px-6 sm:px-8 bg-gray-200 text-slate-800 w-full flex flex-col gap-10">
      <div className="flex items-center justify-center">
        <h1 className="font-serif text-slate-600 text-3xl sm:text-5xl lg:text-6xl font-normal ">
          {!isArabic ? "How We're Delivering" : "كيف نقدم خدماتنا"}
        </h1>
      </div>
      {/* <div className="flex flex-col items-center gap-6 w-full h-auto "></div> */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {/* Vision Card */}
        {deliverable.map((items) => (
          <Card
            key={items.image}
            className="bg-white border border-slate-200 overflow-hidden shadow-sm transition-all duration-300 flex flex-col justify-between hover:border-emerald-400 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-950/10 group cursor-pointer"
          >
            <div className="relative w-full h-52 overflow-hidden bg-navy">
              <img
                src={items.image}
                alt={`${items.title || "NileGeo Services"}`}
                fill="true"
                className="object-cover group-hover:scale-150 transition-transform duration-500 opacity-95"
              />
            </div>
            <div className="flex flex-col grow p-6">
              <CardHeader className="p-0 mb-3">
                <CardTitle className="font-serif text-xl sm:text-2xl text-navy group-hover:text-emerald-600 transition-colors">
                  {items.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 grow">
                <p className="font-sans text-sm sm:text-base   leading-relaxed">
                  {items.context}
                </p>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
