'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Download, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getTodaysCauseList } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const { toast } = useToast();
  const logo = PlaceHolderImages.find(img => img.id === 'gavel-logo');

  const handleDownload = async () => {
    const button = document.getElementById('download-cause-list-btn');
    if (button) button.setAttribute('disabled', 'true');
    try {
      toast({
        title: 'Processing...',
        description: "Fetching today's cause list.",
      });
      const causeList = await getTodaysCauseList();
      const jsonString = JSON.stringify(causeList, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'causelist_today.json';
      document.body.appendChild(a);
a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: 'Success',
        description: "Today's cause list has been downloaded.",
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to download the cause list.',
      });
    } finally {
        if (button) button.removeAttribute('disabled');
    }
  };

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {logo && (
             <div className="p-2 bg-primary text-primary-foreground rounded-md flex items-center justify-center">
               <Image
                src={logo.imageUrl}
                alt={logo.description}
                width={24}
                height={24}
                data-ai-hint={logo.imageHint}
                className="dark:filter dark:invert"
              />
            </div>
          )}
          <Link href="/" className="text-2xl font-bold text-foreground">
            eCourts Monitor
          </Link>
        </div>
        <div className="flex items-center gap-4">
            <Link href="/cases" passHref>
              <Button variant="outline">
                <Landmark className="mr-2 h-4 w-4" />
                Case Management
              </Button>
            </Link>
            <Button onClick={handleDownload} id="download-cause-list-btn">
              <Download className="mr-2 h-4 w-4" />
              Download Cause List
            </Button>
        </div>
      </div>
    </header>
  );
}
