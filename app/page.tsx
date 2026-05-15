import { ApplicationsPreview } from "@/components/home/ApplicationsPreview";
import { CurrentRead } from "@/components/home/CurrentRead";
import { Hero } from "@/components/home/Hero";
import { KeyFindings } from "@/components/home/KeyFindings";
import { MethodologyPreview } from "@/components/home/MethodologyPreview";
import { ProjectSnapshot } from "@/components/home/ProjectSnapshot";
import { StageHeatStrip } from "@/components/home/StageHeatStrip";
import { UpdateLog } from "@/components/home/UpdateLog";
import { WorkforcePreview } from "@/components/home/WorkforcePreview";

export default function Home() {
  return (
    <main className="text-zinc-900">
      <Hero />
      <CurrentRead />
      <KeyFindings />
      <StageHeatStrip />
      <ProjectSnapshot />
      <ApplicationsPreview />
      <WorkforcePreview />
      <MethodologyPreview />
      <UpdateLog />
    </main>
  );
}
