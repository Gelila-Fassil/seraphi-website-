import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected humanitarian and organisational systems work across Kenya, Uganda, and Somalia.",
};

export default function ProjectsPage() {
  return (
    <main className="pt-20">
      <Projects />
    </main>
  );
}
