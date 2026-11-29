import { MEDIA } from '../assets/media';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlights?: string[];
}

export interface ServicePillar {
  title: string;
  description: string;
  detail?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface SeoServicePageData {
  slug: string;
  shortTitle: string;
  title: string;
  category: 'Organic & Local SEO' | 'Audits & Recovery' | 'Web & Content';
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  locationLabel: string;
  heroHeadline: string;
  heroSubheadline: string;
  homeSummary: string;
  ctaLabel: string;
  image: {
    src: string;
    alt: string;
    label: string;
  };
  introTitle: string;
  introParagraphs: string[];
  processTitle: string;
  processSteps: ProcessStep[];
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillars: ServicePillar[];
  benefitsTitle: string;
  benefits: { title: string; description: string }[];
  highlightStat?: { value: string; label: string; context: string };
  faqs: ServiceFaq[];
}

export const CONTACT_INFO = {
  brandName: 'Sachin Londhe',
  fullBrandName: 'Sachin Londhe Consultant',
  tagline: 'No. 1 SEO Consultancy in Pune',
  email: 'sachinlondhe2747@gmail.com',
  phone: '+91 8856002747',
  phoneHref: 'tel:+918856002747',
  address:
    'Laxmi Nivas, behind Rabindranath Tagore School Of Excellence, Ram Nagar, Balewadi, Pune, Maharashtra 411045',
  cityRegion: 'Balewadi, Pune · Maharashtra 411045',
  hours: 'Mon – Sat · 9:30 AM – 7:00 PM IST',
};

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Transparency',
    description:
      'We believe in complete transparency, offering clear reporting, honest communication, and ethical SEO practices that build trust with every client.',
  },
  {
    number: '02',
    title: 'Results-Driven Approach',
    description:
      'Our focus is measurable business growth through smart SEO strategies that deliver higher rankings, quality leads, and long-term digital success.',
  },
  {
    number: '03',
    title: 'Client-Centric Service',
    description:
      'We prioritize client satisfaction, tailoring strategies to unique business goals while providing ongoing support, personalized attention, and sustainable growth solutions.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Vikram Kulkarni',
    role: 'IT Services Provider',
    location: 'Pune',
    service: 'Penalty Recovery',
    quote:
      'We had lost most of our traffic due to a penalty. Their penalty recovery services brought our rankings and traffic back quickly.',
  },
  {
    name: 'Sneha Joshi',
    role: 'Content Creator',
    location: 'Pune',
    service: 'YouTube SEO',
    quote:
      'Their YouTube SEO services boosted our channel views and subscribers significantly. We are now getting more brand visibility and engagement.',
  },
  {
    name: 'Ankit Sharma',
    role: 'Local Business Owner',
    location: 'Pune',
    service: 'Local SEO',
    quote:
      'What I love is their transparent reporting and ethical approach. An SEO Consultancy in Pune you can truly trust.',
  },
  {
    name: 'Rohan Patil',
    role: 'Business Owner',
    location: 'Pune',
    service: 'Full-Service SEO',
    quote:
      'Sachin Londhe Consultant transformed our online presence. From SEO to social media, their strategies delivered measurable results and real growth.',
  },
  {
    name: 'Priya Deshmukh',
    role: 'E-commerce Store Owner',
    location: 'Pune',
    service: 'Web & E-commerce SEO',
    quote:
      'Our website was redesigned and optimized by their team. Within three months, our Google rankings improved and leads started increasing consistently.',
  },
];

export const GENERAL_FAQS: ServiceFaq[] = [
  {
    question: 'What makes your SEO services in Pune different from others?',
    answer:
      'We focus on result-driven, ethical SEO strategies that improve rankings, boost traffic, and generate quality leads—not just vanity metrics. Every engagement includes transparent monthly reporting and direct strategist oversight.',
  },
  {
    question: 'How long does it take to see SEO results?',
    answer:
      'Early technical and local visibility improvements typically appear within 4 to 8 weeks, while competitive organic keyword rankings and sustained lead velocity build noticeably over 3 to 6 months depending on competition and site history.',
  },
  {
    question: 'Do you offer Local SEO for Pune businesses?',
    answer:
      'Yes. Our Local SEO services specialize in Google Business Profile optimization, Google Maps visibility, local citations, regional landing pages, and review management tailored specifically for Pune and PCMC markets.',
  },
  {
    question: 'Can you help if my website was penalized by Google?',
    answer:
      'Yes. We perform manual action checks inside Google Search Console, toxic backlink clean-up and disavow submissions, E-E-A-T content revamps, technical fixes, and full reconsideration request filings.',
  },
  {
    question: 'Do you provide Ecommerce SEO services?',
    answer:
      'Yes. With over 5 years of specialized e-commerce SEO experience across WooCommerce, Shopify, and custom storefronts, we optimize category architecture, product schema, keyword targeting, and authority links to drive organic sales.',
  },
  {
    question: 'What type of businesses do you work with?',
    answer:
      'We partner with startups, local service businesses across Pune and PCMC, IT and B2B companies, content creators, educational portals, and established e-commerce brands.',
  },
];

export const SEO_SERVICES: SeoServicePageData[] = [
  {
    slug: '/seo-services-pune',
    shortTitle: 'SEO Services',
    title: 'SEO Services in Pune',
    category: 'Organic & Local SEO',
    metaTitle: 'SEO Services in Pune | Sachin Londhe Consultant',
    metaDescription:
      'Boost rankings, drive organic traffic, and generate quality leads with tailored SEO services in Pune designed for measurable ROI.',
    targetKeyword: 'SEO Services in Pune',
    locationLabel: 'Pune, Maharashtra · Organic Search Growth',
    heroHeadline: 'SEO Services in Pune Built for Qualified Leads & Long-Term ROI',
    heroSubheadline:
      'Boost rankings, drive organic traffic, and generate quality leads with tailored SEO strategies aligned to your business goals.',
    homeSummary:
      'Boost rankings, drive organic traffic, and generate quality leads with tailored SEO strategies designed to deliver measurable ROI.',
    ctaLabel: 'Request SEO Strategy',
    image: MEDIA.heroConsultancy,
    introTitle: 'Measurable Search Growth Without Vanity Metrics',
    introParagraphs: [
      'At Sachin Londhe Consultant, our SEO services in Pune are engineered around business revenue—not surface-level impressions. Whether you are a growing startup, a local service provider, or an established enterprise, we combine technical precision with high-intent keyword targeting.',
      'From initial site benchmarking and competitor gap analysis to structured on-page optimization and authoritative link building, every action is documented in clear monthly reports.',
    ],
    processTitle: 'Our Process for SEO Services',
    processSteps: [
      {
        number: '01',
        title: 'Initial Planning & Web-Analysis',
        description:
          'Bird’s-eye exploration of web-design architecture, usability, SEO benchmarking, content depth, and existing link-structure.',
      },
      {
        number: '02',
        title: 'Researching Keywords & Phrases',
        description:
          'Using licensed and enterprise keyword-analysis tools to zero in on high-intent search queries and finalize commercial and informational targets.',
      },
      {
        number: '03',
        title: 'Gathering Competitor Information',
        description:
          'Shortlisting direct and emerging SERP competitors, examining their backlink velocity, content structure, strengths, and ranking opportunities.',
      },
      {
        number: '04',
        title: 'Developing Structure & On-Page Optimisations',
        description:
          'Optimizing web pages for organic traffic through content refinement, semantic keyword placement, title/meta architecture, and clean page formatting.',
      },
    ],
    pillarsTitle: 'How SEO Drives Revenue Growth for Your Business',
    pillarsSubtitle: 'Six direct commercial outcomes delivered by sustained search visibility.',
    pillars: [
      {
        title: 'Generate Leads',
        description: 'Attract qualified prospects actively searching for your products and services with targeted SEO strategies.',
      },
      {
        title: 'Increase Sales',
        description: 'Drive higher conversion rates through intent-matched landing pages and friction-free user experience.',
      },
      {
        title: 'Higher Organic Rankings',
        description: 'Secure prominent Page 1 placements across high-value keywords so customers discover your brand first.',
      },
      {
        title: 'Grow ROI',
        description: 'Compound your marketing investment over time with organic visibility that reduces dependence on paid ad spend.',
      },
      {
        title: 'Boost Brand Visibility',
        description: 'Establish category authority across Pune and national search results through consistent search presence.',
      },
      {
        title: 'Enhance Customer Interaction',
        description: 'Deliver clear, helpful content and structured site navigation that keeps visitors engaged.',
      },
    ],
    benefitsTitle: 'Why Choose Our SEO Services in Pune?',
    benefits: [
      {
        title: 'Increased Visibility',
        description: 'We strengthen your online footprint and attract high-intent organic traffic.',
      },
      {
        title: 'Customized Strategies',
        description: 'Tailored SEO roadmaps aligned to your exact industry, margins, and business goals.',
      },
      {
        title: 'Proven Results',
        description: 'Trusted by Pune businesses for steady, sustainable year-over-year ranking growth.',
      },
      {
        title: 'Local Expertise',
        description: 'Deep understanding of Pune and PCMC market dynamics to help you outperform regional competitors.',
      },
      {
        title: 'Cost-Effective Solutions',
        description: 'Structured SEO engagements tailored to your budget with clear return on investment.',
      },
      {
        title: 'Dedicated Support',
        description: 'Consistent communication, transparent reporting, and personalized strategist attention.',
      },
    ],
    highlightStat: {
      value: '100%',
      label: 'White-Hat Ethical Practices',
      context: 'Aligned with Google Search Essentials for durable rankings',
    },
    faqs: [
      {
        question: 'How soon do rankings improve with your Pune SEO campaigns?',
        answer:
          'Technical fixes and on-page improvements begin indexing within weeks, with steady keyword and lead growth compounding across months 3 to 6.',
      },
      {
        question: 'Do you provide monthly keyword and traffic reports?',
        answer:
          'Yes. Every client receives transparent reporting covering keyword position changes, organic traffic quality, and conversion actions.',
      },
    ],
  },
  {
    slug: '/local-seo-services-pune',
    shortTitle: 'Local SEO',
    title: 'Local SEO Services in Pune',
    category: 'Organic & Local SEO',
    metaTitle: 'Local SEO Services in Pune | Google Maps & GBP Optimization',
    metaDescription:
      'Dominate local searches, boost Google Maps visibility, and attract nearby Pune customers with optimized Google Business Profiles and citations.',
    targetKeyword: 'Local SEO Services in Pune',
    locationLabel: 'Pune & PCMC · Google Maps & Local Pack',
    heroHeadline: 'Dominate Local Searches & Google Maps Across Pune',
    heroSubheadline:
      'Attract nearby customers at the exact moment they search for your services with Google Business Profile optimization, citations, and regional landing pages.',
    homeSummary:
      'Dominate local searches, boost Google Maps visibility, and attract nearby customers with Google Business Profile optimization and reviews.',
    ctaLabel: 'Boost Local Visibility',
    image: MEDIA.localPune,
    introTitle: 'What Is Local SEO and Why Does It Matter in Pune?',
    introParagraphs: [
      'Local search engine optimization (Local SEO) increases your business visibility in location-based searches and Google Maps through your Google Business Profile and localized website architecture.',
      'While traditional SEO targets broad search intent, Local SEO puts your Pune or PCMC storefront, clinic, or consultancy directly in front of high-intent buyers nearby when they are ready to call or visit.',
    ],
    processTitle: 'Our Local SEO Execution Framework',
    processSteps: [
      {
        number: '01',
        title: 'Initial Research, Analysis, Audit & Preparation',
        description:
          'Understanding brand characteristics, exploring distinctive business objectives, and performing comprehensive local visibility and NAP consistency audits.',
      },
      {
        number: '02',
        title: 'Regional Content, Citations & On-Page Architecture',
        description:
          'Creating regional citations, building dedicated Pune neighborhood landing pages, restructuring URLs, title tags, headers, and internal links, plus directory and community submissions.',
      },
      {
        number: '03',
        title: 'Utilising Latest Local SEO Tech & Tools',
        description:
          'Optimizing and posting regularly to Google Business Profiles (GMB / Google Places), leveraging Google Maps ranking signals, and tracking hyperlocal grids via Whitespark and Moz Local.',
      },
    ],
    pillarsTitle: 'Core Local SEO Deliverables',
    pillarsSubtitle: 'Focused hyperlocal signals that convert neighborhood searches into calls and walk-ins.',
    pillars: [
      {
        title: 'Google Business Profile Optimization',
        description: 'Complete category alignment, service catalogs, weekly posts, Q&A management, and geo-tagged visual assets.',
      },
      {
        title: 'Google Maps Pack Ranking',
        description: 'Proximity, relevance, and prominence optimization to secure top 3 map placements across Balewadi, Baner, Hinjewadi, Kothrud, and PCMC.',
      },
      {
        title: 'Local Citation Building & Cleanup',
        description: 'Consistent Name, Address, and Phone (NAP) listings across trusted Indian and industry-specific directories.',
      },
      {
        title: 'Pune Neighborhood Landing Pages',
        description: 'Intent-driven local service pages tailored to specific micro-markets without duplicate boilerplate content.',
      },
      {
        title: 'Review Velocity & Reputation Strategy',
        description: 'Structured review acquisition workflows and professional response frameworks that reinforce customer trust.',
      },
      {
        title: 'Local Schema & Inbound Signals',
        description: 'LocalBusiness JSON-LD markup, embedded map signals, and regional PR or community mentions.',
      },
    ],
    benefitsTitle: 'Built for Local Pune & PCMC Businesses',
    benefits: [
      {
        title: 'High-Intent Calls & Directions',
        description: 'Capture customers searching "near me" with immediate click-to-call and Google Maps direction actions.',
      },
      {
        title: 'Clean Multi-Location Architecture',
        description: 'Consistent management whether you operate one office in Balewadi or multiple branches across Pune.',
      },
      {
        title: 'Verified Tracking via Whitespark & Moz Local',
        description: 'Accurate citation health checks and neighborhood rank tracking.',
      },
    ],
    highlightStat: {
      value: 'Top 3',
      label: 'Map Pack Target Focus',
      context: 'Capturing high-intent local clicks and direction requests in Pune',
    },
    faqs: [
      {
        question: 'Can you optimize an existing Google Business Profile that isn’t ranking?',
        answer:
          'Yes. We audit categories, citations, duplicate listings, review velocity, and website local signals to fix ranking suppression and restore visibility.',
      },
      {
        question: 'Which areas of Pune do you cover?',
        answer:
          'We serve businesses across all of Pune and PCMC including Balewadi, Baner, Wakad, Hinjewadi, Aundh, Kothrud, Shivajinagar, Viman Nagar, and Pimpri-Chinchwad.',
      },
    ],
  },
  {
    slug: '/seo-audit-services-pune',
    shortTitle: 'SEO Audit',
    title: 'SEO Audit Services in Pune',
    category: 'Audits & Recovery',
    metaTitle: 'SEO Audit Services in Pune | Real Actionable Technical Audits',
    metaDescription:
      'Stop relying on automated SEMrush or Ahrefs PDFs. Get a real, human-led technical and content SEO audit in Pune with prioritized fixes.',
    targetKeyword: 'SEO Audit Services in Pune',
    locationLabel: 'Pune · Deep Technical & Content Diagnostics',
    heroHeadline: 'Real, Actionable SEO Audits — Never Automated Software PDFs',
    heroSubheadline:
      'Uncover exactly why your website isn’t ranking on SERPs with a human-engineered technical, content, and authority audit offering prioritized implementation steps.',
    homeSummary:
      'Identify technical issues, fix content gaps, and resolve ranking challenges with a detailed manual SEO audit offering actionable steps.',
    ctaLabel: 'Book Comprehensive Audit',
    image: MEDIA.technicalAudit,
    introTitle: 'Go Beyond Generic Automated Tool Exports',
    introParagraphs: [
      'It’s time to stop getting surface-level SEO audits exported straight from SEMrush and Ahrefs. You deserve a real, actionable audit built by experienced search strategists who inspect your crawl behavior, architecture, content quality, and competitive landscape firsthand.',
      'At Sachin Londhe Consultant, our approach to SEO audits in Pune transcends checklists. We align technical diagnostics with your broader digital marketing objectives so your development and content teams know exactly what to fix first.',
    ],
    processTitle: 'Our SEO Audit Services Approach',
    processSteps: [
      {
        number: '01',
        title: 'Comprehensive Analysis & Auditing',
        description:
          'In-depth review of every facet of your digital presence to identify structural strengths, indexing weaknesses, and untapped ranking opportunities.',
      },
      {
        number: '02',
        title: 'Integrated SEO & Digital Marketing Evaluation',
        description:
          'Merging SEO audit insights with paid search, conversion funnels, and broader digital marketing channels to maximize total online impact.',
      },
      {
        number: '03',
        title: 'Technical SEO Audit Excellence',
        description:
          'Meticulous inspection of crawl budget, XML sitemaps, robots directives, Core Web Vitals, canonicalization, JavaScript rendering, and backend optimizations.',
      },
      {
        number: '04',
        title: 'Ongoing Optimization, Global & Collaborative Reviews',
        description:
          'Continuous adaptation to algorithm updates, multilingual/international hreflang readiness, and collaborative walkthroughs directly with your in-house team.',
      },
    ],
    pillarsTitle: 'Our 6-Point SEO Audit Strategy',
    pillarsSubtitle: 'Thorough diagnostic coverage across technical foundations and market readiness.',
    pillars: [
      {
        title: 'Comprehensive Analysis',
        description: 'In-depth reviews of architecture, internal link equity, and content depth to uncover growth bottlenecks.',
      },
      {
        title: 'Integrated Audits',
        description: 'Aligning search recommendations cohesively with overall marketing and conversion goals.',
      },
      {
        title: 'Technical Excellence',
        description: 'Ensuring your site’s code, speed, mobile usability, and indexing foundation are completely search-friendly.',
      },
      {
        title: 'Adaptive Strategies',
        description: 'Refining diagnostics against the latest Google core updates and shifting search behaviors.',
      },
      {
        title: 'Global Auditing',
        description: 'Tailoring hreflang, regional URLs, and international targeting for brands expanding beyond India.',
      },
      {
        title: 'Collaborative Reviews',
        description: 'Working directly alongside your developers and marketers to prioritize high-impact fixes.',
      },
    ],
    benefitsTitle: 'SEO Audit Metrics & Reporting Deliverables',
    benefits: [
      {
        title: '1. Traffic Analysis & User Behavior Insights',
        description: 'In-depth traffic diagnostics showing how visitors land on and navigate your digital assets.',
      },
      {
        title: '2. Keyword Performance & Visibility Tracking',
        description: 'Pinpointing cannibalization, near-page-one quick wins, and uncaptured commercial search demand.',
      },
      {
        title: '3. Conversion Tracking & ROI Attribution',
        description: 'Evaluating analytics setup and measuring real lead and revenue output from organic channels.',
      },
      {
        title: '4. Customized Reporting & Strategic Roadmap',
        description: 'Clear, prioritized action sheets grouped by impact and implementation effort.',
      },
      {
        title: '5. Brand Presence & Reputation Evaluation',
        description: 'Assessing SERP brand sentiment, backlink quality, and off-page authority signals.',
      },
    ],
    highlightStat: {
      value: '0',
      label: 'Automated Cookie-Cutter PDFs',
      context: '100% manual strategist review and developer-ready action plans',
    },
    faqs: [
      {
        question: 'How is your SEO audit different from free online checkers?',
        answer:
          'Automated tools flag generic warnings without context. We manually inspect Search Console data, crawl logs, Core Web Vitals, content quality, and competitor gaps to give you a prioritized, business-specific roadmap.',
      },
      {
        question: 'Do you help implement the fixes after the audit?',
        answer:
          'Yes. We walk your team through every item or handle technical, WordPress, and content implementation directly.',
      },
    ],
  },
  {
    slug: '/youtube-seo-services-pune',
    shortTitle: 'YouTube SEO',
    title: 'YouTube SEO Services in Pune',
    category: 'Organic & Local SEO',
    metaTitle: 'Best YouTube SEO Services in Pune | Video Ranking & Channel Growth',
    metaDescription:
      'Optimize video titles, descriptions, high-CTR thumbnails, chapters, and multilingual captions to increase watch time and grow subscribers.',
    targetKeyword: 'YouTube SEO Services in Pune',
    locationLabel: 'Pune · Video Search & Channel Growth',
    heroHeadline: 'Best YouTube SEO Services in Pune for Views, Watch Time & Subscribers',
    heroSubheadline:
      'We don’t just help you upload videos—we engineer titles, metadata, high-CTR thumbnails, and retention signals so your channel dominates YouTube and Google video search.',
    homeSummary:
      'Optimize video titles, descriptions, thumbnails, and metadata to increase watch time, grow subscribers, and boost YouTube search visibility.',
    ctaLabel: 'Grow Your Channel',
    image: MEDIA.youtubeContent,
    introTitle: 'Turn Video Uploads Into Evergreen Discovery Engines',
    introParagraphs: [
      'YouTube is the world’s second-largest search engine, yet most businesses and creators publish strong videos that never get discovered because their metadata, hooks, and click-through packaging aren’t optimized for search intent.',
      'As a dedicated YouTube SEO agency in Pune, Sachin Londhe Consultant optimizes both individual videos and overall channel architecture—helping creators, educators, and B2B brands grow views, watch time, and qualified subscribers.',
    ],
    processTitle: 'Our YouTube SEO Growth Workflow',
    processSteps: [
      {
        number: '01',
        title: 'Video Keyword & Topic Demand Research',
        description:
          'Identifying high-search, low-competition YouTube queries and Google Video carousel opportunities relevant to your audience.',
      },
      {
        number: '02',
        title: 'Click Packaging & Metadata Optimization',
        description:
          'Crafting search-aligned titles, structured descriptions, semantic tags, and high-CTR custom thumbnails.',
      },
      {
        number: '03',
        title: 'Retention Structure, Chapters & Accessibility',
        description:
          'Adding keyword-indexed timestamps, playlist loops, end-screens, and accurate SRT closed captions to maximize session watch time.',
      },
    ],
    pillarsTitle: 'Our YouTube SEO Services',
    pillarsSubtitle: 'Every ranking signal required to win both YouTube Search and Suggested feeds.',
    pillars: [
      {
        title: 'SEO-Optimized Titles, Descriptions & Tags',
        description:
          'Keyword-rich, compelling titles, structured descriptions, and targeted tags that maximize search visibility and relevance on YouTube and Google.',
      },
      {
        title: 'High-CTR Thumbnails',
        description:
          'Eye-catching, click-worthy thumbnail concepts engineered to stand out in crowded feeds, raise click-through rate (CTR), and drive initial clicks.',
      },
      {
        title: 'Timestamps & Metadata Structuring',
        description:
          'Keyword-aligned chapter markers and metadata structure for key-moment indexing, smoother viewer navigation, and stronger retention.',
      },
      {
        title: 'Closed Captions & Multilingual Subtitles',
        description:
          'Clean SRT transcripts, closed captions, and multilingual subtitle tracks that expand accessibility and global audience reach.',
      },
    ],
    benefitsTitle: 'Why Creators & Brands Trust Our Video Optimization',
    benefits: [
      {
        title: 'Higher Organic Discovery',
        description: 'Rank consistently for evergreen tutorials, product reviews, and industry queries.',
      },
      {
        title: 'Improved CTR & Watch Time',
        description: 'Better packaging and structured chapters lift average view duration and suggested video reach.',
      },
      {
        title: 'Channel-Wide Authority',
        description: 'Playlist structuring, channel keywords, and trailer optimization turn casual viewers into subscribers.',
      },
    ],
    highlightStat: {
      value: 'CTR+',
      label: 'Search & Suggested Reach',
      context: 'Paired optimization across YouTube Search and Google Video SERPs',
    },
    faqs: [
      {
        question: 'Can you optimize existing videos already published on my channel?',
        answer:
          'Yes. Refreshing titles, descriptions, thumbnails, chapters, and captions on existing library videos often unlocks immediate impressions and watch-time gains.',
      },
      {
        question: 'Do you work with both creators and business channels?',
        answer:
          'Yes. We work with independent content creators as well as SaaS, real estate, education, and local service brands using YouTube for lead generation.',
      },
    ],
  },
  {
    slug: '/ecommerce-seo-services-pune',
    shortTitle: 'Ecommerce SEO',
    title: 'Ecommerce SEO Services in Pune',
    category: 'Organic & Local SEO',
    metaTitle: 'Ecommerce SEO Services in Pune | Scale Online Store Revenue',
    metaDescription:
      'Scale your online store with top-rated Ecommerce SEO services in Pune. 5+ years of expertise driving organic product rankings, traffic, and conversions.',
    targetKeyword: 'Ecommerce SEO Services in Pune',
    locationLabel: 'Pune · WooCommerce, Shopify & Custom Stores',
    heroHeadline: 'Scale Your Online Store with Conversion-Focused Ecommerce SEO in Pune',
    heroSubheadline:
      'With 37.5% of e-commerce site traffic originating from search engines, sustainable organic rankings are your highest-margin growth channel.',
    homeSummary:
      'Scale e-commerce conversions and organic revenue across category and product pages with customized strategies backed by 5+ years of expertise.',
    ctaLabel: 'Scale Store Traffic',
    image: MEDIA.heroConsultancy,
    introTitle: 'Capture High-Intent Buyers Without Rising Ad Costs',
    introParagraphs: [
      'While paid search can buy temporary visibility at the top of search results, rising CPCs make ad-only growth unsustainable over the long run. Ranking organically for commercial category and product keywords compounds store profitability month after month.',
      'Sachin Londhe Consultant brings over 5+ years of specialized e-commerce SEO expertise in Pune—empowering B2B, B2C, and D2C storefronts to outrank competitors, capture buyer intent, and increase qualified checkout conversions.',
    ],
    processTitle: 'Our E-commerce Growth Methodology',
    processSteps: [
      {
        number: '01',
        title: 'Storefront Architecture & Faceted Audit',
        description:
          'Analyzing category hierarchy, filter/pagination crawl bloat, canonical tags, and site speed across thousands of SKU pages.',
      },
      {
        number: '02',
        title: 'Commercial Keyword Mapping & Product Copy',
        description:
          'Mapping buyer-intent keywords to collection pages and crafting unique, conversion-focused product descriptions with Product & Review Schema.',
      },
      {
        number: '03',
        title: 'Authority Link Building & Transparent Reporting',
        description:
          'Acquiring clean editorial links to priority categories while delivering granular keyword ranking and link acquisition reports every month.',
      },
    ],
    pillarsTitle: 'Why Use Our E-Commerce SEO Services',
    pillarsSubtitle: 'Six foundational pillars designed specifically for online retail performance.',
    pillars: [
      {
        title: 'Customized E-Commerce SEO Plans',
        description:
          'Every store has unique margins and SKU dynamics. We audit your catalog, competitors, and goals to craft a custom growth roadmap.',
      },
      {
        title: '5+ Years & Deep Domain Experience',
        description:
          'Proven track record helping small to large e-commerce stores improve product visibility, organic traffic, and checkout revenue.',
      },
      {
        title: 'Industry-Leading Tools & Diagnostics',
        description:
          'Combining enterprise crawl and keyword intelligence tools with hands-on strategist testing across every optimization sprint.',
      },
      {
        title: 'Complete Pricing & Process Transparency',
        description:
          'Clear deliverables, open communication, zero hidden costs, and straightforward visibility into every activity executed.',
      },
      {
        title: 'Detailed Keyword & Link Reporting',
        description:
          'Monthly reporting detailing exact search term rankings alongside full visibility into every authoritative backlink acquired.',
      },
      {
        title: 'Dedicated Customer Support',
        description:
          'Responsive communication channels whenever you need project status updates, technical support, or campaign consultations.',
      },
    ],
    benefitsTitle: 'Platforms & Storefronts We Optimize',
    benefits: [
      {
        title: 'WooCommerce & WordPress Stores',
        description: 'Speed optimization, schema integration, and clean taxonomy structure.',
      },
      {
        title: 'Shopify & D2C Brands',
        description: 'Fixing collection/product URL duplication, liquid template SEO, and blog-to-product funnels.',
      },
      {
        title: 'Custom B2B & C2C Portals',
        description: 'Scalable programmatic category SEO and API-connected inventory indexing.',
      },
    ],
    highlightStat: {
      value: '37.5%',
      label: 'E-Commerce Search Traffic Share',
      context: 'Search engines remain the single largest sustainable discovery channel for online stores',
    },
    faqs: [
      {
        question: 'How do you handle duplicate content on large e-commerce catalogs?',
        answer:
          'We eliminate manufacturer boilerplate on priority SKUs, configure proper canonical rules for product variants, and block low-value faceted filter URLs from wasting crawl budget.',
      },
      {
        question: 'What is included in your monthly e-commerce SEO report?',
        answer:
          'Two core pillars: detailed keyword rank tracking across commercial terms and full link-building transparency showing every placement earned.',
      },
    ],
  },
  {
    slug: '/penalty-recovery-services-pune',
    shortTitle: 'Penalty Recovery',
    title: 'Website Penalty Recovery Services in Pune',
    category: 'Audits & Recovery',
    metaTitle: 'Website Penalty Recovery Services in Pune | Manual & Algorithmic Fixes',
    metaDescription:
      'Lost rankings or traffic to a Google penalty? Recover fast with white-hat backlink cleanup, E-E-A-T optimization, technical fixes, and reconsideration requests.',
    targetKeyword: 'Website Penalty Recovery Services in Pune',
    locationLabel: 'Pune · Google Manual Action & Core Update Recovery',
    heroHeadline: 'Website Penalty Recovery Services in Pune — Restore Lost Traffic & Trust',
    heroSubheadline:
      'Systematic root-cause identification, toxic backlink clean-up, E-E-A-T content remediation, and Google reconsideration filings to bring your rankings back.',
    homeSummary:
      'Recover lost organic traffic from Google manual actions or algorithmic updates with link disavows, E-E-A-T remediation, and technical fixes.',
    ctaLabel: 'Start Penalty Recovery',
    image: MEDIA.technicalAudit,
    introTitle: 'Recover Cleanly With Strict White-Hat Remediation',
    introParagraphs: [
      'A sudden traffic collapse from a Google manual action or core/spam algorithm update threatens pipeline and revenue immediately. Quick hacks or automated link-removal tools often make matters worse.',
      'Sachin Londhe Consultant delivers structured Website Penalty Recovery Services in Pune—identifying the exact root cause inside Google Search Console, purging harmful links, elevating E-E-A-T quality, and guiding your site back to stable organic growth.',
    ],
    processTitle: 'Our 6-Step Penalty Recovery Process',
    processSteps: [
      {
        number: '01',
        title: 'Penalty Identification & Audit',
        description:
          'Deep analysis of your website, backlinks, and content alongside manual action checks inside Google Search Console.',
      },
      {
        number: '02',
        title: 'Backlink Profile Clean-up',
        description:
          'Detecting, removing, and disavowing toxic, spammy, or unnatural backlinks while rebuilding a clean, authoritative link profile.',
      },
      {
        number: '03',
        title: 'Content & On-Page Optimization',
        description:
          'Revamping thin, duplicate, or keyword-stuffed pages and strengthening E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) signals.',
      },
      {
        number: '04',
        title: 'Technical SEO Fixes',
        description:
          'Resolving crawl errors, slow page speed, mobile usability failures, and indexing anomalies to restore technical compliance.',
      },
      {
        number: '05',
        title: 'Reconsideration Request (Manual Penalties)',
        description:
          'Preparing and submitting a thorough, evidence-backed reconsideration request to Google documenting every resolved issue.',
      },
      {
        number: '06',
        title: 'Ongoing Monitoring & Protection',
        description:
          'Continuous tracking of rankings, index health, and new backlinks to protect your domain against future penalties.',
      },
    ],
    pillarsTitle: 'Why Choose Our Penalty Recovery Services?',
    pillarsSubtitle: 'Disciplined execution designed for durable recovery without risking repeat flags.',
    pillars: [
      {
        title: 'Proven Multi-Industry Track Record',
        description: 'Successful recovery campaigns for IT services providers, e-commerce stores, and content publishers.',
      },
      {
        title: '100% White-Hat Practices',
        description: 'Every remediation step strictly aligns with Google Search Essentials and spam policies.',
      },
      {
        title: 'Complete Audit Transparency',
        description: 'Full documentation of toxic domains, disavow files, content edits, and progress milestones.',
      },
      {
        title: 'Dedicated Recovery Specialists',
        description: 'Direct senior consultant oversight to accelerate investigation and clean-up timelines.',
      },
      {
        title: 'Long-Term Growth Architecture',
        description: 'We don’t just lift the penalty—we rebuild authority so your site comes back stronger.',
      },
      {
        title: 'Tailored Recovery Plans',
        description: 'Right-sized engagements structured around your site size and penalty complexity.',
      },
    ],
    benefitsTitle: 'Signs Your Site Needs Immediate Recovery Diagnostics',
    benefits: [
      {
        title: 'Sudden Organic Traffic Drop',
        description: 'Sharp traffic declines coinciding with confirmed Google core or spam updates.',
      },
      {
        title: 'Google Search Console Manual Action Notice',
        description: 'Unnatural links, pure spam, or thin content alerts in your GSC Security & Manual Actions panel.',
      },
      {
        title: 'De-Indexed Pages or Ranking Volatility',
        description: 'Key commercial URLs dropping out of top 100 search results overnight.',
      },
    ],
    highlightStat: {
      value: '2–3 mo',
      label: 'Typical Manual Recovery Window',
      context: 'From comprehensive remediation and disavow filing through Google reconsideration review',
    },
    faqs: [
      {
        question: 'How long does penalty recovery take?',
        answer:
          'Recovery depends on the type of penalty. Manual penalties typically take 2–3 months after fixes and reconsideration submission. Algorithmic recoveries may take one or two Google core/spam update cycles.',
      },
      {
        question: 'Will disavowing bad links hurt my good rankings?',
        answer:
          'Never when audited carefully. We manually review referring domains before disavowing so authoritative, legitimate backlinks remain completely untouched.',
      },
    ],
  },
  {
    slug: '/website-development-pune',
    shortTitle: 'Web Development',
    title: 'Website Development Services in Pune',
    category: 'Web & Content',
    metaTitle: 'Website Development Services in Pune | WordPress, React, PHP & APIs',
    metaDescription:
      '2,000+ websites built. Custom WordPress, React, PHP, WooCommerce, zero-loss migrations, and Zoho/HubSpot API integrations in Pune.',
    targetKeyword: 'Website Development Services in Pune',
    locationLabel: 'Pune · 2,000+ Websites Engineered',
    heroHeadline: 'Fast, SEO-Engineered Website Development Services in Pune',
    heroSubheadline:
      'Your search for complete website development under one roof ends here—from custom WordPress and React builds to e-commerce portals and enterprise API integrations.',
    homeSummary:
      'Build fast, secure, and SEO-optimized WordPress, React, PHP, and WooCommerce websites engineered for lead generation and scalability.',
    ctaLabel: 'Discuss Web Project',
    image: MEDIA.heroConsultancy,
    introTitle: 'Built for Speed, Security & Search Conversion',
    introParagraphs: [
      'A slow, poorly structured website undermines every rupee spent on SEO or paid campaigns. At Sachin Londhe Consultant, we design and engineer fast, mobile-responsive websites in PHP, HTML, React, and WordPress that function as high-performing sales assets.',
      'With over 2,000+ websites built—including high-traffic platforms handling millions of monthly visitors, custom SaaS/EdTech/FinTech portals, and connected mobile apps—our engineering team handles everything from initial build to managed support.',
    ],
    processTitle: 'End-to-End Engineering Capabilities',
    processSteps: [
      {
        number: '01',
        title: 'Custom Website Development (PHP, HTML, React & WordPress)',
        description:
          'Bespoke website architecture built from scratch or modernized to transform your site into a measurable lead and sales engine.',
      },
      {
        number: '02',
        title: 'Manual WordPress Migration Without Content Loss',
        description:
          'Step-by-step manual migration from any custom CMS, static site, or builder—preserving every URL, image, document, and SEO signal.',
      },
      {
        number: '03',
        title: 'Enterprise Portals, APIs & Managed Maintenance',
        description:
          'Seamless integrations with Zoho, SendGrid, HubSpot, and Talentpool APIs, backed by proactive security, backups, and ongoing technical support.',
      },
    ],
    pillarsTitle: 'Our Website Development Services',
    pillarsSubtitle: 'Six specialized engineering practices under one roof in Pune.',
    pillars: [
      {
        title: 'Website Development (PHP, HTML, React)',
        description:
          'Premium custom websites engineered from scratch around your conversion flows, speed targets, and brand standards.',
      },
      {
        title: 'Ecommerce Development & Mobile Apps',
        description:
          'Conversion-focused B2B, B2C, D2C, and C2C portals built on WordPress & WooCommerce—with optional companion mobile apps.',
      },
      {
        title: 'WordPress Migration Services',
        description:
          'Careful, manual migration from open-source CMSs, static sites, or builders with zero content or ranking loss.',
      },
      {
        title: 'Custom WordPress Portals',
        description:
          'Tailor-made platforms of any complexity—from EdTech and FinTech portals to custom CRM and HRM applications.',
      },
      {
        title: 'Third-Party API Integrations',
        description:
          'Two-way data sync between your website and Zoho API, SendGrid API, HubSpot API, Talentpool, booking tools, or CRMs.',
      },
      {
        title: 'Website Support & Maintenance',
        description:
          'Fully managed WordPress care covering core/plugin updates, automated backups, security hardening, and uptime monitoring.',
      },
    ],
    benefitsTitle: 'Why Partner With Our Pune Engineering Team?',
    benefits: [
      {
        title: '2,000+ Websites Delivered',
        description: 'Proven engineering depth across high-concurrency portals serving millions of monthly visitors.',
      },
      {
        title: 'SEO-Ready From Line One',
        description: 'Clean semantic HTML, Core Web Vitals speed tuning, mobile responsiveness, and schema baked in.',
      },
      {
        title: 'Single-Vendor Accountability',
        description: 'Design, engineering, API integration, SEO, and ongoing maintenance handled by one cohesive team.',
      },
    ],
    highlightStat: {
      value: '2,000+',
      label: 'Websites Built & Scaled',
      context: 'Spanning PHP, HTML, React, WordPress, WooCommerce, and custom enterprise portals',
    },
    faqs: [
      {
        question: 'Will migrating our website to WordPress hurt our current Google rankings?',
        answer:
          'No. We follow a manual migration checklist preserving URL structures, metadata, media assets, and 301 redirect mappings so search equity stays intact.',
      },
      {
        question: 'Can you connect our WordPress site with Zoho or HubSpot CRM?',
        answer:
          'Yes. We have extensive experience building reliable API integrations with Zoho, HubSpot, SendGrid, Talentpool, and custom REST/GraphQL endpoints.',
      },
    ],
  },
  {
    slug: '/website-development-pcmc',
    shortTitle: 'PCMC Web Dev',
    title: 'Website Development Services in PCMC',
    category: 'Web & Content',
    metaTitle: 'Website Development Services in PCMC | Pimpri-Chinchwad Web Agency',
    metaDescription:
      'Best website development services in PCMC (Pimpri-Chinchwad). Custom WordPress, React, PHP, WooCommerce & API integrations backed by 2,000+ websites built.',
    targetKeyword: 'Website Development Services in PCMC',
    locationLabel: 'Pimpri-Chinchwad (PCMC) · Industrial, IT & Retail Web Engineering',
    heroHeadline: 'Website Development Services in PCMC Engineered for Business Growth',
    heroSubheadline:
      'Your search for reliable website development in Pimpri-Chinchwad ends here—full-stack React, PHP, WordPress, WooCommerce, and API integrations under one roof.',
    homeSummary:
      'Dedicated full-stack WordPress, React, PHP, and e-commerce website engineering for businesses across Pimpri-Chinchwad (PCMC).',
    ctaLabel: 'Start PCMC Project',
    image: MEDIA.localPune,
    introTitle: 'Dedicated Web Engineering for Pimpri-Chinchwad Enterprises',
    introParagraphs: [
      'From manufacturing OEMs in Bhosari and Chakan to fast-growing tech, healthcare, and retail brands across Wakad, Pimpri, and Chinchwad, PCMC businesses need websites that convert inquiries reliably and scale effortlessly.',
      'Backed by over 2,000+ websites delivered across Pune and PCMC, Sachin Londhe Consultant builds everything from custom corporate websites and B2B/D2C WooCommerce portals to high-concurrency EdTech, FinTech, CRM, and HRM systems.',
    ],
    processTitle: 'How We Deliver Web Projects in PCMC',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Conversion Architecture',
        description:
          'Mapping your PCMC customer journey, lead capture workflows, and technical stack requirements (PHP, HTML, React, or WordPress).',
      },
      {
        number: '02',
        title: 'Design, Build & Seamless Migration',
        description:
          'Developing responsive, fast-loading layouts or manually migrating legacy sites with zero content loss or downtime.',
      },
      {
        number: '03',
        title: 'CRM/API Integration & Managed Care',
        description:
          'Integrating Zoho, HubSpot, SendGrid, or Talentpool APIs and providing ongoing backups, updates, and security maintenance.',
      },
    ],
    pillarsTitle: 'Our Website Development Services in PCMC',
    pillarsSubtitle: 'Complete engineering, e-commerce, migration, and support for PCMC organizations.',
    pillars: [
      {
        title: 'Website Development (PHP, HTML & React)',
        description:
          'Custom-designed websites built from scratch or modernized to serve as a high-converting digital sales channel.',
      },
      {
        title: 'Ecommerce & Companion Mobile Apps',
        description:
          'B2B, B2C, D2C, and C2C e-commerce portals on WordPress & WooCommerce with integrated mobile ordering apps.',
      },
      {
        title: 'Manual WordPress Migration',
        description:
          'Step-by-step migration from custom CMS, static HTML, or site builders without losing content, media, or SEO rankings.',
      },
      {
        title: 'Custom Portals (EdTech, FinTech, CRM, HRM)',
        description:
          'Complex tailor-made WordPress and web applications delivering high ROI for scaling PCMC businesses.',
      },
      {
        title: 'Third-Party API Integrations',
        description:
          'Automated data synchronization with Zoho API, SendGrid API, HubSpot API, Talentpool, and custom ERP/booking tools.',
      },
      {
        title: 'Managed Support & Maintenance',
        description:
          'Beyond basic retainers—full updates, security monitoring, backups, and technical support so your team stays focused on growth.',
      },
    ],
    benefitsTitle: 'Serving All PCMC & West Pune Hubs',
    benefits: [
      {
        title: 'Local On-Ground Collaboration',
        description: 'Located minutes away in Balewadi, serving Pimpri, Chinchwad, Wakad, Akurdi, Nigdi, Bhosari, and Hinjewadi.',
      },
      {
        title: '2,000+ Websites Track Record',
        description: 'Battle-tested engineering capable of handling millions of monthly visitors and thousands of concurrent users.',
      },
      {
        title: 'Built-In Search Readiness',
        description: 'Every PCMC website ships with clean technical SEO architecture ready to rank regionally and nationally.',
      },
    ],
    highlightStat: {
      value: '2,000+',
      label: 'Sites & Custom Portals Built',
      context: 'Serving Pimpri-Chinchwad, Pune, and global enterprise clients',
    },
    faqs: [
      {
        question: 'Do you meet in person with clients in PCMC?',
        answer:
          'Yes. Our office is in Balewadi right adjacent to Wakad and Pimpri-Chinchwad, making in-person discovery and review sessions simple.',
      },
      {
        question: 'Can you build B2B industrial portals and WooCommerce stores?',
        answer:
          'Yes. We build custom B2B inquiry catalogs, D2C WooCommerce storefronts, and integrated mobile apps tailored to PCMC manufacturers and retailers.',
      },
    ],
  },
  {
    slug: '/content-writing-services-pune',
    shortTitle: 'Content Writing',
    title: 'Content Writing Services in Pune',
    category: 'Web & Content',
    metaTitle: 'Content Writing Services in Pune | SEO-Friendly Blogs & Web Copy',
    metaDescription:
      'Original, SEO-friendly content writing services in Pune. Sharp, engaging blogs, website copy, and e-commerce product descriptions that rank and convert.',
    targetKeyword: 'Content Writing Services in Pune',
    locationLabel: 'Pune · Search-Optimized Editorial & Conversion Copy',
    heroHeadline: 'Original, SEO-Friendly Content Writing Services in Pune',
    heroSubheadline:
      'Sharp, impressive, engaging, and shareable content—from authoritative blogs and landing page copy to high-converting e-commerce product descriptions.',
    homeSummary:
      'Engage your audience with SEO-friendly blogs, web copy, product descriptions, and brand content built for visibility and authority.',
    ctaLabel: 'Order Content Strategy',
    image: MEDIA.youtubeContent,
    introTitle: 'Why Search-Engine-Optimized Content Wins Competitive Pune Markets',
    introParagraphs: [
      'With competition intensifying across Pune and pan-India digital markets, organizations cannot afford generic filler copy. Content remains the foundation of organic search visibility, brand authority, and user trust.',
      'Sachin Londhe Consultant delivers original, thoroughly researched content writing services in Pune—combining human storytelling with semantic SEO structure so every page appeals equally to readers and search engines.',
    ],
    processTitle: 'Our Editorial & SEO Content Process',
    processSteps: [
      {
        number: '01',
        title: 'Search Intent & Topic Cluster Planning',
        description:
          'Mapping buyer questions, semantic entities, and competitor content gaps before writing a single headline.',
      },
      {
        number: '02',
        title: 'Original Drafting & Brand Voice Alignment',
        description:
          'Crafting clear, jargon-free, persuasive prose written for your real audience—never spun or generic.',
      },
      {
        number: '03',
        title: 'On-Page SEO Formatting & QA',
        description:
          'Structuring H1–H3 hierarchies, internal link anchors, meta titles, and scannable summaries for peak readability and SERP performance.',
      },
    ],
    pillarsTitle: 'What We Write for Your Brand',
    pillarsSubtitle: 'Original, affordable, and search-aligned editorial deliverables.',
    pillars: [
      {
        title: 'SEO Blogs & Long-Form Articles',
        description: 'Authoritative informational pieces designed to capture top-of-funnel organic traffic and earn natural backlinks.',
      },
      {
        title: 'Conversion Website Copy',
        description: 'Clear homepages, service pages, and landing pages engineered to turn search visitors into inquiries.',
      },
      {
        title: 'E-Commerce Product & Category Copy',
        description: 'Unique, persuasive SKU descriptions and collection intros that replace duplicate manufacturer text.',
      },
      {
        title: 'Creative & Brand Authority Content',
        description: 'Case studies, founder narratives, and thought-leadership pieces tailored to Pune and national audiences.',
      },
    ],
    benefitsTitle: 'What to Expect From Our Content Writing Agency',
    benefits: [
      {
        title: '100% Original, Human-Edited Copy',
        description: 'Sharp, accurate, and brand-consistent writing built around real subject research.',
      },
      {
        title: 'Built-In Semantic SEO',
        description: 'Natural keyword placement, clean heading hierarchy, and search-friendly formatting out of the box.',
      },
      {
        title: 'Affordable & Scalable Packages',
        description: 'Flexible content retainers aligned with your publishing cadence and SEO roadmap.',
      },
    ],
    highlightStat: {
      value: '100%',
      label: 'Original Research-Backed Copy',
      context: 'Structured for human readability, E-E-A-T trust, and organic SERP rankings',
    },
    faqs: [
      {
        question: 'Do you include keyword research with content writing?',
        answer:
          'Yes. Every blog, service page, and product description is mapped to researched search terms and user intent.',
      },
      {
        question: 'Can you rewrite existing website pages to improve SEO rankings?',
        answer:
          'Yes. Content refreshes and E-E-A-T upgrades on underperforming URLs are among our fastest-returning SEO interventions.',
      },
    ],
  },
];

export const HOME_STATS = [
  { value: '2,000+', label: 'Websites Built & Scaled' },
  { value: '5+ Yrs', label: 'Specialized SEO Practice' },
  { value: '37.5%', label: 'E-Commerce Search Share' },
  { value: '9', label: 'Dedicated SEO & Web Pages' },
];

export const SEO_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Planning & Web-Analysis',
    description:
      'Bird’s-eye exploration of web-design architecture and usability, SEO benchmarking, content evaluation, and link structure.',
  },
  {
    number: '02',
    title: 'Researching Keywords & Phrases',
    description:
      'Adopting enterprise and licensed keyword-analysis tools to zero in on high-intent phrases and finalize commercial targets.',
  },
  {
    number: '03',
    title: 'Gathering Competitor Information',
    description:
      'Shortlisting existing and emerging competitors, recognizing ranking activities, and analyzing strengths, weaknesses, and gaps.',
  },
  {
    number: '04',
    title: 'Developing Structure & On-Page Optimisations',
    description:
      'Optimizing web pages for organic traffic through content alignment, keyword integration, titles, descriptions, and page formatting.',
  },
];

export const REVENUE_DRIVERS = [
  {
    title: 'Generate Leads',
    description: 'Attract qualified prospects to your site with targeted SEO strategies.',
  },
  {
    title: 'Increase Sales',
    description: 'Drive more conversions with optimized search visibility and user experience.',
  },
  {
    title: 'Higher Organic Rankings',
    description: 'Rank higher in search results, getting your business noticed by more customers.',
  },
  {
    title: 'Grow ROI',
    description: 'Maximize returns by investing in SEO that delivers long-term compounding results.',
  },
  {
    title: 'Boost Brand Visibility',
    description: 'Increase your brand’s presence across Pune and national SERPs with sustained traffic.',
  },
  {
    title: 'Enhance Customer Interaction',
    description: 'Engage visitors with tailored content and a fast, intuitive website experience.',
  },
];
