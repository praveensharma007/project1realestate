import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import BuyerDashboard from "@/pages/buyer-dashboard";
import OwnerDashboard from "@/pages/owner-dashboard";
import ProviderDashboard from "@/pages/provider-dashboard";
import PropertyDetails from "@/pages/property-details";
import Services from "@/pages/services";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/dashboard/buyer" component={BuyerDashboard} />
          <Route path="/dashboard/owner" component={OwnerDashboard} />
          <Route path="/dashboard/provider" component={ProviderDashboard} />
          <Route path="/property/:id" component={PropertyDetails} />
          <Route path="/services" component={Services} />
          <Route path="/profile" component={Profile} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
