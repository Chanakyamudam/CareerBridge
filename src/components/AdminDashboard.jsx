import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, Users, FileText, MessageSquare, Code, Shield } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const [usersRes, analyticsRes] = await Promise.all([
        axios.get(`${API}/admin/users`),
        axios.get(`${API}/admin/analytics`)
      ]);
      setUsers(usersRes.data);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      toast.error('Failed to fetch admin data');
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" data-testid="admin-dashboard-page">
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
              <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                <Shield className="w-10 h-10" />
                Admin Panel
              </h1>
              <p className="text-white/70">Monitor platform usage and performance</p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-slide-in">
          <Card className="glass-effect border-white/20" data-testid="total-users-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-blue-500/20">
                  <Users className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">Total Users</p>
                  <p className="text-3xl font-bold text-white">{analytics?.total_users || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/20" data-testid="total-resumes-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-purple-500/20">
                  <FileText className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">Resume Reviews</p>
                  <p className="text-3xl font-bold text-white">{analytics?.total_resumes || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/20" data-testid="total-interviews-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-pink-500/20">
                  <MessageSquare className="w-8 h-8 text-pink-400" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">Mock Interviews</p>
                  <p className="text-3xl font-bold text-white">{analytics?.total_interviews || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/20" data-testid="total-coding-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-green-500/20">
                  <Code className="w-8 h-8 text-green-400" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">Coding Sessions</p>
                  <p className="text-3xl font-bold text-white">{analytics?.total_coding_sessions || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card className="glass-effect border-white/20 mb-8" data-testid="performance-metrics">
          <CardHeader>
            <CardTitle className="text-white">Platform Performance</CardTitle>
            <CardDescription className="text-white/70">Average scores and metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-white/70 text-sm mb-2">Avg Resume Score</p>
                <p className="text-3xl font-bold text-white">{analytics?.avg_resume_score || 0}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-white/70 text-sm mb-2">Active Users</p>
                <p className="text-3xl font-bold text-white">{users.filter(u => u.role === 'student').length}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-white/70 text-sm mb-2">Admin Users</p>
                <p className="text-3xl font-bold text-white">{users.filter(u => u.role === 'admin').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <Card className="glass-effect border-white/20" data-testid="users-list">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="w-5 h-5" />
              Registered Users
            </CardTitle>
            <CardDescription className="text-white/70">Manage platform users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left text-white/70 text-sm font-medium py-3 px-4">Name</th>
                    <th className="text-left text-white/70 text-sm font-medium py-3 px-4">Email</th>
                    <th className="text-left text-white/70 text-sm font-medium py-3 px-4">Role</th>
                    <th className="text-left text-white/70 text-sm font-medium py-3 px-4">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, idx) => (
                    <tr key={u.id} className="border-b border-white/10 hover:bg-white/5">
                      <td className="text-white py-3 px-4">{u.full_name}</td>
                      <td className="text-white/70 py-3 px-4">{u.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            u.role === 'admin'
                              ? 'bg-purple-500/20 text-purple-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="text-white/70 py-3 px-4">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
