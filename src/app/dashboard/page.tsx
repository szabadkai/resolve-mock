'use client';

import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Monitor,
  Ticket,
  Users,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { 
    currentUser, 
    devices, 
    tickets, 
    activeSessions, 
    getFilteredTickets 
  } = useAppStore();

  if (!currentUser) return null;

  const onlineDevices = devices.filter(d => d.online);
  const offlineDevices = devices.filter(d => !d.online);
  
  const urgentTickets = getFilteredTickets().filter(t => t.priority === 'Urgent' && t.status !== 'Resolved');
  const inProgressTickets = getFilteredTickets().filter(t => t.status === 'In Progress');
  const resolvedToday = getFilteredTickets().filter(t => 
    t.status === 'Resolved' && 
    new Date(t.updatedAt).toDateString() === new Date().toDateString()
  );

  const stats = [
    {
      title: 'Online Devices',
      value: onlineDevices.length,
      total: devices.length,
      description: `${offlineDevices.length} offline`,
      icon: Monitor,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Active Sessions',
      value: activeSessions.length,
      description: 'Remote sessions running',
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Urgent Tickets',
      value: urgentTickets.length,
      description: 'Requiring immediate attention',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'In Progress',
      value: inProgressTickets.length,
      description: 'Tickets being worked on',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Resolved Today',
      value: resolvedToday.length,
      description: 'Tickets closed today',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  const recentTickets = tickets
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentDevices = devices
    .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          Welcome to Resolve Mock, {currentUser.name}. Here's what's happening across your IT infrastructure.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stat.value}
                  {stat.total && <span className="text-sm text-gray-500">/{stat.total}</span>}
                </div>
                <p className="text-xs text-gray-500">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Tickets */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Ticket className="h-5 w-5" />
                <span>Recent Tickets</span>
              </CardTitle>
              <CardDescription>Latest support requests</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/tickets">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTickets.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">No tickets yet</p>
            ) : (
              recentTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex-1">
                    <p className="font-medium text-sm truncate">{ticket.title}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge
                        variant={
                          ticket.priority === 'Urgent' ? 'destructive' :
                          ticket.priority === 'High' ? 'secondary' : 'outline'
                        }
                        className="text-xs"
                      >
                        {ticket.priority}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {ticket.status}
                      </Badge>
                      <span className="text-xs text-gray-500">by {ticket.requester.name}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Device Status */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Monitor className="h-5 w-5" />
                <span>Device Status</span>
              </CardTitle>
              <CardDescription>Recently active devices</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/devices">Manage</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentDevices.map((device) => (
              <div key={device.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${device.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <div>
                    <p className="font-medium text-sm">{device.hostname}</p>
                    <p className="text-xs text-gray-500">{device.os}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    {new Date(device.lastSeen).toLocaleString()}
                  </p>
                  {device.unattended && (
                    <Badge variant="outline" className="text-xs mt-1">
                      Unattended
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Sessions (if any) */}
      {activeSessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Active Remote Sessions</span>
            </CardTitle>
            <CardDescription>Currently running remote support sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <div>
                      <p className="font-medium">{session.device.hostname}</p>
                      <p className="text-sm text-gray-600">
                        Technician: {session.technician.name} • Started {new Date(session.startedAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" asChild>
                    <Link href={`/session/${session.id}`}>Join Session</Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>Common tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-4">
            <Button variant="outline" className="h-12 flex flex-col space-y-1" asChild>
              <Link href="/tickets">
                <Ticket className="h-4 w-4" />
                <span className="text-sm">New Ticket</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-12 flex flex-col space-y-1" asChild>
              <Link href="/devices">
                <Monitor className="h-4 w-4" />
                <span className="text-sm">Connect Device</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-12 flex flex-col space-y-1" asChild>
              <Link href="/automation">
                <Zap className="h-4 w-4" />
                <span className="text-sm">Run Script</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-12 flex flex-col space-y-1" asChild>
              <Link href="/audit">
                <Activity className="h-4 w-4" />
                <span className="text-sm">View Logs</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}