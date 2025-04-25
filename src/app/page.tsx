"use client";

import {useEffect, useRef, useState} from 'react';
import anime from 'animejs';
import PortfolioItemModal from '@/components/PortfolioItemModal';
import {Button} from '@/components/ui/button';

interface PortfolioItem {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: 'Project 1',
    imageUrl: 'https://picsum.photos/400/300',
    description: 'Description for project 1.',
  },
  {
    id: 2,
    title: 'Project 2',
    imageUrl: 'https://picsum.photos/401/300',
    description: 'Description for project 2.',
  },
  {
    id: 3,
    title: 'Project 3',
    imageUrl: 'https://picsum.photos/402/300',
    description: 'Description for project 3.',
  },
  {
    id: 4,
    title: 'Project 4',
    imageUrl: 'https://picsum.photos/403/300',
    description: 'Description for project 4.',
  },
  {
    id: 5,
    title: 'Project 5',
    imageUrl: 'https://picsum.photos/404/300',
    description: 'Description for project 5.',
  },
  {
    id: 6,
    title: 'Project 6',
    imageUrl: 'https://picsum.photos/405/300',
    description: 'Description for project 6.',
  },
  {
    id: 7,
    title: 'Project 7',
    imageUrl: 'https://picsum.photos/406/300',
    description: 'Description for project 7.',
  },
  {
    id: 8,
    title: 'Project 8',
    imageUrl: 'https://picsum.photos/407/300',
    description: 'Description for project 8.',
  },
  {
    id: 9,
    title: 'Project 9',
    imageUrl: 'https://picsum.photos/408/300',
    description: 'Description for project 9.',
  },
  {
    id: 10,
    title: 'Project 10',
    imageUrl: 'https://picsum.photos/409/300',
    description: 'Description for project 10.',
  },
];

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: entry.target,
              opacity: 1,
              translateY: 0,
              duration: 500,
              easing: 'easeOutQuad',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '50px 0px',
        threshold: 0.1,
      }
    );

    const gridItems = gridRef.current?.querySelectorAll('.portfolio-item');
    gridItems?.forEach((item) => {
      item.style.opacity = 0;
      item.style.transform = 'translateY(20px)';
      observer.observe(item);
    });

    return () => {
      gridItems?.forEach((item) => observer.unobserve(item));
    };
  }, []);

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">PortfolioFlix</h1>
      <div
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {portfolioItems.map((item) => (
          <div
            key={item.id}
            className="portfolio-item rounded-md overflow-hidden shadow-md cursor-pointer"
            onClick={() => openModal(item)}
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

      {selectedItem && (
        <PortfolioItemModal item={selectedItem} onClose={closeModal} />
      )}
    </div>
  );
}
