"use client";

import { useMemo, useState } from "react";
import { FilterBar } from "@/components/filter-bar";
import { JobCard } from "@/components/job-card";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import type { JobPost, StudioProfile } from "@/types/marketplace";

interface FreelancerListingsProps {
  jobs: JobPost[];
  studios: StudioProfile[];
}

export function FreelancerListings({ jobs, studios }: FreelancerListingsProps) {
  const [query, setQuery] = useState("");

  const studioMap = useMemo(() => {
    return new Map(studios.map((studio) => [studio.id, studio]));
  }, [studios]);

  const filteredJobs = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return jobs;
    }

    return jobs.filter((job) => {
      const studio = studioMap.get(job.studioId);
      return [
        job.title,
        job.category,
        job.location,
        job.summary,
        ...(studio ? [studio.name, studio.city] : []),
        ...job.skills,
      ]
        .join(" ")
        .toLowerCase()
        .includes(trimmed);
    });
  }, [jobs, query, studioMap]);

  return (
    <section className="space-y-5">
      <FilterBar query={query} onQueryChange={setQuery} />
      <StaggerContainer
        className="grid gap-4 md:grid-cols-2"
        stagger={0.08}
        key={query}
      >
        {filteredJobs.map((job) => {
          const studio = studioMap.get(job.studioId);
          if (!studio) {
            return null;
          }

          return (
            <StaggerItem key={job.id}>
              <JobCard job={job} studio={studio} />
            </StaggerItem>
          );
        })}
      </StaggerContainer>
      {filteredJobs.length === 0 ? (
        <p className="rounded-xl border border-sky-200 bg-white p-4 text-sm text-slate-600">
          No projects found for this search.
        </p>
      ) : null}
    </section>
  );
}
