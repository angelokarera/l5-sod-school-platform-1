// This file stores all practice and quiz questions.
// Every question has:
//   id            - a unique id for React keys
//   subjectId     - links the question to a subject in data/subjects.js
//   difficulty    - "easy", "medium" or "hard" (used by our filter)
//   question      - the wording shown to the student
//   options       - four multiple-choice options
//   correctAnswer - the id of the correct option ("a", "b", "c" or "d")
//   explanation   - a short note shown after submission

// makeOptions() removes repeated code. It always gives options stable ids a, b, c, d.
function makeOptions(a, b, c, d) {
  return [
    { id: "a", label: "A", text: a },
    { id: "b", label: "B", text: b },
    { id: "c", label: "C", text: c },
    { id: "d", label: "D", text: d },
  ];
}

export const difficulties = ["easy", "medium", "hard"];

export const questions = [
  // ---------------- MATHEMATICS (12 questions) ----------------
  {
    id: "math-1",
    subjectId: "mathematics",
    difficulty: "easy",
    question: "What is 2 + 2?",
    options: makeOptions("3", "4", "5", "6"),
    correctAnswer: "b",
    explanation: "Adding 2 and 2 gives 4.",
  },
  {
    id: "math-2",
    subjectId: "mathematics",
    difficulty: "easy",
    question: "What is 9 × 3?",
    options: makeOptions("18", "24", "27", "30"),
    correctAnswer: "c",
    explanation: "9 × 3 = 27.",
  },
  {
    id: "math-3",
    subjectId: "mathematics",
    difficulty: "easy",
    question: "What is 1/2 of 20?",
    options: makeOptions("5", "10", "15", "20"),
    correctAnswer: "b",
    explanation: "Half of 20 is 20 ÷ 2 = 10.",
  },
  {
    id: "math-4",
    subjectId: "mathematics",
    difficulty: "easy",
    question: "Which of these numbers is a prime number?",
    options: makeOptions("12", "15", "17", "21"),
    correctAnswer: "c",
    explanation: "17 can only be divided evenly by 1 and 17.",
  },
  {
    id: "math-5",
    subjectId: "mathematics",
    difficulty: "medium",
    question: "Solve for x: x + 7 = 15",
    options: makeOptions("6", "7", "8", "9"),
    correctAnswer: "c",
    explanation: "Subtract 7 from both sides: x = 15 − 7 = 8.",
  },
  {
    id: "math-6",
    subjectId: "mathematics",
    difficulty: "medium",
    question: "What is the area of a rectangle with length 8 cm and width 5 cm?",
    options: makeOptions("13 cm²", "26 cm²", "40 cm²", "80 cm²"),
    correctAnswer: "c",
    explanation: "Area = length × width = 8 × 5 = 40 cm².",
  },
  {
    id: "math-7",
    subjectId: "mathematics",
    difficulty: "medium",
    question: "Simplify: 3a + 4a − 2a",
    options: makeOptions("5a", "6a", "9a", "10a"),
    correctAnswer: "a",
    explanation: "3a + 4a − 2a = (3 + 4 − 2)a = 5a.",
  },
  {
    id: "math-8",
    subjectId: "mathematics",
    difficulty: "medium",
    question: "What is 25% of 80?",
    options: makeOptions("10", "20", "25", "40"),
    correctAnswer: "b",
    explanation: "25% = 1/4, and 1/4 of 80 is 20.",
  },
  {
    id: "math-9",
    subjectId: "mathematics",
    difficulty: "hard",
    question: "Solve for x: 2x − 3 = 11",
    options: makeOptions("4", "5", "7", "14"),
    correctAnswer: "c",
    explanation: "Add 3 to both sides: 2x = 14, so x = 7.",
  },
  {
    id: "math-10",
    subjectId: "mathematics",
    difficulty: "hard",
    question: "Two angles of a triangle are 50° and 60°. What is the third angle?",
    options: makeOptions("60°", "70°", "80°", "90°"),
    correctAnswer: "b",
    explanation: "Angles in a triangle add to 180°: 180 − 50 − 60 = 70°.",
  },
  {
    id: "math-11",
    subjectId: "mathematics",
    difficulty: "hard",
    question: "What is the value of 3² + 4²?",
    options: makeOptions("7", "12", "25", "49"),
    correctAnswer: "c",
    explanation: "3² = 9 and 4² = 16, so 9 + 16 = 25.",
  },
  {
    id: "math-12",
    subjectId: "mathematics",
    difficulty: "hard",
    question: "A book costs 12,000 RWF and the price is reduced by 10%. What is the new price?",
    options: makeOptions("1,200 RWF", "10,000 RWF", "10,800 RWF", "11,000 RWF"),
    correctAnswer: "c",
    explanation: "10% of 12,000 is 1,200, so 12,000 − 1,200 = 10,800 RWF.",
  },

  // ---------------- ENGLISH (12 questions) ----------------
  {
    id: "eng-1",
    subjectId: "english",
    difficulty: "easy",
    question: "Which word is a noun?",
    options: makeOptions("quickly", "beautiful", "teacher", "run"),
    correctAnswer: "c",
    explanation: "A noun names a person, place or thing. 'Teacher' is a person.",
  },
  {
    id: "eng-2",
    subjectId: "english",
    difficulty: "easy",
    question: "Choose the correct plural of 'child':",
    options: makeOptions("childs", "children", "childes", "childrens"),
    correctAnswer: "b",
    explanation: "'Child' is irregular: its plural is 'children'.",
  },
  {
    id: "eng-3",
    subjectId: "english",
    difficulty: "easy",
    question: "Which sentence is grammatically correct?",
    options: makeOptions(
      "She go to school.",
      "She goes to school.",
      "She going to school.",
      "She gone to school."
    ),
    correctAnswer: "b",
    explanation: "A singular subject ('She') takes 'goes' in the simple present tense.",
  },
  {
    id: "eng-4",
    subjectId: "english",
    difficulty: "easy",
    question: "What is the opposite of 'early'?",
    options: makeOptions("soon", "late", "fast", "near"),
    correctAnswer: "b",
    explanation: "'Late' is the opposite of 'early'.",
  },
  {
    id: "eng-5",
    subjectId: "english",
    difficulty: "medium",
    question: "Yesterday, they ___ to the market.",
    options: makeOptions("go", "goes", "went", "going"),
    correctAnswer: "c",
    explanation: "'Yesterday' tells us to use the past tense: 'went'.",
  },
  {
    id: "eng-6",
    subjectId: "english",
    difficulty: "medium",
    question: "Which word is an adjective?",
    options: makeOptions("carefully", "bright", "jump", "table"),
    correctAnswer: "b",
    explanation: "'Bright' describes a noun, so it is an adjective.",
  },
  {
    id: "eng-7",
    subjectId: "english",
    difficulty: "medium",
    question: "The cat sat ___ the mat.",
    options: makeOptions("on", "in", "at", "by"),
    correctAnswer: "a",
    explanation: "We say a cat sits 'on' a mat (on a surface).",
  },
  {
    id: "eng-8",
    subjectId: "english",
    difficulty: "medium",
    question: "Which sentence has correct subject–verb agreement?",
    options: makeOptions(
      "The students is reading.",
      "The students are reading.",
      "The student are reading.",
      "The students be reading."
    ),
    correctAnswer: "b",
    explanation: "'Students' is plural, so it takes 'are'.",
  },
  {
    id: "eng-9",
    subjectId: "english",
    difficulty: "hard",
    question: "By the time we arrived, the film ___.",
    options: makeOptions("starts", "started", "had started", "will start"),
    correctAnswer: "c",
    explanation: "The film started before we arrived, so we use the past perfect: 'had started'.",
  },
  {
    id: "eng-10",
    subjectId: "english",
    difficulty: "hard",
    question: "Which sentence uses a synonym of 'important'?",
    options: makeOptions(
      "This is a minor meeting.",
      "This is a vital meeting.",
      "This is a silent meeting.",
      "This is a narrow meeting."
    ),
    correctAnswer: "b",
    explanation: "'Vital' means very important.",
  },
  {
    id: "eng-11",
    subjectId: "english",
    difficulty: "hard",
    question: "Direct speech: She said, 'I am ready.' Choose the correct reported speech:",
    options: makeOptions(
      "She said that she am ready.",
      "She said that she was ready.",
      "She said that she will be ready.",
      "She said that she have been ready."
    ),
    correctAnswer: "b",
    explanation: "In reported speech, 'am' moves back to 'was'.",
  },
  {
    id: "eng-12",
    subjectId: "english",
    difficulty: "hard",
    question: "Which word is an adverb of manner?",
    options: makeOptions("slow", "slowly", "slower", "slowness"),
    correctAnswer: "b",
    explanation: "'Slowly' describes how an action is done, so it is an adverb of manner.",
  },

  // ---------------- SCIENCE (12 questions) ----------------
  {
    id: "sci-1",
    subjectId: "science",
    difficulty: "easy",
    question: "Which gas do plants take in for photosynthesis?",
    options: makeOptions("Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"),
    correctAnswer: "b",
    explanation: "Plants take in carbon dioxide and release oxygen.",
  },
  {
    id: "sci-2",
    subjectId: "science",
    difficulty: "easy",
    question: "What is the chemical symbol for water?",
    options: makeOptions("CO₂", "O₂", "H₂O", "NaCl"),
    correctAnswer: "c",
    explanation: "Water is made of hydrogen and oxygen: H₂O.",
  },
  {
    id: "sci-3",
    subjectId: "science",
    difficulty: "easy",
    question: "Which part of a plant absorbs water from the soil?",
    options: makeOptions("Leaf", "Flower", "Root", "Stem"),
    correctAnswer: "c",
    explanation: "Roots take in water and minerals from the soil.",
  },
  {
    id: "sci-4",
    subjectId: "science",
    difficulty: "easy",
    question: "What is the main source of energy for most living things on Earth?",
    options: makeOptions("The Moon", "The Sun", "Wind", "Soil"),
    correctAnswer: "b",
    explanation: "The Sun provides the energy that drives photosynthesis and food chains.",
  },
  {
    id: "sci-5",
    subjectId: "science",
    difficulty: "medium",
    question: "Which organ pumps blood around the human body?",
    options: makeOptions("Lungs", "Heart", "Liver", "Stomach"),
    correctAnswer: "b",
    explanation: "The heart is a muscular pump that moves blood through blood vessels.",
  },
  {
    id: "sci-6",
    subjectId: "science",
    difficulty: "medium",
    question: "What happens to liquid water when it freezes?",
    options: makeOptions(
      "It becomes a gas",
      "It becomes a solid",
      "It disappears",
      "It becomes steam"
    ),
    correctAnswer: "b",
    explanation: "Freezing changes a liquid into a solid (ice).",
  },
  {
    id: "sci-7",
    subjectId: "science",
    difficulty: "medium",
    question: "Which of these is a renewable energy source?",
    options: makeOptions("Coal", "Petrol", "Solar energy", "Natural gas"),
    correctAnswer: "c",
    explanation: "Sunlight is naturally replaced every day, so solar energy is renewable.",
  },
  {
    id: "sci-8",
    subjectId: "science",
    difficulty: "medium",
    question: "What is the main job of the lungs?",
    options: makeOptions(
      "To digest food",
      "To take in oxygen",
      "To pump blood",
      "To store energy"
    ),
    correctAnswer: "b",
    explanation: "The lungs take oxygen into the body and remove carbon dioxide.",
  },
  {
    id: "sci-9",
    subjectId: "science",
    difficulty: "hard",
    question: "Which process turns liquid water into water vapour?",
    options: makeOptions("Condensation", "Evaporation", "Freezing", "Melting"),
    correctAnswer: "b",
    explanation: "Evaporation changes a liquid into a gas.",
  },
  {
    id: "sci-10",
    subjectId: "science",
    difficulty: "hard",
    question: "What is the pH value of a neutral solution?",
    options: makeOptions("0", "7", "10", "14"),
    correctAnswer: "b",
    explanation: "A pH of 7 is neutral; below 7 is acidic and above 7 is alkaline.",
  },
  {
    id: "sci-11",
    subjectId: "science",
    difficulty: "hard",
    question: "Which part of a cell controls all cell activities?",
    options: makeOptions("Cell wall", "Nucleus", "Cytoplasm", "Cell membrane"),
    correctAnswer: "b",
    explanation: "The nucleus acts as the control centre of the cell.",
  },
  {
    id: "sci-12",
    subjectId: "science",
    difficulty: "hard",
    question: "A force of 10 N moves an object 3 m in the same direction. What is the work done?",
    options: makeOptions("3 J", "13 J", "30 J", "100 J"),
    correctAnswer: "c",
    explanation: "Work done = force × distance = 10 × 3 = 30 J.",
  },
];

// Helper function to get questions for one subject (or all when no id is given).
export function getQuestionsBySubject(subjectId) {
  if (!subjectId || subjectId === "all") {
    return questions;
  }
  return questions.filter((question) => question.subjectId === subjectId);
}
