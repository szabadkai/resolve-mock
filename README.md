# Resolve Mock - Remote IT Support Platform Demo

A comprehensive mock application that simulates a remote IT support platform similar to GoTo/LogMeIn Resolve. This demo showcases realistic enterprise-grade remote support workflows without making any real device connections.

![Resolve Mock Dashboard](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Resolve+Mock+Dashboard)

## 🚀 Features

### Core Functionality
- **Authentication System** - Role-based access control with demo accounts
- **Device Management** - Monitor and manage IT infrastructure with real-time status
- **Ticket System** - Full CRUD operations with Kanban board and drag-and-drop
- **Remote Sessions** - Realistic session simulation with live screen sharing
- **Automation** - Run maintenance scripts and automated tasks on devices
- **Audit Logging** - Track all user actions and system events

### Session Simulation
- **Mock Screen Sharing** - Rotating desktop images with canvas rendering
- **Real-time Chat** - Bidirectional communication between tech and end-user
- **Command Terminal** - Interactive shell with canned command responses
- **Clipboard Sync** - Share text content between local and remote systems
- **File Transfer** - Simulate file upload/download with progress tracking

### Enterprise Features
- **Multi-role Support** - Org Admin, Technician, and End User roles
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Mode** - Full theme customization support
- **Real-time Updates** - Live status updates using Zustand state management
- **Professional UI** - Built with shadcn/ui and Tailwind CSS

## 🛠 Tech Stack

- **Framework**: Next.js 15.5.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit
- **Icons**: Lucide React
- **Notifications**: Sonner

## 📋 Demo Accounts

The application comes with pre-configured demo accounts for testing different user roles:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Organization Admin** | admin@example.com | admin123 | Full system access |
| **Technician** | tech@example.com | tech123 | Operational access |
| **Technician** | alice.tech@example.com | tech123 | Operational access |
| **End User** | user@example.com | user123 | Limited access |
| **End User** | jane.doe@example.com | user123 | Limited access |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Login with demo account**
   Use any of the demo accounts listed above to explore different user experiences.

## 🎯 Usage Guide

### Quick Demo Flow

1. **Login** - Use `tech@example.com` / `tech123` for full functionality
2. **Dashboard** - Overview of system status and recent activity  
3. **Devices** - View online/offline devices, start remote sessions
4. **Tickets** - Create tickets, use Kanban board to manage workflow
5. **Remote Session** - Start a session and explore the simulation features
6. **Automation** - Run automated scripts on devices
7. **Settings** - Customize preferences and view account details

### Key User Flows

#### Starting a Remote Session
1. Navigate to **Devices** page
2. Select an online device
3. Click **Connect** to start session
4. Experience the full session interface:
   - Live screen view with rotating mock desktop images
   - Real-time chat with simulated user responses
   - Interactive command terminal with realistic output
   - Clipboard synchronization
   - File transfer simulation

#### Managing Tickets
1. Go to **Tickets** page
2. View tickets in Kanban board format
3. Drag tickets between columns (Backlog → In Progress → Waiting → Resolved)
4. Click **New Ticket** to create support requests
5. Track ticket timeline and assignments

#### Running Automation
1. Visit **Automation** page
2. Select target device from dropdown
3. Choose from categorized automation scripts
4. Click **Run Script** and monitor execution in real-time
5. View output and execution history

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Main dashboard
│   ├── devices/           # Device management
│   ├── tickets/           # Ticket system with Kanban
│   ├── session/[id]/      # Remote session interface  
│   ├── automation/        # Script management
│   ├── settings/          # User preferences
│   └── login/             # Authentication
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── layout/           # App layout components
│   └── ui/               # shadcn/ui components
├── store/                # Zustand state management
├── lib/                  # Utilities and helpers
├── types/                # TypeScript interfaces
└── mock-data.ts          # Comprehensive demo data
```

## 🔧 Configuration

### Environment Variables
No environment variables required - the app runs entirely with mock data.

### Customization
- **Mock Data**: Modify `src/lib/mock-data.ts` to customize demo content
- **User Roles**: Update role permissions in `src/store/useAppStore.ts`
- **UI Theme**: Customize colors in `src/app/globals.css`
- **Command Responses**: Add new terminal commands in mock data file

## 🎨 UI/UX Features

- **Responsive Design** - Optimized for all screen sizes
- **Professional Aesthetics** - Clean, modern interface design
- **Intuitive Navigation** - Easy-to-use sidebar and breadcrumb navigation
- **Interactive Elements** - Hover effects, loading states, and smooth transitions
- **Accessibility** - Keyboard navigation and screen reader support
- **Real-time Feedback** - Toast notifications for user actions

## 🔒 Security & Permissions

The application implements a realistic role-based access control system:

- **Organization Admin**: Full access to all features and settings
- **Technician**: Access to devices, tickets, sessions, and automation  
- **End User**: Limited access to own tickets and basic information

## 🧪 Mock Data

The application includes comprehensive mock data:
- **7 Devices** with various OS types and online/offline states
- **10 Tickets** across different priorities and statuses
- **5 Users** with different roles and realistic profiles
- **6 Automation Scripts** categorized by function
- **Session History** with timestamps and duration
- **Audit Logs** tracking user actions

## 📱 Mobile Support

Fully responsive design works on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## 🚫 Limitations

This is a **mock application** for demonstration purposes:
- No real remote connections are made
- All device interactions are simulated
- Data is stored in client-side state (not persistent)
- No actual file transfers occur
- Command responses are pre-defined

## 🤝 Contributing

This is a demonstration project. For production use, consider:
- Implementing real backend API
- Adding proper authentication system
- Integrating with actual remote access tools
- Adding database persistence
- Implementing WebSocket for real-time features

## 📄 License

This project is for demonstration purposes. See design document for full requirements and specifications.

## 🎯 Next Steps for Production

To convert this into a production application:

1. **Backend Development**
   - Implement REST API or GraphQL
   - Add database integration (PostgreSQL/MySQL)
   - Set up real authentication (Auth0, Firebase)
   - Create WebSocket server for real-time features

2. **Real Remote Access**
   - Integrate with VNC/RDP protocols
   - Implement secure tunneling
   - Add file transfer capabilities
   - Create agent software for target devices

3. **Enterprise Features**  
   - Multi-tenant architecture
   - Advanced reporting and analytics
   - Integration APIs (Slack, Teams, Jira)
   - Audit compliance features

4. **Security Enhancements**
   - End-to-end encryption
   - Session recording with playback
   - Advanced permission management
   - Security policy enforcement

---

**Built with ❤️ using Next.js, TypeScript, and shadcn/ui**
