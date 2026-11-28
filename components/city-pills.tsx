import Link from "next/link";
import { cities } from "../content/locations";
import { Icon } from "./ui/icon";

export function CityPills({ limit }: { limit?: number }) {
  return (
    <div className="flex flex-wrap gap-3">
      {(limit ? cities.slice(0, limit) : cities).map((city) => (
        <Link key={city.slug} href={`/locations/${city.slug}`} className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-teal-900 transition hover:border-teal-700 hover:bg-teal-700 hover:text-white">
          <Icon name="map" className="size-4 text-teal-600 group-hover:text-mint-100" />{city.name}<Icon name="arrow" className="size-3.5 opacity-60" />
        </Link>
      ))}
    </div>
  );
}
