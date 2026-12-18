export const plans = [
  {
    name: "Website Care",
    price: 200,
    intro: "For churches that want a reliable home for their news, services and sermons.",
    benefits: [
      "Hosting review, backups and software updates",
      "Up to two hours of routine website edits, including your supplied monthly newsletter, events and sermon links",
      "Monthly checks of service times, directions and livestream links",
      "A short report on what changed",
    ],
  },
  {
    name: "Website + Outreach",
    price: 350,
    intro: "For churches that want to reach neighbors on Facebook as well as on their website.",
    benefits: [
      "Everything in Website Care",
      "Four Facebook posts a month using your approved news and photos",
      "Or choose two posts and one simple local Facebook ad campaign for a special event",
      "Campaign results in your monthly report",
    ],
    note: "Your church approves the budget and pays Facebook directly for ads.",
  },
];

export const review = "Website cost & hosting review";
export const setup = "New website or redesign";
export const onsite = "On-site AV installation & integration";
export const facebook = "https://www.facebook.com/profile.php?id=61597767268810";
export const contactEmail = "bronsen@truetonestech.com";

export const services = [
  ...plans.map(plan => plan.name), review, setup, onsite,
  "Audio engineering / room tuning", "Sound system installation", "Livestreaming", "Screens & presentations",
  "Networking", "Security", "Several needs / not sure yet",
];
