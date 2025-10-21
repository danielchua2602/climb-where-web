"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function GymsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Climbing Gyms</h1>
        <Button variant="outline">Filter Gyms</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Gym cards will be rendered here */}
        <Card className="p-4">
          <h3 className="font-semibold mb-2">Loading gyms...</h3>
          <p className="text-sm text-muted-foreground">Fetching climbing gym data...</p>
        </Card>
      </div>
    </div>
  );
}
