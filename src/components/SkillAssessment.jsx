import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Play, 
  Clock, 
  CheckCircle, 
  XCircle,
  Award,
  Target,
  Brain,
  Code,
  Users,
  Lightbulb,
  TrendingUp,
  BarChart3,
  Star,
  Zap,
  BookOpen,
  Shield,
  Pause,
  RotateCcw,
  AlertTriangle,
  Trophy,
  Medal,
  ChevronRight,
  Activity
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SkillAssessment = ({ user }) => {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState([]);
  const [currentAssessment, setCurrentAssessment] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showPreview, setShowPreview] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showStats, setShowStats] = useState(false);
  const [userStats, setUserStats] = useState(null);

  const skillCategories = [
    {
      id: 'technical',
      name: 'Technical Skills',
      icon: <Code className="w-6 h-6" />,
      description: 'Programming, algorithms, system design, databases',
      color: 'from-blue-500 to-cyan-500',
      assessments: [
        // JavaScript Assessments
        { 
          id: 'javascript-easy', 
          name: 'JavaScript - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Variables', 'Functions', 'Arrays', 'Objects', 'Basic DOM'],
          description: 'Fundamental JavaScript concepts for beginners'
        },
        { 
          id: 'javascript-medium', 
          name: 'JavaScript - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['ES6+', 'Async/Await', 'Closures', 'Prototypes', 'Event Handling'],
          description: 'Intermediate JavaScript concepts and modern features'
        },
        { 
          id: 'javascript-hard', 
          name: 'JavaScript - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced ES6+', 'Performance', 'Design Patterns', 'Memory Management'],
          description: 'Advanced JavaScript concepts and optimization techniques'
        },
        
        // Python Assessments
        { 
          id: 'python-easy', 
          name: 'Python - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Variables', 'Data Types', 'Control Flow', 'Functions', 'Lists'],
          description: 'Basic Python programming concepts for beginners'
        },
        { 
          id: 'python-medium', 
          name: 'Python - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['OOP', 'File Handling', 'Exception Handling', 'Libraries', 'Modules'],
          description: 'Intermediate Python programming and object-oriented concepts'
        },
        { 
          id: 'python-hard', 
          name: 'Python - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced OOP', 'Decorators', 'Generators', 'Metaclasses', 'Performance'],
          description: 'Advanced Python concepts and performance optimization'
        },

        // Data Structures & Algorithms
        { 
          id: 'algorithms-easy', 
          name: 'Algorithms - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Arrays', 'Strings', 'Basic Sorting', 'Linear Search', 'Time Complexity'],
          description: 'Fundamental data structures and basic algorithms'
        },
        { 
          id: 'algorithms-medium', 
          name: 'Algorithms - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Trees', 'Graphs', 'Hash Tables', 'Binary Search', 'Dynamic Programming'],
          description: 'Intermediate algorithms and complex data structures'
        },
        { 
          id: 'algorithms-hard', 
          name: 'Algorithms - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced Trees', 'Graph Algorithms', 'Advanced DP', 'System Design'],
          description: 'Advanced algorithmic concepts and system design principles'
        },

        // React Development
        { 
          id: 'react-easy', 
          name: 'React - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Components', 'JSX', 'Props', 'State', 'Event Handling'],
          description: 'Basic React concepts and component development'
        },
        { 
          id: 'react-medium', 
          name: 'React - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Hooks', 'Context API', 'Lifecycle', 'Forms', 'Routing'],
          description: 'Intermediate React patterns and state management'
        },
        { 
          id: 'react-hard', 
          name: 'React - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced Hooks', 'Performance', 'Testing', 'SSR', 'Architecture'],
          description: 'Advanced React patterns and performance optimization'
        }
      ]
    },
    {
      id: 'soft-skills',
      name: 'Soft Skills',
      icon: <Users className="w-6 h-6" />,
      description: 'Communication, leadership, teamwork, emotional intelligence',
      color: 'from-purple-500 to-pink-500',
      assessments: [
        // Communication Skills
        { 
          id: 'communication-easy', 
          name: 'Communication - Easy', 
          duration: 45, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Basic Communication', 'Listening', 'Email Etiquette', 'Phone Skills'],
          description: 'Fundamental communication skills for workplace'
        },
        { 
          id: 'communication-medium', 
          name: 'Communication - Medium', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Presentation Skills', 'Meeting Management', 'Conflict Resolution', 'Feedback'],
          description: 'Intermediate communication and presentation skills'
        },
        { 
          id: 'communication-hard', 
          name: 'Communication - Hard', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Executive Communication', 'Crisis Communication', 'Cross-Cultural', 'Negotiation'],
          description: 'Advanced communication strategies and leadership communication'
        },

        // Leadership Skills
        { 
          id: 'leadership-easy', 
          name: 'Leadership - Easy', 
          duration: 45, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Basic Leadership', 'Team Basics', 'Goal Setting', 'Motivation'],
          description: 'Fundamental leadership concepts and team basics'
        },
        { 
          id: 'leadership-medium', 
          name: 'Leadership - Medium', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Team Management', 'Decision Making', 'Delegation', 'Performance Management'],
          description: 'Intermediate leadership and team management skills'
        },
        { 
          id: 'leadership-hard', 
          name: 'Leadership - Hard', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Strategic Leadership', 'Change Management', 'Executive Skills', 'Organizational'],
          description: 'Advanced leadership strategies and organizational management'
        },

        // Emotional Intelligence
        { 
          id: 'emotional-easy', 
          name: 'Emotional Intelligence - Easy', 
          duration: 45, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Self-Awareness', 'Basic Emotions', 'Empathy', 'Social Awareness'],
          description: 'Basic emotional intelligence and self-awareness'
        },
        { 
          id: 'emotional-medium', 
          name: 'Emotional Intelligence - Medium', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Emotional Regulation', 'Social Skills', 'Relationship Management', 'Stress Management'],
          description: 'Intermediate emotional intelligence and relationship skills'
        },
        { 
          id: 'emotional-hard', 
          name: 'Emotional Intelligence - Hard', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced EQ', 'Organizational EQ', 'Leadership EQ', 'Cultural Intelligence'],
          description: 'Advanced emotional intelligence and cultural awareness'
        }
      ]
    },
    {
      id: 'cognitive',
      name: 'Cognitive Abilities',
      icon: <Brain className="w-6 h-6" />,
      description: 'Logic, reasoning, analytical thinking, problem-solving',
      color: 'from-green-500 to-teal-500',
      assessments: [
        // Logical Reasoning
        { 
          id: 'logical-easy', 
          name: 'Logical Reasoning - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Basic Logic', 'Simple Patterns', 'Syllogisms', 'Basic Deduction'],
          description: 'Fundamental logical reasoning and pattern recognition'
        },
        { 
          id: 'logical-medium', 
          name: 'Logical Reasoning - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Complex Patterns', 'Logical Sequences', 'Analogies', 'Critical Reasoning'],
          description: 'Intermediate logical reasoning and analytical thinking'
        },
        { 
          id: 'logical-hard', 
          name: 'Logical Reasoning - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced Logic', 'Formal Logic', 'Complex Reasoning', 'Abstract Thinking'],
          description: 'Advanced logical reasoning and abstract problem-solving'
        },

        // Numerical Ability
        { 
          id: 'numerical-easy', 
          name: 'Numerical Ability - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Basic Math', 'Percentages', 'Ratios', 'Simple Interest', 'Data Interpretation'],
          description: 'Basic numerical skills and mathematical reasoning'
        },
        { 
          id: 'numerical-medium', 
          name: 'Numerical Ability - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Statistics', 'Probability', 'Algebra', 'Geometry', 'Complex Data Analysis'],
          description: 'Intermediate mathematical and statistical analysis'
        },
        { 
          id: 'numerical-hard', 
          name: 'Numerical Ability - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced Statistics', 'Calculus', 'Complex Analysis', 'Mathematical Modeling'],
          description: 'Advanced mathematical concepts and complex problem-solving'
        },

        // Verbal Reasoning
        { 
          id: 'verbal-easy', 
          name: 'Verbal Reasoning - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Reading Comprehension', 'Vocabulary', 'Grammar', 'Basic Analysis'],
          description: 'Basic verbal skills and reading comprehension'
        },
        { 
          id: 'verbal-medium', 
          name: 'Verbal Reasoning - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Critical Reading', 'Inference', 'Argument Analysis', 'Advanced Vocabulary'],
          description: 'Intermediate verbal reasoning and critical analysis'
        },
        { 
          id: 'verbal-hard', 
          name: 'Verbal Reasoning - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Complex Analysis', 'Advanced Inference', 'Logical Arguments', 'Abstract Concepts'],
          description: 'Advanced verbal reasoning and complex text analysis'
        }
      ]
    },
    {
      id: 'industry',
      name: 'Industry Knowledge',
      icon: <Shield className="w-6 h-6" />,
      description: 'Domain-specific knowledge and industry standards',
      color: 'from-orange-500 to-red-500',
      assessments: [
        // Cybersecurity
        { 
          id: 'cybersecurity-easy', 
          name: 'Cybersecurity - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Security Basics', 'Passwords', 'Malware', 'Basic Threats', 'Awareness'],
          description: 'Basic cybersecurity concepts and threat awareness'
        },
        { 
          id: 'cybersecurity-medium', 
          name: 'Cybersecurity - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Network Security', 'Encryption', 'Firewalls', 'Risk Assessment', 'Compliance'],
          description: 'Intermediate cybersecurity practices and risk management'
        },
        { 
          id: 'cybersecurity-hard', 
          name: 'Cybersecurity - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Advanced Threats', 'Incident Response', 'Forensics', 'Architecture', 'Governance'],
          description: 'Advanced cybersecurity strategies and incident management'
        },

        // Cloud Computing
        { 
          id: 'cloud-easy', 
          name: 'Cloud Computing - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Cloud Basics', 'Service Models', 'Deployment Models', 'Basic AWS/Azure'],
          description: 'Fundamental cloud computing concepts and services'
        },
        { 
          id: 'cloud-medium', 
          name: 'Cloud Computing - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Cloud Architecture', 'DevOps', 'Containers', 'Monitoring', 'Security'],
          description: 'Intermediate cloud architecture and DevOps practices'
        },
        { 
          id: 'cloud-hard', 
          name: 'Cloud Computing - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Multi-Cloud', 'Advanced Architecture', 'Cost Optimization', 'Governance'],
          description: 'Advanced cloud strategies and enterprise architecture'
        },

        // Data Science
        { 
          id: 'datascience-easy', 
          name: 'Data Science - Easy', 
          duration: 60, 
          questions: 45, 
          difficulty: 'Easy',
          topics: ['Data Basics', 'Statistics', 'Excel', 'Basic Python', 'Data Visualization'],
          description: 'Basic data science concepts and statistical analysis'
        },
        { 
          id: 'datascience-medium', 
          name: 'Data Science - Medium', 
          duration: 75, 
          questions: 45, 
          difficulty: 'Medium',
          topics: ['Machine Learning', 'Python/R', 'Data Mining', 'Modeling', 'Evaluation'],
          description: 'Intermediate machine learning and data modeling'
        },
        { 
          id: 'datascience-hard', 
          name: 'Data Science - Hard', 
          duration: 90, 
          questions: 45, 
          difficulty: 'Hard',
          topics: ['Deep Learning', 'Advanced ML', 'Big Data', 'MLOps', 'AI Ethics'],
          description: 'Advanced machine learning and artificial intelligence'
        }
      ]
    },
    {
      id: 'industry',
      name: 'Industry Knowledge',
      icon: <Shield className="w-6 h-6" />,
      description: 'Domain-specific knowledge and industry standards',
      color: 'from-orange-500 to-red-500',
      assessments: [
        { 
          id: 'cybersecurity', 
          name: 'Cybersecurity Fundamentals', 
          duration: 40, 
          questions: 25, 
          difficulty: 'Intermediate',
          topics: ['Network Security', 'Encryption', 'Threats', 'Compliance'],
          description: 'Essential cybersecurity concepts and practices'
        },
        { 
          id: 'cloud-computing', 
          name: 'Cloud Computing', 
          duration: 35, 
          questions: 20, 
          difficulty: 'Intermediate',
          topics: ['AWS', 'Azure', 'DevOps', 'Containers'],
          description: 'Cloud platforms and modern deployment strategies'
        },
        { 
          id: 'data-science', 
          name: 'Data Science & Analytics', 
          duration: 45, 
          questions: 30, 
          difficulty: 'Advanced',
          topics: ['Machine Learning', 'Statistics', 'Python', 'Visualization'],
          description: 'Data analysis, machine learning, and statistical methods'
        }
      ]
    }
  ];

  useEffect(() => {
    fetchUserAssessments();
    fetchUserStats();
  }, []);

  useEffect(() => {
    let timer;
    if (currentAssessment && timeLeft > 0 && !isPaused) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmitAssessment();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [currentAssessment, timeLeft, isPaused]);

  // Auto-save answers
  useEffect(() => {
    if (currentAssessment && Object.keys(answers).length > 0) {
      const saveData = {
        assessmentId: currentAssessment.id,
        answers,
        currentQuestion,
        timeLeft
      };
      localStorage.setItem('skillAssessmentProgress', JSON.stringify(saveData));
    }
  }, [answers, currentQuestion, timeLeft, currentAssessment]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!currentAssessment) return;
      
      if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const question = currentAssessment.questions[currentQuestion];
        if (optionIndex < question.options.length) {
          handleAnswerSelect(question.id, optionIndex);
        }
      } else if (e.key === 'Enter' && answers[currentAssessment.questions[currentQuestion].id] !== undefined) {
        handleNextQuestion();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePause();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentAssessment, currentQuestion, answers]);

  const fetchUserAssessments = async () => {
    try {
      const response = await axios.get(`${API}/skill-assessment/history`);
      setAssessments(response.data);
    } catch (error) {
      console.error('Failed to fetch assessments:', error);
      toast.error('Failed to load assessment history');
    }
    setLoading(false);
  };

  const fetchUserStats = async () => {
    try {
      const response = await axios.get(`${API}/skill-assessment/stats`);
      setUserStats(response.data);
    } catch (error) {
      console.error('Failed to fetch user stats:', error);
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    toast.info(isPaused ? 'Assessment resumed' : 'Assessment paused');
  };

  const restartAssessment = () => {
    if (window.confirm('Are you sure you want to restart this assessment? All progress will be lost.')) {
      setCurrentQuestion(0);
      setAnswers({});
      setTimeLeft(currentAssessment.duration * 60);
      setIsPaused(false);
      localStorage.removeItem('skillAssessmentProgress');
      toast.success('Assessment restarted');
    }
  };

  const loadSavedProgress = () => {
    const saved = localStorage.getItem('skillAssessmentProgress');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.assessmentId === currentAssessment?.id) {
        setAnswers(data.answers);
        setCurrentQuestion(data.currentQuestion);
        setTimeLeft(data.timeLeft);
        toast.success('Previous progress restored');
        return true;
      }
    }
    return false;
  };

  const startAssessment = async (categoryId, assessmentId) => {
    try {
      const response = await axios.post(`${API}/skill-assessment/start`, {
        user_id: user.id,
        category: categoryId,
        assessment_id: assessmentId
      });
      
      setCurrentAssessment(response.data);
      setCurrentQuestion(0);
      setAnswers({});
      setTimeLeft(response.data.duration * 60);
      setResults(null);
      setIsPaused(false);
      setShowPreview(null);
      
      // Check for saved progress
      setTimeout(() => {
        const hasSaved = loadSavedProgress();
        if (!hasSaved) {
          toast.success('Assessment started! Use keyboard shortcuts: 1-4 for answers, Enter to continue, Space to pause');
        }
      }, 100);
    } catch (error) {
      console.error('Failed to start assessment:', error);
      toast.error('Failed to start assessment');
    }
  };

  const previewAssessment = (categoryId, assessmentId) => {
    const category = skillCategories.find(c => c.id === categoryId);
    const assessment = category?.assessments.find(a => a.id === assessmentId);
    setShowPreview(assessment);
  };

  const handleAnswerSelect = (questionId, answer) => {
    console.log('📝 Answer selected:', { questionId, answer, type: typeof answer });
    setAnswers(prev => {
      const newAnswers = {
        ...prev,
        [questionId]: answer
      };
      console.log('📋 Total answers now:', Object.keys(newAnswers).length);
      return newAnswers;
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < currentAssessment.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmitAssessment();
    }
  };

  const handleSubmitAssessment = async () => {
    // Debug logging for submission
    console.log('🔍 SUBMITTING ASSESSMENT:', {
      assessment_id: currentAssessment.id,
      total_questions: currentAssessment.questions.length,
      answers_count: Object.keys(answers).length,
      current_question: currentQuestion,
      answers: answers,
      time_taken: (currentAssessment.duration * 60) - timeLeft
    });
    
    try {
      const response = await axios.post(`${API}/skill-assessment/submit`, {
        assessment_id: currentAssessment.assessment_id, // Use the actual assessment type, not session ID
        answers: answers,
        time_taken: (currentAssessment.duration * 60) - timeLeft
      });
      
      setResults(response.data);
      setCurrentAssessment(null);
      setIsPaused(false);
      localStorage.removeItem('skillAssessmentProgress');
      fetchUserAssessments();
      fetchUserStats();
      
      // Celebration based on score
      if (response.data.score >= 90) {
        toast.success('🎉 Excellent performance! You\'re in the top 10%!');
      } else if (response.data.score >= 80) {
        toast.success('🎊 Great job! Above average performance!');
      } else if (response.data.score >= 60) {
        toast.success('✅ Assessment completed successfully!');
      } else {
        toast.info('📚 Assessment completed. Consider reviewing the topics for improvement.');
      }
    } catch (error) {
      console.error('Failed to submit assessment:', error);
      toast.error('Failed to submit assessment');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-400';
    if (score >= 80) return 'text-green-400';
    if (score >= 70) return 'text-blue-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 50) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreBadge = (score) => {
    if (score >= 95) return { text: 'Outstanding', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: <Trophy className="w-3 h-3" /> };
    if (score >= 90) return { text: 'Excellent', color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: <Medal className="w-3 h-3" /> };
    if (score >= 80) return { text: 'Very Good', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: <Star className="w-3 h-3" /> };
    if (score >= 70) return { text: 'Good', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', icon: <CheckCircle className="w-3 h-3" /> };
    if (score >= 60) return { text: 'Average', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: <Target className="w-3 h-3" /> };
    if (score >= 50) return { text: 'Below Average', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30', icon: <AlertTriangle className="w-3 h-3" /> };
    return { text: 'Needs Improvement', color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: <XCircle className="w-3 h-3" /> };
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Advanced': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getFilteredAssessments = () => {
    let filtered = assessments;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(a => a.category === selectedCategory);
    }
    
    switch (sortBy) {
      case 'score-high':
        return filtered.sort((a, b) => b.score - a.score);
      case 'score-low':
        return filtered.sort((a, b) => a.score - b.score);
      case 'recent':
      default:
        return filtered.sort((a, b) => new Date(b.completed_at) - new Date(a.completed_at));
    }
  };

  const getOverallStats = () => {
    if (assessments.length === 0) return null;
    
    const totalScore = assessments.reduce((sum, a) => sum + a.score, 0);
    const avgScore = Math.round(totalScore / assessments.length);
    const bestScore = Math.max(...assessments.map(a => a.score));
    const recentImprovement = assessments.length >= 2 ? 
      assessments[0].score - assessments[1].score : 0;
    
    return { avgScore, bestScore, recentImprovement, totalAssessments: assessments.length };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  // Assessment in progress
  if (currentAssessment) {
    const question = currentAssessment.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / currentAssessment.questions.length) * 100;
    const answeredQuestions = Object.keys(answers).length;

    return (
      <div className="min-h-screen p-6">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Assessment Header */}
          <Card className="glass-effect border-white/20 mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div>
                    <h2 className="text-white text-xl font-semibold">{currentAssessment.name}</h2>
                    <p className="text-white/70">Question {currentQuestion + 1} of {currentAssessment.questions.length}</p>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                    {answeredQuestions}/{currentAssessment.questions.length} Answered
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-2 ${timeLeft <= 300 ? 'text-red-400' : 'text-white'}`}>
                    <Clock className="w-5 h-5" />
                    <span className="text-lg font-mono">{formatTime(timeLeft)}</span>
                  </div>
                  <Button
                    onClick={togglePause}
                    variant="outline"
                    size="sm"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </Button>
                  <Button
                    onClick={restartAssessment}
                    variant="outline"
                    size="sm"
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Progress value={progress} className="h-3" />
                <div className="flex justify-between text-xs text-white/60">
                  <span>{Math.round(progress)}% Complete</span>
                  <span>{currentAssessment.questions.length - currentQuestion - 1} questions remaining</span>
                </div>
              </div>
              {isPaused && (
                <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Pause className="w-4 h-4" />
                    <span className="font-medium">Assessment Paused</span>
                  </div>
                  <p className="text-yellow-400/80 text-sm mt-1">Click the play button or press Space to resume</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Question Panel */}
            <div className="lg:col-span-3">
              <Card className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-6">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-400 font-semibold">{currentQuestion + 1}</span>
                    </div>
                    <h3 className="text-white text-lg leading-relaxed">{question.question}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {question.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(question.id, index)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all group ${
                          answers[question.id] === index
                            ? 'border-blue-500 bg-blue-500/20 text-white shadow-lg'
                            : 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                            answers[question.id] === index
                              ? 'border-blue-400 bg-blue-400 text-white'
                              : 'border-white/40 group-hover:border-white/60'
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </div>
                          <span className="flex-1">{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center mt-8">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                      disabled={currentQuestion === 0}
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    
                    <div className="text-center">
                      <p className="text-white/60 text-sm">Use keyboard shortcuts:</p>
                      <p className="text-white/40 text-xs">1-4 for options • Enter to continue • Space to pause</p>
                    </div>
                    
                    <Button
                      onClick={handleNextQuestion}
                      disabled={answers[question.id] === undefined}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      {currentQuestion === currentAssessment.questions.length - 1 ? 'Submit Assessment' : 'Next Question'}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress Sidebar */}
            <div className="space-y-4">
              <Card className="glass-effect border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-sm">Progress Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Completed</span>
                      <span className="text-white font-medium">{answeredQuestions}/{currentAssessment.questions.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Time Used</span>
                      <span className="text-white font-medium">{formatTime((currentAssessment.duration * 60) - timeLeft)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Avg. per Question</span>
                      <span className="text-white font-medium">
                        {currentQuestion > 0 ? formatTime(Math.floor(((currentAssessment.duration * 60) - timeLeft) / (currentQuestion + 1))) : '0:00'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-sm">Question Navigator</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-2">
                    {currentAssessment.questions.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestion(index)}
                        className={`w-8 h-8 rounded text-xs font-medium transition-all ${
                          index === currentQuestion
                            ? 'bg-blue-500 text-white'
                            : answers[currentAssessment.questions[index].id] !== undefined
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-white/10 text-white/60 hover:bg-white/20'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Enhanced Results screen
  if (results) {
    const badge = getScoreBadge(results.score);
    const accuracy = Math.round((results.correct_answers / results.total_questions) * 100);
    const timeEfficiency = Math.round(((results.time_taken / 60) / (currentAssessment?.duration || 30)) * 100);
    
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              {badge.icon}
              <Award className="w-20 h-20 text-yellow-400 mx-4" />
              {badge.icon}
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Assessment Complete!</h1>
            <p className="text-white/70 text-lg">{results.assessment_name}</p>
          </div>

          {/* Score Overview */}
          <Card className="glass-effect border-white/20 mb-8">
            <CardContent className="pt-8 pb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Score */}
                <div className="text-center">
                  <div className="relative inline-block">
                    <div className={`text-6xl font-bold ${getScoreColor(results.score)} mb-2`}>
                      {results.score}%
                    </div>
                    <div className="absolute -top-2 -right-2">
                      {badge.icon}
                    </div>
                  </div>
                  <Badge className={`${badge.color} border text-lg px-4 py-2`}>
                    {badge.text}
                  </Badge>
                  <p className="text-white/60 text-sm mt-2">Overall Score</p>
                </div>

                {/* Performance Metrics */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Accuracy</span>
                    <div className="flex items-center gap-2">
                      <Progress value={accuracy} className="w-20 h-2" />
                      <span className="text-white font-medium">{accuracy}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Speed</span>
                    <div className="flex items-center gap-2">
                      <Progress value={Math.min(100, 150 - timeEfficiency)} className="w-20 h-2" />
                      <span className="text-white font-medium">{timeEfficiency}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Percentile Rank</span>
                    <div className="flex items-center gap-2">
                      <Progress value={results.percentile} className="w-20 h-2" />
                      <span className="text-white font-medium">{results.percentile}th</span>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-3">
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span className="text-white/70 text-sm">Time Taken</span>
                    </div>
                    <p className="text-white text-lg font-semibold">{formatTime(results.time_taken)}</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-sm">Correct Answers</span>
                    </div>
                    <p className="text-white text-lg font-semibold">{results.correct_answers}/{results.total_questions}</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="w-4 h-4 text-purple-400" />
                      <span className="text-white/70 text-sm">Performance</span>
                    </div>
                    <p className="text-white text-lg font-semibold">
                      {results.score >= 90 ? 'Exceptional' : 
                       results.score >= 80 ? 'Excellent' : 
                       results.score >= 70 ? 'Good' : 
                       results.score >= 60 ? 'Average' : 'Needs Work'}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Performance Breakdown */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Performance Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70">Question Accuracy</span>
                      <span className="text-white">{results.correct_answers}/{results.total_questions}</span>
                    </div>
                    <Progress value={accuracy} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70">Time Management</span>
                      <span className="text-white">{formatTime(results.time_taken)} used</span>
                    </div>
                    <Progress value={Math.min(100, timeEfficiency)} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70">Ranking</span>
                      <span className="text-white">Top {100 - results.percentile}%</span>
                    </div>
                    <Progress value={results.percentile} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {results.score >= 90 ? (
                    <>
                      <div className="flex items-start gap-3 p-3 bg-green-500/10 rounded-lg">
                        <Trophy className="w-5 h-5 text-green-400 mt-0.5" />
                        <div>
                          <p className="text-green-400 font-medium">Outstanding Performance!</p>
                          <p className="text-green-400/80 text-sm">You're in the top 10%. Consider mentoring others or taking advanced assessments.</p>
                        </div>
                      </div>
                    </>
                  ) : results.score >= 70 ? (
                    <>
                      <div className="flex items-start gap-3 p-3 bg-blue-500/10 rounded-lg">
                        <Star className="w-5 h-5 text-blue-400 mt-0.5" />
                        <div>
                          <p className="text-blue-400 font-medium">Great Job!</p>
                          <p className="text-blue-400/80 text-sm">Strong performance. Focus on advanced topics to reach expert level.</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-3 p-3 bg-yellow-500/10 rounded-lg">
                        <BookOpen className="w-5 h-5 text-yellow-400 mt-0.5" />
                        <div>
                          <p className="text-yellow-400 font-medium">Room for Improvement</p>
                          <p className="text-yellow-400/80 text-sm">Consider reviewing the fundamentals and practicing more.</p>
                        </div>
                      </div>
                    </>
                  )}
                  
                  <div className="flex items-start gap-3 p-3 bg-purple-500/10 rounded-lg">
                    <Activity className="w-5 h-5 text-purple-400 mt-0.5" />
                    <div>
                      <p className="text-purple-400 font-medium">Next Steps</p>
                      <p className="text-purple-400/80 text-sm">
                        {results.score >= 80 
                          ? "Try advanced assessments in related areas to broaden your expertise."
                          : "Retake this assessment after studying to track your improvement."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              onClick={() => setResults(null)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Target className="w-4 h-4 mr-2" />
              Take Another Assessment
            </Button>
            <Button
              onClick={() => navigate('/analytics')}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Detailed Analytics
            </Button>
            <Button
              onClick={() => {
                // Find and restart the same assessment
                const category = skillCategories.find(c => 
                  c.assessments.some(a => a.name === results.assessment_name)
                );
                const assessment = category?.assessments.find(a => a.name === results.assessment_name);
                if (assessment) {
                  startAssessment(category.id, assessment.id);
                }
              }}
              variant="outline"
              className="border-green-500/30 text-green-400 hover:bg-green-500/10"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Retake Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" data-testid="skill-assessment-page">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-4xl font-bold text-white">Professional Skill Assessment</h1>
              <p className="text-white/70">Comprehensive evaluation platform with advanced analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setShowStats(!showStats)}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              {showStats ? 'Hide Stats' : 'View Stats'}
            </Button>
          </div>
        </div>

        {/* Overall Statistics Dashboard */}
        {showStats && assessments.length > 0 && (
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Performance Overview
              </CardTitle>
              <CardDescription className="text-white/70">
                Your skill assessment journey and progress analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              {(() => {
                const stats = getOverallStats();
                return stats ? (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${getScoreColor(stats.avgScore)} mb-2`}>
                        {stats.avgScore}%
                      </div>
                      <p className="text-white/70 text-sm">Average Score</p>
                      <Badge className={`${getScoreBadge(stats.avgScore).color} border mt-2`}>
                        {getScoreBadge(stats.avgScore).text}
                      </Badge>
                    </div>
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${getScoreColor(stats.bestScore)} mb-2`}>
                        {stats.bestScore}%
                      </div>
                      <p className="text-white/70 text-sm">Best Score</p>
                      <div className="flex items-center justify-center mt-2">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${stats.recentImprovement >= 0 ? 'text-green-400' : 'text-red-400'} mb-2`}>
                        {stats.recentImprovement >= 0 ? '+' : ''}{stats.recentImprovement}%
                      </div>
                      <p className="text-white/70 text-sm">Recent Change</p>
                      <div className="flex items-center justify-center mt-2">
                        {stats.recentImprovement >= 0 ? 
                          <TrendingUp className="w-4 h-4 text-green-400" /> : 
                          <Activity className="w-4 h-4 text-red-400" />
                        }
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-400 mb-2">
                        {stats.totalAssessments}
                      </div>
                      <p className="text-white/70 text-sm">Assessments Taken</p>
                      <div className="flex items-center justify-center mt-2">
                        <Medal className="w-4 h-4 text-blue-400" />
                      </div>
                    </div>
                  </div>
                ) : null;
              })()}
            </CardContent>
          </Card>
        )}

        {/* Filters and Controls */}
        <Card className="glass-effect border-white/20 mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-white/70 text-sm">Filter by category:</span>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {skillCategories.map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/70 text-sm">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-32 bg-white/10 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Recent</SelectItem>
                    <SelectItem value="score-high">Score (High)</SelectItem>
                    <SelectItem value="score-low">Score (Low)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="ml-auto">
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                  {skillCategories.reduce((total, cat) => total + cat.assessments.length, 0)} Total Assessments Available
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Skill Categories */}
        <div className="space-y-8">
          {skillCategories
            .filter(category => selectedCategory === 'all' || category.id === selectedCategory)
            .map((category) => (
            <Card key={category.id} className="glass-effect border-white/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} bg-opacity-20`}>
                      {category.icon}
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl">{category.name}</CardTitle>
                      <CardDescription className="text-white/70">{category.description}</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-white/10 text-white/80 border-white/20">
                    {category.assessments.length} Assessments
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.assessments.map((assessment) => {
                    const userAssessment = assessments.find(a => a.assessment_id === assessment.id);
                    const hasCompleted = !!userAssessment;
                    const badge = hasCompleted ? getScoreBadge(userAssessment.score) : null;
                    
                    return (
                      <Card key={assessment.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all group">
                        <CardContent className="pt-6">
                          {/* Assessment Header */}
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <Target className="w-5 h-5 text-white/70" />
                              <Badge className={getDifficultyColor(assessment.difficulty)}>
                                {assessment.difficulty}
                              </Badge>
                            </div>
                            {hasCompleted && (
                              <div className="flex items-center gap-1">
                                {badge.icon}
                                <Badge className={`${badge.color} border text-xs`}>
                                  {userAssessment.score}%
                                </Badge>
                              </div>
                            )}
                          </div>

                          {/* Assessment Info */}
                          <h4 className="text-white font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                            {assessment.name}
                          </h4>
                          <p className="text-white/60 text-sm mb-4 line-clamp-2">
                            {assessment.description}
                          </p>

                          {/* Assessment Details */}
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-white/60 text-sm">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                Duration
                              </div>
                              <span className="text-white">{assessment.duration} min</span>
                            </div>
                            <div className="flex items-center justify-between text-white/60 text-sm">
                              <div className="flex items-center gap-2">
                                <Lightbulb className="w-4 h-4" />
                                Questions
                              </div>
                              <span className="text-white">{assessment.questions}</span>
                            </div>
                          </div>

                          {/* Topics */}
                          <div className="mb-4">
                            <p className="text-white/70 text-xs mb-2">Topics:</p>
                            <div className="flex flex-wrap gap-1">
                              {assessment.topics.slice(0, 3).map((topic, index) => (
                                <Badge key={index} className="bg-white/10 text-white/70 border-white/20 text-xs">
                                  {topic}
                                </Badge>
                              ))}
                              {assessment.topics.length > 3 && (
                                <Badge className="bg-white/10 text-white/70 border-white/20 text-xs">
                                  +{assessment.topics.length - 3}
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <Button
                              onClick={() => previewAssessment(category.id, assessment.id)}
                              variant="outline"
                              size="sm"
                              className="flex-1 border-white/30 text-white hover:bg-white/10"
                            >
                              <Zap className="w-4 h-4 mr-2" />
                              Preview
                            </Button>
                            <Button
                              onClick={() => startAssessment(category.id, assessment.id)}
                              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                              size="sm"
                            >
                              <Play className="w-4 h-4 mr-2" />
                              {hasCompleted ? 'Retake' : 'Start'}
                            </Button>
                          </div>

                          {/* Last Attempt Info */}
                          {hasCompleted && (
                            <div className="mt-3 pt-3 border-t border-white/10">
                              <p className="text-white/50 text-xs">
                                Last attempt: {new Date(userAssessment.completed_at).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Recent Results */}
        {assessments.length > 0 && (
          <Card className="glass-effect border-white/20 mt-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">Assessment History</CardTitle>
                  <CardDescription className="text-white/70">
                    Track your progress and improvement over time
                  </CardDescription>
                </div>
                <Button
                  onClick={() => navigate('/analytics')}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Detailed Analytics
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getFilteredAssessments().slice(0, 8).map((assessment) => {
                  const badge = getScoreBadge(assessment.score);
                  const category = skillCategories.find(c => c.id === assessment.category);
                  
                  return (
                    <div key={assessment.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${category?.color || 'from-gray-500 to-gray-600'} bg-opacity-20`}>
                          {category?.icon || <Target className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-white font-medium">{assessment.assessment_name}</p>
                          <div className="flex items-center gap-3 text-white/60 text-sm">
                            <span>{new Date(assessment.completed_at).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>{assessment.time_taken ? formatTime(assessment.time_taken) : 'N/A'}</span>
                            <span>•</span>
                            <span>{assessment.correct_answers}/{assessment.total_questions} correct</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            {badge.icon}
                            <Badge className={`${badge.color} border`}>
                              {badge.text}
                            </Badge>
                          </div>
                          <p className="text-white/60 text-xs mt-1">{assessment.percentile}th percentile</p>
                        </div>
                        <span className={`text-2xl font-bold ${getScoreColor(assessment.score)}`}>
                          {assessment.score}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              {assessments.length > 8 && (
                <div className="text-center mt-4">
                  <Button
                    onClick={() => navigate('/analytics')}
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    View All {assessments.length} Assessments
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {assessments.length === 0 && (
          <Card className="glass-effect border-white/20 mt-8">
            <CardContent className="pt-8 pb-8 text-center">
              <Brain className="w-16 h-16 text-white/50 mx-auto mb-4" />
              <h3 className="text-white text-xl font-semibold mb-2">Start Your Skill Assessment Journey</h3>
              <p className="text-white/70 mb-6">
                Take your first assessment to discover your strengths and areas for improvement
              </p>
              <Button
                onClick={() => {
                  const firstAssessment = skillCategories[0].assessments[0];
                  startAssessment(skillCategories[0].id, firstAssessment.id);
                }}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                <Play className="w-4 h-4 mr-2" />
                Take Your First Assessment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SkillAssessment;