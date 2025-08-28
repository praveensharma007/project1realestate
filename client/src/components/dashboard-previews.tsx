import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Calendar, Bell, Home, Eye, DollarSign, Wrench, CalendarCheck, Star } from "lucide-react";

const dashboards = [
  {
    id: 'buyer',
    title: 'Buyer Dashboard',
    description: 'Manage your property search and service bookings',
    color: 'bg-primary text-primary-foreground',
    link: '/dashboard/buyer',
    stats: [
      { icon: Heart, label: 'Saved Properties', value: '24', color: 'bg-accent' },
      { icon: Calendar, label: 'Upcoming Bookings', value: '3', color: 'bg-primary' },
      { icon: Bell, label: 'New Alerts', value: '7', color: 'bg-yellow-500' },
    ],
  },
  {
    id: 'owner',
    title: 'Owner Dashboard',
    description: 'Manage your property listings and tenant interactions',
    color: 'bg-accent text-accent-foreground',
    link: '/dashboard/owner',
    stats: [
      { icon: Home, label: 'Active Listings', value: '12', color: 'bg-primary' },
      { icon: Eye, label: 'Property Views', value: '2.4k', color: 'bg-accent' },
      { icon: DollarSign, label: 'Monthly Revenue', value: '$18.5k', color: 'bg-destructive' },
    ],
  },
  {
    id: 'provider',
    title: 'Provider Dashboard',
    description: 'Manage your service offerings and client bookings',
    color: 'bg-yellow-500 text-white',
    link: '/dashboard/provider',
    stats: [
      { icon: Wrench, label: 'Active Services', value: '8', color: 'bg-accent' },
      { icon: CalendarCheck, label: "Today's Bookings", value: '5', color: 'bg-primary' },
      { icon: Star, label: 'Average Rating', value: '4.9', color: 'bg-yellow-500' },
    ],
  },
];

export default function DashboardPreviews() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Personalized Dashboards
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience tailored interfaces designed for buyers, property owners, and service providers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {dashboards.map((dashboard) => (
            <Card key={dashboard.id} className="overflow-hidden" data-testid={`dashboard-preview-${dashboard.id}`}>
              <div className={`${dashboard.color} p-4`}>
                <h3 className="text-xl font-semibold mb-2">
                  {dashboard.title}
                </h3>
                <p className="opacity-80">
                  {dashboard.description}
                </p>
              </div>
              
              <CardContent className="dashboard-preview p-6">
                <div className="space-y-4">
                  {dashboard.stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div 
                        key={index} 
                        className="flex items-center justify-between p-3 bg-card rounded-lg border border-border"
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 ${stat.color} rounded-full flex items-center justify-center`}>
                            <Icon className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium">
                            {stat.label}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground font-semibold">
                          {stat.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-6">
                  <Link href={dashboard.link}>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      data-testid={`button-view-${dashboard.id}-dashboard`}
                    >
                      View {dashboard.title}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Ready to get started? Choose your account type and access your personalized dashboard.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              variant="outline"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button 
              variant="ghost"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
