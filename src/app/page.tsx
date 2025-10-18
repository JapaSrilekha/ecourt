import { ECourtsMonitorClient } from '@/components/e-courts-monitor-client';
import Header from '@/components/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <ECourtsMonitorClient />
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        Built with Firebase Studio. Not affiliated with eCourts India.
      </footer>
    </div>
  );
}
