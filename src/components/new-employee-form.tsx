'use client';

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createEmployeeAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Loader2 } from "lucide-react";

const initialState = {
  message: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Add Employee
    </Button>
  );
}

export function NewEmployeeForm() {
  const [state, formAction] = useFormState(createEmployeeAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.error) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction} ref={formRef} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" name="name" placeholder="e.g., Jane Doe" required />
        {state.fieldErrors?.name && <p className="text-sm font-medium text-destructive">{state.fieldErrors.name._errors[0]}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="role">Role</Label>
        <Input id="role" name="role" placeholder="e.g., Backend Engineer" required />
        {state.fieldErrors?.role && <p className="text-sm font-medium text-destructive">{state.fieldErrors.role._errors[0]}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="qualifications">Qualifications (comma-separated)</Label>
        <Textarea id="qualifications" name="qualifications" placeholder="e.g., Node.js, Python, SQL" required />
        {state.fieldErrors?.qualifications && <p className="text-sm font-medium text-destructive">{state.fieldErrors.qualifications._errors[0]}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="availability">Availability</Label>
         <Select name="availability" defaultValue="Available">
            <SelectTrigger id="availability">
                <SelectValue placeholder="Select availability" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Busy">Busy</SelectItem>
                <SelectItem value="On Vacation">On Vacation</SelectItem>
            </SelectContent>
        </Select>
        {state.fieldErrors?.availability && <p className="text-sm font-medium text-destructive">{state.fieldErrors.availability._errors[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
