"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const CLIMBING_FEATURES = [
  "Bouldering",
  "Top Rope",
  "Lead Climbing",
  "Auto Belay",
  "Kids Area",
  "Gym Equipment",
  "Yoga Classes",
  "Cafe",
  "Gear Rental",
  "Shower Facilities",
];

const GymFilter = () => {
  return (
    <div className="flex min-h-[50px] flex-shrink-0 flex-col gap-2 bg-background p-4">
      <div className="flex items-center gap-2">
        <Input
          className="max-w-xs"
          placeholder="Search gym name or location..."
        />
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Regions</SelectItem>
            <SelectItem value="North">North</SelectItem>
            <SelectItem value="South">South</SelectItem>
            <SelectItem value="East">East</SelectItem>
            <SelectItem value="West">West</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Ratings</SelectItem>
            <SelectItem value="4.5">4.5+ stars</SelectItem>
            <SelectItem value="4.0">4.0+ stars</SelectItem>
            <SelectItem value="3.5">3.5+ stars</SelectItem>
            <SelectItem value="3.0">3.0+ stars</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Distance" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Distance</SelectItem>
            <SelectItem value="5">Within 5km</SelectItem>
            <SelectItem value="10">Within 10km</SelectItem>
            <SelectItem value="20">Within 20km</SelectItem>
          </SelectContent>
        </Select>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger className="flex h-9 items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm">
            Features
            <ChevronDown className="h-4 w-4 opacity-50" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {CLIMBING_FEATURES.map((feature) => (
              <DropdownMenuCheckboxItem key={feature}>
                {feature}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <span>chips</span>
          <span>chips</span>
        </div>
        <Button variant="ghost">Clear Filters</Button>
      </div>
    </div>
  );
};

export default GymFilter;
