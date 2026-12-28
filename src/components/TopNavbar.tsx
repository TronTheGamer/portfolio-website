"use client";

import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { Car } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TopNavbarProps {
  lobster: string;
}

function TopNavbarInner({ lobster }: TopNavbarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isClassicHome = pathname === '/' && searchParams.get('mode') === 'classic';
  const isGameMode = pathname === '/' && !isClassicHome;

  if (isGameMode) {
    return null;
  }

  return (
    <nav className="bg-secondary py-4 sticky top-0 z-10 border-b border-white/10">
      <div className="container mx-auto px-4 flex items-center justify-between gap-4">
        <div className="flex items-center">
          <Link href="/?mode=classic">
            <Image
              src="/profile.jpg"
              alt="Profile"
              width={40}
              height={40}
              className="rounded-full mr-4"
            />
          </Link>
          <Link href="/?mode=classic" className={`text-2xl ${lobster}`}>
            Yaduraj Jagadeesan
          </Link>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/?mode=classic" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/education" className="hover:text-primary transition-colors">
            Education
          </Link>
          <Link href="/experience" className="hover:text-primary transition-colors">
            Experience
          </Link>
          <Link href="/projects" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-white">
            <Link href="/">
              <Car className="w-4 h-4 mr-1.5" />
              Drive Mode
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

const TopNavbar: React.FC<TopNavbarProps> = ({ lobster }) => {
  return (
    <Suspense fallback={null}>
      <TopNavbarInner lobster={lobster} />
    </Suspense>
  );
};

export default TopNavbar;
