/**
 * What makes each circuit itself, in our own words. Every claim here is one the
 * numbers in circuits.json bear out: run tools/circuits.py after a change to
 * the game and read these again.
 */
export const words = {
  valmara: {
    line: "The season starts here, with a fair test of the whole car.",
    lap: "After corner 2 the road opens up and the cars reach 314 km/h. Then they brake hard for corner 4, at 82. The last corner is just as slow, and it leads onto the straight past the pits.",
    race: "Corners and straights count the same, so no team arrives with an excuse. The surface is kind to tyres. If your car is good here, it will be good in most places.",
  },
  "arunta-flats": {
    line: "Flat, dry and very fast, in the red middle of Australia.",
    lap: "Only four corners have a number, and the cars take one of them at 324 km/h. They are above 250 for most of the lap. The whole place rises and falls by just four metres.",
    race: "This is the easiest circuit of the year on tyres, and the driest: rain comes one weekend in twenty. Speed on the straights wins here, and there is plenty of room to pass.",
  },
  "sable-bay": {
    line: "Smooth, hot and by the sea, with hardly anywhere to pass.",
    lap: "The smoothest road of the season. Corner follows corner through the middle of the lap, and the last one is the slowest, at 69 km/h.",
    race: "The tyres last and rain is rare, so the race is decided by other things: your place on the grid, and the lap you choose to stop. If you qualify badly, you'll spend the afternoon looking at a gearbox.",
  },
  ostiara: {
    line: "Long straights and three places to catch a slipstream.",
    lap: "Even the slowest corner is taken at 96 km/h, so the cars never quite lose their speed. After corner 8 there is more than a kilometre without a real corner, round past the pits.",
    race: "A car that is quick on the straights does well, and passing is possible. The tyres hold up too, so you can wait for the right lap to stop.",
  },
  montara: {
    line: "Up, down and never straight for long. It is hard work.",
    lap: "Ten numbered corners, and a hill of 57 metres. Corner 5 is down to 63 km/h, and three more corners arrive quickly before the line.",
    race: "The road is bumpy and it eats tyres, but passing is hard, so every stop is a risk. A car with good grip in the corners is worth more here than a strong engine.",
  },
  fiorenza: {
    line: "The easiest place of the year to pass.",
    lap: "Corner 1, and then nearly 1.7 kilometres with the foot down before corner 2. The cars are doing 313 km/h when the brakes go on for a corner at 85.",
    race: "Engines matter most and there are three places to catch a slipstream, so no lead is safe. A bad grid place isn't the end of the day.",
  },
  kastellberg: {
    line: "The biggest climb of the season, high in the mountains.",
    lap: "The road climbs 109 metres and comes all the way down again. Seven of the ten numbered corners are taken at 112 km/h or less, and the top speed is one of the lowest of the year.",
    race: "Grip in the corners is nearly everything. Passing is hard, and up here the weather turns: rain comes nearly every second time.",
  },
  "port-lachlan": {
    line: "Walls, bumps and harbour streets.",
    lap: "One of the two shortest laps of the season, and the bumpiest road of all. The cars still reach 335 km/h on the way to corner 1, between the walls.",
    race: "It eats tyres, but it's one of the hardest places to pass. So you need to stop, and you can't afford to come out behind anybody. Pick your lap with care.",
  },
  hollowmere: {
    line: "Fast corners, open country, and clouds on the way.",
    lap: "One long lap, almost six kilometres. Most corners are quick. Only corner 5 goes below 100 km/h.",
    race: "There is some passing, and the tyres do wear, so more than one plan can work. Rain comes four times in ten. Look at the sky before you choose your tyres.",
  },
  "terra-alta": {
    line: "So high up that the engines run out of air.",
    lap: "The shortest time of any lap: under a minute. After corner 1 come more than three kilometres without one real corner. This is the fastest place of the year, at 342 km/h.",
    race: "At 2,200 metres there is 22% less air. Engines give less, cars run hotter and parts fail more often. The road eats tyres, but this is also the cheapest pit stop of the season, so an extra one may pay.",
  },
  kirkwall: {
    line: "The longest lap of the year, and a sky you can't trust.",
    lap: "Almost 5.9 kilometres, and it flows: even the slowest corner is taken at 97 km/h. The road drops 48 metres from its highest point to its lowest.",
    race: "Rain comes every second time. With a lap this long, being on the wrong tyre for one lap costs a lot, so make the call early.",
  },
  drakemoor: {
    line: "The rainiest circuit of the season, deep in the woods.",
    lap: "The road dips after the start, then climbs to 84 metres above its lowest point. On the way down come the slowest corners, 5 and 6, at 78 and 66 km/h.",
    race: "It rains here about two times in three, more than anywhere else. Rain crosses the circuit piece by piece, so one end can be wet while the other is dry. This is where a brave tyre call wins a race.",
  },
  "cape-morrow": {
    line: "Wind, bumps and showers at the end of the land.",
    lap: "Two slow corners sit in the middle of the lap, at 75 and 68 km/h. After corner 8 the road runs free for more than a kilometre.",
    race: "The road is bumpy, and rain comes nearly every second time. There is some passing, so a good plan can beat a good grid place.",
  },
  tsurugi: {
    line: "A long, twisting climb through the trees.",
    lap: "Up through three corners, over the top, and down into the slowest, corner 4, at 64 km/h. Corner 6 is the opposite: the cars go through it at 303.",
    race: "The surface is smooth and kind to tyres, but this is the dearest pit stop of the season, at about 25 seconds. Look after one set, and stop as little as you can.",
  },
  "new-avalon": {
    line: "City streets that eat tyres faster than anywhere else.",
    lap: "Few corners, but hard ones. After the last, at 69 km/h, there are about 1.6 kilometres back round to corner 1, and the cars pass 300 between the walls.",
    race: "No circuit is harder on tyres, and only two are harder to pass on. You will need new tyres, and you will need to come out in clear road.",
  },
  "zephyr-ridge": {
    line: "Nearly a hundred metres up, and a hundred down again.",
    lap: "The climb begins right after corner 1. At the top the cars are 98 metres above the lowest point. Then the road falls away towards corner 7.",
    race: "High in the mountains, with a little less air for everyone. A car that is good in corners does best. Passing is hard, and it rains about four times in ten.",
  },
  "saint-oriel": {
    line: "Round the harbour, up to the church, and nobody gets past.",
    lap: "One of the two shortest laps, and the one with the slowest corner of the season: number 6, at 59 km/h. The streets climb 40 metres from the harbour and come down again. The drivers do it 78 times.",
    race: "This is the hardest place of the year to pass. Saturday matters more than Sunday. On race day, the pit stop is your best chance to gain a place.",
  },
  vinterhavn: {
    line: "The last race, in the far north, and rain is likely.",
    lap: "Corner 1 is slow, then the road climbs for more than a kilometre. It reaches 75 metres above its lowest point. Corner 3, just over the top, is the slowest, at 93 km/h.",
    race: "It rains more often than not. The circuit itself is fair, with corners and straights in balance. If the title is still open, this is a place where it can change hands.",
  },
} as const;
