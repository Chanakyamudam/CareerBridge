import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { FileText, MessageSquare, Code, BarChart3, LogOut, Shield, Briefcase, Target, TrendingUp, Building2, Brain, DollarSign } from 'lucide-react';

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Resume Review',
      description: 'Upload your resume for AI-powered analysis and ATS scoring',
      icon: FileText,
      path: '/resume-review',
      color: 'from-blue-500 to-cyan-500',
      testId: 'resume-review-card'
    },
    {
      title: 'Mock Interview',
      description: 'Practice with AI interviewer for HR, Technical, and Behavioral rounds',
      icon: MessageSquare,
      path: '/mock-interview',
      color: 'from-purple-500 to-pink-500',
      testId: 'mock-interview-card'
    },
    {
      title: 'Coding Practice',
      description: 'Solve problems with real-time collaboration and automated evaluation',
      icon: Code,
      path: '/coding-practice',
      color: 'from-green-500 to-emerald-500',
      testId: 'coding-practice-card'
    },
    {
      title: 'Job Tracker',
      description: 'Manage job applications and track your interview progress',
      icon: Briefcase,
      path: '/job-tracker',
      color: 'from-indigo-500 to-purple-500',
      testId: 'job-tracker-card'
    },
    {
      title: 'Skill Assessment',
      description: 'Evaluate your technical and soft skills with timed assessments',
      icon: Target,
      path: '/skill-assessment',
      color: 'from-teal-500 to-green-500',
      testId: 'skill-assessment-card'
    },
    {
      title: 'Career Path',
      description: 'Get AI-powered career recommendations and learning paths',
      icon: TrendingUp,
      path: '/career-path',
      color: 'from-pink-500 to-rose-500',
      testId: 'career-path-card'
    },
    {
      title: 'Culture Fit',
      description: 'Discover which company cultures align with your values',
      icon: Building2,
      path: '/culture-fit',
      color: 'from-indigo-500 to-purple-500',
      testId: 'culture-fit-card'
    },
    {
      title: 'Personality Profile',
      description: 'AI-powered personality analysis for career guidance',
      icon: Brain,
      path: '/personality-profile',
      color: 'from-violet-500 to-pink-500',
      testId: 'personality-profile-card'
    },
    {
      title: 'AI Code Review',
      description: 'Get intelligent feedback and optimization suggestions for your code',
      icon: Code,
      path: '/code-review',
      color: 'from-cyan-500 to-blue-500',
      testId: 'code-review-card'
    },
    {
      title: 'Salary Negotiator',
      description: 'Practice salary negotiation with AI-powered scenarios',
      icon: DollarSign,
      path: '/salary-negotiator',
      color: 'from-emerald-500 to-teal-500',
      testId: 'salary-negotiator-card'
    },
    {
      title: 'Analytics',
      description: 'Track your progress and view performance metrics',
      icon: BarChart3,
      path: '/analytics',
      color: 'from-orange-500 to-red-500',
      testId: 'analytics-card'
    }
  ];

  return (
    <div className="min-h-screen p-6" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Welcome, {user.full_name}!</h1>
            <p className="text-white/70 text-lg">Ready to level up your skills?</p>
          </div>
          <div className="flex gap-3">
            {user.role === 'admin' && (
              <Button
                onClick={() => navigate('/admin')}
                className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md"
                data-testid="admin-panel-button"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Panel
              </Button>
            )}
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              data-testid="logout-button"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-in">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.path}
                className="glass-effect border-white/20 hover-lift cursor-pointer group"
                onClick={() => navigate(feature.path)}
                data-testid={feature.testId}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-2xl">{feature.title}</CardTitle>
                  <CardDescription className="text-white/70 text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-effect border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <FileText className="w-8 h-8 text-white/70 mx-auto mb-2" />
                <p className="text-white/70 text-sm mb-1">Resume Reviews</p>
                <p className="text-3xl font-bold text-white">-</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <MessageSquare className="w-8 h-8 text-white/70 mx-auto mb-2" />
                <p className="text-white/70 text-sm mb-1">Interviews</p>
                <p className="text-3xl font-bold text-white">-</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <Code className="w-8 h-8 text-white/70 mx-auto mb-2" />
                <p className="text-white/70 text-sm mb-1">Problems Solved</p>
                <p className="text-3xl font-bold text-white">-</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
