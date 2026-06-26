import { Request } from '../lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { MapPin } from 'lucide-react';

interface RequestCardProps {
  request: Request;
  onClick: () => void;
}

export function RequestCard({ request, onClick }: RequestCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all hover:border-accent/50 hover:shadow-accent/20"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="line-clamp-1 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">{request.service}</CardTitle>
        <CardDescription>{request.userName}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-4 text-secondary" />
            <span>{request.village}</span>
          </div>
          <p className="line-clamp-2">{request.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}