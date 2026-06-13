import type { FeedPost } from "../types";

export const posts: FeedPost[] = [
  {
    id: "p1",
    author: "ananya-iyer",
    ago: "2h",
    group: "HRBP",
    body: "Unpopular opinion: most 'strategic HR' decks fail because they lead with HR metrics instead of business outcomes. Reframe attrition as revenue risk and watch the room lean in.",
    likes: 142,
    isVoice: false,
    comments: [
      { author: "karthik-reddy", body: "This. Took me years to learn it.", ago: "1h" },
      { author: "priya-nair", body: "Saving this for my next leadership review 🙌", ago: "45m" },
    ],
  },
  {
    id: "p2",
    author: "sara-pinto",
    ago: "5h",
    group: "Recruitment",
    body: "We started sending a 2-line 'no' email with one specific reason to every final-round candidate. Referral rate from rejected candidates went up. Respect compounds.",
    likes: 98,
    comments: [{ author: "meera-joshi", body: "Stealing this idea, thank you!", ago: "3h" }],
  },
  {
    id: "p3",
    author: "karthik-reddy",
    ago: "1d",
    group: "General",
    body: "Just hosted my first HRDC Delhi meetup. 40 HRs in a room, zero agenda, three hours of the best conversation I've had all year. Community > content, every time.",
    likes: 211,
    comments: [
      { author: "ananya-iyer", body: "So good to see this. The Bengaluru one next? 👀", ago: "20h" },
    ],
  },
  {
    id: "p4",
    author: "meera-joshi",
    ago: "1d",
    group: "Payroll",
    body: "Reminder: the new labour codes are not 'wait and watch' anymore. If your payroll team hasn't mapped wage definitions yet, start this quarter.",
    likes: 64,
    comments: [],
  },
  {
    id: "p5",
    author: "priya-nair",
    ago: "2d",
    group: "Recruitment",
    body: "What's one interview question you've stopped asking because it told you nothing? Mine: 'What's your biggest weakness?' Replaced it with a real work scenario.",
    likes: 87,
    comments: [
      { author: "sara-pinto", body: "'Where do you see yourself in 5 years' — gone.", ago: "1d" },
      { author: "karthik-reddy", body: "Scenario questions are so much better.", ago: "1d" },
    ],
  },
];
