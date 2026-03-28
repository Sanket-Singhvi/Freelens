import type { RentItem, StudioProfile } from "@/types/marketplace";
import { formatInr } from "@/lib/format";
import { Badge } from "@/components/badge";
import { CameraHoverOverlay } from "@/components/camera-hover-overlay";

interface RentCardProps {
  item: RentItem;
  studio: StudioProfile;
}

export function RentCard({ item, studio }: RentCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-sky-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge>{item.category}</Badge>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              item.available
                ? "bg-emerald-100 text-emerald-700"
                : "bg-sky-100 text-sky-700"
            }`}
          >
            {item.available ? "Available" : "Currently Booked"}
          </span>
        </div>
        <h2 className="mt-3 text-xl font-semibold text-slate-900">
          {item.itemName}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {studio.name} • {item.city}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.features.map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-700"
            >
              {feature}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-700">
            {formatInr(item.dayRateInr)}/day • Deposit{" "}
            {formatInr(item.depositInr)}
          </p>
          <button
            type="button"
            className="w-full rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 sm:w-auto"
          >
            Request Rent
          </button>
        </div>
      </div>
      <CameraHoverOverlay />
    </article>
  );
}
