/** The same words as the app (Chicane/Help/RulesText.swift). Change both. */
export const promise = "The same rules for all twelve teams.";
export const spirit = "Our own championship’s rules, in the spirit of 1992.";

export const points = [10, 6, 4, 3, 2, 1];
export const pointsNote =
  "Only the first 6 score. Both drivers score for the team.";

export const rounds = [24, 16, 10];
export const roundsNote =
  "Three rounds. The slowest go out, the last 10 fight for the front. Once it starts, the car cannot be changed.";

export type FlagName = "blue" | "black-and-white" | "yellow" | "red" | "chequered";

export const flags: { flag: FlagName; name: string; title: string; text: string }[] = [
  { flag: "blue", name: "Blue flag", title: "A faster car is behind you", text: "It is a lap ahead. Let it by. Some drivers don’t, and some of those are punished." },
  { flag: "black-and-white", name: "Black-and-white flag", title: "Last warning", text: "You are cutting the corners. It is quicker, but carry on and you may be punished." },
  { flag: "yellow", name: "Yellow flag", title: "Danger. No overtaking", text: "Everybody slows down. After a big crash the safety car leads the queue, and lapped cars go round to the back." },
  { flag: "red", name: "Red flag", title: "The race stops", text: "A big crash, or too much rain. If it starts again, you can change tyres first. If rain stops it with three quarters done, the result stands." },
  { flag: "chequered", name: "Chequered flag", title: "The race is over", text: "Penalties that came too late are added now." },
];

export const penalties = [
  { price: "10", unit: "seconds", title: "Stop and go", text: "For causing a crash, cutting corners, ignoring blue flags, a dangerous pit stop or a car outside the rules. The car stops in the pits and nobody may touch it. Too late for that? The seconds are added at the end." },
  { price: "30", unit: "seconds", title: "One kind of dry tyre", text: "In a dry race you must use two. Your engineer warns you. Too late? The seconds are added at the end." },
  { price: "10", unit: "places", title: "One engine too many", text: "You start the next race further back." },
  { price: "5", unit: "places", title: "One gearbox too many", text: "You start the next race further back." },
  { price: "3", unit: "places", title: "Dangerous driving", text: "You start the next race further back." },
  { price: "?", unit: "after the race", title: "The officials can look again", text: "A crash near the end, or a car that failed its check, can cost places when the race is already over." },
];

export const car = [
  { title: "5 engines, 6 gearboxes", text: "For each car, for the whole season. From the second season the teams can vote to change this." },
  { title: "$53.3M to spend", text: "On making the car better. The same for every team." },
  { title: "Two kinds of dry tyre", text: "In a dry race, use at least two of soft, medium and hard." },
  { title: "No filling up", text: "The fuel you start with is all you have." },
];
