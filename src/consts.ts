import type { ImageMetadata } from 'astro';

/* Video Lookup */

export const VIDEO_PLAYBACK_IDS = {
  'demo': 'A3VXy02VoUinw01pwyomEO3bHnG4P32xzV7u1j1FSzjNg',
  'reel': 'M6N681neg02Bu5Gl1ziIHzMW8gH8sP2yL8XO019ngN1UM',
  'rchiara-overview': 'SccJhIoYgTvQ5h4IcTPLrFhlfJRXNIV7yTntize4JEY',
  'rchiara-banners': 'UyrXEUofZ6iu4EbhPPIi1wC902s00WNXloX6JUggcFk9E',
  'rchiara-cards': 'SIb5aEh1NX1ZGbUsqspH3tFhallmJyg11NUaqnn3pfg',
  'rchiara-pdp-showcase': 'NWOUDBGRcl8lrhnwKMD655ZqxsHi9xufdxHS6PO7zfQ',
  'rchiara-typography': 'wNqcOYm4uY7metS5cdKzVtOxuEvFUGE3Na6jo3009Kls',
  'xul-beers': 'n00Q6lRS5uTj3UIf9F9do6mZXxDsabXJy01rhWGVzaMSY',
  'xul-button': 'Rtw00iHD91iFWuCWBEO01w9EPU1RbTkwxRHFPtFkVo02rQ',
  'xul-crew': 'U02MGUTVUyzGLIX00dkw202UFbq9ffsHec01sATjo7xlj6g',
  'xul-foil': 'zqF3Rr4f02CQrZcGnzeEc3aRZOMWwKAsPSosdEnlEyzY',
  'xul-index': 'nyfRRFNr7Jd27WebvefrCft8xNb00KR4LGRjFdJ7dBuo',
  'xul-menu': '02cTxqtJWTBnBLCNs9J8AtNy5481HrczNgyrwyRchrxE',
  'xul-pagination': 'DeLmgvR02ZmcZf3spxWliQGiiSlo2GyRTN01q6ghGpQdc',
  'xul-scroll': 'jvSB601kOm01NlGQ3ZHnpa1VXKYoG16dH3392QNXNy4n4',
  'wepco-faq': 'x02C7k00aKF8rRO15x4mvFX1cH2PmqY01EVRDXdxOWGfWY',
  'wepco-hover': 'sJ9LBNM58gFZgZSize16iBDcIfDsEA2kJMQQ02EIu6uo',
  'wepco-inspiration': 'X1YyYqwYhMuLCAOPyDfBOKHXW74300uZBRNugPMGi00KY',
  'wepco-services': '5qS02KH4s02148v0000joQE3wV7PlAo00xkFPBYoNc15I5WM',
  'wepco-showcase': 'Yeqk5sshP00YVZUEjrO1c1tsqpw156p48MZipkP3LdyQ',
  'wepco-stamps': 'eNqC00h76Vo8B4uIvOh7chpS02gHK8Qji02jRMGUCTCmzQ'
} as const;

export type VideoName = keyof typeof VIDEO_PLAYBACK_IDS;

export const VIDEOS = Object.fromEntries(
  (Object.keys(VIDEO_PLAYBACK_IDS) as VideoName[]).map((name) => [
    name,
    {
      playbackId: VIDEO_PLAYBACK_IDS[name],
      thumbnailUrl: `https://image.mux.com/${VIDEO_PLAYBACK_IDS[name]}/thumbnail.webp`
    },
  ]),
) as Record<VideoName, { playbackId: string; thumbnailUrl: string }>;

/* Project Images */

const PROJECT_IMAGE_MODULES = import.meta.glob<ImageMetadata>(
  './assets/project-images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
);

export const PROJECT_IMAGES = Object.fromEntries(
  Object.entries(PROJECT_IMAGE_MODULES).map(([path, image]) => {
    const filename = path.split('/').pop()!;
    const name = filename.replace(/\.[^.]+$/, '');
    return [name, image];
  }),
);

export function getProjectImage(name: string) {
  const image = PROJECT_IMAGES[name];
  if (!image) throw new Error(`Unknown project image: ${name}`);
  return image;
}

/* Projects */

export type Span = 'half' | 'full';

export type Orientation = 'landscape' | 'portrait';

/* Project Types */

export type ProjectRole = 'Strategy' | 'Design' | 'Development';

type ProjectMediaBase = {
  orientation: Orientation;
  span: Span;
};

type ProjectVideo = ProjectMediaBase & {
  type: 'video';
  name: VideoName;
};

type ProjectImage = ProjectMediaBase & {
  type: 'image';
  name: string;
};

export type ProjectMedia = ProjectVideo | ProjectImage;

export type Project = {
  title: string;
  description: string;
  agency: string;
  roles: ProjectRole[];
  media: ProjectMedia[];
};

// export const PROJECTS: Project[] = [
//   {
//     title: 'Xül Beer Company',
//     description: `With plans to expand to the Nashville market and to grow their nationwide distribution network, Xül Beer Company needed a website that was easily scalable and future-proof, while still allowing for its unmistakeable visual identity to shine through. Our redesign focused on a more robust organization system for the brewery's beer archive and a more cohesive visual experience for visitors that reinforced the brand's position as a nationally recognized craft brewery.`,
//     agency: 'Make Me Modern',
//     roles: ['Design', 'Development'],
//     media: [
//       {
//         type: 'video',
//         name: 'xul-scroll',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'video',
//         name: 'xul-foil',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'xul-menu',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'xul-beers',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'image',
//         name: 'xul-beer-mobile',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'xul-pagination',
//         orientation: 'landscape',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'xul-button',
//         orientation: 'landscape',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'xul-index',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'image',
//         name: 'xul-password',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'xul-crew',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'image',
//         name: 'xul-finder',
//         orientation: 'landscape',
//         span: 'full',
//       },
//     ],
//   },
//   {
//     title: 'R. Chiara',
//     description: `As a boutique fine jewelry brand based in the heart of NYC’s famous diamond district, R. Chiara needed a refreshed website that better showcased their uniquely handcrafted pieces while also providing an agile backend framework to facilitate quick and seamless promotional changeovers throughout the year. Our redesign tackled both of these challenges while also establishing a more cohesive design language that helped to elevate the brand's online presence.`,
//     agency: 'Make Me Modern',
//     roles: ['Design', 'Development'],
//     media: [
//       {
//         type: 'video',
//         name: 'rchiara-overview',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'image',
//         name: 'rchiara-plp-pdp',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'rchiara-typography',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'rchiara-pdp-showcase',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'video',
//         name: 'rchiara-banners',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'image',
//         name: 'rchiara-resetting',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'rchiara-cards',
//         orientation: 'landscape',
//         span: 'full',
//       },
//     ],
//   },
//   {
//     title: 'Wide Eyes Paper Co.',
//     description: `Wide Eyes Paper Co.'s unique hand-crafted stationery offerings needed a more robust website that helped to better showcase the fine details of each piece while also providing a more seamless shopping experience for potential customers. We approached the redesign by first streamlining the journey from discovery to customization to checkout and crafted a design system that spoke to the expressiveness of the handmade pieces, which allowed the brand's unique style to take center stage.`,
//     agency: 'Make Me Modern',
//     roles: ['Design', 'Development'],
//     media: [
//       {
//         type: 'video',
//         name: 'wepco-showcase',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'image',
//         name: 'wepco-details',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'wepco-stamps',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'image',
//         name: 'wepco-design-system',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'video',
//         name: 'wepco-faq',
//         orientation: 'landscape',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'wepco-hover',
//         orientation: 'landscape',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'wepco-inspiration',
//         orientation: 'portrait',
//         span: 'half',
//       },
//       {
//         type: 'video',
//         name: 'wepco-services',
//         orientation: 'landscape',
//         span: 'full',
//       },
//       {
//         type: 'image',
//         name: 'wepco-mobile-views',
//         orientation: 'landscape',
//         span: 'full',
//       },
//     ],
//   },
// ];

export const PROJECTS: Project[] = [
  {
    title: 'Xül Beer Company',
    description: `With plans to expand to the Nashville market and to grow their nationwide distribution network, Xül Beer Company needed a website that was easily scalable and future-proof, while still allowing for its unmistakeable visual identity to shine through. Our redesign focused on a more robust organization system for the brewery's beer archive and a more cohesive visual experience for visitors that reinforced the brand's position as a nationally recognized craft brewery.`,
    agency: 'Make Me Modern',
    roles: ['Design', 'Development'],
    media: [
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'image',
        name: 'xul-beer-mobile',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'image',
        name: 'xul-password',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'image',
        name: 'xul-finder',
        orientation: 'landscape',
        span: 'full',
      },
    ],
  },
  {
    title: 'R. Chiara',
    description: `As a boutique fine jewelry brand based in the heart of NYC’s famous diamond district, R. Chiara needed a refreshed website that better showcased their uniquely handcrafted pieces while also providing an agile backend framework to facilitate quick and seamless promotional changeovers throughout the year. Our redesign tackled both of these challenges while also establishing a more cohesive design language that helped to elevate the brand's online presence.`,
    agency: 'Make Me Modern',
    roles: ['Design', 'Development'],
    media: [
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'image',
        name: 'rchiara-plp-pdp',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'image',
        name: 'rchiara-resetting',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
    ],
  },
  {
    title: 'Wide Eyes Paper Co.',
    description: `Wide Eyes Paper Co.'s unique hand-crafted stationery offerings needed a more robust website that helped to better showcase the fine details of each piece while also providing a more seamless shopping experience for potential customers. We approached the redesign by first streamlining the journey from discovery to customization to checkout and crafted a design system that spoke to the expressiveness of the handmade pieces, which allowed the brand's unique style to take center stage.`,
    agency: 'Make Me Modern',
    roles: ['Design', 'Development'],
    media: [
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'image',
        name: 'wepco-details',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'image',
        name: 'wepco-design-system',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'portrait',
        span: 'half',
      },
      {
        type: 'video',
        name: 'demo',
        orientation: 'landscape',
        span: 'full',
      },
      {
        type: 'image',
        name: 'wepco-mobile-views',
        orientation: 'landscape',
        span: 'full',
      },
    ],
  },
];

/* Archive */

/* Archive Images */

const ARCHIVE_IMAGE_MODULES = import.meta.glob<ImageMetadata>(
  './assets/archive-images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
);

export const ARCHIVE_IMAGES = Object.fromEntries(
  Object.entries(ARCHIVE_IMAGE_MODULES).map(([path, image]) => {
    const filename = path.split('/').pop()!;
    const name = filename.replace(/\.[^.]+$/, '');
    return [name, image];
  }),
);

export function getArchiveImage(name: string) {
  const image = ARCHIVE_IMAGES[name];
  if (!image) throw new Error(`Unknown archive image: ${name}`);
  return image;
}

/* Archive Types */

type ArchiveTile = {
  id: string;
  title: string;
  year: number;
  orientation: Orientation | 'square';
} & (
  | { type: 'image'; name: string; alt: string }
  | { type: 'video'; name: VideoName }
);

const demoArchiveImage = {
  type: 'image',
  name: 'rchiara-plp-pdp',
  alt: 'Product listing and product detail page designs',
} as const;

const demoArchiveVideo = { type: 'video', name: 'demo' } as const;

// export const ARCHIVE_ITEMS: readonly ArchiveTile[] = [
//   { id: 'archive-01', title: 'Studio Studies', year: 2026, orientation: 'portrait', ...demoArchiveVideo },
//   { id: 'archive-02', title: 'Web Explorations', year: 2026, orientation: 'landscape', ...demoArchiveImage },
//   { id: 'archive-03', title: 'Motion Tests', year: 2025, orientation: 'square', ...demoArchiveVideo },
//   { id: 'archive-04', title: 'Mobile Concepts', year: 2025, orientation: 'portrait', ...demoArchiveImage },
//   { id: 'archive-05', title: 'Interaction Studies', year: 2024, orientation: 'landscape', ...demoArchiveVideo },
//   { id: 'archive-06', title: 'Layout Studies', year: 2024, orientation: 'square', ...demoArchiveImage },
//   { id: 'archive-07', title: 'Small Screens', year: 2023, orientation: 'portrait', ...demoArchiveVideo },
//   { id: 'archive-08', title: 'Digital Sketches', year: 2022, orientation: 'landscape', ...demoArchiveImage },
//   { id: 'archive-09', title: 'Early Experiments', year: 2021, orientation: 'square', ...demoArchiveImage },
// ];

export const ARCHIVE_ITEMS: readonly ArchiveTile[] = [
  {
    id: 'wt-archive-2',
    title: 'SOFI TUKKER',
    year: 2023,
    orientation: 'portrait',
    type: 'image',
    name: 'wt-archive-2',
    alt: 'Mobile view of WET TENNIS merch store product detail page'
  },
  {
    id: 'm3-archive-1',
    title: 'Make Me Modern',
    year: 2024,
    orientation: 'landscape',
    type: 'image',
    name: 'm3-archive-1',
    alt: 'Desktop view of the Make Me Modern homepage'
  },
  {
    id: 'sims-archive-3',
    title: 'The Sims',
    year: 2023,
    orientation: 'square',
    type: 'image',
    name: 'sims-archive-3',
    alt: 'Detailed view of product card components from The Sims merch store'
  },
  {
    id: 'rembco-archive',
    title: 'Rembco',
    year: 2025,
    orientation: 'portrait',
    ...demoArchiveVideo
  },
  {
    id: 'ohb-archive-1',
    title: 'Orange Hat Brewing Co.',
    year: 2021,
    orientation: 'square',
    type: 'image',
    name: 'ohb-archive-1',
    alt: 'Person wearing a green shirt with the DIPA Month design'
  },
  {
    id: 'mcnabb-archive-2',
    title: 'The McNabb Center',
    year: 2024,
    orientation: 'landscape',
    type: 'image',
    name: 'mcnabb-archive-2',
    alt: 'McNabb Center website design language'
  },
  {
    id: 'challenger-archive-2',
    title: 'Knoxville Challenger',
    year: 2025,
    orientation: 'portrait',
    type: 'image',
    name: 'challenger-archive-2',
    alt: 'Mobile view of Knoxville Challenger website pages'
  },
  {
    id: 'sims-archive-1',
    title: 'The Sims',
    year: 2023,
    orientation: 'landscape',
    type: 'image',
    name: 'sims-archive-1',
    alt: 'Desktop view of The Sims merch store homepage'
  },
  {
    id: 'm3-archive-2',
    title: 'Make Me Modern',
    year: 2025,
    orientation: 'square',
    ...demoArchiveVideo
  },
  {
    id: 'shack-archive-1',
    title: 'Shake Shack',
    year: 2023,
    orientation: 'portrait',
    type: 'image',
    name: 'shack-archive-1',
    alt: 'Mobile view of Shake Shack merch store website pages'
  },
  {
    id: 'wt-archive-1',
    title: 'SOFI TUKKER',
    year: 2023,
    orientation: 'square',
    type: 'image',
    name: 'wt-archive-1',
    alt: 'Desktop view of the WET TENNIS merch store homepage'
  },
  {
    id: 'ambition-archive-2',
    title: 'Ambition',
    year: 2024,
    orientation: 'landscape',
    type: 'image',
    name: 'ambition-archive-2',
    alt: 'Desktop view of the Ambition Skills Assessment landing page'
  },
  {
    id: 'ohb-archive-2',
    title: 'Orange Hat Brewing Co.',
    year: 2021,
    orientation: 'square',
    type: 'image',
    name: 'ohb-archive-2',
    alt: 'Canvas tote bag with Mug Club design'
  },
  {
    id: 'mcnabb-archive-3',
    title: 'The McNabb Center',
    year: 2023,
    orientation: 'landscape',
    type: 'image',
    name: 'mcnabb-archive-3',
    alt: 'Desktop view of the The McNabb Center website homepage'
  },
  {
    id: 'm3-archive-3',
    title: 'Make Me Modern',
    year: 2025,
    orientation: 'portrait',
    ...demoArchiveVideo
  },
  {
    id: 'sims-archive-2',
    title: 'The Sims',
    year: 2023,
    orientation: 'square',
    type: 'image',
    name: 'sims-archive-2',
    alt: 'Detailed view of the footer component from the The Sims merch store'
  },
  {
    id: 'mcnabb-archive-3',
    title: 'The McNabb Center',
    year: 2024,
    orientation: 'landscape',
    type: 'image',
    name: 'mcnabb-archive-3',
    alt: 'Desktop view of the The McNabb Center website About page'
  },
  {
    id: 'ambition-archive-1',
    title: 'Ambition',
    year: 2024,
    orientation: 'square',
    type: 'image',
    name: 'ambition-archive-1',
    alt: 'Detailed view of the design language used across the Ambition website'
  },
  {
    id: 'challenger-archive-1',
    title: 'Knoxville Challenger',
    year: 2024,
    orientation: 'landscape',
    type: 'image',
    name: 'challenger-archive-1',
    alt: 'Detailed view of tournament bracket component from Knoxville Challenger website'
  },
  {
    id: 'shack-archive-3',
    title: 'Shake Shack',
    year: 2023,
    orientation: 'square',
    type: 'image',
    name: 'shack-archive-3',
    alt: 'Detailed view of the cart component from the Shake Shack merch store'
  },
  {
    id: 'boomco-archive',
    title: 'BoomCo',
    year: 2023,
    orientation: 'square',
    type: 'image',
    name: 'boomco-archive',
    alt: 'Detailed view of equipment cards from the BoomCo website'
  },
  {
    id: 'mcnabb-archive-1',
    title: 'The McNabb Center',
    year: 2023,
    orientation: 'portrait',
    type: 'image',
    name: 'mcnabb-archive-1',
    alt: 'Mobile view of the The McNabb Center website homepage'
  },
  {
    id: 'ohb-archive-3',
    title: 'Orange Hat Brewing Co.',
    year: 2021,
    orientation: 'square',
    type: 'image',
    name: 'ohb-archive-3',
    alt: 'Detailed view of coasters with Homegrown Lager design'
  },
  {
    id: 'shack-archive-2',
    title: 'Shake Shack',
    year: 2023,
    orientation: 'square',
    ...demoArchiveVideo
  },
];