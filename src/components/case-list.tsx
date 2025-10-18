'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from './ui/skeleton';

type Case = {
  caseNumber: string;
  description: string;
  registrationDate: string;
  status: 'pending' | 'processing' | 'finished';
  userId: string;
};

export default function CaseList() {
  const { firestore, user } = useFirebase();

  const casesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'cases'),
      where('userId', '==', user.uid),
      where('status', 'in', ['pending', 'processing'])
    );
  }, [firestore, user]);

  const { data: cases, isLoading, error } = useCollection<Case>(casesQuery);
  
  const handleStatusChange = (caseId: string, newStatus: 'pending' | 'processing' | 'finished') => {
    if (!firestore) return;
    const caseDocRef = doc(firestore, 'cases', caseId);
    updateDocumentNonBlocking(caseDocRef, { status: newStatus });
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
        case 'pending': return 'destructive';
        case 'processing': return 'secondary';
        case 'finished': return 'default';
        default: return 'outline';
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Active Cases</CardTitle>
          <CardDescription>Cases that are currently pending or in process.</CardDescription>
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
        <CardTitle>Active Cases</CardTitle>
        <CardDescription>Cases that are currently pending or in process.</CardDescription>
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
                     <Select onValueChange={(value) => handleStatusChange(caseItem.id, value as any)} defaultValue={caseItem.status}>
                        <SelectTrigger className="w-[180px]">
                            <Badge variant={getStatusBadgeVariant(caseItem.status)} className="mr-2 capitalize">{caseItem.status}</Badge>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="processing">Processing</SelectItem>
                            <SelectItem value="finished">Finished</SelectItem>
                        </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No active cases found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
