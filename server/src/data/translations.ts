// The legendary Corporate BS Dictionary
// These are common corporate phrases and their brutally honest translations

export interface Translation {
  pattern: RegExp;
  honest: string[];
  category: string;
}

export const corporateBSDictionary: Translation[] = [
  // Meeting & Communication Hell
  {
    pattern: /let'?s? (circle back|touch base|sync up)/i,
    honest: [
      "I'm going to forget about this entirely",
      "This conversation is going nowhere, let's postpone it indefinitely",
      "I need time to figure out how to avoid this"
    ],
    category: "meetings"
  },
  {
    pattern: /take this offline/i,
    honest: [
      "Shut up, you're embarrassing yourself in front of everyone",
      "This is above your pay grade to discuss publicly",
      "I don't want witnesses for this conversation"
    ],
    category: "meetings"
  },
  {
    pattern: /let'?s? put a pin in (this|that)/i,
    honest: [
      "I'm hoping you forget about this",
      "This is never getting addressed",
      "I'm stalling because I have no answer"
    ],
    category: "meetings"
  },
  {
    pattern: /per my (last|previous) email/i,
    honest: [
      "Learn to f*cking read",
      "I already told you this, you absolute walnut",
      "Check your inbox before wasting my time"
    ],
    category: "email"
  },
  {
    pattern: /as (previously )?discussed/i,
    honest: [
      "I have receipts and you agreed to this",
      "Don't you dare pretend this is news",
      "I'm creating a paper trail because I don't trust you"
    ],
    category: "email"
  },
  {
    pattern: /just (to )?clarify/i,
    honest: [
      "You're wrong and I'm about to prove it politely",
      "Let me explain this like you're five",
      "Allow me to correct your embarrassing misunderstanding"
    ],
    category: "email"
  },
  {
    pattern: /going forward/i,
    honest: [
      "Let's pretend the past disaster never happened",
      "I'm not apologizing but also stop doing that",
      "We messed up but I'm not admitting it"
    ],
    category: "general"
  },
  {
    pattern: /bandwidth/i,
    honest: [
      "Time/energy that I don't have for your nonsense",
      "I'm already drowning, don't add more",
      "My will to live at work"
    ],
    category: "workload"
  },
  {
    pattern: /deep dive/i,
    honest: [
      "An unnecessarily long meeting about something simple",
      "Overanalyze this until everyone wants to die",
      "Let's make this way more complicated than it needs to be"
    ],
    category: "meetings"
  },
  {
    pattern: /move the needle/i,
    honest: [
      "Actually accomplish something for once",
      "Make a difference (unlike everything else we do)",
      "Have literally any impact whatsoever"
    ],
    category: "metrics"
  },
  {
    pattern: /low[- ]?hanging fruit/i,
    honest: [
      "Easy wins for lazy people",
      "The stuff we should've done months ago",
      "Things we can brag about without really trying"
    ],
    category: "strategy"
  },
  {
    pattern: /think outside the box/i,
    honest: [
      "I have no ideas, so you come up with something",
      "Do something creative (but I'll reject it anyway)",
      "Be innovative but don't actually change anything"
    ],
    category: "creativity"
  },
  {
    pattern: /team player/i,
    honest: [
      "Someone who does work without getting credit",
      "A person who won't complain about unfair treatment",
      "Will sacrifice personal life for company profit"
    ],
    category: "culture"
  },
  {
    pattern: /wearing many hats/i,
    honest: [
      "Doing 5 jobs for 1 salary",
      "We're too cheap to hire enough people",
      "Your job description is a lie"
    ],
    category: "workload"
  },
  {
    pattern: /we'?re? (all )?a family( here)?/i,
    honest: [
      "We'll guilt trip you into free overtime",
      "Boundaries don't exist here",
      "Toxic loyalty expected, fair pay not included",
      "Prepare for dysfunction and emotional manipulation"
    ],
    category: "culture"
  },
  {
    pattern: /fast[- ]?paced environment/i,
    honest: [
      "Chaotic mess with no work-life balance",
      "We have no processes and everyone's stressed",
      "You'll burn out in 6 months"
    ],
    category: "culture"
  },
  {
    pattern: /growth opportunity/i,
    honest: [
      "More work, same pay",
      "We won't promote you but you'll learn stuff",
      "Unpaid development disguised as a benefit"
    ],
    category: "career"
  },
  {
    pattern: /pivot/i,
    honest: [
      "Our original plan failed spectacularly",
      "We have no idea what we're doing",
      "Throw everything out and start over"
    ],
    category: "strategy"
  },
  {
    pattern: /synergy/i,
    honest: [
      "Buzzword that means literally nothing",
      "We're combining things and hoping for magic",
      "I learned this word in business school and I'm using it"
    ],
    category: "buzzwords"
  },
  {
    pattern: /streamline/i,
    honest: [
      "Fire people and make survivors do more",
      "Cuts disguised as efficiency",
      "Remove everything useful"
    ],
    category: "strategy"
  },
  {
    pattern: /right[- ]?size/i,
    honest: [
      "Mass layoffs incoming",
      "Fire people but make it sound strategic",
      "Your job might not exist next month"
    ],
    category: "layoffs"
  },
  {
    pattern: /restructur(e|ing)/i,
    honest: [
      "Everything's about to change and not in your favor",
      "Musical chairs but someone's getting fired",
      "Management is panicking"
    ],
    category: "layoffs"
  },
  {
    pattern: /challenging (market |economic )?conditions/i,
    honest: [
      "We're bleeding money",
      "Executives made bad decisions",
      "Prepare for the worst"
    ],
    category: "business"
  },
  {
    pattern: /culture fit/i,
    honest: [
      "We're hiring people exactly like us",
      "Discrimination but make it legal",
      "You need to drink our Kool-Aid"
    ],
    category: "hiring"
  },
  {
    pattern: /open[- ]?door policy/i,
    honest: [
      "The door is open but we won't listen",
      "Feel free to complain into the void",
      "We'll pretend to care about your concerns"
    ],
    category: "culture"
  },
  {
    pattern: /let'?s? (be )?transparent/i,
    honest: [
      "I'm about to tell you something you won't like",
      "Here comes the bad news with a smile",
      "Brace yourself"
    ],
    category: "communication"
  },
  {
    pattern: /at the end of the day/i,
    honest: [
      "Everything I said before doesn't matter",
      "Here's what I actually think",
      "Let me get to the point finally"
    ],
    category: "general"
  },
  {
    pattern: /best practice/i,
    honest: [
      "What everyone else does so we don't have to think",
      "Excuse to not innovate",
      "Following the herd blindly"
    ],
    category: "strategy"
  },
  {
    pattern: /core competenc(y|ies)/i,
    honest: [
      "The one thing we don't completely suck at",
      "What we should focus on instead of random stuff",
      "Our only real skill"
    ],
    category: "strategy"
  },
  {
    pattern: /circle of influence/i,
    honest: [
      "People whose opinions actually matter (not you)",
      "The inner clique",
      "Politics disguised as strategy"
    ],
    category: "politics"
  },
  {
    pattern: /action items/i,
    honest: [
      "Things we'll assign and never follow up on",
      "Work that'll be forgotten by next meeting",
      "Homework no one wanted"
    ],
    category: "meetings"
  },
  {
    pattern: /ping (me|you)/i,
    honest: [
      "Send a message I might ignore",
      "Interrupt me later",
      "Add another notification to my anxiety"
    ],
    category: "communication"
  },
  {
    pattern: /leverage/i,
    honest: [
      "Use (but make it sound strategic)",
      "Exploit but professionally",
      "A fancy word for 'use'"
    ],
    category: "buzzwords"
  },
  {
    pattern: /unpack (this|that)/i,
    honest: [
      "Let me explain why you're wrong in detail",
      "This needs more overthinking",
      "I'm about to make this more complicated"
    ],
    category: "meetings"
  },
  {
    pattern: /run it up the flagpole/i,
    honest: [
      "Let's see if someone important cares",
      "I'm not making this decision, passing the buck",
      "Test if leadership will hate this"
    ],
    category: "politics"
  },
  {
    pattern: /boil the ocean/i,
    honest: [
      "Take on an impossible task",
      "Set ourselves up for failure",
      "Overcommit spectacularly"
    ],
    category: "strategy"
  },
  {
    pattern: /drink the kool[- ]?aid/i,
    honest: [
      "Blindly believe company propaganda",
      "Lose your critical thinking",
      "Join the cult"
    ],
    category: "culture"
  },
  {
    pattern: /optics/i,
    honest: [
      "How this looks matters more than reality",
      "Appearance over substance",
      "PR spin incoming"
    ],
    category: "politics"
  },
  {
    pattern: /stakeholder/i,
    honest: [
      "Someone who can make your life difficult",
      "Person whose opinion actually matters",
      "People we have to pretend to care about"
    ],
    category: "politics"
  },
  {
    pattern: /deliverable/i,
    honest: [
      "The thing you'll be blamed for if it's late",
      "Work product (but make it sound important)",
      "Your stress, quantified"
    ],
    category: "work"
  },
  {
    pattern: /value[- ]?add/i,
    honest: [
      "Actually useful (rare in corporate)",
      "Worth someone's time for once",
      "Contributes something real"
    ],
    category: "buzzwords"
  },
  {
    pattern: /apologies for the delay/i,
    honest: [
      "I completely forgot about your email",
      "You weren't important enough to respond to quickly",
      "I've been procrastinating on this"
    ],
    category: "email"
  },
  {
    pattern: /hope this email finds you well/i,
    honest: [
      "Meaningless filler before I ask you for something",
      "I need a favor",
      "Brace yourself for a request"
    ],
    category: "email"
  },
  {
    pattern: /not sure if you saw my (last |previous )?(email|message)/i,
    honest: [
      "I know you're ignoring me",
      "Passive aggressive follow-up activated",
      "Answer me, coward"
    ],
    category: "email"
  },
  {
    pattern: /friendly reminder/i,
    honest: [
      "Do this now or face consequences",
      "Not friendly at all, actually",
      "I'm irritated you haven't done this"
    ],
    category: "email"
  },
  {
    pattern: /please advise/i,
    honest: [
      "I don't know what to do and it's your problem now",
      "Help me, I'm lost",
      "Figure this out for me"
    ],
    category: "email"
  },
  {
    pattern: /work[- ]?life balance/i,
    honest: [
      "A myth we mention in job postings",
      "Something we talk about but don't practice",
      "Your personal life will suffer here"
    ],
    category: "culture"
  },
  {
    pattern: /competitive salary/i,
    honest: [
      "We pay the bare minimum to not lose you",
      "Average at best, probably below",
      "You'll find out it's not competitive"
    ],
    category: "hiring"
  },
  {
    pattern: /unlimited (pto|vacation|time off)/i,
    honest: [
      "No vacation because you'll feel guilty taking any",
      "We don't have to pay out unused days",
      "Take time off and seem uncommitted"
    ],
    category: "benefits"
  },
  {
    pattern: /proactive/i,
    honest: [
      "Do things before being asked (but we won't appreciate it)",
      "Anticipate problems we created",
      "Work harder with less direction"
    ],
    category: "work"
  },
  {
    pattern: /self[- ]?starter/i,
    honest: [
      "We won't train you or give direction",
      "Figure it out yourself",
      "No support, good luck"
    ],
    category: "hiring"
  }
];

// Function to find translation matches
export function findTranslations(input: string): { corporate: string; honest: string; category: string }[] {
  const matches: { corporate: string; honest: string; category: string }[] = [];

  for (const entry of corporateBSDictionary) {
    if (entry.pattern && entry.pattern.test(input)) {
      const match = input.match(entry.pattern);
      if (match) {
        // Pick a random translation from the options
        const randomHonest = entry.honest[Math.floor(Math.random() * entry.honest.length)];
        matches.push({
          corporate: match[0],
          honest: randomHonest,
          category: entry.category
        });
      }
    }
  }

  return matches;
}

// Full text translation
export function translateCorporateBS(input: string): {
  original: string;
  translated: string;
  matches: { corporate: string; honest: string; category: string }[];
  bsScore: number;
} {
  let translated = input;
  const matches = findTranslations(input);

  // Replace each match in the text
  for (const match of matches) {
    translated = translated.replace(
      new RegExp(match.corporate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
      `**${match.honest}**`
    );
  }

  // Calculate BS score (0-100)
  const wordCount = input.split(/\s+/).length;
  const bsScore = Math.min(100, Math.round((matches.length / wordCount) * 500));

  return {
    original: input,
    translated,
    matches,
    bsScore
  };
}
