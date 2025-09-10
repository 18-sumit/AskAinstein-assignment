// Mock data for the questionnaire application
export const mockQuizData = {
  questions: [
    {
      id: 1,
      text: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: 2,
      explanation: "Paris is the capital and most populous city of France, with an estimated population of 2,165,423 residents.",
      points: 2,
      difficulty: "Easy"
    },
    {
      id: 2,
      text: "Which element has the symbol 'Au'?",
      options: ["Silver", "Gold", "Aluminum", "Argon"],
      correctAnswer: 1,
      explanation: "Gold has the chemical symbol 'Au' derived from the Latin word 'aurum' meaning gold.",
      points: 3,
      difficulty: "Medium"
    },
    {
      id: 3,
      text: "Which planet is known as the Red Planet?",
      options: ["Earth", "Jupiter", "Mars", "Saturn"],
      correctAnswer: 2,
      explanation: "Mars is known as the Red Planet due to iron oxide (rust) on its surface, giving it a reddish appearance.",
      points: 2,
      difficulty: "Easy"
    },
    {
      id: 4,
      text: "What is the largest ocean on Earth?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correctAnswer: 3,
      explanation: "The Pacific Ocean is the largest and deepest ocean on Earth, covering about 63 million square miles.",
      points: 2,
      difficulty: "Easy"
    },
    {
      id: 5,
      text: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
      correctAnswer: 1,
      explanation: "The Mona Lisa was painted by Leonardo da Vinci between 1503 and 1519, and is housed in the Louvre Museum.",
      points: 3,
      difficulty: "Medium"
    }
  ]
};

export const mockUserAnswers = [2, 0, 2, 3, 1]; // User's selected answers (indices)

export const mockQuizState = {
  currentQuestion: 2, // 0-based index (showing question 3)
  isCompleted: false,
  score: 4,
  totalQuestions: 5
};