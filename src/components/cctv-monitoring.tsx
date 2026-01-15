import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Progress } from "./ui/progress";
import { 
  Camera, 
  Users, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Monitor,
  RefreshCw,
  Download,
  Settings,
  Maximize,
  Eye,
  UserCheck
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CCTVFeed {
  id: string;
  classroom: string;
  class: string;
  status: 'online' | 'offline' | 'error';
  currentLecture: string | null;
  studentsDetected: number;
  expectedStudents: number;
  recognitionAccuracy: number;
  lastUpdate: string;
}

interface RecognitionLog {
  id: string;
  studentName: string;
  studentId: string;
  timestamp: string;
  confidence: number;
  image: string;
  classroom: string;
}

export function CCTVMonitoring() {
  const [selectedFeed, setSelectedFeed] = useState<string>("room-101");
  const [isRecording, setIsRecording] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [recognitionLogs, setRecognitionLogs] = useState<RecognitionLog[]>([]);

  // Mock CCTV feeds data
  const cctvFeeds: CCTVFeed[] = [
    {
      id: "room-101",
      classroom: "Room 101", 
      class: "FE-A",
      status: 'online',
      currentLecture: "Engineering Mathematics",
      studentsDetected: 42,
      expectedStudents: 45,
      recognitionAccuracy: 97.8,
      lastUpdate: "2 seconds ago"
    },
    {
      id: "room-201",
      classroom: "Room 201",
      class: "SE-COMP-A", 
      status: 'online',
      currentLecture: "Data Structures",
      studentsDetected: 46,
      expectedStudents: 48,
      recognitionAccuracy: 98.5,
      lastUpdate: "1 second ago"
    },
    {
      id: "room-202",
      classroom: "Room 202",
      class: "SE-COMP-B",
      status: 'error',
      currentLecture: "Object Oriented Programming",
      studentsDetected: 0,
      expectedStudents: 47,
      recognitionAccuracy: 0,
      lastUpdate: "5 minutes ago"
    },
    {
      id: "room-301",
      classroom: "Room 301",
      class: "TE-COMP",
      status: 'online',
      currentLecture: null,
      studentsDetected: 0,
      expectedStudents: 42,
      recognitionAccuracy: 0,
      lastUpdate: "10 seconds ago"
    }
  ];

  // Mock recognition logs
  const mockLogs: RecognitionLog[] = [
    {
      id: "1",
      studentName: "Alice Johnson",
      studentId: "FE001",
      timestamp: "10:25:30",
      confidence: 98.5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b9c87e8c?w=150&h=150&fit=crop&crop=face",
      classroom: "Room 101"
    },
    {
      id: "2", 
      studentName: "Bob Smith",
      studentId: "FE002",
      timestamp: "10:25:28",
      confidence: 96.2,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      classroom: "Room 101"
    },
    {
      id: "3",
      studentName: "Carol Davis", 
      studentId: "SE001",
      timestamp: "10:25:25",
      confidence: 97.8,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      classroom: "Room 201"
    }
  ];

  const selectedFeedData = cctvFeeds.find(feed => feed.id === selectedFeed);

  // Simulate real-time recognition updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      // Add new recognition log occasionally
      if (Math.random() > 0.7) {
        const newLog: RecognitionLog = {
          id: Date.now().toString(),
          studentName: `Student ${Math.floor(Math.random() * 100)}`,
          studentId: `STU${Math.floor(Math.random() * 1000)}`,
          timestamp: new Date().toLocaleTimeString(),
          confidence: 85 + Math.random() * 15,
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          classroom: selectedFeedData?.classroom || "Room 101"
        };
        setRecognitionLogs(prev => [newLog, ...prev.slice(0, 9)]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [autoRefresh, selectedFeedData]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600';
      case 'offline': return 'text-gray-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800 border-green-200';
      case 'offline': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'error': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1>CCTV Monitoring & Recognition</h1>
          <p className="text-muted-foreground">
            Real-time classroom monitoring with automated facial recognition
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={autoRefresh ? "default" : "outline"}
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
            Auto Refresh
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{cctvFeeds.filter(f => f.status === 'online').length}</div>
            <p className="text-sm text-muted-foreground">Cameras Online</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{cctvFeeds.filter(f => f.status === 'error').length}</div>
            <p className="text-sm text-muted-foreground">Cameras Error</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{cctvFeeds.reduce((acc, f) => acc + f.studentsDetected, 0)}</div>
            <p className="text-sm text-muted-foreground">Students Detected</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(cctvFeeds.filter(f => f.status === 'online').reduce((acc, f) => acc + f.recognitionAccuracy, 0) / cctvFeeds.filter(f => f.status === 'online').length) || 0}%
            </div>
            <p className="text-sm text-muted-foreground">Avg Recognition</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed View */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Live Feed - {selectedFeedData?.classroom}
                </CardTitle>
                <div className="flex gap-2">
                  <Select value={selectedFeed} onValueChange={setSelectedFeed}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {cctvFeeds.map((feed) => (
                        <SelectItem key={feed.id} value={feed.id}>
                          {feed.classroom} ({feed.class})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Video Feed Simulation */}
                <div className="aspect-video bg-black rounded-lg relative overflow-hidden">
                  {selectedFeedData?.status === 'online' ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="relative">
                          <div className="w-full h-full bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                            <div className="text-center">
                              <Camera className="h-16 w-16 mx-auto mb-4 opacity-80" />
                              <p className="text-lg">Live CCTV Feed</p>
                              <p className="text-sm opacity-80">{selectedFeedData.classroom}</p>
                            </div>
                          </div>
                          
                          {/* Recognition Overlays */}
                          {selectedFeedData.currentLecture && (
                            <>
                              <div className="absolute top-20 left-20 w-24 h-24 border-2 border-green-400 rounded-lg">
                                <div className="absolute -top-6 left-0 bg-green-400 text-black px-2 py-1 rounded text-xs">
                                  Student A (96%)
                                </div>
                              </div>
                              <div className="absolute top-32 right-24 w-20 h-20 border-2 border-green-400 rounded-lg">
                                <div className="absolute -top-6 right-0 bg-green-400 text-black px-2 py-1 rounded text-xs">
                                  Student B (94%)
                                </div>
                              </div>
                              <div className="absolute bottom-20 left-32 w-22 h-22 border-2 border-yellow-400 rounded-lg">
                                <div className="absolute -bottom-6 left-0 bg-yellow-400 text-black px-2 py-1 rounded text-xs">
                                  Unknown (78%)
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                        
                        {/* Live Indicator */}
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-500">
                            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                            LIVE
                          </Badge>
                        </div>
                        
                        {/* Recognition Stats Overlay */}
                        <div className="absolute bottom-4 left-4 bg-black/70 p-3 rounded-lg">
                          <div className="text-sm space-y-1">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span>{selectedFeedData.studentsDetected}/{selectedFeedData.expectedStudents} detected</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Eye className="h-4 w-4" />
                              <span>{selectedFeedData.recognitionAccuracy}% accuracy</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-red-900/20">
                      <div className="text-center text-red-400">
                        <AlertTriangle className="h-16 w-16 mx-auto mb-4" />
                        <p className="text-lg">Camera Offline</p>
                        <p className="text-sm">Connection Error</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Feed Status and Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Badge className={getStatusBadge(selectedFeedData?.status || 'offline')}>
                      {selectedFeedData?.status?.toUpperCase()}
                    </Badge>
                    {selectedFeedData?.currentLecture && (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Lecture: {selectedFeedData.currentLecture}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant={isRecording ? "destructive" : "outline"} 
                      size="sm"
                      onClick={() => setIsRecording(!isRecording)}
                    >
                      {isRecording ? (
                        <>
                          <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                          Recording
                        </>
                      ) : (
                        'Start Recording'
                      )}
                    </Button>
                  </div>
                </div>

                {/* Attendance Progress */}
                {selectedFeedData && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Attendance Progress</span>
                      <span>{selectedFeedData.studentsDetected}/{selectedFeedData.expectedStudents}</span>
                    </div>
                    <Progress 
                      value={(selectedFeedData.studentsDetected / selectedFeedData.expectedStudents) * 100} 
                      className="h-2"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feed List and Recognition Logs */}
        <div className="space-y-4">
          {/* All Feeds Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                All Classrooms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cctvFeeds.map((feed) => (
                  <div 
                    key={feed.id} 
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedFeed === feed.id ? 'bg-primary/5 border-primary' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedFeed(feed.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${
                          feed.status === 'online' ? 'bg-green-500' : 
                          feed.status === 'error' ? 'bg-red-500' : 'bg-gray-500'
                        }`}></div>
                        <span className="font-medium text-sm">{feed.classroom}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">{feed.class}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div className="flex justify-between">
                        <span>Students:</span>
                        <span>{feed.studentsDetected}/{feed.expectedStudents}</span>
                      </div>
                      {feed.currentLecture && (
                        <div className="text-blue-600 truncate">{feed.currentLecture}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Recognition Logs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5" />
                Recent Recognitions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recognitionLogs.length === 0 ? (
                  <div className="text-center py-4 text-muted-foreground">
                    <UserCheck className="h-6 w-6 mx-auto mb-2" />
                    <p className="text-sm">No recent recognitions</p>
                  </div>
                ) : (
                  recognitionLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex items-center gap-3 p-2 bg-muted/30 rounded-lg">
                      <ImageWithFallback
                        src={log.image}
                        alt={log.studentName}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{log.studentName}</p>
                        <p className="text-xs text-muted-foreground">{log.studentId}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="text-xs mb-1">
                          {Math.round(log.confidence)}%
                        </Badge>
                        <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}