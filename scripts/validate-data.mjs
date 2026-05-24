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

const PUBLIC_TEXT_PATHS = ["app", "components", "data/critical-minerals"];
const PUBLIC_DOC_PATHS = ["docs/DESIGN_TOKENS.md", "docs/METHODOLOGY.md"];
const INTERNAL_DOCS_EXCLUDED = ["docs/v6", "docs/internal", "private"];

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

function isExcludedInternalPath(filePath) {
  const relative = relativePath(filePath);
  return INTERNAL_DOCS_EXCLUDED.some(
    (excluded) => relative === excluded || relative.startsWith(`${excluded}/`),
  );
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

      if (isExcludedInternalPath(entryPath)) {
        continue;
      }

      if (entry.isDirectory()) {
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
  const scannedPaths = [];
  const publicRoots = PUBLIC_TEXT_PATHS.map((root) => path.join(repoRoot, root));
  const publicDocFiles = [];
  const forbiddenPatterns = [
    { label: "Primary page URL to be confirmed", pattern: /Primary page URL to be confirmed/ },
    { label: "#pending-citation", pattern: /#pending-citation/ },
    { label: "private memo", pattern: /\bprivate memo\b/ },
    { label: "confidential", pattern: /confidential/ },
    { label: "Paul", pattern: /\bPaul\b/ },
  ];

  for (const root of publicRoots) {
    scannedPaths.push(relativePath(root));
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

  for (const docPath of PUBLIC_DOC_PATHS) {
    const filePath = path.join(repoRoot, docPath);

    try {
      const stat = await fs.stat(filePath);
      if (!stat.isFile() || isExcludedInternalPath(filePath)) {
        continue;
      }
    } catch (error) {
      if (error.code === "ENOENT") {
        continue;
      }
      throw error;
    }

    publicDocFiles.push(filePath);
    scannedPaths.push(relativePath(filePath));

    const text = await fs.readFile(filePath, "utf8");
    for (const { label, pattern } of forbiddenPatterns) {
      if (pattern.test(text)) {
        errors.push(
          `${relativePath(filePath)} contains forbidden public text "${label}"`,
        );
      }
    }
  }

  console.log(
    `Public text scan paths: ${scannedPaths.join(", ")}${
      publicDocFiles.length === 0 ? " (no public docs found)" : ""
    }`,
  );
  console.log(
    `Internal docs excluded from public text scan: ${INTERNAL_DOCS_EXCLUDED.join(
      ", ",
    )}`,
  );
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

  const sourceIds = new Set(sources.map((source) => source.id));
  const claimIds = new Set(claims.map((claim) => claim.id));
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
    const url = source.url?.trim();
    if (!url || url === "#pending-citation") {
      errors.push(`source "${source.id}" has an empty or pending URL`);
    }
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
