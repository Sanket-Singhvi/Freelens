import { RentListings } from "@/components/rent-listings";
import { SectionHeading } from "@/components/section-heading";
import { getRentItems, getStudios } from "@/lib/data";

export default async function RentPage() {
  const [items, studios] = await Promise.all([getRentItems(), getStudios()]);

  return (
    <div className="space-y-8">
      <SectionHeading
        title="Rent Marketplace"
        description="Browse available production gear across studios, compare rates, and send rental requests."
      />
      <RentListings items={items} studios={studios} />
    </div>
  );
}
