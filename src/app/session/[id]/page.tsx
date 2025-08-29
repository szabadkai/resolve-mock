'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Monitor, 
  MessageSquare, 
  Terminal, 
  Clipboard, 
  Upload, 
  Download,
  Phone,
  PhoneOff,
  Maximize2,
  Settings,
  Activity,
  Send,
  Copy
} from 'lucide-react';
import { mockCommandResponses } from '@/lib/mock-data';
import { toast } from 'sonner';

// Mock desktop screen images - in a real app these would be actual screen captures
const MOCK_SCREENS = [
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+V2luZG93cyAxMSBEZXNrdG9wPC90ZXh0PjwvcmVnPg==',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMjU0NzY2Ii8+PHJlY3QgeD0iNTAiIHk9IjUwIiB3aWR0aD0iNzAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iI2ZmZiIgcng9IjgiLz48dGV4dCB4PSI0MDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE4IiBmaWxsPSIjMzMzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5NaWNyb3NvZnQgV29yZDwvdGV4dD48L3N2Zz4=',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMUYyOTM3Ii8+PHJlY3QgeD0iMTAwIiB5PSIxMDAiIHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMDAwIiByeD0iNCIvPjx0ZXh0IHg9IjQwMCIgeT0iMzAwIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjMDBmZjAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5DOnxVc2Vyc1xTYXJhaD4gXzwvdGV4dD48L3N2Zz4='
];

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: Date;
  isFromTech: boolean;
}

interface CommandEntry {
  id: string;
  command: string;
  output: string;
  exitCode: number;
  timestamp: Date;
}

export default function SessionPage() {
  const params = useParams();
  const router = useRouter();
  const { sessions, currentUser, endSession } = useAppStore();
  
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [commandHistory, setCommandHistory] = useState<CommandEntry[]>([]);
  const [currentCommand, setCurrentCommand] = useState('');
  const [clipboardContent, setClipboardContent] = useState('');
  const [isExecutingCommand, setIsExecutingCommand] = useState(false);
  
  const sessionId = params.id as string;
  const session = sessions.find(s => s.id === sessionId);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Mock screen rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScreenIndex((prev) => (prev + 1) % MOCK_SCREENS.length);
    }, 3000); // Change screen every 3 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Draw current screen to canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = MOCK_SCREENS[currentScreenIndex];
  }, [currentScreenIndex]);

  if (!session || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Session not found or you don't have access</p>
          <Button className="mt-4" onClick={() => router.push('/sessions')}>
            Back to Sessions
          </Button>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: currentUser.name,
      message: newMessage,
      timestamp: new Date(),
      isFromTech: currentUser.role !== 'END_USER'
    };

    setChatMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate user response after a delay
    if (currentUser.role !== 'END_USER') {
      setTimeout(() => {
        const response: ChatMessage = {
          id: `msg-${Date.now()}-response`,
          sender: session.device.hostname.split('-')[0],
          message: "Thanks for your help! I can see what you're doing now.",
          timestamp: new Date(),
          isFromTech: false
        };
        setChatMessages(prev => [...prev, response]);
      }, 2000 + Math.random() * 3000);
    }
  };

  const handleExecuteCommand = async () => {
    if (!currentCommand.trim()) return;

    setIsExecutingCommand(true);
    
    const command = currentCommand.toLowerCase().trim();
    const response = mockCommandResponses[command] || {
      output: `'${currentCommand}' is not recognized as an internal or external command, operable program or batch file.`,
      exitCode: 127,
      delay: 500
    };

    // Simulate command execution delay
    await new Promise(resolve => setTimeout(resolve, response.delay));

    const commandEntry: CommandEntry = {
      id: `cmd-${Date.now()}`,
      command: currentCommand,
      output: response.output,
      exitCode: response.exitCode,
      timestamp: new Date()
    };

    setCommandHistory(prev => [...prev, commandEntry]);
    setCurrentCommand('');
    setIsExecutingCommand(false);
    
    toast.success(`Command executed with exit code ${response.exitCode}`);
  };

  const handleEndSession = () => {
    endSession(sessionId, 'Session completed successfully');
    toast.success('Session ended');
    router.push('/sessions');
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(clipboardContent);
    toast.success('Content copied to clipboard');
  };

  const isActive = !session.endedAt;

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          <div>
            <h1 className="font-semibold">Remote Session: {session.device.hostname}</h1>
            <p className="text-sm text-gray-300">
              {session.device.os} • {session.device.ip} • 
              Technician: {session.technician.name}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Badge variant={isActive ? 'default' : 'secondary'}>
            {isActive ? 'Active' : 'Ended'}
          </Badge>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button variant="outline" size="sm">
            <Maximize2 className="h-4 w-4 mr-2" />
            Fullscreen
          </Button>
          {isActive && (
            <Button variant="destructive" size="sm" onClick={handleEndSession}>
              <PhoneOff className="h-4 w-4 mr-2" />
              End Session
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Screen View */}
        <div className="flex-1 bg-gray-100 flex items-center justify-center p-4">
          <div className="relative bg-black rounded-lg shadow-2xl overflow-hidden">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="max-w-full max-h-full object-contain cursor-crosshair"
              onClick={() => toast.info('Mouse click registered')}
            />
            <div className="absolute top-2 left-2">
              <Badge className="bg-green-600">
                <Activity className="h-3 w-3 mr-1" />
                Live
              </Badge>
            </div>
            <div className="absolute bottom-2 right-2 text-white text-xs bg-black bg-opacity-50 px-2 py-1 rounded">
              {session.device.hostname} • 1920x1080
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
          <Tabs defaultValue="chat" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="chat">
                <MessageSquare className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="terminal">
                <Terminal className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="clipboard">
                <Clipboard className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="files">
                <Upload className="h-4 w-4" />
              </TabsTrigger>
            </TabsList>

            {/* Chat Tab */}
            <TabsContent value="chat" className="flex-1 flex flex-col p-4">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No messages yet</p>
                    <p className="text-sm">Start chatting with the end user</p>
                  </div>
                ) : (
                  chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.isFromTech ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs p-3 rounded-lg ${
                          msg.isFromTech
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{msg.message}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {msg.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>
              
              <div className="flex space-x-2">
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={!isActive}
                />
                <Button 
                  size="sm" 
                  onClick={handleSendMessage}
                  disabled={!isActive || !newMessage.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </TabsContent>

            {/* Terminal Tab */}
            <TabsContent value="terminal" className="flex-1 flex flex-col p-4">
              <div className="flex-1 bg-black text-green-400 rounded p-3 font-mono text-sm overflow-y-auto">
                {commandHistory.length === 0 ? (
                  <div className="text-gray-500">
                    <p>Microsoft Windows [Version 10.0.22631.4602]</p>
                    <p>(c) Microsoft Corporation. All rights reserved.</p>
                    <p className="mt-2">C:\Users\Sarah&gt; _</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {commandHistory.map((cmd) => (
                      <div key={cmd.id}>
                        <p className="text-blue-400">
                          C:\Users\Sarah&gt; {cmd.command}
                        </p>
                        <pre className="whitespace-pre-wrap text-green-400">
                          {cmd.output}
                        </pre>
                        <p className="text-gray-500 text-xs">
                          Exit code: {cmd.exitCode} • {cmd.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    ))}
                    <p className="text-blue-400">C:\Users\Sarah&gt; _</p>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-2 mt-4">
                <Input
                  placeholder="Enter command..."
                  value={currentCommand}
                  onChange={(e) => setCurrentCommand(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleExecuteCommand()}
                  disabled={!isActive || isExecutingCommand}
                  className="font-mono"
                />
                <Button 
                  size="sm" 
                  onClick={handleExecuteCommand}
                  disabled={!isActive || !currentCommand.trim() || isExecutingCommand}
                >
                  {isExecutingCommand ? 'Running...' : 'Execute'}
                </Button>
              </div>
            </TabsContent>

            {/* Clipboard Tab */}
            <TabsContent value="clipboard" className="flex-1 flex flex-col p-4">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Shared Clipboard Content
                  </label>
                  <textarea
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    rows={10}
                    value={clipboardContent}
                    onChange={(e) => setClipboardContent(e.target.value)}
                    placeholder="Paste content here to share with the remote device..."
                    disabled={!isActive}
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    onClick={handleCopyToClipboard}
                    disabled={!clipboardContent.trim()}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Local
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    disabled={!isActive}
                    onClick={() => toast.info('Content synced to remote device')}
                  >
                    Sync to Remote
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Files Tab */}
            <TabsContent value="files" className="flex-1 flex flex-col p-4">
              <div className="space-y-4">
                <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-600">Drop files here to upload</p>
                  <p className="text-sm text-gray-500">or click to browse</p>
                  <Button className="mt-4" size="sm" disabled={!isActive}>
                    Select Files
                  </Button>
                </div>
                
                <div className="text-center">
                  <Button variant="outline" size="sm" disabled={!isActive}>
                    <Download className="h-4 w-4 mr-2" />
                    Download from Device
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}