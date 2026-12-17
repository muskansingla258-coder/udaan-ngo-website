import React, { useState, memo } from 'react';
import { CheckCircle2, XCircle, HelpCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';
import './QuizCard.css';

/**
 * QuizCard Component
 * Syllabus Concepts:
 * - State management with useState (currentQuestion, selectedOption, score, isAnswered)
 * - Conditional rendering of feedback, score card, and active states
 * - Performance optimization via React.memo
 */
function QuizCard({ questions = [], quizTitle = 'Child Rights & Health Quiz' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!questions || questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  const handleOptionClick = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="quiz-card-container">
      <div className="quiz-card-header">
        <div className="quiz-header-left">
          <HelpCircle size={20} color="#e86014" />
          <h3 className="quiz-title">{quizTitle}</h3>
        </div>
        {!isFinished && (
          <span className="quiz-progress-badge">
            Question {currentIndex + 1} of {questions.length}
          </span>
        )}
      </div>

      {!isFinished ? (
        <div className="quiz-body">
          <p className="quiz-question-text">{currentQ.question}</p>

          <div className="quiz-options-list">
            {currentQ.options.map((option, idx) => {
              let optionClass = 'quiz-option-btn';
              if (isAnswered) {
                if (idx === currentQ.correctIndex) {
                  optionClass += ' correct';
                } else if (idx === selectedOption) {
                  optionClass += ' wrong';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  className={optionClass}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                >
                  <span className="option-marker">{String.fromCharCode(65 + idx)}</span>
                  <span className="option-text">{option}</span>
                  {isAnswered && idx === currentQ.correctIndex && (
                    <CheckCircle2 size={18} color="#16a34a" className="option-feedback-icon" />
                  )}
                  {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && (
                    <XCircle size={18} color="#dc2626" className="option-feedback-icon" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="quiz-explanation-box">
              <strong>{selectedOption === currentQ.correctIndex ? 'Correct! 🎉' : 'Incorrect 💡'}</strong>
              <p>{currentQ.explanation}</p>
              
              <button 
                type="button" 
                className="btn-primary btn-next-q"
                onClick={handleNext}
              >
                {currentIndex + 1 === questions.length ? 'View Final Results' : 'Next Question'} <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="quiz-result-view">
          <div className="quiz-score-badge">
            <Award size={40} color="#f5a623" />
          </div>
          <h4>Quiz Completed!</h4>
          <p className="quiz-final-score">
            You scored <strong>{score}</strong> out of <strong>{questions.length}</strong>!
          </p>
          <p className="quiz-result-feedback">
            {score === questions.length
              ? 'Outstanding! You have a great grasp of child welfare and safety principles!'
              : 'Good job! Review the resource articles to reinforce your knowledge and help spread awareness.'}
          </p>
          <button type="button" className="btn-outline btn-retake-quiz" onClick={handleReset}>
            <RotateCcw size={16} /> Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(QuizCard);
