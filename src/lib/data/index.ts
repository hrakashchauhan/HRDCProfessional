/**
 * Data access seam. Today these read from in-memory seed fixtures; in phase B2
 * they become repository methods (memory | supabase via a DATA_DRIVER switch),
 * so callers (pages/components) never change when the real backend lands.
 */
import { jobs } from "./seed/jobs";
import { events } from "./seed/events";
import { articles } from "./seed/voice";
import { testimonials } from "./seed/testimonials";
import { pillars } from "./seed/pillars";
import { faqs } from "./seed/faqs";
import { mentors } from "./seed/mentors";
import { policies, policySlugs } from "./seed/policies";
import { users } from "./seed/users";
import { posts } from "./seed/posts";
import { applications } from "./seed/applications";
import type { HrDomain, JobLevel } from "./types";

export const getPillars = () => pillars;
export const getFaqs = () => faqs;
export const getTestimonials = () => testimonials;
export const getMentors = () => mentors;

/* Jobs */
export const getFeaturedJobs = (limit = 4) => jobs.slice(0, limit);
export const getAllJobs = () => jobs;
export const getJobBySlug = (slug: string) => jobs.find((j) => j.slug === slug);

/* Events */
export const getUpcomingEvents = (limit = 3) =>
  [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit);
export const getAllEvents = () => [...events].sort((a, b) => a.date.localeCompare(b.date));
export const getEventBySlug = (slug: string) => events.find((e) => e.slug === slug);

/* Articles */
export const getLatestArticles = (limit = 3) =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
export const getAllArticles = () => [...articles].sort((a, b) => b.date.localeCompare(a.date));
export const getArticleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

/* Filter vocabularies (kept here so UI and data stay in sync) */
export const HR_DOMAINS: HrDomain[] = [
  "Recruitment",
  "Payroll",
  "L&D",
  "Compliance",
  "HRBP",
  "Operations",
  "Generalist",
];
export const JOB_LEVELS: JobLevel[] = ["Fresher", "Mid", "Senior", "Leadership"];

/* Policies */
export const getPolicy = (slug: string) => policies[slug];
export const getPolicySlugs = () => policySlugs;

/* Users & community */
export const getUsers = () => users;
export const getUserByHandle = (handle: string) => users.find((u) => u.handle === handle);
export const getUserById = (id: string) => users.find((u) => u.id === id);
export const getPosts = () => posts;
export const getApplications = () => applications;
