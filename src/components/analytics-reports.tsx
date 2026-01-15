import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, Calendar, Download, Users, Clock, AlertTriangle } from "lucide-react";

export function AnalyticsReports() {
  // Mock data for charts
  const weeklyAttendanceData = [
    { day: 'Mon', attendance: 142, total: 156 },
    { day: 'Tue', attendance: 138, total: 156 },
    { day: 'Wed', attendance: 145, total: 156 },
    { day: 'Thu', attendance: 140, total: 156 },
    { day: 'Fri', attendance: 134, total: 156 },
    { day: 'Sat', attendance: 89, total: 156 },
    { day: 'Sun', attendance: 92, total: 156 }
  ];

  const monthlyTrendData = [
    { month: 'Aug', rate: 88.5 },
    { month: 'Sep', rate: 90.2 },
    { month: 'Oct', rate: 87.8 },
    { month: 'Nov', rate: 91.5 },
    { month: 'Dec', rate: 89.7 },
    { month: 'Jan', rate: 91.2 }
  ];

  const departmentData = [
    { name: 'Computer Science', attendance: 94.2, color: '#8884d8' },
    { name: 'Electrical Eng', attendance: 89.5, color: '#82ca9d' },
    { name: 'Mechanical Eng', attendance: 87.8, color: '#ffc658' },
    { name: 'Business Admin', attendance: 91.3, color: '#ff7300' }
  ];

  const timeSlotData = [
    { time: '8:00 AM', students: 45 },
    { time: '9:00 AM', students: 78 },
    { time: '10:00 AM', students: 65 },
    { time: '11:00 AM', students: 52 },
    { time: '12:00 PM', students: 38 },
    { time: '1:00 PM', students: 42 },
    { time: '2:00 PM', students: 67 },
    { time: '3:00 PM', students: 54 },
    { time: '4:00 PM', students: 41 }
  ];

  const lowAttendanceStudents = [
    { name: "David Wilson", studentId: "STU004", rate: 73.5, trend: "down" },
    { name: "Frank Chen", studentId: "STU006", rate: 68.2, trend: "down" },
    { name: "Grace Kim", studentId: "STU008", rate: 71.8, trend: "up" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1>Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive attendance analytics and insights
          </p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="last30">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last7">Last 7 days</SelectItem>
              <SelectItem value="last30">Last 30 days</SelectItem>
              <SelectItem value="last90">Last 90 days</SelectItem>
              <SelectItem value="semester">This semester</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Attendance</p>
                <p className="text-2xl font-bold">91.2%</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+2.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Weekly Average</p>
                <p className="text-2xl font-bold">89.7%</p>
              </div>
              <div className="flex items-center gap-1 text-red-600">
                <TrendingDown className="h-4 w-4" />
                <span className="text-sm">-1.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recognition Accuracy</p>
                <p className="text-2xl font-bold">98.2%</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+0.8%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">At-Risk Students</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Weekly Attendance Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'attendance' ? `${value} students` : `${value} total`,
                    name === 'attendance' ? 'Present' : 'Total'
                  ]}
                />
                <Bar dataKey="attendance" fill="#8884d8" />
                <Bar dataKey="total" fill="#e0e0e0" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Attendance Trend (6 Months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip formatter={(value) => [`${value}%`, 'Attendance Rate']} />
                <Line type="monotone" dataKey="rate" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Department Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentData.map((dept, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: dept.color }}
                    ></div>
                    <span className="font-medium">{dept.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={dept.attendance >= 90 ? "default" : "secondary"}>
                      {dept.attendance}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Peak Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Recognition Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={timeSlotData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} students`, 'Recognized']} />
                <Bar dataKey="students" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Low Attendance Alert */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            Low Attendance Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lowAttendanceStudents.map((student, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.studentId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="destructive">{student.rate}%</Badge>
                  <div className="flex items-center gap-1">
                    {student.trend === "down" ? (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    ) : (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  <Button size="sm" variant="outline">
                    Contact
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}