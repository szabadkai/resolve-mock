import {
  User,
  Device,
  Ticket,
  Session,
  Automation,
  AutomationResult,
  InstalledApp,
  TicketEvent,
  SessionEvent,
  AuditLog,
  Role,
  TicketPriority,
  TicketStatus,
  ChatMessage,
  CommandExecution,
} from "@/types";

// Utility function to generate consistent IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Mock Users
export const mockUsers: User[] = [
  {
    id: "admin-1",
    email: "admin@example.com",
    name: "Sarah Admin",
    role: Role.ORG_ADMIN,
    createdAt: new Date("2024-01-01"),
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: "tech-1", 
    email: "tech@example.com",
    name: "Mike Technician",
    role: Role.TECHNICIAN,
    createdAt: new Date("2024-01-15"),
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: "tech-2",
    email: "alice.tech@example.com", 
    name: "Alice Johnson",
    role: Role.TECHNICIAN,
    createdAt: new Date("2024-02-01"),
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: "user-1",
    email: "user@example.com",
    name: "John User",
    role: Role.END_USER, 
    createdAt: new Date("2024-02-15"),
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: "user-2",
    email: "jane.doe@example.com",
    name: "Jane Doe", 
    role: Role.END_USER,
    createdAt: new Date("2024-03-01"),
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
  }
];

// Mock Installed Apps
const generateInstalledApps = (deviceId: string, os: string): InstalledApp[] => {
  const windowsApps = [
    { name: "Google Chrome", version: "121.0.6167.184", publisher: "Google LLC" },
    { name: "Microsoft Office 365", version: "16.0.17126.20132", publisher: "Microsoft Corporation" },
    { name: "Visual Studio Code", version: "1.85.2", publisher: "Microsoft Corporation" },
    { name: "Adobe Acrobat Reader", version: "2024.001.20643", publisher: "Adobe Inc." },
    { name: "Zoom", version: "5.17.5.3681", publisher: "Zoom Video Communications" }
  ];
  
  const macApps = [
    { name: "Safari", version: "17.3.1", publisher: "Apple Inc." },
    { name: "Chrome", version: "121.0.6167.184", publisher: "Google LLC" },
    { name: "Xcode", version: "15.2", publisher: "Apple Inc." },
    { name: "Slack", version: "4.36.140", publisher: "Slack Technologies" },
    { name: "1Password", version: "8.10.23", publisher: "1Password" }
  ];
  
  const linuxApps = [
    { name: "Firefox", version: "122.0", publisher: "Mozilla Foundation" },
    { name: "LibreOffice", version: "7.6.4", publisher: "The Document Foundation" },
    { name: "GIMP", version: "2.10.36", publisher: "GIMP Team" },
    { name: "VLC Media Player", version: "3.0.20", publisher: "VideoLAN" },
    { name: "Git", version: "2.43.0", publisher: "Git SCM" }
  ];
  
  const apps = os.includes("Windows") ? windowsApps : 
               os.includes("macOS") ? macApps : linuxApps;
               
  return apps.map(app => ({
    id: generateId(),
    deviceId,
    ...app,
    installDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
  }));
};

// Mock Devices  
export const mockDevices: Device[] = [
  {
    id: "dev-1",
    hostname: "SARAH-LAPTOP-01",
    os: "Windows 11 Pro",
    ip: "192.168.1.101", 
    lastSeen: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    online: true,
    unattended: true,
    tags: ["executive", "priority"],
    installedApps: []
  },
  {
    id: "dev-2", 
    hostname: "MIKE-DESKTOP-02",
    os: "Windows 10 Enterprise",
    ip: "192.168.1.102",
    lastSeen: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago  
    online: true,
    unattended: false,
    tags: ["IT", "support"],
    installedApps: []
  },
  {
    id: "dev-3",
    hostname: "JOHN-MACBOOK-AIR",
    os: "macOS 14.3",
    ip: "192.168.1.103", 
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    online: false,
    unattended: true,
    tags: ["design", "creative"],
    installedApps: []
  },
  {
    id: "dev-4",
    hostname: "UBUNTU-SERVER-01",
    os: "Ubuntu 22.04 LTS", 
    ip: "192.168.1.104",
    lastSeen: new Date(Date.now() - 1000 * 30), // 30 seconds ago
    online: true,
    unattended: true,
    tags: ["server", "production"],
    installedApps: []
  },
  {
    id: "dev-5",
    hostname: "JANE-IPAD-PRO",
    os: "iPadOS 17.3", 
    ip: "192.168.1.105",
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    online: false,
    unattended: false,
    tags: ["mobile", "field"],
    installedApps: []
  },
  {
    id: "dev-6",
    hostname: "CONFERENCE-PC-01",
    os: "Windows 11 Pro",
    ip: "192.168.1.106",
    lastSeen: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    online: true, 
    unattended: true,
    tags: ["shared", "conference"],
    installedApps: []
  },
  {
    id: "dev-7",
    hostname: "DEV-WORKSTATION",
    os: "Ubuntu 22.04 LTS",
    ip: "192.168.1.107",
    lastSeen: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    online: true,
    unattended: false,
    tags: ["development", "testing"],
    installedApps: []
  }
];

// Add installed apps to devices
mockDevices.forEach(device => {
  device.installedApps = generateInstalledApps(device.id, device.os);
});

// Mock Automations
export const mockAutomations: Automation[] = [
  {
    id: "auto-1",
    name: "Clear Temp Files",
    description: "Removes temporary files and clears browser cache",
    script: "Clear-TempFiles.ps1",
    createdAt: new Date("2024-01-01"),
    category: "Maintenance"
  },
  {
    id: "auto-2", 
    name: "Restart Print Spooler",
    description: "Restarts the Windows Print Spooler service",
    script: "Restart-PrintSpooler.ps1",
    createdAt: new Date("2024-01-02"),
    category: "Services"
  },
  {
    id: "auto-3",
    name: "Collect System Info",
    description: "Gathers comprehensive system information and logs",
    script: "Get-SystemInfo.ps1", 
    createdAt: new Date("2024-01-03"),
    category: "Diagnostics"
  },
  {
    id: "auto-4",
    name: "Update Windows",
    description: "Checks for and installs Windows updates",
    script: "Install-WindowsUpdates.ps1",
    createdAt: new Date("2024-01-04"), 
    category: "Updates"
  },
  {
    id: "auto-5",
    name: "Network Diagnostics",
    description: "Runs comprehensive network connectivity tests",
    script: "Test-NetworkConnectivity.ps1",
    createdAt: new Date("2024-01-05"),
    category: "Diagnostics"
  },
  {
    id: "auto-6",
    name: "Disk Cleanup",
    description: "Performs disk cleanup and defragmentation",
    script: "Optimize-Disk.ps1", 
    createdAt: new Date("2024-01-06"),
    category: "Maintenance"
  }
];

// Helper function to create ticket events
const createTicketEvent = (
  ticketId: string,
  type: TicketEvent["type"], 
  payload: Record<string, any>,
  timestamp: Date = new Date(),
  actor?: User
): TicketEvent => ({
  id: generateId(),
  ticketId,
  type,
  payload,
  createdAt: timestamp,
  actor
});

// Mock Tickets  
export const mockTickets: Ticket[] = [
  {
    id: "ticket-1",
    title: "Cannot access company email",
    description: "User reports they cannot connect to Outlook and receive emails. Error message appears about server connection.",
    priority: "High" as TicketPriority,
    status: "In Progress" as TicketStatus,
    requesterId: "user-1",
    requester: mockUsers[3],
    deviceId: "dev-3",
    device: mockDevices[2],
    assigneeId: "tech-1", 
    assignee: mockUsers[1],
    createdAt: new Date("2024-03-15T09:30:00"),
    updatedAt: new Date("2024-03-15T14:20:00"),
    timeline: []
  },
  {
    id: "ticket-2",
    title: "Printer not working in conference room",
    description: "The HP LaserJet in Conference Room A is not responding to print jobs. All jobs are stuck in queue.",
    priority: "Medium" as TicketPriority,
    status: "Backlog" as TicketStatus,
    requesterId: "user-2",
    requester: mockUsers[4], 
    deviceId: "dev-6",
    device: mockDevices[5],
    assigneeId: undefined,
    assignee: undefined,
    createdAt: new Date("2024-03-16T10:15:00"),
    updatedAt: new Date("2024-03-16T10:15:00"),
    timeline: []
  },
  {
    id: "ticket-3",
    title: "Slow computer performance",
    description: "My laptop has been running very slowly for the past few days. Applications take forever to load.",
    priority: "Low" as TicketPriority,
    status: "Waiting" as TicketStatus,
    requesterId: "user-1", 
    requester: mockUsers[3],
    deviceId: "dev-1",
    device: mockDevices[0],
    assigneeId: "tech-2",
    assignee: mockUsers[2],
    createdAt: new Date("2024-03-14T16:45:00"),
    updatedAt: new Date("2024-03-15T11:30:00"),
    timeline: []
  },
  {
    id: "ticket-4",
    title: "Software installation request",
    description: "Need Adobe Creative Suite installed on my workstation for design work. Please install latest version.",
    priority: "Medium" as TicketPriority,
    status: "Resolved" as TicketStatus,
    requesterId: "user-2",
    requester: mockUsers[4],
    deviceId: "dev-7", 
    device: mockDevices[6],
    assigneeId: "tech-1",
    assignee: mockUsers[1],
    createdAt: new Date("2024-03-12T13:20:00"),
    updatedAt: new Date("2024-03-13T15:45:00"),
    timeline: []
  },
  {
    id: "ticket-5",
    title: "WiFi connection keeps dropping",
    description: "My iPad keeps disconnecting from the office WiFi network. Very frustrating during meetings.",
    priority: "High" as TicketPriority,
    status: "In Progress" as TicketStatus, 
    requesterId: "user-2",
    requester: mockUsers[4],
    deviceId: "dev-5",
    device: mockDevices[4],
    assigneeId: "tech-2",
    assignee: mockUsers[2],
    createdAt: new Date("2024-03-16T08:00:00"),
    updatedAt: new Date("2024-03-16T12:15:00"),
    timeline: []
  },
  {
    id: "ticket-6",
    title: "VPN not connecting from home",
    description: "Cannot establish VPN connection to office network when working from home. Getting timeout errors.",
    priority: "Urgent" as TicketPriority,
    status: "Backlog" as TicketStatus,
    requesterId: "user-1",
    requester: mockUsers[3],
    deviceId: "dev-3",
    device: mockDevices[2], 
    assigneeId: undefined,
    assignee: undefined,
    createdAt: new Date("2024-03-16T18:30:00"),
    updatedAt: new Date("2024-03-16T18:30:00"),
    timeline: []
  },
  {
    id: "ticket-7", 
    title: "Excel crashes when opening large files",
    description: "Microsoft Excel crashes whenever I try to open spreadsheets larger than 50MB. Need this fixed ASAP.",
    priority: "High" as TicketPriority,
    status: "Waiting" as TicketStatus,
    requesterId: "user-1",
    requester: mockUsers[3],
    deviceId: "dev-1",
    device: mockDevices[0],
    assigneeId: "tech-1",
    assignee: mockUsers[1],
    createdAt: new Date("2024-03-15T12:00:00"),
    updatedAt: new Date("2024-03-16T09:30:00"), 
    timeline: []
  },
  {
    id: "ticket-8",
    title: "New employee setup",
    description: "Need complete workstation setup for new marketing hire starting Monday. Include standard software package.",
    priority: "Medium" as TicketPriority, 
    status: "In Progress" as TicketStatus,
    requesterId: "admin-1",
    requester: mockUsers[0],
    deviceId: undefined,
    device: undefined,
    assigneeId: "tech-2",
    assignee: mockUsers[2],
    createdAt: new Date("2024-03-14T09:00:00"),
    updatedAt: new Date("2024-03-16T10:45:00"),
    timeline: []
  },
  {
    id: "ticket-9",
    title: "Security software update",
    description: "All workstations need the latest antivirus definitions and security patches applied.",
    priority: "High" as TicketPriority,
    status: "Resolved" as TicketStatus,
    requesterId: "admin-1", 
    requester: mockUsers[0],
    deviceId: undefined,
    device: undefined,
    assigneeId: "tech-1",
    assignee: mockUsers[1],
    createdAt: new Date("2024-03-11T08:30:00"),
    updatedAt: new Date("2024-03-12T17:00:00"),
    timeline: []
  },
  {
    id: "ticket-10",
    title: "Backup system not running",
    description: "The automated backup system hasn't run successfully for 3 days. Need immediate attention.", 
    priority: "Urgent" as TicketPriority,
    status: "In Progress" as TicketStatus,
    requesterId: "admin-1",
    requester: mockUsers[0],
    deviceId: "dev-4",
    device: mockDevices[3],
    assigneeId: "tech-1",
    assignee: mockUsers[1],
    createdAt: new Date("2024-03-16T07:15:00"), 
    updatedAt: new Date("2024-03-16T13:45:00"),
    timeline: []
  }
];

// Add timeline events to tickets
mockTickets.forEach(ticket => {
  const events: TicketEvent[] = [];
  
  // Creation event
  events.push(createTicketEvent(
    ticket.id,
    "CREATED",
    { status: "Backlog" },
    ticket.createdAt,
    ticket.requester
  ));
  
  // Assignment event (if assigned)
  if (ticket.assigneeId && ticket.assignee) {
    events.push(createTicketEvent(
      ticket.id,
      "ASSIGN", 
      { assigneeId: ticket.assigneeId, assigneeName: ticket.assignee.name },
      new Date(ticket.createdAt.getTime() + 1000 * 60 * 30), // 30 minutes later
      mockUsers[0] // admin assigned
    ));
  }
  
  // Status changes
  if (ticket.status !== "Backlog") {
    events.push(createTicketEvent(
      ticket.id,
      "STATUS_CHANGE",
      { from: "Backlog", to: ticket.status },
      new Date(ticket.updatedAt.getTime() - 1000 * 60 * 60), // 1 hour before last update
      ticket.assignee
    ));
  }
  
  ticket.timeline = events;
});

// Mock Sessions
export const mockSessions: Session[] = [
  {
    id: "session-1",
    deviceId: "dev-1", 
    device: mockDevices[0],
    techId: "tech-1",
    technician: mockUsers[1],
    startedAt: new Date("2024-03-16T10:30:00"),
    endedAt: new Date("2024-03-16T11:15:00"),
    notes: "Resolved email configuration issue. Updated Outlook settings and tested connectivity.",
    events: []
  },
  {
    id: "session-2",
    deviceId: "dev-3",
    device: mockDevices[2],
    techId: "tech-2",
    technician: mockUsers[2], 
    startedAt: new Date("2024-03-16T14:00:00"),
    endedAt: undefined, // Active session
    notes: undefined,
    events: []
  }
];

// Mock Audit Logs
export const mockAuditLogs: AuditLog[] = [
  {
    id: generateId(),
    userId: "tech-1",
    user: mockUsers[1],
    action: "LOGIN",
    resourceType: "USER", 
    resourceId: "tech-1",
    metadata: { ip: "192.168.1.50", userAgent: "Chrome/121.0" },
    timestamp: new Date("2024-03-16T08:00:00"),
    ipAddress: "192.168.1.50"
  },
  {
    id: generateId(),
    userId: "tech-1",
    user: mockUsers[1],
    action: "SESSION_START",
    resourceType: "DEVICE",
    resourceId: "dev-1", 
    metadata: { deviceName: "SARAH-LAPTOP-01", sessionId: "session-1" },
    timestamp: new Date("2024-03-16T10:30:00"),
    ipAddress: "192.168.1.50"
  },
  {
    id: generateId(),
    userId: "admin-1",
    user: mockUsers[0],
    action: "TICKET_ASSIGN",
    resourceType: "TICKET",
    resourceId: "ticket-1",
    metadata: { assignedTo: "tech-1", ticketTitle: "Cannot access company email" },
    timestamp: new Date("2024-03-15T10:00:00"),
    ipAddress: "192.168.1.45"
  }
];

// Mock command responses for terminal simulation
export const mockCommandResponses: Record<string, { output: string; exitCode: number; delay: number }> = {
  "ipconfig": {
    output: `Windows IP Configuration

Ethernet adapter Ethernet:
   Connection-specific DNS Suffix  . : company.local
   IPv4 Address. . . . . . . . . . . : 192.168.1.101
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1`,
    exitCode: 0,
    delay: 500
  },
  "ifconfig": {
    output: `en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500
    inet 192.168.1.103 netmask 0xffffff00 broadcast 192.168.1.255
    ether a4:83:e7:12:34:56`,
    exitCode: 0,
    delay: 400
  },
  "systeminfo": {
    output: `Host Name:                 SARAH-LAPTOP-01
OS Name:                   Microsoft Windows 11 Pro
OS Version:                10.0.22631 N/A Build 22631
OS Manufacturer:           Microsoft Corporation
System Manufacturer:       Dell Inc.
System Model:              Latitude 7420
Total Physical Memory:     16,384 MB`,
    exitCode: 0,
    delay: 800
  },
  "ps aux": {
    output: `USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.1 169544 13984 ?        Ss   08:00   0:01 /sbin/init
root         2  0.0  0.0      0     0 ?        S    08:00   0:00 [kthreadd]
www-data  1234  0.5  2.1 281234 87456 ?        S    10:30   0:15 nginx: worker`,
    exitCode: 0,
    delay: 300
  },
  "dir": {
    output: ` Volume in drive C has no label.
 Directory of C:\\Users\\Sarah

03/16/2024  02:30 PM    <DIR>          .
03/16/2024  02:30 PM    <DIR>          ..
03/15/2024  09:15 AM            45,321 Document.docx
03/14/2024  03:22 PM    <DIR>          Downloads
03/16/2024  10:00 AM    <DIR>          Desktop`,
    exitCode: 0,
    delay: 200
  },
  "ls -la": {
    output: `total 24
drwxr-xr-x  6 john  staff   192 Mar 16 14:30 .
drwxr-xr-x  5 root  admin   160 Mar 15 09:00 ..
-rw-r--r--  1 john  staff  1024 Mar 16 10:15 .bashrc
drwxr-xr-x  3 john  staff    96 Mar 14 16:20 Documents
drwxr-xr-x  5 john  staff   160 Mar 16 12:00 Downloads`,
    exitCode: 0,
    delay: 150
  }
};

// Export all mock data
export const mockData = {
  users: mockUsers,
  devices: mockDevices, 
  tickets: mockTickets,
  sessions: mockSessions,
  automations: mockAutomations,
  auditLogs: mockAuditLogs,
  commandResponses: mockCommandResponses
};