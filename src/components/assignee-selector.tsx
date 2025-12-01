'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { updateTicketAssigneeAction } from '@/app/actions';
import type { Employee } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AssigneeSelectorProps {
  ticketId: string;
  currentAssigneeId: string | null;
  employees: Employee[];
}

export function AssigneeSelector({ ticketId, currentAssigneeId, employees }: AssigneeSelectorProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onAssigneeChange = (assigneeId: string) => {
    startTransition(async () => {
      await updateTicketAssigneeAction(ticketId, assigneeId === 'unassigned' ? '' : assigneeId);
      router.refresh();
    });
  };
  
  const currentAssignee = employees.find(e => e.id === currentAssigneeId);

  return (
    <Select value={currentAssigneeId ?? 'unassigned'} onValueChange={onAssigneeChange} disabled={isPending}>
      <SelectTrigger className={cn("h-8 w-full text-xs", isPending && 'animate-pulse')}>
        <SelectValue>
            <div className="flex items-center gap-2">
                {currentAssignee ? (
                    <>
                        <Avatar className="h-5 w-5">
                            <AvatarImage src={currentAssignee.avatarUrl} alt={currentAssignee.name} />
                            <AvatarFallback>{currentAssignee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{currentAssignee.name}</span>
                    </>
                ) : (
                    <span className="text-muted-foreground">Unassigned</span>
                )}
            </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="unassigned" className="text-xs">
            <span className="text-muted-foreground">Unassigned</span>
        </SelectItem>
        {employees.map((employee) => (
          <SelectItem key={employee.id} value={employee.id} className="text-xs">
            <div className="flex items-center gap-2">
                <Avatar className="h-5 w-5">
                    <AvatarImage src={employee.avatarUrl} alt={employee.name} />
                    <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{employee.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
