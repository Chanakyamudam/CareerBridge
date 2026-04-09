import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Code, 
  Shield, 
  Zap, 
  CheckCircle, 
  AlertTriangle,
  XCircle,
  Eye,
  Play,
  RefreshCw,
  BookOpen,
  Target,
  TrendingUp,
  Bug,
  Lightbulb,
  Clock,
  Star
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CodeReview = ({ user }) => {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [reviewHistory, setReviewHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('CodeReview component mounted');
    console.log('User:', user);
    console.log('API URL:', API);
    fetchReviewHistory();
  }, []);

  const fetchReviewHistory = async () => {
    setHistoryLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('No authentication token found');
        setHistoryLoading(false);
        return;
      }
      
      console.log('Fetching review history...');
      const response = await axios.get(`${API}/code-review/history`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log('Review history response:', response.data);
      setReviewHistory(response.data || []);
    } catch (error) {
      console.error('Failed to fetch review history:', error);
      setError('Failed to load review history');
      
      if (error.response?.status === 401) {
        toast.error('Please log in to view review history');
      } else {
        toast.error('Failed to load review history');
      }
    } finally {
      setHistoryLoading(false);
    }
  };

  const codeTemplates = {
    javascript: {
      'React Component': `import React, { useState, useEffect } from 'react';

const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, [userId]);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/users/' + userId);
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div className="user-profile">
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <img src={user.avatar} alt="Avatar" />
    </div>
  );
};

export default UserProfile;`,
      'API Function': `const fetchUserData = async (userId) => {
  const response = await fetch('https://api.example.com/users/' + userId);
  const data = await response.json();
  return data;
};

const processUserData = (users) => {
  let result = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].active == true) {
      result.push({
        id: users[i].id,
        name: users[i].firstName + ' ' + users[i].lastName,
        email: users[i].email
      });
    }
  }
  return result;
};`,
      'Algorithm': `function findDuplicates(arr) {
  var duplicates = [];
  for (var i = 0; i < arr.length; i++) {
    for (var j = i + 1; j < arr.length; j++) {
      if (arr[i] == arr[j]) {
        if (duplicates.indexOf(arr[i]) == -1) {
          duplicates.push(arr[i]);
        }
      }
    }
  }
  return duplicates;
}

function sortArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`
    },
    python: {
      'Flask API': `from flask import Flask, request, jsonify
import sqlite3

app = Flask(__name__)

@app.route('/users', methods=['GET'])
def get_users():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM users')
    users = cursor.fetchall()
    conn.close()
    
    result = []
    for user in users:
        result.append({
            'id': user[0],
            'name': user[1],
            'email': user[2]
        })
    
    return jsonify(result)

@app.route('/users', methods=['POST'])
def create_user():
    data = request.get_json()
    name = data['name']
    email = data['email']
    
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    cursor.execute('INSERT INTO users (name, email) VALUES (?, ?)', (name, email))
    conn.commit()
    conn.close()
    
    return jsonify({'message': 'User created successfully'})`,
      'Data Processing': `import pandas as pd
import numpy as np

def process_sales_data(file_path):
    df = pd.read_csv(file_path)
    
    # Clean data
    df = df.dropna()
    df['date'] = pd.to_datetime(df['date'])
    
    # Calculate metrics
    total_sales = df['amount'].sum()
    avg_sale = df['amount'].mean()
    
    # Group by month
    monthly_sales = df.groupby(df['date'].dt.month)['amount'].sum()
    
    return {
        'total_sales': total_sales,
        'average_sale': avg_sale,
        'monthly_breakdown': monthly_sales.to_dict()
    }

def find_top_customers(df, n=10):
    customer_totals = df.groupby('customer_id')['amount'].sum()
    top_customers = customer_totals.nlargest(n)
    return top_customers.to_dict()`,
      'Machine Learning': `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

def train_model(X, y):
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = LinearRegression()
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    
    return model, mse

def predict_price(model, features):
    prediction = model.predict([features])
    return prediction[0]`
    }
  };

  const handleAnalyzeCode = async () => {
    if (!code.trim()) {
      toast.error('Please enter some code to analyze');
      return;
    }

    if (!user?.id) {
      toast.error('Please log in to analyze code');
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

      console.log('Analyzing code:', { language, codeLength: code.length });
      
      const response = await axios.post(`${API}/code-review/analyze`, {
        code,
        language,
        user_id: user.id
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('Analysis response:', response.data);
      setAnalysis(response.data);
      fetchReviewHistory();
      toast.success('Code analysis completed!');
    } catch (error) {
      console.error('Failed to analyze code:', error);
      
      if (error.response?.status === 401) {
        toast.error('Authentication failed. Please log in again.');
      } else if (error.response?.status === 400) {
        toast.error('Invalid code format. Please check your input.');
      } else if (error.response?.data?.detail) {
        toast.error(`Error: ${error.response.data.detail}`);
      } else {
        toast.error('Failed to analyze code. Please try again.');
      }
    }
    setLoading(false);
  };

  const loadTemplate = (template) => {
    setCode(codeTemplates[language][template]);
    setSelectedTemplate(template);
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-400';
    if (score >= 80) return 'text-green-400';
    if (score >= 70) return 'text-blue-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBadge = (score) => {
    if (score >= 90) return { text: 'Excellent', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' };
    if (score >= 80) return { text: 'Good', color: 'bg-green-500/20 text-green-400 border-green-500/30' };
    if (score >= 70) return { text: 'Fair', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };
    if (score >= 60) return { text: 'Needs Work', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' };
    return { text: 'Poor', color: 'bg-red-500/20 text-red-400 border-red-500/30' };
  };

  return (
    <div className="min-h-screen p-6" data-testid="code-review-page">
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
              <h1 className="text-4xl font-bold text-white">AI Code Review & Pair Programming</h1>
              <p className="text-white/70">Get intelligent feedback and optimization suggestions for your code</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Code Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Language Selection & Templates */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Code className="w-5 h-5 text-blue-400" />
                  Code Editor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-4">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                  </select>
                  
                  <div className="flex gap-2">
                    {Object.keys(codeTemplates[language]).map((template) => (
                      <Button
                        key={template}
                        onClick={() => loadTemplate(template)}
                        variant="outline"
                        size="sm"
                        className={`border-white/30 text-white hover:bg-white/10 ${
                          selectedTemplate === template ? 'bg-blue-500/20 border-blue-500/50' : ''
                        }`}
                      >
                        {template}
                      </Button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Paste your code here or select a template above..."
                  className="w-full h-96 bg-gray-900 border border-white/20 rounded-lg p-4 text-white font-mono text-sm resize-none focus:outline-none focus:border-blue-500/50"
                />

                <div className="flex justify-between items-center mt-4">
                  <div className="text-white/60 text-sm">
                    Lines: {code.split('\n').length} | Characters: {code.length}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setCode('')}
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Clear
                    </Button>
                    <Button
                      onClick={handleAnalyzeCode}
                      disabled={loading || !code.trim()}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      {loading ? (
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Play className="w-4 h-4 mr-2" />
                      )}
                      {loading ? 'Analyzing...' : 'Analyze Code'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {analysis && (
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3">
                    <Eye className="w-5 h-5 text-green-400" />
                    AI Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Overall Score */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(analysis.overall_score)} mb-2`}>
                        {analysis.overall_score}%
                      </div>
                      <Badge className={`${getScoreBadge(analysis.overall_score).color} border`}>
                        {getScoreBadge(analysis.overall_score).text}
                      </Badge>
                      <p className="text-white/60 text-sm mt-2">Overall Quality</p>
                    </div>
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(analysis.security_score)} mb-2`}>
                        {analysis.security_score}%
                      </div>
                      <Shield className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <p className="text-white/60 text-sm">Security</p>
                    </div>
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(analysis.performance_score)} mb-2`}>
                        {analysis.performance_score}%
                      </div>
                      <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                      <p className="text-white/60 text-sm">Performance</p>
                    </div>
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(analysis.maintainability_score)} mb-2`}>
                        {analysis.maintainability_score}%
                      </div>
                      <Target className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-white/60 text-sm">Maintainability</p>
                    </div>
                  </div>

                  {/* Issues & Suggestions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Issues */}
                    <div>
                      <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <Bug className="w-5 h-5 text-red-400" />
                        Issues Found ({analysis.issues.length})
                      </h4>
                      <div className="space-y-3">
                        {analysis.issues.map((issue, index) => (
                          <div key={index} className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0">
                                {issue.severity === 'high' && <XCircle className="w-5 h-5 text-red-400" />}
                                {issue.severity === 'medium' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
                                {issue.severity === 'low' && <CheckCircle className="w-5 h-5 text-blue-400" />}
                              </div>
                              <div className="flex-1">
                                <p className="text-white font-medium">{issue.title}</p>
                                <p className="text-white/70 text-sm mt-1">{issue.description}</p>
                                {issue.line && (
                                  <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30 mt-2">
                                    Line {issue.line}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div>
                      <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-yellow-400" />
                        Improvement Suggestions ({analysis.suggestions.length})
                      </h4>
                      <div className="space-y-3">
                        {analysis.suggestions.map((suggestion, index) => (
                          <div key={index} className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                            <div className="flex items-start gap-3">
                              <TrendingUp className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-white font-medium">{suggestion.title}</p>
                                <p className="text-white/70 text-sm mt-1">{suggestion.description}</p>
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                                  {suggestion.category}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Best Practices */}
                  {analysis.best_practices && analysis.best_practices.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-blue-400" />
                        Best Practices Recommendations
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {analysis.best_practices.map((practice, index) => (
                          <div key={index} className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                            <p className="text-white text-sm">{practice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-lg">Review Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Total Reviews</span>
                    <span className="text-white font-semibold">{reviewHistory.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Average Score</span>
                    <span className="text-white font-semibold">
                      {reviewHistory.length > 0 
                        ? Math.round(reviewHistory.reduce((sum, r) => sum + r.overall_score, 0) / reviewHistory.length)
                        : 0}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Languages Used</span>
                    <span className="text-white font-semibold">
                      {new Set(reviewHistory.map(r => r.language)).size}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-400" />
                  Recent Reviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {historyLoading ? (
                    <div className="text-center py-4">
                      <RefreshCw className="w-6 h-6 text-white/60 mx-auto mb-2 animate-spin" />
                      <p className="text-white/60 text-sm">Loading reviews...</p>
                    </div>
                  ) : reviewHistory.length > 0 ? (
                    reviewHistory.slice(0, 5).map((review, index) => (
                      <div key={index} className="bg-white/5 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                            {review.language}
                          </Badge>
                          <span className={`text-sm font-semibold ${getScoreColor(review.overall_score)}`}>
                            {review.overall_score}%
                          </span>
                        </div>
                        <p className="text-white/70 text-sm">
                          {new Date(review.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-white/60 text-sm text-center py-4">
                      {error ? 'Failed to load reviews' : 'No reviews yet. Start by analyzing some code!'}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Debug Info (Development Only) */}
            {process.env.NODE_ENV === 'development' && (
              <Card className="glass-effect border-yellow-500/20 bg-yellow-500/5">
                <CardHeader>
                  <CardTitle className="text-yellow-400 text-sm flex items-center gap-2">
                    <Bug className="w-4 h-4" />
                    Debug Info
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-xs text-white/70">
                    <div>API URL: {API}</div>
                    <div>User ID: {user?.id || 'Not logged in'}</div>
                    <div>Token: {localStorage.getItem('token') ? 'Present' : 'Missing'}</div>
                    <div>History Loading: {historyLoading ? 'Yes' : 'No'}</div>
                    <div>Reviews Count: {reviewHistory.length}</div>
                    <div>Analysis: {analysis ? 'Present' : 'None'}</div>
                    {error && <div className="text-red-400">Error: {error}</div>}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  Pro Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-white/70 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <p>Use meaningful variable names for better readability</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <p>Add error handling for robust applications</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <p>Follow consistent code formatting standards</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <p>Optimize loops and avoid unnecessary computations</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeReview;