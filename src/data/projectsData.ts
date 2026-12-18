import type { Project } from '../types/index.js';

export const projectsData: Project[] = [
  {
    id: 'the-swat-tours',
    title: 'The Swat Tours',
    category: 'Travel and tourism',
    description: 'A travel website for exploring Swat Valley tour packages, comparing itineraries, and requesting a custom trip.',
    liveUrl: 'https://www.theswattours.com/',
    featured: true,
    caseStudy: {
      path: '/projects/the-swat-tours',
      description: 'How Kaleem Ullah built the responsive frontend, tour package and itinerary pages, and custom trip inquiry flow for The Swat Tours.',
      previews: [
        { device: 'Desktop', file: '/projects/the-swat-tours-desktop.webp', width: 1424, height: 900 },
        { device: 'Mobile', file: '/projects/the-swat-tours-mobile.webp', width: 390, height: 812 },
      ],
      contribution: {
        role: 'MERN Stack Developer',
        features: [
          'Built the responsive frontend for desktop and mobile.',
          'Created the tour package and itinerary pages.',
          'Built the custom trip inquiry flow.',
        ],
      },
      sections: [
        { title: 'Responsive frontend', description: 'I built the frontend for desktop and mobile so visitors could browse destinations and tour details on either screen.', icon: 'layout' },
        { title: 'Tour packages and itineraries', description: 'I created package and itinerary pages where visitors can compare destinations, trip lengths, and starting prices, then open a tour to see its details.', icon: 'calendar' },
        { title: 'Custom trip inquiry', description: 'I built the inquiry flow for travelers who want to request a custom trip from the tour team.', icon: 'message' },
      ],
    },
  },
  {
    id: 'affiliate-picks',
    title: 'Affiliate Picks',
    category: 'Affiliate catalog',
    description: 'A curated product catalog for discovering deals in fashion, electronics, and jewelry.',
    liveUrl: 'https://www.affiliatepicks.shop/',
    caseStudy: {
      path: '/projects/affiliate-picks',
      description: 'Explore Affiliate Picks, a curated shopping catalog for fashion, electronics, and jewelry, with a real screenshot of the live site.',
      previews: [{ device: 'Desktop', file: '/projects/affiliate-picks-desktop.webp', width: 948, height: 588 }],
      sections: [
        { title: 'Curated discovery', description: 'The catalog brings handpicked products and trending deals into one place for shoppers looking for ideas.', icon: 'tag' },
        { title: 'Product categories', description: 'Fashion, electronics, and jewelry give shoppers distinct places to start browsing.', icon: 'list' },
      ],
    },
  },
  {
    id: 'noman-mobile-zone',
    title: 'Noman Mobile Zone',
    category: 'Retail showroom',
    description: 'A website for a smartphone showroom in Mingora, Swat, with buying guides and a way to ask about trade-ins.',
    liveUrl: 'https://nms-sadar.vercel.app/',
    caseStudy: {
      path: '/projects/noman-mobile-zone',
      description: 'See the Noman Mobile Zone showroom website in Mingora, Swat, including smartphone buying guides and trade-in inquiries.',
      previews: [{ device: 'Desktop', file: '/projects/noman-mobile-zone-desktop.webp', width: 948, height: 588 }],
      sections: [
        { title: 'Showroom information', description: 'The site introduces the smartphone showroom at Saddar Plaza in Mingora, Swat, so customers can find the shop before visiting.', icon: 'phone' },
        { title: 'Phone buying guides', description: 'Buying guides help visitors consider their options as they look for a smartphone.', icon: 'list' },
        { title: 'Trade-in inquiries', description: 'Visitors can ask the showroom about trading in a current device before making a trip to the store.', icon: 'message' },
      ],
    },
  },
  {
    id: 'matrix-web-solutions',
    title: 'Matrix Web Solutions',
    category: 'Web services',
    description: 'An agency website that introduces its digital services and gives prospective clients a way to get in touch.',
    liveUrl: 'https://matrixwebsolutions.vercel.app/',
    caseStudy: {
      path: '/projects/matrix-web-solutions',
      description: 'Explore the Matrix Web Solutions agency website, its digital services and project inquiry journey, with a screenshot of the live homepage.',
      previews: [{ device: 'Desktop', file: '/projects/matrix-web-solutions-desktop.webp', width: 948, height: 588 }],
      sections: [
        { title: 'Service overview', description: 'Prospective clients can use the site to learn about the agency’s digital services and decide whether to reach out.', icon: 'layout' },
        { title: 'Client inquiries', description: 'The site gives visitors a way to contact the agency about a potential project.', icon: 'message' },
      ],
    },
  },
];
