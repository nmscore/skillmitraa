import { useState, useEffect } from 'react';
import { Offer, FilterOptions } from '../lib/types';
import { api } from '../lib/api';
import { OfferCard } from '../components/OfferCard';
import { FilterBar } from '../components/FilterBar';
import { DetailDialog } from '../components/DetailDialog';
import { Skeleton } from '../components/ui/skeleton';
import { Alert, AlertDescription } from '../components/ui/alert';
import { AlertCircle } from 'lucide-react';

export function Offers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    loadOffers();
  }, [filters]);

  const loadOffers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getOffers(filters);
      setOffers(data);
    } catch (err) {
      setError('Failed to load offers. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOfferClick = (offer: Offer) => {
    setSelectedOffer(offer);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 rounded-2xl blur-2xl" />
        <h1 className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Available Skills & Services</h1>
        <p className="text-muted-foreground mt-2">
          Browse skilled individuals offering their services in your area
        </p>
      </div>

      {/* Filters */}
      <FilterBar
        onFilterChange={setFilters}
        placeholder="Search by skill, name, or description..."
      />

      {/* Error State */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-48 w-full" />
            </div>
          ))}
        </div>
      )}

      {/* Offers Grid */}
      {!loading && offers.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              onClick={() => handleOfferClick(offer)}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && offers.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center size-16 rounded-full bg-muted mb-4">
            <AlertCircle className="size-8 text-muted-foreground" />
          </div>
          <h3>No offers found</h3>
          <p className="text-muted-foreground mt-2">
            Try adjusting your filters or check back later for new offers
          </p>
        </div>
      )}

      {/* Detail Dialog */}
      <DetailDialog
        item={selectedOffer}
        type="offer"
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}