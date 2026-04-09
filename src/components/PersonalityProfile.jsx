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
  Brain, 
  User, 
  Target, 
  TrendingUp,
  CheckCircle,
  Star,
  Lightbulb,
  Users,
  Code,
  MessageSquare,
  Award,
  Eye,
  Zap,
  Heart
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PersonalityProfile = ({ user }) => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchPersonalityProfile();
  }, []);

  const fetchPersonalityProfile = async () => {
    try {
      const response = await axios.get(`${API}/personality-profile/analysis`);
      setProfileData(response.data);
    } catch (error) {
      console.error('Failed to fetch personality profile:', error);
      // Use mock data if API fails
      setProfileData(mockProfileData);
    }
    setLoading(false);
  };

  const generateNewProfile = async () => {
    setAnalyzing(true);
    try {
      const response = await axios.post(`${API}/personality-profile/generate`, {
        user_id: user.id
      });
      setProfileData(response.data);
      toast.success('Personality profile updated!');
    } catch (error) {
      toast.error('Failed to generate profile');
      // Use mock data as fallback
      setProfileData(mockProfileData);
    }
    setAnalyzing(false);
  };

  // Mock personality profile data
  const mockProfileData = {
    primary_type: 'Builder',
    confidence: 87,
    type_scores: {
      analyst: 72,
      builder: 87,
      communicator: 65,
      leader: 78
    },
    personality_traits: {
      technical_aptitude: 92,
      problem_solving: 88,
      communication_skills: 68,
      leadership_potential: 75,
      creativity: 85,
      attention_to_detail: 90,
      adaptability: 82,
      collaboration: 70
    },
    career_recommendations: [
      {
        role: 'Senior Software Engineer',
        match: 94,
        description: 'Perfect fit for your technical skills and problem-solving abilities',
        companies: ['Google', 'Microsoft', 'Apple', 'Meta'],
        growth_path: 'IC Track → Staff Engineer → Principal Engineer'
      },
      {
        role: 'Technical Lead',
        match: 89,
        description: 'Combines technical expertise with emerging leadership skills',
        companies: ['Netflix', 'Uber', 'Airbnb', 'Stripe'],
        growth_path: 'Tech Lead → Engineering Manager → Director'
      },
      {
        role: 'Product Engineer',
        match: 85,
        description: 'Bridge between technical implementation and product vision',
        companies: ['Figma', 'Notion', 'Linear', 'Vercel'],
        growth_path: 'Product Engineer → Senior PE → Head of Product Engineering'
      }
    ],
    behavioral_insights: [
      'You excel at breaking down complex problems into manageable components',
      'Your coding style shows strong attention to detail and systematic thinking',
      'You prefer deep work sessions and focused problem-solving',
      'You communicate technical concepts clearly but could develop presentation skills',
      'You show potential for technical leadership roles'
    ],
    strengths: [
      'Exceptional technical problem-solving',
      'Strong analytical thinking',
      'Detail-oriented approach',
      'Systematic methodology',
      'Continuous learning mindset'
    ],
    development_areas: [
      'Public speaking and presentation skills',
      'Cross-functional collaboration',
      'Strategic thinking',
      'Mentoring and coaching others',
      'Business acumen'
    ],
    data_sources: {
      interview_sessions: 5,
      coding_problems_solved: 47,
      behavioral_responses: 23,
      assessment_scores: 8
    }
  };

  const personalityTypes = {
    analyst: {
      name: 'Analyst',
      icon: <Eye className="w-6 h-6" />,
      color: 'from-blue-500 to-indigo-500',
      description: 'Data-driven decision maker who excels at research and analysis',
      traits: ['Analytical thinking', 'Research skills', 'Data interpretation', 'Strategic planning'],
      careers: ['Data Scientist', 'Business Analyst', 'Research Engineer', 'Product Manager']
    },
    builder: {
      name: 'Builder',
      icon: <Code className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      description: 'Hands-on creator who loves building and implementing solutions',
      traits: ['Technical skills', 'Problem solving', 'Implementation', 'System design'],
      careers: ['Software Engineer', 'DevOps Engineer', 'Technical Lead', 'Architect']
    },
    communicator: {
      name: 'Communicator',
      icon: <MessageSquare className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      description: 'Natural connector who excels at bridging gaps between people and ideas',
      traits: ['Communication', 'Relationship building', 'Presentation', 'Collaboration'],
      careers: ['Product Manager', 'Technical Writer', 'Developer Relations', 'Sales Engineer']
    },
    leader: {
      name: 'Leader',
      icon: <Users className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      description: 'Visionary guide who inspires and directs teams toward success',
      traits: ['Leadership', 'Vision setting', 'Team management', 'Decision making'],
      careers: ['Engineering Manager', 'CTO', 'Director', 'VP of Engineering']
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getMatchBadge = (match) => {
    if (match >= 90) return { text: 'Excellent Match', color: 'bg-green-500/20 text-green-400 border-green-500/30' };
    if (match >= 80) return { text: 'Good Match', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };
    if (match >= 70) return { text: 'Fair Match', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' };
    return { text: 'Poor Match', color: 'bg-red-500/20 text-red-400 border-red-500/30' };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (analyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="glass-effect border-white/20 p-8 text-center">
          <CardContent>
            <Brain className="w-16 h-16 text-purple-400 mx-auto mb-4 animate-pulse" />
            <h2 className="text-white text-xl font-semibold mb-2">Analyzing Your Personality</h2>
            <p className="text-white/70 mb-4">Processing your interview responses and coding behavior...</p>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mx-auto"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-effect border-white/20 text-center">
            <CardContent className="pt-8 pb-8">
              <Brain className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h2 className="text-white text-2xl font-bold mb-4">No Profile Data Available</h2>
              <p className="text-white/70 mb-6">
                Complete some interviews and coding assessments to generate your AI personality profile.
              </p>
              <Button
                onClick={() => navigate('/mock-interview')}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Start Mock Interview
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const primaryType = personalityTypes[profileData.primary_type.toLowerCase()];

  return (
    <div className="min-h-screen p-6" data-testid="personality-profile-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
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
              <h1 className="text-4xl font-bold text-white">AI Personality Profile</h1>
              <p className="text-white/70">Your career personality based on interview and coding behavior</p>
            </div>
          </div>
          <Button
            onClick={generateNewProfile}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Brain className="w-4 h-4 mr-2" />
            Regenerate Profile
          </Button>
        </div>

        {/* Primary Personality Type */}
        <Card className="glass-effect border-white/20 mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${primaryType.color} flex items-center justify-center`}>
                  {primaryType.icon}
                </div>
                <div>
                  <h2 className="text-white text-3xl font-bold">You are a {primaryType.name}</h2>
                  <p className="text-white/70 text-lg">{primaryType.description}</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400">{profileData.confidence}%</div>
                <p className="text-white/70 text-sm">Confidence</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {primaryType.traits.map((trait, index) => (
                <Badge key={index} className="bg-white/10 text-white border-white/20 justify-center py-2">
                  {trait}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Personality Type Scores */}
        <Card className="glass-effect border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Personality Type Breakdown</CardTitle>
            <CardDescription className="text-white/70">
              Your scores across all four personality types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(personalityTypes).map(([key, type]) => {
                const score = profileData.type_scores[key];
                const isPrimary = key === profileData.primary_type.toLowerCase();
                
                return (
                  <Card key={key} className={`bg-white/5 border-white/10 ${isPrimary ? 'ring-2 ring-purple-500/50' : ''}`}>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${type.color} flex items-center justify-center`}>
                          {type.icon}
                        </div>
                        <div>
                          <h4 className="text-white font-semibold">{type.name}</h4>
                          {isPrimary && <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">Primary</Badge>}
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/70 text-sm">Score</span>
                          <span className={`font-bold ${getScoreColor(score)}`}>{score}%</span>
                        </div>
                        <Progress value={score} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Career Recommendations */}
        <Card className="glass-effect border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5" />
              Recommended Career Paths
            </CardTitle>
            <CardDescription className="text-white/70">
              AI-suggested roles based on your personality and skills
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {profileData.career_recommendations.map((career, index) => {
                const badge = getMatchBadge(career.match);
                
                return (
                  <Card key={index} className="bg-white/5 border-white/10">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-white font-semibold text-lg">{career.role}</h4>
                          <p className="text-white/70 text-sm">{career.description}</p>
                        </div>
                        <Badge className={`${badge.color} border`}>
                          {career.match}% {badge.text}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-white/70 text-sm mb-2">Top Companies:</p>
                          <div className="flex flex-wrap gap-1">
                            {career.companies.map((company, i) => (
                              <Badge key={i} className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                                {company}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-white/70 text-sm mb-2">Growth Path:</p>
                          <p className="text-white/80 text-sm">{career.growth_path}</p>
                        </div>
                      </div>
                      
                      <Progress value={career.match} className="h-2" />
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Traits Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Personality Traits */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Personality Traits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(profileData.personality_traits).map(([trait, score]) => (
                  <div key={trait} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium capitalize">
                        {trait.replace('_', ' ')}
                      </span>
                      <span className={`font-bold ${getScoreColor(score)}`}>{score}%</span>
                    </div>
                    <Progress value={score} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths & Development Areas */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Strengths & Development</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-green-400 font-semibold mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Key Strengths
                  </h4>
                  <div className="space-y-2">
                    {profileData.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-white/80 text-sm">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-yellow-400 font-semibold mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Development Areas
                  </h4>
                  <div className="space-y-2">
                    {profileData.development_areas.map((area, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Lightbulb className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                        <span className="text-white/80 text-sm">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Behavioral Insights */}
        <Card className="glass-effect border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="w-5 h-5" />
              AI Behavioral Insights
            </CardTitle>
            <CardDescription className="text-white/70">
              Based on {profileData.data_sources.interview_sessions} interviews, {profileData.data_sources.coding_problems_solved} coding problems, and {profileData.data_sources.behavioral_responses} behavioral responses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {profileData.behavioral_insights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white/5 rounded-lg">
                  <Zap className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                  <p className="text-white/80">{insight}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6 text-center">
            <h3 className="text-white text-xl font-semibold mb-4">Ready to Take Action?</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => navigate('/career-path')}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                Explore Career Paths
              </Button>
              <Button
                onClick={() => navigate('/skill-assessment')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                Take Skill Assessment
              </Button>
              <Button
                onClick={() => navigate('/job-tracker')}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Track Job Applications
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PersonalityProfile;