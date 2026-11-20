"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function GymsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-bold text-3xl">Climbing Gyms</h1>
        <Button variant="outline">Filter Gyms</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Gym cards will be rendered here */}
        <Card className="p-4">
          <h3 className="mb-2 font-semibold">Loading gyms...</h3>
          <p className="text-muted-foreground text-sm">
            Fetching climbing gym data...
          </p>
        </Card>
      </div>
    </div>
  );
}
