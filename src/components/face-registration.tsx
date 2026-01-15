import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Camera, Upload, User, Check, X, Loader2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FaceRegistration() {
  const [registrationStep, setRegistrationStep] = useState<'form' | 'capture' | 'processing' | 'complete'>('form');
  const [studentData, setStudentData] = useState({
    id: '',
    name: '',
    email: '',
    class: '',
    department: ''
  });
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistrationStep('capture');
  };

  const simulateCapture = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setCapturedImage("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face");
      setIsProcessing(false);
      setRegistrationStep('processing');
      
      setTimeout(() => {
        setRegistrationStep('complete');
      }, 2000);
    }, 1500);
  };

  const resetRegistration = () => {
    setRegistrationStep('form');
    setStudentData({ id: '', name: '', email: '', class: '', department: '' });
    setCapturedImage(null);
    setIsProcessing(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Face Registration</h1>
        <p className="text-muted-foreground">
          Register new students for facial recognition attendance
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        {registrationStep === 'form' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Student Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input
                      id="studentId"
                      placeholder="STU001"
                      value={studentData.id}
                      onChange={(e) => setStudentData({...studentData, id: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={studentData.name}
                      onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john.doe@university.edu"
                    value={studentData.email}
                    onChange={(e) => setStudentData({...studentData, email: e.target.value})}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="class">Class</Label>
                    <Select onValueChange={(value) => setStudentData({...studentData, class: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="freshman">Freshman</SelectItem>
                        <SelectItem value="sophomore">Sophomore</SelectItem>
                        <SelectItem value="junior">Junior</SelectItem>
                        <SelectItem value="senior">Senior</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Select onValueChange={(value) => setStudentData({...studentData, department: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cs">Computer Science</SelectItem>
                        <SelectItem value="ee">Electrical Engineering</SelectItem>
                        <SelectItem value="me">Mechanical Engineering</SelectItem>
                        <SelectItem value="ba">Business Administration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Continue to Face Capture
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {registrationStep === 'capture' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Face Capture
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="mx-auto w-64 h-64 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                  {isProcessing ? (
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 className="h-8 w-8 animate-spin" />
                      <p className="text-sm text-muted-foreground">Capturing...</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Camera className="h-12 w-12 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Position face in frame</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center space-y-2">
                <p>Please look directly at the camera</p>
                <p className="text-sm text-muted-foreground">
                  Ensure good lighting and remove any glasses or hats
                </p>
              </div>

              <div className="flex gap-2 justify-center">
                <Button variant="outline" onClick={() => setRegistrationStep('form')}>
                  Back
                </Button>
                <Button onClick={simulateCapture} disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Capturing
                    </>
                  ) : (
                    <>
                      <Camera className="mr-2 h-4 w-4" />
                      Capture Face
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {registrationStep === 'processing' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Processing Face Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                {capturedImage && (
                  <ImageWithFallback
                    src={capturedImage}
                    alt="Captured face"
                    className="mx-auto w-32 h-32 rounded-full object-cover"
                  />
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                  <span>Analyzing facial features...</span>
                </div>
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                  <span>Creating facial embedding...</span>
                </div>
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                  <span>Storing in database...</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {registrationStep === 'complete' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                Registration Complete
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                {capturedImage && (
                  <ImageWithFallback
                    src={capturedImage}
                    alt="Registered student"
                    className="mx-auto w-32 h-32 rounded-full object-cover"
                  />
                )}
              </div>

              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-lg font-medium">{studentData.name}</p>
                  <p className="text-muted-foreground">Successfully registered for facial recognition</p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Student ID:</span>
                    <span className="font-medium">{studentData.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Class:</span>
                    <span className="font-medium capitalize">{studentData.class}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Department:</span>
                    <Badge variant="secondary">{studentData.department?.toUpperCase()}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Recognition Status:</span>
                    <Badge className="bg-green-500">Active</Badge>
                  </div>
                </div>
              </div>

              <Button onClick={resetRegistration} className="w-full">
                Register Another Student
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}