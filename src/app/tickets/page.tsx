'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Ticket,
  TicketStatus,
  TicketPriority,
  Plus,
  Search,
  Filter,
  Calendar,
  User
} from 'lucide-react';
import { TicketStatus as TicketStatusType, Ticket as TicketType } from '@/types';

const TICKET_COLUMNS: { status: TicketStatusType; label: string; color: string }[] = [
  { status: 'Backlog', label: 'Backlog', color: 'bg-gray-100 border-gray-200' },
  { status: 'In Progress', label: 'In Progress', color: 'bg-blue-100 border-blue-200' },
  { status: 'Waiting', label: 'Waiting', color: 'bg-yellow-100 border-yellow-200' },
  { status: 'Resolved', label: 'Resolved', color: 'bg-green-100 border-green-200' },
];

function SortableTicketCard({ ticket }: { ticket: TicketType }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: ticket.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const priorityColors = {
    Low: 'bg-gray-100 text-gray-800',
    Medium: 'bg-blue-100 text-blue-800', 
    High: 'bg-orange-100 text-orange-800',
    Urgent: 'bg-red-100 text-red-800',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing"
    >
      <Card className="mb-3 hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <h3 className="font-medium text-sm line-clamp-2 flex-1">
                {ticket.title}
              </h3>
              <Badge 
                className={`text-xs ml-2 ${priorityColors[ticket.priority]}`}
              >
                {ticket.priority}
              </Badge>
            </div>
            
            <p className="text-xs text-gray-600 line-clamp-2">
              {ticket.description}
            </p>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <User className="h-3 w-3" />
                <span>{ticket.requester.name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            
            {ticket.assignee && (
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xs text-blue-600">
                    {ticket.assignee.name.charAt(0)}
                  </span>
                </div>
                <span className="text-xs text-gray-600">{ticket.assignee.name}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TicketColumn({ 
  status, 
  label, 
  color, 
  tickets 
}: { 
  status: TicketStatusType; 
  label: string; 
  color: string; 
  tickets: TicketType[] 
}) {
  return (
    <div className={`rounded-lg border-2 ${color} p-4 min-h-[600px]`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-900">{label}</h2>
        <Badge variant="secondary" className="text-xs">
          {tickets.length}
        </Badge>
      </div>
      
      <SortableContext items={tickets} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <SortableTicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export default function TicketsPage() {
  const { 
    currentUser,
    tickets,
    getFilteredTickets,
    updateTicketStatus,
    ticketFilters,
    setTicketFilters
  } = useAppStore();

  const [activeTicket, setActiveTicket] = useState<TicketType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  if (!currentUser) return null;

  const handleDragStart = (event: DragStartEvent) => {
    const ticket = tickets.find(t => t.id === event.active.id);
    setActiveTicket(ticket || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const overColumn = TICKET_COLUMNS.find(col => 
        over.id === col.status || 
        tickets.find(t => t.id === over.id)?.status === col.status
      );
      
      if (overColumn) {
        updateTicketStatus(active.id as string, overColumn.status);
      }
    }
    
    setActiveTicket(null);
  };

  const filteredTickets = getFilteredTickets();

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setTicketFilters({ ...ticketFilters, search: term });
  };

  const ticketsByStatus = TICKET_COLUMNS.map(column => ({
    ...column,
    tickets: filteredTickets.filter(ticket => ticket.status === column.status)
  }));

  const totalTickets = tickets.length;
  const urgentTickets = tickets.filter(t => t.priority === 'Urgent' && t.status !== 'Resolved').length;
  const myTickets = tickets.filter(t => t.assigneeId === currentUser.id).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tickets</h1>
          <p className="text-gray-600">Manage and track support requests</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Ticket
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <Ticket className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTickets}</div>
            <p className="text-xs text-gray-500">All time</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            <div className="w-3 h-3 bg-red-500 rounded-full" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentTickets}</div>
            <p className="text-xs text-gray-500">Need attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Tickets</CardTitle>
            <User className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{myTickets}</div>
            <p className="text-xs text-gray-500">Assigned to me</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {Math.round((tickets.filter(t => t.status === 'Resolved').length / totalTickets) * 100)}%
            </div>
            <p className="text-xs text-gray-500">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="kanban" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <TabsContent value="kanban" className="space-y-6">
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ticketsByStatus.map((column) => (
                <SortableContext
                  key={column.status}
                  items={column.tickets}
                  strategy={verticalListSortingStrategy}
                >
                  <TicketColumn {...column} />
                </SortableContext>
              ))}
            </div>
            
            <DragOverlay>
              {activeTicket ? (
                <Card className="shadow-lg rotate-3">
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <h3 className="font-medium text-sm">{activeTicket.title}</h3>
                      <div className="flex items-center justify-between">
                        <Badge className="text-xs">
                          {activeTicket.priority}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {activeTicket.requester.name}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : null}
            </DragOverlay>
          </DndContext>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-medium">{ticket.title}</h3>
                        <Badge 
                          variant={ticket.priority === 'Urgent' ? 'destructive' : 'outline'}
                          className="text-xs"
                        >
                          {ticket.priority}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {ticket.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>Requested by {ticket.requester.name}</span>
                        {ticket.assignee && <span>Assigned to {ticket.assignee.name}</span>}
                        <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">View</Button>
                      {currentUser.role !== 'END_USER' && (
                        <Button size="sm">Edit</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}