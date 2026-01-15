import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  Clock, 
  Camera, 
  Plus,
  Edit,
  Eye,
  Settings,
  BookOpen,
  MapPin
} from "lucide-react";

interface ClassData {
  id: string;
  name: string;
  year: string;
  division: string;
  totalStudents: number;
  presentToday: number;
  avgAttendance: number;
  currentLecture: string | null;
  classroom: string;
  cctvStatus: 'online' | 'offline' | 'maintenance';
}

interface Lecture {
  id: string;
  subject: string;
  faculty: string;
  startTime: string;
  endTime: string;
  classroom: string;
  status: 'scheduled' | 'ongoing' | 'completed';
}

export function ClassManagement() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [isAddingClass, setIsAddingClass] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'lectures'>('grid');

  // Mock class data
  const classes: ClassData[] = [
    {
      id: "fe-a",
      name: "First Year Engineering",
      year: "FE",
      division: "A",
      totalStudents: 45,
      presentToday: 42,
      avgAttendance: 93.2,
      currentLecture: "Engineering Mathematics",
      classroom: "Room 101",
      cctvStatus: 'online'
    },
    {
      id: "fe-b",
      name: "First Year Engineering",
      year: "FE", 
      division: "B",
      totalStudents: 43,
      presentToday: 38,
      avgAttendance: 88.4,
      currentLecture: null,
      classroom: "Room 102",
      cctvStatus: 'online'
    },
    {
      id: "se-comp-a",
      name: "Computer Engineering",
      year: "SE",
      division: "A",
      totalStudents: 48,
      presentToday: 46,
      avgAttendance: 95.8,
      currentLecture: "Data Structures",
      classroom: "Room 201",
      cctvStatus: 'online'
    },
    {
      id: "se-comp-b",
      name: "Computer Engineering",
      year: "SE",
      division: "B", 
      totalStudents: 47,
      presentToday: 43,
      avgAttendance: 91.5,
      currentLecture: "Object Oriented Programming",
      classroom: "Room 202",
      cctvStatus: 'maintenance'
    },
    {
      id: "te-comp",
      name: "Computer Engineering",
      year: "TE",
      division: "A",
      totalStudents: 42,
      presentToday: 40,
      avgAttendance: 94.3,
      currentLecture: null,
      classroom: "Room 301",
      cctvStatus: 'online'
    },
    {
      id: "be-comp",
      name: "Computer Engineering", 
      year: "BE",
      division: "A",
      totalStudents: 38,
      presentToday: 36,
      avgAttendance: 92.7,
      currentLecture: "Machine Learning",
      classroom: "Room 401",
      cctvStatus: 'online'
    }
  ];

  // Mock today's lectures
  const todaysLectures: Lecture[] = [
    {
      id: "1",
      subject: "Engineering Mathematics",
      faculty: "Dr. Smith",
      startTime: "09:00",
      endTime: "10:00",
      classroom: "Room 101",
      status: "ongoing"
    },
    {
      id: "2", 
      subject: "Data Structures",
      faculty: "Prof. Johnson",
      startTime: "10:15",
      endTime: "11:15",
      classroom: "Room 201",
      status: "ongoing"
    },
    {
      id: "3",
      subject: "Object Oriented Programming",
      faculty: "Dr. Davis",
      startTime: "11:30",
      endTime: "12:30",
      classroom: "Room 202",
      status: "scheduled"
    },
    {
      id: "4",
      subject: "Machine Learning",
      faculty: "Prof. Wilson",
      startTime: "14:00",
      endTime: "15:00",
      classroom: "Room 401",
      status: "scheduled"
    }
  ];

  const getCCTVStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-red-500';
      case 'maintenance': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getAttendanceColor = (rate: number) => {
    if (rate >= 90) return 'text-green-600';
    if (rate >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1>Class Management</h1>
          <p className="text-muted-foreground">
            Monitor classes, divisions, and automated CCTV attendance
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={viewMode === 'grid' ? 'default' : 'outline'} 
            onClick={() => setViewMode('grid')}
          >
            <GraduationCap className="h-4 w-4 mr-2" />
            Classes
          </Button>
          <Button 
            variant={viewMode === 'lectures' ? 'default' : 'outline'} 
            onClick={() => setViewMode('lectures')}
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Today's Lectures
          </Button>
          <Dialog open={isAddingClass} onOpenChange={setIsAddingClass}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Class
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Class</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="year" className="text-right">Year</Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FE">First Year (FE)</SelectItem>
                      <SelectItem value="SE">Second Year (SE)</SelectItem>
                      <SelectItem value="TE">Third Year (TE)</SelectItem>
                      <SelectItem value="BE">Final Year (BE)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="division" className="text-right">Division</Label>
                  <Input id="division" placeholder="A, B, C..." className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="branch" className="text-right">Branch</Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select branch" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="comp">Computer Engineering</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                      <SelectItem value="extc">Electronics & Telecom</SelectItem>
                      <SelectItem value="mech">Mechanical Engineering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="classroom" className="text-right">Classroom</Label>
                  <Input id="classroom" placeholder="Room 101" className="col-span-3" />
                </div>
              </div>
              <Button onClick={() => setIsAddingClass(false)}>Add Class</Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{classes.length}</div>
            <p className="text-sm text-muted-foreground">Total Classes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{classes.filter(c => c.cctvStatus === 'online').length}</div>
            <p className="text-sm text-muted-foreground">CCTV Online</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{classes.filter(c => c.currentLecture).length}</div>
            <p className="text-sm text-muted-foreground">Active Lectures</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{Math.round(classes.reduce((acc, c) => acc + c.avgAttendance, 0) / classes.length)}%</div>
            <p className="text-sm text-muted-foreground">Avg Attendance</p>
          </CardContent>
        </Card>
      </div>

      {viewMode === 'grid' ? (
        /* Class Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((classData) => (
            <Card key={classData.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{classData.year} - {classData.division}</CardTitle>
                    <p className="text-sm text-muted-foreground">{classData.name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getCCTVStatusColor(classData.cctvStatus)}`}></div>
                    <Badge variant="outline" className="text-xs">
                      {classData.cctvStatus.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{classData.classroom}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Students</p>
                    <p className="font-medium">{classData.totalStudents}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Present Today</p>
                    <p className="font-medium text-green-600">{classData.presentToday}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Average Attendance</p>
                  <p className={`font-medium ${getAttendanceColor(classData.avgAttendance)}`}>
                    {classData.avgAttendance}%
                  </p>
                </div>

                {classData.currentLecture && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <p className="text-sm font-medium text-blue-800">Live Lecture</p>
                    </div>
                    <p className="text-sm text-blue-600">{classData.currentLecture}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Camera className="h-4 w-4 mr-2" />
                    CCTV Feed
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Today's Lectures View */
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Lectures - {new Date().toLocaleDateString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Faculty</TableHead>
                  <TableHead>Classroom</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todaysLectures.map((lecture) => (
                  <TableRow key={lecture.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{lecture.startTime} - {lecture.endTime}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{lecture.subject}</TableCell>
                    <TableCell>{lecture.faculty}</TableCell>
                    <TableCell>{lecture.classroom}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          lecture.status === 'ongoing' ? 'default' : 
                          lecture.status === 'completed' ? 'secondary' : 'outline'
                        }
                        className={
                          lecture.status === 'ongoing' ? 'bg-green-100 text-green-800 border-green-200' : ''
                        }
                      >
                        {lecture.status === 'ongoing' && <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>}
                        {lecture.status.charAt(0).toUpperCase() + lecture.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Camera className="h-4 w-4 mr-2" />
                          Monitor
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}