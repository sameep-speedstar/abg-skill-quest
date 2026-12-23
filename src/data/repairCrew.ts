import type { AgeBand, MissTag } from '../types';

export interface RepairOption {
  id: string;
  icon: string;
  label: string;
  correct: boolean;
}

export interface RepairStep {
  role: 'planner' | 'fixer' | 'talker';
  situationEmoji: string;
  whatToDo: string;
  stepHint: string;
  options: RepairOption[];
}

export interface RepairMission {
  id: string;
  title: string;
  sceneEmoji: string;
  missTag: MissTag;
  hints: string[];
  onboardingLine?: string;
  steps: RepairStep[];
}

const mission = (m: RepairMission): RepairMission => m;

const opt = (id: string, icon: string, label: string, correct: boolean): RepairOption => ({
  id,
  icon,
  label,
  correct,
});

export const REPAIR_BY_BAND: Record<AgeBand, RepairMission[]> = {
  '5-7': [
    mission({
      id: '57-r1',
      title: 'Leaky sink',
      sceneEmoji: '🚰💧',
      missTag: 'repair-order',
      hints: ['Water off first.', 'Wrench fixes drip.', 'Kind words last.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🚰',
          whatToDo: 'Pick the safe first step.',
          stepHint: 'Stop the water before you touch the pipe.',
          options: [opt('a', '🛑', 'Turn off water', true), opt('b', '🎨', 'Paint the wall', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Pick a tool that fits a pipe.',
          stepHint: 'A wrench grips nuts — not food.',
          options: [opt('a', '🔧', 'Use wrench', true), opt('b', '🥁', 'Use drumstick', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Say something kind to the neighbor.',
          stepHint: 'Say sorry for noise and that you helped.',
          options: [opt('a', '😊', 'Fixed drip — sorry for noise!', true), opt('b', '😠', 'Your sink is ugly!', false)],
        },
      ],
    }),
    mission({
      id: '57-r2',
      title: 'Lost keys',
      sceneEmoji: '🔑❓',
      missTag: 'repair-talk',
      hints: ['Look where keys land.', 'Spare key helps.', 'Friendly note.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🔎',
          whatToDo: 'Where do keys hide at home?',
          stepHint: 'Try couch and coat pockets first.',
          options: [opt('a', '🛋️', 'Couch & pockets', true), opt('b', '🌙', 'On the roof', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Backup if keys stay lost?',
          stepHint: 'Ask neighbor for spare — do not break door.',
          options: [opt('a', '🏠', 'Ask spare key', true), opt('b', '💥', 'Break the door', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Leave a nice note.',
          stepHint: 'Offer to return keys if found.',
          options: [opt('a', '📝', 'Found keys — want them?', true), opt('b', '🙄', 'You lose stuff!', false)],
        },
      ],
    }),
    mission({
      id: '57-r3',
      title: 'Spilled juice',
      sceneEmoji: '🧃😮',
      missTag: 'repair-order',
      hints: ['Block the spot.', 'Mop it.', 'Say sorry.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '📋',
          whatToDo: 'Keep people safe from the sticky floor.',
          stepHint: 'Tape or cone around the wet spot.',
          options: [opt('a', '🚧', 'Block wet area', true), opt('b', '🏃', 'Run through it', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🧹',
          whatToDo: 'Clean it up.',
          stepHint: 'Mop and let it dry.',
          options: [opt('a', '🧹', 'Mop & dry', true), opt('b', '🧣', 'Hide with scarf', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Tell what happened.',
          stepHint: 'Apologize and help finish.',
          options: [opt('a', '🙂', 'Sorry — I will help more', true), opt('b', '😤', 'Not my fault!', false)],
        },
      ],
    }),
    mission({
      id: '57-r4',
      title: 'Dark hallway',
      sceneEmoji: '💡❌',
      missTag: 'repair-order',
      hints: ['Bulb cool first.', 'Swap bulb.', 'Thank helper.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '📋',
          whatToDo: 'Safety before touching the bulb.',
          stepHint: 'Switch off and wait for cool.',
          options: [opt('a', '⏸️', 'Off & cool', true), opt('b', '🔥', 'Grab hot bulb', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Put in a new bulb.',
          stepHint: 'Same size bulb fits best.',
          options: [opt('a', '💡', 'New bulb', true), opt('b', '🍊', 'An orange', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Thank the person who helped.',
          stepHint: 'Thanks for holding the ladder!',
          options: [opt('a', '🙏', 'Thanks for helping!', true), opt('b', '🐢', 'You are slow!', false)],
        },
      ],
    }),
    mission({
      id: '57-r5',
      title: 'Noisy hall',
      sceneEmoji: '🔊😵',
      missTag: 'repair-talk',
      hints: ['Notice when loud.', 'Soften sound.', 'Invite quiet fun.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🔎',
          whatToDo: 'When is the hall loudest?',
          stepHint: 'Often right after school.',
          options: [opt('a', '🕒', 'After school', true), opt('b', '🌑', 'Only at midnight', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Make the hall softer.',
          stepHint: 'A rug can muffle steps.',
          options: [opt('a', '🧶', 'Add a rug', true), opt('b', '📢', 'Use megaphone', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Invite a calm activity.',
          stepHint: 'Offer a quiet game together.',
          options: [opt('a', '🎲', 'Quiet board game?', true), opt('b', '😡', 'Stop breathing loud!', false)],
        },
      ],
    }),
  ],
  '8-10': [
    mission({
      id: '810-r1',
      title: 'WiFi slow',
      sceneEmoji: '📶❌',
      missTag: 'repair-order',
      onboardingLine: 'You play three roles one at a time: Planner checks the plan, Fixer does the fix, Talker shares kind updates.',
      hints: ['Router first.', 'Cables snug.', 'Tell family kindly.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '📶❌',
          whatToDo: 'What should Planner check first?',
          stepHint: 'Start with the box that brings internet in — the router.',
          options: [
            opt('a', '🔌', 'Router & plug', true),
            opt('b', '📚', 'Homework page', false),
            opt('c', '🪟', 'Open window', false),
          ],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Fixer: try a simple fix.',
          stepHint: 'Unplug router 10 seconds, plug back — check cable clicked in.',
          options: [
            opt('a', '🔁', 'Restart router', true),
            opt('b', '🔨', 'Hammer router', false),
            opt('c', '🎨', 'Paint router', false),
          ],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Tell your family what is happening.',
          stepHint: 'Calm update beats blaming.',
          options: [
            opt('a', '🙂', 'WiFi fixing — try offline 10 min', true),
            opt('b', '😤', 'Blame everyone', false),
            opt('c', '🤫', 'Say nothing', false),
          ],
        },
      ],
    }),
    mission({
      id: '810-r2',
      title: 'Leaky sink',
      sceneEmoji: '🚰💧',
      missTag: 'repair-order',
      hints: ['Water off.', 'Tighten gently.', 'Apologize for drip noise.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🚰',
          whatToDo: 'First safe step?',
          stepHint: 'Turn off water under the sink.',
          options: [opt('a', '🛑', 'Shut water valve', true), opt('b', '🧼', 'Add more soap', false), opt('c', '🎵', 'Play music', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Tighten the drip.',
          stepHint: 'Wrench on the nut — gentle turn.',
          options: [opt('a', '🔧', 'Wrench snug', true), opt('b', '✂️', 'Cut the pipe', false), opt('c', '🧴', 'Tape only forever', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Update neighbor downstairs.',
          stepHint: 'Short sorry + fixed now.',
          options: [opt('a', '😊', 'Drip fixed — sorry!', true), opt('b', '🙉', 'Ignore them', false), opt('c', '😈', 'Blame the cat', false)],
        },
      ],
    }),
    mission({
      id: '810-r3',
      title: 'Lost keys',
      sceneEmoji: '🔑❓',
      missTag: 'repair-talk',
      hints: ['Search smart.', 'Spare plan.', 'Kind message.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🔎',
          whatToDo: 'Best places to search?',
          stepHint: 'Backpack, hook, jacket pockets.',
          options: [opt('a', '🎒', 'Bag & jacket', true), opt('b', '🌊', 'Swimming pool', false), opt('c', '🚀', 'Moon', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Still lost — what helps?',
          stepHint: 'Spare key or trusted adult.',
          options: [opt('a', '🗝️', 'Spare key', true), opt('b', '💥', 'Break lock', false), opt('c', '🚪', 'Sleep outside', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Text guardian a short update.',
          stepHint: 'Say keys lost + your plan.',
          options: [opt('a', '📱', 'Lost keys — searching & have plan', true), opt('b', '😱', 'EVERYTHING IS BAD', false), opt('c', '🤷', 'No message', false)],
        },
      ],
    }),
    mission({
      id: '810-r4',
      title: 'Jungle camp at night',
      sceneEmoji: '🏕️🌙',
      missTag: 'repair-order',
      hints: ['Stay with group.', 'Secure food.', 'Calm words.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🌿',
          whatToDo: 'Something rustles outside. What is the safe first move?',
          stepHint: 'Stay with your group and use a calm light — do not run alone.',
          options: [
            opt('a', '🔦', 'Stay together, shine calm light', true),
            opt('b', '🏃', 'Run alone into dark', false),
            opt('c', '👂', 'Follow sound off-trail', false),
          ],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Make camp safer for snacks and sleep.',
          stepHint: 'Hang food bag away from the tent so critters stay back.',
          options: [
            opt('a', '🎒', 'Hang food bag on rope branch', true),
            opt('b', '🍕', 'Leave pizza in tent', false),
            opt('c', '🔥', 'Light a big bonfire indoors', false),
          ],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Tell your buddy what you are doing.',
          stepHint: 'Calm plans beat scary whispers.',
          options: [
            opt('a', '🤝', "Let's stay together and tell the leader", true),
            opt('b', '😱', 'Panic and hide alone', false),
            opt('c', '🤫', 'Say nothing', false),
          ],
        },
      ],
    }),
    mission({
      id: '810-r5',
      title: 'Pet feeder jam',
      sceneEmoji: '🐱🥣',
      missTag: 'repair-talk',
      hints: ['Unplug.', 'Clear chute.', 'Set dinner time.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '📋',
          whatToDo: 'Safe first move?',
          stepHint: 'Unplug before sticking fingers in.',
          options: [opt('a', '🔌', 'Unplug feeder', true), opt('b', '🪄', 'Shake hard', false), opt('c', '💧', 'Pour soda in', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Clear stuck food.',
          stepHint: 'Brush chute — dry kibble only.',
          options: [opt('a', '🧹', 'Brush chute', true), opt('b', '🔨', 'Smash feeder', false), opt('c', '🍕', 'Add pizza', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Tell family cat dinner plan.',
          stepHint: 'Feeder works + time for food.',
          options: [opt('a', '🐱', 'Fixed — dinner at 6', true), opt('b', '😾', 'Cat can wait days', false), opt('c', '🤫', 'Hide the jam', false)],
        },
      ],
    }),
  ],
  '11-12': [
    mission({
      id: '1112-r1',
      title: 'Shared charger',
      sceneEmoji: '🔋🔌',
      missTag: 'repair-order',
      steps: [
        {
          role: 'planner',
          situationEmoji: '📋',
          whatToDo: 'Organize cords so nobody fights.',
          stepHint: 'Labels + one bin.',
          options: [opt('a', '🏷️', 'Label bin', true), opt('b', '🕳️', 'Hide all cords', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Fix unsafe cable.',
          stepHint: 'Swap frayed cable.',
          options: [opt('a', '🔌', 'New cable', true), opt('b', '🩹', 'Tape forever', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Agree on sign-out rule.',
          stepHint: 'Fridge sheet works.',
          options: [opt('a', '📝', 'Sign-out sheet', true), opt('b', '🥷', 'Steal quietly', false)],
        },
      ],
      hints: ['Label.', 'Safe cable.', 'Agree rule.'],
    }),
    mission({
      id: '1112-r2',
      title: 'Group project',
      sceneEmoji: '📊👥',
      missTag: 'repair-talk',
      hints: ['Split tasks.', 'Shared doc.', 'Kind sync.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🔎',
          whatToDo: 'Split work fairly.',
          stepHint: 'Research / slides / practice.',
          options: [opt('a', '✂️', 'Split roles', true), opt('b', '1️⃣', 'One person all', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Track deadlines.',
          stepHint: 'Shared doc timeline.',
          options: [opt('a', '📅', 'Doc timeline', true), opt('b', '🗑️', 'Delete file', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Ask for quick meet.',
          stepHint: '15 min sync invite.',
          options: [opt('a', '🤝', 'Meet 15 min?', true), opt('b', '😒', 'You never work', false)],
        },
      ],
    }),
    mission({
      id: '1112-r3',
      title: 'Science fair',
      sceneEmoji: '🔬📌',
      missTag: 'repair-order',
      hints: ['Outline.', 'Glue sets.', 'Practice pitch.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '📋',
          whatToDo: 'Board section order.',
          stepHint: 'Hypothesis → method → results.',
          options: [opt('a', '📐', 'Logical sections', true), opt('b', '🎨', 'Stickers only', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Hold pieces while drying.',
          stepHint: 'Clamp until dry.',
          options: [opt('a', '📎', 'Clamp dry', true), opt('b', '✋', 'Hold all night', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Practice explaining.',
          stepHint: 'Two-minute pitch.',
          options: [opt('a', '🎤', 'Practice pitch', true), opt('b', '🙃', 'Wing insults', false)],
        },
      ],
    }),
    mission({
      id: '1112-r4',
      title: 'Bus buddy',
      sceneEmoji: '🚌🤝',
      missTag: 'repair-talk',
      hints: ['Plan seat.', 'Backup list.', 'Invite kindly.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '🔎',
          whatToDo: 'Buddy check at stop.',
          stepHint: 'Same stop meetup.',
          options: [opt('a', '🚏', 'Meet at stop', true), opt('b', '🙈', 'Ignore new kid', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Share backup contacts.',
          stepHint: 'Trusted phone list.',
          options: [opt('a', '📇', 'Phone list', true), opt('b', '📣', 'Post online', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Invite to sit together.',
          stepHint: 'Friendly tomorrow invite.',
          options: [opt('a', '🪑', 'Sit together?', true), opt('b', '😤', 'Bus is lame', false)],
        },
      ],
    }),
    mission({
      id: '1112-r5',
      title: 'Bake sale budget',
      sceneEmoji: '🍪💰',
      missTag: 'repair-order',
      hints: ['Price ingredients.', 'Track sales.', 'Vote spend.'],
      steps: [
        {
          role: 'planner',
          situationEmoji: '📋',
          whatToDo: 'Cost per tray.',
          stepHint: 'Add ingredient prices.',
          options: [opt('a', '🧮', 'Cost sheet', true), opt('b', '🎲', 'Guess', false)],
        },
        {
          role: 'fixer',
          situationEmoji: '🔧',
          whatToDo: 'Track money safely.',
          stepHint: 'Tally in notebook.',
          options: [opt('a', '📒', 'Tally book', true), opt('b', '👖', 'Loose pocket', false)],
        },
        {
          role: 'talker',
          situationEmoji: '💬',
          whatToDo: 'Vote what to buy.',
          stepHint: 'Share profit plan.',
          options: [opt('a', '🗳️', 'Vote book title', true), opt('b', '🤐', 'Secret cash', false)],
        },
      ],
    }),
  ],
};

export function repairMissionsForBand(band: AgeBand): RepairMission[] {
  return REPAIR_BY_BAND[band];
}

export const ROLE_LABELS = {
  planner: { badge: 'Planner', emoji: '🔎', css: 'role-planner' },
  fixer: { badge: 'Fixer', emoji: '🔧', css: 'role-fixer' },
  talker: { badge: 'Talker', emoji: '💬', css: 'role-talker' },
} as const;