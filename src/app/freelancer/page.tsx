import { FreelancerListings } from "@/components/freelancer-listings";
import { SectionHeading } from "@/components/section-heading";
import { getJobs, getStudios } from "@/lib/data";

export default async function FreelancerPage() {
  const [jobs, studios] = await Promise.all([getJobs(), getStudios()]);

  return (
    <div className="space-y-8">
      <SectionHeading
        title="Freelance Projects"
        description="Studios are actively looking for camera operators, drone pilots, and creators. Browse listings and respond quickly."
      />
      <FreelancerListings jobs={jobs} studios={studios} />
    </div>
  );
}
