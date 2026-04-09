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
  TrendingUp, 
  Target, 
  BookOpen, 
  Award,
  MapPin,
  DollarSign,
  Clock,
  Users,
  Star,
  ChevronRight,
  Lightbulb
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CareerPath = ({ user }) => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [currentPath, setCurrentPath] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);

  useEffect(() => {
    fetchCareerRecommendations();
  }, []);

  const fetchCareerRecommendations = async () => {
    try {
      const response = await axios.get(`${API}/career-path/recommendations`);
      setRecommendations(response.data.recommendations);
      setCurrentPath(response.data.current_path);
    } catch (error) {
      console.error('Failed to fetch career recommendations:', error);
      toast.error('Failed to load career recommendations');
    }
    setLoading(false);
  };

  const careerPaths = [
    {
      id: 'frontend',
      title: 'Frontend Developer',
      description: 'Build user interfaces and web experiences',
      level: 'Intermediate',
      salary: '$70k - $120k',
      growth: '+15%',
      skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
      companies: ['Google', 'Meta', 'Netflix', 'Airbnb'],
      timeToComplete: '6-12 months',
      progress: 65,
      nextSteps: [
        'Master React Hooks and Context',
        'Learn TypeScript fundamentals',
        'Build responsive designs',
        'Practice with state management'
      ],
      roadmap: {
        phases: [
          {
            title: 'Foundation Phase',
            duration: '2-3 months',
            description: 'Master the fundamentals of web development',
            milestones: [
              {
                title: 'HTML & CSS Mastery',
                skills: ['Semantic HTML5', 'CSS Grid & Flexbox', 'Responsive Design', 'CSS Animations'],
                projects: ['Personal Portfolio Website', 'Responsive Landing Page'],
                assessments: ['HTML/CSS Fundamentals', 'Responsive Design Challenge'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'JavaScript Fundamentals',
                skills: ['ES6+ Syntax', 'DOM Manipulation', 'Event Handling', 'Async Programming'],
                projects: ['Interactive Calculator', 'Todo List App', 'Weather Dashboard'],
                assessments: ['JavaScript Basics', 'DOM Manipulation Test'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Version Control & Tools',
                skills: ['Git & GitHub', 'VS Code', 'Browser DevTools', 'Package Managers'],
                projects: ['Collaborative Project on GitHub', 'Open Source Contribution'],
                assessments: ['Git Workflow Assessment'],
                timeframe: '1-2 weeks'
              }
            ]
          },
          {
            title: 'Framework Specialization',
            duration: '3-4 months',
            description: 'Deep dive into React and modern frontend frameworks',
            milestones: [
              {
                title: 'React Fundamentals',
                skills: ['Components & JSX', 'Props & State', 'Event Handling', 'Conditional Rendering'],
                projects: ['React Todo App', 'Movie Search App', 'Shopping Cart'],
                assessments: ['React Basics', 'Component Architecture'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Advanced React',
                skills: ['Hooks (useState, useEffect, useContext)', 'Custom Hooks', 'React Router', 'Form Handling'],
                projects: ['Multi-page React App', 'User Authentication System', 'Real-time Chat App'],
                assessments: ['React Hooks Mastery', 'Routing & Navigation'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'State Management',
                skills: ['Context API', 'Redux Toolkit', 'Zustand', 'State Patterns'],
                projects: ['E-commerce Platform', 'Social Media Dashboard'],
                assessments: ['State Management Patterns'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'Professional Development',
            duration: '2-3 months',
            description: 'Industry-standard practices and advanced concepts',
            milestones: [
              {
                title: 'TypeScript Integration',
                skills: ['TypeScript Basics', 'Type Definitions', 'Generic Types', 'React with TypeScript'],
                projects: ['TypeScript React App', 'Type-safe API Integration'],
                assessments: ['TypeScript Proficiency'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Testing & Quality',
                skills: ['Jest', 'React Testing Library', 'Unit Testing', 'Integration Testing'],
                projects: ['Fully Tested React Application', 'TDD Project'],
                assessments: ['Testing Best Practices'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Performance & Deployment',
                skills: ['Performance Optimization', 'Bundle Analysis', 'CI/CD', 'Deployment Strategies'],
                projects: ['Optimized Production App', 'Automated Deployment Pipeline'],
                assessments: ['Performance Optimization', 'Deployment Mastery'],
                timeframe: '2-3 weeks'
              }
            ]
          },
          {
            title: 'Specialization & Career',
            duration: '1-2 months',
            description: 'Choose specialization and prepare for job market',
            milestones: [
              {
                title: 'Advanced Specialization',
                skills: ['Next.js/Gatsby', 'PWA Development', 'Micro-frontends', 'Advanced CSS'],
                projects: ['Full-stack Next.js App', 'Progressive Web App'],
                assessments: ['Framework Specialization'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Portfolio & Job Prep',
                skills: ['Portfolio Development', 'Technical Interviews', 'System Design', 'Soft Skills'],
                projects: ['Professional Portfolio', 'Capstone Project'],
                assessments: ['Technical Interview Prep', 'System Design Basics'],
                timeframe: '2-3 weeks'
              }
            ]
          }
        ],
        careerLevels: [
          {
            title: 'Junior Frontend Developer',
            salary: '$50k - $70k',
            experience: '0-2 years',
            responsibilities: ['Build UI components', 'Implement designs', 'Fix bugs', 'Learn from seniors'],
            skills: ['HTML/CSS', 'JavaScript', 'React basics', 'Git']
          },
          {
            title: 'Frontend Developer',
            salary: '$70k - $95k',
            experience: '2-4 years',
            responsibilities: ['Lead feature development', 'Code reviews', 'Mentor juniors', 'Architecture decisions'],
            skills: ['Advanced React', 'TypeScript', 'Testing', 'Performance optimization']
          },
          {
            title: 'Senior Frontend Developer',
            salary: '$95k - $130k',
            experience: '4-7 years',
            responsibilities: ['System architecture', 'Technical leadership', 'Cross-team collaboration', 'Strategic planning'],
            skills: ['System design', 'Leadership', 'Multiple frameworks', 'Performance expertise']
          },
          {
            title: 'Frontend Architect / Lead',
            salary: '$130k - $180k',
            experience: '7+ years',
            responsibilities: ['Technical strategy', 'Team leadership', 'Architecture decisions', 'Technology evaluation'],
            skills: ['Architecture patterns', 'Team management', 'Business acumen', 'Innovation leadership']
          }
        ]
      }
    },
    {
      id: 'backend',
      title: 'Backend Developer',
      description: 'Design and build server-side applications',
      level: 'Intermediate',
      salary: '$80k - $130k',
      growth: '+18%',
      skills: ['Python', 'Node.js', 'Databases', 'APIs'],
      companies: ['Amazon', 'Microsoft', 'Uber', 'Stripe'],
      timeToComplete: '8-14 months',
      progress: 45,
      nextSteps: [
        'Learn database design patterns',
        'Master API development',
        'Understand microservices',
        'Practice system architecture'
      ],
      roadmap: {
        phases: [
          {
            title: 'Programming Fundamentals',
            duration: '3-4 months',
            description: 'Master core programming concepts and languages',
            milestones: [
              {
                title: 'Language Mastery (Python/Node.js)',
                skills: ['Python/JavaScript Syntax', 'Data Structures', 'Algorithms', 'OOP Concepts'],
                projects: ['CLI Calculator', 'File Processing Tool', 'Data Analysis Script'],
                assessments: ['Programming Fundamentals', 'Algorithm Challenges'],
                timeframe: '6-8 weeks'
              },
              {
                title: 'Database Fundamentals',
                skills: ['SQL Basics', 'Database Design', 'CRUD Operations', 'Relationships'],
                projects: ['Library Management System', 'Inventory Database'],
                assessments: ['SQL Proficiency', 'Database Design'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Web Server Basics',
                skills: ['HTTP Protocol', 'REST APIs', 'JSON', 'Server Architecture'],
                projects: ['Simple REST API', 'CRUD Web Service'],
                assessments: ['API Development Basics'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'Framework & API Development',
            duration: '3-4 months',
            description: 'Build robust APIs and web services',
            milestones: [
              {
                title: 'Framework Mastery',
                skills: ['Django/Flask or Express.js', 'Routing', 'Middleware', 'Authentication'],
                projects: ['Blog API', 'User Management System', 'E-commerce Backend'],
                assessments: ['Framework Proficiency', 'Authentication Systems'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Advanced Database Operations',
                skills: ['Complex Queries', 'Indexing', 'Transactions', 'NoSQL Databases'],
                projects: ['Analytics Dashboard API', 'Real-time Data Service'],
                assessments: ['Advanced Database Operations', 'NoSQL Proficiency'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'API Design & Documentation',
                skills: ['RESTful Design', 'API Versioning', 'Documentation', 'Error Handling'],
                projects: ['Public API with Documentation', 'Versioned API System'],
                assessments: ['API Design Patterns', 'Documentation Standards'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'System Architecture & Scale',
            duration: '2-3 months',
            description: 'Learn to build scalable and maintainable systems',
            milestones: [
              {
                title: 'Microservices Architecture',
                skills: ['Service Design', 'Inter-service Communication', 'API Gateway', 'Service Discovery'],
                projects: ['Microservices E-commerce Platform', 'Distributed Chat System'],
                assessments: ['Microservices Design', 'Distributed Systems'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Performance & Caching',
                skills: ['Query Optimization', 'Caching Strategies', 'Load Balancing', 'Performance Monitoring'],
                projects: ['High-Performance API', 'Caching Implementation'],
                assessments: ['Performance Optimization', 'Caching Strategies'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Security & Best Practices',
                skills: ['Authentication/Authorization', 'Data Validation', 'Security Headers', 'OWASP Guidelines'],
                projects: ['Secure Banking API', 'OAuth Implementation'],
                assessments: ['Security Best Practices', 'Secure Coding'],
                timeframe: '2-3 weeks'
              }
            ]
          },
          {
            title: 'DevOps & Production',
            duration: '2-3 months',
            description: 'Deploy and maintain production systems',
            milestones: [
              {
                title: 'Containerization & Deployment',
                skills: ['Docker', 'Container Orchestration', 'CI/CD Pipelines', 'Cloud Platforms'],
                projects: ['Dockerized Application', 'Automated Deployment Pipeline'],
                assessments: ['Containerization Mastery', 'Deployment Strategies'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Monitoring & Maintenance',
                skills: ['Logging', 'Monitoring', 'Error Tracking', 'Performance Metrics'],
                projects: ['Production Monitoring Setup', 'Error Tracking System'],
                assessments: ['Production Operations', 'Monitoring Systems'],
                timeframe: '2-3 weeks'
              }
            ]
          }
        ],
        careerLevels: [
          {
            title: 'Junior Backend Developer',
            salary: '$55k - $75k',
            experience: '0-2 years',
            responsibilities: ['Implement features', 'Write unit tests', 'Fix bugs', 'Learn system architecture'],
            skills: ['Python/Node.js', 'SQL', 'REST APIs', 'Git']
          },
          {
            title: 'Backend Developer',
            salary: '$75k - $105k',
            experience: '2-4 years',
            responsibilities: ['Design APIs', 'Database optimization', 'Code reviews', 'System integration'],
            skills: ['Advanced frameworks', 'Database design', 'Caching', 'Security']
          },
          {
            title: 'Senior Backend Developer',
            salary: '$105k - $140k',
            experience: '4-7 years',
            responsibilities: ['System architecture', 'Performance optimization', 'Team mentoring', 'Technical decisions'],
            skills: ['Microservices', 'System design', 'Leadership', 'Cloud platforms']
          },
          {
            title: 'Backend Architect / Principal Engineer',
            salary: '$140k - $200k',
            experience: '7+ years',
            responsibilities: ['Technical strategy', 'Architecture decisions', 'Cross-team leadership', 'Innovation'],
            skills: ['Distributed systems', 'Strategic thinking', 'Team leadership', 'Business alignment']
          }
        ]
      }
    },
    {
      id: 'fullstack',
      title: 'Full Stack Developer',
      description: 'Work on both frontend and backend systems',
      level: 'Advanced',
      salary: '$90k - $150k',
      growth: '+22%',
      skills: ['React', 'Node.js', 'Databases', 'DevOps'],
      companies: ['Shopify', 'GitHub', 'Atlassian', 'Slack'],
      timeToComplete: '12-18 months',
      progress: 30,
      nextSteps: [
        'Combine frontend and backend skills',
        'Learn DevOps fundamentals',
        'Practice full-stack projects',
        'Understand deployment strategies'
      ],
      roadmap: {
        phases: [
          {
            title: 'Frontend Foundation',
            duration: '4-5 months',
            description: 'Master modern frontend development',
            milestones: [
              {
                title: 'Core Web Technologies',
                skills: ['HTML5/CSS3', 'JavaScript ES6+', 'Responsive Design', 'Browser APIs'],
                projects: ['Portfolio Website', 'Interactive Dashboard', 'Mobile-First App'],
                assessments: ['Web Fundamentals', 'JavaScript Proficiency'],
                timeframe: '6-7 weeks'
              },
              {
                title: 'React Ecosystem',
                skills: ['React/Hooks', 'State Management', 'React Router', 'Component Libraries'],
                projects: ['SPA Application', 'E-commerce Frontend', 'Real-time Dashboard'],
                assessments: ['React Mastery', 'State Management'],
                timeframe: '7-8 weeks'
              },
              {
                title: 'Frontend Tooling',
                skills: ['Build Tools', 'Testing', 'TypeScript', 'Performance Optimization'],
                projects: ['Optimized Production App', 'TypeScript Migration'],
                assessments: ['Frontend Tooling', 'Performance Optimization'],
                timeframe: '4-5 weeks'
              }
            ]
          },
          {
            title: 'Backend Development',
            duration: '4-5 months',
            description: 'Build robust server-side applications',
            milestones: [
              {
                title: 'Server-Side Programming',
                skills: ['Node.js/Python', 'Express/FastAPI', 'RESTful APIs', 'Authentication'],
                projects: ['REST API Service', 'Authentication System', 'CRUD Application'],
                assessments: ['Backend Fundamentals', 'API Development'],
                timeframe: '6-7 weeks'
              },
              {
                title: 'Database Management',
                skills: ['SQL/NoSQL', 'Database Design', 'ORM/ODM', 'Data Modeling'],
                projects: ['Database-Driven App', 'Data Migration Tool', 'Analytics Backend'],
                assessments: ['Database Design', 'Data Management'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Advanced Backend Concepts',
                skills: ['Microservices', 'Message Queues', 'Caching', 'Security'],
                projects: ['Microservices Architecture', 'Real-time System', 'Secure API'],
                assessments: ['System Architecture', 'Security Implementation'],
                timeframe: '5-6 weeks'
              }
            ]
          },
          {
            title: 'Full Stack Integration',
            duration: '3-4 months',
            description: 'Combine frontend and backend into complete applications',
            milestones: [
              {
                title: 'End-to-End Development',
                skills: ['Full Stack Architecture', 'API Integration', 'State Synchronization', 'Error Handling'],
                projects: ['Social Media Platform', 'Project Management Tool', 'E-learning Platform'],
                assessments: ['Full Stack Development', 'System Integration'],
                timeframe: '6-7 weeks'
              },
              {
                title: 'DevOps & Deployment',
                skills: ['Docker', 'CI/CD', 'Cloud Deployment', 'Monitoring'],
                projects: ['Containerized Full Stack App', 'Automated Deployment Pipeline'],
                assessments: ['DevOps Practices', 'Cloud Deployment'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Production & Scaling',
                skills: ['Performance Optimization', 'Load Balancing', 'Monitoring', 'Maintenance'],
                projects: ['Scalable Production App', 'Performance Monitoring Setup'],
                assessments: ['Production Operations', 'Scalability Design'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'Specialization & Leadership',
            duration: '2-3 months',
            description: 'Develop expertise and leadership skills',
            milestones: [
              {
                title: 'Technical Leadership',
                skills: ['Architecture Design', 'Code Reviews', 'Mentoring', 'Technical Documentation'],
                projects: ['Team Lead Project', 'Architecture Documentation', 'Mentoring Program'],
                assessments: ['Technical Leadership', 'Architecture Design'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Business & Product Skills',
                skills: ['Product Development', 'Stakeholder Communication', 'Project Management', 'Business Logic'],
                projects: ['Product Feature Development', 'Cross-functional Project'],
                assessments: ['Product Development', 'Business Communication'],
                timeframe: '3-4 weeks'
              }
            ]
          }
        ],
        careerLevels: [
          {
            title: 'Junior Full Stack Developer',
            salary: '$60k - $80k',
            experience: '0-2 years',
            responsibilities: ['Feature development', 'Bug fixes', 'Learning both stacks', 'Code maintenance'],
            skills: ['Basic frontend/backend', 'Version control', 'Testing basics', 'Documentation']
          },
          {
            title: 'Full Stack Developer',
            salary: '$80k - $110k',
            experience: '2-4 years',
            responsibilities: ['End-to-end feature development', 'Architecture decisions', 'Code reviews', 'Integration work'],
            skills: ['Advanced frameworks', 'Database design', 'API development', 'DevOps basics']
          },
          {
            title: 'Senior Full Stack Developer',
            salary: '$110k - $145k',
            experience: '4-7 years',
            responsibilities: ['System architecture', 'Technical leadership', 'Cross-team collaboration', 'Performance optimization'],
            skills: ['System design', 'Leadership', 'Multiple technologies', 'Business understanding']
          },
          {
            title: 'Full Stack Architect / Tech Lead',
            salary: '$145k - $200k',
            experience: '7+ years',
            responsibilities: ['Technical strategy', 'Team leadership', 'Product architecture', 'Innovation leadership'],
            skills: ['Strategic thinking', 'Team management', 'Product development', 'Technology evaluation']
          }
        ]
      }
    },
    {
      id: 'data-science',
      title: 'Data Scientist',
      description: 'Analyze data and build machine learning models',
      level: 'Advanced',
      salary: '$95k - $160k',
      growth: '+25%',
      skills: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
      companies: ['Netflix', 'Tesla', 'NVIDIA', 'Spotify'],
      timeToComplete: '10-16 months',
      progress: 20,
      nextSteps: [
        'Master Python for data analysis',
        'Learn machine learning algorithms',
        'Practice with real datasets',
        'Build ML projects portfolio'
      ],
      roadmap: {
        phases: [
          {
            title: 'Mathematical & Statistical Foundation',
            duration: '3-4 months',
            description: 'Build strong mathematical and statistical foundation',
            milestones: [
              {
                title: 'Statistics & Probability',
                skills: ['Descriptive Statistics', 'Probability Theory', 'Hypothesis Testing', 'Statistical Inference'],
                projects: ['Statistical Analysis Report', 'A/B Testing Framework', 'Survey Data Analysis'],
                assessments: ['Statistics Fundamentals', 'Probability Theory'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Linear Algebra & Calculus',
                skills: ['Matrix Operations', 'Eigenvalues/Eigenvectors', 'Derivatives', 'Optimization'],
                projects: ['Mathematical Modeling Project', 'Optimization Algorithm Implementation'],
                assessments: ['Linear Algebra', 'Calculus Applications'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Python for Data Science',
                skills: ['NumPy', 'Pandas', 'Matplotlib/Seaborn', 'Jupyter Notebooks'],
                projects: ['Data Cleaning Pipeline', 'Exploratory Data Analysis', 'Visualization Dashboard'],
                assessments: ['Python Data Science Stack', 'Data Manipulation'],
                timeframe: '4-5 weeks'
              }
            ]
          },
          {
            title: 'Data Analysis & Visualization',
            duration: '3-4 months',
            description: 'Master data analysis and visualization techniques',
            milestones: [
              {
                title: 'Exploratory Data Analysis',
                skills: ['Data Profiling', 'Pattern Recognition', 'Outlier Detection', 'Feature Engineering'],
                projects: ['Customer Segmentation Analysis', 'Sales Trend Analysis', 'Market Research Study'],
                assessments: ['EDA Techniques', 'Feature Engineering'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Advanced Visualization',
                skills: ['Interactive Dashboards', 'Statistical Plots', 'Geospatial Visualization', 'Storytelling with Data'],
                projects: ['Interactive Business Dashboard', 'Geographic Analysis Tool', 'Data Story Presentation'],
                assessments: ['Data Visualization', 'Dashboard Development'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Database & Big Data',
                skills: ['SQL Advanced', 'NoSQL Databases', 'Data Warehousing', 'ETL Processes'],
                projects: ['Data Warehouse Design', 'ETL Pipeline', 'Big Data Processing'],
                assessments: ['Database Management', 'Big Data Technologies'],
                timeframe: '4-5 weeks'
              }
            ]
          },
          {
            title: 'Machine Learning',
            duration: '4-5 months',
            description: 'Build and deploy machine learning models',
            milestones: [
              {
                title: 'Supervised Learning',
                skills: ['Regression', 'Classification', 'Model Evaluation', 'Cross-Validation'],
                projects: ['Predictive Pricing Model', 'Customer Churn Prediction', 'Recommendation System'],
                assessments: ['Supervised Learning', 'Model Evaluation'],
                timeframe: '6-7 weeks'
              },
              {
                title: 'Unsupervised Learning',
                skills: ['Clustering', 'Dimensionality Reduction', 'Association Rules', 'Anomaly Detection'],
                projects: ['Customer Segmentation', 'Fraud Detection System', 'Market Basket Analysis'],
                assessments: ['Unsupervised Learning', 'Clustering Techniques'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Advanced ML & Deep Learning',
                skills: ['Neural Networks', 'Deep Learning', 'NLP', 'Computer Vision'],
                projects: ['Image Classification Model', 'Text Analysis System', 'Time Series Forecasting'],
                assessments: ['Deep Learning', 'Specialized ML Applications'],
                timeframe: '6-7 weeks'
              }
            ]
          },
          {
            title: 'Production & Specialization',
            duration: '2-3 months',
            description: 'Deploy models and develop domain expertise',
            milestones: [
              {
                title: 'MLOps & Model Deployment',
                skills: ['Model Deployment', 'Model Monitoring', 'A/B Testing', 'CI/CD for ML'],
                projects: ['Production ML Pipeline', 'Model Monitoring System', 'Automated Retraining'],
                assessments: ['MLOps Practices', 'Model Deployment'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Domain Specialization',
                skills: ['Business Understanding', 'Domain Knowledge', 'Communication', 'Project Management'],
                projects: ['End-to-End Business Solution', 'Stakeholder Presentation', 'ROI Analysis'],
                assessments: ['Business Communication', 'Project Leadership'],
                timeframe: '3-4 weeks'
              }
            ]
          }
        ],
        careerLevels: [
          {
            title: 'Junior Data Scientist',
            salary: '$65k - $85k',
            experience: '0-2 years',
            responsibilities: ['Data cleaning', 'Basic analysis', 'Model implementation', 'Report generation'],
            skills: ['Python/R', 'SQL', 'Statistics', 'Basic ML']
          },
          {
            title: 'Data Scientist',
            salary: '$85k - $120k',
            experience: '2-4 years',
            responsibilities: ['Model development', 'Feature engineering', 'Stakeholder communication', 'Project ownership'],
            skills: ['Advanced ML', 'Deep learning', 'Big data tools', 'Business acumen']
          },
          {
            title: 'Senior Data Scientist',
            salary: '$120k - $160k',
            experience: '4-7 years',
            responsibilities: ['Technical leadership', 'Strategy development', 'Cross-functional collaboration', 'Innovation'],
            skills: ['System design', 'Leadership', 'Domain expertise', 'Research skills']
          },
          {
            title: 'Principal Data Scientist / ML Architect',
            salary: '$160k - $250k',
            experience: '7+ years',
            responsibilities: ['Technical strategy', 'Research leadership', 'Product innovation', 'Team building'],
            skills: ['Strategic thinking', 'Research leadership', 'Product development', 'Organizational impact']
          }
        ]
      }
    },
    {
      id: 'devops',
      title: 'DevOps Engineer',
      description: 'Automate deployment and infrastructure management',
      level: 'Advanced',
      salary: '$85k - $140k',
      growth: '+20%',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      companies: ['Amazon', 'Google', 'Microsoft', 'HashiCorp'],
      timeToComplete: '8-12 months',
      progress: 15,
      nextSteps: [
        'Learn cloud platforms (AWS/Azure)',
        'Master containerization',
        'Practice CI/CD pipelines',
        'Understand infrastructure as code'
      ],
      roadmap: {
        phases: [
          {
            title: 'System Administration Foundation',
            duration: '2-3 months',
            description: 'Master system administration and networking basics',
            milestones: [
              {
                title: 'Linux System Administration',
                skills: ['Linux Commands', 'File Systems', 'Process Management', 'System Monitoring'],
                projects: ['Server Setup & Configuration', 'System Monitoring Dashboard', 'Backup Automation'],
                assessments: ['Linux Administration', 'System Management'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Networking & Security',
                skills: ['TCP/IP', 'DNS', 'Load Balancing', 'SSL/TLS', 'Firewalls'],
                projects: ['Network Configuration', 'Security Hardening', 'Load Balancer Setup'],
                assessments: ['Networking Fundamentals', 'Security Basics'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Scripting & Automation',
                skills: ['Bash Scripting', 'Python Automation', 'Configuration Management', 'Task Scheduling'],
                projects: ['System Automation Scripts', 'Configuration Management Tool', 'Monitoring Scripts'],
                assessments: ['Scripting Proficiency', 'Automation Tools'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'Cloud Platforms & Services',
            duration: '3-4 months',
            description: 'Master cloud platforms and services',
            milestones: [
              {
                title: 'AWS/Azure Fundamentals',
                skills: ['Cloud Architecture', 'Compute Services', 'Storage Solutions', 'Networking'],
                projects: ['Multi-tier Cloud Application', 'Cloud Migration Project', 'Cost Optimization'],
                assessments: ['Cloud Fundamentals', 'Cloud Architecture'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Infrastructure as Code',
                skills: ['Terraform', 'CloudFormation', 'ARM Templates', 'Infrastructure Automation'],
                projects: ['IaC Implementation', 'Multi-environment Setup', 'Infrastructure Pipeline'],
                assessments: ['Infrastructure as Code', 'Automation Mastery'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Cloud Security & Compliance',
                skills: ['IAM', 'Security Groups', 'Compliance Frameworks', 'Audit Logging'],
                projects: ['Secure Cloud Architecture', 'Compliance Implementation', 'Security Monitoring'],
                assessments: ['Cloud Security', 'Compliance Management'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'Containerization & Orchestration',
            duration: '2-3 months',
            description: 'Master containerization and orchestration technologies',
            milestones: [
              {
                title: 'Docker Mastery',
                skills: ['Container Fundamentals', 'Dockerfile Optimization', 'Multi-stage Builds', 'Container Security'],
                projects: ['Containerized Application', 'Docker Registry Setup', 'Container Optimization'],
                assessments: ['Docker Proficiency', 'Container Security'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Kubernetes Administration',
                skills: ['Cluster Management', 'Pod Orchestration', 'Services & Ingress', 'ConfigMaps & Secrets'],
                projects: ['Kubernetes Cluster Setup', 'Application Deployment', 'Service Mesh Implementation'],
                assessments: ['Kubernetes Administration', 'Orchestration Mastery'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Advanced Orchestration',
                skills: ['Helm Charts', 'Operators', 'Monitoring & Logging', 'Troubleshooting'],
                projects: ['Helm Chart Development', 'Custom Operator', 'Monitoring Stack'],
                assessments: ['Advanced Kubernetes', 'Production Operations'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'CI/CD & Monitoring',
            duration: '2-3 months',
            description: 'Implement continuous integration and monitoring',
            milestones: [
              {
                title: 'CI/CD Pipeline Development',
                skills: ['Jenkins/GitLab CI', 'Pipeline as Code', 'Automated Testing', 'Deployment Strategies'],
                projects: ['Complete CI/CD Pipeline', 'Multi-environment Deployment', 'Automated Testing Framework'],
                assessments: ['CI/CD Implementation', 'Pipeline Optimization'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Monitoring & Observability',
                skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Distributed Tracing'],
                projects: ['Monitoring Infrastructure', 'Alerting System', 'Log Analysis Platform'],
                assessments: ['Monitoring Systems', 'Observability Implementation'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Performance & Reliability',
                skills: ['Performance Tuning', 'Disaster Recovery', 'High Availability', 'Capacity Planning'],
                projects: ['HA Architecture', 'Disaster Recovery Plan', 'Performance Optimization'],
                assessments: ['Reliability Engineering', 'Performance Optimization'],
                timeframe: '2-3 weeks'
              }
            ]
          }
        ],
        careerLevels: [
          {
            title: 'Junior DevOps Engineer',
            salary: '$60k - $80k',
            experience: '0-2 years',
            responsibilities: ['Infrastructure maintenance', 'Basic automation', 'Monitoring setup', 'Documentation'],
            skills: ['Linux basics', 'Cloud fundamentals', 'Basic scripting', 'Version control']
          },
          {
            title: 'DevOps Engineer',
            salary: '$80k - $110k',
            experience: '2-4 years',
            responsibilities: ['CI/CD implementation', 'Infrastructure automation', 'Security compliance', 'Incident response'],
            skills: ['Cloud platforms', 'Containerization', 'IaC tools', 'Monitoring systems']
          },
          {
            title: 'Senior DevOps Engineer',
            salary: '$110k - $145k',
            experience: '4-7 years',
            responsibilities: ['Architecture design', 'Team leadership', 'Strategy development', 'Cross-team collaboration'],
            skills: ['System architecture', 'Leadership', 'Multiple cloud platforms', 'Business alignment']
          },
          {
            title: 'DevOps Architect / Principal Engineer',
            salary: '$145k - $200k',
            experience: '7+ years',
            responsibilities: ['Technical strategy', 'Platform architecture', 'Innovation leadership', 'Organizational transformation'],
            skills: ['Strategic thinking', 'Organizational leadership', 'Technology evaluation', 'Business strategy']
          }
        ]
      }
    },
    {
      id: 'mobile',
      title: 'Mobile Developer',
      description: 'Build native and cross-platform mobile apps',
      level: 'Intermediate',
      salary: '$75k - $125k',
      growth: '+17%',
      skills: ['React Native', 'Swift', 'Kotlin', 'Flutter'],
      companies: ['Apple', 'Google', 'Uber', 'Instagram'],
      timeToComplete: '6-10 months',
      progress: 25,
      nextSteps: [
        'Choose platform (iOS/Android/Cross-platform)',
        'Learn mobile UI/UX principles',
        'Practice with device APIs',
        'Build and publish apps'
      ],
      roadmap: {
        phases: [
          {
            title: 'Mobile Development Fundamentals',
            duration: '2-3 months',
            description: 'Learn mobile development basics and choose platform',
            milestones: [
              {
                title: 'Mobile Platform Overview',
                skills: ['iOS vs Android', 'Native vs Cross-platform', 'Mobile Architecture', 'Development Environment'],
                projects: ['Platform Comparison Study', 'Development Environment Setup', 'Hello World Apps'],
                assessments: ['Mobile Fundamentals', 'Platform Knowledge'],
                timeframe: '2-3 weeks'
              },
              {
                title: 'Programming Language Mastery',
                skills: ['Swift/Kotlin or JavaScript/Dart', 'Language Fundamentals', 'OOP Concepts', 'Memory Management'],
                projects: ['Language Practice Projects', 'Algorithm Implementation', 'Data Structure Projects'],
                assessments: ['Language Proficiency', 'Programming Concepts'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Mobile UI/UX Principles',
                skills: ['Mobile Design Patterns', 'Touch Interfaces', 'Navigation Patterns', 'Responsive Design'],
                projects: ['UI Component Library', 'Navigation Implementation', 'Responsive Mobile App'],
                assessments: ['Mobile UI/UX', 'Design Implementation'],
                timeframe: '3-4 weeks'
              }
            ]
          },
          {
            title: 'Platform-Specific Development',
            duration: '3-4 months',
            description: 'Deep dive into chosen platform development',
            milestones: [
              {
                title: 'Native Development (iOS/Android)',
                skills: ['Platform SDKs', 'UI Frameworks', 'Data Persistence', 'Networking'],
                projects: ['Native Todo App', 'Weather App with API', 'Local Database App'],
                assessments: ['Native Development', 'Platform APIs'],
                timeframe: '6-7 weeks'
              },
              {
                title: 'Advanced Platform Features',
                skills: ['Device APIs', 'Push Notifications', 'Background Processing', 'Security'],
                projects: ['Camera Integration App', 'Location-based App', 'Secure Authentication App'],
                assessments: ['Advanced Features', 'Device Integration'],
                timeframe: '5-6 weeks'
              },
              {
                title: 'Cross-Platform Development',
                skills: ['React Native/Flutter', 'Code Sharing', 'Platform-specific Code', 'Performance Optimization'],
                projects: ['Cross-platform App', 'Platform Bridge Implementation', 'Performance Optimized App'],
                assessments: ['Cross-platform Development', 'Performance Optimization'],
                timeframe: '4-5 weeks'
              }
            ]
          },
          {
            title: 'Advanced Mobile Development',
            duration: '2-3 months',
            description: 'Master advanced concepts and production practices',
            milestones: [
              {
                title: 'State Management & Architecture',
                skills: ['State Management Patterns', 'MVVM/MVP', 'Dependency Injection', 'Clean Architecture'],
                projects: ['Architected Social App', 'State Management Implementation', 'Modular App Architecture'],
                assessments: ['Mobile Architecture', 'State Management'],
                timeframe: '4-5 weeks'
              },
              {
                title: 'Testing & Quality Assurance',
                skills: ['Unit Testing', 'UI Testing', 'Integration Testing', 'Test Automation'],
                projects: ['Fully Tested App', 'Automated Test Suite', 'CI/CD Pipeline'],
                assessments: ['Mobile Testing', 'Quality Assurance'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Performance & Optimization',
                skills: ['Performance Profiling', 'Memory Management', 'Battery Optimization', 'Network Optimization'],
                projects: ['Performance Optimized App', 'Memory Leak Detection', 'Offline-First App'],
                assessments: ['Performance Optimization', 'Mobile Best Practices'],
                timeframe: '2-3 weeks'
              }
            ]
          },
          {
            title: 'Publication & Career Development',
            duration: '1-2 months',
            description: 'Publish apps and prepare for career advancement',
            milestones: [
              {
                title: 'App Store Deployment',
                skills: ['App Store Guidelines', 'App Submission Process', 'App Store Optimization', 'Analytics'],
                projects: ['Published Mobile App', 'App Store Listing Optimization', 'Analytics Implementation'],
                assessments: ['App Store Deployment', 'App Marketing'],
                timeframe: '3-4 weeks'
              },
              {
                title: 'Portfolio & Career Preparation',
                skills: ['Portfolio Development', 'Technical Interviews', 'System Design', 'Soft Skills'],
                projects: ['Professional Portfolio', 'Capstone Mobile Project', 'Interview Preparation'],
                assessments: ['Technical Interview Prep', 'Portfolio Review'],
                timeframe: '2-3 weeks'
              }
            ]
          }
        ],
        careerLevels: [
          {
            title: 'Junior Mobile Developer',
            salary: '$55k - $75k',
            experience: '0-2 years',
            responsibilities: ['Feature implementation', 'Bug fixes', 'UI development', 'Code maintenance'],
            skills: ['Platform basics', 'UI development', 'Version control', 'Basic testing']
          },
          {
            title: 'Mobile Developer',
            salary: '$75k - $105k',
            experience: '2-4 years',
            responsibilities: ['App architecture', 'Feature ownership', 'Code reviews', 'Performance optimization'],
            skills: ['Advanced platform features', 'Architecture patterns', 'Testing', 'CI/CD']
          },
          {
            title: 'Senior Mobile Developer',
            salary: '$105k - $135k',
            experience: '4-7 years',
            responsibilities: ['Technical leadership', 'Architecture decisions', 'Team mentoring', 'Cross-platform strategy'],
            skills: ['System design', 'Leadership', 'Multiple platforms', 'Business understanding']
          },
          {
            title: 'Mobile Architect / Lead Developer',
            salary: '$135k - $180k',
            experience: '7+ years',
            responsibilities: ['Technical strategy', 'Platform architecture', 'Team leadership', 'Innovation leadership'],
            skills: ['Strategic thinking', 'Team management', 'Technology evaluation', 'Product development']
          }
        ]
      }
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Advanced': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  // Detailed Roadmap View
  if (selectedRoadmap) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          {/* Roadmap Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setSelectedRoadmap(null)}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Career Paths
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-white">{selectedRoadmap.title} Roadmap</h1>
                <p className="text-white/70">Complete professional development path with detailed milestones</p>
              </div>
            </div>
            <Badge className={`${getLevelColor(selectedRoadmap.level)} border text-lg px-4 py-2`}>
              {selectedRoadmap.level}
            </Badge>
          </div>

          {/* Roadmap Overview */}
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-3">
                <Target className="w-6 h-6 text-blue-400" />
                Career Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-2">
                    <DollarSign className="w-4 h-4" />
                    Salary Range
                  </div>
                  <p className="text-white text-xl font-semibold">{selectedRoadmap.salary}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-2">
                    <TrendingUp className="w-4 h-4" />
                    Growth Rate
                  </div>
                  <p className="text-green-400 text-xl font-semibold">{selectedRoadmap.growth}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-2">
                    <Clock className="w-4 h-4" />
                    Timeline
                  </div>
                  <p className="text-white text-xl font-semibold">{selectedRoadmap.timeToComplete}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-2">
                    <Users className="w-4 h-4" />
                    Companies
                  </div>
                  <p className="text-white text-xl font-semibold">{selectedRoadmap.companies.length}+ Top</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Learning Phases */}
          <div className="space-y-8 mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-purple-400" />
              Learning Phases
            </h2>
            
            {selectedRoadmap.roadmap.phases.map((phase, phaseIndex) => (
              <Card key={phaseIndex} className="glass-effect border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-white text-xl">
                        Phase {phaseIndex + 1}: {phase.title}
                      </CardTitle>
                      <CardDescription className="text-white/70 mt-1">
                        {phase.description}
                      </CardDescription>
                    </div>
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                      {phase.duration}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {phase.milestones.map((milestone, milestoneIndex) => (
                      <div key={milestoneIndex} className="border-l-2 border-blue-500/30 pl-6 relative">
                        <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                        
                        <div className="mb-4">
                          <h4 className="text-white font-semibold text-lg mb-2">{milestone.title}</h4>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 mb-3">
                            {milestone.timeframe}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Skills */}
                          <div>
                            <h5 className="text-white/80 font-medium mb-3 flex items-center gap-2">
                              <Star className="w-4 h-4 text-yellow-400" />
                              Key Skills
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {milestone.skills.map((skill, skillIndex) => (
                                <Badge key={skillIndex} className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {/* Projects */}
                          <div>
                            <h5 className="text-white/80 font-medium mb-3 flex items-center gap-2">
                              <Lightbulb className="w-4 h-4 text-green-400" />
                              Practice Projects
                            </h5>
                            <ul className="space-y-2">
                              {milestone.projects.map((project, projectIndex) => (
                                <li key={projectIndex} className="text-white/70 text-sm flex items-center gap-2">
                                  <ChevronRight className="w-3 h-3 text-green-400" />
                                  {project}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Assessments */}
                        <div className="mt-4">
                          <h5 className="text-white/80 font-medium mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4 text-purple-400" />
                            Skill Assessments
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {milestone.assessments.map((assessment, assessmentIndex) => (
                              <Badge key={assessmentIndex} className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                                {assessment}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Career Progression */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-green-400" />
                Career Progression Levels
              </CardTitle>
              <CardDescription className="text-white/70">
                Typical career advancement path with salary ranges and responsibilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {selectedRoadmap.roadmap.careerLevels.map((level, levelIndex) => (
                  <div key={levelIndex} className="flex items-start gap-4 p-4 bg-white/5 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {levelIndex + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold text-lg">{level.title}</h4>
                        <div className="flex items-center gap-4">
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            {level.salary}
                          </Badge>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                            {level.experience}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3">
                        <div>
                          <h5 className="text-white/80 font-medium mb-2">Key Responsibilities</h5>
                          <ul className="space-y-1">
                            {level.responsibilities.map((responsibility, respIndex) => (
                              <li key={respIndex} className="text-white/70 text-sm flex items-center gap-2">
                                <ChevronRight className="w-3 h-3 text-blue-400" />
                                {responsibility}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h5 className="text-white/80 font-medium mb-2">Required Skills</h5>
                          <div className="flex flex-wrap gap-2">
                            {level.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} className="bg-gray-500/20 text-gray-400 border-gray-500/30 text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center mt-8">
            <Button 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              onClick={() => {
                toast.success(`Started ${selectedRoadmap.title} learning path!`);
                setSelectedRoadmap(null);
              }}
            >
              Start This Career Path
            </Button>
            <Button 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10"
              onClick={() => navigate('/skill-assessment')}
            >
              Take Skill Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" data-testid="career-path-page">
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
              <h1 className="text-4xl font-bold text-white">Career Path Recommendations</h1>
              <p className="text-white/70">Discover your next career move with AI-powered insights</p>
            </div>
          </div>
        </div>

        {/* Current Progress */}
        {currentPath && (
          <Card className="glass-effect border-white/20 mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="w-6 h-6 text-blue-400" />
                <div>
                  <CardTitle className="text-white">Your Current Path: {currentPath.title}</CardTitle>
                  <CardDescription className="text-white/70">
                    {currentPath.progress}% complete • {currentPath.timeRemaining} remaining
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={currentPath.progress} className="mb-4" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/70 text-sm mb-1">Skills Mastered</p>
                  <p className="text-white text-lg font-semibold">{currentPath.skillsMastered}/12</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/70 text-sm mb-1">Projects Completed</p>
                  <p className="text-white text-lg font-semibold">{currentPath.projectsCompleted}/8</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/70 text-sm mb-1">Assessments Passed</p>
                  <p className="text-white text-lg font-semibold">{currentPath.assessmentsPassed}/6</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Career Paths Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {careerPaths.map((path) => (
            <Card key={path.id} className="glass-effect border-white/20 hover:border-white/30 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-white text-xl">{path.title}</CardTitle>
                      <Badge className={`${getLevelColor(path.level)} border`}>
                        {path.level}
                      </Badge>
                    </div>
                    <CardDescription className="text-white/70 mb-4">
                      {path.description}
                    </CardDescription>
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-1">
                      <DollarSign className="w-4 h-4" />
                      Salary
                    </div>
                    <p className="text-white font-semibold">{path.salary}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-1">
                      <TrendingUp className="w-4 h-4" />
                      Growth
                    </div>
                    <p className="text-green-400 font-semibold">{path.growth}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-white/70 text-sm mb-1">
                      <Clock className="w-4 h-4" />
                      Timeline
                    </div>
                    <p className="text-white font-semibold">{path.timeToComplete}</p>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-sm">Your Progress</span>
                    <span className="text-white text-sm font-semibold">{path.progress}%</span>
                  </div>
                  <Progress value={path.progress} className="h-2" />
                </div>
              </CardHeader>

              <CardContent>
                {/* Skills */}
                <div className="mb-4">
                  <p className="text-white/70 text-sm mb-2">Key Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {path.skills.map((skill) => (
                      <Badge key={skill} className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Companies */}
                <div className="mb-4">
                  <p className="text-white/70 text-sm mb-2">Top Companies</p>
                  <div className="flex flex-wrap gap-2">
                    {path.companies.slice(0, 3).map((company) => (
                      <Badge key={company} className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {company}
                      </Badge>
                    ))}
                    {path.companies.length > 3 && (
                      <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">
                        +{path.companies.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Next Steps */}
                <div className="mb-6">
                  <p className="text-white/70 text-sm mb-2">Next Steps</p>
                  <div className="space-y-2">
                    {path.nextSteps.slice(0, 2).map((step, index) => (
                      <div key={index} className="flex items-center gap-2 text-white/60 text-sm">
                        <Lightbulb className="w-3 h-3" />
                        {step}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    onClick={() => toast.success(`Started ${path.title} learning path!`)}
                  >
                    Start Learning Path
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-white/30 text-white hover:bg-white/10"
                    onClick={() => setSelectedRoadmap(path)}
                  >
                    View Roadmap
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Recommendations */}
        <Card className="glass-effect border-white/20 mt-8">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-yellow-400" />
              <div>
                <CardTitle className="text-white">AI-Powered Recommendations</CardTitle>
                <CardDescription className="text-white/70">
                  Based on your skills, experience, and career goals
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-4 rounded-lg border border-blue-500/20">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-blue-400 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Recommended: Full Stack Developer</h4>
                    <p className="text-white/70 text-sm mb-2">
                      Based on your current frontend skills and growing interest in backend development, 
                      this path offers the best career growth potential.
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-green-400">95% match</span>
                      <span className="text-white/60">High demand</span>
                      <span className="text-white/60">$90k-$150k salary</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-500/10 to-teal-500/10 p-4 rounded-lg border border-green-500/20">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Alternative: Frontend Specialist</h4>
                    <p className="text-white/70 text-sm mb-2">
                      Deepen your frontend expertise with advanced React patterns, performance optimization, 
                      and modern tooling.
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-green-400">88% match</span>
                      <span className="text-white/60">Stable demand</span>
                      <span className="text-white/60">$70k-$120k salary</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CareerPath;