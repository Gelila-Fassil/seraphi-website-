import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Projects } from "@/components/Projects";
import { projects, type Project } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((project) => ({ country: project.id }));
}

function isProjectCountry(value: string): value is Project["id"] {
  return projects.some((project) => project.id === value);
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[country]">): Promise<Metadata> {
  const { country } = await params;
  const project = projects.find((item) => item.id === country);
  if (!project) return { title: "Projects" };
  return {
    title: `${project.country} — Projects`,
    description: `${project.title} (${project.place}) — ${project.industry}.`,
  };
}

export default async function CountryProjectPage({
  params,
}: PageProps<"/projects/[country]">) {
  const { country } = await params;
  if (!isProjectCountry(country)) {
    notFound();
  }

  return (
    <main className="pt-20">
      <Projects key={country} initialCountry={country} />
    </main>
  );
}
