import heroConsultancyImg from './images/hero_pune_consultancy_1795932676931.jpg';
import technicalAuditImg from './images/service_technical_audit_1795932676913.jpg';
import localPuneImg from './images/service_local_pune_1795932677815.jpg';
import youtubeContentImg from './images/service_youtube_content_1795932677788.jpg';
import sachinStudioImg from './images/about_sachin_studio_1795932678961.jpg';

export const MEDIA = {
  heroConsultancy: {
    src: heroConsultancyImg,
    alt: 'Sachin Londhe Consultant SEO strategy meeting room in Pune with natural daylight',
    label: 'Strategy & Organic Growth Studio',
  },
  technicalAudit: {
    src: technicalAuditImg,
    alt: 'Technical SEO audit workspace with architectural notes and analytics dashboard',
    label: 'Technical SEO & Analytics',
  },
  localPune: {
    src: localPuneImg,
    alt: 'Commercial business hub in Pune bathed in golden hour sunlight',
    label: 'Pune & PCMC Market Presence',
  },
  youtubeContent: {
    src: youtubeContentImg,
    alt: 'Video production and YouTube SEO studio setup with camera and microphone',
    label: 'YouTube & Content Production',
  },
  sachinStudio: {
    src: sachinStudioImg,
    alt: 'Lead SEO consultant reviewing organic search growth charts at a sunlit studio desk',
    label: 'Sachin Londhe Consultant',
  },
} as const;
