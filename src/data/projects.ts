export type Project = {
  id: string;
  title: string;
  category: "completed" | "ongoing";
  image: string;
  location?: string;
};

export const projects: Project[] = [
  {
    id: "1",
    title: "Metro Commercial Tower",
    category: "completed",
    image: "/images/homepage/portfolio/project-1.jpg",
    location: "Bangalore",
  },
  {
    id: "2",
    title: "Airport MLCP Structure",
    category: "completed",
    image: "/images/homepage/portfolio/project-2.jpg",
    location: "Chennai",
  },
  {
    id: "3",
    title: "Premium Residential Complex",
    category: "completed",
    image: "/images/homepage/portfolio/project-3.jpg",
    location: "Hyderabad",
  },
  {
    id: "4",
    title: "IT Park Campus",
    category: "completed",
    image: "/images/homepage/portfolio/project-4.jpg",
    location: "Bangalore",
  },
  {
    id: "5",
    title: "Hotel & Resort Complex",
    category: "completed",
    image: "/images/homepage/portfolio/project-5.jpg",
    location: "Chennai",
  },
  {
    id: "6",
    title: "Mixed-Use Development",
    category: "completed",
    image: "/images/homepage/portfolio/project-6.jpg",
    location: "Bangalore",
  },
  {
    id: "7",
    title: "Hospital Wing Expansion",
    category: "ongoing",
    image: "/images/homepage/portfolio/project-5.jpg",
    location: "Bangalore",
  },
  {
    id: "8",
    title: "Shopping Mall Retrofit",
    category: "ongoing",
    image: "/images/homepage/portfolio/project-6.jpg",
    location: "Hyderabad",
  },
  {
    id: "9",
    title: "Industrial Warehouse",
    category: "ongoing",
    image: "/images/homepage/portfolio/project-3.jpg",
    location: "Chennai",
  },
];
