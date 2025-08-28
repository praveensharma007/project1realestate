import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Clock, DollarSign, User, Star } from "lucide-react";
import BookingForm from "@/components/booking-form";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Service } from "@shared/schema";

interface ServiceCardProps {
  service: Service;
}

const categoryIcons = {
  plumbing: '🔧',
  electrical: '⚡',
  healthcare: '❤️',
  grocery: '🛒',
  transportation: '🚗',
  concierge: '🎩',
};

const categoryColors = {
  plumbing: 'bg-blue-500/10 text-blue-600',
  electrical: 'bg-yellow-500/10 text-yellow-600',
  healthcare: 'bg-red-500/10 text-red-600',
  grocery: 'bg-green-500/10 text-green-600',
  transportation: 'bg-purple-500/10 text-purple-600',
  concierge: 'bg-gray-500/10 text-gray-600',
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [showBookingForm, setShowBookingForm] = useState(false);

  const handleBookingClick = () => {
    if (!isAuthenticated) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to book services",
        variant: "destructive",
      });
      return;
    }
    setShowBookingForm(true);
  };

  const categoryIcon = categoryIcons[service.category as keyof typeof categoryIcons] || '⚙️';
  const categoryColor = categoryColors[service.category as keyof typeof categoryColors] || 'bg-gray-500/10 text-gray-600';

  return (
    <>
      <Card 
        className="service-hover bg-card border border-border rounded-xl overflow-hidden"
        data-testid={`service-card-${service.id}`}
      >
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${categoryColor}`}>
              {categoryIcon}
            </div>
            <Badge variant="outline" className="capitalize">
              {service.category}
            </Badge>
          </div>
          
          <CardTitle className="text-lg font-semibold line-clamp-2" data-testid={`service-title-${service.id}`}>
            {service.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`service-description-${service.id}`}>
            {service.description || 'Professional service with quality guarantee.'}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-muted-foreground">
              <Clock className="h-4 w-4 mr-1" />
              <span data-testid={`service-duration-${service.id}`}>
                {service.duration ? `${service.duration} min` : 'Duration varies'}
              </span>
            </div>
            <div className="flex items-center text-muted-foreground">
              <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
              <span>4.8</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold text-primary" data-testid={`service-price-${service.id}`}>
                {Number(service.price).toFixed(2)}
              </span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <User className="h-4 w-4 mr-1" />
              <span>Pro</span>
            </div>
          </div>

          <div className="space-y-2">
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={handleBookingClick}
              data-testid={`button-book-service-${service.id}`}
            >
              Book Now
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              data-testid={`button-view-service-details-${service.id}`}
            >
              View Details
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Booking Dialog */}
      <Dialog open={showBookingForm} onOpenChange={setShowBookingForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Book {service.title}</DialogTitle>
          </DialogHeader>
          <BookingForm 
            service={service} 
            onSuccess={() => setShowBookingForm(false)} 
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
