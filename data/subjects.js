// This file stores our subjects and their learning notes.
// It is plain JavaScript data, not a component.
// Every subject and every topic has a unique "id".
// We use these ids as React keys and in our dynamic URLs,
// for example: /subjects/mathematics

export const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Numbers, algebra, geometry and exam-style problem solving.",
    icon: "📐",
    badgeClass: "bg-blue-100 text-blue-800",
    topics: [
      {
        id: "math-numbers",
        title: "Numbers and Operations",
        summary: "Whole numbers, fractions, percentages and basic operations.",
        keyPoints: [
          "Add, subtract, multiply and divide positive numbers carefully.",
          "To find a fraction of a number, multiply the number by the fraction.",
          "To find a percentage, change the percent into a fraction or decimal first.",
        ],
        example: "25% of 80 = (25 / 100) × 80 = 20",
      },
      {
        id: "math-algebra",
        title: "Algebra Basics",
        summary: "Letters stand for unknown numbers. We solve equations to find them.",
        keyPoints: [
          "Combine like terms, for example 3a + 4a = 7a.",
          "Do the same operation on both sides of an equation to keep it balanced.",
          "Check your answer by putting it back into the original equation.",
        ],
        example: "x + 7 = 15, so x = 15 − 7 = 8",
      },
      {
        id: "math-geometry",
        title: "Geometry and Shapes",
        summary: "Area, perimeter and angles of common shapes.",
        keyPoints: [
          "Area of a rectangle = length × width.",
          "Perimeter of a rectangle = 2 × (length + width).",
          "The three inside angles of any triangle add up to 180°.",
        ],
        example: "Rectangle 8 cm by 5 cm: area = 8 × 5 = 40 cm²",
      },
    ],
  },
  {
    id: "english",
    name: "English",
    description: "Grammar, vocabulary and clear sentence structure for exams.",
    icon: "📖",
    badgeClass: "bg-emerald-100 text-emerald-800",
    topics: [
      {
        id: "eng-parts-of-speech",
        title: "Parts of Speech",
        summary: "Nouns, verbs, adjectives and adverbs each have a job in a sentence.",
        keyPoints: [
          "A noun names a person, place, thing or idea (teacher, school).",
          "A verb shows an action or state (run, is).",
          "An adjective describes a noun (bright); an adverb describes a verb (slowly).",
        ],
        example: "The bright student worked slowly. (bright = adjective, slowly = adverb)",
      },
      {
        id: "eng-tenses",
        title: "Tenses and Verb Agreement",
        summary: "Match the verb to the time of the action and to the subject.",
        keyPoints: [
          "Use the past tense with past time words such as 'yesterday'.",
          "A singular subject usually takes a verb ending in -s in the present tense.",
          "A plural subject usually takes the base verb (students are, not students is).",
        ],
        example: "Yesterday they went to the market. She goes to school every day.",
      },
      {
        id: "eng-sentences",
        title: "Sentences and Reported Speech",
        summary: "Build complete sentences and change direct speech carefully.",
        keyPoints: [
          "Every sentence needs a subject and a verb.",
          "In reported speech, the verb often moves one step back into the past.",
          "Check punctuation and word order before you finish an exam answer.",
        ],
        example: "Direct: She said, 'I am ready.' → Reported: She said that she was ready.",
      },
    ],
  },
  {
    id: "science",
    name: "Science",
    description: "Living things, materials, energy and simple physics for revision.",
    icon: "🔬",
    badgeClass: "bg-purple-100 text-purple-800",
    topics: [
      {
        id: "sci-plants",
        title: "Plants and Photosynthesis",
        summary: "How plants make their own food using sunlight.",
        keyPoints: [
          "Roots take in water and minerals from the soil.",
          "Leaves take in carbon dioxide from the air.",
          "Sunlight helps the plant make food and release oxygen.",
        ],
        example: "Carbon dioxide + water + sunlight → food (glucose) + oxygen",
      },
      {
        id: "sci-human-body",
        title: "The Human Body",
        summary: "Main organs and what they do to keep us alive.",
        keyPoints: [
          "The heart pumps blood around the body.",
          "The lungs take in oxygen and remove carbon dioxide.",
          "The stomach and intestines digest food and absorb nutrients.",
        ],
        example: "Blood carries oxygen from the lungs to every part of the body.",
      },
      {
        id: "sci-energy",
        title: "Energy, Water and Forces",
        summary: "Changes of state, renewable energy and simple work done.",
        keyPoints: [
          "Evaporation changes liquid water into water vapour (a gas).",
          "Solar and wind energy are renewable; coal and petrol are not.",
          "Work done = force × distance, measured in joules (J).",
        ],
        example: "A 10 N force moving an object 3 m does 30 J of work.",
      },
    ],
  },
];

// A small helper function makes it easy to find one subject by its id.
export function getSubjectById(id) {
  return subjects.find((subject) => subject.id === id);
}
