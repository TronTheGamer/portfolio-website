"use client";

import Link from 'next/link';
import {useRef, useEffect} from 'react';
import anime from 'animejs';

interface TopNavbarProps {
  lobster: string;
}

const TopNavbar: React.FC<TopNavbarProps> = ({lobster}) => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const animation = anime({
      targets: carousel.children,
      translateX: () => {
        const containerWidth = carousel.offsetWidth;
        const contentWidth = Array.from(carousel.children).reduce(
          (acc, child) => acc + (child as HTMLElement).offsetWidth,
          0
        );
        return [0, containerWidth - contentWidth];
      },
      loop: true,
      direction: 'alternate',
      easing: 'linear',
      duration: 5000,
    });

    return () => animation.pause();
  }, []);

  return (
    <nav className="bg-secondary py-4 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-center">
        <h1 className={`text-2xl mr-8 ${lobster}`}>PortfolioFlix</h1>
        <div className="carousel-container overflow-hidden w-3/4">
          <div className="flex space-x-8" ref={carouselRef}>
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
      </div>
    </nav>
  );
};

export default TopNavbar;
