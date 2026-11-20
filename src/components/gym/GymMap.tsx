"use client";

import Image from "next/image";
import ReactMapGL, { Marker } from "react-map-gl/maplibre";
import type { Gym } from "@/types/gym";
import GymMapHoverCard from "./GymMapHoverCard";

const GymMap = ({ gymList }: { gymList: Gym[] }) => {
  return (
    <div className="relative min-h-[400px] w-full">
      <ReactMapGL
        initialViewState={{
          longitude: 103.818,
          latitude: 1.363,
          zoom: 11,
        }}
        style={{ borderRadius: "0.5rem" }}
        maxBounds={[103.59, 1.234, 104.04, 1.4804]}
        mapStyle="https://www.onemap.gov.sg/maps/json/raster/mbstyle/GreyLite.json"
      >
        {gymList.map((gym) => (
          <Marker
            key={gym.id}
            longitude={gym.lng}
            latitude={gym.lat}
            children={<GymMapHoverCard gym={gym} />}
            anchor="center"
          />
        ))}
      </ReactMapGL>
      <div className="absolute bottom-2 left-2 flex items-center rounded-xl bg-white bg-opacity-80 px-2 py-1 text-xs">
        <Image
          src="https://www.onemap.gov.sg/web-assets/images/logo/om_logo.png"
          alt="OneMap Logo"
          width={20}
          height={20}
        />
        &nbsp;
        <a
          href="https://www.onemap.gov.sg/"
          target="_blank"
          rel="noopener noreferrer"
        >
          OneMap
        </a>
        &nbsp;&copy;&nbsp;contributors&nbsp;&#124;&nbsp;
        <a
          href="https://www.sla.gov.sg/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Singapore Land Authority
        </a>
      </div>
    </div>
  );
};

export default GymMap;

// Singapore map bounds reference:
// 1.3630691535423356, 103.81823232117443 center
// 1.4804813246704018, 103.81165557451449 top
// 1.3575667980410648, 104.03993827249919 right
// 1.3175281161968868, 103.59859172306209 left
// 1.234846223673069, 103.83188062056401 bottom
