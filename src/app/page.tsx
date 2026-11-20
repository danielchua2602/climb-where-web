"use client";

import GymCard from "@/components/gym/GymCard";
import GymFilter from "@/components/gym/GymFilter";
import GymMap from "@/components/gym/GymMap";
import type { Gym } from "@/types/gym";

const MOCK_GYMS: Gym[] = [
  {
    id: "1",
    name: "Fit Bloc",
    logo: "/icons/fitbloc-logo-32x32.png",
    address: "87 Science Park Dr, #03-02 The Oasis, Singapore 118260",
    website: "https://fitbloc.com/",
    lat: 1.2881031053822485,
    lng: 103.79046457790966,
    rating: 4.7,
  },
  {
    id: "2",
    name: "Boulder+",
    logo: "/icons/boulder-plus.png",
    address: "48 Boon Lay Wy, #04-01 THE CHEVRONS, Singapore 609961",
    website: "https://boulderplusclimbing.com/",
    lat: 1.33978825010739,
    lng: 103.75000136612199,
    rating: 4.7,
  },
];

const Home = () => {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <GymFilter />
      {/* <GymMap gymList={MOCK_GYMS} /> */}
    </div>
  );
};

export default Home;
