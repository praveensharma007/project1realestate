import { Link } from "wouter";
import { Wrench, Zap, Heart, ShoppingCart, Car, Briefcase } from "lucide-react";

const serviceCategories = [
  {
    id: 'plumbing',
    name: 'Plumbing',
    description: 'Professional plumbing services for your home',
    icon: Wrench,
    color: 'bg-primary/10 text-primary',
  },
  {
    id: 'electrical',
    name: 'Electrical',
    description: 'Certified electrical work and repairs',
    icon: Zap,
    color: 'bg-accent/10 text-accent',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'On-demand healthcare services',
    icon: Heart,
    color: 'bg-destructive/10 text-destructive',
  },
  {
    id: 'grocery',
    name: 'Grocery Delivery',
    description: 'Fresh groceries delivered to your door',
    icon: ShoppingCart,
    color: 'bg-yellow-500/10 text-yellow-600',
  },
  {
    id: 'transportation',
    name: 'Transportation',
    description: 'Reliable transportation services',
    icon: Car,
    color: 'bg-blue-500/10 text-blue-600',
  },
  {
    id: 'concierge',
    name: 'Concierge',
    description: 'Personal concierge services',
    icon: Briefcase,
    color: 'bg-purple-500/10 text-purple-600',
  },
];

export default function PremiumServices() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Premium Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access a comprehensive range of lifestyle services to make your daily life effortless
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {serviceCategories.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.id} href={`/services?category=${service.id}`}>
                <div 
                  className="service-hover bg-card border border-border rounded-xl p-6 text-center cursor-pointer"
                  data-testid={`service-category-${service.id}`}
                >
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 ${service.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-8 rounded-lg transition-colors"
              data-testid="button-view-all-services"
            >
              View All Services
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
