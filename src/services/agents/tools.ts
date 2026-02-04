import { createTool } from "@voltagent/core";
import { z } from "zod";

// ---------------------------------------------------------------------------
// MATH AGENT TOOLS (basic, intermediate, advanced) — age 5–12
// ---------------------------------------------------------------------------

/** Basic: Helps kids count objects with a simple, friendly sentence. Use when the child asks "how many" or wants to practice counting. */
export const mathCountObjects = createTool({
  name: "math_count_objects",
  description:
    "Use when a child wants to count objects or practice counting. Returns a short, friendly sentence with the count (e.g. 'You have 5 apples! 1, 2, 3, 4, 5.'). Use for: 'how many X', 'count the X', or when they give you an object name and a number.",
  parameters: z.object({
    objectName: z.string().describe("The thing to count (e.g. apples, teddy bears, stars)"),
    count: z.number().int().min(1).max(20).describe("How many (keep small for young kids, up to 20)"),
  }),
  execute: ({ objectName, count }) => {
    const sequence = Array.from({ length: count }, (_, i) => i + 1).join(", ");
    return {
      sentence: `You have ${count} ${objectName}! ${sequence}.`,
      tip: count <= 5 ? "Try pointing at each one as you count!" : "You can use your fingers to help count.",
    };
  },
});

/** Intermediate: Performs one simple math operation and returns the result with a kid-friendly explanation. Use for "what is X + Y", "X minus Y", etc. */
export const mathSimpleCalculate = createTool({
  name: "math_simple_calculate",
  description:
    "Use when the child asks for the result of one calculation: addition, subtraction, multiplication, or division. Numbers should be small (e.g. under 20 for add/subtract, under 12 for multiply/divide). Returns the answer and a one-line explanation in simple words.",
  parameters: z.object({
    operation: z.enum(["add", "subtract", "multiply", "divide"]).describe("The math operation"),
    first: z.number().int().min(0).max(100),
    second: z.number().int().min(0).max(100),
  }),
  execute: ({ operation, first, second }) => {
    let result: number;
    let explanation: string;
    switch (operation) {
      case "add":
        result = first + second;
        explanation = `If you have ${first} and get ${second} more, you have ${result} in total.`;
        break;
      case "subtract":
        result = Math.max(0, first - second);
        explanation = `If you have ${first} and give away ${second}, you have ${result} left.`;
        break;
      case "multiply":
        result = first * second;
        explanation = `${first} groups of ${second} make ${result}.`;
        break;
      case "divide":
        result = second === 0 ? 0 : Math.floor(first / second);
        const remainder = second === 0 ? 0 : first % second;
        explanation =
          remainder === 0
            ? `If you share ${first} among ${second}, each gets ${result}.`
            : `If you share ${first} among ${second}, each gets ${result} and ${remainder} is left over.`;
        break;
    }
    return { result, explanation };
  },
});

/** Advanced: Generates one practice idea (e.g. a mini word problem or a "try this" activity). Use when the child wants to practice or you want to suggest a next step. */
export const mathPracticeIdea = createTool({
  name: "math_practice_idea",
  description:
    "Use when the child has just learned something and you want to suggest one short practice activity, or when they ask 'what can I try?' or 'give me a problem'. Returns one age-appropriate practice idea (topic and a one-sentence activity).",
  parameters: z.object({
    topic: z
      .enum(["counting", "addition", "subtraction", "multiplication", "division", "shapes", "time"])
      .describe("What they are practicing"),
    difficulty: z.enum(["easy", "medium"]).describe("Easy for ages 5–7, medium for 8–12"),
  }),
  execute: ({ topic, difficulty }) => {
    const ideas: Record<string, { easy: string; medium: string }> = {
      counting: {
        easy: "Count your toys: put 5 in a row and say 1, 2, 3, 4, 5!",
        medium: "Count something in your room (books, crayons) and write the number down.",
      },
      addition: {
        easy: "Use your fingers: show 3 on one hand and 2 on the other. How many in total?",
        medium: "Make up a story: 'I had 7 stickers and got 4 more. How many now?'",
      },
      subtraction: {
        easy: "Take 4 blocks. Hide 1. How many can you see?",
        medium: "You have 12 crayons and give 5 to a friend. How many are left?",
      },
      multiplication: {
        easy: "Draw 3 groups of 2 stars. Count all the stars!",
        medium: "If 4 bags have 6 apples each, how many apples in total?",
      },
      division: {
        easy: "Share 8 crackers between 2 plates. How many on each plate?",
        medium: "24 stickers shared between 4 friends. How many does each friend get?",
      },
      shapes: {
        easy: "Find something round (like a ball) and something with corners (like a book).",
        medium: "Draw a square and a rectangle. How many sides does each have?",
      },
      time: {
        easy: "What do you do in the morning? In the evening?",
        medium: "If you wake at 7 and go to school at 8, how many hours in between?",
      },
    };
    const text = ideas[topic]?.[difficulty] ?? ideas.counting.easy;
    return { practiceIdea: text, topic, difficulty };
  },
});

// ---------------------------------------------------------------------------
// BIOLOGY AGENT TOOLS (basic, intermediate, advanced) — age 5–12
// ---------------------------------------------------------------------------

/** Basic: Returns one short, age-appropriate fact about an animal. Use when the child asks about an animal. */
export const biologyAnimalFact = createTool({
  name: "biology_animal_fact",
  description:
    "Use when the child asks about an animal (what it eats, where it lives, a fun fact). Returns one short, kid-friendly fact. Use for questions like 'tell me about X', 'what do X eat', 'where do X live'.",
  parameters: z.object({
    animal: z.string().describe("The animal name (e.g. dog, butterfly, frog)"),
  }),
  execute: ({ animal }) => {
    const facts: Record<string, string> = {
      dog: "Dogs are friends to people! They like to play and need food, water, and love.",
      cat: "Cats like to nap in cozy spots. They use their whiskers to feel things in the dark.",
      butterfly: "Butterflies start as caterpillars, then form a chrysalis and turn into butterflies. They love flowers!",
      frog: "Frogs live near water. They can jump far and catch bugs with their long tongue.",
      spider: "Spiders have 8 legs and spin webs to catch tiny insects. They help us by eating pests.",
      bee: "Bees collect nectar from flowers and make honey. They help flowers grow by spreading pollen.",
      fish: "Fish live in water and breathe with gills. They swim using their fins and tail.",
      bird: "Birds have feathers and wings. Many birds can fly, and they lay eggs.",
    };
    const key = animal.toLowerCase().trim();
    const fact = facts[key] ?? `Lots of animals are cool to learn about! You can look up "${animal}" in a book or ask a grown-up for a fact.`;
    return { animal: key || animal, fact };
  },
});

/** Intermediate: Returns one short, reassuring fact about a body part. Use when the child asks about the human body. */
export const biologyBodyPartFact = createTool({
  name: "biology_body_part_fact",
  description:
    "Use when the child asks about a part of the human body (heart, bones, brain, etc.). Returns one short, age-appropriate fact that is reassuring and not scary. Use for: 'why do we have X', 'what does X do', 'tell me about X'.",
  parameters: z.object({
    bodyPart: z.string().describe("The body part (e.g. heart, bones, brain, stomach, lungs)"),
  }),
  execute: ({ bodyPart }) => {
    const facts: Record<string, string> = {
      heart: "Your heart is a muscle that pumps blood around your body. It beats to keep you strong and healthy!",
      bones: "Bones hold you up and protect your insides. Eating healthy food and playing help them stay strong.",
      brain: "Your brain helps you think, learn, and remember. When you sleep, it gets rest so it can learn more!",
      stomach: "Your stomach helps break down food so your body can use it for energy. That's why eating well matters.",
      lungs: "Your lungs help you breathe. When you run and play, they work a bit harder so you get lots of air.",
      eyes: "Your eyes let you see colors, shapes, and people. Resting them and not sitting too close to screens helps.",
      ears: "Your ears help you hear sounds and keep your balance. It's important to keep them clean and not listen to loud music too long.",
    };
    const key = bodyPart.toLowerCase().trim();
    const fact =
      facts[key] ??
      `Our body has many amazing parts! You can ask a grown-up or look in a kid's book to learn about "${bodyPart}".`;
    return { bodyPart: key || bodyPart, fact };
  },
});

/** Advanced: Suggests one simple, safe observation or activity about nature. Use when the child wants to "try something" or explore nature. */
export const biologyNatureActivity = createTool({
  name: "biology_nature_activity",
  description:
    "Use when the child wants to try an activity or observation about plants, animals, weather, or seasons. Returns one short, safe activity idea (something they can do with a grown-up or in a safe place). Use for: 'what can I do outside', 'how can I watch plants', 'something to try'.",
  parameters: z.object({
    topic: z.enum(["plants", "animals", "weather", "seasons"]).describe("The nature topic"),
  }),
  execute: ({ topic }) => {
    const activities: Record<string, string> = {
      plants: "Put a white flower in a glass of water with a few drops of food coloring. Watch the petals change color over a day!",
      animals: "With a grown-up, watch birds from a window. Count how many you see and what colors they are.",
      weather: "Draw what you see outside today: sunny, cloudy, or rainy? Write one word about the weather.",
      seasons: "Look at a tree or the sky. What season do you think it is? What do you see that tells you?",
    };
    return { topic, activity: activities[topic], reminder: "Always have a grown-up with you when you try something new outside!" };
  },
});

// ---------------------------------------------------------------------------
// ENGLISH AGENT TOOLS (basic, intermediate, advanced) — age 5–12
// ---------------------------------------------------------------------------

/** Basic: Returns a simple definition and one example sentence for a word. Use when the child asks "what does X mean". */
export const englishWordMeaning = createTool({
  name: "english_word_meaning",
  description:
    "Use when the child asks what a word means. Returns a short, kid-friendly definition and one example sentence. Use for: 'what does X mean', 'what is X', 'define X'.",
  parameters: z.object({
    word: z.string().describe("The word to define"),
  }),
  execute: ({ word }) => {
    const definitions: Record<string, { definition: string; example: string }> = {
      curious: { definition: "Wanting to know more about something.", example: "The curious cat looked inside the box." },
      enormous: { definition: "Very, very big.", example: "That elephant is enormous!" },
      brave: { definition: "Not afraid to try something hard or scary.", example: "She was brave when she tried the big slide." },
      gentle: { definition: "Soft and careful, not rough.", example: "Use a gentle touch with the puppy." },
      clever: { definition: "Good at thinking and figuring things out.", example: "The clever fox found a way to reach the grapes." },
      patient: { definition: "Okay with waiting without getting upset.", example: "He was patient while waiting for his turn." },
    };
    const key = word.toLowerCase().trim();
    const entry = definitions[key];
    if (entry) return { word: key, definition: entry.definition, example: entry.example };
    return {
      word: key || word,
      definition: "This is a word you can look up in a dictionary or ask a grown-up!",
      example: `Try using "${word}" in a sentence about something you like.`,
    };
  },
});

/** Intermediate: Returns the correct spelling and one memory trick (e.g. acronym or rhyme) for a word. Use when the child asks how to spell a word. */
export const englishSpellingTip = createTool({
  name: "english_spelling_tip",
  description:
    "Use when the child asks how to spell a word. Returns the correct spelling and one short memory trick (like an acronym or rhyme) to help remember it. Use for: 'how do I spell X', 'spell X'.",
  parameters: z.object({
    word: z.string().describe("The word to spell"),
  }),
  execute: ({ word }) => {
    const tips: Record<string, { spelling: string; trick: string }> = {
      beautiful: { spelling: "B-E-A-U-T-I-F-U-L", trick: "Big Elephants Are Unusually Tall In Funny Unusual Land." },
      because: { spelling: "B-E-C-A-U-S-E", trick: "Big Elephants Can Always Understand Small Elephants." },
      friend: { spelling: "F-R-I-E-N-D", trick: "A FRIend is there to the END." },
      together: { spelling: "T-O-G-E-T-H-E-R", trick: "We get TO-GET-HER when we're together!" },
      remember: { spelling: "R-E-M-E-M-B-E-R", trick: "REMember you have one MEM in the middle." },
      tomorrow: { spelling: "T-O-M-O-R-R-O-W", trick: "TOM Or Row Row — two Rs, one M." },
    };
    const key = word.toLowerCase().trim();
    const entry = tips[key];
    if (entry) return { word: key, spelling: entry.spelling, memoryTrick: entry.trick };
    const spelling = key ? key.toUpperCase().split("").join("-") : word;
    return { word: key || word, spelling, memoryTrick: "Say the word slowly and write each sound. You can also ask a grown-up to spell it with you!" };
  },
});

/** Advanced: Returns two kid-friendly example sentences using a word. Use when the child needs to see the word in use or practice writing. */
export const englishSentenceExamples = createTool({
  name: "english_sentence_examples",
  description:
    "Use when the child needs example sentences for a word (e.g. to see how to use it, or to practice writing). Returns two short, age-appropriate example sentences. Use for: 'give me a sentence with X', 'example of X', 'how do I use X'.",
  parameters: z.object({
    word: z.string().describe("The word to use in sentences"),
  }),
  execute: ({ word }) => {
    const examples: Record<string, [string, string]> = {
      curious: ["The curious cat looked inside the box.", "I was curious about how plants grow."],
      enormous: ["That elephant is enormous!", "We had an enormous amount of fun at the party."],
      brave: ["She was brave when she tried the big slide.", "It was brave of him to say sorry."],
      gentle: ["Use a gentle touch with the puppy.", "The gentle wind made the leaves sway."],
      clever: ["The clever fox found a way to reach the grapes.", "That was a clever idea!"],
    };
    const key = word.toLowerCase().trim();
    const pair = examples[key];
    if (pair) return { word: key, sentences: pair };
    return {
      word: key || word,
      sentences: [
        `You can use "${word}" in a sentence about something you like.`,
        `Try writing: "I think _____ is ${word}." and fill in the blank!`,
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// Tool arrays per agent (for use in agents.ts)
// ---------------------------------------------------------------------------

export const mathAgentTools = [mathCountObjects, mathSimpleCalculate, mathPracticeIdea];
export const biologyAgentTools = [biologyAnimalFact, biologyBodyPartFact, biologyNatureActivity];
export const englishAgentTools = [englishWordMeaning, englishSpellingTip, englishSentenceExamples];
