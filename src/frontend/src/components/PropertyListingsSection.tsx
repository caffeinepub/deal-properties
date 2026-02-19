import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Maximize2, IndianRupee, Home } from 'lucide-react';
import { useGetProperties } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function PropertyListingsSection() {
  const { data: properties, isLoading, isError } = useGetProperties();

  const formatPrice = (price: bigint) => {
    const priceNum = Number(price);
    if (priceNum >= 10000000) {
      return `${(priceNum / 10000000).toFixed(2)} Cr`;
    } else if (priceNum >= 100000) {
      return `${(priceNum / 100000).toFixed(2)} Lac`;
    }
    return priceNum.toLocaleString('en-IN');
  };

  return (
    <section id="properties" className="py-20 md:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Featured <span className="text-primary">Properties</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Discover our handpicked selection of premium properties in <span className="font-semibold text-primary">Virar and surrounding areas</span>
          </p>
        </div>

        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-64 w-full" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {isError && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Unable to load properties. Please try again later.</p>
          </div>
        )}

        {!isLoading && !isError && properties && properties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No properties available at the moment. Check back soon!</p>
          </div>
        )}

        {!isLoading && !isError && properties && properties.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {properties.map((property, index) => (
              <Card key={index} className="overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group">
                <div className="relative overflow-hidden h-64 bg-muted">
                  <img
                    src="/assets/generated/property-placeholder.dim_800x600.png"
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground font-semibold px-3 py-1">
                      {property.propertyType}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors">
                    {property.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    <span className="line-clamp-1">{property.location}</span>
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {property.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                        <Maximize2 className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Carpet Area</p>
                        <p className="font-semibold">{property.carpetArea} sq.ft</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                        <IndianRupee className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Price</p>
                        <p className="font-semibold">₹{formatPrice(property.price)}</p>
                      </div>
                    </div>
                  </div>

                  {property.amenities && property.amenities.length > 0 && (
                    <div className="pt-2">
                      <p className="text-xs text-muted-foreground mb-2">Amenities:</p>
                      <div className="flex flex-wrap gap-2">
                        {property.amenities.slice(0, 3).map((amenity, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                        {property.amenities.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{property.amenities.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>

                <CardFooter>
                  <Button className="w-full font-semibold group-hover:bg-primary/90" size="lg">
                    <Home className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
