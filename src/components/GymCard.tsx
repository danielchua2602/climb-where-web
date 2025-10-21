"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Gym {
  id: string;
  name: string;
  address: string;
  rating: number;
  distance?: number;
  image?: string;
  features?: string[];
}

interface GymCardProps {
  gym: Gym;
}

const GymCard = ({ gym }: GymCardProps) => {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="aspect-video bg-muted rounded-md mb-3 flex items-center justify-center">
        {gym.image ? (
          <img src={gym.image} alt={gym.name} className="w-full h-full object-cover rounded-md" />
        ) : (
          <span className="text-muted-foreground">No image</span>
        )}
      </div>

      <h3 className="font-semibold text-lg mb-2">{gym.name}</h3>
      <p className="text-sm text-muted-foreground mb-2">{gym.address}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">★ {gym.rating}</span>
          {gym.distance && <span className="text-sm text-muted-foreground">{gym.distance}km away</span>}
        </div>
      </div>

      {gym.features && gym.features.length > 0 && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {gym.features.slice(0, 3).map((feature, index) => (
              <span key={index} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md">
                {feature}
              </span>
            ))}
            {gym.features.length > 3 && (
              <span className="px-2 py-1 text-xs text-muted-foreground">+{gym.features.length - 3} more</span>
            )}
          </div>
        </div>
      )}

      <Link href={`/gyms/${gym.id}`}>
        <Button className="w-full" variant="outline">
          View Details
        </Button>
      </Link>
    </Card>
  );
};

export default GymCard;
