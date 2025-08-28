import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const packages = [
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    popular: false,
    features: [
      'Property search and alerts',
      'Basic service booking',
      'Customer support',
      'Mobile app access',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 79,
    popular: true,
    features: [
      'Everything in Basic',
      'Priority service booking',
      '20% discount on all services',
      'Dedicated account manager',
      'Premium property access',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 149,
    popular: false,
    features: [
      'Everything in Premium',
      'Unlimited service calls',
      '40% discount on all services',
      'Concierge services included',
      'Exclusive property listings',
    ],
  },
];

export default function PremiumPackages() {
  const handleSelectPackage = (packageId: string) => {
    // This would typically navigate to a checkout or upgrade flow
    console.log('Selected package:', packageId);
    // For now, just show an alert
    alert(`Selected ${packageId} package. Checkout functionality will be implemented.`);
  };

  return (
    <section className="py-16 lg:py-24 bg-secondary/30" id="premium-packages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Premium Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your lifestyle needs and enjoy exclusive benefits
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <Card 
              key={pkg.id} 
              className={`relative ${
                pkg.popular 
                  ? 'border-2 border-primary transform scale-105' 
                  : 'border border-border'
              }`}
              data-testid={`package-card-${pkg.id}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {pkg.name}
                  </h3>
                  <div className="text-4xl font-bold text-primary mb-1">
                    ${pkg.price}
                  </div>
                  <div className="text-muted-foreground">/month</div>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full font-medium py-3 ${
                    pkg.popular
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
                  }`}
                  onClick={() => handleSelectPackage(pkg.id)}
                  data-testid={`button-select-${pkg.id}`}
                >
                  {pkg.id === 'basic' && 'Get Started'}
                  {pkg.id === 'premium' && 'Choose Premium'}
                  {pkg.id === 'elite' && 'Go Elite'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">
            All packages include a 30-day money-back guarantee
          </p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <span>✓ No setup fees</span>
            <span>✓ Cancel anytime</span>
            <span>✓ 24/7 support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
