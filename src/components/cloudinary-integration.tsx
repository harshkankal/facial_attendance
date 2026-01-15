import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { 
  Cloud, 
  Upload, 
  Database, 
  RefreshCw, 
  CheckCircle, 
  AlertTriangle,
  Users,
  Image as ImageIcon,
  Settings,
  RotateCcw,
  Download
} from "lucide-react";

interface CloudinaryDataset {
  id: string;
  name: string;
  totalImages: number;
  studentsCount: number;
  lastSync: string;
  status: 'synced' | 'syncing' | 'error' | 'pending';
  accuracy: number;
}

interface SyncStatus {
  isConnected: boolean;
  lastSync: string;
  totalFaces: number;
  processedFaces: number;
  failedUploads: number;
  apiQuota: {
    used: number;
    limit: number;
  };
}

export function CloudinaryIntegration() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [cloudName, setCloudName] = useState("");

  // Mock Cloudinary datasets
  const datasets: CloudinaryDataset[] = [
    {
      id: "fe-dataset",
      name: "First Year Students (FE)",
      totalImages: 189,
      studentsCount: 88,
      lastSync: "2024-01-20 10:30 AM",
      status: 'synced',
      accuracy: 97.8
    },
    {
      id: "se-comp-dataset",
      name: "SE Computer Engineering",
      totalImages: 235,
      studentsCount: 95,
      lastSync: "2024-01-20 09:15 AM", 
      status: 'synced',
      accuracy: 98.5
    },
    {
      id: "te-comp-dataset",
      name: "TE Computer Engineering",
      totalImages: 168,
      studentsCount: 42,
      lastSync: "2024-01-19 04:20 PM",
      status: 'error',
      accuracy: 0
    },
    {
      id: "be-comp-dataset",
      name: "BE Computer Engineering",
      totalImages: 152,
      studentsCount: 38,
      lastSync: "2024-01-20 08:45 AM",
      status: 'synced',
      accuracy: 99.1
    }
  ];

  // Mock sync status
  const syncStatus: SyncStatus = {
    isConnected: true,
    lastSync: "2024-01-20 10:30 AM",
    totalFaces: 744,
    processedFaces: 712,
    failedUploads: 5,
    apiQuota: {
      used: 1247,
      limit: 5000
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    // Simulate API connection
    setTimeout(() => {
      setIsConnecting(false);
    }, 2000);
  };

  const handleSync = async (datasetId?: string) => {
    setIsSyncing(true);
    // Simulate sync process
    setTimeout(() => {
      setIsSyncing(false);
    }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'synced': return 'bg-green-100 text-green-800 border-green-200';
      case 'syncing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'error': return 'bg-red-100 text-red-800 border-red-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'synced': return <CheckCircle className="h-4 w-4" />;
      case 'syncing': return <RefreshCw className="h-4 w-4 animate-spin" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      case 'pending': return <Upload className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1>Cloudinary Integration</h1>
          <p className="text-muted-foreground">
            Manage facial recognition datasets stored in Cloudinary cloud storage
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={() => handleSync()} 
            disabled={isSyncing}
            variant="outline"
          >
            {isSyncing ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4 mr-2" />
                Sync All
              </>
            )}
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Config
          </Button>
        </div>
      </div>

      {/* Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Cloudinary Connection Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${syncStatus.isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="font-medium">
                  {syncStatus.isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cloudName">Cloud Name</Label>
                <Input
                  id="cloudName"
                  placeholder="your-cloud-name"
                  value={cloudName}
                  onChange={(e) => setCloudName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="apiKey">API Key</Label>
                <Input
                  id="apiKey"
                  type="password"
                  placeholder="Your Cloudinary API Key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>
              
              <Button 
                onClick={handleConnect} 
                disabled={isConnecting}
                className="w-full"
              >
                {isConnecting ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Cloud className="h-4 w-4 mr-2" />
                    {syncStatus.isConnected ? 'Reconnect' : 'Connect'}
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{syncStatus.totalFaces}</div>
                  <p className="text-sm text-muted-foreground">Total Faces</p>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{syncStatus.processedFaces}</div>
                  <p className="text-sm text-muted-foreground">Processed</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>API Quota Usage</span>
                  <span>{syncStatus.apiQuota.used}/{syncStatus.apiQuota.limit}</span>
                </div>
                <Progress 
                  value={(syncStatus.apiQuota.used / syncStatus.apiQuota.limit) * 100} 
                  className="h-2"
                />
              </div>

              <div className="text-sm text-muted-foreground">
                <p>Last Sync: {syncStatus.lastSync}</p>
                <p>Failed Uploads: {syncStatus.failedUploads}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Datasets Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Facial Recognition Datasets
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {datasets.map((dataset) => (
              <Card key={dataset.id} className="border">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{dataset.name}</h3>
                      <p className="text-sm text-muted-foreground">Dataset ID: {dataset.id}</p>
                    </div>
                    <Badge className={getStatusColor(dataset.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(dataset.status)}
                        {dataset.status.charAt(0).toUpperCase() + dataset.status.slice(1)}
                      </div>
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{dataset.totalImages}</p>
                        <p className="text-muted-foreground">Images</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{dataset.studentsCount}</p>
                        <p className="text-muted-foreground">Students</p>
                      </div>
                    </div>
                  </div>

                  {dataset.status === 'synced' && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Recognition Accuracy</span>
                        <span className="font-medium text-green-600">{dataset.accuracy}%</span>
                      </div>
                      <Progress value={dataset.accuracy} className="h-2" />
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    Last synced: {dataset.lastSync}
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleSync(dataset.id)}
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Sync
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>

                  {dataset.status === 'error' && (
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription className="text-sm">
                        Sync failed. Check API credentials and network connection.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upload New Dataset */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload New Dataset
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="datasetName">Dataset Name</Label>
                <Input
                  id="datasetName"
                  placeholder="e.g., ME-A Students 2024"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="classYear">Class/Year</Label>
                <Input
                  id="classYear"
                  placeholder="e.g., FE-A, SE-COMP-B"
                />
              </div>
              
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag and drop student photos or click to browse
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports JPG, PNG. Max 5MB per file.
                </p>
                <Button variant="outline" className="mt-3">
                  Choose Files
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Dataset Requirements:</strong>
                  <ul className="mt-2 text-sm space-y-1">
                    <li>• Each student should have 3-5 clear face photos</li>
                    <li>• Photos should be well-lit with visible faces</li>
                    <li>• Use naming convention: StudentID_ImageNumber.jpg</li>
                    <li>• Avoid sunglasses, hats, or face coverings</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Processing Pipeline</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Upload to Cloudinary</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Face Detection & Extraction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Embedding Generation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Database Integration</span>
                  </div>
                </div>
              </div>

              <Button className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Start Upload & Processing
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}