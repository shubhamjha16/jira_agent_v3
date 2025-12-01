import { notFound } from 'next/navigation';
import { getTicketById, getEmployees, getEmployeeById } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StatusSelector } from '@/components/status-selector';
import { PrioritySelector } from '@/components/priority-selector';
import { AssigneeSelector } from '@/components/assignee-selector';
import { generateTicketDebrief } from '@/ai/flows/generate-ticket-debrief';
import { formatDistanceToNow } from 'date-fns';
import { AlertCircle, ArrowUp, ChevronUp, ChevronsUp, FileText, GitCommit, History, Lightbulb, Minus, User } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface TicketPageProps {
    params: {
        id: string;
    }
}

export default async function TicketPage({ params }: TicketPageProps) {
    const [ticket, employees] = await Promise.all([
        getTicketById(params.id),
        getEmployees(),
    ]);

    if (!ticket) {
        notFound();
    }
    
    const assignee = ticket.assigneeId ? getEmployeeById(ticket.assigneeId) : null;
    
    const debriefResult = assignee ? await generateTicketDebrief({
        ticketDescription: ticket.description,
        ticketSummary: ticket.summary,
        assigneeName: assignee.name,
        assignmentReasoning: `This ticket was auto-assigned based on your skills and availability.`,
    }) : null;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="mb-4">
                <p className="text-sm text-muted-foreground">{ticket.id}</p>
                <h1 className="text-3xl font-bold tracking-tight">{ticket.summary}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Created {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
                </p>
            </div>
            
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><FileText size={20}/> Full Description</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground whitespace-pre-wrap">{ticket.description}</p>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                             <CardTitle className="flex items-center gap-2"><History size={20}/> History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-4">
                                {ticket.history.slice().reverse().map((entry, index) => (
                                    <li key={index} className="flex items-start gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="bg-primary rounded-full p-1.5 text-primary-foreground">
                                                <GitCommit size={16} />
                                            </div>
                                            {index < ticket.history.length - 1 && <div className="w-px h-8 bg-border mt-1"></div>}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{entry.change}</p>
                                            <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(entry.timestamp), { addSuffix: true })}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
                
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-muted-foreground">Status</span>
                                <StatusSelector ticketId={ticket.id} currentStatus={ticket.status} />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-muted-foreground">Priority</span>
                                <PrioritySelector ticketId={ticket.id} currentPriority={ticket.priority} />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-muted-foreground">Assignee</span>
                                <AssigneeSelector ticketId={ticket.id} currentAssigneeId={ticket.assigneeId} employees={employees} />
                            </div>
                        </CardContent>
                    </Card>
                    
                    {debriefResult && (
                         <Card className="bg-accent/20 border-accent">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-accent-foreground/80"><Lightbulb size={20}/> AI Debrief for {assignee?.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-accent-foreground/90">{debriefResult.debriefing}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
