import { ListProductForm } from "@/components/list-product-form";
import { SectionHeading } from "@/components/section-heading";
import { StudioProductsList } from "@/components/studio-products-list";
import { getStudioProducts, getStudios } from "@/lib/data";

export default async function StudioPage() {
  const [products, studios] = await Promise.all([getStudioProducts(), getStudios()]);

  return (
    <div className="space-y-8">
      <SectionHeading
        title="Studio Products"
        description="Showcase camera, gimbal, drone, lens, and lighting inventory so freelancers can discover and rent your gear."
      />
      <ListProductForm />
      <StudioProductsList products={products} studios={studios} />
    </div>
  );
}
