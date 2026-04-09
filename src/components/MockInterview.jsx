import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { ArrowLeft, Mic, MicOff, Send, User, Bot } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MockInterview = ({ user }) => {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const [interviewType, setInterviewType] = useState('hr');
  const [jobRole, setJobRole] = useState('');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [enableVideo, setEnableVideo] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [videoStream, setVideoStream] = useState(null);
  const [interviewMode, setInterviewMode] = useState('practice'); // practice or real
  const [questionCount, setQuestionCount] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [fillerWords, setFillerWords] = useState(0);
  const [realTimeFeedback, setRealTimeFeedback] = useState([]);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  useEffect(() => {
    // Fetch companies for interview selection
    fetchCompanies();
  }, []);

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setListening(false);
      };

      recognitionRef.current.onerror = () => {
        setListening(false);
        toast.error('Speech recognition error');
      };

      recognitionRef.current.onend = () => {
        setListening(false);
      };
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get(`${API}/coding/companies`);
      setCompanies(response.data);
      if (response.data.length > 0) {
        setSelectedCompany(response.data[0]); // Default to first company
      }
    } catch (error) {
      console.error('Failed to fetch companies:', error);
    }
  };

  const startInterview = async () => {
    try {
      // Start video if enabled
      if (enableVideo) {
        await startVideoRecording();
      }

      const response = await axios.post(`${API}/interview/start`, {
        user_id: user.id,
        interview_type: interviewType,
        job_role: jobRole || null,
        company_id: selectedCompany?.id || null,
        enable_video: enableVideo
      });
      setSession(response.data);
      setMessages(response.data.messages);
      setQuestionCount(1);
      setStartTime(Date.now());
      setFillerWords(0);
      setRealTimeFeedback([]);
      
      toast.success(
        interviewMode === 'practice' 
          ? '🎓 Practice interview started! Take your time and learn.' 
          : '🎯 Real interview started! Show your best!'
      );
      
      // Speak the first question
      speakText(response.data.messages[0].content);
    } catch (error) {
      toast.error('Failed to start interview');
      console.error(error);
    }
  };

  const startVideoRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      setVideoStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      recordedChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success('Video recording started');
    } catch (error) {
      toast.error('Failed to access camera: ' + error.message);
      setEnableVideo(false);
    }
  };

  const stopVideoRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }

    if (videoStream) {
      videoStream.getTracks().forEach(track => track.stop());
      setVideoStream(null);
    }

    // Download recorded video
    if (recordedChunksRef.current.length > 0) {
      const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `interview-${session?.id || 'recording'}.webm`;
      a.click();
      toast.success('Interview video saved');
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !session) return;

    // Analyze response for real-time feedback
    const wordCount = inputMessage.split(' ').length;
    const fillerPattern = /\b(um|uh|like|you know|actually|basically)\b/gi;
    const fillers = (inputMessage.match(fillerPattern) || []).length;
    
    if (fillers > 0) {
      setFillerWords(prev => prev + fillers);
      setRealTimeFeedback(prev => [...prev, {
        icon: '⚠️',
        message: `Detected ${fillers} filler word(s) in your response`
      }]);
    }
    
    if (wordCount > 150) {
      setRealTimeFeedback(prev => [...prev, {
        icon: '✓',
        message: 'Great detailed response!'
      }]);
    } else if (wordCount < 30) {
      setRealTimeFeedback(prev => [...prev, {
        icon: '💡',
        message: 'Try to provide more detail in your answers'
      }]);
    }

    const userMessage = {
      role: 'candidate',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setSending(true);
    setQuestionCount(prev => prev + 1);

    try {
      const response = await axios.post(`${API}/interview/message`, {
        session_id: session.id,
        message: inputMessage,
        is_user: true
      });

      const aiMessage = {
        role: 'interviewer',
        content: response.data.response,
        timestamp: new Date().toISOString()
      };

      setMessages((prev) => [...prev, aiMessage]);
      speakText(response.data.response);
    } catch (error) {
      toast.error('Failed to send message');
      console.error(error);
    }
    setSending(false);
  };

  const completeInterview = async () => {
    if (!session) return;

    // Stop video recording if enabled
    if (enableVideo) {
      stopVideoRecording();
    }

    try {
      const response = await axios.post(`${API}/interview/${session.id}/complete`);
      toast.success('Interview completed!');
      
      // Show results
      setTimeout(() => {
        alert(
          `Interview Summary:\n` +
          `Confidence Score: ${response.data.confidence_score}/100\n` +
          `Communication Score: ${response.data.communication_score}/100\n\n` +
          `${response.data.summary}`
        );
        navigate('/analytics');
      }, 500);
    } catch (error) {
      toast.error('Failed to complete interview');
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error('Speech recognition not supported');
      return;
    }

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen p-6" data-testid="mock-interview-page">
      <div className="max-w-4xl mx-auto">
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
              <h1 className="text-4xl font-bold text-white">Mock Interview</h1>
              <p className="text-white/70">Practice with AI interviewer</p>
            </div>
          </div>
        </div>

        {!session ? (
          /* Setup Screen - Enhanced */
          <div className="space-y-6">
            <Card className="glass-effect border-white/20 animate-slide-in" data-testid="interview-setup">
              <CardHeader>
                <CardTitle className="text-white text-2xl">🎯 Start Your Mock Interview</CardTitle>
                <CardDescription className="text-white/70 text-base">
                  Practice with AI-powered interviewer and get detailed feedback
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Interview Type */}
                <div className="space-y-3">
                  <Label className="text-white text-lg font-semibold">Interview Type</Label>
                  <Select value={interviewType} onValueChange={setInterviewType}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white h-12 text-base" data-testid="interview-type-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hr">💼 HR Interview - Cultural fit & soft skills</SelectItem>
                      <SelectItem value="technical">💻 Technical Interview - Problem solving & coding</SelectItem>
                      <SelectItem value="behavioral">🎭 Behavioral Interview - STAR method scenarios</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Company Selection */}
                <div className="space-y-3">
                  <Label className="text-white text-lg font-semibold">Target Company (Optional)</Label>
                  <Select value={selectedCompany?.id || 'none'} onValueChange={(value) => {
                    if (value === 'none') {
                      setSelectedCompany(null);
                    } else {
                      const company = companies.find(c => c.id === value);
                      setSelectedCompany(company);
                    }
                  }}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white h-12 text-base" data-testid="company-select">
                      <SelectValue placeholder="Select a company for specific questions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">🌐 Generic Interview (AI-Generated Questions)</SelectItem>
                      {companies.map((company) => (
                        <SelectItem key={company.id} value={company.id}>
                          {company.logo} {company.name} - Real Interview Questions
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-white/50 text-sm">
                    {selectedCompany 
                      ? `🎯 Get real ${selectedCompany.name} interview questions based on actual experiences`
                      : '🤖 AI will generate contextual questions based on your job role'
                    }
                  </p>
                </div>

                {/* Job Role */}
                <div className="space-y-3">
                  <Label className="text-white text-lg font-semibold">Target Job Role</Label>
                  <Input
                    placeholder="e.g., Software Engineer, Product Manager, Data Scientist"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 text-base"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    data-testid="job-role-input"
                  />
                  <p className="text-white/50 text-sm">💡 Tip: Specific role = better targeted questions</p>
                </div>

                {/* Interview Mode */}
                <div className="space-y-3">
                  <Label className="text-white text-lg font-semibold">Interview Mode</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setInterviewMode('practice')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        interviewMode === 'practice'
                          ? 'border-green-400 bg-green-400/20'
                          : 'border-white/20 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-white font-semibold mb-1">🎓 Practice Mode</div>
                      <div className="text-white/70 text-sm">Friendly, with hints</div>
                    </button>
                    <button
                      onClick={() => setInterviewMode('real')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        interviewMode === 'real'
                          ? 'border-red-400 bg-red-400/20'
                          : 'border-white/20 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-white font-semibold mb-1">🎯 Real Mode</div>
                      <div className="text-white/70 text-sm">Authentic experience</div>
                    </button>
                  </div>
                </div>

                {/* Video Option */}
                <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 p-4 rounded-lg border border-white/20">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="enable-video"
                      checked={enableVideo}
                      onChange={(e) => setEnableVideo(e.target.checked)}
                      className="w-5 h-5 rounded mt-1"
                      data-testid="enable-video-checkbox"
                    />
                    <div className="flex-1">
                      <Label htmlFor="enable-video" className="text-white cursor-pointer font-semibold text-base">
                        📹 Enable Video Recording
                      </Label>
                      <p className="text-white/70 text-sm mt-1">
                        Record your interview for self-review and body language analysis
                      </p>
                    </div>
                  </div>
                </div>

                {/* Start Button */}
                <Button
                  onClick={startInterview}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-lg h-14 shadow-lg"
                  data-testid="start-interview-button"
                >
                  🚀 Start Interview
                </Button>
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-lg">💡 Quick Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-white/70">
                  <li>✓ Find a quiet environment with good lighting</li>
                  <li>✓ Use specific examples from your experience</li>
                  <li>✓ Follow the STAR method (Situation, Task, Action, Result)</li>
                  <li>✓ Take your time to think before answering</li>
                  <li>✓ Practice mode is great for learning, Real mode for testing</li>
                  {selectedCompany && (
                    <li className="text-yellow-300">🎯 You'll get real {selectedCompany.name} interview questions!</li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Interview Screen - Enhanced */
          <div className="space-y-4 animate-fade-in">
            {/* Progress Bar */}
            <Card className="glass-effect border-white/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-white font-semibold">
                    Question {questionCount} • {interviewMode === 'practice' ? '🎓 Practice' : '🎯 Real'} Mode
                  </div>
                  <div className="text-white/70">
                    ⏱️ {startTime ? Math.floor((Date.now() - startTime) / 60000) : 0} min
                  </div>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min((questionCount / 10) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-white/50">
                  <span>Start</span>
                  <span>Target: 8-10 questions</span>
                </div>
              </CardContent>
            </Card>

            {/* Video Preview - Enhanced */}
            {enableVideo && isRecording && (
              <Card className="glass-effect border-white/20" data-testid="video-preview">
                <CardContent className="p-4">
                  <div className="relative rounded-lg overflow-hidden">
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      playsInline
                      className="w-full h-64 bg-black object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                      REC
                    </div>
                    <div className="absolute bottom-3 left-3 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                      📹 Video Recording Active
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Messages - Enhanced */}
            <Card className="glass-effect border-white/20 h-[500px] flex flex-col" data-testid="interview-chat">
              <CardHeader className="border-b border-white/20 bg-gradient-to-r from-purple-500/10 to-blue-500/10">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white text-xl">
                      💬 {interviewType.charAt(0).toUpperCase() + interviewType.slice(1)} Interview
                      {selectedCompany && (
                        <span className="ml-2 text-lg">
                          {selectedCompany.logo} {selectedCompany.name}
                        </span>
                      )}
                    </CardTitle>
                    <CardDescription className="text-white/70 text-base mt-1">
                      {selectedCompany 
                        ? `Real ${selectedCompany.name} questions${jobRole ? ` for ${jobRole}` : ''}`
                        : jobRole ? `${jobRole} Position` : 'General Interview'
                      }
                    </CardDescription>
                  </div>
                  {fillerWords > 0 && (
                    <div className="bg-yellow-500/20 border border-yellow-500/50 px-3 py-1 rounded-full">
                      <span className="text-yellow-300 text-sm">⚠️ {fillerWords} filler words</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-transparent to-white/5">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 animate-fade-in ${msg.role === 'candidate' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'interviewer' && (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] p-4 rounded-2xl shadow-lg ${
                        msg.role === 'candidate'
                          ? 'bg-gradient-to-br from-white to-gray-100 text-gray-900'
                          : 'bg-gradient-to-br from-white/15 to-white/5 text-white border border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold opacity-70">
                          {msg.role === 'interviewer' ? '🤖 AI Interviewer' : '👤 You'}
                        </span>
                        {msg.timestamp && (
                          <span className="text-xs opacity-50">
                            {new Date(msg.timestamp).toLocaleTimeString()}
                          </span>
                        )}
                      </div>
                      <p className="text-base leading-relaxed">{msg.content}</p>
                    </div>
                    {msg.role === 'candidate' && (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                        <User className="w-6 h-6 text-white" />
                      </div>
                    )}
                  </div>
                ))}
                {sending && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </CardContent>
            </Card>

            {/* Input - Enhanced */}
            <Card className="glass-effect border-white/20 border-2" data-testid="message-input-section">
              <CardContent className="p-6">
                {interviewMode === 'practice' && (
                  <div className="mb-4 bg-blue-500/20 border border-blue-500/50 p-3 rounded-lg">
                    <p className="text-blue-200 text-sm">
                      💡 <strong>Tip:</strong> Use the STAR method - Describe the Situation, Task, Action, and Result
                    </p>
                  </div>
                )}
                <div className="flex gap-3">
                  <Input
                    placeholder={listening ? "🎤 Listening..." : "Type your answer or click the mic to speak..."}
                    className="flex-1 bg-white/10 border-white/30 text-white placeholder:text-white/50 h-14 text-base px-4"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                    disabled={sending}
                    data-testid="message-input"
                  />
                  <Button
                    onClick={toggleListening}
                    variant="outline"
                    className={`h-14 w-14 border-2 transition-all ${
                      listening 
                        ? 'bg-red-500 border-red-500 text-white animate-pulse' 
                        : 'border-white/30 text-white hover:bg-white/10'
                    }`}
                    data-testid="voice-input-button"
                  >
                    {listening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                  </Button>
                  <Button
                    onClick={sendMessage}
                    disabled={sending || !inputMessage.trim()}
                    className="h-14 px-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold disabled:opacity-50"
                    data-testid="send-message-button"
                  >
                    {sending ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending
                      </div>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-white/50 text-sm">
                    {inputMessage.length > 0 && (
                      <span>📝 {inputMessage.split(' ').length} words • {inputMessage.length} characters</span>
                    )}
                  </div>
                  <Button
                    onClick={completeInterview}
                    variant="outline"
                    className="border-white/30 text-white hover:bg-red-500/20 hover:border-red-500 transition-all"
                    data-testid="complete-interview-button"
                  >
                    ✓ Complete Interview
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Real-time Feedback */}
            {realTimeFeedback.length > 0 && (
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">📊 Real-Time Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {realTimeFeedback.map((feedback, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-white/70 text-sm">
                        <span>{feedback.icon}</span>
                        <span>{feedback.message}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MockInterview;
