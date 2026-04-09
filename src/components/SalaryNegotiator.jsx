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
  DollarSign, 
  TrendingUp, 
  Target, 
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  Star,
  Award,
  Briefcase,
  MapPin,
  Calendar,
  Users,
  Lightbulb,
  BarChart3,
  Zap,
  Clock,
  Trophy,
  Play,
  RotateCcw
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SalaryNegotiator = ({ user }) => {
  const navigate = useNavigate();
  const [currentScenario, setCurrentScenario] = useState(null);
  const [negotiationHistory, setNegotiationHistory] = useState([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [currentOffer, setCurrentOffer] = useState('');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [userMessage, setUserMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [scenarioComplete, setScenarioComplete] = useState(false);
  const [negotiationResult, setNegotiationResult] = useState(null);

  useEffect(() => {
    fetchNegotiationHistory();
  }, []);

  const fetchNegotiationHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('No authentication token found');
        return;
      }

      const response = await axios.get(`${API}/salary-negotiation/history`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setNegotiationHistory(response.data || []);
    } catch (error) {
      console.error('Failed to fetch negotiation history:', error);
      if (error.response?.status === 401) {
        console.log('Authentication required for negotiation history');
      }
    }
  };

  const roles = [
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Data Scientist', 'DevOps Engineer', 'Mobile Developer',
    'Product Manager', 'UX Designer', 'Software Architect'
  ];

  const locations = [
    'San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX',
    'Boston, MA', 'Los Angeles, CA', 'Chicago, IL', 'Denver, CO',
    'Remote (US)', 'Remote (Global)'
  ];

  const experienceLevels = [
    '0-2 years (Junior)', '2-5 years (Mid-level)', 
    '5-8 years (Senior)', '8+ years (Lead/Principal)'
  ];

  const negotiationScenarios = [
    {
      id: 'initial_offer',
      title: 'Initial Offer Negotiation',
      description: 'Practice negotiating your first job offer',
      difficulty: 'Beginner',
      duration: '10-15 minutes'
    },
    {
      id: 'counter_offer',
      title: 'Counter Offer Response',
      description: 'Handle competing offers professionally',
      difficulty: 'Intermediate',
      duration: '15-20 minutes'
    },
    {
      id: 'promotion_raise',
      title: 'Promotion & Raise Request',
      description: 'Ask for promotion and salary increase',
      difficulty: 'Advanced',
      duration: '20-25 minutes'
    },
    {
      id: 'benefits_package',
      title: 'Total Compensation Package',
      description: 'Negotiate beyond base salary',
      difficulty: 'Advanced',
      duration: '15-20 minutes'
    }
  ];

  const startNegotiation = async (scenario) => {
    if (!selectedRole || !selectedLocation || !experience || !currentOffer) {
      toast.error('Please fill in all the details before starting');
      return;
    }

    if (!user?.id) {
      toast.error('Please log in to start negotiation');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication required. Please log in.');
        setLoading(false);
        return;
      }

      console.log('Starting negotiation with:', {
        scenario_id: scenario.id,
        role: selectedRole,
        location: selectedLocation,
        experience: experience,
        current_offer: currentOffer,
        user_id: user.id
      });

      const response = await axios.post(`${API}/salary-negotiation/start`, {
        scenario_id: scenario.id,
        role: selectedRole,
        location: selectedLocation,
        experience: experience,
        current_offer: currentOffer,
        user_id: user.id
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('Negotiation started successfully:', response.data);
      setCurrentScenario(response.data);
      setConversationHistory([response.data.initial_message]);
      setScenarioComplete(false);
      setNegotiationResult(null);
      toast.success('Negotiation scenario started!');
    } catch (error) {
      console.error('Failed to start negotiation:', error);
      
      if (error.response?.status === 401) {
        toast.error('Authentication failed. Please log in again.');
      } else if (error.response?.status === 400) {
        toast.error('Invalid negotiation data. Please check your inputs.');
      } else if (error.response?.data?.detail) {
        toast.error(`Error: ${error.response.data.detail}`);
      } else {
        toast.error('Failed to start negotiation scenario. Please try again.');
      }
    }
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!userMessage.trim()) return;

    const newMessage = {
      type: 'user',
      content: userMessage,
      timestamp: new Date().toISOString()
    };

    setConversationHistory(prev => [...prev, newMessage]);
    setUserMessage('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication required. Please log in.');
        setLoading(false);
        return;
      }

      const response = await axios.post(`${API}/salary-negotiation/respond`, {
        session_id: currentScenario.session_id,
        message: userMessage,
        conversation_history: conversationHistory
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const aiResponse = {
        type: 'ai',
        content: response.data.response,
        timestamp: new Date().toISOString(),
        analysis: response.data.analysis
      };

      setConversationHistory(prev => [...prev, aiResponse]);

      if (response.data.scenario_complete) {
        setScenarioComplete(true);
        setNegotiationResult(response.data.result);
        fetchNegotiationHistory();
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      
      if (error.response?.status === 401) {
        toast.error('Authentication failed. Please log in again.');
      } else if (error.response?.status === 404) {
        toast.error('Negotiation session not found. Please start a new scenario.');
      } else if (error.response?.data?.detail) {
        toast.error(`Error: ${error.response.data.detail}`);
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    }
    setLoading(false);
  };

  const resetScenario = () => {
    setCurrentScenario(null);
    setConversationHistory([]);
    setScenarioComplete(false);
    setNegotiationResult(null);
    setUserMessage('');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Advanced': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-400';
    if (score >= 80) return 'text-green-400';
    if (score >= 70) return 'text-blue-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  // Scenario Selection View
  if (!currentScenario) {
    return (
      <div className="min-h-screen p-6" data-testid="salary-negotiator-page">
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
                <h1 className="text-4xl font-bold text-white">Salary Negotiation Simulator</h1>
                <p className="text-white/70">Practice negotiation skills with AI-powered scenarios</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Setup Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-blue-400" />
                    Negotiation Setup
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Configure your scenario details for realistic practice
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/80 text-sm font-medium mb-2 block">Job Role</label>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      >
                        <option value="">Select a role</option>
                        {roles.map(role => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-white/80 text-sm font-medium mb-2 block">Location</label>
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      >
                        <option value="">Select location</option>
                        {locations.map(location => (
                          <option key={location} value={location}>{location}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-white/80 text-sm font-medium mb-2 block">Experience Level</label>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      >
                        <option value="">Select experience</option>
                        {experienceLevels.map(level => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-white/80 text-sm font-medium mb-2 block">Current Offer ($)</label>
                      <input
                        type="number"
                        value={currentOffer}
                        onChange={(e) => setCurrentOffer(e.target.value)}
                        placeholder="e.g., 120000"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Scenarios */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {negotiationScenarios.map((scenario) => (
                  <Card key={scenario.id} className="glass-effect border-white/20 hover:border-white/30 transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-white text-lg mb-2">{scenario.title}</CardTitle>
                          <CardDescription className="text-white/70 mb-3">
                            {scenario.description}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(scenario.difficulty)}>
                          {scenario.difficulty}
                        </Badge>
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                          <Clock className="w-3 h-3 mr-1" />
                          {scenario.duration}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button
                        onClick={() => startNegotiation(scenario)}
                        disabled={loading || !selectedRole || !selectedLocation || !experience || !currentOffer}
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Scenario
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Market Data */}
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-400" />
                    Market Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedRole && selectedLocation && (
                    <div className="space-y-4">
                      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                        <p className="text-green-400 font-medium text-sm">Average Salary Range</p>
                        <p className="text-white text-lg font-semibold">$95k - $140k</p>
                      </div>
                      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                        <p className="text-blue-400 font-medium text-sm">Market Demand</p>
                        <p className="text-white text-lg font-semibold">High</p>
                      </div>
                      <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                        <p className="text-purple-400 font-medium text-sm">Growth Rate</p>
                        <p className="text-white text-lg font-semibold">+18%</p>
                      </div>
                    </div>
                  )}
                  {(!selectedRole || !selectedLocation) && (
                    <p className="text-white/60 text-sm text-center py-4">
                      Select role and location to see market data
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Negotiation History */}
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Scenarios Completed</span>
                      <span className="text-white font-semibold">{negotiationHistory.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Average Score</span>
                      <span className="text-white font-semibold">
                        {negotiationHistory.length > 0 
                          ? Math.round(negotiationHistory.reduce((sum, n) => sum + n.score, 0) / negotiationHistory.length)
                          : 0}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Success Rate</span>
                      <span className="text-white font-semibold">
                        {negotiationHistory.length > 0 
                          ? Math.round((negotiationHistory.filter(n => n.outcome === 'success').length / negotiationHistory.length) * 100)
                          : 0}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    Negotiation Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-white/70 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <p>Research market rates before negotiating</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <p>Focus on total compensation, not just salary</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <p>Be confident but respectful in your approach</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <p>Have specific examples of your value</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active Negotiation View
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={resetScenario}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Scenarios
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">{currentScenario.scenario_title}</h1>
              <p className="text-white/70">{selectedRole} • {selectedLocation}</p>
            </div>
          </div>
          <Button
            onClick={resetScenario}
            variant="outline"
            className="border-red-500/30 text-red-400 hover:bg-red-500/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="glass-effect border-white/20 h-[600px] flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="text-white flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-blue-400" />
                  Negotiation Conversation
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {conversationHistory.map((message, index) => (
                    <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] rounded-lg p-4 ${
                        message.type === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white/10 text-white border border-white/20'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        {message.analysis && (
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs text-white/70 mb-2">AI Analysis:</p>
                            <div className="space-y-1">
                              {message.analysis.strengths && (
                                <p className="text-xs text-green-400">✓ {message.analysis.strengths}</p>
                              )}
                              {message.analysis.improvements && (
                                <p className="text-xs text-yellow-400">→ {message.analysis.improvements}</p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <p className="text-white/70 text-sm">AI is thinking...</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                {!scenarioComplete && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type your negotiation response..."
                      className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/50"
                      disabled={loading}
                    />
                    <Button
                      onClick={sendMessage}
                      disabled={loading || !userMessage.trim()}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      Send
                    </Button>
                  </div>
                )}

                {/* Results */}
                {scenarioComplete && negotiationResult && (
                  <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-500/20">
                    <CardContent className="pt-6">
                      <div className="text-center mb-4">
                        <Award className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
                        <h3 className="text-white text-xl font-semibold">Negotiation Complete!</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className={`text-3xl font-bold ${getScoreColor(negotiationResult.score)} mb-1`}>
                            {negotiationResult.score}%
                          </div>
                          <p className="text-white/70 text-sm">Overall Score</p>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-400 mb-1">
                            ${negotiationResult.final_offer?.toLocaleString()}
                          </div>
                          <p className="text-white/70 text-sm">Final Offer</p>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-400 mb-1">
                            {negotiationResult.outcome === 'success' ? 'Success' : 'Needs Work'}
                          </div>
                          <p className="text-white/70 text-sm">Outcome</p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2 justify-center">
                        <Button
                          onClick={resetScenario}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        >
                          Try Another Scenario
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Current Offer */}
            <Card className="glass-effect border-white/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm">Current Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-white/70">Initial Offer</p>
                    <p className="text-white font-semibold">${parseInt(currentOffer).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-white/70">Experience</p>
                    <p className="text-white font-semibold">{experience}</p>
                  </div>
                  <div>
                    <p className="text-white/70">Market Range</p>
                    <p className="text-white font-semibold">$95k - $140k</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Strategy Tips */}
            <Card className="glass-effect border-white/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  Strategy Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs text-white/70">
                  <p>• Highlight your unique value proposition</p>
                  <p>• Reference market data and research</p>
                  <p>• Consider total compensation package</p>
                  <p>• Be prepared to justify your ask</p>
                  <p>• Stay professional and collaborative</p>
                </div>
              </CardContent>
            </Card>

            {/* Progress */}
            {currentScenario && (
              <Card className="glass-effect border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-sm">Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">Messages</span>
                        <span className="text-white">{conversationHistory.length}</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">Status</span>
                        <span className="text-white">
                          {scenarioComplete ? 'Complete' : 'In Progress'}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalaryNegotiator;