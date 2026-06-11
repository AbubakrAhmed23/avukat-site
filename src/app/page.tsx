import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { PracticeAreasSection } from "@/components/home/PracticeAreasSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { RecentArticles } from "@/components/home/RecentArticles";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactCta } from "@/components/home/ContactCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { faqs } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <Hero />
      <TrustBar />
      <PracticeAreasSection />
      <AboutPreview />
      <ProcessSection />
      <RecentArticles />
      <FaqSection />
      <ContactCta />
    </>
  );
}
