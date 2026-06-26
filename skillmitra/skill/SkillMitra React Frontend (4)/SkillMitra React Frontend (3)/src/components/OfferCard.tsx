import { Offer } from '../lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Star } from 'lucide-react';

interface OfferCardProps {
  offer: Offer;
  onClick: () => void;
}

export function OfferCard({ offer, onClick }: OfferCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all hover:border-primary/50 hover:shadow-primary/20"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="line-clamp-1 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{offer.skill}</CardTitle>
            <CardDescription className="mt-1">{offer.userName}</CardDescription>
          </div>
          {offer.rating && (
            <Badge variant="secondary" className="gap-1 shrink-0 bg-gradient-to-r from-secondary/20 to-primary/20 border-secondary/30">
              <Star className="size-3 fill-secondary text-secondary" />
              {offer.rating.toFixed(1)}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-4 text-accent" />
            <span>{offer.village}</span>
          </div>
          <p className="line-clamp-2">{offer.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}