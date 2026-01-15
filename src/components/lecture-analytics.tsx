import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { 
  BookOpen, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  Clock,
  AlertTriangle,
  CheckCircle,
  Download,
  Filter,
  BarChart3
} from "lucide-react";

interface LectureData {
  id: string;
  subject: string;
  class: string;
  faculty: string;
  date: string;
  startTime: string;
  endTime: string;
  totalStudents: number;
  presentStudents: number;
  attendanceRate: number;
  avgEngagement: number;
  recognitionAccuracy: number;
}

interface ClassAnalytics {
  class: string;
  totalLectures: number;
  avgAttendance: number;
  trend: 'up' | 'down' | 'stable';
  lowAttendanceLectures: number;
}

export function LectureAnalytics() {
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [dateRange, setDateRange] = useState("week");

  // Mock lecture data
  const lectureData: LectureData[] = [
    {
      id: "1",
      subject: "Engineering Mathematics",
      class: "FE-A",
      faculty: "Dr. Smith",
      date: "2024-01-20",
      startTime: "09:00",
      endTime: "10:00",
      totalStudents: 45,
      presentStudents: 42,
      attendanceRate: 93.3,
      avgEngagement: 87.5,
      recognitionAccuracy: 97.8
    },
    {
      id: "2",
      subject: "Data Structures",
      class: "SE-COMP-A",
      faculty: "Prof. Johnson",
      date: "2024-01-20",
      startTime: "10:15",
      endTime: "11:15",
      totalStudents: 48,
      presentStudents: 46,
      attendanceRate: 95.8,
      avgEngagement: 92.3,
      recognitionAccuracy: 98.5
    },
    {
      id: "3",
      subject: "Object Oriented Programming",
      class: "SE-COMP-B",
      faculty: "Dr. Davis",
      date: "2024-01-20",
      startTime: "11:30",
      endTime: "12:30",
      totalStudents: 47,
      presentStudents: 38,
      attendanceRate: 80.9,
      avgEngagement: 75.2,
      recognitionAccuracy: 96.1
    },
    {
      id: "4",
      subject: "Machine Learning",
      class: "BE-COMP",
      faculty: "Prof. Wilson",
      date: "2024-01-19",
      startTime: "14:00",
      endTime: "15:00",
      totalStudents: 38,
      presentStudents: 36,
      attendanceRate: 94.7,
      avgEngagement: 89.8,
      recognitionAccuracy: 98.2
    },
    {
      id: "5",
      subject: "Engineering Physics",
      class: "FE-B",
      faculty: "Dr. Brown",
      date: "2024-01-19",
      startTime: "15:15",
      endTime: "16:15",
      totalStudents: 43,
      presentStudents: 35,
      attendanceRate: 81.4,
      avgEngagement: 78.6,
      recognitionAccuracy: 95.7
    }
  ];

  // Mock weekly attendance trend
  const weeklyTrend = [
    { day: 'Mon', attendance: 88.5 },
    { day: 'Tue', attendance: 91.2 },
    { day: 'Wed', attendance: 89.7 },
    { day: 'Thu', attendance: 93.1 },
    { day: 'Fri', attendance: 85.3 },
  ];

  // Mock subject-wise performance
  const subjectPerformance = [
    { subject: 'Engineering Math', attendance: 92.5, lectures: 15 },
    { subject: 'Data Structures', attendance: 95.2, lectures: 12 },
    { subject: 'OOP', attendance: 88.7, lectures: 14 },
    { subject: 'Machine Learning', attendance: 96.1, lectures: 8 },
    { subject: 'Physics', attendance: 83.4, lectures: 16 }
  ];

  // Mock class analytics
  const classAnalytics: ClassAnalytics[] = [
    { class: 'FE-A', totalLectures: 45, avgAttendance: 91.2, trend: 'up', lowAttendanceLectures: 2 },
    { class: 'FE-B', totalLectures: 42, avgAttendance: 87.8, trend: 'down', lowAttendanceLectures: 5 },
    { class: 'SE-COMP-A', totalLectures: 38, avgAttendance: 94.6, trend: 'up', lowAttendanceLectures: 1 },
    { class: 'SE-COMP-B', totalLectures: 36, avgAttendance: 89.3, trend: 'stable', lowAttendanceLectures: 3 },
    { class: 'TE-COMP', totalLectures: 32, avgAttendance: 92.1, trend: 'up', lowAttendanceLectures: 2 },
    { class: 'BE-COMP', totalLectures: 28, avgAttendance: 95.4, trend: 'up', lowAttendanceLectures: 0 }
  ];

  // Filter lectures based on selections
  const filteredLectures = lectureData.filter(lecture => {
    const classMatch = selectedClass === "all" || lecture.class === selectedClass;
    const subjectMatch = selectedSubject === "all" || lecture.subject === selectedSubject;
    return classMatch && subjectMatch;
  });

  const getAttendanceColor = (rate: number) => {
    if (rate >= 90) return 'text-green-600';
    if (rate >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <div className="h-4 w-4 rounded-full bg-gray-400"></div>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1>Lecture Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Detailed analysis of attendance patterns and lecture performance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Analytics Period
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Date Range</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="semester">This Semester</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Class</label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="FE-A">FE-A</SelectItem>
                  <SelectItem value="FE-B">FE-B</SelectItem>
                  <SelectItem value="SE-COMP-A">SE-COMP-A</SelectItem>
                  <SelectItem value="SE-COMP-B">SE-COMP-B</SelectItem>
                  <SelectItem value="TE-COMP">TE-COMP</SelectItem>
                  <SelectItem value="BE-COMP">BE-COMP</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="Engineering Mathematics">Engineering Mathematics</SelectItem>
                  <SelectItem value="Data Structures">Data Structures</SelectItem>
                  <SelectItem value="Object Oriented Programming">OOP</SelectItem>
                  <SelectItem value="Machine Learning">Machine Learning</SelectItem>
                  <SelectItem value="Engineering Physics">Engineering Physics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{filteredLectures.length}</div>
            <p className="text-sm text-muted-foreground">Total Lectures</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {Math.round(filteredLectures.reduce((acc, l) => acc + l.attendanceRate, 0) / filteredLectures.length) || 0}%
            </div>
            <p className="text-sm text-muted-foreground">Avg Attendance</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(filteredLectures.reduce((acc, l) => acc + l.recognitionAccuracy, 0) / filteredLectures.length) || 0}%
            </div>
            <p className="text-sm text-muted-foreground">Recognition Accuracy</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {filteredLectures.filter(l => l.attendanceRate < 80).length}
            </div>
            <p className="text-sm text-muted-foreground">Low Attendance</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Weekly Attendance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                <Line type="monotone" dataKey="attendance" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Subject-wise Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                <Bar dataKey="attendance" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Class Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Class Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {classAnalytics.map((classData, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <p className="font-medium">{classData.class}</p>
                      <p className="text-xs text-muted-foreground">{classData.totalLectures} lectures</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className={`font-medium ${getAttendanceColor(classData.avgAttendance)}`}>
                        {classData.avgAttendance}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {classData.lowAttendanceLectures} low attendance
                      </p>
                    </div>
                    {getTrendIcon(classData.trend)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Lectures Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Lecture Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredLectures.slice(0, 5).map((lecture) => (
                <div key={lecture.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium">{lecture.subject}</p>
                      <p className="text-sm text-muted-foreground">{lecture.class} • {lecture.faculty}</p>
                    </div>
                    <Badge variant={lecture.attendanceRate >= 90 ? "default" : lecture.attendanceRate >= 75 ? "secondary" : "destructive"}>
                      {lecture.attendanceRate.toFixed(1)}%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Attendance: {lecture.presentStudents}/{lecture.totalStudents}</span>
                      <span>Recognition: {lecture.recognitionAccuracy}%</span>
                    </div>
                    <Progress value={lecture.attendanceRate} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Lecture Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Detailed Lecture Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Faculty</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Recognition</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLectures.map((lecture) => (
                <TableRow key={lecture.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{lecture.date}</p>
                      <p className="text-sm text-muted-foreground">{lecture.startTime} - {lecture.endTime}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{lecture.subject}</TableCell>
                  <TableCell>{lecture.class}</TableCell>
                  <TableCell>{lecture.faculty}</TableCell>
                  <TableCell>
                    <div>
                      <p className={`font-medium ${getAttendanceColor(lecture.attendanceRate)}`}>
                        {lecture.attendanceRate.toFixed(1)}%
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {lecture.presentStudents}/{lecture.totalStudents}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{lecture.recognitionAccuracy}%</Badge>
                  </TableCell>
                  <TableCell>
                    {lecture.attendanceRate >= 90 ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : lecture.attendanceRate < 75 ? (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    ) : (
                      <div className="h-4 w-4 rounded-full bg-yellow-500"></div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}