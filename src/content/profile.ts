import type { Profile } from '@/types/profile';
import { experience } from '@/content/experience';
import { totalExperienceYears } from '@/lib/experienceDuration';

export const profile: Profile = {
  name: 'Krishna Chandra',
  title: 'Performance Engineering Leader | Android App Developer & Owner',
  tagline: 'I help enterprise teams ship faster and scale confidently through performance engineering, automation, and observability. I also build and own HeatoMeter, an Android app for battery temperature and phone-health insights.',
  location: 'Noida, Delhi-NCR, India',
  experienceYears: `${totalExperienceYears(experience)}+`,
  email: 'info@krishnachandra.com',
  phone: '9812315537',
  website: 'https://www.krishnachandra.com/',
  linkedin: 'https://www.linkedin.com/in/krishnachandraofficial/',
};
