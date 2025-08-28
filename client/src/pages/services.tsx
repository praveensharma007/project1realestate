import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Wrench, Zap, Heart, ShoppingCart, Car, Briefcase } from "lucide-react";
import ServiceCard from "@/components/service-card";

const serviceCategories = [
  { id: 'plumbing', name: 'Plumbing', icon: Wrench, color: 'bg-blue-500' },
  { id: 'electrical', name: 'Electrical', icon: Zap, color: 'bg-yellow-500' },
  { id: 'healthcare', name: 'Healthcare', icon: Heart, color: 'bg-red-500' },
  { id: 'grocery', name: 'Grocery Delivery', icon: ShoppingCart, color: 'bg-green-500' },
  { id: 'transportation', name: 'Transportation', icon: Car, color: 'bg-purple-500' },
  { id: 'concierge', name: 'Concierge', icon: Briefcase, color: 'bg-gray-500' },
];

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: services, isLoading } = useQuery({
    queryKey: ["/api/services"],
  });

  const filteredServices = services?.filter(service => {
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }) || [];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Premium Services</h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Access a comprehensive range of lifestyle services to make your daily life effortless
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Service Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Service Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {serviceCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-4 rounded-xl border transition-all hover:shadow-md ${
                    selectedCategory === category.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-card hover:bg-accent'
                  }`}
                  data-testid={`category-${category.id}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${category.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-center">{category.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-services"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[180px]" data-testid="select-category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {serviceCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              variant={selectedCategory === "all" ? "outline" : "default"}
              onClick={() => setSelectedCategory("all")}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {selectedCategory === "all" 
                ? "All Services" 
                : `${serviceCategories.find(c => c.id === selectedCategory)?.name} Services`}
            </h2>
            <Badge variant="outline" data-testid="text-services-count">
              {filteredServices.length} services found
            </Badge>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading services...</p>
            </div>
          ) : filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No services found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery ? 
                  `No services match "${searchQuery}" in the selected category.` :
                  "No services available in the selected category."
                }
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                data-testid="button-reset-search"
              >
                Reset Search
              </Button>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <Card>
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Are you a service provider?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our platform and connect with customers who need your expertise. 
              Grow your business with our premium service provider dashboard.
            </p>
            <Button data-testid="button-join-as-provider">
              Join as Service Provider
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
