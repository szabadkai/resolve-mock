'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Zap,
  Play,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Terminal,
  Wrench,
  Shield,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';

interface AutomationExecution {
  id: string;
  automationName: string;
  deviceName: string;
  status: 'running' | 'success' | 'failed';
  startTime: Date;
  duration?: number;
  output: string;
}

const CATEGORY_ICONS = {
  Maintenance: Wrench,
  Services: Terminal,
  Diagnostics: Shield,
  Updates: TrendingUp,
};

export default function AutomationPage() {
  const { currentUser, automations, devices } = useAppStore();
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  const [executions, setExecutions] = useState<AutomationExecution[]>([]);
  const [showExecutionDialog, setShowExecutionDialog] = useState(false);
  const [selectedExecution, setSelectedExecution] = useState<AutomationExecution | null>(null);

  if (!currentUser) return null;

  const handleRunAutomation = async (automationId: string, automationName: string) => {
    if (!selectedDevice) {
      toast.error('Please select a device first');
      return;
    }

    const device = devices.find(d => d.id === selectedDevice);
    if (!device) return;

    const execution: AutomationExecution = {
      id: `exec-${Date.now()}`,
      automationName,
      deviceName: device.hostname,
      status: 'running',
      startTime: new Date(),
      output: ''
    };

    setExecutions(prev => [execution, ...prev]);
    toast.info(`Running ${automationName} on ${device.hostname}...`);

    // Simulate execution
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% success rate
      const duration = 2000 + Math.random() * 8000; // 2-10 seconds
      
      const mockOutput = success ? 
        `Successfully executed ${automationName}\n\nOperation completed in ${Math.round(duration/1000)} seconds\nAll checks passed\nSystem status: OK` :
        `Failed to execute ${automationName}\n\nError: Access denied\nPlease check permissions and try again\nExit code: 1`;

      setExecutions(prev => prev.map(exec => 
        exec.id === execution.id 
          ? { ...exec, status: success ? 'success' : 'failed', duration, output: mockOutput }
          : exec
      ));

      toast[success ? 'success' : 'error'](
        `${automationName} ${success ? 'completed successfully' : 'failed'} on ${device.hostname}`
      );
    }, 3000 + Math.random() * 5000);
  };

  const runningExecutions = executions.filter(e => e.status === 'running').length;
  const successfulExecutions = executions.filter(e => e.status === 'success').length;
  const failedExecutions = executions.filter(e => e.status === 'failed').length;

  const automationsByCategory = automations.reduce((acc, automation) => {
    if (!acc[automation.category]) {
      acc[automation.category] = [];
    }
    acc[automation.category].push(automation);
    return acc;
  }, {} as Record<string, typeof automations>);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Automation</h1>
          <p className="text-gray-600">Run automated scripts and maintenance tasks on your devices</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Script
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Scripts</CardTitle>
            <Zap className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{automations.length}</div>
            <p className="text-xs text-gray-500">Ready to run</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Running</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{runningExecutions}</div>
            <p className="text-xs text-gray-500">Currently executing</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Successful</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{successfulExecutions}</div>
            <p className="text-xs text-gray-500">Completed successfully</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failed</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{failedExecutions}</div>
            <p className="text-xs text-gray-500">Need attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Device Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Target Device</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Select value={selectedDevice} onValueChange={setSelectedDevice}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select a device..." />
              </SelectTrigger>
              <SelectContent>
                {devices.filter(d => d.online).map((device) => (
                  <SelectItem key={device.id} value={device.id}>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span>{device.hostname}</span>
                      <span className="text-gray-500">({device.os})</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedDevice && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Device ready for automation</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Automation Scripts by Category */}
      <div className="space-y-6">
        {Object.entries(automationsByCategory).map(([category, scripts]) => {
          const IconComponent = CATEGORY_ICONS[category as keyof typeof CATEGORY_ICONS] || Zap;
          
          return (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <IconComponent className="h-5 w-5" />
                  <span>{category}</span>
                  <Badge variant="outline" className="text-xs">
                    {scripts.length} scripts
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {scripts.map((script) => (
                    <Card key={script.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div>
                            <h3 className="font-medium">{script.name}</h3>
                            <p className="text-sm text-gray-600">{script.description}</p>
                          </div>
                          
                          <div className="text-xs text-gray-500">
                            Created: {new Date(script.createdAt).toLocaleDateString()}
                          </div>
                          
                          <Button 
                            size="sm" 
                            className="w-full"
                            onClick={() => handleRunAutomation(script.id, script.name)}
                            disabled={!selectedDevice}
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Run Script
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Execution History */}
      {executions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Execution History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {executions.map((execution) => (
                <div key={execution.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      execution.status === 'running' ? 'bg-orange-500 animate-pulse' :
                      execution.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    <div>
                      <p className="font-medium">{execution.automationName}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Device: {execution.deviceName}</span>
                        <span>Started: {execution.startTime.toLocaleTimeString()}</span>
                        {execution.duration && (
                          <span>Duration: {Math.round(execution.duration / 1000)}s</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={
                      execution.status === 'running' ? 'secondary' :
                      execution.status === 'success' ? 'default' : 'destructive'
                    } className="text-xs capitalize">
                      {execution.status}
                    </Badge>
                    
                    {execution.status !== 'running' && (
                      <Dialog open={showExecutionDialog} onOpenChange={setShowExecutionDialog}>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedExecution(execution)}
                          >
                            View Output
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Execution Output</DialogTitle>
                            <DialogDescription>
                              {selectedExecution?.automationName} on {selectedExecution?.deviceName}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="bg-black text-green-400 p-4 rounded font-mono text-sm">
                            <pre className="whitespace-pre-wrap">
                              {selectedExecution?.output}
                            </pre>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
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