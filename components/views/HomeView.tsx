'use client';

import React from 'react';
import { HomeHero } from '@/src/components/home/HomeHero';
import { HomeIntroGlance } from '@/src/components/home/HomeIntroGlance';
import { HomePillars } from '@/src/components/home/HomePillars';
import { HomeProcess } from '@/src/components/home/HomeProcess';
import { HomeWhatWeBuild } from '@/src/components/home/HomeWhatWeBuild';
import { HomeSelectedProjects } from '@/src/components/home/HomeSelectedProjects';
import ClosingCtaBand from '@/components/ClosingCtaBand';

export default function HomeView() {
  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      <HomeHero />
      <HomeIntroGlance />
      <HomePillars />
      <HomeProcess />
      <HomeWhatWeBuild />
      <HomeSelectedProjects />
      <ClosingCtaBand />
    </div>
  );
}
