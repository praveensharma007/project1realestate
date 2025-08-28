import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, DollarSign, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Service } from "@shared/schema";

const bookingSchema = z.object({
  scheduledDate: z.string().min(1, "Please select a date and time"),
  notes: z.string().optional(),
});

interface BookingFormProps {
  service: Service;
  onSuccess?: () => void;
}

export default function BookingForm({ service, onSuccess }: BookingFormProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      scheduledDate: "",
      notes: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: z.infer<typeof bookingSchema>) => {
      const bookingData = {
        serviceId: service.id,
        providerId: service.providerId,
        scheduledDate: new Date(data.scheduledDate).toISOString(),
        totalAmount: service.price,
        notes: data.notes || undefined,
      };

      const response = await apiRequest("POST", "/api/bookings", bookingData);
      return await response.json();
    },
    onSuccess: (booking) => {
      toast({
        title: "Booking Confirmed!",
        description: `Your booking for ${service.title} has been submitted successfully.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      form.reset();
      onSuccess?.();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Booking Failed",
        description: "Failed to create booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof bookingSchema>) => {
    // Validate that the selected date is in the future
    const selectedDate = new Date(data.scheduledDate);
    const now = new Date();
    
    if (selectedDate <= now) {
      toast({
        title: "Invalid Date",
        description: "Please select a future date and time.",
        variant: "destructive",
      });
      return;
    }

    bookingMutation.mutate(data);
  };

  // Get minimum datetime (current time + 1 hour)
  const getMinDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1);
    return now.toISOString().slice(0, 16);
  };

  return (
    <div className="space-y-6">
      {/* Service Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <User className="h-5 w-5 mr-2" />
            Service Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold text-foreground" data-testid="booking-service-title">
              {service.title}
            </h3>
            <p className="text-sm text-muted-foreground capitalize">
              {service.category} Service
            </p>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-muted-foreground">
              <Clock className="h-4 w-4 mr-1" />
              <span data-testid="booking-service-duration">
                {service.duration ? `${service.duration} minutes` : 'Duration varies'}
              </span>
            </div>
            <div className="flex items-center font-semibold">
              <DollarSign className="h-4 w-4 text-primary mr-1" />
              <span className="text-primary text-lg" data-testid="booking-service-price">
                ${Number(service.price).toFixed(2)}
              </span>
            </div>
          </div>
          
          {service.description && (
            <p className="text-sm text-muted-foreground">
              {service.description}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Booking Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Calendar className="h-5 w-5 mr-2" />
            Schedule Your Service
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="scheduledDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Date & Time</FormLabel>
                    <FormControl>
                      <Input
                        type="datetime-local"
                        min={getMinDateTime()}
                        {...field}
                        data-testid="input-booking-datetime"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-muted-foreground">
                      Please select a date and time at least 1 hour from now
                    </p>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Any specific requirements or details about the service needed..."
                        className="min-h-[100px]"
                        {...field}
                        data-testid="textarea-booking-notes"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              {/* Booking Summary */}
              <div className="space-y-3">
                <h4 className="font-semibold">Booking Summary</h4>
                <div className="flex justify-between text-sm">
                  <span>Service Fee</span>
                  <span>${Number(service.price).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Platform Fee</span>
                  <span>$0.00</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total Amount</span>
                  <span className="text-primary" data-testid="booking-total-amount">
                    ${Number(service.price).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={onSuccess}
                  data-testid="button-cancel-booking"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={bookingMutation.isPending}
                  className="flex-1"
                  data-testid="button-confirm-booking"
                >
                  {bookingMutation.isPending ? "Booking..." : "Confirm Booking"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Terms */}
      <Card>
        <CardContent className="pt-6">
          <p className="text-xs text-muted-foreground">
            By confirming this booking, you agree to our{" "}
            <a href="/terms" className="text-primary hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </a>
            . You will receive a confirmation email with booking details and service provider contact information.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
