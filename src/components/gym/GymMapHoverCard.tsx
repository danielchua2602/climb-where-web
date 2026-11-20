import Image from "next/image";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import type { Gym } from "@/types/gym";

interface GymMapHoverCardProps {
  gym: Gym;
}

const GymMapHoverCard = ({ gym }: GymMapHoverCardProps) => {
  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger asChild>
        {/* <Button variant="secondary" size="sm" className="h-auto p-1 border-0 text-xs rounded-xs">
          {gym.name}
        </Button> */}
        <div className="h-8 max-w-20 overflow-hidden rounded-xs bg-primary">
          <Image
            className="h-full w-full cursor-default object-contain"
            src={gym.logo}
            alt={gym.name}
            height={32}
            width={80}
          />
        </div>
      </HoverCardTrigger>
      <HoverCardContent className="w-100" side="top" sideOffset={6}>
        <div className="flex justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-semibold text-sm">{gym.name}</h4>
            <p className="text-sm">More details about the gym</p>
            <div className="text-muted-foreground text-xs">
              Joined December 2021
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};

export default GymMapHoverCard;
