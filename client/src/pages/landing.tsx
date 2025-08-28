import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturedProperties from "@/components/featured-properties";
import PremiumServices from "@/components/premium-services";
import PremiumPackages from "@/components/premium-packages";
import DashboardPreviews from "@/components/dashboard-previews";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <FeaturedProperties />
      <PremiumServices />
      <PremiumPackages />
      <DashboardPreviews />
      <Testimonials />
      <Footer />
    </div>
  );
}
