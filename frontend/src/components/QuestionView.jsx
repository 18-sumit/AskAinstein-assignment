import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { CheckCircle } from 'lucide-react';

const QuestionView = ({ 
  question, 
  currentIndex, 
  totalQuestions, 
  selectedAnswer, 
  onAnswerSelect, 
  onSubmit, 
  isAllAnswered 
}) => {
  const [hoveredOption, setHoveredOption] = useState(null);
  
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-sm mx-auto">
      {/* Header with Progress */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-600">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>
        <Progress 
          value={progressPercent} 
          className="h-2 bg-gray-100"
        />
      </div>

      {/* Question Card */}
      <div className="flex-1 px-6">
        <Card className="p-6 shadow-lg border-0 rounded-2xl bg-white mb-8">
          <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
            {question.text}
          </h2>
        </Card>

        {/* Answer Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isHovered = hoveredOption === index;
            
            return (
              <button
                key={index}
                onClick={() => onAnswerSelect(index)}
                onMouseEnter={() => setHoveredOption(index)}
                onMouseLeave={() => setHoveredOption(null)}
                className={`w-full min-h-[44px] px-4 py-3 rounded-xl font-medium transition-all duration-200 transform ${
                  isSelected
                    ? 'bg-blue-600 text-white scale-105 shadow-lg'
                    : isHovered
                    ? 'bg-gray-200 text-gray-900 ring-2 ring-blue-300'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="p-6 border-t border-gray-100 bg-white">
        <Button
          onClick={onSubmit}
          disabled={!isAllAnswered}
          className={`w-full h-12 rounded-xl font-semibold transition-all duration-200 ${
            isAllAnswered
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
          }`}
        >
          Submit Quiz
        </Button>
      </div>
    </div>
  );
};

export default QuestionView;