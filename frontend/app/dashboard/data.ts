export const postTypes = [
  "Shipped",
  "Building",
  "Looking for",
  "Idea",
] as const;
export type PostType = (typeof postTypes)[number];
export type DashboardPost = {
  id: string;
  title: string;
  body: string;
  type: PostType;
  cover: string;
  image?: string;
  views: number;
  likes: number;
};

export const activity = {
  "7D": {
    stats: [
      [284, "+12%"],
      [12, "+3%"],
      [48, "+8%"],
      [1840, "+24%"],
    ],
    points: [28, 39, 34, 61, 53, 76, 91],
    dates: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  "30D": {
    stats: [
      [1248, "+18%"],
      [32, "+12%"],
      [156, "−4%"],
      [8420, "+24%"],
    ],
    points: [26, 35, 30, 55, 44, 67, 59, 79, 72, 95],
    dates: [
      "Jun 1",
      "Jun 4",
      "Jun 7",
      "Jun 10",
      "Jun 13",
      "Jun 16",
      "Jun 19",
      "Jun 22",
      "Jun 25",
      "Jun 30",
    ],
  },
  "90D": {
    stats: [
      [3650, "+32%"],
      [74, "+22%"],
      [388, "+15%"],
      [20480, "+45%"],
    ],
    points: [17, 30, 24, 42, 49, 45, 67, 62, 88, 100],
    dates: [
      "Apr 1",
      "Apr 10",
      "Apr 20",
      "May 1",
      "May 10",
      "May 20",
      "Jun 1",
      "Jun 10",
      "Jun 20",
      "Jun 30",
    ],
  },
} as const;

export const posts: DashboardPost[] = [
  {
    id: "react-launch",
    title: "Launched my first React app",
    body: "I built a small habit tracker while learning React. It finally ships with keyboard shortcuts and a weekly summary. I’d love feedback on the onboarding flow.",
    type: "Shipped",
    cover: "lilac",
    views: 482,
    likes: 38,
  },
  {
    id: "edtech",
    title: "Looking for an EdTech designer",
    body: "I’m building a tool for peer tutoring on campus and would love to collaborate with a designer who enjoys talking to students and prototyping early.",
    type: "Looking for",
    cover: "pink",
    views: 319,
    likes: 21,
  },
  {
    id: "study-planner",
    title: "Week 3 of my AI study planner",
    body: "This week I tried a simpler way to turn a syllabus into a weekly plan. Next I’m testing how much manual control students want over the schedule.",
    type: "Building",
    cover: "blue",
    views: 267,
    likes: 19,
  },
  {
    id: "build-nights",
    title: "A directory for campus build nights",
    body: "I’d like to collect student-led demo nights and hack sessions in one place. Would your campus use this?",
    type: "Idea",
    cover: "peach",
    views: 164,
    likes: 14,
  },
  {
    id: "api-kit",
    title: "A starter kit for small APIs",
    body: "The first release includes health checks, a local test setup, and examples for common error responses.",
    type: "Shipped",
    cover: "blue",
    views: 232,
    likes: 26,
  },
  {
    id: "reading-list",
    title: "Building a shared reading list",
    body: "I’m working on a tiny app for sharing annotated reading lists with a study group.",
    type: "Building",
    cover: "lilac",
    views: 128,
    likes: 11,
  },
  {
    id: "demo-feedback",
    title: "Looking for demo-day feedback",
    body: "I have a five-minute demo of a browser extension and would love a second opinion on what to show first.",
    type: "Looking for",
    cover: "pink",
    views: 91,
    likes: 8,
  },
  {
    id: "first-prototype",
    title: "First sketches for an open-source map",
    body: "Exploring a community map of accessible study and coworking spaces.",
    type: "Idea",
    cover: "peach",
    views: 74,
    likes: 7,
  },
];

export type Match = {
  name: string;
  role: string;
  score: number;
  interests: string[];
  tone: string;
};

export const matches: Match[] = [
  {
    name: "Maya Patel",
    role: "Product designer",
    score: 96,
    interests: ["Design systems", "EdTech"],
    tone: "pink",
  },
  {
    name: "Jordan Kim",
    role: "Full-stack engineer",
    score: 94,
    interests: ["React", "Startups"],
    tone: "lilac",
  },
  {
    name: "Amara Okafor",
    role: "ML engineer",
    score: 92,
    interests: ["Python", "AI tools"],
    tone: "blue",
  },
  {
    name: "Diego Rivera",
    role: "Early-stage founder",
    score: 89,
    interests: ["Product", "EdTech"],
    tone: "peach",
  },
  {
    name: "Leila Haddad",
    role: "Frontend engineer",
    score: 87,
    interests: ["React", "Accessibility"],
    tone: "lilac",
  },
];

export const requests = [
  { name: "Nina Brooks", role: "UX researcher", tone: "pink" },
  { name: "Ravi Shah", role: "Software engineer", tone: "blue" },
];
