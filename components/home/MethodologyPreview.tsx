import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";

export function MethodologyPreview() {
  return (
    <section id="methodology" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="07 Methodology"
          title="How to read this tracker."
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_3fr]">
          <div className="space-y-4 text-sm leading-7 text-zinc-700">
            <p>
              Sources and claims are kept separate. A source is a document,
              filing, dataset, or signal. A claim is a specific fact, estimate,
              interpretation, forecast, risk, or lead supported by one or more
              sources.
            </p>
            <p>
              Every public claim carries a confidence label and an evidence
              status. OSINT, social, and analyst commentary are treated as
              signal-only unless they can be verified against an official or
              institutional source.
            </p>
            <p>
              Confidential and private memos are not quoted and are not
              committed to the repository. They can suggest leads to be pursued,
              never quotations to be published.
            </p>
            <p>
              Severity, transferability, and risk are deliberately qualitative.
              Numerical scores would imply precision the underlying evidence
              does not support.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <FieldLabel>Confidence</FieldLabel>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="positive">high</Badge>
                <Badge tone="caution">medium</Badge>
                <Badge tone="neutral">low</Badge>
              </div>
            </div>
            <div>
              <FieldLabel>Risk</FieldLabel>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="positive">low</Badge>
                <Badge tone="caution">medium</Badge>
                <Badge tone="warning">high</Badge>
                <Badge tone="critical">very-high</Badge>
              </div>
            </div>
            <div>
              <FieldLabel>Workforce mechanism</FieldLabel>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="critical">none-found</Badge>
                <Badge tone="caution">implicit</Badge>
                <Badge tone="info">explicit</Badge>
                <Badge tone="positive">funded</Badge>
                <Badge tone="positive">operational</Badge>
              </div>
            </div>
            <div>
              <FieldLabel>Evidence status</FieldLabel>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="positive">primary-confirmed</Badge>
                <Badge tone="info">secondary-supported</Badge>
                <Badge tone="caution">partially-supported</Badge>
                <Badge tone="neutral">unverified-lead</Badge>
                <Badge tone="critical">contested</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
