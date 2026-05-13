#!/usr/bin/env node

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const dataDir = path.join(repoRoot, "data", "critical-minerals");
const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "mine-to-magnet-data-"));

const errors = [];

async function loadDataModule(fileName) {
  const sourcePath = path.join(dataDir, fileName);
  const sourceText = await fs.readFile(sourcePath, "utf8");
  const compiled = ts.transpileModule(sourceText, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: sourcePath,
  }).outputText;
  const outputPath = path.join(tempDir, fileName.replace(/\.ts$/, ".mjs"));

  await fs.writeFile(outputPath, compiled);
  return import(pathToFileURL(outputPath).href);
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function idLabel(item, fallback) {
  return item?.id ?? item?.slug ?? fallback;
}

function addMissingRefErrors({ items, field, validIds, itemType, refType }) {
  for (const item of items) {
    for (const refId of asArray(item[field])) {
      if (!validIds.has(refId)) {
        errors.push(
          `${itemType} "${idLabel(item, "unknown")}" references missing ${refType} "${refId}" in ${field}`,
        );
      }
    }
  }
}

function addProjectEvidencePointRefErrors({ projects, validIds }) {
  for (const project of projects) {
    for (const point of asArray(project.evidencePoints)) {
      for (const sourceId of asArray(point.sourceIds)) {
        if (!validIds.has(sourceId)) {
          errors.push(
            `project "${idLabel(project, "unknown")}" evidence point "${point.label ?? "unknown"}" references missing sourceId "${sourceId}"`,
          );
        }
      }
    }
  }
}

function addApplicationCompanyExampleRefErrors({ applications, validIds }) {
  for (const application of applications) {
    for (const example of asArray(application.companyExamples)) {
      for (const sourceId of asArray(example.sourceIds)) {
        if (!validIds.has(sourceId)) {
          errors.push(
            `application "${idLabel(application, "unknown")}" company example "${example.company ?? "unknown"}" references missing sourceId "${sourceId}"`,
          );
        }
      }
    }
  }
}

function addSourceUrlErrors(source, field, { required = false } = {}) {
  const rawUrl = source[field];
  const sourceId = idLabel(source, "unknown");

  if (rawUrl === undefined || rawUrl === null) {
    if (required) {
      errors.push(`source "${sourceId}" has an empty URL in ${field}`);
    }
    return;
  }

  const url = String(rawUrl).trim();

  if (!url) {
    errors.push(`source "${sourceId}" has an empty URL in ${field}`);
    return;
  }

  if (url === "#pending-citation") {
    errors.push(`source "${sourceId}" has pending URL marker in ${field}`);
    return;
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(url);
  } catch {
    errors.push(`source "${sourceId}" has malformed URL "${url}" in ${field}`);
    return;
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    errors.push(
      `source "${sourceId}" has non-http URL "${url}" in ${field}`,
    );
  }

  if (/\s/.test(url)) {
    errors.push(`source "${sourceId}" has whitespace in URL "${url}"`);
  }

  if (parsedUrl.pathname.includes("//")) {
    errors.push(
      `source "${sourceId}" has obvious double slash in URL path "${url}"`,
    );
  }
}

async function listTextFiles(rootDir) {
  const files = [];
  const textExtensions = new Set([
    ".css",
    ".json",
    ".md",
    ".mjs",
    ".ts",
    ".tsx",
  ]);

  async function walk(currentDir) {
    let entries;

    try {
      entries = await fs.readdir(currentDir, { withFileTypes: true });
    } catch (error) {
      if (error.code === "ENOENT") {
        return;
      }
      throw error;
    }

    for (const entry of entries) {
      const entryPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        if (entryPath === path.join(repoRoot, "docs", "v2")) {
          continue;
        }
        await walk(entryPath);
        continue;
      }

      if (entry.isFile() && textExtensions.has(path.extname(entry.name))) {
        files.push(entryPath);
      }
    }
  }

  await walk(rootDir);
  return files;
}

function relativePath(filePath) {
  return path.relative(repoRoot, filePath);
}

async function validateForbiddenPublicText() {
  const publicRoots = ["app", "data", "docs"].map((root) =>
    path.join(repoRoot, root),
  );
  const forbiddenPatterns = [
    { label: "Primary page URL to be confirmed", pattern: /Primary page URL to be confirmed/ },
    { label: "private memo", pattern: /\bprivate memo\b/ },
    { label: "confidential", pattern: /confidential/ },
    { label: "Paul", pattern: /\bPaul\b/ },
  ];

  for (const root of publicRoots) {
    for (const filePath of await listTextFiles(root)) {
      const text = await fs.readFile(filePath, "utf8");

      for (const { label, pattern } of forbiddenPatterns) {
        if (pattern.test(text)) {
          errors.push(
            `${relativePath(filePath)} contains forbidden public text "${label}"`,
          );
        }
      }
    }
  }
}

try {
  const [
    sourcesModule,
    claimsModule,
    initiativesModule,
    assessmentsModule,
    capabilitiesModule,
    rolesModule,
    stagesModule,
    heroMetricsModule,
    projectsModule,
    applicationsModule,
    eventsModule,
    workforceModule,
  ] = await Promise.all([
    loadDataModule("sources.ts"),
    loadDataModule("claims.ts"),
    loadDataModule("initiatives.ts"),
    loadDataModule("assessments.ts"),
    loadDataModule("capabilities.ts"),
    loadDataModule("roles.ts"),
    loadDataModule("supply-chain-stages.ts"),
    loadDataModule("hero-metrics.ts"),
    loadDataModule("projects.ts"),
    loadDataModule("applications.ts"),
    loadDataModule("events.ts"),
    loadDataModule("workforce-metrics.ts"),
  ]);

  const sources = sourcesModule.sources;
  const claims = claimsModule.claims;
  const initiatives = initiativesModule.initiatives;
  const assessments = assessmentsModule.assessments;
  const capabilities = capabilitiesModule.capabilities;
  const roles = rolesModule.roles;
  const stages = stagesModule.supplyChainStages;
  const heroMetrics = heroMetricsModule.heroMetrics;
  const projects = projectsModule.projects;
  const applications = applicationsModule.applications;
  const events = eventsModule.events;
  const workforceMetrics = workforceModule.workforceMetrics;
  const workforceWhoLayers = workforceModule.workforceWhoLayers;
  const internationalWorkforceEvidence =
    workforceModule.internationalWorkforceEvidence;
  const roleTrainingLadder = workforceModule.roleTrainingLadder;
  const adjacentIndustryTransfers = workforceModule.adjacentIndustryTransfers;
  const workforceEvidenceGaps = workforceModule.workforceEvidenceGaps;

  const sourceIds = new Set(sources.map((source) => source.id));
  const claimIds = new Set(claims.map((claim) => claim.id));
  const roleIds = new Set(roles.map((role) => role.id));
  const initiativeIds = new Set(
    initiatives.map((initiative) => initiative.id),
  );
  const stageIds = new Set(stages.map((stage) => stage.id));
  const capabilityIds = new Set(
    capabilities.map((capability) => capability.id),
  );

  addMissingRefErrors({
    items: claims,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "claim",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: initiatives,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "initiative",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: assessments,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "assessment",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: capabilities,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "capability",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: roles,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "role",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: heroMetrics,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "hero metric",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: projects,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "project",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: applications,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "application",
    refType: "sourceId",
  });
  addProjectEvidencePointRefErrors({
    projects,
    validIds: sourceIds,
  });
  addApplicationCompanyExampleRefErrors({
    applications,
    validIds: sourceIds,
  });
  addMissingRefErrors({
    items: events,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "event",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: workforceMetrics,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "workforce metric",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: internationalWorkforceEvidence,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "workforce geography",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: roleTrainingLadder,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "role training ladder step",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: adjacentIndustryTransfers,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "adjacent industry transfer",
    refType: "sourceId",
  });
  addMissingRefErrors({
    items: workforceEvidenceGaps,
    field: "sourceIds",
    validIds: sourceIds,
    itemType: "workforce evidence gap",
    refType: "sourceId",
  });

  addMissingRefErrors({
    items: assessments,
    field: "claimIds",
    validIds: claimIds,
    itemType: "assessment",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: capabilities,
    field: "claimIds",
    validIds: claimIds,
    itemType: "capability",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: roles,
    field: "claimIds",
    validIds: claimIds,
    itemType: "role",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: heroMetrics,
    field: "claimIds",
    validIds: claimIds,
    itemType: "hero metric",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: projects,
    field: "claimIds",
    validIds: claimIds,
    itemType: "project",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: applications,
    field: "claimIds",
    validIds: claimIds,
    itemType: "application",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: events,
    field: "claimIds",
    validIds: claimIds,
    itemType: "event",
    refType: "claimId",
  });
  addMissingRefErrors({
    items: workforceMetrics,
    field: "claimIds",
    validIds: claimIds,
    itemType: "workforce metric",
    refType: "claimId",
  });

  for (const assessment of assessments) {
    if (!initiativeIds.has(assessment.initiativeId)) {
      errors.push(
        `assessment "${assessment.id}" references missing initiativeId "${assessment.initiativeId}"`,
      );
    }
  }

  addMissingRefErrors({
    items: claims,
    field: "stageIds",
    validIds: stageIds,
    itemType: "claim",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: assessments,
    field: "stageIds",
    validIds: stageIds,
    itemType: "assessment",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: capabilities,
    field: "stageIds",
    validIds: stageIds,
    itemType: "capability",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: roles,
    field: "stageIds",
    validIds: stageIds,
    itemType: "role",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: sources,
    field: "stages",
    validIds: stageIds,
    itemType: "source",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: projects,
    field: "stageIds",
    validIds: stageIds,
    itemType: "project",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: events,
    field: "affectedStages",
    validIds: stageIds,
    itemType: "event",
    refType: "stageId",
  });
  addMissingRefErrors({
    items: adjacentIndustryTransfers,
    field: "stageIds",
    validIds: stageIds,
    itemType: "adjacent industry transfer",
    refType: "stageId",
  });

  addMissingRefErrors({
    items: workforceWhoLayers,
    field: "roleIds",
    validIds: roleIds,
    itemType: "workforce who layer",
    refType: "roleId",
  });
  addMissingRefErrors({
    items: roleTrainingLadder,
    field: "roleIds",
    validIds: roleIds,
    itemType: "role training ladder step",
    refType: "roleId",
  });
  addMissingRefErrors({
    items: adjacentIndustryTransfers,
    field: "targetRoles",
    validIds: roleIds,
    itemType: "adjacent industry transfer",
    refType: "roleId",
  });

  addMissingRefErrors({
    items: claims,
    field: "relatedCapabilityIds",
    validIds: capabilityIds,
    itemType: "claim",
    refType: "capabilityId",
  });
  addMissingRefErrors({
    items: assessments,
    field: "requiredCapabilityIds",
    validIds: capabilityIds,
    itemType: "assessment",
    refType: "capabilityId",
  });
  addMissingRefErrors({
    items: stages,
    field: "capabilityIds",
    validIds: capabilityIds,
    itemType: "stage",
    refType: "capabilityId",
  });

  for (const source of sources) {
    addSourceUrlErrors(source, "url", { required: true });
    addSourceUrlErrors(source, "canonicalUrl");
    addSourceUrlErrors(source, "archivedUrl");
  }

  const sourceById = new Map(sources.map((source) => [source.id, source]));
  for (const claim of claims) {
    if (claim.confidence !== "high") {
      continue;
    }

    const hasPublicSource = asArray(claim.sourceIds).some((sourceId) => {
      const source = sourceById.get(sourceId);
      return source && source.sourceType !== "signal";
    });

    if (!hasPublicSource) {
      errors.push(
        `high-confidence claim "${claim.id}" needs at least one source that is not signal-only`,
      );
    }
  }

  await validateForbiddenPublicText();

  if (errors.length > 0) {
    console.error(`Data validation failed with ${errors.length} issue(s):`);
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
  } else {
    console.log("Data validation passed.");
  }
} finally {
  await fs.rm(tempDir, { recursive: true, force: true });
}
