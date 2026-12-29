import data from "./teams.json";
import { words } from "./team-words";

export type Team = (typeof data)[number];
/** From the favourites to the last row of the grid, as the game lists them. */
export const teams: Team[] = data;
export const team = (id: string) => teams.find((t) => t.id === id);
export const aboutTeam = (t: Team) => words[t.id as keyof typeof words];
