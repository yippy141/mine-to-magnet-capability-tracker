export type InitiativeCapabilityAssessment = {
  id: string;
  initiativeId: string;
  announcedInstrument:
    | "stockpile"
    | "loan"
    | "mou"
    | "price-floor"
    | "trade-zone"
    | "grant"
    | "workforce-program"
    | "investment-fund"
    | "export-control"
    | "other";
  claimedOutcome: string;
  diagnosis: string;
  stageIds: string[];
  requiredCapabilityIds: string[];
  workforceMechanism:
    | "none-found"
    | "implicit"
    | "explicit"
    | "funded"
    | "operational";
  operatingEvidence:
    | "none"
    | "announced"
    | "pilot"
    | "commercial-scale"
    | "independent-confirmation";
  riskLevel: "low" | "medium" | "high" | "very-high";
  riskNote: string;
  watchPoints: string[];
  whatWouldChangeAssessment: string[];
  counterargument?: string;
  whatRemainsUnclear?: string[];
  publicTransparency: "high" | "medium" | "low";
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const assessments: InitiativeCapabilityAssessment[] = [
  {
    id: "asmt-pax-silica",
    initiativeId: "init-pax-silica",
    announcedInstrument: "mou",
    claimedOutcome:
      "Coordinated trusted-partner supply-chain posture across critical minerals, energy inputs, advanced manufacturing, semiconductors, AI infrastructure, and logistics.",
    diagnosis:
      "A diplomatic coordination layer, not yet a capability-conversion mechanism.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-powder-metallurgy",
      "cap-magnet-qa",
      "cap-process-tacit-knowhow",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "Official coordination can improve alignment, but it is not itself mine-to-magnet capacity. Watch for named projects, capital commitments, offtake terms, and workforce mechanisms tied to specific stages.",
    watchPoints: [
      "Named rare-earth projects or supply-chain corridors tied to the initiative.",
      "Public capital commitments, offtake terms, or demand guarantees.",
      "Workforce instruments attached to separation, alloy, or magnet stages.",
    ],
    whatWouldChangeAssessment: [
      "A public project list with stage-level commitments and delivery milestones.",
      "Financing or offtake terms linked to downstream rare-earth capacity.",
      "Evidence that allied firms are hiring, training, or commissioning against named projects.",
    ],
    counterargument:
      "Coordination can reduce project friction even before capacity appears, especially where partner governments control permitting, export rules, or finance.",
    whatRemainsUnclear: [
      "Which rare-earth projects, if any, are being advanced through Pax Silica.",
      "Whether the initiative has a standing work plan, budget, or execution office.",
    ],
    publicTransparency: "low",
    confidence: "medium",
    claimIds: ["claim-pax-silica-official"],
    sourceIds: ["src-state-pax-silica-initiative"],
  },
  {
    id: "asmt-pax-silica-fund",
    initiativeId: "init-pax-silica-fund",
    announcedInstrument: "investment-fund",
    claimedOutcome:
      "Foreign-assistance funding intended to support critical minerals extraction, processing, infrastructure, and manufacturing assets for secure semiconductor supply chains.",
    diagnosis:
      "Funding intent is visible, but deployed project capacity is not yet visible.",
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-metal-alloy-conversion",
      "cap-powder-metallurgy",
      "cap-process-tacit-knowhow",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "The State Department announcement describes intended funding while working with Congress. Until appropriations, obligations, recipients, and project milestones are public, this is funding intent rather than deployed capacity.",
    watchPoints: [
      "Congressional action, appropriations language, and obligation notices.",
      "Recipients, project sites, and stage-specific scopes of work.",
      "Milestones for extraction, processing, infrastructure, or manufacturing assets.",
    ],
    whatWouldChangeAssessment: [
      "Obligated funding to named rare-earth or magnet supply-chain projects.",
      "Public timelines for construction, commissioning, or capacity additions.",
      "Evidence that funds are tied to workforce, training, or operating-readiness milestones.",
    ],
    counterargument:
      "A dedicated fund can become a useful conversion tool if it is attached to projects that already have permits, customers, and technical operators.",
    whatRemainsUnclear: [
      "Whether the intended allocation becomes available at the stated scale.",
      "How much, if any, targets rare-earth mine-to-magnet stages.",
    ],
    publicTransparency: "medium",
    confidence: "medium",
    claimIds: ["claim-pax-silica-fund-intent"],
    sourceIds: ["src-state-pax-silica-fund"],
  },
  {
    id: "asmt-project-vault",
    initiativeId: "init-project-vault",
    announcedInstrument: "stockpile",
    claimedOutcome:
      "A financing-backed strategic critical-minerals reserve intended to give U.S. manufacturers more stable access to essential raw materials during disruption.",
    diagnosis:
      "A resilience buffer for materials access, not direct downstream production capacity.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: ["cap-magnet-qa", "cap-ehs-permitting"],
    workforceMechanism: "none-found",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "A reserve can buffer supply shocks, but it does not create separations, alloy, or magnet capacity by itself. Public details on inventory, locations, drawdown rules, and downstream conversion remain limited.",
    watchPoints: [
      "Inventory composition, eligible materials, and reserve scale.",
      "Storage, custody, and drawdown rules for manufacturers.",
      "Conversion pathways from stored material into qualified downstream products.",
    ],
    whatWouldChangeAssessment: [
      "Evidence that reserve material is paired with qualified separation, alloy, or magnet capacity.",
      "Public operating rules that prioritize bottleneck downstream stages during disruption.",
      "Manufacturer participation data or contracts showing usable access to materials.",
    ],
    counterargument:
      "Stockpiles can buy time during shocks and support demand certainty if they are connected to domestic or allied conversion pathways.",
    whatRemainsUnclear: [
      "What materials will be held, where they will be stored, and how drawdowns will work.",
      "Whether downstream processors can convert reserve material at required specifications.",
    ],
    publicTransparency: "medium",
    confidence: "medium",
    claimIds: ["claim-project-vault-official"],
    sourceIds: ["src-exim-project-vault"],
  },
  {
    id: "asmt-forge",
    initiativeId: "init-forge",
    announcedInstrument: "other",
    claimedOutcome:
      "A successor forum to the Minerals Security Partnership intended to coordinate allied action on critical-mineral market and supply-chain challenges.",
    diagnosis:
      "A potentially important forum whose operating machinery is still mostly opaque.",
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-process-tacit-knowhow",
      "cap-plant-commissioning",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "Official launch is documented, but public materials still do not disclose a charter, budget, public project list, work plan, or binding pricing mechanism. Treat capacity impact as unproven until those details appear.",
    watchPoints: [
      "Charter, governance model, member commitments, and budget.",
      "Public project list with rare-earth or magnet-stage relevance.",
      "Any official market-support instruments, offtake aggregation, or financing terms, if later disclosed.",
    ],
    whatWouldChangeAssessment: [
      "Publication of a work plan with named projects and accountable milestones.",
      "Binding financial or market-support mechanisms tied to downstream capacity.",
      "Evidence that projects move from forum designation to construction or commissioning.",
    ],
    counterargument:
      "The forum could still matter if it coordinates policy instruments that individual governments cannot execute alone.",
    whatRemainsUnclear: [
      "Whether FORGE has a durable budget, secretariat, or public operating charter.",
      "Which projects are in scope and how progress will be reported.",
    ],
    publicTransparency: "low",
    confidence: "medium",
    claimIds: ["claim-forge-launched", "claim-workforce-policy-gap"],
    sourceIds: ["src-state-critical-minerals-ministerial-2026"],
  },
  {
    id: "asmt-critical-minerals-ministerial",
    initiativeId: "init-critical-minerals-ministerial",
    announcedInstrument: "mou",
    claimedOutcome:
      "A broad diplomatic push to align participating governments around critical-mineral and rare-earth supply-chain resilience.",
    diagnosis:
      "A real convening signal with limited evidence of direct operating-capacity conversion.",
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-magnet-qa",
      "cap-ehs-permitting",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "Diplomatic coordination is real and useful but does not by itself convert into operating plants. The risk is over-attributing future capacity gains to convening activity before project execution is visible.",
    watchPoints: [
      "Follow-on commitments by participating governments.",
      "Named rare-earth projects, financing packages, and offtake arrangements.",
      "Public reporting cadence for progress beyond ministerial statements.",
    ],
    whatWouldChangeAssessment: [
      "Stage-specific deliverables connected to separation, alloy, powder, or magnet capacity.",
      "Evidence that ministerial commitments unlock permits, financing, or customer qualification.",
      "Public updates showing projects advancing through construction or commissioning.",
    ],
    counterargument:
      "Ministerials can align governments around shared bottlenecks and create the diplomatic cover needed for later financing decisions.",
    whatRemainsUnclear: [
      "How ministerial commitments are converted into project-level execution.",
      "Whether workforce and commissioning constraints are being tracked explicitly.",
    ],
    publicTransparency: "medium",
    confidence: "high",
    claimIds: ["claim-forge-launched", "claim-downstream-bottleneck"],
    sourceIds: ["src-state-critical-minerals-ministerial-2026", "src-state-msp"],
  },
  {
    id: "asmt-china-ree-export-controls-2025",
    initiativeId: "init-china-ree-export-controls-2025",
    announcedInstrument: "export-control",
    claimedOutcome:
      "Tighter Chinese licensing of medium and heavy rare-earth exports, narrowing allied access to several magnet-critical elements.",
    diagnosis:
      "An active licensing constraint that exposes downstream dependence faster than allied capacity can respond.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-metal-alloy-conversion",
      "cap-powder-metallurgy",
      "cap-magnet-qa",
    ],
    workforceMechanism: "none-found",
    operatingEvidence: "independent-confirmation",
    riskLevel: "very-high",
    riskNote:
      "Tracked from the allied perspective: this is the active control event that the rest of the matrix is responding to. It raises urgency for downstream capacity but does not, by itself, create it.",
    watchPoints: [
      "License approvals, delays, and denials affecting magnet-critical elements.",
      "Inventory drawdown and substitution behavior among allied manufacturers.",
      "Acceleration of non-Chinese separation, alloy, powder, and magnet projects.",
    ],
    whatWouldChangeAssessment: [
      "Sustained non-Chinese refined output growth for medium and heavy rare earths.",
      "Qualified allied magnet capacity able to absorb non-Chinese feedstock.",
      "Clear easing or tightening in Chinese licensing implementation.",
    ],
    counterargument:
      "Export controls can also accelerate allied investment by making dependence visible to buyers, financiers, and governments.",
    whatRemainsUnclear: [
      "How licensing decisions will vary by buyer, end use, and destination.",
      "How much non-Chinese inventory can bridge a prolonged restriction period.",
    ],
    publicTransparency: "high",
    confidence: "high",
    claimIds: [
      "claim-china-export-controls-2025-apr",
      "claim-china-refining-share",
    ],
    sourceIds: ["src-mofcom-china-export-2025-04"],
  },
  {
    id: "asmt-doe-critical-materials-career-map",
    initiativeId: "init-doe-critical-materials-career-map",
    announcedInstrument: "workforce-program",
    claimedOutcome:
      "Make critical-materials career pathways legible to students, educators, and employers, supporting the long-run workforce pipeline.",
    diagnosis:
      "An operational workforce-navigation tool, but not evidence of trained operator throughput.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-process-tacit-knowhow",
    ],
    workforceMechanism: "operational",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "The career map is a live workforce-legibility tool, not a training system. Watch for paired funding, curricula, apprenticeships, employer commitments, and placement throughput.",
    watchPoints: [
      "Curriculum partnerships, apprenticeships, and employer participation.",
      "Usage data showing whether students and educators adopt the tool.",
      "Placement or hiring outcomes for critical-materials roles.",
    ],
    whatWouldChangeAssessment: [
      "Public linkage to funded training programs or employer hiring pipelines.",
      "Evidence of student progression into mining, metallurgy, separations, or magnet roles.",
      "Use of the map by schools, workforce boards, or industry consortia at scale.",
    ],
    counterargument:
      "Career-path visibility is a necessary early layer for a thin workforce pipeline, especially when the field is poorly understood by students.",
    whatRemainsUnclear: [
      "Whether the map changes enrollment, training, or placement outcomes.",
      "How it connects to plant-level operator and technician demand.",
    ],
    publicTransparency: "high",
    confidence: "high",
    claimIds: [
      "claim-doe-career-map-launched",
      "claim-us-mining-eng-decline",
      "claim-workforce-policy-gap",
    ],
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-critical-materials-career-map-live",
    ],
  },
  {
    id: "asmt-netl-cmm-workforce-development",
    initiativeId: "init-netl-cmm-workforce-development",
    announcedInstrument: "workforce-program",
    claimedOutcome:
      "A DOE/NETL workforce-development portfolio supporting critical-minerals and materials skills through academic research, student and fellow participation, and CORE-CM coalition activity.",
    diagnosis:
      "A funded workforce portfolio with upstream relevance; rare-earth operating throughput remains unclear.",
    stageIds: ["stage-mining", "stage-beneficiation", "stage-separation-oxides"],
    requiredCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-hydrometallurgical-process-control",
      "cap-ehs-permitting",
    ],
    workforceMechanism: "funded",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "NETL's portfolio supports workforce formation, especially upstream and midstream, but public materials do not show rare-earth-specific operator throughput or commissioning experience for commercial mine-to-magnet plants.",
    watchPoints: [
      "Student, fellow, and trainee participation levels by discipline.",
      "CORE-CM coalition outputs linked to rare-earth extraction, processing, or separations.",
      "Evidence of graduates entering operating roles or commissioning teams.",
    ],
    whatWouldChangeAssessment: [
      "Public reporting on placement into critical-minerals operating roles.",
      "Rare-earth-specific training modules tied to commercial project needs.",
      "Evidence that funded work supports plant commissioning, QA, or process control capability.",
    ],
    counterargument:
      "A broad workforce portfolio can still strengthen the upstream talent base that rare-earth projects draw from.",
    whatRemainsUnclear: [
      "How much portfolio activity is specific to rare-earths and NdFeB magnets.",
      "Whether participants move into commercial operating roles at meaningful scale.",
    ],
    publicTransparency: "medium",
    confidence: "high",
    claimIds: [
      "claim-netl-cmm-workforce-portfolio",
      "claim-workforce-policy-gap",
    ],
    sourceIds: ["src-netl-cmm-workforce-development"],
  },
];
