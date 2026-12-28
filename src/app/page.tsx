"use client";

import { Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import CarGameExperience from '@/components/game/CarGameExperience';
import { achievements, profileData, skillGroups } from '@/data/portfolio';
import { Award, ExternalLink, Mail, MapPin } from 'lucide-react';

function HomeContent() {
  const searchParams = useSearchParams();
  const isClassic = searchParams.get('mode') === 'classic';

  if (!isClassic) {
    return <CarGameExperience />;
  }

  return (
    <div className="container mx-auto py-12 px-4 max-w-4xl space-y-8">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
        <Image
          src={profileData.avatarUrl}
          alt="Profile"
          width={150}
          height={150}
          className="rounded-full shadow-lg"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-4xl lobster font-bold mb-2">{profileData.name}</h1>
          <p className="text-lg text-rose-400">{profileData.tagline}</p>
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-sm text-gray-400 mt-3">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {profileData.location}
            </span>
            <a href={`mailto:${profileData.email}`} className="inline-flex items-center gap-1 hover:text-white">
              <Mail className="w-4 h-4" />
              {profileData.email}
            </a>
            <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
              <ExternalLink className="w-4 h-4" />
              GitHub
            </a>
            <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
              <ExternalLink className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <section className="bg-secondary rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-gray-300 leading-relaxed">{profileData.summary}</p>
      </section>

      <section className="bg-secondary rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillGroups.map((group) => (
            <div key={group.category} className="bg-background/50 rounded-lg p-4 border border-white/10">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-400 mb-2">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span key={skill} className="text-xs px-2.5 py-1 rounded bg-white/5 text-gray-200 border border-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-rose-400" />
          Achievements & Certificates
        </h2>
        <div className="space-y-3">
          {achievements.map((ach) => (
            <div key={ach.title} className="bg-background/50 rounded-lg p-4 border border-white/10 text-sm">
              <span className="font-semibold text-white">{ach.title}: </span>
              <span className="text-gray-300">{ach.detail}</span>
            </div>
          ))}
        </div>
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
