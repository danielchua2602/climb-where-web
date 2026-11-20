"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
    <Card className="gap-2 p-3 transition-shadow hover:shadow-md">
      <div className="flex aspect-video h-24 items-center justify-center rounded-sm bg-muted">
        {gym.image ? (
          <img
            src={gym.image}
            alt={gym.name}
            className="h-full w-full rounded-sm object-cover"
          />
        ) : (
          <span className="text-muted-foreground text-xs">No image</span>
        )}
      </div>

      <h3 className="font-semibold text-base">{gym.name}</h3>
      <p className="line-clamp-1 text-muted-foreground text-xs">
        {gym.address}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className="font-medium text-xs">★ {gym.rating}</span>
          {gym.distance && (
            <span className="text-muted-foreground text-xs">
              {gym.distance}km
            </span>
          )}
        </div>
      </div>

      {gym.features && gym.features.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {gym.features.slice(0, 2).map((feature, index) => (
            <span
              key={index}
              className="rounded bg-secondary px-1.5 py-0.5 text-secondary-foreground text-xs"
            >
              {feature}
            </span>
          ))}
          {gym.features.length > 2 && (
            <span className="px-1.5 py-0.5 text-muted-foreground text-xs">
              +{gym.features.length - 2}
            </span>
          )}
        </div>
      )}

      <Link href={`/gyms/${gym.id}`}>
        <Button className="h-8 w-full text-xs" variant="default">
          View Details
        </Button>
      </Link>
    </Card>
  );
};

export default GymCard;
