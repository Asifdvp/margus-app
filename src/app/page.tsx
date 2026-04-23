import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  HeroSection,
  BrandsSection,
  ServicesSection,
  ServiceAreaSection,
  ProcessSection,
  LatestJobsSection,
  BlogSection,
  TestimonialsSection,
  FaqSection,
} from "@/features/home";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BrandsSection />
        <ServicesSection />
        <ServiceAreaSection />
        <ProcessSection />
        <LatestJobsSection />
        <BlogSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
