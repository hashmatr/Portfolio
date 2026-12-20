import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-3/Section1";
import Section4 from "@/shared/sections/index-3/Section4";
import Section5 from "@/shared/sections/index-3/Section5";
import Section6 from "@/shared/sections/index-3/Section6";
import Section8 from "@/shared/sections/index-3/Section8";
import Section12 from "@/shared/sections/index-3/Section12";
import SkillsSection from "@/shared/sections/index-3/SkillsSection";

export default function Home3Page() {
  return (
    <>
      <PageMeta title="Hashmat Raza - Home" />
      <Section1 />
      <Section4 />
      <Section5 />
      <SkillsSection />
      <Section6 />
      <Section8 />
      <Section12 />
    </>
  );
}
