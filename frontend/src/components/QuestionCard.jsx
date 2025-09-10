import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const QuestionCard = ({ 
  question, 
  questionIndex,
  totalQuestions,
  selectedAnswer, 
  onAnswerSelect,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious
}) => {
  const [hoveredOption, setHoveredOption] = useState(null);
  const [shake, setShake] = useState(false);
  
  const progressPercent = ((questionIndex + 1) / totalQuestions) * 100;

  const handleAnswerSelect = (optionIndex) => {
    if (selectedAnswer === optionIndex) return; // Prevent re-selection
    
    onAnswerSelect(questionIndex, optionIndex);
    
    // Auto-advance after selection (with delay for visual feedback)
    setTimeout(() => {
      if (questionIndex < totalQuestions - 1) {
        onNext();
      }
    }, 600);
  };

  const handleInvalidNext = () => {
    if (!selectedAnswer !== null) return;
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      {/* Header with Progress */}
      <motion.div 
        className="p-4 sm:p-6 pb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-slate-600">
            Question {questionIndex + 1} of {totalQuestions}
          </span>
          <span className="text-sm font-medium text-slate-600">
            {selectedAnswer !== null ? 'Answered' : 'Not answered'}
          </span>
        </div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.5 }}
        >
          <Progress 
            value={progressPercent} 
            className="h-2 bg-slate-200"
          />
        </motion.div>
      </motion.div>

      {/* Question Card */}
      <div className="flex-1 px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={questionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 shadow-lg border-0 rounded-2xl bg-white mb-8">
              <motion.h2 
                className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {question.question}
              </motion.h2>
            </Card>

            {/* Answer Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isHovered = hoveredOption === index;
                
                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    onMouseEnter={() => setHoveredOption(index)}
                    onMouseLeave={() => setHoveredOption(null)}
                    onFocus={() => setHoveredOption(index)}
                    onBlur={() => setHoveredOption(null)}
                    className={`w-full min-h-[44px] px-4 py-3 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-lg'
                        : isHovered
                        ? 'bg-slate-200 text-slate-900 ring-2 ring-blue-300'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                      scale: isSelected ? 1.02 : 1
                    }}
                    transition={{ 
                      delay: 0.1 * index,
                      scale: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    aria-label={`Option ${index + 1}: ${option}`}
                    role="radio"
                    aria-checked={isSelected}
                  >
                    {option}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Footer */}
      <motion.div 
        className="p-4 sm:p-6 border-t border-slate-200 bg-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex gap-3">
          <Button
            onClick={onPrevious}
            disabled={!canGoPrevious}
            variant="outline"
            className={`flex-1 h-12 rounded-xl font-semibold transition-all duration-200 ${
              !canGoPrevious ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <motion.div
            animate={shake ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="flex-1"
          >
            <Button
              onClick={canGoNext ? onNext : handleInvalidNext}
              disabled={!canGoNext && selectedAnswer === null}
              className={`w-full h-12 rounded-xl font-semibold transition-all duration-200 ${
                canGoNext || selectedAnswer !== null
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-50'
              }`}
            >
              {questionIndex === totalQuestions - 1 ? 'Finish' : 'Next'}
              {questionIndex !== totalQuestions - 1 && <ChevronRight className="w-4 h-4 ml-2" />}
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default QuestionCard;