import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { 
  Radio, 
  User, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  UserCheck,
  AlertTriangle,
  Wifi
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface RFIDScanLog {
  id: string;
  studentId: string;
  studentName: string;
  rfidId: string;
  scanTime: string;
  status: 'success' | 'duplicate' | 'invalid';
  class: string;
  division: string;
}

export function RFIDAttendance() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [rfidReaderStatus, setRfidReaderStatus] = useState<'online' | 'offline'>('online');
  const [scanLogs, setScanLogs] = useState<RFIDScanLog[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  // Mock RFID scan data
  const mockStudents = [
    { id: "ST001", name: "Alex Johnson", rfidId: "RFID001", class: "FE", division: "A" },
    { id: "ST002", name: "Sarah Miller", rfidId: "RFID002", class: "FE", division: "A" },
    { id: "ST003", name: "Mike Chen", rfidId: "RFID003", class: "SE", division: "B" },
    { id: "ST004", name: "Emma Davis", rfidId: "RFID004", class: "TE", division: "A" },
    { id: "ST005", name: "James Wilson", rfidId: "RFID005", class: "BE", division: "B" },
  ];

  // Simulate RFID scans
  useEffect(() => {
    const interval = setInterval(() => {
      if (isScanning && selectedClass && selectedDivision) {
        const randomStudent = mockStudents[Math.floor(Math.random() * mockStudents.length)];
        const isDuplicate = scanLogs.some(log => 
          log.studentId === randomStudent.id && 
          new Date(log.scanTime).toDateString() === new Date().toDateString()
        );
        
        const newScan: RFIDScanLog = {
          id: `scan_${Date.now()}`,
          studentId: randomStudent.id,
          studentName: randomStudent.name,
          rfidId: randomStudent.rfidId,
          scanTime: new Date().toISOString(),
          status: isDuplicate ? 'duplicate' : 'success',
          class: selectedClass,
          division: selectedDivision
        };

        setScanLogs(prev => [newScan, ...prev.slice(0, 49)]);
        
        if (!isDuplicate) {
          toast.success(`Attendance marked for ${randomStudent.name}`);
        } else {
          toast.warning(`Duplicate scan detected for ${randomStudent.name}`);
        }
      }
    }, 3000 + Math.random() * 4000); // Random interval between 3-7 seconds

    return () => clearInterval(interval);
  }, [isScanning, selectedClass, selectedDivision, scanLogs]);

  const startScanning = () => {
    if (!selectedClass || !selectedDivision) {
      toast.error("Please select class and division first");
      return;
    }
    setIsScanning(true);
    toast.success("RFID scanning started");
  };

  const stopScanning = () => {
    setIsScanning(false);
    toast.info("RFID scanning stopped");
  };

  const filteredLogs = scanLogs.filter(log =>
    log.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.rfidId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const todayScans = scanLogs.filter(log =>
    new Date(log.scanTime).toDateString() === new Date().toDateString()
  );

  const successfulScans = todayScans.filter(log => log.status === 'success').length;
  const duplicateScans = todayScans.filter(log => log.status === 'duplicate').length;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">RFID Reader Status</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${rfidReaderStatus === 'online' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="capitalize">{rfidReaderStatus}</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <Wifi className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Signal: Strong</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Today's Scans</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{todayScans.length}</div>
            <p className="text-xs text-muted-foreground">
              {successfulScans} successful, {duplicateScans} duplicates
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {todayScans.length > 0 ? Math.round((successfulScans / todayScans.length) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Successful RFID reads
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Scanning Status</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant={isScanning ? "default" : "secondary"}>
                {isScanning ? "Active" : "Inactive"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {isScanning ? "Waiting for RFID cards..." : "Scanner idle"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle>RFID Attendance Control</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm mb-2 block">Select Class</label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose class" />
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
              <label className="text-sm mb-2 block">Select Division</label>
              <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose division" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Division A</SelectItem>
                  <SelectItem value="B">Division B</SelectItem>
                  <SelectItem value="C">Division C</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col justify-end">
              {!isScanning ? (
                <Button onClick={startScanning} className="w-full">
                  <Radio className="h-4 w-4 mr-2" />
                  Start RFID Scanning
                </Button>
              ) : (
                <Button onClick={stopScanning} variant="destructive" className="w-full">
                  <XCircle className="h-4 w-4 mr-2" />
                  Stop Scanning
                </Button>
              )}
            </div>
          </div>

          {isScanning && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                RFID scanner is active. Students can now tap their cards to mark attendance for {selectedClass} Division {selectedDivision}.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Scan Logs */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <CardTitle>Recent RFID Scans</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, ID, or RFID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-[300px]"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Radio className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No RFID scans yet</p>
                <p className="text-sm">Start scanning to see attendance logs</p>
              </div>
            ) : (
              filteredLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p>{log.studentName}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.studentId} • {log.rfidId} • {log.class}-{log.division}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={
                      log.status === 'success' ? 'default' : 
                      log.status === 'duplicate' ? 'secondary' : 'destructive'
                    }>
                      {log.status === 'success' ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : log.status === 'duplicate' ? (
                        <AlertTriangle className="h-3 w-3 mr-1" />
                      ) : (
                        <XCircle className="h-3 w-3 mr-1" />
                      )}
                      {log.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(log.scanTime).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}