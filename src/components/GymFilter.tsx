"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useState } from "react";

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
    <Card className={`p-4`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Filter Gyms</h3>
        <Button variant="ghost" size="sm">
          Clear All
        </Button>
      </div>

      <div className="space-y-4">
        {/* Search */}
        <div>
          <label className="text-sm font-medium mb-2 block">Search</label>
          <Input placeholder="Search gym name or location..." />
        </div>

        {/* Sort By */}
        <div>
          <label className="text-sm font-medium mb-2 block">Sort By</label>
          <Select>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="distance">Distance</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="name">Name</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rating Filter */}
        <div>
          <label className="text-sm font-medium mb-2 block">Minimum Rating</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Any rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="4.5">4.5+ stars</SelectItem>
              <SelectItem value="4.0">4.0+ stars</SelectItem>
              <SelectItem value="3.5">3.5+ stars</SelectItem>
              <SelectItem value="3.0">3.0+ stars</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Distance Filter */}
        <div>
          <label className="text-sm font-medium mb-2 block">Distance</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Any distance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">Within 5km</SelectItem>
              <SelectItem value="10">Within 10km</SelectItem>
              <SelectItem value="20">Within 20km</SelectItem>
              <SelectItem value="50">Within 50km</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Features */}
        <div>
          <label className="text-sm font-medium mb-2 block">Features</label>
          <div className="grid grid-cols-2 gap-2">
            {CLIMBING_FEATURES.map((feature) => (
              <Button key={feature} size="sm" className="text-xs justify-start h-8">
                {feature}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default GymFilter;
