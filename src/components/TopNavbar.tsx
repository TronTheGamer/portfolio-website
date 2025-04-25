"use client";

import Link from 'next/link';
import Image from 'next/image';

interface TopNavbarProps {
  lobster: string;
}

const TopNavbar: React.FC<TopNavbarProps> = ({lobster}) => {
  return (
    <nav className="bg-secondary py-4 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/profile.jpg" // Replace with your actual image path
              alt="Profile"
              width={40}
              height={40}
              className="rounded-full mr-4"
            />
          </Link>
          <Link href="/" className={`text-2xl ${lobster}`}>
            Yaduraj Jagadeesan
          </Link>
        </div>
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

