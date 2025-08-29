'use client';

import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Play,
  Monitor,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye
} from 'lucide-react';

export default function SessionsPage() {
  const { currentUser, sessions, activeSessions, devices } = useAppStore();

  if (!currentUser) return null;

  const completedSessions = sessions.filter(s => s.endedAt);
  const totalSessionTime = completedSessions.reduce((acc, session) => {
    if (session.endedAt) {
      return acc + (new Date(session.endedAt).getTime() - new Date(session.startedAt).getTime());
    }
    return acc;
  }, 0);

  const averageSessionTime = completedSessions.length > 0 ? totalSessionTime / completedSessions.length : 0;
  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const hours = Math.floor(minutes / 60);
    return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Remote Sessions</h1>
          <p className="text-gray-600">Monitor and manage active and past remote support sessions</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Play className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeSessions.length}</div>
            <p className="text-xs text-gray-500">Currently running</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Monitor className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sessions.length}</div>
            <p className="text-xs text-gray-500">All time</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Session Time</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatDuration(averageSessionTime)}
            </div>
            <p className="text-xs text-gray-500">Per session</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">98%</div>
            <p className="text-xs text-gray-500">Successful connections</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Sessions */}
      {activeSessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              <span>Active Sessions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <div>
                      <h3 className="font-semibold">{session.device.hostname}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{session.device.os}</span>
                        <span>•</span>
                        <span>Technician: {session.technician.name}</span>
                        <span>•</span>
                        <span>Started: {new Date(session.startedAt).toLocaleTimeString()}</span>
                        <span>•</span>
                        <span>Duration: {formatDuration(Date.now() - new Date(session.startedAt).getTime())}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" asChild>
                      <Link href={`/session/${session.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        Join Session
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* All Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Session History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Started</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No sessions yet
                    </TableCell>
                  </TableRow>
                ) : (
                  sessions
                    .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
                    .map((session) => {
                      const duration = session.endedAt 
                        ? new Date(session.endedAt).getTime() - new Date(session.startedAt).getTime()
                        : Date.now() - new Date(session.startedAt).getTime();
                      
                      const isActive = !session.endedAt;
                      
                      return (
                        <TableRow key={session.id}>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
                              <div>
                                <p className="font-medium">{session.device.hostname}</p>
                                <p className="text-sm text-gray-500">{session.device.ip}</p>
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-xs text-blue-600">
                                  {session.technician.name.charAt(0)}
                                </span>
                              </div>
                              <span className="text-sm">{session.technician.name}</span>
                            </div>
                          </TableCell>
                          
                          <TableCell className="text-sm">
                            {new Date(session.startedAt).toLocaleString()}
                          </TableCell>
                          
                          <TableCell className="text-sm">
                            {formatDuration(duration)}
                          </TableCell>
                          
                          <TableCell>
                            <Badge variant={isActive ? 'default' : 'secondary'}>
                              {isActive ? 'Active' : 'Completed'}
                            </Badge>
                          </TableCell>
                          
                          <TableCell className="text-sm">
                            {session.notes ? (
                              <span className="text-gray-600">{session.notes}</span>
                            ) : (
                              <span className="text-gray-400 italic">
                                {isActive ? 'Session in progress...' : 'No notes'}
                              </span>
                            )}
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex space-x-2">
                              {isActive ? (
                                <Button size="sm" asChild>
                                  <Link href={`/session/${session.id}`}>
                                    Join
                                  </Link>
                                </Button>
                              ) : (
                                <Button size="sm" variant="outline">
                                  View Details
                                </Button>
                              )}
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