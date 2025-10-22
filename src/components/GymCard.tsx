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
    <Card className="p-3 gap-2 hover:shadow-md transition-shadow">
      <div className="aspect-video bg-muted rounded-sm flex items-center justify-center h-24">
        {gym.image ? (
          <img src={gym.image} alt={gym.name} className="w-full h-full object-cover rounded-sm" />
        ) : (
          <span className="text-muted-foreground text-xs">No image</span>
        )}
      </div>

      <h3 className="font-semibold text-base">{gym.name}</h3>
      <p className="text-xs text-muted-foreground line-clamp-1">{gym.address}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className="text-xs font-medium">★ {gym.rating}</span>
          {gym.distance && <span className="text-xs text-muted-foreground">{gym.distance}km</span>}
        </div>
      </div>

      {gym.features && gym.features.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {gym.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="px-1.5 py-0.5 bg-secondary text-secondary-foreground text-xs rounded">
              {feature}
            </span>
          ))}
          {gym.features.length > 2 && (
            <span className="px-1.5 py-0.5 text-xs text-muted-foreground">+{gym.features.length - 2}</span>
          )}
        </div>
      )}

      <Link href={`/gyms/${gym.id}`}>
        <Button className="w-full h-8 text-xs" variant="outline">
          View Details
        </Button>
      </Link>
    </Card>
  );
};

export default GymCard;
