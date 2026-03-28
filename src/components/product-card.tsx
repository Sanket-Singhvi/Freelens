import { formatInr } from "@/lib/format";
import type { StudioProduct, StudioProfile } from "@/types/marketplace";
import { Badge } from "@/components/badge";
import { CameraHoverOverlay } from "@/components/camera-hover-overlay";

interface ProductCardProps {
  product: StudioProduct;
  studio: StudioProfile;
}

export function ProductCard({ product, studio }: ProductCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-sky-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <Badge>{product.category}</Badge>
          <span className="rounded-full bg-sky-50 px-2 py-1 text-xs font-semibold text-sky-700">
            {product.condition}
          </span>
        </div>
        <h2 className="mt-3 text-xl font-semibold text-slate-900">
          {product.name}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{studio.name}</p>
        <p className="mt-3 text-sm text-slate-700">{product.description}</p>
        <div className="mt-4 flex items-center justify-between text-sm text-slate-700">
          <span>Qty: {product.quantity}</span>
          <span className="font-semibold text-sky-700">
            {formatInr(product.dayRateInr)}/day
          </span>
        </div>
      </div>
      <CameraHoverOverlay />
    </article>
  );
}
