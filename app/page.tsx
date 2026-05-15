import { CurrentRead } from "@/components/home/CurrentRead";
import { Hero } from "@/components/home/Hero";
import { Insights } from "@/components/home/Insights";
import { LensCards } from "@/components/home/LensCards";
import { ProjectSnapshot } from "@/components/home/ProjectSnapshot";
import { StageHeatStrip } from "@/components/home/StageHeatStrip";
import { UpdateLog } from "@/components/home/UpdateLog";
import { WatchPoints } from "@/components/home/WatchPoints";

export default function Home() {
  return (
    <main className="text-zinc-900">
      <Hero />
      <CurrentRead />
      <LensCards />
      <StageHeatStrip />
      <Insights />
      <WatchPoints />
      <ProjectSnapshot />
      <UpdateLog />
    </main>
  );
}
