"use client";

import {useEffect, useRef, useState} from 'react';
import {cn} from '@/lib/utils';
import anime from 'animejs';

interface EducationItem {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
}

const educationItems: EducationItem[] = [
  {
    id: 1,
    title: 'Education 1',
    imageUrl: 'https://picsum.photos/400/300',
    description: 'Description for education 1.',
  },
  {
    id: 2,
    title: 'Education 2',
    imageUrl: 'https://picsum.photos/401/300',
    description: 'Description for education 2.',
  },
  {
    id: 3,
    title: 'Education 3',
    imageUrl: 'https://picsum.photos/402/300',
    description: 'Description for education 3.',
  },
  {
    id: 4,
    title: 'Education 4',
    imageUrl: 'https://picsum.photos/403/300',
    description: 'Description for education 4.',
  },
  {
    id: 5,
    title: 'Education 5',
    imageUrl: 'https://picsum.photos/404/300',
    description: 'Description for education 5.',
  },
  {
    id: 6,
    title: 'Education 6',
    imageUrl: 'https://picsum.photos/405/300',
    description: 'Description for education 6.',
  },
  {
    id: 7,
    title: 'Education 7',
    imageUrl: 'https://picsum.photos/406/300',
    description: 'Description for education 7.',
  },
  {
    id: 8,
    title: 'Education 8',
    imageUrl: 'https://picsum.photos/407/300',
    description: 'Description for education 8.',
  },
  {
    id: 9,
    title: 'Education 9',
    imageUrl: 'https://picsum.photos/408/300',
    description: 'Description for education 9.',
  },
  {
    id: 10,
    title: 'Education 10',
    imageUrl: 'https://picsum.photos/409/300',
    description: 'Description for education 10.',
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
                'carousel-item snap-start shrink-0 w-64 h-80 rounded-md overflow-hidden shadow-md cursor-pointer transition-all duration-300',
                selectedEducationItemId === item.id
                  ? 'opacity-100 scale-105'
                  : 'opacity-50 hover:opacity-75 scale-95'
              )}
              style={{
                width: '80%',
                minWidth: '200px',
                height: '30%',
                minHeight: '200px',
                transform: selectedEducationItemId === item.id ? 'scale(1.05)' : 'scale(0.95)',
                opacity: selectedEducationItemId === item.id ? 1 : 0.8,
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold mb-2">{item.title}</h2>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationPage;
