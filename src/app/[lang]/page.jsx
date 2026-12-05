import { getDictionary } from "@/lib/disctionary";
// import HeroCarousel from "@/components/ui/HeroCarousel";
import HeroCarousel from "@/components/ui/HeroSection";
import InformationalSection from "@/components/ui/InformationalSection";
import MiddleSection from "@/components/ui/middleSection";

export default async function Home({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="min-h-screen bg-navy">
      {/* Hero Section */}
      <section className="relative w-full  flex flex-col  items-center overflow-hidden">
        <HeroCarousel lang={lang} slides={dict.heroSlides} />
        <InformationalSection lang={lang} dict={dict} />
        <MiddleSection lang={lang} dict={dict} />
      </section>

      {/* Rest of your page sections */}
    </main>
  );
}
