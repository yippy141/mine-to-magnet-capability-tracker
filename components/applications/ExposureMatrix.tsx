import type {
  ApplicationExposure,
  ApplicationIntensity,
} from "@/data/critical-minerals/applications";
import {
  applicationDomains,
  applicationIntensityDefinitions,
} from "@/data/critical-minerals/applications";

type Props = {
  applications: ApplicationExposure[];
};

const intensityVar: Record<ApplicationIntensity, string> = {
  core: "var(--color-intensity-core)",
  major: "var(--color-intensity-major)",
  specific: "var(--color-intensity-specific)",
  indirect: "var(--color-intensity-indirect)",
  limited: "var(--color-intensity-limited)",
};

const intensityLabel: Record<ApplicationIntensity, string> = {
  core: "Core",
  major: "Major",
  specific: "Specific",
  indirect: "Indirect",
  limited: "Limited",
};

function IntensityCell({
  intensity,
  domainLabel,
}: {
  intensity?: ApplicationIntensity;
  domainLabel: string;
}) {
  if (!intensity) {
    return (
      <span
        className="text-muted-foreground"
        aria-label={`${domainLabel}: not assessed`}
      >
        &mdash;
      </span>
    );
  }
  const isFilled = intensity !== "limited";
  return (
    <span
      className="inline-flex items-center gap-2"
      aria-label={`${domainLabel}: ${intensityLabel[intensity]}`}
    >
      <span
        className="inline-block h-3 w-3 rounded-sm"
        style={{
          backgroundColor: isFilled ? intensityVar[intensity] : "transparent",
          border: isFilled
            ? "none"
            : `1px solid ${intensityVar[intensity]}`,
        }}
        aria-hidden="true"
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {intensityLabel[intensity]}
      </span>
    </span>
  );
}

export function ExposureMatrix({ applications }: Props) {
  return (
    <div>
      <Legend />

      <div className="relative mt-10 hidden md:block">
        <div className="overflow-x-auto rounded-sm border border-hairline bg-surface">
          <MatrixTable applications={applications} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-surface to-transparent lg:hidden"
        />
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground lg:hidden">
          Scroll the matrix &rarr;
        </p>
      </div>

      <div className="mt-10 grid gap-3 md:hidden">
        {applications.map((application) => (
          <article
            key={application.id}
            className="border border-hairline bg-surface p-5"
          >
            <h3 className="text-base font-medium tracking-tight text-foreground">
              {application.inputFamily}
            </h3>
            <dl className="mt-4 grid gap-3">
              {applicationDomains.map((domain) => {
                const intensity = application.intensities[domain.id];
                return (
                  <div
                    key={domain.id}
                    className="flex items-baseline justify-between gap-3 border-t border-hairline pt-2"
                  >
                    <dt className="text-xs text-ink-soft">{domain.label}</dt>
                    <dd>
                      <IntensityCell
                        intensity={intensity}
                        domainLabel={domain.label}
                      />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

function MatrixTable({ applications }: Props) {
  return (
    <table className="w-full min-w-[760px] border-collapse text-sm">
      <thead>
        <tr className="border-b border-hairline text-left align-bottom">
          <th
            scope="col"
            className="sticky left-0 z-10 bg-surface px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            Input family
          </th>
          {applicationDomains.map((domain) => (
            <th
              key={domain.id}
              scope="col"
              className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
            >
              <span className="block text-foreground">{domain.shortLabel}</span>
              <span className="mt-1 block max-w-[160px] text-[10px] normal-case tracking-normal text-muted-foreground">
                {domain.description}
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {applications.map((application) => (
          <tr
            key={application.id}
            className="border-b border-hairline align-top last:border-b-0"
          >
            <th
              scope="row"
              className="sticky left-0 z-10 bg-surface px-4 py-4 text-left text-sm font-medium text-foreground"
            >
              {application.inputFamily}
            </th>
            {applicationDomains.map((domain) => {
              const intensity = application.intensities[domain.id];
              return (
                <td key={domain.id} className="px-4 py-4">
                  <IntensityCell
                    intensity={intensity}
                    domainLabel={domain.label}
                  />
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Legend() {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        Exposure intensity
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {applicationIntensityDefinitions.map(({ id, label, description }) => {
          const isFilled = id !== "limited";
          return (
            <div
              key={id}
              className="flex items-start gap-3 border-t border-hairline pt-3"
            >
              <span
                className="mt-1 inline-block h-3 w-3 flex-none rounded-sm"
                style={{
                  backgroundColor: isFilled ? intensityVar[id] : "transparent",
                  border: isFilled
                    ? "none"
                    : `1px solid ${intensityVar[id]}`,
                }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
                  {label}
                </div>
                <p className="mt-1 text-xs leading-5 text-ink-soft">
                  {description}
                </p>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
