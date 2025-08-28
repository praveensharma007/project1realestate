import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturedProperties from "@/components/featured-properties";
import PremiumServices from "@/components/premium-services";
import Footer from "@/components/footer";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const handleDashboardNavigation = () => {
    if (user?.role === 'owner') {
      setLocation('/dashboard/owner');
    } else if (user?.role === 'provider') {
      setLocation('/dashboard/provider');
    } else {
      setLocation('/dashboard/buyer');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-lg text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Welcome back, {user?.firstName || 'User'}!
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Ready to explore premium properties and services?
          </p>
          <button
            onClick={handleDashboardNavigation}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-6 rounded-lg transition-colors"
            data-testid="button-dashboard"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
      <HeroSection />
      <FeaturedProperties />
      <PremiumServices />
      <Footer />
    </div>
  );
}
