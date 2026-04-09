import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { ArrowLeft, Upload, FileText, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ResumeReview = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [jobRole, setJobRole] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API}/resume/history`);
      setHistory(response.data);
    } catch (error) {
      console.error('Failed to fetch history', error);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.pdf') && !file.name.endsWith('.docx')) {
      toast.error('Please upload a PDF or DOCX file');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    // Add job role as a query parameter if provided
    const url = jobRole 
      ? `${API}/resume/upload?job_role=${encodeURIComponent(jobRole)}`
      : `${API}/resume/upload`;

    try {
      const response = await axios.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setAnalysis(response.data);
      toast.success('Resume analyzed successfully!');
      fetchHistory();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Upload failed');
    }
    setUploading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBadgeClass = (score) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    return 'score-average';
  };

  return (
    <div className="min-h-screen p-6" data-testid="resume-review-page">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              data-testid="back-to-dashboard-button"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-4xl font-bold text-white">Resume Review</h1>
              <p className="text-white/70">Get AI-powered feedback on your resume</p>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <Card className="glass-effect border-white/20 mb-8 animate-slide-in" data-testid="upload-section">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Resume
            </CardTitle>
            <CardDescription className="text-white/70">
              Upload your resume in PDF or DOCX format for analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Job Role Input */}
            <div className="space-y-2">
              <label className="text-white text-sm font-medium">
                Target Job Role (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Software Engineer, Data Scientist, Product Manager"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                data-testid="job-role-input"
              />
              <p className="text-xs text-white/50">
                Specify the job role to get tailored feedback and scoring
              </p>
            </div>

            {/* File Upload */}
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-white/30 rounded-lg cursor-pointer hover:bg-white/5 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <FileText className="w-12 h-12 text-white/50 mb-3" />
                <p className="mb-2 text-sm text-white/70">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-white/50">PDF or DOCX (MAX. 10MB)</p>
              </div>
              <input
                type="file"
                className="hidden"
                accept=".pdf,.docx"
                onChange={handleFileUpload}
                disabled={uploading}
                data-testid="file-upload-input"
              />
            </label>
            {uploading && (
              <div className="mt-4">
                <p className="text-white/70 text-sm mb-2">
                  Analyzing resume{jobRole ? ` for ${jobRole} role` : ''}...
                </p>
                <Progress value={66} className="h-2" />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-6 animate-fade-in">
            <Card className="glass-effect border-white/20" data-testid="analysis-results">
              <CardHeader>
                <CardTitle className="text-white">Analysis Results</CardTitle>
                <CardDescription className="text-white/70">
                  {analysis.filename}
                  {analysis.job_role && (
                    <span className="ml-2 px-2 py-1 bg-white/10 rounded text-xs">
                      {analysis.job_role}
                    </span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Overall Score */}
                <div className="text-center py-6">
                  <div className={`text-6xl font-bold mb-2 ${getScoreColor(analysis.score)}`}>
                    {analysis.score}/100
                  </div>
                  <span className={`score-badge ${getScoreBadgeClass(analysis.score)}`}>
                    Overall Score
                  </span>
                </div>

                {/* Individual Scores */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-2">Formatting</p>
                    <div className="flex items-center gap-2">
                      <Progress value={analysis.formatting_score} className="flex-1" />
                      <span className={`font-bold ${getScoreColor(analysis.formatting_score)}`}>
                        {analysis.formatting_score}%
                      </span>
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-2">ATS Score</p>
                    <div className="flex items-center gap-2">
                      <Progress value={analysis.ats_score} className="flex-1" />
                      <span className={`font-bold ${getScoreColor(analysis.ats_score)}`}>
                        {analysis.ats_score}%
                      </span>
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-2">Skill Relevance</p>
                    <div className="flex items-center gap-2">
                      <Progress value={analysis.skill_relevance_score} className="flex-1" />
                      <span className={`font-bold ${getScoreColor(analysis.skill_relevance_score)}`}>
                        {analysis.skill_relevance_score}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Strengths */}
                <div>
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Strengths
                  </h3>
                  <ul className="space-y-2">
                    {analysis.strengths.map((strength, idx) => (
                      <li key={idx} className="text-white/70 flex items-start gap-2">
                        <span className="text-green-400 mt-1">•</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggestions */}
                <div>
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-400" />
                    Suggestions for Improvement
                  </h3>
                  <ul className="space-y-2">
                    {analysis.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="text-white/70 flex items-start gap-2">
                        <span className="text-yellow-400 mt-1">•</span>
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <Card className="glass-effect border-white/20 mt-8" data-testid="resume-history">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Previous Reviews
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {history.slice(0, 5).map((review) => (
                  <div
                    key={review.id}
                    className="bg-white/5 p-4 rounded-lg flex items-center justify-between hover:bg-white/10 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="text-white font-medium">{review.filename}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-white/50 text-sm">
                          {new Date(review.created_at).toLocaleDateString()}
                        </p>
                        {review.job_role && (
                          <span className="px-2 py-0.5 bg-white/10 rounded text-xs text-white/70">
                            {review.job_role}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className={`text-2xl font-bold ${getScoreColor(review.score)}`}>
                      {review.score}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ResumeReview;
