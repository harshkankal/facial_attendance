import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Alert, AlertDescription } from "./ui/alert";
import { 
  UserPlus, 
  Search, 
  CheckCircle, 
  XCircle, 
  Calendar,
  Clock,
  User,
  AlertTriangle,
  Save,
  Undo
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  division: string;
  email: string;
  presentToday: boolean;
  lastAttendance?: string;
  attendanceMethod?: 'facial' | 'rfid' | 'manual';
}

interface ManualAttendanceEntry {
  studentId: string;
  date: string;
  subject: string;
  lecture: string;
  status: 'present' | 'absent';
  reason?: string;
  addedBy: string;
  timestamp: string;
}

export function ManualAttendance() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedLecture, setSelectedLecture] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [manualEntries, setManualEntries] = useState<ManualAttendanceEntry[]>([]);
  const [bulkReason, setBulkReason] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);

  // Mock student data
  const mockStudents: Student[] = [
    { id: "ST001", name: "Alex Johnson", rollNumber: "FE001", class: "FE", division: "A", email: "alex@university.edu", presentToday: true, lastAttendance: "2024-01-15 09:30", attendanceMethod: 'facial' },
    { id: "ST002", name: "Sarah Miller", rollNumber: "FE002", class: "FE", division: "A", email: "sarah@university.edu", presentToday: false, lastAttendance: "2024-01-14 10:15", attendanceMethod: 'rfid' },
    { id: "ST003", name: "Mike Chen", rollNumber: "FE003", class: "FE", division: "A", email: "mike@university.edu", presentToday: true, lastAttendance: "2024-01-15 09:45", attendanceMethod: 'facial' },
    { id: "ST004", name: "Emma Davis", rollNumber: "FE004", class: "FE", division: "A", email: "emma@university.edu", presentToday: false, lastAttendance: "2024-01-13 11:20" },
    { id: "ST005", name: "James Wilson", rollNumber: "FE005", class: "FE", division: "A", email: "james@university.edu", presentToday: false, lastAttendance: "2024-01-12 14:30" },
  ];

  const subjects = ["Mathematics", "Physics", "Chemistry", "Programming", "English"];
  const lectures = ["Lecture 1", "Lecture 2", "Practical", "Tutorial"];

  const loadStudents = () => {
    if (!selectedClass || !selectedDivision) {
      toast.error("Please select class and division first");
      return;
    }
    
    // Filter students based on selection
    const filteredStudents = mockStudents.filter(
      student => student.class === selectedClass && student.division === selectedDivision
    );
    
    setStudents(filteredStudents);
    toast.success(`Loaded ${filteredStudents.length} students`);
  };

  const toggleStudentAttendance = (studentId: string) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, presentToday: !student.presentToday }
        : student
    ));
  };

  const markAllPresent = () => {
    setStudents(prev => prev.map(student => ({ ...student, presentToday: true })));
    toast.success("Marked all students as present");
  };

  const markAllAbsent = () => {
    setStudents(prev => prev.map(student => ({ ...student, presentToday: false })));
    toast.success("Marked all students as absent");
  };

  const resetAttendance = () => {
    setStudents(prev => prev.map(student => ({ 
      ...student, 
      presentToday: student.attendanceMethod === 'facial' || student.attendanceMethod === 'rfid' 
    })));
    toast.info("Reset to automatic attendance");
  };

  const saveAttendance = () => {
    if (!selectedSubject || !selectedLecture) {
      toast.error("Please select subject and lecture");
      return;
    }

    const newEntries: ManualAttendanceEntry[] = students.map(student => ({
      studentId: student.id,
      date: selectedDate,
      subject: selectedSubject,
      lecture: selectedLecture,
      status: student.presentToday ? 'present' : 'absent',
      reason: bulkReason || undefined,
      addedBy: "Admin",
      timestamp: new Date().toISOString()
    }));

    setManualEntries(prev => [...newEntries, ...prev]);
    
    const presentCount = students.filter(s => s.presentToday).length;
    const absentCount = students.length - presentCount;
    
    toast.success(`Attendance saved: ${presentCount} present, ${absentCount} absent`);
    setBulkReason("");
  };

  const addIndividualAttendance = (studentData: {
    studentId: string;
    name: string;
    status: 'present' | 'absent';
    reason: string;
  }) => {
    if (!selectedSubject || !selectedLecture || !studentData.studentId) {
      toast.error("Please fill all required fields");
      return;
    }

    const newEntry: ManualAttendanceEntry = {
      studentId: studentData.studentId,
      date: selectedDate,
      subject: selectedSubject,
      lecture: selectedLecture,
      status: studentData.status,
      reason: studentData.reason,
      addedBy: "Admin",
      timestamp: new Date().toISOString()
    };

    setManualEntries(prev => [newEntry, ...prev]);
    toast.success(`Manual attendance added for ${studentData.name}`);
    setShowAddDialog(false);
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const presentCount = students.filter(s => s.presentToday).length;
  const absentCount = students.length - presentCount;
  const manuallyAddedCount = students.filter(s => !s.attendanceMethod).length;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Students Loaded</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{students.length}</div>
            <p className="text-xs text-muted-foreground">
              {selectedClass}-{selectedDivision}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Present</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{presentCount}</div>
            <p className="text-xs text-muted-foreground">
              {students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0}% attendance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Absent</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{absentCount}</div>
            <p className="text-xs text-muted-foreground">
              Need manual verification
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Manual Entries</CardTitle>
            <UserPlus className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{manualEntries.length}</div>
            <p className="text-xs text-muted-foreground">
              Today's manual additions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Manual Attendance Control</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-sm mb-2 block">Class</label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FE">First Year (FE)</SelectItem>
                  <SelectItem value="SE">Second Year (SE)</SelectItem>
                  <SelectItem value="TE">Third Year (TE)</SelectItem>
                  <SelectItem value="BE">Final Year (BE)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm mb-2 block">Division</label>
              <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                <SelectTrigger>
                  <SelectValue placeholder="Select division" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Division A</SelectItem>
                  <SelectItem value="B">Division B</SelectItem>
                  <SelectItem value="C">Division C</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map(subject => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">Lecture</label>
              <Select value={selectedLecture} onValueChange={setSelectedLecture}>
                <SelectTrigger>
                  <SelectValue placeholder="Select lecture" />
                </SelectTrigger>
                <SelectContent>
                  {lectures.map(lecture => (
                    <SelectItem key={lecture} value={lecture}>{lecture}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">Date</label>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={loadStudents} variant="outline">
              <User className="h-4 w-4 mr-2" />
              Load Students
            </Button>
            <Button onClick={markAllPresent} variant="outline" disabled={students.length === 0}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark All Present
            </Button>
            <Button onClick={markAllAbsent} variant="outline" disabled={students.length === 0}>
              <XCircle className="h-4 w-4 mr-2" />
              Mark All Absent
            </Button>
            <Button onClick={resetAttendance} variant="outline" disabled={students.length === 0}>
              <Undo className="h-4 w-4 mr-2" />
              Reset to Auto
            </Button>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Individual
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Individual Attendance</DialogTitle>
                </DialogHeader>
                <IndividualAttendanceForm onSubmit={addIndividualAttendance} />
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Student List */}
      {students.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle>Student Attendance</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-[250px]"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {filteredStudents.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={student.presentToday}
                      onCheckedChange={() => toggleStudentAttendance(student.id)}
                    />
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {student.rollNumber} • {student.id}
                      </p>
                      {student.lastAttendance && (
                        <p className="text-xs text-muted-foreground">
                          Last seen: {new Date(student.lastAttendance).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={student.presentToday ? 'default' : 'secondary'}>
                      {student.presentToday ? 'Present' : 'Absent'}
                    </Badge>
                    {student.attendanceMethod && (
                      <p className="text-xs text-muted-foreground mt-1 capitalize">
                        {student.attendanceMethod} detected
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm mb-2 block">Reason for Manual Entry (Optional)</label>
                <Textarea
                  placeholder="Enter reason for manual attendance changes..."
                  value={bulkReason}
                  onChange={(e) => setBulkReason(e.target.value)}
                  rows={2}
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <Button onClick={saveAttendance} disabled={!selectedSubject || !selectedLecture}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Attendance
                </Button>
                <div className="text-sm text-muted-foreground flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  This will override automatic attendance for selected students
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Manual Entries */}
      {manualEntries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Manual Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {manualEntries.slice(0, 10).map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      entry.status === 'present' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <span className="text-sm font-medium">{entry.studentId}</span>
                      <span className="text-xs text-muted-foreground ml-2">
                        {entry.subject} • {entry.lecture}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={entry.status === 'present' ? 'default' : 'secondary'} className="text-xs">
                      {entry.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground">
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function IndividualAttendanceForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    status: "present" as 'present' | 'absent',
    reason: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ studentId: "", name: "", status: "present", reason: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm mb-2 block">Student ID</label>
        <Input
          placeholder="Enter Student ID"
          value={formData.studentId}
          onChange={(e) => setFormData(prev => ({ ...prev, studentId: e.target.value }))}
          required
        />
      </div>
      
      <div>
        <label className="text-sm mb-2 block">Student Name</label>
        <Input
          placeholder="Enter Student Name"
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="text-sm mb-2 block">Status</label>
        <Select value={formData.status} onValueChange={(value: 'present' | 'absent') => 
          setFormData(prev => ({ ...prev, status: value }))
        }>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="present">Present</SelectItem>
            <SelectItem value="absent">Absent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm mb-2 block">Reason</label>
        <Textarea
          placeholder="Enter reason for manual entry"
          value={formData.reason}
          onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
          rows={3}
        />
      </div>

      <Button type="submit" className="w-full">
        Add Attendance Entry
      </Button>
    </form>
  );
}