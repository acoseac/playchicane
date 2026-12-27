import data from "./circuits.json";
import { words } from "./circuit-words";

export type Circuit = (typeof data)[number];
/** In race order. */
export const circuits: Circuit[] = data;
export const circuit = (id: string) => circuits.find((c) => c.id === id);
export const about = (c: Circuit) => words[c.id as keyof typeof words];

export const passing = (n: number) => (n >= 75 ? "Very hard to pass" : n >= 55 ? "Hard to pass" : n >= 42 ? "Some passing" : "Easy to pass");
export const wear = (n: number) => (n >= 65 ? "eats tyres" : n >= 50 ? "wears tyres" : "kind to tyres");
export const suits = (n: number) => (n > 0.6 ? "Fast in corners" : n < 0.4 ? "Fast on straights" : "Good at both");

/** The same rule as SeasonDate.swift: the first race two Sundays into March, then every second week. */
export function day(round: number, year = false) {
  const march = new Date(Date.UTC(1992, 2, 1));
  const toSunday = (7 - march.getUTCDay()) % 7;
  const d = new Date(Date.UTC(1992, 2, 1 + toSunday + 7 + (round - 1) * 14));
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: year ? "numeric" : undefined, timeZone: "UTC" }).format(d);
}

export const lapTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
export const metres = (n: number) => n.toLocaleString("en-US");
/** "the United Kingdom", but "Belgium". */
export const inCountry = (name: string) => (name.startsWith("United") ? `the ${name}` : name);
