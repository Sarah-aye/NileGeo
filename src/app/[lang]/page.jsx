// import HeroSection from "@/components/HeroSection";
import HeroSection from "@/components/ui/HeroSection";
import { getDictionary } from "@/lib/disctionary";

// Allow blocking route for dynamic lang params in Next.js 16
export const instant = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: `${dict.company} | ${dict.tagline}`,
    description: dict.heroSubtitle,
  };
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="w-full overflow-hidden">
      <HeroSection dict={dict} lang={lang} />
    </main>
  );
}
