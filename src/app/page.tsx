import { getTickets, getEmployees } from '@/lib/data';
import TicketTable from '@/components/ticket-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function Home() {
  const tickets = await getTickets();
  const employees = await getEmployees();

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Ticket Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <TicketTable tickets={tickets} employees={employees} />
        </CardContent>
      </Card>
    </div>
  );
}
