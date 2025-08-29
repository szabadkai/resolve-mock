import { create } from 'zustand';
import { 
  User, 
  Device, 
  Ticket, 
  Session, 
  Automation, 
  AuditLog,
  AppState,
  DeviceFilters,
  TicketFilters,
  Role,
  TicketStatus
} from '@/types';
import { mockData } from '@/lib/mock-data';

interface AppStore extends AppState {
  // Authentication
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => void;
  setCurrentUser: (user: User) => void;
  
  // Devices
  deviceFilters: DeviceFilters;
  setDeviceFilters: (filters: DeviceFilters) => void;
  getFilteredDevices: () => Device[];
  toggleDeviceUnattended: (deviceId: string) => void;
  updateDeviceStatus: (deviceId: string, online: boolean) => void;
  
  // Tickets
  ticketFilters: TicketFilters;
  setTicketFilters: (filters: TicketFilters) => void;
  getFilteredTickets: () => Ticket[];
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  assignTicket: (ticketId: string, assigneeId: string) => void;
  createTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'timeline' | 'requester'>) => void;
  
  // Sessions
  startSession: (deviceId: string, techId: string) => string; // returns session ID
  endSession: (sessionId: string, notes?: string) => void;
  getActiveSession: (deviceId: string) => Session | undefined;
  
  // Mock authentication credentials
  mockCredentials: { email: string; password: string; role: Role }[];
  
  // Initialization
  initialize: () => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  currentUser: null,
  devices: [],
  tickets: [],
  sessions: [],
  activeSessions: [],
  automations: [],
  auditLogs: [],
  
  // Filters
  deviceFilters: {},
  ticketFilters: {},
  
  // Mock credentials for demo
  mockCredentials: [
    { email: 'admin@example.com', password: 'admin123', role: Role.ORG_ADMIN },
    { email: 'tech@example.com', password: 'tech123', role: Role.TECHNICIAN },
    { email: 'alice.tech@example.com', password: 'tech123', role: Role.TECHNICIAN },
    { email: 'user@example.com', password: 'user123', role: Role.END_USER },
    { email: 'jane.doe@example.com', password: 'user123', role: Role.END_USER },
  ],
  
  // Authentication
  login: async (email: string, password: string) => {
    const credentials = get().mockCredentials.find(
      cred => cred.email === email && cred.password === password
    );
    
    if (credentials) {
      const user = mockData.users.find(u => u.email === email);
      if (user) {
        set({ currentUser: user });
        return user;
      }
    }
    return null;
  },
  
  logout: () => {
    set({ currentUser: null });
  },
  
  setCurrentUser: (user: User) => {
    set({ currentUser: user });
  },
  
  // Device management
  setDeviceFilters: (filters: DeviceFilters) => {
    set({ deviceFilters: filters });
  },
  
  getFilteredDevices: () => {
    const { devices, deviceFilters } = get();
    let filtered = devices;
    
    if (deviceFilters.online !== undefined) {
      filtered = filtered.filter(d => d.online === deviceFilters.online);
    }
    
    if (deviceFilters.os) {
      filtered = filtered.filter(d => 
        d.os.toLowerCase().includes(deviceFilters.os!.toLowerCase())
      );
    }
    
    if (deviceFilters.tags && deviceFilters.tags.length > 0) {
      filtered = filtered.filter(d => 
        deviceFilters.tags!.some(tag => d.tags.includes(tag))
      );
    }
    
    if (deviceFilters.search) {
      const search = deviceFilters.search.toLowerCase();
      filtered = filtered.filter(d =>
        d.hostname.toLowerCase().includes(search) ||
        d.ip.includes(search) ||
        d.os.toLowerCase().includes(search)
      );
    }
    
    return filtered;
  },
  
  toggleDeviceUnattended: (deviceId: string) => {
    set(state => ({
      devices: state.devices.map(device =>
        device.id === deviceId
          ? { ...device, unattended: !device.unattended }
          : device
      )
    }));
  },
  
  updateDeviceStatus: (deviceId: string, online: boolean) => {
    set(state => ({
      devices: state.devices.map(device =>
        device.id === deviceId
          ? { ...device, online, lastSeen: online ? new Date() : device.lastSeen }
          : device
      )
    }));
  },
  
  // Ticket management
  setTicketFilters: (filters: TicketFilters) => {
    set({ ticketFilters: filters });
  },
  
  getFilteredTickets: () => {
    const { tickets, ticketFilters } = get();
    let filtered = tickets;
    
    if (ticketFilters.status && ticketFilters.status.length > 0) {
      filtered = filtered.filter(t => ticketFilters.status!.includes(t.status));
    }
    
    if (ticketFilters.priority && ticketFilters.priority.length > 0) {
      filtered = filtered.filter(t => ticketFilters.priority!.includes(t.priority));
    }
    
    if (ticketFilters.assignee) {
      filtered = filtered.filter(t => t.assigneeId === ticketFilters.assignee);
    }
    
    if (ticketFilters.search) {
      const search = ticketFilters.search.toLowerCase();
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(search) ||
        t.description.toLowerCase().includes(search) ||
        t.requester.name.toLowerCase().includes(search)
      );
    }
    
    return filtered;
  },
  
  updateTicketStatus: (ticketId: string, status: TicketStatus) => {
    set(state => ({
      tickets: state.tickets.map(ticket =>
        ticket.id === ticketId
          ? { 
            ...ticket, 
            status, 
            updatedAt: new Date(),
            timeline: [...ticket.timeline, {
              id: `event-${Date.now()}`,
              ticketId,
              type: 'STATUS_CHANGE',
              payload: { from: ticket.status, to: status },
              createdAt: new Date(),
              actor: state.currentUser || undefined
            }]
          }
          : ticket
      )
    }));
  },
  
  assignTicket: (ticketId: string, assigneeId: string) => {
    const assignee = mockData.users.find(u => u.id === assigneeId);
    if (!assignee) return;
    
    set(state => ({
      tickets: state.tickets.map(ticket =>
        ticket.id === ticketId
          ? { 
            ...ticket, 
            assigneeId, 
            assignee,
            updatedAt: new Date(),
            timeline: [...ticket.timeline, {
              id: `event-${Date.now()}`,
              ticketId,
              type: 'ASSIGN',
              payload: { assigneeId, assigneeName: assignee.name },
              createdAt: new Date(),
              actor: state.currentUser || undefined
            }]
          }
          : ticket
      )
    }));
  },
  
  createTicket: (ticketData) => {
    const requester = get().currentUser || mockData.users[0];
    const newTicket: Ticket = {
      ...ticketData,
      id: `ticket-${Date.now()}`,
      requester,
      createdAt: new Date(),
      updatedAt: new Date(),
      timeline: [{
        id: `event-${Date.now()}`,
        ticketId: `ticket-${Date.now()}`,
        type: 'CREATED',
        payload: { status: 'Backlog' },
        createdAt: new Date(),
        actor: requester
      }]
    };
    
    set(state => ({
      tickets: [...state.tickets, newTicket]
    }));
  },
  
  // Session management
  startSession: (deviceId: string, techId: string) => {
    const sessionId = `session-${Date.now()}`;
    const device = get().devices.find(d => d.id === deviceId);
    const technician = mockData.users.find(u => u.id === techId);
    
    if (!device || !technician) return sessionId;
    
    const newSession: Session = {
      id: sessionId,
      deviceId,
      device,
      techId,
      technician,
      startedAt: new Date(),
      events: []
    };
    
    set(state => ({
      sessions: [...state.sessions, newSession],
      activeSessions: [...state.activeSessions, newSession]
    }));
    
    return sessionId;
  },
  
  endSession: (sessionId: string, notes?: string) => {
    set(state => ({
      sessions: state.sessions.map(session =>
        session.id === sessionId
          ? { ...session, endedAt: new Date(), notes }
          : session
      ),
      activeSessions: state.activeSessions.filter(s => s.id !== sessionId)
    }));
  },
  
  getActiveSession: (deviceId: string) => {
    return get().activeSessions.find(s => s.deviceId === deviceId);
  },
  
  // Initialization
  initialize: () => {
    set({
      devices: mockData.devices,
      tickets: mockData.tickets,
      sessions: mockData.sessions,
      activeSessions: mockData.sessions.filter(s => !s.endedAt),
      automations: mockData.automations,
      auditLogs: mockData.auditLogs
    });
  }
}));