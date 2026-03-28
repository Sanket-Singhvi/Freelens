import { jobs, rentItems, studioProducts, studios } from "@/lib/mock-data";

export async function getStudios() {
  return studios;
}

export async function getJobs() {
  return jobs;
}

export async function getStudioProducts() {
  return studioProducts;
}

export async function getRentItems() {
  return rentItems;
}
