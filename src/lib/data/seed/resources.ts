export type ResourceType = "Template" | "Guide" | "Tool" | "Checklist";
export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  type: ResourceType;
  premium: boolean;
}

export const resources: Resource[] = [
  { id: "r1", title: "Offer Letter Template (India)", description: "A clean, compliant offer letter you can adapt in minutes.", category: "Recruitment", type: "Template", premium: false },
  { id: "r2", title: "90-Day Onboarding Plan", description: "A structured onboarding journey for new joiners.", category: "L&D", type: "Guide", premium: false },
  { id: "r3", title: "POSH Compliance Checklist", description: "Everything your POSH committee needs to stay compliant.", category: "Compliance", type: "Checklist", premium: false },
  { id: "r4", title: "Salary Benchmarking Toolkit", description: "Build defensible compensation bands with this toolkit.", category: "Compensation", type: "Tool", premium: true },
  { id: "r5", title: "Performance Review Framework", description: "A manager-friendly review framework that reduces bias.", category: "HRBP", type: "Guide", premium: true },
  { id: "r6", title: "Exit Interview Template", description: "Ask the questions that actually surface why people leave.", category: "Operations", type: "Template", premium: false },
  { id: "r7", title: "Payroll Year-End Checklist", description: "Close the financial year without surprises.", category: "Payroll", type: "Checklist", premium: true },
  { id: "r8", title: "Employer Brand Audit", description: "Score your candidate experience across the funnel.", category: "Recruitment", type: "Tool", premium: false },
];
