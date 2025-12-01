import { getEmployees } from "@/lib/data";
import { EmployeeList } from "@/components/employee-list";
import { NewEmployeeForm } from "@/components/new-employee-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function EmployeesPage() {
    const employees = await getEmployees();

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Employee Directory</CardTitle>
                            <CardDescription>Browse and manage company employees.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <EmployeeList employees={employees} />
                        </CardContent>
                    </Card>
                </div>
                <div>
                     <Card>
                        <CardHeader>
                            <CardTitle>Add New Employee</CardTitle>
                            <CardDescription>Add a new member to the team.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <NewEmployeeForm />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
