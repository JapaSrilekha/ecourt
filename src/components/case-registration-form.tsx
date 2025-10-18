'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection } from 'firebase/firestore';

const formSchema = z.object({
  caseNumber: z.string().min(1, 'Case number is required.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
});

export default function CaseRegistrationForm() {
    const { toast } = useToast();
    const { firestore, user } = useFirebase();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
        caseNumber: '',
        description: '',
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (!firestore || !user) return;

        const newCase = {
        ...values,
        registrationDate: new Date().toISOString(),
        status: 'pending',
        userId: user.uid,
        };

        const casesCollection = collection(firestore, 'cases');
        addDocumentNonBlocking(casesCollection, newCase);

        toast({
            title: 'Case Registered',
            description: `Case ${values.caseNumber} has been successfully registered.`,
        });
        form.reset();
    };

    return (
        <Card>
        <CardHeader>
            <CardTitle>Register a New Case</CardTitle>
            <CardDescription>Fill out the details below to register a new case.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                control={form.control}
                name="caseNumber"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Case Number</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., CS12345" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                        <Textarea placeholder="A brief description of the case..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" className="w-full">Register Case</Button>
            </form>
            </Form>
        </CardContent>
        </Card>
    );
}
