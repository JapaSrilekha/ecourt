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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { searchCaseByCnr, searchCaseByDetails } from '@/app/actions';
import { Loader2, Search } from 'lucide-react';
import type { CaseSearchResult } from '@/lib/types';

const cnrSchema = z.object({
  cnr: z.string().length(16, 'CNR must be exactly 16 characters long.'),
});

const detailsSchema = z.object({
  caseType: z.string().min(1, 'Please select a case type.'),
  caseNumber: z.string().min(1, 'Case number is required.'),
  caseYear: z.string().min(4, 'Year must be 4 digits.').max(4, 'Year must be 4 digits.'),
});

type CaseSearchFormProps = {
  onSearch: (searchAction: () => Promise<CaseSearchResult>) => void;
  isLoading: boolean;
};

export default function CaseSearchForm({ onSearch, isLoading }: CaseSearchFormProps) {
  const cnrForm = useForm<z.infer<typeof cnrSchema>>({
    resolver: zodResolver(cnrSchema),
    defaultValues: { cnr: '' },
  });

  const detailsForm = useForm<z.infer<typeof detailsSchema>>({
    resolver: zodResolver(detailsSchema),
    defaultValues: { caseType: '', caseNumber: '', caseYear: '' },
  });

  const onCnrSubmit = (values: z.infer<typeof cnrSchema>) => {
    onSearch(() => searchCaseByCnr(values.cnr));
  };

  const onDetailsSubmit = (values: z.infer<typeof detailsSchema>) => {
    onSearch(() => searchCaseByDetails(values));
  };

  const caseYears = Array.from({ length: 30 }, (_, i) => (new Date().getFullYear() - i).toString());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search for a Case</CardTitle>
        <CardDescription>
          Find case listing information by CNR number or by case details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="cnr" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="cnr">By CNR Number</TabsTrigger>
            <TabsTrigger value="details">By Details</TabsTrigger>
          </TabsList>
          <TabsContent value="cnr">
            <Form {...cnrForm}>
              <form onSubmit={cnrForm.handleSubmit(onCnrSubmit)} className="space-y-6 pt-4">
                <FormField
                  control={cnrForm.control}
                  name="cnr"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CNR Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., MHNB010000012023" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                  Search by CNR
                </Button>
              </form>
            </Form>
          </TabsContent>
          <TabsContent value="details">
            <Form {...detailsForm}>
              <form onSubmit={detailsForm.handleSubmit(onDetailsSubmit)} className="space-y-6 pt-4">
                <FormField
                  control={detailsForm.control}
                  name="caseType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Case Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a case type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="crl-appeal">Criminal Appeal</SelectItem>
                          <SelectItem value="civ-suit">Civil Suit</SelectItem>
                          <SelectItem value="writ-pet">Writ Petition</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={detailsForm.control}
                  name="caseNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Case Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 1234" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={detailsForm.control}
                  name="caseYear"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                         <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a year" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {caseYears.map(year => (
                            <SelectItem key={year} value={year}>{year}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                  Search by Details
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
