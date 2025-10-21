"use client";

import GymCard from "@/components/GymCard";
import GymMap from "@/components/GymMap";
import GymFilter from "@/components/GymFilter";

const MOCK_GYMS = [
  {
    id: "1",
    name: "Boulder Movement Tai Seng",
    address: "100 Peck Seah Street, Singapore 079333",
    rating: 4.6,
    lat: 1.337,
    lng: 103.8887,
    distance: 2.3,
    features: ["Bouldering", "Top Rope", "Auto Belay", "Cafe", "Gear Rental"],
    image: "/gym-placeholder.jpg",
  },
  {
    id: "2",
    name: "Onsight Climbing Gym",
    address: "100E Pasir Ris Central, Singapore 519908",
    rating: 4.4,
    lat: 1.3728,
    lng: 103.9492,
    distance: 5.7,
    features: ["Bouldering", "Lead Climbing", "Kids Area", "Shower Facilities"],
    image: "/gym-placeholder.jpg",
  },
  {
    id: "3",
    name: "Climb Central",
    address: "511 Serangoon Road, Singapore 218154",
    rating: 4.5,
    lat: 1.3048,
    lng: 103.8318,
    distance: 1.8,
    features: ["Bouldering", "Top Rope", "Lead Climbing", "Yoga Classes", "Cafe"],
    image: "/gym-placeholder.jpg",
  },
];

const Home = () => {
  return (
    <div className="h-full flex flex-col lg:flex-row gap-4 p-4 justify-center items-start">
      <section className="flex-1 flex flex-col gap-4 w-full lg:max-w-lg">
        <GymMap />
        <GymFilter />
      </section>
      <section className="flex-1 flex flex-col min-h-0 w-full lg:max-w-lg">
        <h2 className="text-xl font-semibold mb-4 flex-shrink-0">Climbing Gyms ({MOCK_GYMS.length})</h2>
        <div className="flex-1 space-y-4 pr-2 max-h-96 lg:max-h-none">
          {MOCK_GYMS.map((gym) => (
            <GymCard key={gym.id} gym={gym} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
