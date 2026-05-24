import type { Metadata } from "next";
import {
  RoleBottlenecksSection,
  TalentKnowHowSection,
} from "@/components/workforce/WorkforceSections";

export const metadata: Metadata = {
  title: "Workforce · Mine-to-Magnet Capability Tracker",
  description:
    "Talent, tacit know-how, and role bottlenecks behind rare-earth mine-to-magnet capability conversion.",
};

export default function WorkforcePage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Workforce and process know-how
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            The workforce behind the chain.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            The talent issue is not only the number of engineers. It is the
            ability to train, retain, and transfer plant-level know-how across
            separations, hydrometallurgy, metallurgy, sintering, QA, EHS, and
            commissioning.
          </p>
        </div>
      </section>

      <TalentKnowHowSection sectionNumber="01" />
      <RoleBottlenecksSection sectionNumber="02" />
    </main>
  );
}
