// User and Authentication
export enum Role {
  ORG_ADMIN = "ORG_ADMIN",
  TECHNICIAN = "TECHNICIAN", 
  END_USER = "END_USER"
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash?: string;
  createdAt: Date;
  avatar?: string;
}

// Device Management
export interface Device {
  id: string;
  hostname: string;
  os: string;
  ip: string;
  lastSeen: Date;
  online: boolean;
  unattended: boolean;
  tags: string[];
  installedApps: InstalledApp[];
}

export interface InstalledApp {
  id: string;
  deviceId: string;
  name: string;
  version: string;
  publisher?: string;
  installDate?: Date;
}

// Ticket Management
export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";
export type TicketStatus = "Backlog" | "In Progress" | "Waiting" | "Resolved";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  requesterId: string;
  requester: User;
  deviceId?: string;
  device?: Device;
  assigneeId?: string;
  assignee?: User;
  createdAt: Date;
  updatedAt: Date;
  timeline: TicketEvent[];
}

export type TicketEventType = 
  | "STATUS_CHANGE" 
  | "ASSIGN" 
  | "COMMENT" 
  | "SESSION_START" 
  | "SESSION_END"
  | "CREATED";

export interface TicketEvent {
  id: string;
  ticketId: string;
  type: TicketEventType;
  payload: Record<string, unknown>;
  createdAt: Date;
  actor?: User;
}

// Session Management
export interface Session {
  id: string;
  deviceId: string;
  device: Device;
  techId: string;
  technician: User;
  startedAt: Date;
  endedAt?: Date;
  notes?: string;
  events: SessionEvent[];
}

export type SessionEventType = 
  | "CHAT" 
  | "CMD" 
  | "FILE_TX" 
  | "CLIPBOARD" 
  | "SCREEN_FRAME" 
  | "MOUSE_KEY";

export interface SessionEvent {
  id: string;
  sessionId: string;
  type: SessionEventType;
  payload: Record<string, unknown>;
  timestamp: Date;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: Date;
  isFromTech: boolean;
}

export interface CommandExecution {
  id: string;
  command: string;
  output: string;
  exitCode: number;
  timestamp: Date;
  duration: number;
}

// Automation
export interface Automation {
  id: string;
  name: string;
  description: string;
  script: string;
  createdAt: Date;
  category: string;
}

export interface AutomationResult {
  id: string;
  automationId: string;
  automation: Automation;
  deviceId: string;
  device: Device;
  status: "Success" | "Failed" | "Running";
  logs: string;
  createdAt: Date;
  duration?: number;
}

// File Transfer
export interface FileTransfer {
  id: string;
  sessionId: string;
  fileName: string;
  fileSize: number;
  direction: "upload" | "download";
  progress: number;
  status: "pending" | "transferring" | "completed" | "failed";
  startedAt: Date;
  completedAt?: Date;
}

// Audit & Logging
export interface AuditLog {
  id: string;
  userId: string;
  user: User;
  action: string;
  resourceType: string;
  resourceId: string;
  metadata: Record<string, unknown>;
  timestamp: Date;
  ipAddress?: string;
}

// UI State
export interface AppState {
  currentUser: User | null;
  devices: Device[];
  tickets: Ticket[];
  sessions: Session[];
  activeSessions: Session[];
  automations: Automation[];
  auditLogs: AuditLog[];
}

export interface DeviceFilters {
  online?: boolean;
  os?: string;
  tags?: string[];
  search?: string;
}

export interface TicketFilters {
  status?: TicketStatus[];
  priority?: TicketPriority[];
  assignee?: string;
  search?: string;
}