import type { Metadata } from "next";
import { ResourcesClient } from "@/components/app/resources-client";
import { getResources, getResourceCategories } from "@/lib/data";

export const metadata: Metadata = { title: "Resource Library" };

export default async function AppResourcesPage() {
  const resources = getResources();
  const categories = getResourceCategories();

  return <ResourcesClient resources={resources} categories={categories} />;
}
