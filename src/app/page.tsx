import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import OurStory from "@/components/OurStory";
import OurFeatures from "@/components/OurFeatures";
import OurServices from "@/components/OurServices";
import OurWork from "@/components/OurWork";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SectionDivider number="01" label="Our Story" />
      <div className="flex justify-center">
        <OurStory />
      </div>
      <SectionDivider number="02" label="Our Feature" />
      <div className="flex justify-center py-20">
        <OurFeatures />
      </div>
      <SectionDivider number="03" label="Our Services" />
      <div className="flex justify-center py-20">
        <OurServices />
      </div>
      <SectionDivider number="04" label="Our Work" />
      <OurWork />
      <SectionDivider number="05" label="News" />
      <div className="flex justify-center py-20">
        <NewsSection />
      </div>
      <Footer />
    </main>
  );
}
