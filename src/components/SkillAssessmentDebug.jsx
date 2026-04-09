import React, { useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SkillAssessmentDebug = ({ user }) => {
  const [assessment, setAssessment] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const startDebugAssessment = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/skill-assessment/start`, {
        user_id: user?.id || 'debug_user',
        category: 'technical',
        assessment_id: 'javascript-easy'
      });
      
      setAssessment(response.data);
      setUserAnswers({});
      setResults(null);
      
      // Pre-fill some answers for demonstration
      const demoAnswers = {};
      response.data.questions.slice(0, 5).forEach((question, index) => {
        // Answer first 3 correctly, next 2 incorrectly for demo
        if (index < 3) {
          demoAnswers[question.id] = question.correct_answer; // Correct
        } else {
          demoAnswers[question.id] = (question.correct_answer + 1) % 4; // Incorrect
        }
      });
      setUserAnswers(demoAnswers);
      
    } catch (error) {
      console.error('Failed to start assessment:', error);
      alert('Failed to start assessment. Make sure you are logged in.');
    }
    setLoading(false);
  };

  const submitDebugAssessment = async () => {
    if (!assessment) return;
    
    setLoading(true);
    try {
      const response = await axios.post(`${API}/skill-assessment/submit`, {
        assessment_id: assessment.id,
        answers: userAnswers,
        time_taken: 300 // 5 minutes
      });
      
      setResults(response.data);
    } catch (error) {
      console.error('Failed to submit assessment:', error);
      alert('Failed to submit assessment');
    }
    setLoading(false);
  };

  const handleAnswerChange = (questionId, answerIndex) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const getAnswerValidation = (question) => {
    const userAnswer = userAnswers[question.id];
    const correctAnswer = question.correct_answer;
    
    if (userAnswer === undefined) return null;
    
    return {
      isCorrect: userAnswer === correctAnswer,
      userAnswer,
      correctAnswer,
      userLetter: String.fromCharCode(65 + userAnswer),
      correctLetter: String.fromCharCode(65 + correctAnswer)
    };
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="max-w-6xl mx-auto">
        <Card className="glass-effect border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white text-2xl">
              🔍 Skill Assessment Answer Verification Tool
            </CardTitle>
            <p className="text-white/70">
              This tool shows exactly how correct answers are identified and validated
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={startDebugAssessment}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {loading ? 'Loading...' : 'Start Debug Assessment'}
              </Button>
              
              {assessment && (
                <Button
                  onClick={submitDebugAssessment}
                  disabled={loading || Object.keys(userAnswers).length === 0}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Submit & See Results
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {assessment && (
          <Card className="glass-effect border-white/20 mb-6">
            <CardHeader>
              <CardTitle className="text-white">
                📝 Assessment: {assessment.name}
              </CardTitle>
              <p className="text-white/70">
                Showing first 5 questions with answer validation
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {assessment.questions.slice(0, 5).map((question, index) => {
                  const validation = getAnswerValidation(question);
                  
                  return (
                    <div key={question.id} className="bg-white/5 p-4 rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-white font-semibold">
                          Question {index + 1}: {question.question}
                        </h3>
                        {validation && (
                          <Badge className={validation.isCorrect ? 
                            'bg-green-500/20 text-green-400 border-green-500/30' : 
                            'bg-red-500/20 text-red-400 border-red-500/30'
                          }>
                            {validation.isCorrect ? '✅ CORRECT' : '❌ INCORRECT'}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-white/70 text-sm mb-2">Select your answer:</p>
                          <div className="space-y-2">
                            {question.options.map((option, optionIndex) => (
                              <button
                                key={optionIndex}
                                onClick={() => handleAnswerChange(question.id, optionIndex)}
                                className={`w-full p-3 text-left rounded border-2 transition-all ${
                                  userAnswers[question.id] === optionIndex
                                    ? 'border-blue-500 bg-blue-500/20 text-white'
                                    : 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10'
                                }`}
                              >
                                <span className="font-medium">
                                  {String.fromCharCode(65 + optionIndex)}. {option}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div className="bg-white/5 p-3 rounded">
                          <p className="text-white/70 text-sm mb-2">Answer Analysis:</p>
                          <div className="space-y-1 text-sm">
                            <p className="text-white">
                              <strong>Correct Answer:</strong> {String.fromCharCode(65 + question.correct_answer)} (index {question.correct_answer})
                            </p>
                            <p className="text-white">
                              <strong>Correct Option:</strong> "{question.options[question.correct_answer]}"
                            </p>
                            {validation && (
                              <>
                                <p className="text-white">
                                  <strong>Your Answer:</strong> {validation.userLetter} (index {validation.userAnswer})
                                </p>
                                <p className="text-white">
                                  <strong>Your Option:</strong> "{question.options[validation.userAnswer]}"
                                </p>
                                <p className={validation.isCorrect ? 'text-green-400' : 'text-red-400'}>
                                  <strong>Result:</strong> {validation.isCorrect ? 'CORRECT ✅' : 'INCORRECT ❌'}
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {results && (
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="text-white">
                🎯 Assessment Results & Validation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 p-4 rounded-lg">
                  <h3 className="text-white font-semibold mb-3">Score Breakdown</h3>
                  <div className="space-y-2 text-white">
                    <p><strong>Total Questions:</strong> {results.total_questions}</p>
                    <p><strong>Correct Answers:</strong> {results.correct_answers}</p>
                    <p><strong>Incorrect Answers:</strong> {results.total_questions - results.correct_answers}</p>
                    <p><strong>Final Score:</strong> {results.score}%</p>
                    <p><strong>Percentile:</strong> {results.percentile}th</p>
                  </div>
                </div>
                
                <div className="bg-white/5 p-4 rounded-lg">
                  <h3 className="text-white font-semibold mb-3">Validation Logic</h3>
                  <div className="text-white/70 text-sm space-y-1">
                    <p>✅ Each question has a predefined correct answer (0-3)</p>
                    <p>✅ User selections compared with correct answers</p>
                    <p>✅ Score = (Correct / Total) × 100</p>
                    <p>✅ No partial credit - binary right/wrong</p>
                    <p>✅ Realistic answer distributions across options</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                <h3 className="text-blue-400 font-semibold mb-2">🔍 How It Works</h3>
                <p className="text-white/70 text-sm">
                  The system compares your selected answer index (0-3) with the predefined correct answer index 
                  for each question. If they match, you get a point. Your final score is the percentage of 
                  questions you answered correctly. This ensures accurate, objective scoring based on 
                  predetermined correct answers.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SkillAssessmentDebug;