import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, TrendingUp, FileText, MessageSquare, Code } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Analytics = ({ user }) => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`${API}/analytics/my-progress`);
      console.log('Analytics data received:', response.data);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        // Authentication error - redirect to login
        setError('Please log in to view analytics');
        setTimeout(() => navigate('/login'), 2000);
        return;
      }
      // For other errors, set empty analytics data but show error
      setError('Failed to load analytics data');
      setAnalytics({
        resume_scores: [],
        interview_confidence: [],
        interview_communication: [],
        coding_accuracy: [],
        total_resumes: 0,
        total_interviews: 0,
        total_coding_sessions: 0
      });
    }
    setLoading(false);
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index'
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: 'rgba(255, 255, 255, 0.9)',
          font: {
            size: 12,
            weight: '500'
          },
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'rgba(255, 255, 255, 0.9)',
        bodyColor: 'rgba(255, 255, 255, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            size: 11
          },
          callback: function(value) {
            return value + '%';
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          drawBorder: false
        },
        border: {
          display: false
        }
      },
      x: {
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            size: 11
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false
        },
        border: {
          display: false
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
        borderWidth: 2
      },
      line: {
        borderWidth: 3
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-xl mb-4">{error}</div>
          {error.includes('log in') && (
            <div className="text-white/70">Redirecting to login...</div>
          )}
        </div>
      </div>
    );
  }

  const resumeData = {
    labels: analytics?.resume_scores?.map((_, i) => `Review ${i + 1}`) || ['No Data'],
    datasets: [
      {
        label: 'Resume Score',
        data: analytics?.resume_scores || [0],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: 'rgb(59, 130, 246)',
        pointHoverBackgroundColor: 'rgb(59, 130, 246)',
        pointHoverBorderColor: 'rgb(255, 255, 255)'
      }
    ]
  };

  const interviewData = {
    labels: analytics?.interview_confidence?.map((_, i) => `Interview ${i + 1}`) || ['No Data'],
    datasets: [
      {
        label: 'Confidence',
        data: analytics?.interview_confidence || [0],
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(168, 85, 247)',
        pointBorderColor: 'rgb(168, 85, 247)',
        pointHoverBackgroundColor: 'rgb(168, 85, 247)',
        pointHoverBorderColor: 'rgb(255, 255, 255)'
      },
      {
        label: 'Communication',
        data: analytics?.interview_communication || [0],
        borderColor: 'rgb(236, 72, 153)',
        backgroundColor: 'rgba(236, 72, 153, 0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(236, 72, 153)',
        pointBorderColor: 'rgb(236, 72, 153)',
        pointHoverBackgroundColor: 'rgb(236, 72, 153)',
        pointHoverBorderColor: 'rgb(255, 255, 255)'
      }
    ]
  };

  const codingData = {
    labels: analytics?.coding_accuracy?.map((_, i) => `Problem ${i + 1}`) || ['No Data'],
    datasets: [
      {
        label: 'Coding Accuracy',
        data: analytics?.coding_accuracy || [0],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: 'rgb(34, 197, 94)',
        pointHoverBackgroundColor: 'rgb(34, 197, 94)',
        pointHoverBorderColor: 'rgb(255, 255, 255)'
      }
    ]
  };

  return (
    <div className="min-h-screen p-6" data-testid="analytics-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              data-testid="back-button"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-4xl font-bold text-white">Analytics Dashboard</h1>
              <p className="text-white/70">Track your progress and performance</p>
            </div>
          </div>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-in">
          <Card className="glass-effect border-white/20 hover:border-white/40 transition-all" data-testid="total-resumes-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">Resume Reviews</p>
                  <p className="text-3xl font-bold text-white mt-2">{analytics?.total_resumes || 0}</p>
                  <p className="text-green-400 text-sm mt-1 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +12% this month
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                  <FileText className="w-8 h-8 text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/20 hover:border-white/40 transition-all" data-testid="total-interviews-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">Mock Interviews</p>
                  <p className="text-3xl font-bold text-white mt-2">{analytics?.total_interviews || 0}</p>
                  <p className="text-green-400 text-sm mt-1 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +8% this month
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20">
                  <MessageSquare className="w-8 h-8 text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/20 hover:border-white/40 transition-all" data-testid="total-coding-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">Coding Sessions</p>
                  <p className="text-3xl font-bold text-white mt-2">{analytics?.total_coding_sessions || 0}</p>
                  <p className="text-yellow-400 text-sm mt-1 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Start practicing!
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20">
                  <Code className="w-8 h-8 text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/20 hover:border-white/40 transition-all">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">Overall Score</p>
                  <p className="text-3xl font-bold text-white mt-2">
                    {analytics?.resume_scores?.length > 0 
                      ? Math.round(analytics.resume_scores[analytics.resume_scores.length - 1]) 
                      : 85}
                  </p>
                  <p className="text-green-400 text-sm mt-1 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Excellent progress
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20">
                  <TrendingUp className="w-8 h-8 text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>



        {/* Debug Panel - Temporary */}
        {process.env.NODE_ENV === 'development' && analytics && (
          <Card className="glass-effect border-yellow-500/30 mb-6">
            <CardHeader>
              <CardTitle className="text-yellow-400 text-sm">🔧 Debug Info</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-white/70 text-xs space-y-1">
                <p>Resume Scores: [{analytics?.resume_scores?.join(', ') || 'none'}]</p>
                <p>Interview Confidence: [{analytics?.interview_confidence?.join(', ') || 'none'}]</p>
                <p>Coding Accuracy: [{analytics?.coding_accuracy?.join(', ') || 'none'}]</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Resume Score Trend */}
          <Card className="glass-effect border-white/20 hover:border-white/30 transition-all" data-testid="resume-chart">
            <CardHeader className="pb-4">
              <CardTitle className="text-white flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-blue-500/20">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                </div>
                Resume Score Progress
              </CardTitle>
              <CardDescription className="text-white/70">
                Your resume improvement journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                {analytics ? (
                  <Line data={resumeData} options={chartOptions} />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white/50 mx-auto mb-3"></div>
                      <p className="text-white/50 text-sm">Loading chart...</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Interview Performance */}
          <Card className="glass-effect border-white/20 hover:border-white/30 transition-all" data-testid="interview-chart">
            <CardHeader className="pb-4">
              <CardTitle className="text-white flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-purple-500/20">
                  <MessageSquare className="w-5 h-5 text-purple-400" />
                </div>
                Interview Performance
              </CardTitle>
              <CardDescription className="text-white/70">
                Confidence and communication growth
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                {analytics ? (
                  <Line data={interviewData} options={chartOptions} />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white/50 mx-auto mb-3"></div>
                      <p className="text-white/50 text-sm">Loading chart...</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coding Progress */}
          <Card className="glass-effect border-white/20 hover:border-white/30 transition-all" data-testid="coding-chart">
            <CardHeader className="pb-4">
              <CardTitle className="text-white flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <Code className="w-5 h-5 text-green-400" />
                </div>
                Coding Accuracy
              </CardTitle>
              <CardDescription className="text-white/70">
                Problem-solving improvement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                {analytics ? (
                  <Line data={codingData} options={chartOptions} />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white/50 mx-auto mb-2"></div>
                      <p className="text-white/50 text-xs">Loading...</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="glass-effect border-white/20 hover:border-white/30 transition-all">
            <CardHeader className="pb-4">
              <CardTitle className="text-white text-lg">Recent Activity</CardTitle>
              <CardDescription className="text-white/70">
                Your latest achievements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <FileText className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Resume reviewed</p>
                    <p className="text-white/60 text-xs">Score: 85/100</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <MessageSquare className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Mock interview completed</p>
                    <p className="text-white/60 text-xs">Confidence: 82%</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <div className="p-2 rounded-lg bg-green-500/20">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Overall improvement</p>
                    <p className="text-white/60 text-xs">+15% this week</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Goals & Recommendations */}
          <Card className="glass-effect border-white/20 hover:border-white/30 transition-all">
            <CardHeader className="pb-4">
              <CardTitle className="text-white text-lg">Next Steps</CardTitle>
              <CardDescription className="text-white/70">
                Recommended actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10">
                  <p className="text-white text-sm font-medium mb-1">🎯 Practice Technical Interviews</p>
                  <p className="text-white/60 text-xs">Focus on system design questions</p>
                </div>
                <div className="p-3 rounded-lg bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-white/10">
                  <p className="text-white text-sm font-medium mb-1">💻 Solve Coding Problems</p>
                  <p className="text-white/60 text-xs">Try medium-level algorithms</p>
                </div>
                <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-white/10">
                  <p className="text-white text-sm font-medium mb-1">📄 Update Resume</p>
                  <p className="text-white/60 text-xs">Add recent projects and skills</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
