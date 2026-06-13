export interface PolicySection {
  heading: string;
  paragraphs: string[];
}
export interface PolicyDoc {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: PolicySection[];
}

const intro = (subject: string): PolicySection => ({
  heading: "Overview",
  paragraphs: [
    `This page explains ${subject} for HRDC Professional ("HRDC", "we", "us"). By using our website and community platform, you agree to the practices described here.`,
    "We keep our policies in plain language wherever possible. If anything here is unclear, please reach out via our Contact page and we'll be glad to help.",
  ],
});

const contact: PolicySection = {
  heading: "Contact us",
  paragraphs: [
    "Questions about this policy? Email connect@hrdcprofessional.com and a member of our team will respond.",
  ],
};

export const policies: Record<string, PolicyDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "How we collect, use, and protect your personal information.",
    updated: "2026-06-01",
    sections: [
      intro("how we handle your personal data"),
      {
        heading: "Information we collect",
        paragraphs: [
          "When you create an account we collect details such as your name, email, professional role, HR domain and city. We also collect activity on the platform — posts, applications and event registrations — to personalise your experience.",
        ],
      },
      {
        heading: "How we use your information",
        paragraphs: [
          "We use your information to operate the community, personalise recommendations, surface relevant jobs and events, and keep the platform safe. We do not sell your personal data.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can update your profile, control what is public, export your data, or delete your account at any time from your settings. You may unsubscribe from non-essential emails with one click.",
        ],
      },
      contact,
    ],
  },
  cookie: {
    slug: "cookie",
    title: "Cookie Policy",
    summary: "How and why we use cookies and similar technologies.",
    updated: "2026-06-01",
    sections: [
      intro("our use of cookies"),
      {
        heading: "Types of cookies we use",
        paragraphs: [
          "Essential cookies keep you signed in and the site secure. Analytics cookies help us understand how the platform is used so we can improve it. You can control non-essential cookies via your browser or our consent banner.",
        ],
      },
      contact,
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    summary: "The limits of the information and opinions shared on HRDC.",
    updated: "2026-06-01",
    sections: [
      intro("the nature of content on our platform"),
      {
        heading: "Not professional advice",
        paragraphs: [
          "Content on HRDC — including Voice of HR articles and community discussions — reflects the views of individual members, not legal or professional advice. Always consult a qualified professional for decisions specific to your situation.",
        ],
      },
      contact,
    ],
  },
  "user-agreement": {
    slug: "user-agreement",
    title: "User Agreement",
    summary: "The rules of the road for being part of the HRDC community.",
    updated: "2026-06-01",
    sections: [
      intro("the terms of your membership"),
      {
        heading: "Community conduct",
        paragraphs: [
          "Be respectful, be honest, and add value. Harassment, spam, impersonation and discrimination have no place here and may result in removal from the community.",
        ],
      },
      {
        heading: "Your content",
        paragraphs: [
          "You own what you post. By posting, you grant HRDC a licence to display it within the platform. You are responsible for ensuring you have the right to share what you post.",
        ],
      },
      contact,
    ],
  },
  copyright: {
    slug: "copyright",
    title: "Copyright Policy",
    summary: "How we respect intellectual property — and ask you to.",
    updated: "2026-06-01",
    sections: [
      intro("intellectual property and copyright"),
      {
        heading: "Respecting rights",
        paragraphs: [
          "Only post content you created or have permission to share. If you believe content on HRDC infringes your copyright, contact us with details and we will review and act promptly.",
        ],
      },
      contact,
    ],
  },
  brand: {
    slug: "brand",
    title: "Brand Policy",
    summary: "Guidelines for using the HRDC name and logo.",
    updated: "2026-06-01",
    sections: [
      intro("use of our brand assets"),
      {
        heading: "Using our brand",
        paragraphs: [
          "The HRDC Professional name, logo and spark mark are ours. Please don't use them in a way that implies endorsement or partnership without written permission.",
        ],
      },
      contact,
    ],
  },
  accessibility: {
    slug: "accessibility",
    title: "Accessibility Statement",
    summary: "Our commitment to an inclusive, accessible experience.",
    updated: "2026-06-01",
    sections: [
      intro("our commitment to accessibility"),
      {
        heading: "Our standard",
        paragraphs: [
          "We aim to meet WCAG 2.2 AA. That means readable colour contrast, full keyboard navigation, visible focus states, descriptive alt text and proper semantic structure across the platform.",
          "Accessibility is ongoing work. If you hit a barrier, please tell us — we treat accessibility issues as priority fixes.",
        ],
      },
      contact,
    ],
  },
  "guest-controls": {
    slug: "guest-controls",
    title: "Guest & User Controls",
    summary: "What you can do and control as a guest or member.",
    updated: "2026-06-01",
    sections: [
      intro("the controls available to guests and members"),
      {
        heading: "Guests",
        paragraphs: [
          "Guests can browse the public site, preview jobs and events, and read public Voice of HR posts. Creating a free account unlocks applying, registering, posting and messaging.",
        ],
      },
      {
        heading: "Members",
        paragraphs: [
          "Members control profile visibility, notification preferences, privacy settings and security options including two-factor authentication, all from account settings.",
        ],
      },
      contact,
    ],
  },
  grievance: {
    slug: "grievance",
    title: "Grievance Redressal",
    summary: "How to raise a concern and how we'll respond.",
    updated: "2026-06-01",
    sections: [
      intro("how to raise and resolve grievances"),
      {
        heading: "Raising a grievance",
        paragraphs: [
          "If you have a concern about content, conduct or your data, contact our Grievance Officer at connect@hrdcprofessional.com. We acknowledge grievances within 48 hours and aim to resolve them within 30 days.",
        ],
      },
      contact,
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms & Conditions",
    summary: "The agreement between you and HRDC Professional.",
    updated: "2026-06-01",
    sections: [
      intro("the terms governing your use of HRDC"),
      {
        heading: "Acceptable use",
        paragraphs: [
          "Use HRDC lawfully and in line with our User Agreement. We may suspend or remove accounts that violate these terms or harm the community.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these terms from time to time. We'll note the date of the latest update at the top of this page, and significant changes will be communicated to members.",
        ],
      },
      contact,
    ],
  },
};

export const policySlugs = Object.keys(policies);
