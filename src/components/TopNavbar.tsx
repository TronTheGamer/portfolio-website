"use client";

import Link from 'next/link';

interface TopNavbarProps {
  lobster: string;
}

const TopNavbar: React.FC<TopNavbarProps> = ({lobster}) => {
  return (
    <nav className="bg-secondary py-4 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-center">
        <h1 className={`text-2xl mr-8 ${lobster}`}>Yaduraj Jagadeesan</h1>
        <div className="flex space-x-8">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          <Link href="/education" className="hover:text-accent">
            Education
          </Link>
          <Link href="/experience" className="hover:text-accent">
            Experience
          </Link>
          <Link href="/projects" className="hover:text-accent">
            Projects
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;

