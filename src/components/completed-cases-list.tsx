'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { WithId } from '@/firebase/firestore/use-collection';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from './ui/skeleton';


type Case = {
  caseNumber: string;
  description: string;
  registrationDate: string;
  status: 'finished';
  userId: string;
};

export default function CompletedCasesList() {
  const { firestore, user } = useFirebase();

  const casesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'cases'),
      where('userId', '==', user.uid),
      where('status', '==', 'finished')
    );
  }, [firestore, user]);

  const { data: cases, isLoading, error } = useCollection<Case>(casesQuery);
  
  if (isLoading) {
    return (
       <Card>
        <CardHeader>
          <CardTitle>Completed Cases</CardTitle>
          <CardDescription>Cases that have been marked as finished.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return <p className="text-destructive">Error loading cases: {error.message}</p>
  }


  return (
    <Card>
      <CardHeader>
        <CardTitle>Completed Cases</CardTitle>
        <CardDescription>Cases that have been marked as finished.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case Number</TableHead>
              <TableHead>Registration Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cases && cases.length > 0 ? (
              cases.map((caseItem: WithId<Case>) => (
                <TableRow key={caseItem.id}>
                  <TableCell className="font-medium">{caseItem.caseNumber}</TableCell>
                  <TableCell>{new Date(caseItem.registrationDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge>Finished</Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No completed cases found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
