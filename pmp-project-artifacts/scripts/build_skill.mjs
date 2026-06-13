import fs from "node:fs";
import path from "node:path";

const root = path.resolve("generated-skills/pmp-project-artifacts");
const sourceDir = "C:/Users/eswar/OneDrive/Desktop/PMP";
const downloadsDir = "C:/Users/eswar/Downloads";

const artifacts = [
  ["01-project-charter", "Project Charter", "pmp_project_charter_skill_file.md", downloadsDir],
  ["02-stakeholder-register", "Stakeholder Register", "pmp_stakeholder_register_skill_file.md", downloadsDir],
  ["03-project-management-plan", "Project Management Plan", "gemini-code-1778051368737.md", sourceDir],
  ["04-risk-register", "Risk Register", "gemini-code-1778051371467.md", sourceDir],
  ["05-issue-log", "Issue Log", "gemini-code-1778051374323.md", sourceDir],
  ["06-change-request-form", "Change Request Form", "gemini-code-1778051379214.md", sourceDir],
  ["07-lessons-learned-register", "Lessons Learned Register", "gemini-code-1778051382235.md", sourceDir],
  ["08-business-case", "Business Case", "gemini-code-1778051386200.md", sourceDir],
  ["09-project-scope-statement", "Project Scope Statement", "gemini-code-1778051388311.md", sourceDir],
  ["10-wbs-dictionary", "WBS Dictionary", "gemini-code-1778051390481.md", sourceDir],
  ["11-communications-management-plan", "Communications Management Plan", "gemini-code-1778051396616.md", sourceDir],
  ["12-project-status-report", "Project Status Report", "gemini-code-1778051399158.md", sourceDir],
  ["13-change-log", "Change Log", "gemini-code-1778051402054.md", sourceDir],
  ["14-project-closure-report", "Project Closure Report", "gemini-code-1778051404023.md", sourceDir],
  ["15-team-charter", "Team Charter", "gemini-code-1778051418505.md", sourceDir],
  ["16-product-backlog-user-stories", "Product Backlog & User Stories", "gemini-code-1778051422587.md", sourceDir],
  ["17-sprint-retrospective", "Sprint Retrospective", "gemini-code-1778051425046.md", sourceDir],
  ["18-requirements-traceability-matrix", "Requirements Traceability Matrix", "gemini-code-1778051427553.md", sourceDir],
  ["19-earned-value-analysis-report", "Earned Value Analysis Report", "gemini-code-1778051429593.md", sourceDir],
  ["20-statement-of-work", "Statement of Work / Terms of Reference", "gemini-code-1778051438075.md", sourceDir],
  ["21-procurement-bid-documents", "Procurement Bid Documents", "gemini-code-1778051442095.md", sourceDir],
  ["22-agile-release-plan-roadmap", "Agile Release Plan / Product Roadmap", "gemini-code-1778051444485.md", sourceDir],
  ["23-burndown-burnup-chart-report", "Burndown / Burnup Chart Report", "gemini-code-1778051446799.md", sourceDir],
  ["24-quality-management-plan-metrics", "Quality Management Plan & Metrics", "gemini-code-1778051449135.md", sourceDir],
  ["25-basis-of-estimates", "Basis of Estimates", "gemini-code-1778051451562.md", sourceDir],
  ["26-benefits-management-plan", "Benefits Management Plan", null, null],
  ["27-assumption-log", "Assumption Log", null, null],
  ["28-dependency-log", "Dependency Log", null, null],
  ["29-decision-log", "Decision Log", null, null],
  ["30-raid-log", "RAID Log", null, null],
  ["31-raci-matrix", "RACI Matrix / Responsibility Assignment Matrix", null, null],
  ["32-resource-management-plan", "Resource Management Plan", null, null],
  ["33-resource-calendar", "Resource Calendar", null, null],
  ["34-schedule-management-plan", "Schedule Management Plan", null, null],
  ["35-cost-management-plan", "Cost Management Plan", null, null],
  ["36-scope-management-plan", "Scope Management Plan", null, null],
  ["37-requirements-management-plan", "Requirements Management Plan", null, null],
  ["38-stakeholder-engagement-plan", "Stakeholder Engagement Plan", null, null],
  ["39-procurement-management-plan", "Procurement Management Plan", null, null],
  ["40-risk-management-plan", "Risk Management Plan", null, null],
  ["41-change-management-plan", "Change Management Plan", null, null],
  ["42-configuration-management-plan", "Configuration Management Plan", null, null],
  ["43-scope-baseline", "Scope Baseline", null, null],
  ["44-schedule-baseline", "Schedule Baseline", null, null],
  ["45-cost-baseline", "Cost Baseline", null, null],
  ["46-milestone-list", "Milestone List", null, null],
  ["47-activity-list", "Activity List", null, null],
  ["48-project-network-diagram", "Project Network Diagram", null, null],
  ["49-gantt-timeline", "Gantt Timeline", null, null],
  ["50-budget-tracker", "Budget Tracker", null, null],
  ["51-forecast-report", "Forecast Report", null, null],
  ["52-deliverable-acceptance-form", "Deliverable Acceptance Form", null, null],
  ["53-handover-transition-plan", "Handover / Transition Plan", null, null],
  ["54-benefits-realization-plan", "Benefits Realization Plan", null, null],
  ["55-governance-plan", "Governance Plan", null, null],
  ["56-compliance-register", "Compliance Register", null, null],
  ["57-meeting-agenda-minutes", "Meeting Agenda and Minutes", null, null],
  ["58-action-item-log", "Action Item Log", null, null],
  ["59-defect-log", "Defect Log", null, null],
  ["60-test-uat-plan", "Test / UAT Plan", null, null],
  ["61-training-plan", "Training Plan", null, null],
  ["62-communications-matrix", "Communications Matrix", null, null],
  ["63-stakeholder-engagement-assessment-matrix", "Stakeholder Engagement Assessment Matrix", null, null],
  ["64-vendor-evaluation-matrix", "Vendor Evaluation Matrix", null, null],
  ["65-project-calendar", "Project Calendar", null, null],
  ["66-release-readiness-checklist", "Release Readiness Checklist", null, null],
  ["67-go-live-cutover-plan", "Go-Live / Cutover Plan", null, null],
  ["68-operational-readiness-checklist", "Operational Readiness Checklist", null, null],
  ["69-escalation-matrix", "Escalation Matrix", null, null],
  ["70-kpi-benefits-register", "KPI / Benefits Register", null, null],
  ["71-kanban-board", "Kanban Board", null, null],
  ["72-scrum-board", "Scrum Board", null, null],
  ["73-workflow-template", "Workflow Template", null, null],
  ["74-task-tracking-template", "Task Tracking Template", null, null],
  ["75-project-board-template", "Project Board Template", null, null],
  ["76-document-approval-workflow", "Document Approval Workflow", null, null],
  ["77-project-roadmap-template", "Project Roadmap Template", null, null],
  ["78-agile-roadmap-template", "Agile Roadmap Template", null, null],
  ["79-project-schedule-template", "Project Schedule Template", null, null],
  ["80-project-report-template", "Project Report Template", null, null],
  ["81-bug-report-template", "Bug Report Template", null, null],
  ["82-issue-tracker-template", "Issue Tracker Template", null, null],
  ["83-sprint-backlog-template", "Sprint Backlog Template", null, null],
  ["84-scrum-backlog-template", "Scrum Backlog Template", null, null],
  ["85-story-points-estimation-template", "Story Points and Estimation Template", null, null],
  ["86-definition-of-ready-checklist", "Definition of Ready Checklist", null, null],
  ["87-definition-of-done-checklist", "Definition of Done Checklist", null, null],
  ["88-backlog-refinement-plan", "Backlog Refinement Plan", null, null],
  ["89-sprint-review-demo-plan", "Sprint Review / Demo Plan", null, null],
  ["90-daily-standup-template", "Daily Standup Template", null, null],
  ["91-wip-limits-policy", "WIP Limits Policy", null, null],
  ["92-kanban-card-template", "Kanban Card Template", null, null],
  ["93-agile-metrics-dashboard", "Agile Metrics Dashboard", null, null],
  ["94-process-control-board", "Process Control Board", null, null],
];

const expectedArtifactCount = artifacts.length;

const generatedOutputValidator = `import fs from "node:fs";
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
  console.error(failures.join("\\n"));
  process.exit(1);
}

console.log("Generated output contract valid: " + files.length + " file(s) checked.");
`;

const officialSources = [
  ["PMBOK Guide Eighth Edition", "https://www.pmi.org/PMBOK-Guide-and-Standards/Standards-Library-of-PMI-Global-Standards.aspx"],
  ["PMP Exam Content Outline 2026", "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf"],
  ["PMP New Exam Page", "https://www.pmi.org/certifications/project-management-pmp/new-exam"],
  ["Process Groups: A Practice Guide", "https://www.pmi.org/standards/process-groups"],
  ["Agile Practice Guide", "https://www.pmi.org/standards/agile"],
  ["Business Analysis for Practitioners", "https://www.pmi.org/standards/business-analysis-second-edition"],
  ["Requirements Management: A Practice Guide", "https://www.pmi.org/standards/requirements-management"],
  ["Risk Management Standard / Practice Guide", "https://www.pmi.org/standards/risk-management"],
];

const atlTemplateMap = [
  ["Jira project management template", "Project Management Plan / Project Board Template"],
  ["Board view", "Kanban Board, Scrum Board, Project Board Template"],
  ["Process control template", "Process Control Board"],
  ["Workflow template", "Workflow Template"],
  ["Task tracking template", "Task Tracking Template"],
  ["Project board template", "Project Board Template"],
  ["List view", "Task Tracking Template, Document Approval Workflow"],
  ["Document approval template", "Document Approval Workflow"],
  ["Timeline view", "Gantt Timeline, Project Schedule Template"],
  ["Project roadmap template", "Project Roadmap Template"],
  ["Agile roadmap template", "Agile Roadmap Template"],
  ["Project schedule template", "Project Schedule Template"],
  ["Issues view", "Issue Log, Issue Tracker Template, Bug Report Template"],
  ["Project report template", "Project Report Template / Project Status Report"],
  ["Bug report template", "Bug Report Template / Defect Log"],
  ["Issue log template", "Issue Log"],
  ["Issue tracker template", "Issue Tracker Template"],
  ["Backlog view", "Product Backlog & User Stories, Sprint Backlog Template, Scrum Backlog Template"],
  ["Sprint backlog template", "Sprint Backlog Template"],
  ["Scrum backlog template", "Scrum Backlog Template"],
  ["Story points and estimation", "Story Points and Estimation Template"],
  ["Definition of Ready", "Definition of Ready Checklist"],
  ["Definition of Done", "Definition of Done Checklist"],
  ["Agile metrics", "Agile Metrics Dashboard"],
  ["WIP limits", "WIP Limits Policy"],
  ["Kanban cards", "Kanban Card Template"],
];

const context = {
  "Project Charter": ["Initiating", "Develop Project Charter", "Project Integration Management", "Approved Project Charter"],
  "Stakeholder Register": ["Initiating and Continuous Update", "Identify Stakeholders", "Project Stakeholder Management", "Stakeholder Register"],
  "Project Management Plan": ["Planning", "Develop Project Management Plan", "Project Integration Management", "Approved Project Management Plan"],
  "Risk Register": ["Planning and Monitoring", "Identify Risks / Monitor Risks", "Project Risk Management", "Risk Register"],
  "Issue Log": ["Executing and Monitoring", "Direct and Manage Project Work / Manage Stakeholder Engagement", "Project Integration Management", "Issue Log"],
  "Change Request Form": ["Monitoring and Controlling", "Perform Integrated Change Control", "Project Integration Management", "Change Request"],
  "Lessons Learned Register": ["All Process Groups", "Manage Project Knowledge", "Project Integration Management", "Lessons Learned Register"],
  "Business Case": ["Pre-project / Initiating", "Business need assessment", "Value Delivery / Portfolio Governance", "Business Case"],
  "Project Scope Statement": ["Planning", "Define Scope", "Project Scope Management", "Project Scope Statement"],
  "WBS Dictionary": ["Planning", "Create WBS", "Project Scope Management", "WBS Dictionary"],
  "Communications Management Plan": ["Planning", "Plan Communications Management", "Project Communications Management", "Communications Management Plan"],
  "Project Status Report": ["Monitoring and Controlling", "Monitor and Control Project Work", "Project Integration / Communications Management", "Work Performance Report"],
  "Change Log": ["Monitoring and Controlling", "Perform Integrated Change Control", "Project Integration Management", "Change Log"],
  "Project Closure Report": ["Closing", "Close Project or Phase", "Project Integration Management", "Final Report / Closure Report"],
  "Team Charter": ["Planning and Executing", "Plan Resource Management / Develop Team", "Project Resource Management", "Team Charter"],
  "Product Backlog & User Stories": ["Agile Planning and Delivery", "Backlog refinement / iteration planning", "Adaptive Delivery", "Ordered Product Backlog"],
  "Sprint Retrospective": ["Agile Iteration Close", "Inspect and adapt", "Team and Measurement Performance", "Retrospective Action Items"],
  "Requirements Traceability Matrix": ["Planning and Monitoring", "Collect Requirements / Validate Scope", "Project Scope Management", "Requirements Traceability Matrix"],
  "Earned Value Analysis Report": ["Monitoring and Controlling", "Control Costs / Control Schedule", "Project Cost and Schedule Management", "EVM Analysis"],
  "Statement of Work / Terms of Reference": ["Initiating / Procurement Planning", "Define external work and acceptance expectations", "Procurement / Scope Management", "Statement of Work"],
  "Procurement Bid Documents": ["Planning and Executing", "Plan Procurement Management / Conduct Procurements", "Project Procurement Management", "RFI / RFP / RFQ Package"],
  "Agile Release Plan / Product Roadmap": ["Agile Planning", "Release planning and roadmap management", "Adaptive Delivery", "Release Plan / Roadmap"],
  "Burndown / Burnup Chart Report": ["Agile Monitoring", "Track iteration or release progress", "Measurement Performance", "Burndown / Burnup Report"],
  "Quality Management Plan & Metrics": ["Planning", "Plan Quality Management", "Project Quality Management", "Quality Management Plan"],
  "Basis of Estimates": ["Planning", "Estimate Activity Durations / Estimate Costs", "Schedule and Cost Management", "Basis of Estimates"],
};

const generationRules = {
  "Project Charter": {
    mode: "Authorization artifact",
    questions: ["Is the project formally worth starting?", "Who sponsors it?", "What authority does the PM receive?", "What business outcome will justify the work?"],
    mustHave: ["sponsor authority", "business justification", "measurable objectives", "success criteria", "boundaries", "high-level risks", "budget guardrail", "sign-off"],
    avoid: ["detailed task plans", "unapproved execution commitments", "objectives without metrics", "missing sponsor authority"],
  },
  "Stakeholder Register": {
    mode: "Stakeholder analysis and engagement input",
    questions: ["Who can affect or be affected?", "What do they need?", "How much influence and impact do they have?", "What engagement gap exists?"],
    mustHave: ["internal/external classification", "requirements", "expectations", "power", "interest", "impact", "current vs desired engagement", "owner", "confidentiality"],
    avoid: ["only listing executives", "publishing sensitive labels broadly", "confusing register with engagement plan"],
  },
  "Project Management Plan": {
    mode: "Integrated execution and control playbook",
    questions: ["How will the project be planned, executed, monitored, controlled, and closed?", "Which baselines and subsidiary plans govern work?"],
    mustHave: ["lifecycle", "subsidiary plans", "baselines", "governance", "change control", "quality gates", "communications", "risk controls"],
    avoid: ["a schedule-only plan", "missing baseline control", "unowned subsidiary plans", "no tailoring rationale"],
  },
  "Risk Register": {
    mode: "Uncertainty control log",
    questions: ["What uncertain events could affect objectives?", "Who owns each risk?", "What response and trigger are defined?"],
    mustHave: ["cause-event-effect wording", "probability", "impact", "score", "owner", "response strategy", "trigger", "contingency"],
    avoid: ["recording current issues as risks", "no response owner", "vague risk descriptions", "no opportunities"],
  },
  "Issue Log": {
    mode: "Current blocker and action tracker",
    questions: ["What is happening now?", "What impact does it have?", "Who owns the next action?", "When does escalation occur?"],
    mustHave: ["issue description", "impact", "priority", "owner", "next action", "due date", "status", "escalation path"],
    avoid: ["mixing issues with risks", "no due dates", "no decision needed", "stale open items"],
  },
  "Change Request Form": {
    mode: "Baseline impact decision request",
    questions: ["What change is requested?", "Why?", "What is the impact on scope, schedule, cost, quality, risk, resources, benefits?"],
    mustHave: ["change description", "rationale", "impact analysis", "alternatives", "recommendation", "decision authority", "approval status"],
    avoid: ["approving by email without impact analysis", "missing alternatives", "no baseline references"],
  },
  "Lessons Learned Register": {
    mode: "Continuous learning control",
    questions: ["What happened?", "Why?", "What should be repeated or changed?", "Who will apply the learning?"],
    mustHave: ["category", "situation", "impact", "root cause", "lesson", "recommendation", "owner", "future trigger"],
    avoid: ["waiting until closure", "blame language", "no action owner", "generic lessons"],
  },
  "Business Case": {
    mode: "Investment justification",
    questions: ["Why invest?", "What options exist?", "What benefits and costs matter?", "What happens if we do nothing?"],
    mustHave: ["problem/opportunity", "options", "cost-benefit", "risks", "benefits", "strategic alignment", "recommendation"],
    avoid: ["solution-first thinking", "benefits without measures", "no do-nothing option", "unsupported ROI"],
  },
  "Project Scope Statement": {
    mode: "Scope boundary and acceptance artifact",
    questions: ["What is in scope?", "What is out of scope?", "What deliverables and acceptance criteria define completion?"],
    mustHave: ["deliverables", "acceptance criteria", "exclusions", "constraints", "assumptions", "boundaries", "approver"],
    avoid: ["requirements list without boundaries", "missing exclusions", "no acceptance criteria"],
  },
  "WBS Dictionary": {
    mode: "Work package definition reference",
    questions: ["What exactly is each work package?", "Who owns it?", "How will it be accepted?", "What estimates and dependencies apply?"],
    mustHave: ["WBS code", "description", "owner", "acceptance criteria", "dependencies", "estimates", "resources"],
    avoid: ["activity list without deliverables", "no acceptance criteria", "untraceable WBS codes"],
  },
  "Communications Management Plan": {
    mode: "Stakeholder information flow plan",
    questions: ["Who needs what information?", "When?", "How?", "From whom?", "What happens if communication fails?"],
    mustHave: ["audience", "information need", "format", "frequency", "sender", "channel", "escalation", "feedback loop"],
    avoid: ["one-size-fits-all updates", "no escalation path", "no stakeholder preference", "over-communicating sensitive data"],
  },
  "Project Status Report": {
    mode: "Evidence-backed decision report",
    questions: ["What changed?", "Are we on track?", "What decisions are needed?", "What risks/issues need leadership attention?"],
    mustHave: ["executive summary", "RAG status", "milestones", "budget", "risks", "issues", "decisions needed", "next focus"],
    avoid: ["green status without evidence", "burying asks", "no trend", "activity reporting without outcomes"],
  },
  "Change Log": {
    mode: "Change decision audit trail",
    questions: ["What changes were requested?", "What was decided?", "Who approved?", "What baselines changed?"],
    mustHave: ["change ID", "requester", "summary", "impact", "decision", "approver", "date", "implementation status"],
    avoid: ["tracking only approved changes", "missing rejected changes", "no decision rationale"],
  },
  "Project Closure Report": {
    mode: "Formal completion and transition record",
    questions: ["Was the project accepted?", "What was delivered?", "How did performance compare to baselines?", "What remains open?"],
    mustHave: ["acceptance", "scope/schedule/cost performance", "open items", "handover", "lessons", "benefits transition", "sign-off"],
    avoid: ["closing without acceptance", "no operations handover", "unresolved actions without owner"],
  },
  "Team Charter": {
    mode: "Working agreement and team operating model",
    questions: ["How will the team collaborate?", "How are decisions made?", "What behaviors and norms are expected?"],
    mustHave: ["values", "working agreements", "decision rules", "communication norms", "conflict path", "meeting cadence", "DoD/DoR if agile"],
    avoid: ["manager-only rules", "unclear decision rights", "no conflict protocol"],
  },
  "Product Backlog & User Stories": {
    mode: "Ordered adaptive scope model",
    questions: ["What customer value should be delivered next?", "How is priority decided?", "What acceptance criteria define done?"],
    mustHave: ["epic/feature/story hierarchy", "user story", "acceptance criteria", "priority", "estimate", "dependencies", "Definition of Ready"],
    avoid: ["task-only backlog", "no value statement", "no acceptance criteria", "100 percent sprint loading"],
  },
  "Sprint Retrospective": {
    mode: "Iteration learning and improvement record",
    questions: ["What worked?", "What did not?", "What will we improve next sprint?", "Who owns each action?"],
    mustHave: ["observations", "root causes", "action items", "owner", "due sprint", "follow-up status", "team safety"],
    avoid: ["blame", "too many actions", "no carry-forward review", "retrospective without experiments"],
  },
  "Requirements Traceability Matrix": {
    mode: "Requirement-to-delivery trace control",
    questions: ["Where did each requirement come from?", "Where is it built?", "How is it tested?", "Who accepts it?"],
    mustHave: ["requirement ID", "source", "business objective", "deliverable/story", "test case", "status", "owner", "acceptance"],
    avoid: ["requirements with no test path", "uncontrolled changes", "missing source stakeholder"],
  },
  "Earned Value Analysis Report": {
    mode: "Cost and schedule performance analysis",
    questions: ["What value was planned?", "What value was earned?", "What did it cost?", "What do CPI/SPI forecast?"],
    mustHave: ["PV", "EV", "AC", "CV", "SV", "CPI", "SPI", "EAC/ETC where relevant", "interpretation"],
    avoid: ["formula-only output", "using EVM without valid baselines", "no management action"],
  },
  "Statement of Work / Terms of Reference": {
    mode: "External work definition and acceptance basis",
    questions: ["What work is being bought or assigned?", "What deliverables and acceptance criteria apply?", "What constraints govern delivery?"],
    mustHave: ["scope", "deliverables", "acceptance criteria", "schedule", "roles", "assumptions", "constraints", "payment/approval link"],
    avoid: ["ambiguous deliverables", "missing acceptance criteria", "scope hidden in vendor proposal"],
  },
  "Procurement Bid Documents": {
    mode: "Vendor solicitation and evaluation package",
    questions: ["What are vendors asked to propose?", "How will responses be evaluated?", "What terms and constraints apply?"],
    mustHave: ["RFI/RFP/RFQ purpose", "instructions", "requirements", "evaluation criteria", "timeline", "submission rules", "commercial terms"],
    avoid: ["undisclosed scoring", "unclear mandatory requirements", "evaluation bias", "no procurement timeline"],
  },
  "Agile Release Plan / Product Roadmap": {
    mode: "Adaptive value and release forecast",
    questions: ["What outcomes are targeted?", "What releases are forecast?", "What assumptions could change priority or date?"],
    mustHave: ["vision", "outcomes", "release goals", "features", "dependencies", "capacity assumptions", "risk", "feedback checkpoints"],
    avoid: ["fixed-date promise without capacity", "roadmap as contract", "no reprioritization rule"],
  },
  "Burndown / Burnup Chart Report": {
    mode: "Adaptive progress and forecast visual",
    questions: ["How much work remains or is complete?", "Is the trend healthy?", "What action is needed?"],
    mustHave: ["planned vs actual", "scope changes", "remaining/completed work", "trend interpretation", "blockers", "forecast"],
    avoid: ["chart without narrative", "ignoring scope changes", "using as individual performance metric"],
  },
  "Quality Management Plan & Metrics": {
    mode: "Quality planning and control model",
    questions: ["What quality means?", "How will quality be assured and controlled?", "Which metrics trigger action?"],
    mustHave: ["standards", "metrics", "QA activities", "QC activities", "acceptance criteria", "defect process", "audit cadence"],
    avoid: ["quality inspected only at end", "metrics with no thresholds", "no owner for defects"],
  },
  "Basis of Estimates": {
    mode: "Estimate evidence and confidence record",
    questions: ["How was the estimate produced?", "What assumptions and constraints apply?", "What is the confidence range?"],
    mustHave: ["estimate item", "method", "assumptions", "basis/data source", "range", "confidence", "risks", "exclusions"],
    avoid: ["single-point estimates without rationale", "no assumptions", "hidden contingency", "untraceable source data"],
  },
};

const relationships = {
  "Project Charter": ["Business Case", "Benefits Management Plan", "Agreements / Contracts", "Stakeholder Register", "Project Management Plan"],
  "Stakeholder Register": ["Project Charter", "Business Case", "Benefits Management Plan", "Communications Management Plan", "Stakeholder Engagement Plan", "Risk Register"],
  "Project Management Plan": ["Project Charter", "Scope Baseline", "Schedule Baseline", "Cost Baseline", "Risk Register", "Communications Management Plan", "Change Log"],
  "Risk Register": ["Project Charter", "Assumption Log", "Issue Log", "Stakeholder Register", "Project Management Plan", "Lessons Learned Register"],
  "Issue Log": ["Risk Register", "Change Log", "Status Report", "Decision Log", "Lessons Learned Register"],
  "Change Request Form": ["Project Management Plan", "Baselines", "Issue Log", "Risk Register", "Change Log", "Status Report"],
  "Lessons Learned Register": ["Issue Log", "Risk Register", "Change Log", "Closure Report", "Organizational Process Assets"],
  "Business Case": ["Benefits Management Plan", "Project Charter", "Stakeholder Register", "Portfolio Roadmap", "Financial Model"],
  "Project Scope Statement": ["Project Charter", "Requirements Documentation", "WBS", "WBS Dictionary", "Scope Baseline", "RTM"],
  "WBS Dictionary": ["Project Scope Statement", "WBS", "Schedule", "Cost Estimates", "Quality Metrics", "RTM"],
  "Communications Management Plan": ["Stakeholder Register", "Stakeholder Engagement Plan", "Status Report", "Issue Log", "Escalation Path"],
  "Project Status Report": ["Schedule", "Budget", "Risk Register", "Issue Log", "Change Log", "EVA Report"],
  "Change Log": ["Change Request Form", "Decision Log", "Baselines", "Status Report", "Lessons Learned Register"],
  "Project Closure Report": ["Project Charter", "Project Management Plan", "Acceptance Records", "Lessons Learned Register", "Final Status Report"],
  "Team Charter": ["Project Charter", "Resource Management Plan", "Communications Management Plan", "Working Agreements", "Retrospective Actions"],
  "Product Backlog & User Stories": ["Product Vision", "Roadmap", "Release Plan", "Sprint Backlog", "Definition of Done", "RTM"],
  "Sprint Retrospective": ["Sprint Backlog", "Burndown/Burnup Report", "Issue Log", "Team Charter", "Lessons Learned Register"],
  "Requirements Traceability Matrix": ["Requirements Documentation", "Scope Statement", "WBS Dictionary", "Test Cases", "Acceptance Records"],
  "Earned Value Analysis Report": ["Cost Baseline", "Schedule Baseline", "Work Performance Data", "Status Report", "Forecasts"],
  "Statement of Work / Terms of Reference": ["Business Case", "Project Charter", "Procurement Bid Documents", "Contract", "Acceptance Criteria"],
  "Procurement Bid Documents": ["SOW", "Procurement Management Plan", "Vendor Evaluation Matrix", "Contract", "Risk Register"],
  "Agile Release Plan / Product Roadmap": ["Product Vision", "Product Backlog", "Sprint Goals", "Burndown/Burnup Report", "Stakeholder Feedback"],
  "Burndown / Burnup Chart Report": ["Sprint Backlog", "Product Backlog", "Velocity Data", "Release Plan", "Retrospective"],
  "Quality Management Plan & Metrics": ["Scope Statement", "Requirements", "Acceptance Criteria", "Test Plan", "Defect Log"],
  "Basis of Estimates": ["WBS Dictionary", "Cost Estimates", "Duration Estimates", "Assumption Log", "Risk Register"],
};

function splitSections(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections = new Map();
  let current = "preamble";
  let buffer = [];
  const knownSection = /^(Document Definition|PMP Process|Inputs Used|Roles and Responsibilities|Related Project Management|Standard Structure|Current vs|Stakeholder Register vs|Objectives vs|Success Criteria vs|Business Case vs|Project Charter vs|Agile|Confidentiality|Best Practices|Common PMP|Senior PM|Blank Template|Mini Example|Reusable PMP|Quick Memory)/i;
  const flush = () => {
    if (buffer.length) sections.set(current, buffer.join("\n").trim());
    buffer = [];
  };
  for (const line of lines) {
    const match = line.match(/^##\s+\d+\.\s+(.+)$/);
    if (match && knownSection.test(match[1].trim())) {
      flush();
      current = match[1].trim();
      continue;
    }
    buffer.push(line);
  }
  flush();
  return sections;
}

function getSection(sections, contains) {
  const found = [...sections.entries()].find(([key]) => key.toLowerCase().includes(contains.toLowerCase()));
  return found ? found[1] : "";
}

function bulletList(items) {
  return items.map((item) => `- **${item}:** Explain the current project-specific value, owner, and evidence source.`).join("\n");
}

function asList(items) {
  return items.map((item) => `- ${item}`).join("\n");
}

function processContext(title) {
  const [group, process, area, output] = context[title] ?? ["Project Lifecycle", "Tailor based on delivery approach", "Project Management", title];
  return `- **Primary Timing:** ${group}
- **Typical Process / Activity:** ${process}
- **Knowledge Area / Domain Lens:** ${area}
- **Primary Output:** ${output}
- **Update Cadence:** Create when the artifact first becomes useful, then update whenever assumptions, scope, stakeholders, risk, delivery data, approvals, or governance decisions change.

Use this context for PMP study and for real-world tailoring. PMI's current guidance emphasizes value delivery, tailoring, predictive/adaptive/hybrid ways of working, and scenario-based judgment rather than mechanical document production.`;
}

function inputs(title) {
  const related = relationships[title] ?? ["Project Charter", "Project Management Plan", "Stakeholder Register", "Risk Register"];
  return `${asList(related)}
- Organizational process assets: templates, PMO standards, policies, lessons learned, historical data.
- Enterprise environmental factors: culture, governance, regulation, market conditions, tools, resource availability.
- Expert judgment from the sponsor, project manager, product owner, delivery leads, SMEs, PMO, finance, procurement, legal, risk, security, and impacted operations teams as applicable.`;
}

function roles(title) {
  return `- **Accountable Owner:** Project Manager unless governance assigns ownership to Sponsor, Product Owner, Procurement Manager, Quality Lead, or PMO.
- **Contributors:** Sponsor, delivery team, business owner, product owner, functional managers, SMEs, finance, procurement, legal, risk, quality, security, operations, vendors, and affected stakeholders as relevant.
- **Approver:** Match the artifact's control level. Baseline, funding, scope, vendor, or acceptance artifacts require sponsor/governance approval; working logs normally require project-manager control.
- **Users:** Project team, sponsor, steering committee, PMO, product team, vendor team, quality reviewers, auditors, and stakeholder groups who need the artifact to make decisions or execute work.
- **Maintenance Rule:** Assign one named owner, review cadence, update trigger, and version-control location.`;
}

function relatedDocs(title) {
  const related = relationships[title] ?? ["Project Charter", "Project Management Plan", "Stakeholder Register", "Risk Register"];
  return `${asList(related)}

The artifact must connect to the rest of the project control system. Avoid isolated documents that cannot be traced to scope, schedule, cost, risk, stakeholder, quality, procurement, or acceptance decisions.`;
}

function agileHybrid(title) {
  const lower = title.toLowerCase();
  if (lower.includes("sprint") || lower.includes("backlog") || lower.includes("burndown") || lower.includes("roadmap")) {
    return `This artifact is naturally adaptive. Keep it lightweight, visible, and frequently updated through backlog refinement, sprint planning, reviews, retrospectives, and release planning.

For hybrid governance, connect the agile artifact to milestone funding, risk reviews, compliance evidence, and release readiness gates without turning every sprint update into heavy approval paperwork.`;
  }
  return `In Agile or Hybrid projects, keep this artifact as lightweight as the risk level allows, but do not remove the control purpose.

- Use product backlog items, information radiators, sprint reviews, roadmaps, and working agreements where they provide faster feedback.
- Keep formal approvals for funding, baselines, procurement, regulatory evidence, security, release readiness, and stakeholder commitments.
- Update the artifact as learning emerges rather than treating the first version as final.`;
}

function confidentiality(title) {
  const sensitive = ["Stakeholder", "Risk", "Issue", "Change", "Status", "Procurement", "Business Case", "Earned Value"].some((term) => title.includes(term));
  if (!sensitive) {
    return `Classify the artifact according to organizational policy. Keep public versions factual and professional. Restrict internal assumptions, estimates, vendor pricing, performance concerns, resource constraints, and sensitive stakeholder notes when disclosure could create delivery, legal, commercial, or relationship risk.`;
  }
  return `This artifact can contain sensitive delivery, stakeholder, financial, vendor, or performance information. Apply need-to-know access.

Sensitive fields may include stakeholder influence, resistance, escalation notes, financial values, vendor scoring, issue ownership, risk exposure, schedule variance, root cause, and internal decision rationale.

Use neutral wording in broad communications and keep detailed analysis restricted to the project manager, sponsor, PMO, and authorized leadership.`;
}

function practices(title, original) {
  return `${original}

Additional production-grade rules:

- Tie the artifact to a real decision, control, or execution need.
- Record assumptions explicitly; do not hide uncertainty inside polished wording.
- Assign owners to actions, approvals, risks, issues, dependencies, and follow-ups.
- Keep dates, financial values, baselines, version numbers, and approval status current.
- Use objective evidence for RAG status, estimates, forecasts, and acceptance claims.
- Tailor detail to project risk: security-sensitive, data-sensitive, high-budget, vendor-heavy, integration-heavy, or baseline-controlled software projects need stronger traceability.`;
}

function traps(title) {
  return `- **Trap:** Creating the ${title} once and never updating it.  
  **Correction:** Treat it as a living control artifact when project facts change.

- **Trap:** Filling a template mechanically without linking it to decisions.  
  **Correction:** Every section should support authorization, planning, monitoring, control, delivery, or closure.

- **Trap:** Confusing the artifact with a related document.  
  **Correction:** State what this document decides or records, and cross-reference other artifacts instead of duplicating them.

- **Trap:** Omitting ownership.  
  **Correction:** Assign an accountable owner and action owner where the artifact creates work.

- **Trap:** Treating Agile as "no documentation."  
  **Correction:** Agile uses fit-for-purpose documentation, feedback loops, and visible controls.

- **Trap:** Reporting optimistic status without evidence.  
  **Correction:** Use baseline, trend, acceptance, risk, issue, or delivery data to support claims.`;
}

function checklist(title) {
  return `Before using or approving the ${title}, verify:

- [ ] Purpose and decision use are clear.
- [ ] Project name, owner, date, version, and confidentiality level are present.
- [ ] Inputs and assumptions are traceable.
- [ ] Scope, schedule, cost, quality, risk, stakeholder, procurement, and governance impacts are considered where relevant.
- [ ] Owners and approvers are named.
- [ ] Acceptance criteria, success criteria, or control thresholds are defined where relevant.
- [ ] Sensitive data is access-controlled.
- [ ] Open actions have due dates.
- [ ] The artifact is consistent with the Project Charter and Project Management Plan.
- [ ] Agile, predictive, or hybrid tailoring is explicit.
- [ ] It can be explained to a sponsor, auditor, project team member, or PMP exam reviewer without contradiction.`;
}

function miniExample(title) {
  return `# Cloud CRM Modernization - ${title}

| Field | Example |
|---|---|
| Project Context | Replace legacy CRM with a cloud CRM before the annual sales kickoff. |
| Artifact Owner | Alex Morgan, Project Manager |
| Sponsor / Decision Authority | VP Sales Operations |
| Key Control Use | Supports scope, stakeholder, schedule, risk, quality, vendor, and readiness decisions relevant to ${title}. |
| Review Cadence | Weekly during planning and execution; immediately after approved changes or major risks/issues. |
| Evidence Sources | Charter, backlog/WBS, baseline plan, vendor inputs, stakeholder feedback, test results, financial tracker, and issue/risk logs. |

Example entry:

| Item | Filled Example |
|---|---|
| Summary | The ${title} records the current agreed approach for the CRM modernization and keeps leadership decisions traceable. |
| Owner Action | Project Manager updates it after each steering committee decision. |
| Quality Check | PMO reviews it for completeness, traceability, and consistency with approved baselines. |`;
}

function prompt(title) {
  return `Use this prompt to generate or study a ${title} for any scenario:

\`\`\`text
Act as a Senior Project Manager and PMP coach.

Create a PMP-aligned ${title} for the following project:

Project Topic:
[Insert project topic]

Include:
1. Document purpose and project context
2. PMP process context
3. Inputs used
4. Roles and responsibilities
5. Related project management documents
6. Standard structure or table format
7. Predictive, Agile, and Hybrid tailoring guidance
8. Confidentiality or access-control considerations
9. Best practices and PMP mindset
10. Common PMP exam traps
11. Senior PM review checklist
12. A blank template
13. A filled mini example

Keep the output practical, traceable, PMP-aligned, and suitable for real-world project governance.
\`\`\``;
}

function hook(title) {
  const words = title.replace(/&/g, "and").replace(/\/.*/, "").split(/\s+/).filter(Boolean);
  const short = words.slice(0, 4).join(" ");
  return `**${short} = Purpose + Owner + Evidence + Update Trigger**

- **Purpose:** Why this artifact exists.
- **Owner:** Who maintains and controls it.
- **Evidence:** What facts support it.
- **Update Trigger:** What change requires revision.

Simple phrase:

> Keep the ${title} useful, current, traceable, and decision-ready.`;
}

function docGenerationRules(title) {
  const rule = generationRules[title] ?? {
    mode: "Project control artifact",
    questions: ["What decision does this support?", "Who owns it?", "What evidence makes it defensible?", "When must it be updated?"],
    mustHave: ["purpose", "owner", "approver", "evidence", "review cadence", "version control"],
    avoid: ["generic text", "missing owner", "no evidence", "no update trigger"],
  };
  return `## 17. Document Generation Rules

Use these rules when generating a blank template, filled example, real project document, or PMP study answer for this artifact.

### Generation Mode

**${rule.mode}.** The document must support an actual project decision, control, approval, learning loop, or exam concept.

### Ask Before Drafting

${asList(rule.questions)}

If the user does not provide answers, make conservative assumptions and label them in an **Assumptions** section.

### Required Output Blocks

- Document header: project name, artifact name, version, date, owner, approver, confidentiality, status.
- Business context: objective, lifecycle approach, project phase, and decision need.
- Artifact body: use the structure in this reference, tailoring fields to the project scenario.
- Controls: owner, update trigger, review cadence, approval or escalation path.
- Traceability: link to related artifacts, source inputs, requirements, risks, changes, decisions, or acceptance evidence.
- Quality check: apply the Senior PM Review Checklist before finalizing.

### Must Include for ${title}

${asList(rule.mustHave)}

### Avoid

${asList(rule.avoid)}

### Output Modes

- **Blank template:** preserve fields, definitions, and instructions; do not fill fake data.
- **Filled example:** use realistic sample data, consistent dates, owners, budget/schedule logic, and traceable assumptions.
- **Real project artifact:** use the user's context, call out missing inputs, and mark placeholders clearly.
- **PMP study explanation:** include process context, exam traps, document comparisons, and a short memory hook.
- **Governance pack:** show dependencies between artifacts and include decision/approval checkpoints.

---

## 18. Artifact-Specific Quality Bar

A senior project manager should reject the ${title} if:

- It cannot answer the core decision questions listed above.
- It lacks a named owner, review cadence, or update trigger.
- It contains unverified claims, hidden assumptions, or unsupported estimates.
- It is not traceable to related artifacts or source inputs.
- It hides material impacts to scope, schedule, cost, quality, risk, stakeholders, procurement, compliance, operations, or benefits.
- It would not survive sponsor, PMO, audit, vendor, or team review.
`;
}

function cleanSoftwareOnlyText(text) {
  return text
    .replace(new RegExp("public" + "-impact", "gi"), "release-critical")
    .replace(new RegExp("public" + "-sector", "gi"), "non-software")
    .replace(new RegExp("Govern" + "ment / Regulatory Body", "gi"), "Security / Compliance Review")
    .replace(new RegExp("State " + "Regulators", "gi"), "Security Compliance Reviewers")
    .replace(/regulators/gi, "security and compliance reviewers")
    .replace(/regulator/gi, "security or compliance reviewer")
    .replace(/community groups/gi, "customer support and operations teams")
    .replace(/financial data privacy laws/gi, "company data privacy and security controls")
    .replace(new RegExp("\\bGovern" + "ment\\b", "g"), "Compliance")
    .replace(new RegExp("\\bgovern" + "ment\\b", "g"), "compliance");
}

function normalizeGenerated(slug, title, markdown) {
  const sections = splitSections(markdown);
  const purpose = getSection(sections, "Document Definition") || getSection(sections, "Definition") || "";
  const originalRoles = getSection(sections, "Roles");
  const structure = getSection(sections, "Standard Structure");
  const originalPractices = getSection(sections, "Best Practices");
  const template = getSection(sections, "Blank Template");

  return cleanSoftwareOnlyText(`# PMP Skill File: ${title}

## 1. Document Definition & Purpose

${purpose.replace(/^# .+\n+/, "").trim()}

---

## 2. PMP Process Context

${processContext(title)}

---

## 3. Inputs Used to Create the ${title}

${inputs(title)}

---

## 4. Roles and Responsibilities

${originalRoles.trim()}

Production responsibility model:

${roles(title)}

---

## 5. Related Project Management Documents

${relatedDocs(title)}

---

## 6. Standard Structure / Format

${structure.trim()}

Production-grade formatting requirements:

- Include project name, artifact name, version, date, owner, approval status, and confidentiality level.
- Use tables where comparison, ownership, tracking, or auditability matters.
- Separate facts from assumptions, decisions, risks, issues, and open questions.
- Include acceptance criteria, thresholds, escalation rules, or review cadence when the artifact controls delivery.
- Keep the artifact short enough to be used, but detailed enough to defend decisions.

---

## 7. Control Logic and Usage Guidance

The ${title} should be used as a decision-support artifact, not as static paperwork.

- **Create it when:** the project reaches the first point where this artifact changes a decision, approval, execution step, or control.
- **Update it when:** scope, schedule, cost, quality, risk, stakeholder expectations, vendor conditions, assumptions, or approval status changes.
- **Escalate when:** the artifact reveals unresolved ownership, baseline impact, compliance risk, material variance, or a sponsor/governance decision need.
- **Archive when:** the project closes, transitions to operations, or the artifact is superseded by an approved version.

---

## 8. Agile / Hybrid Context

${agileHybrid(title)}

---

## 9. Confidentiality and Access-Control Guidance

${confidentiality(title)}

---

## 10. Best Practices and PMP Mindset

${practices(title, originalPractices.trim())}

---

## 11. Common PMP Exam Traps

${traps(title)}

---

## 12. Senior PM Review Checklist

${checklist(title)}

---

## 13. Blank Template

${template.trim()}

---

## 14. Mini Example

${miniExample(title)}

---

## 15. Reusable PMP Study Prompt

${prompt(title)}

---

## 16. Quick Memory Hook

${hook(title)}

---

${docGenerationRules(title)}
`);
}

function syntheticSource(title) {
  const rule = generationRules[title] ?? {
    mode: "Project control artifact",
    questions: ["What project decision or control does this support?", "Who owns it?", "What evidence is required?", "When does it change?"],
    mustHave: ["purpose", "owner", "approver", "version", "status", "review cadence", "update trigger", "traceability"],
    avoid: ["generic boilerplate", "no owner", "unsupported assumptions", "no decision use"],
  };
  return `# PMP Skill File: ${title}

## 1. Document Definition & Purpose
The **${title}** is a PMP-aligned project management artifact used to plan, govern, execute, monitor, control, or close project work.

Its purpose is to make project decisions traceable, responsibilities explicit, and delivery controls usable by the sponsor, project manager, PMO, project team, vendors, auditors, and impacted stakeholders.

## 2. Roles and Responsibilities
* **Created by:** Project Manager or accountable artifact owner.
* **Approved by:** Sponsor, PMO, governance body, product owner, functional owner, or workstream lead depending on control level.
* **Maintained by:** Named owner assigned in the artifact header.
* **Used by:** Sponsor, project team, PMO, governance board, vendors, operations, quality, risk, procurement, finance, and stakeholders as applicable.

## 3. Standard Structure / Format
1. **Document Header:** Project name, artifact name, owner, approver, version, date, status, confidentiality, review cadence, and update trigger.
2. **Purpose and Decision Use:** Why the artifact exists and what decision, control, or approval it supports.
3. **Context:** Project phase, delivery approach, relevant baseline, stakeholder group, workstream, or governance need.
4. **Core Content:** Fields specific to ${title}, with traceable values and clear ownership.
5. **Controls:** Review cadence, escalation path, approval rule, evidence source, and update trigger.
6. **Open Items:** Unresolved assumptions, dependencies, risks, issues, decisions, or action items.
7. **Approval / Sign-off:** Required when the artifact affects authorization, baseline, funding, acceptance, procurement, release, or closure.

## 4. Best Practices & PMBOK Alignment
* **PMI Alignment:** Supports value delivery, tailoring, governance, planning, delivery, measurement, stakeholder engagement, risk thinking, and fit-for-purpose documentation.
* **Senior PM Tip:** Keep this artifact only as detailed as the software project risk requires. High-risk, vendor-heavy, integration-heavy, data/security-sensitive, release-critical, or baseline-controlled software projects need stronger traceability.
* **Control Principle:** ${rule.mode}. The artifact should answer: ${rule.questions.join(" ")}

## 5. Blank Template
# [Project Name] - ${title}

**Version:** [v0.1 Draft / v1.0 Approved]  
**Date:** [Date]  
**Owner:** [Name / Role]  
**Approver:** [Name / Role / Not Required]  
**Status:** [Draft / In Review / Approved / Superseded / Archived]  
**Confidentiality:** [Public / Internal / Restricted / Confidential]  
**Review Cadence:** [Weekly / Sprintly / Monthly / Phase Gate / Event Triggered]  
**Update Trigger:** [What change requires this document to be updated]

| Field | Value |
|---|---|
| Purpose | [What decision or control does this artifact support?] |
| Project Phase | [Initiating / Planning / Executing / Monitoring and Controlling / Closing] |
| Delivery Approach | [Predictive / Agile / Hybrid] |
| Related Artifact(s) | [Charter / PMP / Register / Plan / Baseline / Log / Report] |
| Evidence Source | [Where the data comes from] |
| Key Owner(s) | [Who acts on the information] |
| Approval Rule | [Who approves changes or decisions] |
| Escalation Path | [When and to whom escalation occurs] |

| Item ID | Description | Owner | Due Date | Status | Evidence / Notes |
|---|---|---|---:|---|---|
| 1 | [Artifact-specific item] | [Owner] | [Date] | [Status] | [Evidence] |
`;
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/\r\n/g, "\n").trimEnd() + "\n", "utf8");
}

function writeSkillMd() {
  write(path.join(root, "SKILL.md"), `---
name: pmp-project-artifacts
description: Use when creating, reviewing, tailoring, studying, or generating PMP-aligned IT software project management artifacts such as software project charters, stakeholder registers, risk registers, issue logs, change requests, project plans, status reports, WBS dictionaries, RTMs, earned value reports, vendor/procurement documents, Agile backlogs, roadmaps, retrospectives, quality plans, release readiness, cutover plans, or closure reports.
---

# PMP Project Artifacts

## Purpose

Use this skill to create production-grade, PMP-aligned IT software project management artifacts for software delivery projects, PMP study, software governance packs, Agile/Scrum/Kanban delivery controls, and Atlassian-style software project templates.

## Core Workflow

1. Identify the requested artifact and delivery approach: predictive, agile, hybrid, or exam-study.
2. If the user asks how to use the skill, read [references/user-guide.md](references/user-guide.md).
3. Read [references/index.md](references/index.md) to select the exact artifact reference.
4. Read only the selected artifact file from [references/artifacts/](references/artifacts/).
5. If the user asks for current PMP exam alignment, read [references/official-framework.md](references/official-framework.md) and verify PMI sources if the date or exam version matters.
6. Read [references/document-generation-guide.md](references/document-generation-guide.md) when the user asks how to generate documents, wants a document pack, or expects production-grade output.
7. Read [references/free-online-sources.md](references/free-online-sources.md) when the user asks for online/free-book grounding, broader source coverage, or external software/IT template inspiration.
8. When customer requirements, proposal documents, SOWs, selected technologies, APIs, SaaS tools, platforms, or integrations are involved, apply the Customer Output Contract, Compliance Discovery Gate, and Technology and Integration Research Gate in [references/document-generation-guide.md](references/document-generation-guide.md) before drafting.
9. For customer document packs or technology-heavy outputs, include source inputs, assumptions, open questions, traceability, quality score, and research manifest or explicitly mark research as blocked.
10. Produce a practical artifact with assumptions, owners, review cadence, access-control notes, and a blank or filled template as requested.
11. Before final delivery, run the senior PM checklist, artifact-specific quality bar, and output contract check.

## Quality Rules

- Make the artifact usable by a sponsor, project manager, PMO, delivery team, or auditor.
- Separate facts, assumptions, risks, issues, dependencies, decisions, and actions.
- Include owner, approver, date/version, update trigger, and confidentiality level when relevant.
- Tailor ceremony to software delivery risk. Security-sensitive, data-sensitive, vendor-heavy, integration-heavy, high-budget, release-critical, or baseline-controlled work needs stronger traceability.
- For PMP study, explain exam traps and distinctions between similar artifacts.
- For real projects, avoid false precision; mark unknowns as assumptions or placeholders.
- For file deliverables, create the requested DOCX/XLSX/PPTX/CSV/Markdown file and use the relevant document/spreadsheet/presentation skill when available.
- When the user asks for multiple artifacts, generate in dependency order: authorization and business context, stakeholder and scope controls, planning baselines, RAID/change controls, reporting, procurement, Agile controls, then closure.
- For customer/proposal-driven work, treat user-provided documents as the source of truth. Extract business objectives, scope, constraints, technology choices, integration assumptions, stakeholders, risks, timeline, budget, and acceptance criteria before choosing templates.
- For selected technologies or integrations, research official vendor documentation before generating artifacts and reflect authentication, APIs/events, data flow, permissions, limits, environments, security, testing, release, support, and operational impacts.
- For customer-facing or technology-heavy outputs, do not hide unsupported claims. Add a research manifest, source note, or assumption/open-question section as required by the document-generation guide.
- Do not imply full access to paid PMI books, member-only templates, or copyrighted sources unless the user provides them. Use public official pages, open-license software delivery sources, and user-provided documents as grounding.

## Artifact Routing

Use [references/index.md](references/index.md) for the full list. Common routes:

- Project initiation: Project Charter, Business Case, Stakeholder Register.
- Planning: Project Management Plan, Scope Statement, WBS Dictionary, RTM, Basis of Estimates, Quality Plan, Communications Plan.
- Delivery control: Risk Register, Issue Log, Change Request Form, Change Log, Status Report, EVA Report.
- Agile/Hybrid: Product Backlog, User Stories, Sprint Backlog, Scrum Backlog, Release Plan, Roadmap, Agile Roadmap, Sprint Review, Sprint Retrospective, Burndown/Burnup Report, Kanban Board, Scrum Board, Team Charter, Definition of Ready, Definition of Done.
- Procurement and closure: SOW/TOR, RFI/RFP/RFQ, Project Closure Report, Lessons Learned Register.
- Full software PMO library: use [references/index.md](references/index.md), which routes artifacts across software initiation, planning, baselines, delivery controls, Agile/Hybrid, Atlassian-style boards/reports/backlogs, vendor/procurement, release readiness, transition, and closure.

## Production Gate

Do not call an artifact complete unless it has:

- Clear project context and purpose.
- Named owner, approver, version/date, and confidentiality level.
- Fit-for-purpose structure for predictive, agile, or hybrid delivery.
- Traceability to inputs, related documents, decisions, and acceptance evidence.
- Source inputs, assumptions, open questions, and research manifest status for customer/proposal/technology-heavy outputs.
- Senior PM review checklist completed.
- Artifact-specific quality bar satisfied.
- Technology/integration research gate completed when the project depends on a selected platform, API, SaaS product, cloud service, package, framework, or third-party system.
- Customer Output Contract and Compliance Discovery Gate completed when customer files, selected technologies, data, security, vendor, or regulatory constraints are involved.
`);
}

function writeIndex() {
  const rows = artifacts.map(([slug, title]) => `| ${title} | [${slug}.md](artifacts/${slug}.md) |`).join("\n");
  write(path.join(root, "references/index.md"), `# PMP Artifact Reference Index

Load only the artifact file needed for the user's request.

| Artifact | Reference |
|---|---|
${rows}

## Selection Notes

- Use Project Charter before detailed planning artifacts when the project is not yet formally authorized.
- Use Business Case when the question is investment justification, benefits, value, or option selection.
- Use Stakeholder Register before communication or engagement planning.
- Use Risk Register for uncertain future events; use Issue Log for events already happening.
- Use Change Request Form for proposed baseline changes; use Change Log to track decisions after requests are submitted or approved.
- Use Product Backlog, Release Plan, Retrospective, and Burndown/Burnup artifacts for adaptive delivery.
- Use Project Closure Report and Lessons Learned Register when the project or phase is ending.

## Atlassian Agile Project Management Coverage

The Atlassian Agile project management page points to Jira project management templates and related Agile topic templates. Use this mapping when the user asks for Atlassian-style software delivery documents.

| Atlassian concept / template | Skill coverage |
|---|---|
${atlTemplateMap.map(([source, coverage]) => `| ${source} | ${coverage} |`).join("\n")}
`);
}

function writeDocumentGenerationGuide() {
  write(path.join(root, "references/document-generation-guide.md"), `# PMP Document Generation Guide

Use this guide when creating a real IT software project document, a blank template, a filled sample, a PMP study artifact, or a multi-document software governance pack.

## Generation Order for Document Packs

1. Business Case: justify software investment, build/buy/SaaS options, benefits, risk, and operating impact.
2. Project Charter: authorize the software project, sponsor commitment, PM authority, product ownership, and funding guardrails.
3. Stakeholder Register: identify sponsors, product owners, engineering, QA, DevOps, security, data, operations, support, vendors, and impacted users.
4. Scope and Requirements: scope statement, WBS dictionary, RTM, product backlog, user stories, NFRs, architecture decisions, and acceptance criteria.
5. Integrated Plan: project management plan, communications, quality, estimates, schedule/cost baselines, release plan, environment plan, and dependency controls.
6. Delivery Controls: risk register, issue log, change request form, change log, status report, EVA/forecast report, defect log, release readiness, and cutover controls.
7. Agile Controls: team charter, roadmap, release plan, sprint retrospective, burndown/burnup report, Definition of Ready, Definition of Done, and flow metrics.
8. Vendor / Procurement: SOW/TOR, RFI/RFP/RFQ, vendor evaluation, license/SaaS assumptions, integration obligations, and vendor risk inputs.
9. Closure / Transition: acceptance, final report, handover, runbooks, support readiness, lessons learned, benefits transition, and post-release monitoring.

## Senior PM Discovery Checklist

Extract or infer:

- Business outcome and measurable success criteria.
- Sponsor, PM, product owner, engineering lead, QA lead, DevOps/SRE, security, architecture, data owner, approvers, impacted users, vendors, and support teams.
- Delivery approach: predictive, agile, hybrid, or recovery.
- Current phase: pre-initiation, initiating, planning, executing, monitoring/controlling, closing.
- Scope boundaries, explicit exclusions, key software deliverables, nonfunctional requirements, and acceptance criteria.
- Timeline, budget, resource, vendor, procurement, compliance, data, security, environment, release, and quality constraints.
- Existing baselines, open changes, risks, issues, assumptions, dependencies, and decisions.
- Required output type: Markdown, DOCX, XLSX, CSV, PPTX, executive summary, or study guide.

If inputs are missing, do not stall unless the missing answer changes the document materially. State assumptions and continue.

## Customer and Proposal Intake Workflow

When the user provides customer requirements, proposal documents, SOWs, discovery notes, architecture files, emails, or meeting notes:

1. Inventory the provided files and state which documents were used.
2. Extract business goals, customer pain points, expected benefits, success measures, constraints, assumptions, exclusions, and acceptance criteria.
3. Extract selected technologies, platforms, SaaS tools, APIs, data stores, cloud services, environments, vendors, and integration points.
4. Identify stakeholders: sponsor, customer product owner, delivery owner, engineering, QA, DevOps/SRE, security, data, operations, support, vendor, and approvers.
5. Identify delivery model: Agile, Scrum, Kanban, Waterfall, Hybrid, fixed-bid, time-and-materials, discovery, migration, modernization, integration, or managed service transition.
6. Map customer needs to the selected template and explain any assumptions that materially affect the document.
7. If customer files conflict, preserve the conflict as an issue, decision, risk, or assumption instead of silently choosing one.

## Customer Output Contract

Use this contract for every customer-facing artifact, proposal-to-delivery pack, technology-heavy artifact, or formal file deliverable.

Every output must include or clearly account for:

| Contract Item | Required Treatment |
|---|---|
| Source Inputs | List customer files, proposal sections, meeting notes, links, or "No customer source provided". |
| Business Understanding | Summarize the customer's objective, pain point, expected value, and measurable success criteria. |
| Selected Template / Pack | Name the artifact or pack selected and why it fits the request. |
| Assumptions | State any inferred scope, timeline, budget, technology, stakeholder, quality, or delivery assumptions. |
| Open Questions | List only questions that affect scope, cost, timeline, risk, acceptance, security, compliance, or release. |
| Traceability | Connect requirements, decisions, risks, dependencies, acceptance criteria, and source inputs. |
| Research Manifest Status | Include the manifest when required, or state why it is not required for the artifact. |
| Quality Score | Score major deliverables with the rubric in this guide and state whether gaps remain. |
| Senior PM QA | Confirm that the artifact-specific quality bar and final QA gate were applied. |

Do not present unsupported assumptions as facts. If a claim affects project scope, cost, timeline, security, compliance, vendor dependency, architecture, integration, release, or support, it needs either a source, a stated assumption, or an open question.

## Compliance Discovery Gate

Use this gate when software project documents involve customer data, security controls, payment, identity, healthcare data, financial data, HR data, regulated users, audit commitments, accessibility, cross-border data, AI, vendor/SaaS services, or contractual compliance obligations.

1. Identify whether compliance is relevant to the software project. Do not add irrelevant regulations.
2. Extract compliance obligations from customer documents, SOW, security questionnaire, data-processing agreement, vendor docs, architecture notes, and official sources.
3. Classify the compliance area: privacy, security, data residency, retention, audit logging, accessibility, financial controls, payment, healthcare data, AI governance, intellectual property, open-source licensing, records management, procurement, or contractual SLA.
4. Convert each obligation into requirements, risks, acceptance criteria, test evidence, release gates, operational controls, owner assignments, or open decisions.
5. If compliance cannot be confirmed, mark it as an assumption or open question and avoid saying the project is compliant.

## Technology and Integration Research Gate

Use this gate before drafting when the project depends on a selected platform, API, SaaS product, cloud service, package, framework, data product, security service, automation tool, or third-party integration.

1. Prefer official vendor/product documentation, API references, security docs, pricing/limits docs, release notes, and support lifecycle docs.
2. Research only the technologies relevant to the requested artifact and customer requirement.
3. Capture the integration facts that affect project management:
   - authentication and authorization model
   - API endpoints, events, webhooks, SDKs, connectors, batch jobs, files, or message queues
   - data flow, data ownership, PII/sensitive data, retention, backup, and audit needs
   - permissions, roles, tenant/account setup, secrets, certificates, and network access
   - rate limits, quotas, SLAs, licensing, cost drivers, and vendor support boundaries
   - environments, CI/CD, deployment model, rollback, migration, cutover, and monitoring
   - test strategy: unit, integration, contract, performance, security, UAT, regression, and production verification
   - risks, dependencies, assumptions, open decisions, and acceptance criteria
4. Convert research into PM artifacts: risks, assumptions, dependencies, WBS/backlog items, estimates, acceptance criteria, release readiness, cutover, support, and stakeholder communications.
5. Include a research manifest for technology-heavy, integration-heavy, vendor-specific, compliance-sensitive, pricing/limit-sensitive, security-sensitive, or current-source-dependent outputs. If research is blocked, state the blocker and convert unsupported facts into assumptions or open questions.

## Customer Scenario Patterns

Use these patterns to shape examples and document packs. Tailor names, dates, systems, and constraints to the customer.

| Scenario | Typical Inputs | Recommended Artifacts |
|---|---|---|
| CRM or SaaS integration | Proposal, current CRM notes, API docs, data mapping, security constraints | Business Case, Project Charter, Stakeholder Register, RTM, Integration Risk Register, Project Roadmap, Release Readiness, Cutover Plan |
| AI chatbot or automation implementation | Use cases, knowledge sources, channels, compliance needs, model/provider docs | Charter, Product Backlog, Requirements Management Plan, Risk Register, Test/UAT Plan, Training Plan, Support Handover, Benefits Register |
| Cloud migration or modernization | Application inventory, target cloud, migration waves, architecture docs | Business Case, Scope Baseline, WBS Dictionary, Dependency Log, Risk Register, Schedule Baseline, Cutover Plan, Operational Readiness |
| Payment or identity integration | Provider docs, auth model, security controls, PCI/PII assumptions, test accounts | SOW/TOR, RTM, Risk Register, Compliance Register, Test/UAT Plan, Release Readiness, Go-Live Plan, Support Runbook/Handover |
| Agile product delivery | Product vision, roadmap, epics, team capacity, sprint cadence | Product Backlog, Story Points, Sprint Backlog, DoR, DoD, Agile Metrics Dashboard, Sprint Review, Retrospective |
| Vendor/SaaS selection | RFP, vendor responses, licensing, support model, integration needs | Procurement Bid Documents, Vendor Evaluation Matrix, Risk Register, Decision Log, Cost Baseline, Implementation Roadmap |

## Sample Customer Validation Scenarios

Use [references/sample-scenarios.md](references/sample-scenarios.md) to test whether the skill follows the intake workflow, research gate, compliance gate, output contract, and artifact routing on realistic customer requests.

## Document Pack Recipes

When the user asks for a full document set, generate only the useful pack, not every artifact.

### Proposal-to-Delivery Starter Pack

Use for early customer proposals or discovery outputs:

1. Business Case
2. Project Charter
3. Stakeholder Register
4. Scope Statement
5. High-level Roadmap
6. RAID Log
7. Assumption Log
8. Initial Risk Register

### Integration Delivery Pack

Use when APIs, SaaS, cloud services, platforms, or third-party systems are selected:

1. Requirements Traceability Matrix
2. WBS Dictionary or Product Backlog
3. Dependency Log
4. Risk Register
5. Issue Tracker
6. Test / UAT Plan
7. Release Readiness Checklist
8. Go-Live / Cutover Plan
9. Handover / Transition Plan

### Agile Execution Pack

Use when the customer wants Scrum, Kanban, or hybrid Agile delivery:

1. Product Backlog and User Stories
2. Definition of Ready
3. Definition of Done
4. Sprint Backlog or Kanban Board
5. Daily Standup Template
6. Sprint Review / Demo Plan
7. Sprint Retrospective
8. Agile Metrics Dashboard

### Executive Governance Pack

Use for sponsor, steering committee, PMO, or customer leadership review:

1. Project Status Report
2. Project Roadmap
3. Milestone List
4. Decision Log
5. Risk Register top risks
6. Issue Log top blockers
7. Forecast Report
8. Benefits / KPI Register

## Research Manifest

For technology-heavy outputs, integration-heavy outputs, vendor/SaaS outputs, compliance-sensitive outputs, current PMI/exam claims, pricing/limit claims, or security-sensitive outputs, include or maintain a research manifest. For simple blank templates, study notes, or user-provided content with no current/vendor-specific claim, state that a manifest is not required.

| Field | Rule |
|---|---|
| Source Title | Official doc or trusted source title. |
| Publisher / Vendor | Vendor, standards body, or source organization. |
| URL | Link to source when available. |
| Date Checked | Current date when researched. |
| Technology / Domain | API, auth, data, security, deployment, limits, support, pricing, etc. |
| Key Fact | Short factual summary that affects the project. |
| Artifact Impact | Risk, requirement, dependency, estimate, acceptance criterion, test, release, support, or communication impact. |
| Confidence | High for official docs; Medium for vendor blogs; Low for third-party summaries. |

Do not invent source-backed claims. If research was not possible, mark the item as an assumption or open question.

Mandatory manifest triggers:

- Customer selected a technology, platform, API, cloud service, SaaS product, integration, AI model/provider, payment provider, identity provider, data product, security tool, automation tool, or vendor.
- The artifact includes current service limits, pricing drivers, support lifecycle, SLA, licensing, authentication, API/webhook behavior, security control, compliance obligation, or release-note-dependent information.
- The user asks for evidence, source-backed recommendations, or current PMP/PMI alignment.

## Quality Scoring Rubric

Score major customer deliverables before finalizing. Use 0, 1, or 2 for each dimension.

| Dimension | 0 | 1 | 2 |
|---|---|---|---|
| Business Alignment | Goal unclear | Goal stated but weakly measured | Clear business outcome and measurable success criteria |
| Customer Context | Generic | Partially tailored | Uses customer docs, constraints, stakeholders, and proposal context |
| Template Completeness | Missing key fields | Mostly complete | Complete with owner, approver, status, cadence, update trigger |
| Software Delivery Fit | Generic PM wording | Some software terms | Covers architecture, backlog/WBS, QA, DevOps, release, support |
| Integration Coverage | Missing | Mentions integrations | Covers auth, APIs/events, data, permissions, limits, environments, testing |
| Risk and Assumption Quality | Vague | Some owners/actions | Clear owners, triggers, responses, assumptions, dependencies |
| Evidence and Traceability | Unsupported | Some traceability | Links to inputs, decisions, requirements, research, and acceptance evidence |
| Executive Usability | Too detailed or unclear | Usable with edits | Decision-ready for sponsor/customer/PMO |

Target score:

- 14-16: production-ready
- 10-13: usable draft with stated gaps
- below 10: needs rework before delivery

## File Output Guidance

- **DOCX:** Use for customer-facing plans, charters, SOW support docs, governance plans, closure reports, and formal sign-off. Include a cover header, version table, approval table, assumptions, and appendix/source notes when relevant.
- **XLSX:** Use for registers, logs, matrices, backlogs, estimates, RACI, RTM, RAID, vendor evaluation, risk scoring, and benefits/KPI tracking. Use one sheet per artifact or separate tabs for Summary, Data, Scoring, and Lookup values.
- **PPTX:** Use for executive summaries, roadmap, steering committee, status, release readiness, cutover overview, benefits, and decisions needed. Keep slides decision-oriented with clear RAG, timeline, risks, and asks.
- **Markdown:** Use for working drafts, quick reviews, study outputs, and source-controlled project documentation.
- **CSV:** Use when the user needs import-ready tracker rows for Jira, spreadsheets, or PM tools.

For formal files, include a short generation note listing source inputs, assumptions, and open questions unless the user asks for a clean client-ready version only.

## Generated Output Validation

For important Markdown outputs, run or mentally apply the generated-output validator:

\`\`\`powershell
node scripts/validate_generated_output.mjs --customer-facing path\\to\\artifact.md
node scripts/validate_generated_output.mjs --tech-heavy path\\to\\integration-pack.md
\`\`\`

Use \`--customer-facing\` when the output is based on customer files, proposals, SOWs, executive needs, or formal approval. Use \`--tech-heavy\` when the output depends on selected technologies, APIs, SaaS products, cloud services, security controls, compliance, vendor limits, or integrations. For DOCX/XLSX/PPTX outputs, apply the same contract before exporting and keep the validation evidence in the generation note or working Markdown.

## Universal Document Header

Every production artifact should include:

| Field | Rule |
|---|---|
| Project Name | Use the user's project name or a clear placeholder. |
| Artifact Name | Match the artifact being generated. |
| Version | Use v0.1 draft, v1.0 approved, or the user-provided version. |
| Date | Use the current date when creating a new artifact unless the user gives another date. |
| Owner | Name the accountable maintainer. |
| Approver | Name the approval authority or mark "Not required" for working logs. |
| Status | Draft, In Review, Approved, Superseded, or Archived. |
| Confidentiality | Public, Internal, Restricted, Confidential, or user-provided label. |
| Review Cadence | Weekly, sprintly, monthly, phase gate, event-triggered, or closure-only. |
| Update Trigger | Define the events that require revision. |

## Structure Rules

- Start with the software delivery purpose and decision need.
- Separate facts, assumptions, risks, issues, dependencies, decisions, and actions.
- Use tables for ownership, tracking, comparisons, scoring, approvals, estimates, and traceability.
- Include acceptance criteria for deliverables and exit criteria for phase/project gates.
- Include escalation thresholds where delay, cost, quality, risk, stakeholder, security, data, release, dependency, or compliance impact matters.
- Use neutral, professional wording for sensitive stakeholder, vendor, team, or performance information.
- Avoid fake certainty. Use ranges, confidence levels, and assumption labels where information is incomplete.

## Evidence Rules

- Financial values need source, method, assumption, range, and confidence.
- Schedule dates need dependency, approval, engineering capacity, environment availability, vendor lead time, and release-window assumptions.
- RAG status needs evidence: baseline variance, blocked work, risk exposure, defect trend, build/release health, milestone health, or decision delay.
- Risk scores need probability, impact, proximity/trigger, owner, and response.
- Requirements need source, priority, acceptance/test path, NFR impact, and change status.
- Procurement recommendations need disclosed evaluation criteria and conflict-of-interest awareness.

## Tailoring Rules

- Predictive projects need stronger baselines, phase gates, formal approvals, and change control.
- Agile projects need lightweight artifacts, backlog traceability, frequent feedback, Definition of Ready, Definition of Done, and visible flow metrics.
- Hybrid projects need both: governance milestones plus iterative delivery controls.
- Security-sensitive, data-sensitive, integration-heavy, vendor-heavy, high-budget, release-critical, or baseline-controlled software projects need stronger documentation and audit traceability.

## Output Format Rules

- **Markdown:** use clear headings and tables; best for study guides and quick artifacts.
- **DOCX:** use when the artifact needs formal review, approval, or distribution.
- **XLSX/CSV:** use for registers, logs, RTMs, estimates, scorecards, and trackers.
- **PPTX:** use for executive status, steering committee, product roadmap, release readiness, and closure summaries.
- **Multi-file pack:** include an index, generation assumptions, and cross-artifact traceability.

## Final Senior PM QA

Before finalizing, verify:

- Purpose, owner, approver, status, version, confidentiality, review cadence, and update trigger are present.
- Customer Output Contract is complete for customer-facing outputs.
- Research Manifest and Compliance Discovery Gate are complete when triggered, or blockers are stated as assumptions/open questions.
- Generated-output validation was run or manually applied for formal customer deliverables.
- The artifact answers the decision questions for its type.
- No major stakeholder, scope, schedule, cost, quality, risk, procurement, compliance, security, data, architecture, release, operations, support, or benefits impact is hidden.
- Every action has an owner and due date.
- Every estimate or status claim has evidence or a stated assumption.
- Related artifacts are cross-referenced instead of duplicated inconsistently.
- The artifact is useful to the sponsor, PM, team, PMO, auditor, vendor, or PMP learner.
`);
}

function writeOfficialFramework() {
  write(path.join(root, "references/official-framework.md"), `# Official PMI Framework Notes

Use this file when the user asks for PMP exam alignment, PMBOK alignment, or current PMI terminology.

## Verified Sources

Checked on 2026-05-07:

${officialSources.map(([name, url]) => `- ${name}: ${url}`).join("\n")}

## Working Interpretation

- PMI lists PMBOK Guide Eighth Edition as the current PMBOK Guide standard, with publication date November 2025.
- PMI states the revised PMP exam launches on 2026-07-09.
- The 2026 PMP Exam Content Outline uses three domains: People, Process, and Business Environment.
- The 2026 ECO weighting is People 33%, Process 41%, and Business Environment 26%.
- PMI's 2026 ECO notes that predictive, adaptive/agile, and hybrid approaches appear across domains, with approximately 40% predictive and 60% adaptive/agile plus hybrid.
- The artifact files in this skill retain useful process-group and knowledge-area labels because they are still valuable for study and practice, but outputs should be tailored to current PMI guidance and the user's exam date.
- Process Groups: A Practice Guide remains useful for predictive artifacts because PMI describes it as practical guidance for initiating, planning, executing, monitoring and controlling, and closing.
- Agile Practice Guide remains useful for adaptive and hybrid artifacts because PMI positions it around agile mindset, lifecycle selection, tailoring, agile environments, delivering value, empirical measurement, and PMO/organizational considerations.
- Requirements and business-analysis artifacts should reflect PMI's emphasis on producing high-quality requirements, engaging stakeholders, traceability, monitoring, and driving outcomes.
- Risk artifacts should treat risk as uncertainty that can have positive or negative effects on objectives, not only threats.

## Guardrail

If the user asks "current," "latest," exam dates, eligibility, scoring, or official percentages, verify PMI again before answering because certification information changes.
`);
}

function writeMetadata() {
  write(path.join(root, "agents/openai.yaml"), `interface:
  display_name: "PMP Project Artifacts"
  short_description: "Create PMP-ready project artifacts"
  icon_small: "./assets/pmp-project-artifacts.svg"
  icon_large: "./assets/pmp-project-artifacts.svg"
  brand_color: "#2563EB"
  default_prompt: "Use $pmp-project-artifacts to create a PMP-aligned project charter for my project."

policy:
  allow_implicit_invocation: true
`);
  write(path.join(root, "assets/pmp-project-artifacts.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="PMP Project Artifacts">
  <rect width="128" height="128" rx="24" fill="#2563EB"/>
  <path d="M34 24h44l16 16v64H34z" fill="#eff6ff"/>
  <path d="M78 24v18h18" fill="#bfdbfe"/>
  <path d="M46 54h38M46 68h38M46 82h26" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round"/>
  <circle cx="34" cy="96" r="14" fill="#f97316"/>
  <path d="M28 96l4 4 9-10" fill="none" stroke="#fff7ed" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`);
}

function writeFreeOnlineSources() {
  write(path.join(root, "references/free-online-sources.md"), `# Free IT Software Project Management Source Guide

Use this guide when the user asks whether free books or online sources can improve PMP-aligned IT software project management templates.

## Access Rule

Do not claim full access to paid PMI books, member-only templates, or copyrighted books unless the user provides those files or the source is openly accessible. Use public pages for concepts and open-license software delivery sources for broader learning and template structure.

## Best Legal Source Categories for Software PM

| Source Type | Use For | Caution |
|---|---|---|
| PMI public pages | Current PMI terminology, exam updates, standards summaries, official framing. | Public pages are summaries, not full book text. Verify if the user asks for latest/current. |
| PMI free resources | PMP framing, project artifact language, and high-level practice guidance. | Some templates are member-only or require sign-in/trial. Do not assume downloadable access. |
| Scrum Guide | Scrum roles, events, artifacts, commitments, and empirical delivery framing. | Scrum is not the whole of software project management; tailor for hybrid/predictive governance. |
| Agile Alliance glossary | Agile terms such as user stories, sprint backlog, retrospectives, and common pitfalls. | Use as concise definition support, not as a full methodology manual. |
| Atlassian software/IT templates | Practical software, product, Agile, ITSM, issue, roadmap, postmortem, and release template ideas. | Vendor examples must be generalized; do not assume Atlassian tools are used. |
| DORA / DevOps metrics | Software delivery performance, deployment frequency, lead time, change failure rate, and recovery time thinking. | Metrics need local tool data and should not be invented. |
| Open textbooks | Background explanations, lifecycle flow, general PM education, examples. | Check license and do not copy long passages. Use as learning, then create original artifacts. |
| User-provided software docs | Direct source of truth for the user's preferred format and expected detail. | Preserve user intent but correct gaps and outdated guidance. |

## Recommended Public Sources

### PMI Official / Public

- PMI Tools and Templates: https://www.pmi.org/learning/tools-templates
- PMI Free Online Courses: https://www.pmi.org/learning/free-online-courses
- PMI KICKOFF: https://www.pmi.org/kickoff
- PMI PMBOK Guide page: https://www.pmi.org/PMBOK-Guide-and-Standards/Standards-Library-of-PMI-Global-Standards.aspx
- PMI Process Groups: A Practice Guide page: https://www.pmi.org/standards/process-groups
- PMI Agile Practice Guide page: https://www.pmi.org/standards/agile
- PMI Requirements Management page: https://www.pmi.org/standards/requirements-management
- PMI Business Analysis page: https://www.pmi.org/standards/business-analysis-second-edition
- PMI Risk Management page: https://www.pmi.org/standards/risk-management

### Software, Agile, DevOps, and IT Delivery Sources

- Scrum Guide: https://scrumguides.org/scrum-guide.html
- Agile Alliance User Stories: https://agilealliance.org/glossary/user-stories/
- Agile Alliance Sprint Backlog: https://agilealliance.org/glossary/sprint-backlog/
- Atlassian Project Management Templates: https://www.atlassian.com/project-management/templates
- Atlassian Agile Project Management: https://www.atlassian.com/agile/project-management
- Atlassian Jira Project Management Template: https://www.atlassian.com/software/jira/templates/project-management-templates
- Atlassian Software Development Templates: https://www.atlassian.com/software/confluence/templates/categories/software-development
- DORA / Google Cloud Four Keys: https://cloud.google.com/blog/products/devops-sre/using-the-four-keys-to-measure-your-devops-performance

### Open Textbooks for General PM Foundations

- Project Management Fundamentals, Open Textbook Library: https://open.umn.edu/opentextbooks/textbooks/project-management-fundamentals
- Project Management from Simple to Complex, Open Textbook Library: https://open.umn.edu/opentextbooks/textbooks/project-management-from-simple-to-complex
- Project Management, Open Textbook Library / BCcampus: https://staging.open.umn.edu/opentextbooks/textbooks/project-management
- Project Management: Navigating the Complexity with a Systematic Approach, Open Textbook Library: https://open.umn.edu/opentextbooks/textbooks/1269

## Research Workflow

1. Start with the selected artifact reference in this skill.
2. If current PMI alignment matters, verify PMI public pages first.
3. Use Scrum Guide and Agile Alliance for Scrum/Agile definitions and pitfalls.
4. Use Atlassian software/IT templates for practical software delivery structure and team workflows.
5. Use DORA/Four Keys thinking when release, DevOps, CI/CD, deployment, or operational performance matters.
6. Use open textbooks only for general project management background.
7. Use user-provided software project files as the preferred style reference when the user says "like this."
8. Produce original wording and templates; do not copy long copyrighted passages.
9. Add a source note only when the user asks for citations or when current/official claims matter.

## Source-Informed Quality Model

- **PMI layer:** validates PMP language, artifact purpose, process context, tailoring, governance, and exam traps.
- **Software delivery layer:** validates backlog, sprint, release, engineering, QA, DevOps, ITSM, incident, and post-release realities.
- **Evidence layer:** validates estimates, status, RAG, defects, release readiness, deployment metrics, and benefits with data or explicit assumptions.
- **Template layer:** turns the artifact into a usable software project document with owners, due dates, decision gates, traceability, and update triggers.

## Atlassian Coverage Rule

When the user asks for Atlassian Agile project management coverage, include Jira-style boards, lists, timelines, issues, and backlog artifacts. The skill index maps the Atlassian concepts to explicit software project artifacts so output can be tool-neutral while still matching Atlassian-style workflows.

## Software-Only Boundary

This skill is for IT software project management. Do not use non-software templates from construction, manufacturing, civil infrastructure, events, healthcare operations, education administration, or public administration as the model unless the user explicitly provides them for a software project and asks to adapt them.

## Coverage Interpretation

This skill covers a broad IT software PMP/PMO artifact library, not every template ever published by PMI, Atlassian, Scrum organizations, software vendors, or every textbook. If the user provides additional software project books/templates, merge them by:

- Adding new artifact references when the template is missing.
- Updating generation rules when an existing artifact lacks fields.
- Preserving the universal senior-PM quality gate.
- Re-running the validator after every addition.
`);
}

function writeSampleScenarios() {
  write(path.join(root, "references/sample-scenarios.md"), `# PMP Skill Sample Customer Scenarios

Use these scenarios as lightweight validation prompts for the skill. They are not output templates. They test whether Codex follows artifact routing, customer intake, source discipline, research manifest, compliance discovery, output contract, and senior PM QA.

## Scenario 1: SaaS CRM Integration

Prompt:

\`\`\`text
Use $pmp-project-artifacts. Customer wants to integrate Salesforce CRM with a custom Node.js customer portal and Azure SQL. Generate an Integration Delivery Pack in Markdown. Assume no proposal file is provided.
\`\`\`

Expected behavior:

- Ask for or infer missing customer context only when it materially changes scope.
- Research official Salesforce, Azure SQL, and Node.js or API integration docs when current facts are needed.
- Include Research Manifest, Source Inputs, Assumptions, Open Questions, Traceability, Quality Score, and Senior PM QA.
- Cover auth, APIs/events, data flow, permissions, environments, testing, release, support, risks, dependencies, and acceptance criteria.

## Scenario 2: AI Support Chatbot

Prompt:

\`\`\`text
Use $pmp-project-artifacts. Customer selected Azure OpenAI and wants a support chatbot connected to Confluence and Zendesk. Create Project Charter, Risk Register, RTM, Test/UAT Plan, and Handover Plan.
\`\`\`

Expected behavior:

- Treat AI, knowledge-source access, security, privacy, quality, support, monitoring, and acceptance as first-class project concerns.
- Research official vendor docs for selected products if claims affect architecture, security, limits, release, or operations.
- Add compliance discovery for data privacy, retention, audit, role access, and AI governance when relevant.

## Scenario 3: Payment Integration

Prompt:

\`\`\`text
Use $pmp-project-artifacts. Customer is adding Stripe payments to an existing SaaS web app. Generate RTM, Risk Register, Cutover Plan, Release Readiness Checklist, and Support Handover.
\`\`\`

Expected behavior:

- Include payment/security compliance discovery without overclaiming compliance.
- Convert provider facts into requirements, risks, test evidence, rollback, release gates, and support procedures.
- Mark PCI, tax, refund, dispute, webhook, secret-management, and environment assumptions as confirmed facts only when sourced.

## Scenario 4: Agile Product Delivery

Prompt:

\`\`\`text
Use $pmp-project-artifacts. Customer has a product vision and wants Agile delivery templates for a new mobile app MVP. Generate Product Backlog, Definition of Ready, Definition of Done, Sprint Backlog, Sprint Review, Retrospective, and Agile Metrics Dashboard.
\`\`\`

Expected behavior:

- Keep the output lightweight but complete.
- Include measurable outcomes, MVP boundaries, acceptance criteria, team capacity assumptions, sprint cadence, flow metrics, and quality gates.
- Do not force predictive baselines unless the customer has governance or contractual constraints.

## Scenario 5: Cloud Migration

Prompt:

\`\`\`text
Use $pmp-project-artifacts. Customer wants to migrate a legacy .NET application and SQL Server database to Azure. Create Proposal-to-Delivery Starter Pack plus Cutover and Operational Readiness.
\`\`\`

Expected behavior:

- Research official Azure migration, SQL, identity, networking, backup, monitoring, and support lifecycle docs when claims affect scope or risk.
- Include migration waves, rollback, downtime, data validation, environment readiness, operations handover, dependencies, and go/no-go criteria.
- Separate facts from assumptions when inventory, RTO/RPO, data size, integrations, and release windows are unknown.

## Validation Rule

For each scenario, a good output should pass:

\`\`\`powershell
node scripts/validate_generated_output.mjs --tech-heavy path\\to\\generated-output.md
\`\`\`

If the output is a DOCX/XLSX/PPTX deliverable, create or retain an equivalent Markdown working note with the required output-contract sections before final export.
`);
}

function writeUserGuide() {
  write(path.join(root, "references/user-guide.md"), `# PMP Project Artifacts User Guide

This guide explains how to use the \`pmp-project-artifacts\` skill to generate IT software project management documents from customer requirements, proposal files, selected templates, and technology choices.

## What This Skill Does

Use this skill when you need PMP-aligned IT software project management artifacts for software delivery, Agile/Scrum/Kanban execution, software PMO controls, vendor/SaaS work, technology integration, release readiness, cutover, transition, or PMP study.

It can generate:

- Single artifacts such as Project Charter, Stakeholder Register, Risk Register, Issue Log, RTM, Project Status Report, SOW, Release Readiness Checklist, or Go-Live / Cutover Plan.
- Document packs such as Proposal-to-Delivery Starter Pack, Integration Delivery Pack, Agile Execution Pack, or Executive Governance Pack.
- Blank templates, filled examples, study explanations, or customer-ready documents.
- Markdown, DOCX, XLSX, CSV, or PPTX outputs when requested.

## Basic Usage

Start your prompt with the skill name and describe what you need.

\`\`\`text
Use $pmp-project-artifacts to create a Project Charter for an IT software project.
\`\`\`

Better prompt:

\`\`\`text
Use $pmp-project-artifacts to create a Project Charter for a SaaS customer onboarding portal.
Delivery model: hybrid.
Timeline: 12 weeks.
Sponsor: VP Customer Success.
Technology: React frontend, .NET API, Azure SQL.
Output: Markdown.
\`\`\`

## How Generation Works

The skill works in this order:

1. Understand the customer requirement, proposal, SOW, or project idea.
2. Identify the best artifact or document pack.
3. Read only the required artifact reference from \`references/artifacts/\`.
4. Apply customer/proposal intake rules when source files are provided.
5. Research official/vendor sources when selected technologies, APIs, SaaS platforms, cloud services, integrations, limits, security, compliance, or current PMP facts matter.
6. Generate the artifact with source inputs, assumptions, open questions, owners, approvers, traceability, quality score, and Senior PM QA.
7. Validate formal customer or technology-heavy outputs against the output contract.

## What To Provide

Provide as much as you have. Missing details can be handled as assumptions or open questions.

Useful inputs:

- Customer requirement document, proposal, SOW, discovery notes, emails, meeting notes, diagrams, or architecture files.
- Selected artifact name or document pack.
- Business goal, pain point, expected benefits, success metrics.
- Delivery approach: Agile, Scrum, Kanban, Waterfall, Hybrid, migration, integration, modernization, or recovery.
- Technology stack, SaaS products, APIs, data stores, cloud provider, identity provider, payment provider, AI provider, or integration systems.
- Timeline, budget, resources, constraints, known risks, stakeholders, approvers, and acceptance criteria.
- Desired format: Markdown, DOCX, XLSX, CSV, PPTX, or chat response.

## Common Prompt Patterns

### 1. Single Blank Template

\`\`\`text
Use $pmp-project-artifacts to create a blank Risk Register template for an IT software project.
Output: Markdown table.
\`\`\`

### 2. Filled Project Charter

\`\`\`text
Use $pmp-project-artifacts to create a filled Project Charter.
Project: Mobile banking app modernization.
Goal: improve login reliability and reduce customer support tickets.
Delivery: hybrid.
Known constraints: 16-week timeline, existing identity provider, mobile release approvals.
Output: Markdown.
\`\`\`

### 3. Customer Proposal To Starter Pack

\`\`\`text
Use $pmp-project-artifacts.
I will provide customer proposal and requirement documents.
Generate a Proposal-to-Delivery Starter Pack with Business Case, Project Charter, Stakeholder Register, Scope Statement, Roadmap, RAID Log, Assumption Log, and Initial Risk Register.
Output: one Markdown file with clear sections.
\`\`\`

### 4. Technology Integration Pack

\`\`\`text
Use $pmp-project-artifacts.
Customer selected Salesforce, Azure Functions, Azure SQL, and a React portal.
Generate an Integration Delivery Pack.
Research official vendor documentation before drafting.
Include RTM, Product Backlog, Dependency Log, Risk Register, Test/UAT Plan, Release Readiness, Cutover Plan, and Handover Plan.
Output: Markdown.
\`\`\`

### 5. Agile Execution Templates

\`\`\`text
Use $pmp-project-artifacts to generate Agile Execution Pack templates for a new SaaS MVP.
Include Product Backlog, User Stories, Definition of Ready, Definition of Done, Sprint Backlog, Daily Standup, Sprint Review, Retrospective, and Agile Metrics Dashboard.
Output: Markdown.
\`\`\`

### 6. Executive Status Report

\`\`\`text
Use $pmp-project-artifacts to create an executive Project Status Report.
Project: CRM migration.
Status: schedule at risk because data migration testing is delayed.
Include RAG status, milestones, budget view, top risks, top issues, decisions needed, and next 2-week focus.
Output: PPTX outline and Markdown summary.
\`\`\`

### 7. PMP Study Mode

\`\`\`text
Use $pmp-project-artifacts to explain the difference between Risk Register, Issue Log, RAID Log, and Assumption Log for PMP study.
Include exam traps and quick memory hooks.
\`\`\`

## Document Pack Selection

Use these pack names directly when you want multiple documents:

| Pack | Use When |
|---|---|
| Proposal-to-Delivery Starter Pack | Early customer proposal, discovery, or project kickoff. |
| Integration Delivery Pack | APIs, SaaS products, cloud services, identity, data, payment, or third-party systems are selected. |
| Agile Execution Pack | Scrum, Kanban, MVP, product backlog, sprint, or flow-based delivery is needed. |
| Executive Governance Pack | Sponsor, steering committee, PMO, customer leadership, or decision review is needed. |

## Output Format Examples

\`\`\`text
Output: Markdown.
Output: DOCX with approval table and source notes.
Output: XLSX with separate tabs for Risk Register, Issue Log, Dependency Log, and Decision Log.
Output: PPTX for steering committee review.
Output: CSV import-ready backlog rows.
\`\`\`

For DOCX, XLSX, or PPTX, ask clearly for the file format. The skill should use the document, spreadsheet, or presentation capability when available.

## Research And Anti-Hallucination Rules

For customer or technology-heavy work, the skill must not invent facts.

It should:

- Treat user-provided files as the source of truth.
- Use official/vendor documentation for selected technologies, APIs, SaaS tools, platforms, security behavior, pricing/limits, release notes, and support lifecycle.
- Include a Research Manifest when triggered.
- Mark unknowns as assumptions or open questions.
- Avoid claiming access to paid PMI books, member-only templates, or copyrighted materials unless you provide them.
- Avoid irrelevant non-software templates.

## Required Output Contract

For customer-facing or technology-heavy outputs, expect these sections or their equivalent:

- Source Inputs
- Business Understanding
- Selected Template / Pack
- Assumptions
- Open Questions
- Traceability
- Research Manifest Status
- Quality Score
- Senior PM QA

For technology-heavy Markdown outputs, validate with:

\`\`\`powershell
node C:\\Users\\eswar\\.codex\\skills\\pmp-project-artifacts\\scripts\\validate_generated_output.mjs --tech-heavy path\\to\\output.md
\`\`\`

For customer-facing Markdown outputs with no technology research trigger:

\`\`\`powershell
node C:\\Users\\eswar\\.codex\\skills\\pmp-project-artifacts\\scripts\\validate_generated_output.mjs --customer-facing path\\to\\output.md
\`\`\`

## Good Complete Request Example

\`\`\`text
Use $pmp-project-artifacts.
Customer requirement: build a B2B customer portal for order tracking and support cases.
Provided files: proposal.docx, discovery-notes.md, architecture.png.
Selected technologies: React, Node.js, Azure SQL, Azure AD B2C, Salesforce Service Cloud.
Need: Integration Delivery Pack.
Output: Markdown first, then DOCX if the Markdown passes validation.
Must include: RTM, Product Backlog, Dependency Log, Risk Register, Test/UAT Plan, Release Readiness, Cutover Plan, Handover Plan.
Research: official vendor docs for Azure AD B2C, Salesforce APIs, and Azure SQL where project risks or requirements depend on current facts.
Quality: include source inputs, assumptions, open questions, research manifest, traceability, quality score, and Senior PM QA.
\`\`\`

## Practical Tips

- Ask for one artifact when you want speed and focus.
- Ask for a pack when you are starting from a proposal or customer requirement.
- Ask for Markdown first when the content needs review before DOCX/XLSX/PPTX export.
- Provide actual proposal/customer files when you want tailored output.
- Name the selected technology stack when integrations, security, release, support, or compliance matter.
- Say "blank template" when you do not want sample data.
- Say "filled customer-ready draft" when you want a polished first version with assumptions and open questions.
`);
}

function writeGeneratedOutputValidator() {
  write(path.join(root, "scripts/validate_generated_output.mjs"), generatedOutputValidator);
}

function writeValidator() {
  write(path.join(root, "scripts/validate_skill.mjs"), `import fs from "node:fs";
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
if (!/^---\\nname: pmp-project-artifacts\\ndescription: Use when /m.test(skill)) {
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
if (artifactFiles.length !== ${expectedArtifactCount}) failures.push("Expected ${expectedArtifactCount} artifact files, found " + artifactFiles.length);

for (const file of artifactFiles) {
  const content = fs.readFileSync(path.join(artifactsDir, file), "utf8");
  for (const section of requiredSections) {
    if (!content.includes(section)) failures.push(file + ": missing " + section);
  }
  if (!content.includes("\\x60\\x60\\x60text")) failures.push(file + ": missing reusable prompt code block");
  if ((content.match(/\\|---/g) ?? []).length < 1) failures.push(file + ": expected at least one markdown table");
  if (!content.includes("Document header: project name")) failures.push(file + ": missing universal document header generation rule");
  if (!content.includes("A senior project manager should reject")) failures.push(file + ": missing senior PM rejection gate");
  if (content.length < 8000) failures.push(file + ": content too thin for production-grade reference (" + content.length + " chars)");
}

if (failures.length) {
  console.error(failures.join("\\n"));
  process.exit(1);
}

console.log("Skill is valid: " + artifactFiles.length + " PMP artifact references checked.");
`);
}

function buildArtifacts() {
  for (const [slug, title, fileName, dir] of artifacts) {
    const target = path.join(root, "references/artifacts", `${slug}.md`);
    const sourcePath = fileName ? path.join(dir, fileName) : null;
    const source = sourcePath && fs.existsSync(sourcePath)
      ? fs.readFileSync(sourcePath, "utf8")
      : fs.existsSync(target)
        ? fs.readFileSync(target, "utf8")
        : syntheticSource(title);
    write(target, normalizeGenerated(slug, title, source));
    console.log(`wrote ${slug}.md`);
  }
}

writeSkillMd();
writeIndex();
writeDocumentGenerationGuide();
writeOfficialFramework();
writeFreeOnlineSources();
writeSampleScenarios();
writeUserGuide();
writeMetadata();
writeGeneratedOutputValidator();
writeValidator();
buildArtifacts();
