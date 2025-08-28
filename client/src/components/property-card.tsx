import { useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Bed, Bath, Square } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
  isFavorite?: boolean;
}

export default function PropertyCard({ property, isFavorite: initialFavorite }: PropertyCardProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: favoriteData } = useQuery({
    queryKey: ["/api/favorites", property.id, "check"],
    enabled: isAuthenticated,
  });

  const isFavorite = initialFavorite ?? favoriteData?.isFavorite ?? false;

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorite) {
        await apiRequest("DELETE", `/api/favorites/${property.id}`);
      } else {
        await apiRequest("POST", "/api/favorites", { propertyId: property.id });
      }
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: isFavorite ? "Removed from favorites" : "Added to favorites",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/favorites", property.id, "check"] });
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

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to save favorites",
        variant: "destructive",
      });
      return;
    }
    
    toggleFavoriteMutation.mutate();
  };

  return (
    <Link href={`/property/${property.id}`}>
      <Card 
        className="property-card bg-card rounded-2xl overflow-hidden shadow-lg cursor-pointer"
        data-testid={`property-card-${property.id}`}
      >
        {/* Property Image */}
        <div className="relative">
          <div className="aspect-video bg-muted flex items-center justify-center">
            {property.images && property.images.length > 0 ? (
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="text-center">
                <Square className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No image</p>
              </div>
            )}
          </div>
          
          {/* Favorite Button */}
          {isAuthenticated && (
            <button
              onClick={handleFavoriteClick}
              className={`absolute top-4 right-4 p-2 rounded-full bg-card/90 hover:bg-card transition-colors ${
                isFavorite ? 'text-red-500' : 'text-muted-foreground'
              }`}
              data-testid={`button-favorite-${property.id}`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          )}
          
          {/* Status Badge */}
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
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-semibold text-foreground line-clamp-1" data-testid={`property-title-${property.id}`}>
              {property.title}
            </h3>
            <div className="text-right ml-4">
              <span className="text-2xl font-bold text-primary" data-testid={`property-price-${property.id}`}>
                ${Number(property.price).toLocaleString()}
              </span>
              {property.status === 'for_rent' && (
                <span className="text-sm text-muted-foreground block">/month</span>
              )}
            </div>
          </div>
          
          <div className="flex items-center text-muted-foreground mb-4">
            <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
            <p className="text-sm line-clamp-1" data-testid={`property-address-${property.id}`}>
              {property.address}, {property.city}, {property.state}
            </p>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
            <div className="flex items-center">
              <Bed className="h-4 w-4 mr-1" />
              <span data-testid={`property-bedrooms-${property.id}`}>
                {property.bedrooms || 0} beds
              </span>
            </div>
            <div className="flex items-center">
              <Bath className="h-4 w-4 mr-1" />
              <span data-testid={`property-bathrooms-${property.id}`}>
                {property.bathrooms || 0} baths
              </span>
            </div>
            <div className="flex items-center">
              <Square className="h-4 w-4 mr-1" />
              <span data-testid={`property-sqft-${property.id}`}>
                {property.squareFootage || 0} sqft
              </span>
            </div>
          </div>
          
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
            data-testid={`button-view-details-${property.id}`}
          >
            View Details
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
