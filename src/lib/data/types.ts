/**
 * Core domain types for HRDC Professional.
 * The full platform model (User, Profile, Post, Application, Mentorship, …)
 * lands in phase B2; these are the public-facing entities the marketing site
 * renders today. Seed fixtures live in src/lib/data/seed/*.
 */

export type HrDomain =
  | "Recruitment"
  | "Payroll"
  | "L&D"
  | "Compliance"
  | "HRBP"
  | "Operations"
  | "Generalist";

export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";
export type JobLevel = "Fresher" | "Mid" | "Senior" | "Leadership";

export interface Job {
  slug: string;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  remote: boolean;
  type: JobType;
  level: JobLevel;
  domain: HrDomain;
  salaryRange?: string;
  verified: boolean;
  postedAgo: string;
  tags: string[];
  summary?: string;
  responsibilities?: string[];
  requirements?: string[];
}

export type EventFormat = "Online" | "Offline";
export type EventAccess = "Free" | "Premium";

export interface EventItem {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  time: string;
  format: EventFormat;
  access: EventAccess;
  city?: string;
  speaker: string;
  speakerRole: string;
  category: string;
  about?: string;
  agenda?: { time: string; item: string }[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  readMins: number;
  category: string;
  date: string; // ISO
  /** Paragraphs/sections of body content (simple markdown-ish strings). */
  body?: string[];
}

export interface Mentor {
  name: string;
  initials: string;
  role: string;
  company: string;
  domains: HrDomain[];
  focus: string;
  years: number;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  initials: string;
}

export interface Pillar {
  id: string;
  title: string;
  blurb: string;
  icon: string; // lucide icon name
  href: string;
  accent: "indigo" | "coral" | "teal";
}

export interface Faq {
  question: string;
  answer: string;
}

/* ----------------------------- Platform model ----------------------------- */

export type Role = "guest" | "member" | "mentor" | "company" | "admin";
export type ExperienceLevel = "Fresher" | "1–3 years" | "4–7 years" | "8–12 years" | "12+ years";

export interface AppUser {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: Role;
  headline: string;
  location: string;
  company?: string;
  domains: HrDomain[];
  experience: ExperienceLevel;
  about: string;
  skills: string[];
  badges: string[];
  completeness: number; // 0-100
  joined: string; // ISO
  isMentor?: boolean;
  isVerified?: boolean;
}

export interface FeedComment {
  author: string; // handle
  body: string;
  ago: string;
}

export interface FeedPost {
  id: string;
  author: string; // user handle
  ago: string;
  group?: HrDomain | "General";
  body: string;
  likes: number;
  comments: FeedComment[];
  isVoice?: boolean; // long-form Voice of HR post
}

export type ApplicationStatus = "Applied" | "Under review" | "Shortlisted" | "Not selected";

/* ----------------------------- Notifications ------------------------------ */

export type NotificationKind = "like" | "comment" | "mention" | "job" | "event" | "mentor" | "system" | "follow";

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  actor?: string; // user handle
  text: string;
  href: string;
  ago: string;
  read: boolean;
}

/* ------------------------------- Messaging -------------------------------- */

export interface Message {
  id: string;
  from: string; // user handle ("me" for the current user)
  body: string;
  ago: string;
}

export interface Conversation {
  id: string;
  withHandle: string; // the other participant's handle
  lastAgo: string;
  unread: number;
  messages: Message[];
}

/* ------------------------------ Mentorship -------------------------------- */

export type MentorshipStatus = "Requested" | "Accepted" | "Scheduled" | "Completed";

export interface MentorshipSession {
  id: string;
  mentorHandle: string;
  topic: string;
  date: string; // ISO
  time: string;
  status: MentorshipStatus;
}

/* ------------------------------- Spotlight -------------------------------- */

export interface SpotlightMember {
  handle: string;
  reason: string;
  highlight: string;
}

/* --------------------------------- Admin ---------------------------------- */

export type ModerationKind = "post" | "job" | "company" | "comment" | "event";
export type ModerationStatus = "Pending" | "Approved" | "Rejected";

export interface ModerationItem {
  id: string;
  kind: ModerationKind;
  title: string;
  detail: string;
  reporter?: string;
  ago: string;
  status: ModerationStatus;
}

export interface AdminMetric {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
}

