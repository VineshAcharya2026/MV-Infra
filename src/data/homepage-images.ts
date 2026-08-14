/**
 * Homepage images — free stock photos from Unsplash (https://unsplash.com)
 * Stored locally in /public/images/homepage for reliable loading.
 */

export const homepageImages = {
  hero: "/images/homepage/hero.jpg",
  welcome: "/images/homepage/welcome.jpg",
  expertise: "/images/homepage/expertise.jpg",
  services: {
    basements: "/images/homepage/services/basements.jpg",
    sunkenSlabs: "/images/homepage/services/sunken-slabs.jpg",
    terraces: "/images/homepage/services/terraces.jpg",
    podiumSlabs: "/images/homepage/services/podium-slabs.jpg",
    repair: "/images/homepage/services/repair.jpg",
    waterRetaining: "/images/homepage/services/water-retaining.jpg",
    swimmingPool: "/images/homepage/services/swimming-pool.jpg",
    expansionJoint: "/images/homepage/services/expansion-joint.jpg",
    epoxyPu: "/images/homepage/services/epoxy-pu.jpg",
  },
  portfolio: [
    "/images/homepage/portfolio/project-1.jpg",
    "/images/homepage/portfolio/project-2.jpg",
    "/images/homepage/portfolio/project-3.jpg",
    "/images/homepage/portfolio/project-4.jpg",
    "/images/homepage/portfolio/project-5.jpg",
    "/images/homepage/portfolio/project-6.jpg",
  ],
  team: {
    member1: "/images/homepage/team/member-1.jpg",
    member2: "/images/homepage/team/member-2.jpg",
  },
} as const;
