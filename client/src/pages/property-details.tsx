import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, MapPin, Bed, Bath, Square, Calendar, User, Phone, Mail } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function PropertyDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: property, isLoading } = useQuery({
    queryKey: ["/api/properties", id],
    enabled: !!id,
  });

  const { data: isFavoriteData } = useQuery({
    queryKey: ["/api/favorites", id, "check"],
    enabled: !!id && isAuthenticated,
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavoriteData?.isFavorite) {
        await apiRequest("DELETE", `/api/favorites/${id}`);
      } else {
        await apiRequest("POST", "/api/favorites", { propertyId: id });
      }
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: isFavoriteData?.isFavorite ? "Removed from favorites" : "Added to favorites",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/favorites", id, "check"] });
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to save favorites",
          variant: "destructive",
        });
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update favorites",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Property Not Found</h1>
            <p className="text-muted-foreground">The property you're looking for doesn't exist or has been removed.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Property Images */}
            <div className="relative">
              <div className="aspect-video bg-muted rounded-xl flex items-center justify-center">
                {property.images && property.images.length > 0 ? (
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="text-center">
                    <Square className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No image available</p>
                  </div>
                )}
              </div>
              {isAuthenticated && (
                <button
                  onClick={() => toggleFavoriteMutation.mutate()}
                  className={`absolute top-4 right-4 p-3 rounded-full bg-card/90 hover:bg-card transition-colors ${
                    isFavoriteData?.isFavorite ? 'text-red-500' : 'text-muted-foreground'
                  }`}
                  data-testid="button-toggle-favorite"
                >
                  <Heart className={`h-6 w-6 ${isFavoriteData?.isFavorite ? 'fill-current' : ''}`} />
                </button>
              )}
              <div className="absolute bottom-4 left-4">
                <Badge 
                  variant={property.status === 'for_sale' ? 'default' : 'secondary'}
                  className="text-sm"
                >
                  {property.status === 'for_sale' ? 'For Sale' : 'For Rent'}
                </Badge>
              </div>
            </div>

            {/* Property Details */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-property-title">
                      {property.title}
                    </h1>
                    <div className="flex items-center text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span data-testid="text-property-address">
                        {property.address}, {property.city}, {property.state} {property.zipCode}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary" data-testid="text-property-price">
                      ${Number(property.price).toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {property.status === 'for_rent' ? '/month' : ''}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Bed className="h-5 w-5 text-muted-foreground mr-2" />
                      <span className="text-2xl font-semibold" data-testid="text-bedrooms">
                        {property.bedrooms || 0}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Bedrooms</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Bath className="h-5 w-5 text-muted-foreground mr-2" />
                      <span className="text-2xl font-semibold" data-testid="text-bathrooms">
                        {property.bathrooms || 0}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Bathrooms</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Square className="h-5 w-5 text-muted-foreground mr-2" />
                      <span className="text-2xl font-semibold" data-testid="text-square-footage">
                        {property.squareFootage || 0}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Sq Ft</p>
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-lg font-semibold mb-3">Description</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                    {property.description || 'No description available for this property.'}
                  </p>
                </div>

                <Separator className="my-6" />

                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Listed on {new Date(property.createdAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 text-muted-foreground mr-3" />
                    <span className="text-sm">Property Owner</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-muted-foreground mr-3" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-muted-foreground mr-3" />
                    <span className="text-sm">owner@example.com</span>
                  </div>
                </div>
                <Button className="w-full mt-6" data-testid="button-contact-owner">
                  Contact Owner
                </Button>
              </CardContent>
            </Card>

            {/* Schedule Viewing Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Schedule a Viewing</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Book a time to view this property in person
                </p>
                <Button variant="outline" className="w-full" data-testid="button-schedule-viewing">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Viewing
                </Button>
              </CardContent>
            </Card>

            {/* Property Features */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Property Features</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Property Type:</span>
                    <span className="capitalize">{property.propertyType}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Year Built:</span>
                    <span>N/A</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Parking:</span>
                    <span>N/A</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Heating:</span>
                    <span>N/A</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
