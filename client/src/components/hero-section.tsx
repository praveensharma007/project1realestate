import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MapPin, Search } from "lucide-react";

export default function HeroSection() {
  const [, setLocation] = useLocation();
  const [searchData, setSearchData] = useState({
    location: "",
    propertyType: "",
    priceRange: "",
  });

  const handleSearch = () => {
    // Build query parameters
    const params = new URLSearchParams();
    if (searchData.location) params.set("city", searchData.location);
    if (searchData.propertyType) params.set("propertyType", searchData.propertyType);
    
    // Handle price range
    if (searchData.priceRange) {
      const [min, max] = searchData.priceRange.split("-").map(p => p.replace(/[^0-9]/g, ""));
      if (min) params.set("minPrice", min);
      if (max) params.set("maxPrice", max);
    }

    // Navigate to properties page with search params
    setLocation(`/?${params.toString()}`);
  };

  return (
    <section className="hero-gradient text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Premium Real Estate &<br />
            <span className="text-accent-foreground">Lifestyle Services</span>
          </h1>
          <p className="text-xl lg:text-2xl mb-12 text-primary-foreground/90 max-w-3xl mx-auto">
            Discover exceptional properties and access premium services including plumbing, electrical, healthcare, grocery delivery, and transportation - all in one platform.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-card rounded-2xl p-6 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-1">
                <Label className="block text-sm font-medium text-muted-foreground mb-2">
                  Location
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter city or neighborhood"
                    value={searchData.location}
                    onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                    className="pl-10"
                    data-testid="input-location-search"
                  />
                </div>
              </div>

              <div className="lg:col-span-1">
                <Label className="block text-sm font-medium text-muted-foreground mb-2">
                  Property Type
                </Label>
                <Select
                  value={searchData.propertyType}
                  onValueChange={(value) => setSearchData({ ...searchData, propertyType: value })}
                >
                  <SelectTrigger data-testid="select-property-type">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-1">
                <Label className="block text-sm font-medium text-muted-foreground mb-2">
                  Price Range
                </Label>
                <Select
                  value={searchData.priceRange}
                  onValueChange={(value) => setSearchData({ ...searchData, priceRange: value })}
                >
                  <SelectTrigger data-testid="select-price-range">
                    <SelectValue placeholder="Any Price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Price</SelectItem>
                    <SelectItem value="0-500000">$0 - $500k</SelectItem>
                    <SelectItem value="500000-1000000">$500k - $1M</SelectItem>
                    <SelectItem value="1000000-2000000">$1M - $2M</SelectItem>
                    <SelectItem value="2000000-">$2M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-1">
                <Label className="block text-sm font-medium text-muted-foreground mb-2">
                  &nbsp;
                </Label>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-6"
                  onClick={handleSearch}
                  data-testid="button-search-properties"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search Properties
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
