"use client";

import { Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import CarGameExperience from '@/components/game/CarGameExperience';
import { profileData } from '@/data/portfolio';

function HomeContent() {
  const searchParams = useSearchParams();
  const isClassic = searchParams.get('mode') === 'classic';

  if (!isClassic) {
    return <CarGameExperience />;
  }

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="flex items-center justify-center mb-8">
        <Image
          src={profileData.avatarUrl}
          alt="Profile"
          width={150}
          height={150}
          className="rounded-full mr-8 shadow-lg"
        />
        <div>
          <h1 className="text-4xl lobster font-bold mb-4 text-center">
            {profileData.name}
          </h1>
          <p className="text-lg text-center text-gray-400">
            {profileData.tagline}
          </p>
        </div>
      </div>
      <section className="bg-secondary rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-gray-400">{profileData.summary}</p>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="h-[100dvh] w-screen bg-[#0f0c0b]" />}>
      <HomeContent />
    </Suspense>
  );
}
