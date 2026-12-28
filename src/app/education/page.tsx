"use client";

import {useEffect, useRef, useState} from 'react';
import {cn} from '@/lib/utils';
import anime from 'animejs';

import { educationItems } from '@/data/portfolio';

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
      <h1 className="text-3xl lobster font-bold mb-6 text-center" style={{fontSize: '3.4xl'}}>Education</h1>
      <div className="relative flex justify-center">
        <div
          ref={carouselRef}
          className="carousel flex flex-col overflow-y-auto snap-y snap-mandatory space-y-6 py-4 scroll-smooth justify-center h-[95svh] w-[95%] items-center"
        >
          {educationItems.map(item => (
            <div
              key={item.id}
              id={`education-${item.id}`}
              className={cn(
                'carousel-item snap-start shrink-0 w-full h-48 rounded-md overflow-hidden shadow-md cursor-pointer transition-all duration-300 bg-secondary',
                selectedEducationItemId === item.id
                  ? 'opacity-100 scale-105'
                  : 'opacity-50 hover:opacity-75 scale-95'
              )}
              style={{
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


