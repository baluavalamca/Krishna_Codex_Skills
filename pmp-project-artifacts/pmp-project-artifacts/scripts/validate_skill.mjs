import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? ".");
const requiredFiles = ["SKILL.md", "agents/openai.yaml", "references/index.md", "references/official-framework.md", "references/document-generation-guide.md", "references/free-online-sources.md", "references/sample-scenarios.md", "references/user-guide.md", "scripts/validate_generated_output.mjs"];
const forbiddenTerms = ["govern" + "ment", "public" + "-sector", "public" + "-domain", "public" + "-impact", "C" + "DC", "C" + "MS"];
const requiredSections = [
  "## 1. Document Definition & Purpose",
  "## 2. PMP Process Context",
  "## 3. Inputs Used",
  "## 4. Roles and Responsibilities",
  "## 5. Related Project Management Documents",
  "## 6. Standard Structure / Format",
  "## 8. Agile / Hybrid Context",
  "## 11. Common PMP Exam Traps",
  "## 12. Senior PM Review Checklist",
  "## 13. Blank Template",
  "## 14. Mini Example",
  "## 15. Reusable PMP Study Prompt",
  "## 16. Quick Memory Hook",
  "## 17. Document Generation Rules",
  "## 18. Artifact-Specific Quality Bar",
];

const failures = [];
for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(root, rel))) failures.push("Missing required file: " + rel);
}

const skill = fs.readFileSync(path.join(root, "SKILL.md"), "utf8");
if (!/^---\nname: pmp-project-artifacts\ndescription: Use when /m.test(skill)) {
  failures.push("SKILL.md frontmatter is missing required name/description shape.");
}
const generationGuide = fs.readFileSync(path.join(root, "references/document-generation-guide.md"), "utf8");
if (!skill.includes("Technology and Integration Research Gate")) failures.push("SKILL.md missing technology integration research gate routing.");
if (!generationGuide.includes("Customer and Proposal Intake Workflow")) failures.push("document-generation-guide missing customer/proposal intake workflow.");
if (!generationGuide.includes("Customer Output Contract")) failures.push("document-generation-guide missing customer output contract.");
if (!generationGuide.includes("Compliance Discovery Gate")) failures.push("document-generation-guide missing compliance discovery gate.");
if (!generationGuide.includes("Technology and Integration Research Gate")) failures.push("document-generation-guide missing technology integration research gate.");
if (!generationGuide.includes("authentication and authorization model")) failures.push("document-generation-guide missing integration auth/security checklist.");
if (!generationGuide.includes("Customer Scenario Patterns")) failures.push("document-generation-guide missing customer scenario patterns.");
if (!generationGuide.includes("Sample Customer Validation Scenarios")) failures.push("document-generation-guide missing sample scenario routing.");
if (!generationGuide.includes("Document Pack Recipes")) failures.push("document-generation-guide missing document pack recipes.");
if (!generationGuide.includes("Research Manifest")) failures.push("document-generation-guide missing research manifest.");
if (!generationGuide.includes("Mandatory manifest triggers")) failures.push("document-generation-guide missing mandatory manifest triggers.");
if (!generationGuide.includes("Quality Scoring Rubric")) failures.push("document-generation-guide missing quality scoring rubric.");
if (!generationGuide.includes("File Output Guidance")) failures.push("document-generation-guide missing file output guidance.");
if (!generationGuide.includes("Generated Output Validation")) failures.push("document-generation-guide missing generated output validation guidance.");
const sampleScenarios = fs.readFileSync(path.join(root, "references/sample-scenarios.md"), "utf8");
for (const phrase of ["SaaS CRM Integration", "AI Support Chatbot", "Payment Integration", "Agile Product Delivery", "Cloud Migration", "validate_generated_output.mjs"]) {
  if (!sampleScenarios.includes(phrase)) failures.push("sample-scenarios missing " + phrase);
}
const userGuide = fs.readFileSync(path.join(root, "references/user-guide.md"), "utf8");
for (const phrase of ["Basic Usage", "How Generation Works", "Common Prompt Patterns", "Document Pack Selection", "Required Output Contract", "Good Complete Request Example"]) {
  if (!userGuide.includes(phrase)) failures.push("user-guide missing " + phrase);
}
if (!skill.includes("references/user-guide.md")) failures.push("SKILL.md missing user guide routing.");
const generatedValidator = fs.readFileSync(path.join(root, "scripts/validate_generated_output.mjs"), "utf8");
for (const phrase of ["Source Inputs", "Research Manifest", "Quality Score", "Senior PM QA"]) {
  if (!generatedValidator.includes(phrase)) failures.push("generated output validator missing " + phrase);
}
for (const term of forbiddenTerms) {
  const skillFiles = ["SKILL.md", "references/document-generation-guide.md", "references/free-online-sources.md", "references/sample-scenarios.md", "references/user-guide.md"];
  for (const rel of skillFiles) {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    if (text.toLowerCase().includes(term.toLowerCase())) failures.push(rel + ": contains non-software term " + term);
  }
}

const artifactsDir = path.join(root, "references/artifacts");
const artifactFiles = fs.existsSync(artifactsDir)
  ? fs.readdirSync(artifactsDir).filter((name) => name.endsWith(".md")).sort()
  : [];
if (artifactFiles.length !== 94) failures.push("Expected 94 artifact files, found " + artifactFiles.length);

for (const file of artifactFiles) {
  const content = fs.readFileSync(path.join(artifactsDir, file), "utf8");
  for (const section of requiredSections) {
    if (!content.includes(section)) failures.push(file + ": missing " + section);
  }
  if (!content.includes("\x60\x60\x60text")) failures.push(file + ": missing reusable prompt code block");
  if ((content.match(/\|---/g) ?? []).length < 1) failures.push(file + ": expected at least one markdown table");
  if (!content.includes("Document header: project name")) failures.push(file + ": missing universal document header generation rule");
  if (!content.includes("A senior project manager should reject")) failures.push(file + ": missing senior PM rejection gate");
  if (content.length < 8000) failures.push(file + ": content too thin for production-grade reference (" + content.length + " chars)");
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Skill is valid: " + artifactFiles.length + " PMP artifact references checked.");
