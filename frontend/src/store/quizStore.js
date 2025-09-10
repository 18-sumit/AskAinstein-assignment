import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useQuizStore = create(
  persist(
    (set, get) => ({
      // Quiz questions data
      questions: [
        {
          id: "q1",
          question: "What is the capital of France?",
          options: ["Berlin", "Madrid", "Paris", "Rome"],
          correctAnswer: 2,
          explanation: "Paris is the capital and most populous city of France, with an estimated population of 2,165,423 residents.",
          points: 2,
          difficulty: "Easy"
        },
        {
          id: "q2",
          question: "Which planet is known as the Red Planet?",
          options: ["Earth", "Mars", "Jupiter", "Saturn"],
          correctAnswer: 1,
          explanation: "Mars is often called the Red Planet due to its reddish appearance caused by iron oxide (rust) on its surface.",
          points: 2,
          difficulty: "Easy"
        },
        {
          id: "q3",
          question: "Which element has the symbol 'Au'?",
          options: ["Silver", "Gold", "Aluminum", "Argon"],
          correctAnswer: 1,
          explanation: "Gold has the chemical symbol 'Au' derived from the Latin word 'aurum' meaning gold.",
          points: 3,
          difficulty: "Medium"
        },
        {
          id: "q4",
          question: "What is the largest ocean on Earth?",
          options: ["Atlantic", "Indian", "Arctic", "Pacific"],
          correctAnswer: 3,
          explanation: "The Pacific Ocean is the largest and deepest ocean on Earth, covering about 63 million square miles.",
          points: 2,
          difficulty: "Easy"
        },
        {
          id: "q5",
          question: "Who painted the Mona Lisa?",
          options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
          correctAnswer: 1,
          explanation: "The Mona Lisa was painted by Leonardo da Vinci between 1503 and 1519, and is housed in the Louvre Museum.",
          points: 3,
          difficulty: "Medium"
        }
      ],
      
      // Quiz state
      currentQuestionIndex: 0,
      userAnswers: Array(5).fill(null),
      isCompleted: false,
      isSubmitting: false,
      
      // Actions
      selectAnswer: (questionIndex, answerIndex) => {
        const { userAnswers } = get();
        const newAnswers = [...userAnswers];
        newAnswers[questionIndex] = answerIndex;
        set({ userAnswers: newAnswers });
      },
      
      nextQuestion: () => {
        const { currentQuestionIndex, questions } = get();
        if (currentQuestionIndex < questions.length - 1) {
          set({ currentQuestionIndex: currentQuestionIndex + 1 });
        }
      },
      
      previousQuestion: () => {
        const { currentQuestionIndex } = get();
        if (currentQuestionIndex > 0) {
          set({ currentQuestionIndex: currentQuestionIndex - 1 });
        }
      },
      
      submitQuiz: () => {
        set({ isSubmitting: true });
        // Simulate submission delay
        setTimeout(() => {
          set({ isCompleted: true, isSubmitting: false });
        }, 1000);
      },
      
      resetQuiz: () => {
        set({
          currentQuestionIndex: 0,
          userAnswers: Array(5).fill(null),
          isCompleted: false,
          isSubmitting: false,
        });
      },
      
      // Computed values
      getScore: () => {
        const { questions, userAnswers } = get();
        return questions.reduce((score, question, index) => {
          if (userAnswers[index] === question.correctAnswer) {
            return score + question.points;
          }
          return score;
        }, 0);
      },
      
      getCorrectCount: () => {
        const { questions, userAnswers } = get();
        return questions.reduce((count, question, index) => {
          if (userAnswers[index] === question.correctAnswer) {
            return count + 1;
          }
          return count;
        }, 0);
      },
      
      getTotalPoints: () => {
        const { questions } = get();
        return questions.reduce((total, question) => total + question.points, 0);
      },
      
      isAllAnswered: () => {
        const { userAnswers } = get();
        return userAnswers.every(answer => answer !== null);
      },
      
      getAnsweredCount: () => {
        const { userAnswers } = get();
        return userAnswers.filter(answer => answer !== null).length;
      }
    }),
    {
      name: 'quiz-storage',
      partialize: (state) => ({
        userAnswers: state.userAnswers,
        currentQuestionIndex: state.currentQuestionIndex,
        isCompleted: state.isCompleted,
      }),
    }
  )
);

export default useQuizStore;