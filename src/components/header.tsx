'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from './ui/button';
import { Landmark, FileText } from 'lucide-react';

export default function Header() {
  const logo = PlaceHolderImages.find(img => img.id === 'gavel-logo');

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
                Register Case
              </Button>
            </Link>
            <Link href="/filed-cases" passHref>
              <Button variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                Filed Cases
              </Button>
            </Link>
        </div>
      </div>
    </header>
  );
}
