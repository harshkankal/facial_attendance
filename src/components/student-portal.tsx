import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { 
  User, 
  CheckCircle, 
  XCircle, 
  Calendar as CalendarIcon, 
  Camera,
  Radio,
  Clock,
  TrendingUp,
  AlertCircle,
  Phone
} from "lucide-react";
import { format } from "date-fns@4.1.0";
import { toast } from "sonner@2.0.3";

interface AttendanceRecord {
  date: string;
  subject: string;
  status: 'present' | 'absent';
  method: 'facial' | 'rfid' | 'manual';
  time?: string;
  lecture: string;
}

interface StudentInfo {
  id: string;
  name: string;
  class: string;
  division: string;
  rollNumber: string;
  email: string;
  phone: string;
}

export function StudentPortal() {
  const [studentId, setStudentId] = useState("");
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [loading, setLoading] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Mock student data
  const mockStudents: { [key: string]: StudentInfo } = {
    "ST001": {
      id: "ST001",
      name: "Alex Johnson",
      class: "FE",
      division: "A",
      rollNumber: "FE001",
      email: "alex.johnson@university.edu",
      phone: "+1234567890"
    },
    "ST002": {
      id: "ST002",
      name: "Sarah Miller",
      class: "SE",
      division: "B",
      rollNumber: "SE012",
      email: "sarah.miller@university.edu",
      phone: "+1234567891"
    },
    "ST003": {
      id: "ST003",
      name: "Mike Chen",
      class: "TE",
      division: "A",
      rollNumber: "TE023",
      email: "mike.chen@university.edu",
      phone: "+1234567892"
    }
  };

  // Mock attendance data generator
  const generateMockAttendance = (studentId: string): AttendanceRecord[] => {
    const subjects = ["Mathematics", "Physics", "Chemistry", "Programming", "English"];
    const lectures = ["Lecture 1", "Lecture 2", "Practical", "Tutorial"];
    const methods: ('facial' | 'rfid' | 'manual')[] = ['facial', 'rfid', 'manual'];
    const records: AttendanceRecord[] = [];

    // Generate last 30 days of attendance
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      // Generate 2-4 records per day
      const recordsPerDay = Math.floor(Math.random() * 3) + 2;
      
      for (let j = 0; j < recordsPerDay; j++) {
        const isPresent = Math.random() > 0.15; // 85% attendance rate
        records.push({
          date: format(date, 'yyyy-MM-dd'),
          subject: subjects[Math.floor(Math.random() * subjects.length)],
          status: isPresent ? 'present' : 'absent',
          method: methods[Math.floor(Math.random() * methods.length)],
          time: isPresent ? `${9 + j}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} AM` : undefined,
          lecture: lectures[j % lectures.length]
        });
      }
    }

    return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const handleStudentLogin = async () => {
    if (!studentId.trim()) {
      toast.error("Please enter your Student ID");
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const student = mockStudents[studentId.toUpperCase()];
      if (student) {
        setStudentInfo(student);
        setAttendanceData(generateMockAttendance(studentId));
        toast.success(`Welcome, ${student.name}!`);
      } else {
        toast.error("Student ID not found. Try ST001, ST002, or ST003");
      }
      setLoading(false);
    }, 1000);
  };

  const handleLogout = () => {
    setStudentInfo(null);
    setAttendanceData([]);
    setStudentId("");
    toast.info("Logged out successfully");
  };

  const enableNotifications = async () => {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotificationsEnabled(true);
        toast.success("Notifications enabled! You'll receive daily attendance updates.");
        
        // Send a test notification
        new Notification("SmartAttend Pro", {
          body: "Daily attendance notifications are now enabled!",
          icon: "/favicon.ico"
        });
      } else {
        toast.error("Notification permission denied");
      }
    } catch (error) {
      toast.error("Notifications not supported in this browser");
    }
  };

  const getTodayAttendance = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return attendanceData.filter(record => record.date === today);
  };

  const getAttendanceStats = () => {
    const totalRecords = attendanceData.length;
    const presentRecords = attendanceData.filter(record => record.status === 'present').length;
    const attendancePercentage = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0;
    
    return {
      total: totalRecords,
      present: presentRecords,
      absent: totalRecords - presentRecords,
      percentage: attendancePercentage
    };
  };

  const getSelectedDateAttendance = () => {
    const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
    return attendanceData.filter(record => record.date === selectedDateStr);
  };

  if (!studentInfo) {
    return (
      <div className="max-w-md mx-auto mt-20">
        <Card>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Student Portal</CardTitle>
            <p className="text-sm text-muted-foreground">
              Enter your Student ID to check your attendance
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm mb-2 block">Student ID</label>
              <Input
                placeholder="Enter your Student ID (e.g., ST001)"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleStudentLogin()}
              />
            </div>
            <Button 
              onClick={handleStudentLogin} 
              className="w-full"
              disabled={loading}
            >
              {loading ? "Checking..." : "Check Attendance"}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Demo IDs: ST001, ST002, ST003
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const todayAttendance = getTodayAttendance();
  const stats = getAttendanceStats();
  const selectedDateAttendance = getSelectedDateAttendance();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl">Welcome, {studentInfo.name}!</h2>
          <p className="text-muted-foreground">
            {studentInfo.class} - Division {studentInfo.division} • Roll No: {studentInfo.rollNumber}
          </p>
        </div>
        <div className="flex gap-2">
          {!notificationsEnabled && (
            <Button onClick={enableNotifications} variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Enable Notifications
            </Button>
          )}
          <Button onClick={handleLogout} variant="outline" size="sm">
            Logout
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Overall Attendance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.percentage}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.present} of {stats.total} lectures
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Today's Status</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{todayAttendance.length}</div>
            <p className="text-xs text-muted-foreground">
              {todayAttendance.filter(r => r.status === 'present').length} present today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">This Week</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {Math.round((todayAttendance.filter(r => r.status === 'present').length / Math.max(todayAttendance.length, 1)) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Weekly attendance rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Recognition Method</CardTitle>
            <Camera className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {todayAttendance.length > 0 ? (
                <div className="flex items-center gap-2">
                  {todayAttendance[0].method === 'facial' && <Camera className="h-3 w-3" />}
                  {todayAttendance[0].method === 'rfid' && <Radio className="h-3 w-3" />}
                  {todayAttendance[0].method === 'manual' && <User className="h-3 w-3" />}
                  <span className="text-sm capitalize">{todayAttendance[0].method}</span>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">No data</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Attendance Alert */}
      {todayAttendance.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <div>
              <p className="font-medium text-yellow-800">No attendance marked today</p>
              <p className="text-sm text-yellow-700">
                Make sure to attend your classes or contact admin if you were present but not marked.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Date Selector and Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Select Date</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border"
              disabled={(date) => date > new Date()}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">
              Attendance for {format(selectedDate, 'PPP')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateAttendance.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CalendarIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No classes on this date</p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedDateAttendance.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        record.status === 'present' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {record.status === 'present' ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <XCircle className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{record.subject}</p>
                        <p className="text-sm text-muted-foreground">
                          {record.lecture} • {record.time || 'Not recorded'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={record.status === 'present' ? 'default' : 'destructive'}>
                        {record.status}
                      </Badge>
                      <div className="flex items-center gap-1 mt-1">
                        {record.method === 'facial' && <Camera className="h-3 w-3" />}
                        {record.method === 'rfid' && <Radio className="h-3 w-3" />}
                        {record.method === 'manual' && <User className="h-3 w-3" />}
                        <span className="text-xs text-muted-foreground capitalize">
                          {record.method}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Attendance History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {attendanceData.slice(0, 10).map((record, index) => (
              <div key={index} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    record.status === 'present' ? 'bg-green-500' : 'bg-red-500'
                  }`}></div>
                  <div>
                    <span className="text-sm font-medium">{record.subject}</span>
                    <span className="text-xs text-muted-foreground ml-2">
                      {format(new Date(record.date), 'MMM dd')}
                    </span>
                  </div>
                </div>
                <Badge variant={record.status === 'present' ? 'default' : 'secondary'} className="text-xs">
                  {record.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}