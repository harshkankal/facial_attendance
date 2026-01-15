import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card.jsx";
import { Badge } from "./components/ui/badge.jsx";
import { DashboardOverview } from "./components/dashboard-overview.jsx";
import { ClassManagement } from "./components/class-management.jsx";
import { CCTVMonitoring } from "./components/cctv-monitoring.jsx";
import { LectureAnalytics } from "./components/lecture-analytics.jsx";
import { StudentDatabase } from "./components/student-database.jsx";
import { CloudinaryIntegration } from "./components/cloudinary-integration.jsx";
import { RFIDAttendance } from "./components/rfid-attendance.jsx";
import { StudentPortal } from "./components/student-portal.jsx";
import { ManualAttendance } from "./components/manual-attendance.jsx";
import { 
  LayoutDashboard, 
  GraduationCap, 
  Monitor, 
  BarChart3, 
  Users, 
  Cloud,
  Brain,
  Shield,
  Zap,
  Camera,
  Radio,
  UserCheck,
  Settings
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">SmartAttend</h1>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <Badge className="bg-green-100 text-green-800 border-green-200 w-fit">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                System Online
              </Badge>
              <div className="sm:text-right">
                <p className="text-sm font-medium">Admin Portal</p>
                <p className="text-xs text-muted-foreground">University Campus</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="overflow-x-auto">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 lg:grid-cols-9 lg:w-fit">
              <TabsTrigger value="dashboard" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <LayoutDashboard className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Dashboard</span>
                <span className="sm:hidden">Home</span>
              </TabsTrigger>
              <TabsTrigger value="classes" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <GraduationCap className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Classes</span>
                <span className="sm:hidden">Class</span>
              </TabsTrigger>
              <TabsTrigger value="cctv" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <Monitor className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">CCTV</span>
                <span className="sm:hidden">CCTV</span>
              </TabsTrigger>
              <TabsTrigger value="rfid" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <Radio className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">RFID</span>
                <span className="sm:hidden">RFID</span>
              </TabsTrigger>
              <TabsTrigger value="manual" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <Settings className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Manual</span>
                <span className="sm:hidden">Manual</span>
              </TabsTrigger>
              <TabsTrigger value="student-portal" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <UserCheck className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Student</span>
                <span className="sm:hidden">Student</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <BarChart3 className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Analytics</span>
                <span className="sm:hidden">Stats</span>
              </TabsTrigger>
              <TabsTrigger value="students" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <Users className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Database</span>
                <span className="sm:hidden">DB</span>
              </TabsTrigger>
              <TabsTrigger value="cloudinary" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                <Cloud className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden sm:inline">Datasets</span>
                <span className="sm:hidden">Data</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="dashboard">
            <DashboardOverview />
          </TabsContent>

          <TabsContent value="classes">
            <ClassManagement />
          </TabsContent>

          <TabsContent value="cctv">
            <CCTVMonitoring />
          </TabsContent>

          <TabsContent value="analytics">
            <LectureAnalytics />
          </TabsContent>

          <TabsContent value="students">
            <StudentDatabase />
          </TabsContent>

          <TabsContent value="cloudinary">
            <CloudinaryIntegration />
          </TabsContent>

          <TabsContent value="rfid">
            <RFIDAttendance />
          </TabsContent>

          <TabsContent value="manual">
            <ManualAttendance />
          </TabsContent>

          <TabsContent value="student-portal">
            <StudentPortal />
          </TabsContent>
        </Tabs>
      </div>

      {/* System Features Info */}
      {activeTab === "dashboard" && (
        <div className="container mx-auto px-4 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Camera className="h-5 w-5 text-blue-600" />
                  Facial Recognition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  AI-powered CCTV facial recognition with Cloudinary datasets for automated attendance marking.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Radio className="h-5 w-5 text-green-600" />
                  RFID Backup
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Reliable RFID card scanning as backup attendance method with duplicate detection.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Manual Override
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Admin manual attendance addition for missed students with reason tracking and audit logs.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <UserCheck className="h-5 w-5 text-orange-600" />
                  Student Portal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Daily attendance updates for students with notification system and attendance history.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}