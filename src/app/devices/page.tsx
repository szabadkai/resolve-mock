'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Monitor,
  Circle,
  Search,
  Play,
  Settings,
  Wifi,
  WifiOff
} from 'lucide-react';

export default function DevicesPage() {
  const { 
    currentUser,
    devices,
    getFilteredDevices,
    deviceFilters,
    setDeviceFilters,
    startSession,
    getActiveSession
  } = useAppStore();

  const [searchTerm, setSearchTerm] = useState('');

  if (!currentUser) return null;

  const filteredDevices = getFilteredDevices();

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setDeviceFilters({ ...deviceFilters, search: term });
  };

  const handleStartSession = (deviceId: string) => {
    if (currentUser.role !== 'END_USER') {
      startSession(deviceId, currentUser.id);
    }
  };

  const onlineCount = devices.filter(d => d.online).length;
  const offlineCount = devices.filter(d => !d.online).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Devices</h1>
          <p className="text-gray-600">Manage and monitor your IT infrastructure</p>
        </div>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          Add Device
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Devices</CardTitle>
            <Circle className="h-4 w-4 text-green-600 fill-current" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{onlineCount}</div>
            <p className="text-xs text-gray-500">Ready for connections</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offline Devices</CardTitle>
            <Circle className="h-4 w-4 text-gray-400 fill-current" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{offlineCount}</div>
            <p className="text-xs text-gray-500">Not responding</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
            <Monitor className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.length}</div>
            <p className="text-xs text-gray-500">Under management</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Device Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search devices by hostname, IP, or OS..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex space-x-2">
              <Button
                variant={deviceFilters.online === true ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDeviceFilters({ 
                  ...deviceFilters, 
                  online: deviceFilters.online === true ? undefined : true 
                })}
              >
                <Wifi className="h-4 w-4 mr-1" />
                Online
              </Button>
              <Button
                variant={deviceFilters.online === false ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDeviceFilters({ 
                  ...deviceFilters, 
                  online: deviceFilters.online === false ? undefined : false 
                })}
              >
                <WifiOff className="h-4 w-4 mr-1" />
                Offline
              </Button>
            </div>
          </div>

          {/* Devices Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>Operating System</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Seen</TableHead>
                  <TableHead>Tags</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDevices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No devices found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDevices.map((device) => {
                    const activeSession = getActiveSession(device.id);
                    
                    return (
                      <TableRow key={device.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${
                              device.online ? 'bg-green-500' : 'bg-gray-400'
                            }`} />
                            <div>
                              <p className="font-medium">{device.hostname}</p>
                              {activeSession && (
                                <Badge variant="secondary" className="text-xs mt-1">
                                  Session Active
                                </Badge>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{device.os}</TableCell>
                        <TableCell className="text-sm font-mono">{device.ip}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={device.online ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {device.online ? 'Online' : 'Offline'}
                          </Badge>
                          {device.unattended && (
                            <Badge variant="outline" className="text-xs ml-2">
                              Unattended
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {new Date(device.lastSeen).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {device.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            {device.online && !activeSession && currentUser.role !== 'END_USER' && (
                              <Button
                                size="sm"
                                onClick={() => handleStartSession(device.id)}
                              >
                                <Play className="h-4 w-4 mr-1" />
                                Connect
                              </Button>
                            )}
                            {activeSession && (
                              <Button size="sm" variant="secondary">
                                <Monitor className="h-4 w-4 mr-1" />
                                Join Session
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Settings className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}