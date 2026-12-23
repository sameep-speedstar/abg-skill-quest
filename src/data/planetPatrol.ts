import type { AgeBand, MissTag } from '../types';

export interface PlanetMission {
  id: string;
  title: string;
  missTag: MissTag;
  hints: string[];
  commander: string;
  engineer: string;
  diplomat: string;
  plans: { id: string; label: string; correct: boolean }[];
}

const B57: PlanetMission[] = [
  mk('57-p1', 'Ice moon mail', 'perspective-conflict', [
    'Both agree: go slow near ice.',
    'Engineer worries about cold; diplomat wants hello first.',
    'Slow + wave hello at the base.',
  ], 'Fly fast to win!', 'Engines freeze if we rush.', 'Aliens like a friendly wave.', [
    { id: 'a', label: 'Zoom fast, no stops', correct: false },
    { id: 'b', label: 'Go slow and wave at the base', correct: true },
    { id: 'c', label: 'Turn around and leave', correct: false },
  ]),
  mk('57-p2', 'Ring dust', 'perspective-conflict', [
    'Commander says shortcut; engineer says dust hurts paint.',
    'Diplomat says crew looks scary in dust cloud.',
    'Long clean path keeps ship safe and friendly-looking.',
  ], 'Take the dusty shortcut!', 'Dust scratches our solar panels.', 'Clouds make us look like a storm.', [
    { id: 'a', label: 'Shortcut through dust', correct: false },
    { id: 'b', label: 'Clean longer path', correct: true },
    { id: 'c', label: 'Hide behind moon', correct: false },
  ]),
  mk('57-p3', 'Two moons', 'perspective-conflict', ['Everyone wants the package delivered.', 'They disagree on which moon is closer.', 'Check the map star — left moon is closer.'], 'Right moon!', 'Left moon is closer on the chart.', 'Both moons need a gift eventually.', [
    { id: 'a', label: 'Left moon first (map)', correct: true },
    { id: 'b', label: 'Random pick', correct: false },
    { id: 'c', label: 'Drop package in space', correct: false },
  ]),
  mk('57-p4', 'Sleepy station', 'perspective-conflict', ['Station sleeps at quiet hour.', 'Commander says deliver now; diplomat says wait.', 'Wait, then knock softly.'], 'Bang on the door!', 'Quiet hour — batteries recharge.', 'Wake them with a song?', [
    { id: 'a', label: 'Wait for quiet hour to end, knock soft', correct: true },
    { id: 'b', label: 'Loud siren now', correct: false },
    { id: 'c', label: 'Leave without trying', correct: false },
  ]),
  mk('57-p5', 'Snack comet', 'perspective-conflict', ['Comet has crunchy ice snacks.', 'Engineer: sample ice; commander: stick to route.', 'Tiny sample, stay on schedule.'], 'Chase comet for hours!', 'One small ice chip is enough.', 'Comet is a pet now.', [
    { id: 'a', label: 'One small sample, then back on route', correct: true },
    { id: 'b', label: 'Follow comet all day', correct: false },
    { id: 'c', label: 'Ignore water rules', correct: false },
  ]),
];

const B810_REAL: PlanetMission[] = [
  mk('810-p1', 'Volcano moon', 'perspective-conflict', ['Commander: speed; engineer: heat shields; diplomat: smoke looks angry.', 'Combine slow fly + open channel message.', 'Tell them why you move slowly.'], 'Rush through smoke!', 'Heat can crack the hull.', 'Smoke signals can look like attack.', [
    { id: 'a', label: 'Slow flight + radio hello explaining heat', correct: true },
    { id: 'b', label: 'Max speed', correct: false },
    { id: 'c', label: 'Land without talking', correct: false },
  ]),
  mk('810-p2', 'Double crater', 'perspective-conflict', ['Maps disagree on crater depth.', 'Engineer trusts sonar; diplomat trusts locals.', 'Sonar + ask locals which dock is safe.'], 'Pick crater at random.', 'Sonar shows shallow dock on east.', 'Locals mark east as guest dock.', [
    { id: 'a', label: 'East dock (sonar + locals agree)', correct: true },
    { id: 'b', label: 'West deep crater', correct: false },
    { id: 'c', label: 'Hover forever', correct: false },
  ]),
  mk('810-p3', 'Solar flare', 'perspective-conflict', ['Flare coming; commander wants finish; engineer wants shelter.', 'Short shelter pause, then finish hop.', 'Safety first, mission second.'], 'Finish during flare!', 'Shelter behind asteroid 10 minutes.', 'Ignore flare warning.', [
    { id: 'a', label: 'Brief shelter, then deliver', correct: true },
    { id: 'b', label: 'Fly through flare', correct: false },
    { id: 'c', label: 'Cancel forever', correct: false },
  ]),
  mk('810-p4', 'Translator lag', 'perspective-conflict', ['Messages arrive out of order.', 'Diplomat says wait for full sentence.', 'Wait, then confirm plan in one message.'], 'Reply to each word separately.', 'Full message says: meet at dawn.', 'Partial replies confuse allies.', [
    { id: 'a', label: 'Wait, then send one clear plan', correct: true },
    { id: 'b', label: 'Reply after every word', correct: false },
    { id: 'c', label: 'Stop talking', correct: false },
  ]),
  mk('810-p5', 'Cargo tug', 'perspective-conflict', ['Need help pulling heavy crate.', 'Engineer wants tug robot; commander hates delays.', 'Use tug robot once, still on time.'], 'Lift by hand and break arm.', 'Robot tug is faster than manual.', 'Leave crate behind.', [
    { id: 'a', label: 'Robot tug, then continue route', correct: true },
    { id: 'b', label: 'Skip delivery', correct: false },
    { id: 'c', label: 'Drop crate on city', correct: false },
  ]),
];

const B1112: PlanetMission[] = [
  mk('1112-p1', 'Outdated map', 'perspective-conflict', ['Commander map is 5 years old; engineer has live scans.', 'Trust live scan for path; use map only for names.', 'Timestamp on map is older than scan.'], 'Follow paper map only.', 'Scan shows new canyon.', 'Diplomat needs correct place names from map.', [
    { id: 'a', label: 'Route from scan, labels from map', correct: true },
    { id: 'b', label: 'Paper map path into canyon', correct: false },
    { id: 'c', label: 'Guess', correct: false },
  ]),
  mk('1112-p2', 'Conflicting allies', 'perspective-conflict', ['Two stations give different landing codes.', 'Engineer checks checksum; diplomat calls both.', 'Verify code with both before landing.'], 'Land with first code.', 'Checksum fails on code A.', 'Both confirm code B.', [
    { id: 'a', label: 'Confirm matching code with both', correct: true },
    { id: 'b', label: 'Land on code A only', correct: false },
    { id: 'c', label: 'Land nowhere', correct: false },
  ]),
  mk('1112-p3', 'Fuel vs gift', 'perspective-conflict', ['Low fuel; diplomat wants detour gift.', 'Engineer charts minimal detour.', 'Tiny detour within fuel margin.'], 'Huge gift tour.', 'Fuel math allows 2° course change.', 'Ignore fuel gauge.', [
    { id: 'a', label: 'Small detour within fuel plan', correct: true },
    { id: 'b', label: 'Tour every moon', correct: false },
    { id: 'c', label: 'Empty tank on purpose', correct: false },
  ]),
  mk('1112-p4', 'Silent zone', 'perspective-conflict', ['No radio zone for science.', 'Commander wants status bursts; diplomat says silence rule.', 'Fly silent, report after exit.'], 'Chat whole way.', 'Rules forbid radio inside zone.', 'Report after leaving zone.', [
    { id: 'a', label: 'Respect silence, report after', correct: true },
    { id: 'b', label: 'Constant radio', correct: false },
    { id: 'c', label: 'Turn off engines', correct: false },
  ]),
  mk('1112-p5', 'Storm window', 'perspective-conflict', ['Launch window is narrow.', 'Three views on earliest safe minute.', 'Pick time engineer and weather agree.'], 'Launch in peak storm.', 'Weather bot + engineer match 14:05.', 'Ignore weather.', [
    { id: 'a', label: 'Launch at 14:05 shared safe time', correct: true },
    { id: 'b', label: 'Launch at random', correct: false },
    { id: 'c', label: 'Wait a week for fun', correct: false },
  ]),
];

function mk(
  id: string,
  title: string,
  missTag: MissTag,
  hints: string[],
  commander: string,
  engineer: string,
  diplomat: string,
  plans: PlanetMission['plans'],
): PlanetMission {
  return { id, title, missTag, hints, commander, engineer, diplomat, plans };
}

// Fix B57 - use real 5-7 content (B57 variable above)
export const PLANET_BY_BAND: Record<AgeBand, PlanetMission[]> = {
  '5-7': B57,
  '8-10': B810_REAL,
  '11-12': B1112,
};

export function planetMissionsForBand(band: AgeBand): PlanetMission[] {
  return PLANET_BY_BAND[band];
}