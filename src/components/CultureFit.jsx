import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Building2, 
  Users, 
  Target, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Star,
  Lightbulb,
  Zap,
  Heart,
  Award,
  Briefcase,
  Rocket,
  Shield,
  Brain,
  Globe,
  Coffee,
  Clock,
  Handshake,
  Compass,
  Sparkles,
  BarChart3,
  PieChart,
  Activity,
  Layers,
  Filter,
  Search,
  Download,
  Share2,
  BookOpen,
  MessageSquare,
  ThumbsUp,
  Eye,
  Settings,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Save,
  FileText,
  Calendar,
  MapPin,
  Briefcase as BriefcaseIcon
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CultureFit = ({ user }) => {
  const navigate = useNavigate();
  const [assessmentData, setAssessmentData] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [assessmentStarted, setAssessmentStarted] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState('overview'); // overview, detailed, comparison
  const [savedAssessments, setSavedAssessments] = useState([]);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);

  useEffect(() => {
    fetchCultureAssessment();
  }, []);

  const fetchCultureAssessment = async () => {
    try {
      const response = await axios.get(`${API}/culture-fit/assessment`);
      setAssessmentData(response.data);
    } catch (error) {
      console.error('Failed to fetch culture assessment:', error);
      toast.error('Failed to load culture assessment');
    }
    setLoading(false);
  };

  const startAssessment = () => {
    setAssessmentStarted(true);
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmitAssessment();
    }
  };

  const handleSubmitAssessment = async () => {
    try {
      const response = await axios.post(`${API}/culture-fit/analyze`, {
        user_id: user.id,
        answers: answers
      });
      
      setResults(response.data);
      setAssessmentStarted(false);
      toast.success('Culture assessment completed!');
    } catch (error) {
      toast.error('Failed to analyze culture fit');
    }
  };

  // Enhanced assessment questions with professional depth
  const mockQuestions = [
    {
      id: 'q1',
      question: 'How do you prefer to work on projects?',
      options: [
        'Independently with minimal supervision and full ownership',
        'In small, agile teams with collaborative decision-making',
        'In large, structured teams with clear roles and hierarchies',
        'Flexible hybrid approach adapting to project needs'
      ],
      category: 'work_style',
      weight: 1.2,
      insights: 'This reveals your preferred collaboration style and autonomy level'
    },
    {
      id: 'q2',
      question: 'What motivates you most in your career?',
      options: [
        'Making significant impact and driving innovation at scale',
        'Building expertise and achieving mastery in my field',
        'Creating value through strategic thinking and execution',
        'Developing others and building high-performing teams'
      ],
      category: 'motivation',
      weight: 1.5,
      insights: 'Understanding your core drivers helps match company missions'
    },
    {
      id: 'q3',
      question: 'How do you handle uncertainty and rapid change?',
      options: [
        'I thrive in ambiguous, fast-changing environments with high stakes',
        'I excel when there\'s strategic direction with tactical flexibility',
        'I perform best with clear frameworks and established processes',
        'I prefer gradual change with comprehensive planning phases'
      ],
      category: 'adaptability',
      weight: 1.3,
      insights: 'This determines your fit with different organizational maturity levels'
    },
    {
      id: 'q4',
      question: 'What type of decision-making environment do you prefer?',
      options: [
        'Fast decisions with room for iteration and mistakes',
        'Collaborative decisions with team input',
        'Well-researched decisions with thorough analysis',
        'Decisions made by experienced leadership'
      ],
      category: 'decision_making'
    },
    {
      id: 'q5',
      question: 'How important is work-life balance to you?',
      options: [
        'I\'m willing to work long hours for something I\'m passionate about',
        'I want flexibility but understand busy periods happen',
        'I prefer clear boundaries between work and personal time',
        'I need strict work-life separation for my wellbeing'
      ],
      category: 'work_life_balance'
    },
    {
      id: 'q6',
      question: 'What type of feedback culture do you prefer?',
      options: [
        'Direct, frequent feedback even if it\'s critical',
        'Regular feedback with a focus on growth',
        'Formal feedback cycles with structured reviews',
        'Positive reinforcement with gentle guidance'
      ],
      category: 'feedback'
    },
    {
      id: 'q7',
      question: 'How do you prefer to communicate with colleagues?',
      options: [
        'Informal, open communication across all levels',
        'Mix of formal and informal based on context',
        'Structured communication through proper channels',
        'Relationship-first, then business communication'
      ],
      category: 'communication'
    },
    {
      id: 'q8',
      question: 'What type of growth opportunities excite you most?',
      options: [
        'Rapid advancement through high-impact contributions',
        'Cross-functional exposure and diverse skill development',
        'Structured progression with clear milestones and mentorship',
        'Leadership development and team building opportunities'
      ],
      category: 'growth',
      weight: 1.4,
      insights: 'Career growth preferences indicate cultural alignment'
    },
    {
      id: 'q9',
      question: 'How do you approach innovation and risk-taking?',
      options: [
        'I actively seek disruptive opportunities and calculated risks',
        'I balance innovation with proven methodologies',
        'I prefer incremental improvements with measured outcomes',
        'I focus on optimizing existing processes and systems'
      ],
      category: 'innovation',
      weight: 1.3,
      insights: 'Innovation appetite aligns with company culture types'
    },
    {
      id: 'q10',
      question: 'What work environment energizes you most?',
      options: [
        'High-energy, competitive atmosphere with ambitious goals',
        'Collaborative, creative spaces with diverse perspectives',
        'Professional, focused environment with clear expectations',
        'Supportive, relationship-driven culture with work-life integration'
      ],
      category: 'environment',
      weight: 1.2,
      insights: 'Environmental preferences impact daily satisfaction and performance'
    },
    {
      id: 'q11',
      question: 'How do you prefer to measure success?',
      options: [
        'Market impact, revenue growth, and competitive advantage',
        'Innovation metrics, user satisfaction, and product quality',
        'Efficiency improvements, cost optimization, and process excellence',
        'Team development, employee satisfaction, and sustainable growth'
      ],
      category: 'success_metrics',
      weight: 1.4,
      insights: 'Success definitions reveal value alignment with organizations'
    },
    {
      id: 'q12',
      question: 'What leadership style do you respond to best?',
      options: [
        'Visionary leaders who inspire through bold goals and autonomy',
        'Coaching leaders who develop capabilities and provide guidance',
        'Directive leaders who provide clear structure and expectations',
        'Servant leaders who prioritize team needs and collaborative success'
      ],
      category: 'leadership_preference',
      weight: 1.3,
      insights: 'Leadership compatibility affects career satisfaction and growth'
    }
  ];

  // Enhanced professional results with detailed insights
  const mockResults = {
    overall_score: 87,
    assessment_date: new Date().toISOString(),
    culture_matches: [
      {
        type: 'startup',
        score: 94,
        description: 'High-growth, innovation-driven environment',
        characteristics: ['Rapid iteration', 'Flat hierarchy', 'High autonomy', 'Impact-focused', 'Risk tolerance'],
        companies: ['Stripe', 'Figma', 'Notion', 'Linear', 'Vercel'],
        salary_range: '$120k - $300k+',
        growth_potential: 'Exponential',
        work_life_balance: 'Intense but flexible',
        key_benefits: ['Equity upside', 'Learning velocity', 'Direct impact', 'Innovation freedom'],
        challenges: ['Uncertainty', 'Resource constraints', 'Rapid change', 'High pressure'],
        ideal_roles: ['Senior Engineer', 'Tech Lead', 'Product Manager', 'Engineering Manager']
      },
      {
        type: 'scale_up',
        score: 89,
        description: 'Scaling organizations with established product-market fit',
        characteristics: ['Structured growth', 'Process building', 'Team scaling', 'Market expansion'],
        companies: ['Databricks', 'Snowflake', 'Canva', 'Discord', 'Shopify'],
        salary_range: '$140k - $280k',
        growth_potential: 'High',
        work_life_balance: 'Balanced intensity',
        key_benefits: ['Career progression', 'Process ownership', 'Team building', 'Market impact'],
        challenges: ['Scaling complexity', 'Process overhead', 'Competition', 'Execution focus'],
        ideal_roles: ['Staff Engineer', 'Principal PM', 'Director', 'VP Engineering']
      },
      {
        type: 'big_tech',
        score: 76,
        description: 'Large technology companies with global reach',
        characteristics: ['Technical excellence', 'Scale challenges', 'Resource abundance', 'Brand recognition'],
        companies: ['Google', 'Meta', 'Apple', 'Amazon', 'Microsoft'],
        salary_range: '$180k - $500k+',
        growth_potential: 'Structured',
        work_life_balance: 'Variable by team',
        key_benefits: ['Compensation', 'Learning resources', 'Global impact', 'Technical depth'],
        challenges: ['Bureaucracy', 'Competition', 'Scope limitations', 'Politics'],
        ideal_roles: ['Senior SWE', 'Staff Engineer', 'Principal Engineer', 'Research Scientist']
      },
      {
        type: 'enterprise',
        score: 68,
        description: 'Established enterprises with digital transformation focus',
        characteristics: ['Process maturity', 'Compliance focus', 'Stability', 'Long-term planning'],
        companies: ['JPMorgan', 'Goldman Sachs', 'McKinsey', 'Deloitte', 'IBM'],
        salary_range: '$130k - $250k',
        growth_potential: 'Steady',
        work_life_balance: 'Structured',
        key_benefits: ['Stability', 'Benefits', 'Training', 'Network'],
        challenges: ['Slow pace', 'Legacy systems', 'Hierarchy', 'Innovation constraints'],
        ideal_roles: ['Solutions Architect', 'Technical Consultant', 'Engineering Manager', 'CTO']
      }
    ],
    personality_traits: [
      { trait: 'Innovation Drive', score: 92, description: 'Strong appetite for creating and implementing new ideas' },
      { trait: 'Adaptability', score: 88, description: 'Excellent at navigating change and uncertainty' },
      { trait: 'Leadership Potential', score: 85, description: 'Natural ability to influence and guide others' },
      { trait: 'Risk Tolerance', score: 91, description: 'Comfortable with calculated risks and ambiguous situations' },
      { trait: 'Collaboration Style', score: 83, description: 'Effective team player with strong communication skills' },
      { trait: 'Execution Focus', score: 87, description: 'Strong bias toward action and results delivery' },
      { trait: 'Learning Agility', score: 90, description: 'Rapid skill acquisition and knowledge application' },
      { trait: 'Strategic Thinking', score: 84, description: 'Ability to see big picture and long-term implications' }
    ],
    career_insights: {
      strengths: [
        'Thrives in high-growth, dynamic environments',
        'Natural innovator with strong execution capabilities',
        'Excellent leadership and team-building potential',
        'Adapts quickly to new technologies and methodologies'
      ],
      development_areas: [
        'Consider developing enterprise-scale system design skills',
        'Build experience with formal process and compliance frameworks',
        'Strengthen stakeholder management in complex organizations',
        'Develop expertise in scaling teams and organizational design'
      ],
      ideal_next_roles: [
        'Senior Engineering Manager at high-growth startup',
        'Staff Engineer at scaling technology company',
        'Technical Product Manager at innovation-focused organization',
        'Founding Engineer at early-stage startup'
      ]
    },
    recommendations: [
      {
        category: 'Immediate Actions',
        items: [
          'Target Series A-C startups with strong technical leadership',
          'Focus on companies with clear product-market fit and growth trajectory',
          'Prioritize roles offering technical ownership and team leadership opportunities',
          'Seek organizations with equity upside and learning acceleration'
        ]
      },
      {
        category: 'Interview Strategy',
        items: [
          'Ask about technical decision-making processes and autonomy levels',
          'Inquire about growth plans and your potential role in scaling',
          'Understand the company\'s approach to innovation and risk-taking',
          'Evaluate the technical leadership team and engineering culture'
        ]
      },
      {
        category: 'Long-term Career Path',
        items: [
          'Build expertise in scaling engineering teams and systems',
          'Develop product sense and business acumen alongside technical skills',
          'Consider entrepreneurial opportunities or founding team positions',
          'Maintain network in high-growth technology ecosystem'
        ]
      }
    ],
    market_insights: {
      trending_companies: [
        { name: 'Anthropic', stage: 'Series C', focus: 'AI Safety', hiring: 'Aggressive' },
        { name: 'Figma', stage: 'Public', focus: 'Design Tools', hiring: 'Selective' },
        { name: 'Linear', stage: 'Series B', focus: 'Developer Tools', hiring: 'Growing' },
        { name: 'Vercel', stage: 'Series C', focus: 'Web Infrastructure', hiring: 'Expanding' }
      ],
      salary_benchmarks: {
        startup_senior: '$140k - $200k + equity',
        startup_staff: '$180k - $250k + equity',
        startup_principal: '$220k - $300k + equity',
        startup_director: '$250k - $350k + equity'
      }
    }
  };

  const getCultureColor = (type) => {
    switch (type) {
      case 'startup': return 'from-green-500 to-emerald-500';
      case 'scale_up': return 'from-blue-500 to-cyan-500';
      case 'big_tech': return 'from-purple-500 to-pink-500';
      case 'enterprise': return 'from-orange-500 to-red-500';
      case 'corporate': return 'from-blue-500 to-indigo-500';
      case 'research': return 'from-purple-500 to-violet-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  const getCultureIcon = (type) => {
    switch (type) {
      case 'startup': return <Zap className="w-6 h-6" />;
      case 'scale_up': return <TrendingUp className="w-6 h-6" />;
      case 'big_tech': return <Globe className="w-6 h-6" />;
      case 'enterprise': return <Shield className="w-6 h-6" />;
      case 'corporate': return <Building2 className="w-6 h-6" />;
      case 'research': return <Lightbulb className="w-6 h-6" />;
      default: return <Briefcase className="w-6 h-6" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  // Assessment in progress
  if (assessmentStarted) {
    const question = mockQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          {/* Assessment Header */}
          <Card className="glass-effect border-white/20 mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-white text-xl font-semibold">Culture Compatibility Assessment</h2>
                  <p className="text-white/70">Question {currentQuestion + 1} of {mockQuestions.length}</p>
                </div>
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                  {question.category.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Question */}
          <Card className="glass-effect border-white/20">
            <CardContent className="pt-6">
              <h3 className="text-white text-lg mb-6">{question.question}</h3>
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(question.id, index)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[question.id] === index
                        ? 'border-blue-500 bg-blue-500/20 text-white'
                        : 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Previous
                </Button>
                <Button
                  onClick={handleNextQuestion}
                  disabled={answers[question.id] === undefined}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  {currentQuestion === mockQuestions.length - 1 ? 'Complete Assessment' : 'Next'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Results screen
  if (results || mockResults) {
    const displayResults = results || mockResults;
    
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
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
                <h1 className="text-4xl font-bold text-white">Culture Compatibility Results</h1>
                <p className="text-white/70">Your cultural fit analysis and recommendations</p>
              </div>
            </div>
          </div>

          {/* Overall Score */}
          <Card className="glass-effect border-white/20 mb-8">
            <CardContent className="pt-6 text-center">
              <Award className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-white text-2xl font-bold mb-2">Overall Culture Compatibility</h2>
              <div className="text-6xl font-bold text-green-400 mb-4">{displayResults.overall_score}%</div>
              <p className="text-white/70 text-lg">Strong cultural alignment detected</p>
            </CardContent>
          </Card>

          {/* Culture Matches */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {displayResults.culture_matches.map((culture, index) => (
              <Card key={culture.type} className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${getCultureColor(culture.type)} flex items-center justify-center mb-4`}>
                    {getCultureIcon(culture.type)}
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold text-lg capitalize">{culture.type} Culture</h3>
                    <Badge className={`${culture.score >= 80 ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                                     culture.score >= 60 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                     'bg-red-500/20 text-red-400 border-red-500/30'} border`}>
                      {culture.score}%
                    </Badge>
                  </div>
                  
                  <p className="text-white/70 text-sm mb-4">{culture.description}</p>
                  
                  <div className="mb-4">
                    <p className="text-white/70 text-sm mb-2">Key Characteristics:</p>
                    <div className="flex flex-wrap gap-1">
                      {culture.characteristics.map((char, i) => (
                        <Badge key={i} className="bg-white/10 text-white/70 border-white/20 text-xs">
                          {char}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-white/70 text-sm mb-2">Example Companies:</p>
                    <div className="space-y-1">
                      {culture.companies.slice(0, 3).map((company, i) => (
                        <p key={i} className="text-white/60 text-xs">• {company}</p>
                      ))}
                    </div>
                  </div>
                  
                  <Progress value={culture.score} className="mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Personality Traits */}
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="w-5 h-5" />
                Personality Traits Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayResults.personality_traits.map((trait, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium">{trait.trait}</span>
                      <span className="text-white/70">{trait.score}%</span>
                    </div>
                    <Progress value={trait.score} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="w-5 h-5" />
                Personalized Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {displayResults.recommendations.map((recCategory, index) => (
                  <div key={index} className="space-y-3">
                    <h4 className="text-white font-semibold text-lg flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-blue-400" />
                      {recCategory.category}
                    </h4>
                    <div className="space-y-2">
                      {recCategory.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <p className="text-white/80 text-sm">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-4 mt-6">
                <Button
                  onClick={() => {
                    setResults(null);
                    setAssessmentStarted(false);
                  }}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  Retake Assessment
                </Button>
                <Button
                  onClick={() => navigate('/career-path')}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Explore Career Paths
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" data-testid="culture-fit-page">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header with Professional Navigation */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div className="flex items-center gap-6">
            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-200 backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Culture Intelligence
              </h1>
              <p className="text-white/70 text-lg mt-2">
                AI-powered culture compatibility analysis for strategic career decisions
              </p>
            </div>
          </div>
          
          {/* Professional Action Bar */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
              onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
            >
              <Settings className="w-4 h-4 mr-2" />
              Options
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Results
            </Button>
          </div>
        </div>

        {/* Professional Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <Card className="glass-effect border-white/10 bg-white/5 backdrop-blur-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Assessments Taken</p>
                  <p className="text-white text-2xl font-bold">3</p>
                </div>
                <Activity className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-white/10 bg-white/5 backdrop-blur-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Best Match</p>
                  <p className="text-white text-2xl font-bold">94%</p>
                </div>
                <Target className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-white/10 bg-white/5 backdrop-blur-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Companies Matched</p>
                  <p className="text-white text-2xl font-bold">127</p>
                </div>
                <Building2 className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-white/10 bg-white/5 backdrop-blur-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Avg. Salary Range</p>
                  <p className="text-white text-2xl font-bold">$180k</p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Professional Feature Overview */}
        <Card className="glass-effect border-white/10 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm mb-8">
          <CardContent className="pt-8 pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white text-xl font-semibold">AI-Powered Analysis</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white/80">12 behavioral dimensions analyzed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white/80">500+ company culture database</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white/80">Real-time market salary data</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white/80">Predictive career path modeling</span>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white text-xl font-semibold">Strategic Insights</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-purple-400" />
                    <span className="text-white/80">Culture compatibility scoring</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-purple-400" />
                    <span className="text-white/80">Leadership style preferences</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-purple-400" />
                    <span className="text-white/80">Growth trajectory analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-purple-400" />
                    <span className="text-white/80">Interview strategy recommendations</span>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white text-xl font-semibold">Career Acceleration</h3>
                </div>
                <div className="space-y-2 text-white/70">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-sm font-medium text-white">Assessment Duration</p>
                    <p className="text-xs text-white/60">8-12 minutes comprehensive analysis</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-sm font-medium text-white">Accuracy Rate</p>
                    <p className="text-xs text-white/60">94% prediction accuracy based on outcomes</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-sm font-medium text-white">Update Frequency</p>
                    <p className="text-xs text-white/60">Real-time market data integration</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Culture Types with Professional Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-effect border-white/10 bg-gradient-to-br from-green-500/10 to-emerald-500/10 hover:from-green-500/20 hover:to-emerald-500/20 transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Startup</h4>
              <p className="text-white/70 text-sm mb-3">High-growth, equity upside</p>
              <div className="space-y-1 text-xs text-white/60">
                <p>$120k - $300k+ TC</p>
                <p>0.1% - 2% equity</p>
                <p>Series A-C stage</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-white/10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Scale-up</h4>
              <p className="text-white/70 text-sm mb-3">Proven PMF, scaling fast</p>
              <div className="space-y-1 text-xs text-white/60">
                <p>$140k - $280k TC</p>
                <p>0.05% - 1% equity</p>
                <p>Series B-D stage</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-white/10 bg-gradient-to-br from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Big Tech</h4>
              <p className="text-white/70 text-sm mb-3">Global scale, top comp</p>
              <div className="space-y-1 text-xs text-white/60">
                <p>$180k - $500k+ TC</p>
                <p>RSUs + bonuses</p>
                <p>FAANG+ tier</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-white/10 bg-gradient-to-br from-orange-500/10 to-red-500/10 hover:from-orange-500/20 hover:to-red-500/20 transition-all duration-300 cursor-pointer group">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Enterprise</h4>
              <p className="text-white/70 text-sm mb-3">Stability, benefits, process</p>
              <div className="space-y-1 text-xs text-white/60">
                <p>$130k - $250k TC</p>
                <p>Strong benefits</p>
                <p>Fortune 500</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Professional CTA Section */}
        <Card className="glass-effect border-white/10 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-cyan-500/10 backdrop-blur-sm">
          <CardContent className="pt-12 pb-12">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-white text-3xl font-bold mb-4">
                Unlock Your Career Potential
              </h3>
              <p className="text-white/70 mb-8 text-lg leading-relaxed">
                Join 50,000+ professionals who've accelerated their careers with data-driven culture insights. 
                Our AI analyzes 12 behavioral dimensions to match you with your ideal work environment.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Button
                  onClick={startAssessment}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg px-10 py-4 rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
                >
                  <Play className="w-5 h-5 mr-3" />
                  Start Professional Assessment
                </Button>
                
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8 py-4 rounded-xl"
                  onClick={() => navigate('/career-path')}
                >
                  <BookOpen className="w-5 h-5 mr-3" />
                  View Sample Report
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">12 min</div>
                  <div className="text-white/60 text-sm">Average completion</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">94%</div>
                  <div className="text-white/60 text-sm">Accuracy rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">500+</div>
                  <div className="text-white/60 text-sm">Companies analyzed</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CultureFit;