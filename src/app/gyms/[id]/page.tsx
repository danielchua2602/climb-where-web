"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

interface GymDetailPageProps {
  params: {
    id: string;
  };
}

export default function GymDetailPage({ params }: GymDetailPageProps) {
  const { id } = params;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/gyms">
          <Button variant="ghost" className="mb-4">
            ← Back to Gyms
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Gym Details</h1>
        <p className="text-muted-foreground">Gym ID: {id}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Gym Information</h2>
          <div className="space-y-2">
            <p>
              <strong>Name:</strong> Loading...
            </p>
            <p>
              <strong>Address:</strong> Loading...
            </p>
            <p>
              <strong>Phone:</strong> Loading...
            </p>
            <p>
              <strong>Website:</strong> Loading...
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Features</h2>
          <div className="space-y-2">
            <p>Loading gym features...</p>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-6">
        <h2 className="text-xl font-semibold mb-4">Map</h2>
        <div className="bg-muted h-64 rounded-lg flex items-center justify-center">
          <p className="text-muted-foreground">Map will be rendered here</p>
        </div>
      </Card>
    </div>
  );
}
