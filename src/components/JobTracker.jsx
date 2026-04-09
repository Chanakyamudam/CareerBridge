import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Plus, 
  Building2, 
  Calendar, 
  DollarSign, 
  MapPin, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit,
  Trash2,
  ExternalLink,
  Search
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const JobTracker = ({ user }) => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [showJobSearch, setShowJobSearch] = useState(false);
  const [jobSearchResults, setJobSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [showCompanyDirectory, setShowCompanyDirectory] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    salary: '',
    status: 'applied',
    applicationDate: new Date().toISOString().split('T')[0],
    jobUrl: '',
    notes: ''
  });

  const statusColors = {
    applied: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    screening: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    interview: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    offer: 'bg-green-500/20 text-green-400 border-green-500/30',
    rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
    withdrawn: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  };

  const statusIcons = {
    applied: <Clock className="w-4 h-4" />,
    screening: <AlertCircle className="w-4 h-4" />,
    interview: <Calendar className="w-4 h-4" />,
    offer: <CheckCircle className="w-4 h-4" />,
    rejected: <XCircle className="w-4 h-4" />,
    withdrawn: <XCircle className="w-4 h-4" />
  };

  useEffect(() => {
    fetchApplications();
    fetchCompanies();
  }, []);



  const fetchApplications = async () => {
    try {
      const response = await axios.get(`${API}/job-tracker/applications`);
      setApplications(response.data);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
      toast.error('Failed to load applications');
    }
    setLoading(false);
  };

  const fetchCompanies = async () => {
    try {
      const response = await axios.get(`${API}/job-tracker/companies`);
      setCompanies(response.data.companies);
    } catch (error) {
      console.error('Failed to fetch companies:', error);
    }
  };

  const fetchCompanyDetails = async (companyName) => {
    try {
      const response = await axios.get(`${API}/job-tracker/companies/${encodeURIComponent(companyName)}`);
      setSelectedCompany(response.data);
    } catch (error) {
      console.error('Failed to fetch company details:', error);
      toast.error('Failed to load company details');
    }
  };

  const searchJobs = async () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a job title or keyword');
      return;
    }

    setSearchLoading(true);
    try {
      console.log('🔍 Searching for jobs:', { query: searchQuery, location: searchLocation });
      
      const response = await axios.post(`${API}/job-tracker/search-jobs`, {
        query: searchQuery,
        location: searchLocation,
        page: 1
      });
      
      console.log('📊 Search response:', response.data);
      
      const jobs = response.data.jobs || [];
      setJobSearchResults(jobs);
      
      if (!showJobSearch) {
        setShowJobSearch(true);
      }
      
      const totalFound = response.data.total_found || jobs.length;
      const sources = response.data.sources || ['Job Search'];
      
      if (jobs.length > 0) {
        toast.success(`🎉 Found ${totalFound} jobs from ${sources.join(', ')}`);
      } else {
        toast.info('No jobs found. Try different keywords or location.');
      }
      
    } catch (error) {
      console.error('❌ Job search error:', error);
      toast.error(`Search failed: ${error.response?.data?.detail || error.message}`);
      
      // Show search section even if there's an error
      if (!showJobSearch) {
        setShowJobSearch(true);
      }
    }
    setSearchLoading(false);
  };

  const saveJobFromSearch = async (job) => {
    try {
      await axios.post(`${API}/job-tracker/save-job`, job);
      toast.success('Job saved to your applications!');
      fetchApplications();
    } catch (error) {
      console.error('Save job error:', error);
      toast.error('Failed to save job');
    }
  };





  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingApp) {
        await axios.put(`${API}/job-tracker/applications/${editingApp.id}`, formData);
        toast.success('Application updated successfully');
      } else {
        await axios.post(`${API}/job-tracker/applications`, {
          ...formData,
          user_id: user.id
        });
        toast.success('Application added successfully');
      }
      
      setShowAddForm(false);
      setEditingApp(null);
      setFormData({
        company: '',
        position: '',
        location: '',
        salary: '',
        status: 'applied',
        applicationDate: new Date().toISOString().split('T')[0],
        jobUrl: '',
        notes: ''
      });
      fetchApplications();
    } catch (error) {
      toast.error('Failed to save application');
    }
  };

  const handleEdit = (app) => {
    setEditingApp(app);
    setFormData({
      company: app.company,
      position: app.position,
      location: app.location || '',
      salary: app.salary || '',
      status: app.status,
      applicationDate: app.application_date?.split('T')[0] || '',
      jobUrl: app.job_url || '',
      notes: app.notes || ''
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await axios.delete(`${API}/job-tracker/applications/${id}`);
        toast.success('Application deleted');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  const getStatusStats = () => {
    const stats = applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {});
    return stats;
  };

  const stats = getStatusStats();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" data-testid="job-tracker-page">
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
              <h1 className="text-4xl font-bold text-white">Job Application Tracker</h1>
              <p className="text-white/70">Manage your job applications and track progress</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowJobSearch(!showJobSearch)}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <Search className="w-4 h-4 mr-2" />
              Search Jobs
            </Button>
            <Button
              onClick={() => setShowCompanyDirectory(!showCompanyDirectory)}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <Building2 className="w-4 h-4 mr-2" />
              Company Directory
            </Button>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Application
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          {Object.entries({
            applied: 'Applied',
            screening: 'Screening',
            interview: 'Interview',
            offer: 'Offers',
            rejected: 'Rejected',
            withdrawn: 'Withdrawn'
          }).map(([status, label]) => (
            <Card key={status} className="glass-effect border-white/20">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  {statusIcons[status]}
                  <div>
                    <p className="text-white/70 text-xs">{label}</p>
                    <p className="text-white text-xl font-bold">{stats[status] || 0}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Live Job Search */}
        {showJobSearch && (
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Search className="w-5 h-5" />
                Live Job Search
              </CardTitle>
              <CardDescription className="text-white/70">
                Search for jobs from multiple sources
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="md:col-span-2">
                  <Input
                    placeholder="Job title, keywords, or company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white/10 border-white/20 text-white"
                    onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
                  />
                </div>
                <div>
                  <Input
                    placeholder="Location (optional)"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="bg-white/10 border-white/20 text-white"
                    onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
                  />
                </div>
              </div>
              
              <div className="flex gap-2 mb-6">
                <Button
                  onClick={searchJobs}
                  disabled={searchLoading}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  {searchLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <Search className="w-4 h-4 mr-2" />
                  )}
                  Search Jobs
                </Button>
                <Button
                  onClick={() => {
                    setSearchQuery('Software Engineer');
                    setSearchLocation('Remote');
                  }}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Try "Software Engineer"
                </Button>
              </div>

              {/* Search Results */}
              {jobSearchResults.length > 0 && (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  <h4 className="text-white font-semibold">Search Results ({jobSearchResults.length} jobs found)</h4>
                  {jobSearchResults.map((job) => (
                    <Card key={job.id} className="bg-white/5 border-white/10">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h5 className="text-white font-semibold">{job.title}</h5>
                              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                                {job.source}
                              </Badge>
                              {job.is_remote && (
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                                  Remote
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-white/70 text-sm mb-2">
                              <div className="flex items-center gap-1">
                                <Building2 className="w-4 h-4" />
                                {job.company}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                              </div>
                              <div className="flex items-center gap-1">
                                <DollarSign className="w-4 h-4" />
                                ${job.salary_min?.toLocaleString()} - ${job.salary_max?.toLocaleString()}
                              </div>
                            </div>
                            <p className="text-white/60 text-sm line-clamp-2">{job.description}</p>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <div className="text-right">
                              <div className="flex items-center gap-1 text-yellow-400 text-sm">
                                <Star className="w-3 h-3" />
                                {job.relevance_score}%
                              </div>
                              <p className="text-white/60 text-xs">relevance</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => saveJobFromSearch(job)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            Save Job
                          </Button>
                          <Button
                            onClick={() => window.open(job.application_url, '_blank')}
                            size="sm"
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10"
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            Apply Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Company Directory */}
        {showCompanyDirectory && (
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Company Career Pages Directory
              </CardTitle>
              <CardDescription className="text-white/70">
                Direct links to {companies.length} top companies' career pages
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedCompany ? (
                // Company Details View
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <Button
                      onClick={() => setSelectedCompany(null)}
                      variant="outline"
                      size="sm"
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Directory
                    </Button>
                    <div className="flex items-center gap-3">
                      <img 
                        src={selectedCompany.logo} 
                        alt={selectedCompany.name}
                        className="w-12 h-12 rounded-lg"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${selectedCompany.name}&background=6366f1&color=fff`;
                        }}
                      />
                      <div>
                        <h3 className="text-white text-xl font-bold">{selectedCompany.name}</h3>
                        <p className="text-white/70">{selectedCompany.industry} • {selectedCompany.size} employees</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-white font-semibold mb-3">Company Info</h4>
                      <div className="space-y-2 text-white/70">
                        <p><strong>Description:</strong> {selectedCompany.description}</p>
                        <p><strong>Industry:</strong> {selectedCompany.industry}</p>
                        <p><strong>Size:</strong> {selectedCompany.size} employees</p>
                        <p><strong>Locations:</strong> {selectedCompany.locations.join(', ')}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-white font-semibold mb-3">Your Applications</h4>
                      {selectedCompany.application_count > 0 ? (
                        <div className="space-y-2">
                          <p className="text-green-400">You have {selectedCompany.application_count} application(s) with {selectedCompany.name}</p>
                          {selectedCompany.user_applications.map((app, index) => (
                            <div key={index} className="bg-white/5 p-3 rounded-lg">
                              <p className="text-white font-medium">{app.position}</p>
                              <p className="text-white/60 text-sm">Status: {app.status}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-white/60">No applications yet with this company</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button
                      onClick={() => window.open(selectedCompany.careers_url, '_blank')}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Career Page
                    </Button>
                    <Button
                      onClick={() => {
                        setFormData({
                          ...formData,
                          company: selectedCompany.name
                        });
                        setShowAddForm(true);
                        setSelectedCompany(null);
                        setShowCompanyDirectory(false);
                      }}
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Application
                    </Button>
                  </div>
                </div>
              ) : (
                // Company Directory Grid
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                  {companies.map((company) => (
                    <Card 
                      key={company.name} 
                      className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                      onClick={() => fetchCompanyDetails(company.name)}
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3 mb-3">
                          <img 
                            src={company.logo} 
                            alt={company.name}
                            className="w-10 h-10 rounded-lg"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${company.name}&background=6366f1&color=fff`;
                            }}
                          />
                          <div className="flex-1">
                            <h4 className="text-white font-semibold text-sm">{company.name}</h4>
                            <p className="text-white/60 text-xs">{company.industry}</p>
                          </div>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                            {company.size}
                          </Badge>
                        </div>
                        
                        <p className="text-white/70 text-xs mb-3 line-clamp-2">{company.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-white/60 text-xs">
                            <MapPin className="w-3 h-3" />
                            {company.locations[0]}
                            {company.locations.length > 1 && ` +${company.locations.length - 1}`}
                          </div>
                          <Button
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(company.careers_url, '_blank');
                            }}
                            size="sm"
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10 text-xs h-6"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Add/Edit Form */}
        {showAddForm && (
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white">
                {editingApp ? 'Edit Application' : 'Add New Application'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Company *</Label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-white">Position *</Label>
                  <Input
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-white">Location</Label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="e.g., San Francisco, CA"
                  />
                </div>
                <div>
                  <Label className="text-white">Salary Range</Label>
                  <Input
                    value={formData.salary}
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="e.g., $80k - $120k"
                  />
                </div>
                <div>
                  <Label className="text-white">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="screening">Screening</SelectItem>
                      <SelectItem value="interview">Interview</SelectItem>
                      <SelectItem value="offer">Offer</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="withdrawn">Withdrawn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-white">Application Date</Label>
                  <Input
                    type="date"
                    value={formData.applicationDate}
                    onChange={(e) => setFormData({...formData, applicationDate: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label className="text-white">Job URL</Label>
                  <Input
                    value={formData.jobUrl}
                    onChange={(e) => setFormData({...formData, jobUrl: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="https://..."
                  />
                </div>
                <div className="md:col-span-2">
                  <Label className="text-white">Notes</Label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50"
                    rows="3"
                    placeholder="Interview feedback, next steps, etc."
                  />
                </div>
                <div className="md:col-span-2 flex gap-2">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700">
                    {editingApp ? 'Update' : 'Add'} Application
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingApp(null);
                    }}
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Applications List */}
        <div className="space-y-4">
          {applications.length === 0 ? (
            <Card className="glass-effect border-white/20 h-64 flex items-center justify-center">
              <CardContent className="text-center">
                <Building2 className="w-16 h-16 text-white/50 mx-auto mb-4" />
                <p className="text-white/70 text-lg mb-2">No applications yet</p>
                <p className="text-white/50 text-sm mb-4">Add your first job application to get started</p>
                <Button
                  onClick={() => setShowAddForm(true)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Application
                </Button>
              </CardContent>
            </Card>
          ) : (
            applications.map((app) => (
              <Card key={app.id} className="glass-effect border-white/20 hover:border-white/30 transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-white text-xl font-semibold">{app.position}</h3>
                        <Badge className={`${statusColors[app.status]} border`}>
                          {statusIcons[app.status]}
                          <span className="ml-1 capitalize">{app.status}</span>
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-white/70 text-sm mb-3">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {app.company}
                        </div>
                        {app.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {app.location}
                          </div>
                        )}
                        {app.salary && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {app.salary}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(app.application_date).toLocaleDateString()}
                        </div>
                      </div>
                      {app.notes && (
                        <p className="text-white/60 text-sm">{app.notes}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {app.job_url && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(app.job_url, '_blank')}
                          className="border-white/30 text-white hover:bg-white/10"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(app)}
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(app.id)}
                        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>


      </div>
    </div>
  );
};

export default JobTracker;