import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { confidenceTone, humanize } from "@/components/tones";
import { claims } from "@/data/critical-minerals/claims";
import type {
  PolicyEvent,
  PolicyEventStatus,
  PolicyEventType,
} from "@/data/critical-minerals/events";
import { sources } from "@/data/critical-minerals/sources";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

const claimById = (id: string) => claims.find((claim) => claim.id === id);
const sourceById = (id: string) => sources.find((source) => source.id === id);
const stageById = (id: string) => supplyChainStages.find((stage) => stage.id === id);

const statusTone: Record<PolicyEventStatus, BadgeTone> = {
  active: "warning",
  suspended: "neutral",
  superseded: "subtle",
  announced: "info",
  operational: "positive",
  unclear: "caution",
};

const eventTypeLabel: Record<PolicyEventType, string> = {
  "china-export-control": "China export control",
  "china-licensing-update": "China licensing update",
  "allied-policy": "Allied policy",
  "allied-financing": "Allied financing",
  workforce: "Workforce",
};

function ChipList({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Badge key={item} tone="neutral" size="xs">
          {item}
        </Badge>
      ))}
    </div>
  );
}

export function EventTimeline({ events }: { events: PolicyEvent[] }) {
  return (
    <div className="border-t border-zinc-200">
      {events.map((event) => (
        <article
          key={event.id}
          className="grid gap-6 border-b border-zinc-200 py-8 lg:grid-cols-[160px_1fr]"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              {event.date}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge tone={statusTone[event.currentStatus]} size="xs">
                {humanize(event.currentStatus)}
              </Badge>
              <Badge tone={confidenceTone(event.confidence)} size="xs">
                {event.confidence}
              </Badge>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                {eventTypeLabel[event.eventType]}
              </div>
              <h2 className="mt-1.5 text-xl font-medium tracking-tight text-zinc-900">
                {event.title}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-700">
                {event.summary}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <FieldLabel>Status as of</FieldLabel>
                <p className="mt-1.5 text-sm leading-6 text-zinc-700">
                  {event.statusAsOf}
                </p>
              </div>
              <div>
                <FieldLabel>Geography</FieldLabel>
                <ChipList items={event.geography} />
              </div>
              <div>
                <FieldLabel>Affected materials</FieldLabel>
                <ChipList items={event.affectedMaterials} />
              </div>
            </div>

            {event.affectedStages.length > 0 && (
              <div>
                <FieldLabel>Affected stages</FieldLabel>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {event.affectedStages.map((stageId) => {
                    const stage = stageById(stageId);
                    return (
                      <Badge key={stageId} tone="subtle" size="xs">
                        {stage?.name ?? stageId}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <FieldLabel>Watch point</FieldLabel>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-700">
                {event.watchPoint}
              </p>
            </div>

            {event.claimIds.length > 0 && (
              <div>
                <FieldLabel>Linked claims</FieldLabel>
                <ul className="mt-3 space-y-2">
                  {event.claimIds.map((claimId) => {
                    const claim = claimById(claimId);
                    if (!claim) return null;
                    return (
                      <li
                        key={claimId}
                        className="border-l-2 border-zinc-200 pl-3 text-sm leading-6 text-zinc-700"
                      >
                        {claim.text}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div>
              <FieldLabel>Sources</FieldLabel>
              <ul className="mt-3 grid gap-2 lg:grid-cols-2">
                {event.sourceIds.map((sourceId) => {
                  const source = sourceById(sourceId);
                  if (!source) return null;
                  return (
                    <li key={sourceId} className="text-sm leading-5">
                      <a
                        href={source.url}
                        className="text-zinc-800 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-700"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {source.title}
                      </a>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500">
                        <span>{source.publisher}</span>
                        <Badge tone="subtle" size="xs">
                          {humanize(source.sourceType)}
                        </Badge>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
