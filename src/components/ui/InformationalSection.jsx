import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Compass, Target } from "lucide-react";

export default function InformationalSection({ lang = "en", dict }) {
  const isArabic = lang === "ar";
  return (
    <section className="py-20 px-6 sm:px-8 bg-white text-slate-800 w-full flex flex-col gap-16">
      <div className="flex justify-center">
        <h1 className="font-serif text-slate-600 text-3xl sm:text-5xl lg:text-6xl font-normal">
          {!isArabic ? "Who We Are" : "من نحن"}
        </h1>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Vision Card */}
        <Card className="bg-slate-50 border border-slate-200 shadow-sm transition-all duration-300 flex flex-col justify-between p-2 sm:p-4 hover:bg-navy hover:text-white hover:border-emerald-400  hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/40 cursor-pointer">
          <CardHeader className="space-y-4">
            <div className="w-12 h-12 rounded-lg bg-navy/10 border border-navy/20 flex items-center justify-center text-navy">
              <Compass className="h-6 w-6 text-emerald-600" />
            </div>
            <CardTitle className="font-serif text-2xl sm:text-3xl">
              {dict.visionMission?.visionTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-sans text-base sm:text-lg  leading-relaxed">
              {dict.visionMission?.visionText}
            </p>
          </CardContent>
        </Card>

        {/* mission card */}
        <Card className="bg-slate-50 border border-slate-200 shadow-sm transition-all duration-300 flex flex-col justify-between p-2 sm:p-4 hover:bg-navy hover:text-white hover:border-emerald-400  hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/40 cursor-pointer">
          <CardHeader className="space-y-4">
            <div className="w-12 h-12 rounded-lg bg-navy/10 border border-navy/20 flex items-center justify-center text-navy">
              <Compass className="h-6 w-6 text-emerald-600" />
            </div>
            <CardTitle className="font-serif text-2xl sm:text-3xl ">
              {dict.visionMission?.missionTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-sans text-base sm:text-lg  leading-relaxed">
              {dict.visionMission?.missionText}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
