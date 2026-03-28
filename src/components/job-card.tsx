import { formatDate, formatInr } from "@/lib/format";
import type { JobPost, StudioProfile } from "@/types/marketplace";
import { Badge } from "@/components/badge";
import { CameraHoverOverlay } from "@/components/camera-hover-overlay";
import { RespondButton } from "@/components/respond-button";

interface JobCardProps {
  job: JobPost;
  studio: StudioProfile;
}

export function JobCard({ job, studio }: JobCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-sky-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{job.category}</Badge>
          <Badge>{studio.city}</Badge>
        </div>
        <h2 className="mt-3 text-xl font-semibold text-slate-900">
          {job.title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{studio.name}</p>
        <p className="mt-3 text-sm leading-6 text-slate-700">{job.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-700"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            {formatDate(job.date)} • {formatInr(job.budgetInr)}
          </p>
          <RespondButton />
        </div>
      </div>
      <CameraHoverOverlay />
    </article>
  );
}
