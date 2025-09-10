import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { CheckCircle, X, RotateCcw, Trophy, Target } from 'lucide-react';

const ResultsSummary = ({ 
  questions, 
  userAnswers, 
  score, 
  correctCount,
  totalQuestions,
  totalPoints,
  onRestart 
}) => {
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  
  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  const getScoreBadgeColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-100 text-green-800';
    if (percentage >= 60) return 'bg-blue-100 text-blue-800';
    if (percentage >= 40) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <motion.div 
        className="p-6 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
        </motion.div>
        
        <motion.h1 
          className="text-2xl sm:text-3xl font-bold mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Quiz Complete!
        </motion.h1>
        
        <motion.div 
          className="text-lg font-semibold"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          You scored {' '}
          <span className="text-2xl text-yellow-300 font-bold">
            {correctCount}/{totalQuestions}
          </span>
          {' '} correct
        </motion.div>
        
        <motion.div 
          className="mt-2 flex justify-center gap-4 text-sm opacity-90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-1">
            <Target className="w-4 h-4" />
            <span>{score}/{totalPoints} points</span>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getScoreBadgeColor(percentage)}`}>
            {percentage}%
          </div>
        </motion.div>
      </motion.div>

      {/* Results List */}
      <div className="p-4 sm:p-6 space-y-4">
        {questions.map((question, questionIndex) => {
          const userAnswer = userAnswers[questionIndex];
          const isCorrect = userAnswer === question.correctAnswer;
          
          return (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: questionIndex * 0.15,
                duration: 0.4
              }}
            >
              <Card className="p-4 sm:p-5 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-4 text-sm sm:text-base">
                    {questionIndex + 1}. {question.question}
                  </h3>
                  
                  {/* Answer Options */}
                  <div className="space-y-2 mb-4">
                    {question.options.map((option, optionIndex) => {
                      const isUserAnswer = userAnswer === optionIndex;
                      const isCorrectAnswer = question.correctAnswer === optionIndex;
                      
                      let chipClass = 'bg-slate-100 text-slate-600';
                      let icon = null;
                      
                      if (isUserAnswer && isCorrect) {
                        chipClass = 'bg-green-600 text-white';
                        icon = <CheckCircle className="w-4 h-4" />;
                      } else if (isUserAnswer && !isCorrect) {
                        chipClass = 'bg-orange-500 text-white';
                        icon = <X className="w-4 h-4" />;
                      } else if (isCorrectAnswer && !isCorrect) {
                        chipClass = 'bg-green-100 text-green-700 border-2 border-green-600';
                        icon = <CheckCircle className="w-4 h-4" />;
                      }
                      
                      return (
                        <motion.div
                          key={optionIndex}
                          className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium mr-2 mb-2 ${chipClass}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ 
                            delay: (questionIndex * 0.15) + (optionIndex * 0.05) + 0.2 
                          }}
                        >
                          {icon && <span className="mr-1">{icon}</span>}
                          {option}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Explanation */}
                <motion.div 
                  className="bg-slate-50 p-3 rounded-lg mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (questionIndex * 0.15) + 0.4 }}
                >
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong>Explanation:</strong> {question.explanation}
                  </p>
                </motion.div>
                
                {/* Tags */}
                <motion.div 
                  className="flex gap-2 flex-wrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (questionIndex * 0.15) + 0.5 }}
                >
                  <Badge variant="secondary" className="text-xs">
                    Points: {question.points}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Difficulty: {question.difficulty}
                  </Badge>
                  <Badge 
                    variant={isCorrect ? "default" : "destructive"} 
                    className="text-xs"
                  >
                    {isCorrect ? 'Correct' : 'Incorrect'}
                  </Badge>
                </motion.div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <motion.div 
        className="p-4 sm:p-6 border-t border-slate-200 bg-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Button
          onClick={onRestart}
          className="w-full h-12 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Take Quiz Again
        </Button>
      </motion.div>
    </div>
  );
};

export default ResultsSummary;