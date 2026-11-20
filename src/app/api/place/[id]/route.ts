import { type NextRequest, NextResponse } from "next/server";

interface PlaceParams {
  id: string;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: PlaceParams },
) {
  try {
    const { id } = params;

    // TODO: Implement Google Places API caching logic
    // This will cache Google Places API responses for better performance

    const mockGymData = {
      id,
      name: `Climbing Gym ${id}`,
      address: "123 Main Street, Singapore",
      phone: "+65 1234 5678",
      website: "https://example-gym.com",
      rating: 4.5,
      photos: [],
      reviews: [],
      hours: {
        monday: "9:00 AM - 10:00 PM",
        tuesday: "9:00 AM - 10:00 PM",
        wednesday: "9:00 AM - 10:00 PM",
        thursday: "9:00 AM - 10:00 PM",
        friday: "9:00 AM - 11:00 PM",
        saturday: "8:00 AM - 11:00 PM",
        sunday: "8:00 AM - 9:00 PM",
      },
    };

    return NextResponse.json(mockGymData);
  } catch (error) {
    console.error("Error fetching place data:", error);
    return NextResponse.json(
      { error: "Failed to fetch place data" },
      { status: 500 },
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: PlaceParams },
) {
  try {
    const { id } = params;
    const body = await request.json();

    // TODO: Implement cache invalidation or update logic

    return NextResponse.json({
      message: "Place data updated",
      id,
      ...body,
    });
  } catch (error) {
    console.error("Error updating place data:", error);
    return NextResponse.json(
      { error: "Failed to update place data" },
      { status: 500 },
    );
  }
}
