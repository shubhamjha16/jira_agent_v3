import type { Employee } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { cn } from "@/lib/utils";

interface EmployeeListProps {
    employees: Employee[];
}

const availabilityColor: Record<Employee['availability'], string> = {
    'Available': 'bg-green-500',
    'Busy': 'bg-yellow-500',
    'On Vacation': 'bg-gray-400',
};

export function EmployeeList({ employees }: EmployeeListProps) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {employees.map(employee => (
                <Card key={employee.id} className="overflow-hidden">
                    <CardHeader className="flex flex-row items-center gap-4 p-4 bg-muted/50">
                        <Avatar>
                            <AvatarImage src={employee.avatarUrl} alt={employee.name} />
                            <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base">{employee.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{employee.role}</p>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3">
                        <div>
                             <h4 className="text-xs font-semibold text-muted-foreground mb-2">Availability</h4>
                             <div className="flex items-center gap-2">
                                <span className={cn("h-2 w-2 rounded-full", availabilityColor[employee.availability])}></span>
                                <span className="text-sm">{employee.availability}</span>
                             </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-muted-foreground mb-2">Qualifications</h4>
                            <div className="flex flex-wrap gap-1">
                                {employee.qualifications.map(q => (
                                    <Badge key={q} variant="secondary">{q}</Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
