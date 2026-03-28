"use client";

import { useMemo, useState } from "react";
import { FilterBar } from "@/components/filter-bar";
import { RentCard } from "@/components/rent-card";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import type { RentItem, StudioProfile } from "@/types/marketplace";

interface RentListingsProps {
  items: RentItem[];
  studios: StudioProfile[];
}

export function RentListings({ items, studios }: RentListingsProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const studioMap = useMemo(() => {
    return new Map(studios.map((studio) => [studio.id, studio]));
  }, [studios]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    return items.filter((item) => {
      const studio = studioMap.get(item.studioId);
      const matchesQuery =
        !trimmed ||
        [
          item.itemName,
          item.category,
          item.city,
          ...(studio ? [studio.name] : []),
          ...item.features,
        ]
          .join(" ")
          .toLowerCase()
          .includes(trimmed);

      const matchesStatus =
        status === "All" ||
        (status === "Available" ? item.available : !item.available);

      return matchesQuery && matchesStatus;
    });
  }, [items, query, status, studioMap]);

  return (
    <section className="space-y-5">
      <FilterBar
        query={query}
        onQueryChange={setQuery}
        status={status}
        onStatusChange={setStatus}
        statusOptions={["All", "Available", "Booked"]}
      />
      <StaggerContainer
        className="grid gap-4 md:grid-cols-2"
        stagger={0.08}
        key={`${query}-${status}`}
      >
        {filteredItems.map((item) => {
          const studio = studioMap.get(item.studioId);
          if (!studio) {
            return null;
          }

          return (
            <StaggerItem key={item.id}>
              <RentCard item={item} studio={studio} />
            </StaggerItem>
          );
        })}
      </StaggerContainer>
      {filteredItems.length === 0 ? (
        <p className="rounded-xl border border-sky-200 bg-white p-4 text-sm text-slate-600">
          No rent items match your filters.
        </p>
      ) : null}
    </section>
  );
}
