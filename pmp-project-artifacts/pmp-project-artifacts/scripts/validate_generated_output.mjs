import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const techHeavy = args.includes("--tech-heavy");
const customerFacing = args.includes("--customer-facing") || techHeavy;
const files = args.filter((arg) => !arg.startsWith("--"));

if (!files.length) {
  console.error("Usage: node validate_generated_output.mjs [--customer-facing] [--tech-heavy] <output-file> [more-files]");
  process.exit(2);
}

const requiredAlways = [
  "Project Name",
  "Artifact Name",
  "Version",
  "Owner",
  "Approver",
  "Status",
  "Confidentiality",
  "Assumptions",
  "Open Questions",
  "Senior PM QA",
];

const requiredCustomer = [
  "Source Inputs",
  "Traceability",
  "Quality Score",
];

const requiredTech = [
  "Research Manifest",
  "Technology",
  "Authentication",
  "Data Flow",
  "Security",
  "Testing",
  "Release",
  "Support",
];

const failures = [];
for (const file of files) {
  const fullPath = path.resolve(file);
  if (!fs.existsSync(fullPath)) {
    failures.push(file + ": file not found");
    continue;
  }
  const text = fs.readFileSync(fullPath, "utf8");
  const checks = [...requiredAlways];
  if (customerFacing) checks.push(...requiredCustomer);
  if (techHeavy) checks.push(...requiredTech);
  for (const phrase of checks) {
    if (!text.toLowerCase().includes(phrase.toLowerCase())) {
      failures.push(file + ": missing output contract phrase '" + phrase + "'");
    }
  }
  if (techHeavy && /research (not|was not) (done|possible|available)/i.test(text) && !/assumption|open question|blocked/i.test(text)) {
    failures.push(file + ": blocked research must be marked as an assumption, open question, or blocker");
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Generated output contract valid: " + files.length + " file(s) checked.");
