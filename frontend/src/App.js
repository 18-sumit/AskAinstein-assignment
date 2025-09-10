import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import useQuizStore from "./store/quizStore";
import QuestionCard from "./components/QuestionCard";
import ResultsSummary from "./components/ResultsSummary";
import LoadingSpinner from "./components/LoadingSpinner";

const App = () => {
  const {
    questions,
    currentQuestionIndex,
    userAnswers,
    isCompleted,
    isSubmitting,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    submitQuiz,
    resetQuiz,
    getScore,
    getCorrectCount,
    getTotalPoints,
    isAllAnswered,
  } = useQuizStore();

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (isCompleted || isSubmitting) return;

      // Handle number keys for answer selection
      if (event.key >= '1' && event.key <= '4') {
        const optionIndex = parseInt(event.key) - 1;
        const currentQuestion = questions[currentQuestionIndex];
        if (optionIndex < currentQuestion.options.length) {
          selectAnswer(currentQuestionIndex, optionIndex);
        }
      }

      // Handle arrow keys for navigation
      if (event.key === 'ArrowLeft' && currentQuestionIndex > 0) {
        previousQuestion();
      }
      if (event.key === 'ArrowRight') {
        if (currentQuestionIndex < questions.length - 1) {
          nextQuestion();
        } else if (isAllAnswered()) {
          submitQuiz();
        }
      }

      // Handle Enter key
      if (event.key === 'Enter') {
        if (currentQuestionIndex < questions.length - 1) {
          nextQuestion();
        } else if (isAllAnswered()) {
          submitQuiz();
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [currentQuestionIndex, isCompleted, isSubmitting, questions.length, selectAnswer, nextQuestion, previousQuestion, submitQuiz, isAllAnswered]);

  // Announce progress to screen readers
  useEffect(() => {
    const announceProgress = () => {
      const announcement = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
      const announcement2 = userAnswers[currentQuestionIndex] !== null 
        ? 'Answer selected' 
        : 'Please select an answer';
      
      // Create a live region for screen reader announcements
      const liveRegion = document.getElementById('quiz-announcements') || document.createElement('div');
      liveRegion.id = 'quiz-announcements';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.style.position = 'absolute';
      liveRegion.style.left = '-10000px';
      liveRegion.style.width = '1px';
      liveRegion.style.height = '1px';
      liveRegion.style.overflow = 'hidden';
      
      if (!document.body.contains(liveRegion)) {
        document.body.appendChild(liveRegion);
      }
      
      liveRegion.textContent = `${announcement}. ${announcement2}`;
    };

    if (!isCompleted && !isSubmitting) {
      announceProgress();
    }
  }, [currentQuestionIndex, userAnswers, questions.length, isCompleted, isSubmitting]);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      nextQuestion();
    } else if (isAllAnswered()) {
      submitQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      previousQuestion();
    }
  };

  if (isSubmitting) {
    return <LoadingSpinner message="Calculating your results..." />;
  }

  if (isCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <ResultsSummary
          questions={questions}
          userAnswers={userAnswers}
          score={getScore()}
          correctCount={getCorrectCount()}
          totalQuestions={questions.length}
          totalPoints={getTotalPoints()}
          onRestart={resetQuiz}
        />
      </motion.div>
    );
  }

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <QuestionCard
                    question={questions[currentQuestionIndex]}
                    questionIndex={currentQuestionIndex}
                    totalQuestions={questions.length}
                    selectedAnswer={userAnswers[currentQuestionIndex]}
                    onAnswerSelect={selectAnswer}
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    canGoNext={currentQuestionIndex < questions.length - 1 || isAllAnswered()}
                    canGoPrevious={currentQuestionIndex > 0}
                  />
                </motion.div>
              </AnimatePresence>
            } 
          />
        </Routes>
      </BrowserRouter>
      
      {/* Hidden live region for screen reader announcements */}
      <div id="quiz-announcements" aria-live="polite" aria-atomic="true" className="sr-only" />
    </div>
  );
};

export default App;