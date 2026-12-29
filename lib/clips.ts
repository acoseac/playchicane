/** What the recordings in public/film show. Read this again when they are made again: every place and lap here is in them, or in the same race played to the end. */

export type Answer = "box" | "stay";

export const answers: Record<Answer, { said: string; now: string; title: string; end: string; instead: string }> = {
  box: {
    said: "You said box.",
    now: "Out of the pits in eighteenth, on new tyres.",
    title: "Thirteenth",
    end: "The places came back, one by one. You finished where you were when the call came.",
    instead: "Now try: stay out",
  },
  stay: {
    said: "You said stay out.",
    now: "Up to eleventh. Then, eight laps later, the tyres are gone. The car comes in, and goes back out in seventeenth.",
    title: "Out on lap 45",
    end: "The gearbox broke. That was not your fault.",
    instead: "Now try: box",
  },
};

export const moments = [
  {
    clip: "rain",
    name: "Rain",
    line: "You put rain tyres on early. Now you need the rain to come.",
    label: "A race in Spain. The radar shows rain one lap away, then half the circuit turns wet.",
  },
  {
    clip: "safety",
    name: "Safety car",
    line: "A wheel on the road. Out comes the safety car, and a driver with no grip wants to come in.",
    label: "A race in Portugal. A yellow flag, then the safety car, and a call from a driver who wants new tyres.",
  },
  {
    clip: "radio",
    name: "Dead radio",
    line: "One of your drivers can’t hear you any more. All you have is a board at the side of the road.",
    label: "A race in Australia. The radio of one car breaks, and a pit board takes its place.",
  },
];
