import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Users, Search, Filter, Download, Eye, Trash2, UserCheck, UserX } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Student {
  id: string;
  name: string;
  studentId: string;
  email: string;
  class: string;
  department: string;
  registrationDate: string;
  lastSeen: string;
  attendanceRate: number;
  status: 'active' | 'inactive';
  image: string;
}

export function StudentDatabase() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock student data
  const students: Student[] = [
    {
      id: "1",
      name: "Alice Johnson",
      studentId: "STU001",
      email: "alice.johnson@university.edu",
      class: "Senior",
      department: "Computer Science",
      registrationDate: "2024-01-15",
      lastSeen: "2024-01-20 09:15 AM",
      attendanceRate: 94.5,
      status: "active",
      image: "https://images.unsplash.com/photo-1494790108755-2616b9c87e8c?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "2", 
      name: "Bob Smith",
      studentId: "STU002",
      email: "bob.smith@university.edu",
      class: "Junior",
      department: "Electrical Engineering",
      registrationDate: "2024-01-16",
      lastSeen: "2024-01-20 08:45 AM",
      attendanceRate: 87.2,
      status: "active",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "3",
      name: "Carol Davis",
      studentId: "STU003", 
      email: "carol.davis@university.edu",
      class: "Sophomore",
      department: "Business Administration",
      registrationDate: "2024-01-17",
      lastSeen: "2024-01-19 02:30 PM",
      attendanceRate: 91.8,
      status: "active",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "4",
      name: "David Wilson",
      studentId: "STU004",
      email: "david.wilson@university.edu", 
      class: "Freshman",
      department: "Mechanical Engineering",
      registrationDate: "2024-01-18",
      lastSeen: "2024-01-18 11:20 AM",
      attendanceRate: 73.5,
      status: "active",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "5",
      name: "Eva Martinez",
      studentId: "STU005",
      email: "eva.martinez@university.edu",
      class: "Senior",
      department: "Computer Science", 
      registrationDate: "2024-01-19",
      lastSeen: "2024-01-20 10:05 AM",
      attendanceRate: 96.3,
      status: "active",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "6",
      name: "Frank Chen",
      studentId: "STU006",
      email: "frank.chen@university.edu",
      class: "Junior",
      department: "Computer Science",
      registrationDate: "2024-01-10",
      lastSeen: "2024-01-15 03:45 PM",
      attendanceRate: 68.2,
      status: "inactive",
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&h=150&fit=crop&crop=face"
    }
  ];

  // Filter students based on search and filters
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = departmentFilter === "all" || student.department === departmentFilter;
    const matchesStatus = statusFilter === "all" || student.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getAttendanceColor = (rate: number) => {
    if (rate >= 90) return "text-green-600";
    if (rate >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const getAttendanceBadgeVariant = (rate: number): "default" | "secondary" | "destructive" => {
    if (rate >= 90) return "default";
    if (rate >= 75) return "secondary";
    return "destructive";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Student Database</h1>
        <p className="text-muted-foreground">
          Manage registered students and view their attendance records
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-sm text-muted-foreground">Total Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{students.filter(s => s.status === 'active').length}</div>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{students.filter(s => s.status === 'inactive').length}</div>
            <p className="text-sm text-muted-foreground">Inactive</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{Math.round(students.reduce((acc, s) => acc + s.attendanceRate, 0) / students.length)}%</div>
            <p className="text-sm text-muted-foreground">Avg Attendance</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Student Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                  <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                  <SelectItem value="Business Administration">Business Administration</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Student Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Attendance Rate</TableHead>
                  <TableHead>Last Seen</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <ImageWithFallback
                          src={student.image}
                          alt={student.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono">{student.studentId}</TableCell>
                    <TableCell>{student.department}</TableCell>
                    <TableCell>{student.class}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={getAttendanceBadgeVariant(student.attendanceRate)}>
                          {student.attendanceRate}%
                        </Badge>
                        {student.attendanceRate >= 90 ? (
                          <UserCheck className="h-4 w-4 text-green-600" />
                        ) : student.attendanceRate < 75 ? (
                          <UserX className="h-4 w-4 text-red-600" />
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{student.lastSeen}</TableCell>
                    <TableCell>
                      <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="h-8 w-8 mx-auto mb-2" />
              <p>No students found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}