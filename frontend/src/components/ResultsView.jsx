import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, X } from 'lucide-react';

const ResultsView = ({ questions, userAnswers, score, totalQuestions }) => {
  return (
    <div className="min-h-screen bg-white max-w-sm mx-auto">
      {/* Header */}
      <div className="p-6 text-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Quiz Complete!
        </h1>
        <div className="text-lg font-semibold">
          You scored{' '}
          <span className="text-green-600 text-xl">{score}/{totalQuestions}</span>{' '}
          Correct
        </div>
      </div>

      {/* Results List */}
      <div className="p-6 space-y-4">
        {questions.map((question, questionIndex) => {
          const userAnswer = userAnswers[questionIndex];
          const isCorrect = userAnswer === question.correctAnswer;
          const animationDelay = questionIndex * 0.1;
          
          return (
            <Card
              key={question.id}
              className="p-4 border border-gray-200 rounded-xl shadow-sm"
              style={{
                opacity: 1 - (questionIndex * 0.1),
                animation: `fadeInUp 0.6s ease-out ${animationDelay}s both`
              }}
            >
              <div className="mb-3">
                <h3 className="font-medium text-gray-900 mb-3">
                  {question.text}
                </h3>
                
                {/* User's Answer */}
                <div className="space-y-2">
                  <div
                    className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                      isCorrect
                        ? 'bg-green-600 text-white'
                        : 'bg-orange-500 text-white'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle className="w-4 h-4 mr-1" />
                    ) : (
                      <X className="w-4 h-4 mr-1" />
                    )}
                    {question.options[userAnswer]}
                  </div>
                  
                  {/* Show correct answer if user was wrong */}
                  {!isCorrect && (
                    <div className="inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium border-2 border-green-600 text-green-700 bg-green-50 ml-2">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      {question.options[question.correctAnswer]}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Explanation */}
              <div className="bg-gray-50 p-3 rounded-lg mb-3">
                <p className="text-sm text-gray-700">
                  {question.explanation}
                </p>
              </div>
              
              {/* Tags */}
              <div className="flex gap-2">
                <Badge variant="secondary" className="text-xs">
                  Points: {question.points}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Difficulty: {question.difficulty}
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default ResultsView;