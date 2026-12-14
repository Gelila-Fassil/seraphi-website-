import { preload } from "react-dom";
import { Associations } from "@/components/Associations";
import { Hero } from "@/components/Hero";
import { HomePathways } from "@/components/HomePathways";
import { Principle } from "@/components/Principle";
import { Welcome } from "@/components/Welcome";
import { getHeroFrames } from "@/lib/supabaseFrames";

export default async function Home() {
  const frames = await getHeroFrames();
  if (frames[0]) {
    preload(frames[0], { as: "image" });
  }

  return (
    <main>
      <Hero frames={frames} />
      <Welcome />
      <Associations />
      <Principle />
      <HomePathways />
    </main>
  );
}
