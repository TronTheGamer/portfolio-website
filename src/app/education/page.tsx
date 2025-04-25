"use client";

import {useEffect, useRef, useState} from 'react';
import {cn} from '@/lib/utils';
import anime from 'animejs';

interface EducationItem {
  id: number;
  degree: string;
  college: string;
  cgpa: string;
}

const educationItems: EducationItem[] = [
  {
    id: 1,
    degree: 'Bachelors in Computer Science',
    college: 'University of Example',
    cgpa: '3.8',
  },
  {
    id: 2,
    degree: 'Masters in Data Science',
    college: 'Tech Institute',
    cgpa: '4.0',
  },
  {
    id: 3,
    degree: 'PhD in AI',
    college: 'Advanced Studies College',
    cgpa: '3.9',
  },
  {
    id: 4,
    degree: 'Associate Degree in Programming',
    college: 'Community College',
    cgpa: '3.5',
  },
  {
    id: 5,
    degree: 'Diploma in Software Engineering',
    college: 'Engineering Institute',
    cgpa: '3.7',
  },
  {
    id: 6,
    degree: 'Bachelors in Information Technology',
    college: 'Global Tech University',
    cgpa: '3.6',
  },
  {
    id: 7,
    degree: 'Masters in Cybersecurity',
    college: 'Cyber Security Academy',
    cgpa: '3.9',
  },
  {
    id: 8,
    degree: 'Certificate in Web Development',
    college: 'Online Learning Platform',
    cgpa: 'N/A',
  },
  {
    id: 9,
    degree: 'Bachelors in Electrical Engineering',
    college: 'Engineering University',
    cgpa: '3.7',
  },
  {
    id: 10,
    degree: 'Masters in Business Administration',
    college: 'Business School',
    cgpa: '3.8',
  },
];

const EducationPage = () => {
  const [selectedEducationItemId, setSelectedEducationItemId] =
    useState<number | null>(educationItems[0]?.id || null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!carouselRef.current) return;
      const container = carouselRef.current;
      const scrollTop = container.scrollTop;

      let closestEducationItemId = selectedEducationItemId || educationItems[0]?.id || null;
      let minDistance = Number.MAX_SAFE_INTEGER;

      educationItems.forEach(item => {
        const element = document.getElementById(`education-${item.id}`);
        if (!element) return;

        const elementTop = element.offsetTop - scrollTop;
        const elementCenter = elementTop + element.offsetHeight / 2;
        const distanceToCenter = Math.abs(elementCenter - container.offsetHeight / 2);

        if (distanceToCenter < minDistance) {
          minDistance = distanceToCenter;
          closestEducationItemId = item.id;
        }
      });

      setSelectedEducationItemId(closestEducationItemId);
    };

    const carousel = carouselRef.current;
    carousel?.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => carousel?.removeEventListener('scroll', handleScroll);
  }, [selectedEducationItemId]);

  useEffect(() => {
    if (!carouselRef.current || !selectedEducationItemId) return;

    const container = carouselRef.current;
    const selectedElement = document.getElementById(`education-${selectedEducationItemId}`);

    if (!selectedElement) return;

    const elementTop = selectedElement.offsetTop - container.offsetTop;
    const elementCenter = elementTop + selectedElement.offsetHeight / 2;
    let scrollTo = elementCenter - container.offsetHeight / 2;

    anime({
      targets: container,
      scrollTop: scrollTo,
      duration: 500,
      easing: 'easeOutQuad',
    });
  }, [selectedEducationItemId]);

  useEffect(() => {
    const carousel = carouselRef.current;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!carousel) return;
      carousel.scrollTop += e.deltaY;
    };

    carousel?.addEventListener('wheel', handleWheel, {passive: false});

    return () => carousel?.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">Education</h1>
      <div className="relative">
        <div
          ref={carouselRef}
          className="carousel flex flex-col overflow-y-auto snap-y snap-mandatory space-y-6 py-4 scroll-smooth justify-center h-[500px]"
        >
          {educationItems.map(item => (
            <div
              key={item.id}
              id={`education-${item.id}`}
              className={cn(
                'carousel-item snap-start shrink-0 w-64 h-48 rounded-md overflow-hidden shadow-md cursor-pointer transition-all duration-300 bg-secondary',
                selectedEducationItemId === item.id
                  ? 'opacity-100 scale-105'
                  : 'opacity-50 hover:opacity-75 scale-95'
              )}
              style={{
                width: '80%',
                minWidth: '200px',
                height: '30%',
                minHeight: '150px',
                transform: selectedEducationItemId === item.id ? 'scale(1.05)' : 'scale(0.95)',
                opacity: selectedEducationItemId === item.id ? 1 : 0.8,
              }}
            >
              <div className="p-4">
                <h2 className="text-lg font-semibold mb-2">{item.degree}</h2>
                <p className="text-sm text-gray-400">{item.college}</p>
                <p className="text-sm text-gray-400">CGPA: {item.cgpa}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationPage;
