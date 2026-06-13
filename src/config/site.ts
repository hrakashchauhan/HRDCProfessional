/**
 * Single source of truth for brand, navigation, stats and marketing copy.
 * Reused by the navbar, footer, JSON-LD schema and page metadata so numbers
 * and links never drift (the current site shows 320k on Home vs 316k on About
 * — see docs/audit/00-teardown.md #11).
 */

export const siteConfig = {
  name: "HRDC Professional",
  shortName: "HRDC",
  tagline: "Connecting HRs. Empowering Professionals.",
  description:
    "India's largest community built by HRs, for HRs. Grow your influence, expand your network, and unlock new opportunities — jobs, events, mentorship and a thriving peer community.",
  url: "https://hrdcprofessional.com",
  locale: "en-IN",
  email: "connect@hrdcprofessional.com",
  founded: 2018,
  socials: {
    linkedin: "https://www.linkedin.com/company/hrdc-professional/",
    youtube: "https://www.youtube.com/@HRDCProfessional/",
    facebook: "https://www.facebook.com/hrdcprofessional/",
    whatsapp: "https://chat.whatsapp.com/",
  },
} as const;

/** Canonical brand numbers — change here, reflected everywhere. */
export const stats = [
  { value: 8, suffix: "+", label: "Years of service", id: "years" },
  { value: 320000, suffix: "+", label: "Community members", id: "members", format: "compact" },
  { value: 25, suffix: "+", label: "Cities with meetups", id: "cities" },
  { value: 1200, suffix: "+", label: "Verified HR jobs", id: "jobs" },
] as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Community", href: "/community" },
  { label: "Jobs", href: "/jobs" },
  { label: "Events", href: "/events" },
  { label: "Voice of HR", href: "/voice" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "For Companies", href: "/for-companies" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Community",
    items: [
      { label: "What we do", href: "/community" },
      { label: "Voice of HR", href: "/voice" },
      { label: "Member spotlight", href: "/community#spotlight" },
      { label: "Mentorship", href: "/mentorship" },
    ],
  },
  {
    title: "Opportunities",
    items: [
      { label: "Browse jobs", href: "/jobs" },
      { label: "Events & webinars", href: "/events" },
      { label: "For companies", href: "/for-companies" },
      { label: "Join free", href: "/signup" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Login", href: "/login" },
    ],
  },
];

export const policyNav: NavItem[] = [
  { label: "Privacy", href: "/policies/privacy" },
  { label: "Cookie Policy", href: "/policies/cookie" },
  { label: "Disclaimer", href: "/policies/disclaimer" },
  { label: "User Agreement", href: "/policies/user-agreement" },
  { label: "Copyright", href: "/policies/copyright" },
  { label: "Brand", href: "/policies/brand" },
  { label: "Accessibility", href: "/policies/accessibility" },
  { label: "Guest & User Controls", href: "/policies/guest-controls" },
  { label: "Grievance Redressal", href: "/policies/grievance" },
  { label: "Terms", href: "/policies/terms" },
];
