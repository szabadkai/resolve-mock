'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import {
  Monitor,
  Ticket,
  Users,
  Settings,
  Activity,
  Play,
  Shield,
  BarChart3,
  Zap
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
    roles: ['ORG_ADMIN', 'TECHNICIAN', 'END_USER']
  },
  {
    name: 'Devices',
    href: '/devices',
    icon: Monitor,
    roles: ['ORG_ADMIN', 'TECHNICIAN']
  },
  {
    name: 'Tickets',
    href: '/tickets',
    icon: Ticket,
    roles: ['ORG_ADMIN', 'TECHNICIAN', 'END_USER']
  },
  {
    name: 'Active Sessions',
    href: '/sessions',
    icon: Play,
    roles: ['ORG_ADMIN', 'TECHNICIAN']
  },
  {
    name: 'Automation',
    href: '/automation',
    icon: Zap,
    roles: ['ORG_ADMIN', 'TECHNICIAN']
  },
  {
    name: 'Users',
    href: '/users',
    icon: Users,
    roles: ['ORG_ADMIN']
  },
  {
    name: 'Audit Log',
    href: '/audit',
    icon: Activity,
    roles: ['ORG_ADMIN']
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['ORG_ADMIN', 'TECHNICIAN', 'END_USER']
  }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { currentUser, activeSessions, getFilteredTickets } = useAppStore();
  
  if (!currentUser) return null;

  const activeSessionsCount = activeSessions.length;
  const urgentTickets = getFilteredTickets().filter(t => t.priority === 'Urgent' && t.status !== 'Resolved').length;

  const filteredNavigation = navigation.filter(item => 
    item.roles.includes(currentUser.role)
  );

  return (
    <div className="w-72 bg-white shadow-lg border-r border-slate-200">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-md">
            <Monitor className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Resolve Mock</h1>
            <p className="text-sm text-slate-500">Remote IT Support</p>
          </div>
        </div>
      </div>

      <nav className="px-6 py-4 space-y-2">
        {filteredNavigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 shadow-sm border border-blue-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 hover:shadow-sm'
              )}
            >
              <div className="flex items-center space-x-3">
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </div>
              
              {/* Show badges for certain items */}
              {item.name === 'Active Sessions' && activeSessionsCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {activeSessionsCount}
                </Badge>
              )}
              {item.name === 'Tickets' && urgentTickets > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {urgentTickets}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Role Badge */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{currentUser.name}</p>
              <p className="text-xs text-slate-500 capitalize font-medium">
                {currentUser.role.toLowerCase().replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}