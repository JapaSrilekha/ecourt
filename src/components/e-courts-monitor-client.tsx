'use client';

import { useState } from 'react';
import type { CaseSearchResult } from '@/lib/types';
import CaseSearchForm from '@/components/case-search-form';
import CaseResults from '@/components/case-results';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function ECourtsMonitorClient() {
  const [result, setResult] = useState<CaseSearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (searchAction: () => Promise<CaseSearchResult>) => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const searchResult = await searchAction();
      setResult(searchResult);
    } catch (e) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <CaseSearchForm onSearch={handleSearch} isLoading={isLoading} />
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Results</h2>
        <div className="min-h-[300px]">
          {isLoading && (
            <Card>
                <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </CardContent>
            </Card>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {result && <CaseResults result={result} />}
          {!isLoading && !result && (
            <div className="flex items-center justify-center text-center h-full p-8 border-2 border-dashed rounded-lg bg-card/50">
              <p className="text-muted-foreground">Search results will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
