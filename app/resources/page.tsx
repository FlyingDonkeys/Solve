import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { fetchPracticeResources } from "@/lib/resource-data";
import { RequireLogin } from "@/components/pages/RequireLogin";
import { RequireAccess } from "@/components/pages/RequireAccess";
import { ErrorPage } from "@/components/ErrorPage";
import { ResourceList } from "@/components/sections/ResourceList";
import { adminClient } from "@/lib/supabase/client";

export const metadata: Metadata = {
  title: "Resources | Solve",
  description: "Browse and download H2 Mathematics practice papers.",
};

export default async function ResourcesPage({ searchParams }: PageProps<"/resources">) {
  if ((await searchParams).auth_error === "1") return <ErrorPage />;
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    return <RequireLogin path="/resources" reason="Sign in to browse practice papers, view them online, and download a copy to work through at your own pace." />;
  }

  // Check if the user is restricted, guaranteed unique
  const { data } = await adminClient.from("profiles").select("*").eq("id", user.id).single()
  if (data && data.is_restricted) {
    return (
      <RequireAccess />
    )
  }

  const resources = await fetchPracticeResources();
  return <ResourceList resources={resources} />;
}
