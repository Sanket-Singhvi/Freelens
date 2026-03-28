"use client";

import { useMemo, useState } from "react";
import { FilterBar } from "@/components/filter-bar";
import { ProductCard } from "@/components/product-card";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import type { StudioProduct, StudioProfile } from "@/types/marketplace";

interface StudioProductsListProps {
  products: StudioProduct[];
  studios: StudioProfile[];
}

export function StudioProductsList({
  products,
  studios,
}: StudioProductsListProps) {
  const [query, setQuery] = useState("");

  const studioMap = useMemo(() => {
    return new Map(studios.map((studio) => [studio.id, studio]));
  }, [studios]);

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return products;
    }

    return products.filter((product) => {
      const studio = studioMap.get(product.studioId);
      return [
        product.name,
        product.category,
        product.description,
        product.condition,
        ...(studio ? [studio.name, studio.city] : []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(trimmed);
    });
  }, [products, query, studioMap]);

  return (
    <section className="space-y-5">
      <FilterBar query={query} onQueryChange={setQuery} />
      <StaggerContainer
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.07}
        key={query}
      >
        {filteredProducts.map((product) => {
          const studio = studioMap.get(product.studioId);
          if (!studio) {
            return null;
          }

          return (
            <StaggerItem key={product.id}>
              <ProductCard product={product} studio={studio} />
            </StaggerItem>
          );
        })}
      </StaggerContainer>
      {filteredProducts.length === 0 ? (
        <p className="rounded-xl border border-sky-200 bg-white p-4 text-sm text-slate-600">
          No products match this search.
        </p>
      ) : null}
    </section>
  );
}
