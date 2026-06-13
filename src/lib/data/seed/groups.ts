export interface Group {
  id: string;
  name: string;
  domain: string;
  description: string;
  members: number;
  posts: number;
}

export const groups: Group[] = [
  { id: "g1", name: "Recruitment & TA", domain: "Recruitment", description: "Sourcing, hiring strategy, employer brand and candidate experience.", members: 48200, posts: 1240 },
  { id: "g2", name: "Payroll & Compliance", domain: "Payroll", description: "Statutory updates, payroll ops, and labour-law discussions.", members: 31500, posts: 860 },
  { id: "g3", name: "Learning & Development", domain: "L&D", description: "Capability building, LMS, facilitation and learning design.", members: 27800, posts: 690 },
  { id: "g4", name: "HRBP & Strategy", domain: "HRBP", description: "Business partnering, org design and strategic influence.", members: 39100, posts: 1010 },
  { id: "g5", name: "HR Operations", domain: "Operations", description: "HR tech, processes, analytics and the unglamorous glue.", members: 22400, posts: 540 },
  { id: "g6", name: "Freshers in HR", domain: "Generalist", description: "Breaking into HR — first jobs, interviews and growth.", members: 51300, posts: 1620 },
];
