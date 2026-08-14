export type TeamMember = {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Mr. Rajesh Kumar",
    role: "Managing Director",
    quote:
      "To achieve business goals with values like moral, ethics, and honesty, I believe there is no shortcut. Timely delivery and customer satisfaction are the root of achieving business success.",
    image: "/images/homepage/team/member-1.jpg",
  },
  {
    id: "2",
    name: "Mrs. Priya Sharma",
    role: "Director",
    quote:
      "At MV Infrastructure Solutions, we believe that success comes from relentless focus on shared vision, innovation, and execution. Quality and integrity define every project we undertake.",
    image: "/images/homepage/team/member-2.jpg",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Project Manager",
    company: "Leading Developer, Bangalore",
    text: "MV Infrastructure delivered exceptional waterproofing solutions for our residential tower. Their technical expertise and timely execution exceeded our expectations.",
  },
  {
    id: "2",
    name: "Facilities Head",
    company: "Commercial Complex, Chennai",
    text: "Professional team with deep knowledge of retrofitting and repair work. They resolved persistent leakage issues that other contractors could not address.",
  },
  {
    id: "3",
    name: "Construction Director",
    company: "Infrastructure Firm, Hyderabad",
    text: "Reliable partner for basement and terrace waterproofing across multiple projects. Their quality standards align with our requirements.",
  },
];

export type Applicator = {
  id: string;
  name: string;
  city: string;
  certification: string;
};

export const applicators: Applicator[] = [
  {
    id: "1",
    name: "South India Applicators Pvt Ltd",
    city: "Bangalore",
    certification: "Authorized PU & Crystalline Applicator",
  },
  {
    id: "2",
    name: "Coastal Waterproofing Services",
    city: "Chennai",
    certification: "Authorized Membrane Systems Applicator",
  },
  {
    id: "3",
    name: "Metro Floor Solutions",
    city: "Hyderabad",
    certification: "Authorized Epoxy & PU Flooring Applicator",
  },
];
