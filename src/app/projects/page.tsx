"use client";

import {useEffect, useRef, useState} from 'react';
import {cn} from '@/lib/utils';
import anime from 'animejs';
import PortfolioItemModal from "@/components/PortfolioItemModal";

interface Project {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
}

const projects: Project[] = [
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

const ProjectsPage = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    projects[0]?.id || null
  );
  const carouselRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setModalOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!carouselRef.current) return;
      const container = carouselRef.current;
      const scrollLeft = container.scrollLeft;

      let closestProjectId = selectedProjectId || projects[0]?.id || null;
      let minDistance = Number.MAX_SAFE_INTEGER;

      projects.forEach(project => {
        const element = document.getElementById(`project-${project.id}`);
        if (!element) return;

        const elementLeft = element.offsetLeft - scrollLeft;
        const elementCenter = elementLeft + element.offsetWidth / 2;
        const distanceToCenter = Math.abs(elementCenter - container.offsetWidth / 2);

        if (distanceToCenter < minDistance) {
          minDistance = distanceToCenter;
          closestProjectId = project.id;
        }
      });

      setSelectedProjectId(closestProjectId);
    };

    const carousel = carouselRef.current;
    carousel?.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => carousel?.removeEventListener('scroll', handleScroll);
  }, [selectedProjectId]);

  useEffect(() => {
    if (!carouselRef.current || !selectedProjectId) return;

    const container = carouselRef.current;
    const selectedElement = document.getElementById(`project-${selectedProjectId}`);

    if (!selectedElement) return;

    const elementLeft = selectedElement.offsetLeft - container.offsetLeft;
    const elementCenter = elementLeft + selectedElement.offsetWidth / 2;
    let scrollTo = elementCenter - container.offsetWidth / 2;

    anime({
      targets: container,
      scrollLeft: scrollTo,
      duration: 500,
      easing: 'easeOutQuad',
    });
  }, [selectedProjectId]);

  useEffect(() => {
    const carousel = carouselRef.current;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!carousel) return;
      carousel.scrollLeft += e.deltaY;
    };

    carousel?.addEventListener('wheel', handleWheel, {passive: false});

    return () => carousel?.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <>
      <div className="container mx-auto py-12">
        <h1 className="text-3xl lobster font-bold mb-6 text-center" style={{fontSize: '3.18xl'}}>Projects</h1>
        <div className="relative flex justify-center">
          <div
            ref={carouselRef}
            className="carousel flex overflow-x-auto snap-x snap-mandatory space-x-6 py-4 scroll-smooth justify-start w-[95%] h-[95svh] items-center"
          >
            {projects.map(project => (
              <div
                key={project.id}
                id={`project-${project.id}`}
                className={cn(
                  'carousel-item snap-start shrink-0 w-[20%] min-w-[200px] h-64 rounded-md overflow-hidden shadow-md cursor-pointer transition-all duration-300',
                  selectedProjectId === project.id
                    ? 'opacity-100 scale-105'
                    : 'opacity-50 hover:opacity-75 scale-95'
                )}
                style={{
                  transform: selectedProjectId === project.id ? 'scale(1.1)' : 'scale(0.95)',
                  opacity: selectedProjectId === project.id ? 1 : 0.8,
                }}
                onClick={() => openModal(project)}
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-2">{project.title}</h2>
                  <p className="text-sm text-gray-400">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {selectedProject && (
        <PortfolioItemModal
          item={selectedProject}
          onClose={closeModal}
        />
      )}
    </>
  );
};

export default ProjectsPage;

