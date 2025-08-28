import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PropertyCard from "@/components/property-card";
import { Home } from "lucide-react";

export default function FeaturedProperties() {
  const { data: properties, isLoading } = useQuery({
    queryKey: ["/api/properties"],
  });

  // Get first 6 properties for featured section
  const featuredProperties = properties?.slice(0, 6) || [];

  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our hand-picked selection of premium properties in prime locations
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-2xl h-64 mb-4"></div>
                <div className="space-y-2">
                  <div className="bg-muted h-4 rounded"></div>
                  <div className="bg-muted h-4 rounded w-3/4"></div>
                  <div className="bg-muted h-4 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : featuredProperties.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="featured-properties-grid">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/">
                <Button 
                  variant="outline" 
                  className="bg-card hover:bg-secondary text-foreground border border-border font-medium py-3 px-8"
                  data-testid="button-view-all-properties"
                >
                  View All Properties
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <Home className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Properties Available</h3>
            <p className="text-muted-foreground mb-6">
              Check back soon for new property listings.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
