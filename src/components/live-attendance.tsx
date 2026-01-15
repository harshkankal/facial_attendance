import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Camera, Play, Square, Users, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface RecognizedStudent {
  id: string;
  name: string;
  studentId: string;
  confidence: number;
  timestamp: string;
  image: string;
}

export function LiveAttendance() {
  const [isCapturing, setIsCapturing] = useState(false);
  const [recognizedStudents, setRecognizedStudents] = useState<RecognizedStudent[]>([]);
  const [totalRecognized, setTotalRecognized] = useState(0);

  // Mock student data for simulation
  const mockStudents = [
    { name: "Alice Johnson", studentId: "STU001", image: "https://images.unsplash.com/photo-1494790108755-2616b9c87e8c?w=150&h=150&fit=crop&crop=face" },
    { name: "Bob Smith", studentId: "STU002", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
    { name: "Carol Davis", studentId: "STU003", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
    { name: "David Wilson", studentId: "STU004", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" },
    { name: "Eva Martinez", studentId: "STU005", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face" }
  ];

  // Simulate face recognition
  useEffect(() => {
    if (!isCapturing) return;

    const interval = setInterval(() => {
      // Randomly recognize a student
      if (Math.random() > 0.3) {
        const randomStudent = mockStudents[Math.floor(Math.random() * mockStudents.length)];
        const confidence = 85 + Math.random() * 15; // 85-100% confidence
        
        const newRecognition: RecognizedStudent = {
          id: `${randomStudent.studentId}-${Date.now()}`,
          name: randomStudent.name,
          studentId: randomStudent.studentId,
          confidence: Math.round(confidence),
          timestamp: new Date().toLocaleTimeString(),
          image: randomStudent.image
        };

        setRecognizedStudents(prev => [newRecognition, ...prev.slice(0, 9)]); // Keep only 10 recent
        setTotalRecognized(prev => prev + 1);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isCapturing]);

  const startCapture = () => {
    setIsCapturing(true);
    setRecognizedStudents([]);
    setTotalRecognized(0);
  };

  const stopCapture = () => {
    setIsCapturing(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Live Attendance Capture</h1>
        <p className="text-muted-foreground">
          Monitor real-time facial recognition and attendance marking
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Camera View */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Camera Feed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="aspect-video bg-black rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {isCapturing ? (
                      <div className="text-center text-white">
                        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p>Scanning for faces...</p>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-500">
                            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                            LIVE
                          </Badge>
                        </div>
                        
                        {/* Simulated face detection overlay */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="w-32 h-32 border-2 border-green-400 rounded-lg animate-pulse">
                            <div className="absolute -top-6 left-0 bg-green-400 text-black px-2 py-1 rounded text-sm">
                              Face Detected
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-gray-500">
                        <Camera className="h-16 w-16 mx-auto mb-4" />
                        <p>Camera feed will appear here</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 justify-center">
                  {!isCapturing ? (
                    <Button onClick={startCapture} className="bg-green-600 hover:bg-green-700">
                      <Play className="mr-2 h-4 w-4" />
                      Start Attendance Capture
                    </Button>
                  ) : (
                    <Button onClick={stopCapture} variant="destructive">
                      <Square className="mr-2 h-4 w-4" />
                      Stop Capture
                    </Button>
                  )}
                </div>

                {/* Live Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{totalRecognized}</div>
                      <p className="text-sm text-muted-foreground">Recognized</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold">{recognizedStudents.length > 0 ? Math.round(recognizedStudents.reduce((acc, s) => acc + s.confidence, 0) / recognizedStudents.length) : 0}%</div>
                      <p className="text-sm text-muted-foreground">Avg Confidence</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{isCapturing ? 'ON' : 'OFF'}</div>
                      <p className="text-sm text-muted-foreground">System Status</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Recognitions */}
        <div>
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recent Recognitions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recognizedStudents.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="h-8 w-8 mx-auto mb-2" />
                    <p>No recognitions yet</p>
                    <p className="text-sm">Start capture to see results</p>
                  </div>
                ) : (
                  recognizedStudents.map((student) => (
                    <div key={student.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <ImageWithFallback
                        src={student.image}
                        alt={student.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.studentId}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={student.confidence >= 95 ? "default" : "secondary"} className="mb-1">
                          {student.confidence}%
                        </Badge>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {student.timestamp}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* System Alerts */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Camera feed stable</span>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Recognition engine active</span>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Database connected</span>
                </div>
                {isCapturing && (
                  <div className="flex items-center gap-2 text-blue-600">
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm">Live capture active</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}