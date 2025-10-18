'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Download, FileJson, FileQuestion, CheckCircle2 } from 'lucide-react';
import type { CaseSearchResult } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type CaseResultsProps = {
  result: CaseSearchResult;
};

export default function CaseResults({ result }: CaseResultsProps) {
  const { toast } = useToast();

  const handleSaveJson = () => {
    const jsonString = JSON.stringify(result, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.caseDetails?.cnr || 'case'}_result.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: 'Success',
      description: 'Result saved as JSON file.',
    });
  };

  if (!result.isListed) {
    return (
      <Alert variant="default" className="bg-card">
        <FileQuestion className="h-4 w-4" />
        <AlertTitle>Not Listed</AlertTitle>
        <AlertDescription>{result.message}</AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="animate-in fade-in-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-600 dark:text-green-500">
          <CheckCircle2 />
          Case is Listed!
        </CardTitle>
        <CardDescription>{result.caseDetails?.caseType} - {result.caseDetails?.caseNumber}/{result.caseDetails?.caseYear}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center p-3 rounded-md bg-secondary">
          <span className="text-sm font-medium text-secondary-foreground">Court Name</span>
          <span className="font-bold text-lg text-primary">{result.listingDetails?.courtName}</span>
        </div>
        <div className="flex justify-between items-center p-3 rounded-md bg-secondary">
          <span className="text-sm font-medium text-secondary-foreground">Serial Number</span>
          <span className="font-bold text-lg text-primary">{result.listingDetails?.serialNumber}</span>
        </div>
         <div className="flex justify-between items-center p-3 rounded-md bg-secondary">
          <span className="text-sm font-medium text-secondary-foreground">Listing Date</span>
          <span className="font-bold text-lg text-primary">{result.listingDetails?.listingDate}</span>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button onClick={handleSaveJson} variant="secondary">
          <FileJson className="mr-2 h-4 w-4" /> Save as JSON
        </Button>
        <Button disabled={!result.pdfAvailable}>
          <Download className="mr-2 h-4 w-4" /> Download PDF
        </Button>
      </CardFooter>
    </Card>
  );
}
