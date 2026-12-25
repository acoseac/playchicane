/** The guides, in the order they are listed. The words live in the pages. */
export const guides = [
  {
    slug: "undercut-and-overcut",
    art: "undercut",
    short: "Undercut and overcut",
    title: "Undercut and overcut, explained",
    description:
      "What an undercut and an overcut are in motor racing, when each one works, and the sum a pit wall does before calling a driver in.",
    line: "Two ways to pass a car without ever driving past it.",
    published: "2026-12-25",
  },
  {
    slug: "when-to-pit",
    art: "stop",
    short: "When to pit",
    title: "When should you pit? Race strategy for beginners",
    description:
      "How to choose the right lap for a pit stop: tyre wear, the cost of the pit lane, traffic, and why one lap too late hurts more than one lap too early.",
    line: "A stop costs about twenty seconds. When is it worth it?",
    published: "2026-12-25",
  },
  {
    slug: "racing-in-the-rain",
    art: "rain",
    short: "Racing in the rain",
    title: "Racing in the rain: slicks, intermediates or wets?",
    description:
      "Which tyre to use when it rains in a race, when to change to intermediates or wets, and when to go back to slicks as the track dries.",
    line: "The bravest call of the day, and the easiest to get wrong.",
    published: "2026-12-25",
  },
  {
    slug: "safety-car-strategy",
    art: "safety",
    short: "Safety car strategy",
    title: "Safety car strategy: stop or stay out?",
    description:
      "Why a pit stop is cheaper behind the safety car, who should stop, who should stay out, and how to split two cars.",
    line: "The field bunches up, and a stop goes on sale.",
    published: "2026-12-25",
  },
] as const;

export type Guide = (typeof guides)[number];
export const guide = (slug: Guide["slug"]) => guides.find((g) => g.slug === slug)!;
