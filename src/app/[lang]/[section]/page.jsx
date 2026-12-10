import { notFound } from "next/navigation";
import { getSectionPageData, isValidSection } from "@/lib/section-service";
import EditorialHeroSection from "@/components/sections/EditorialHeroSection";
import MetricsStripSection from "@/components/sections/MetricsStripSection";

import OverviewSplitSection from "@/components/sections/OverviewSplitSection";
import CapabilityMatrixSection from "@/components/sections/CapabilityMatrixSection";
import FeaturedArticlesSection from "@/components/sections/FeaturedArticlesSection";
import ClosingCtaSection from "@/components/sections/ClosingCtaSection";

export function generateStaticParams() {
  const langs = ["en", "ar"];
  const sections = ["services", "projects", "about"];
  return langs.flatMap((lang) =>
    sections.map((section) => ({ lang, section })),
  );
}

export default async function DynamicSectionPage({ params }) {
  const { lang, section } = await params;

  if (!isValidSection(section)) {
    notFound();
  }

  const pageData = await getSectionPageData(lang, section);
  if (!pageData) {
    notFound();
  }

  return (
    <>
      <EditorialHeroSection
        hero={pageData.hero}
        isServices={pageData.isServices}
      />
      <MetricsStripSection metrics={pageData.metrics} />
      <OverviewSplitSection
        overview={pageData.overview}
        isServices={pageData.isServices}
      />
      <CapabilityMatrixSection
        groups={pageData.capabilityGroups}
        isServices={pageData.isServices}
      />
      <FeaturedArticlesSection articles={pageData.articles} />
      <ClosingCtaSection banner={pageData.ctaBanner} />
    </>
  );
}
