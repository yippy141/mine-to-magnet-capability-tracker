import { ApplicationsPreview } from "@/components/home/ApplicationsPreview";
import { Hero } from "@/components/home/Hero";
import { KeyFindings } from "@/components/home/KeyFindings";
import { MethodologyPreview } from "@/components/home/MethodologyPreview";
import { MineToMagnetChain } from "@/components/home/MineToMagnetChain";
import { PolicyCapabilityMatrix } from "@/components/home/PolicyCapabilityMatrix";
import { ProjectSnapshot } from "@/components/home/ProjectSnapshot";
import { StageHeatStrip } from "@/components/home/StageHeatStrip";
import { TalentLayer } from "@/components/home/TalentLayer";
import { UpdateLog } from "@/components/home/UpdateLog";

export default function Home() {
  return (
    <main className="text-zinc-900">
      <Hero />
      <KeyFindings />
      <PolicyCapabilityMatrix />
      <MineToMagnetChain />
      <StageHeatStrip />
      <TalentLayer />
      <ProjectSnapshot />
      <ApplicationsPreview />
      <MethodologyPreview />
      <UpdateLog />
    </main>
  );
}
