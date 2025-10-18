'use client';
import { useState } from 'react';
import Header from '@/components/header';
import CaseList from '@/components/case-list';
import CompletedCasesList from '@/components/completed-cases-list';
import { Button } from '@/components/ui/button';
import { useUser, useAuth } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';

export default function FiledCasesPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const [showCompleted, setShowCompleted] = useState(false);

  if (isUserLoading) {
    return (
       <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
            <div className="flex justify-center items-center h-64">
                <p>Loading user...</p>
            </div>
        </main>
      </div>
    )
  }

  if (!user) {
    return (
       <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-semibold mb-4">Please sign in to view filed cases.</h2>
            <p className="text-muted-foreground mb-6">Sign in anonymously to try it out.</p>
            <Button onClick={() => initiateAnonymousSignIn(auth)}>Sign In Anonymously</Button>
        </main>
      </div>
    )
  }


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex justify-end mb-4">
            <Button variant="outline" onClick={() => setShowCompleted(!showCompleted)}>
            {showCompleted ? 'Show Active Cases' : 'Show Completed Cases'}
            </Button>
        </div>
        {showCompleted ? <CompletedCasesList /> : <CaseList />}
      </main>
       <footer className="py-4 text-center text-sm text-muted-foreground">
        Built with Firebase Studio. Not affiliated with eCourts India.
      </footer>
    </div>
  );
}
