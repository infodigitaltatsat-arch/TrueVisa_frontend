
import {
  GraduationCap,
  Plane,
  BriefcaseBusiness,
  Globe,
  FileText,
  Users,
} from "lucide-react";

export const heroData = {
  eyebrow: "SIMPLIFYING VISAS. EMPOWERING JOURNEYS.",
  title: "Your Trusted Visa Partner in Karnal",
  description:
    "True Visa delivers fast, reliable, and transparent visa assistance for your study, work, travel, and settlement plans abroad.",
  image: "/images/home/hero-travel.jpg",
  primaryButton: "Get Free Consultation",
  secondaryButton: "Our Services",
};

export const trustFeatures = [
  { label: "Trusted & Reliable", icon: "shield" },
  { label: "Fast Processing", icon: "zap" },
  { label: "Personalized Support", icon: "users" },
];

export const servicesData = [
  {
    id: "student-visa",
    title: "Student Visa Assistance",
    icon: GraduationCap,
    path: "/services/student-visa",
  },
  {
    id: "tourist-visa",
    title: "Tourist & Visit Visas",
    icon: Plane,
    path: "/services/tourist-visa",
  },
  {
    id: "work-visa",
    title: "Work & Employment Visas",
    icon: BriefcaseBusiness,
    path: "/services/work-visa",
  },
  {
    id: "immigration",
    title: "Immigration & PR Guidance",
    icon: Globe,
    path: "/services/immigration",
  },
  {
    id: "document-review",
    title: "Document Review & Submission",
    icon: FileText,
    path: "/services/document-review",
  },
  {
    id: "consultation",
    title: "Visa Consultation & Eligibility Check",
    icon: Users,
    path: "/services/consultation",
  },
];

export const aboutData = {
  eyebrow: "About True Visa",
  title: "Start Your Global Journey with Confidence",
  description:
    "Looking to study, travel, work, or settle abroad? True Visa brings clarity, speed, and professional guidance to your entire visa process.",
  image: "/images/home/Hero.jpg",
  benefits: [
    "Expert Guidance",
    "High Success Rate",
    "Transparent Process",
    "End-to-End Support",
  ],
};

export const processData = [
  {
    number: "01",
    title: "Consultation & Assessment",
    description:
      "Share your goals, and we'll suggest the best options.",
    icon: Users,
  },
  {
    number: "02",
    title: "Application & Documentation",
    description:
      "We handle your application with accuracy and care.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Visa Approval & Travel",
    description:
      "Get your visa and start your new journey.",
    icon: Plane,
  },
];

export const testimonialsData = [
  {
    name: "Simran Kaur",
    location: "Panipat",
    review:
      "Very supportive team. They handled my student visa process quickly and kept me updated throughout.",
    image: "/images/testimonials/Mohit.png",
    rating: 5,
  },
  {
    name: "Mohit Sharma",
    location: "Karnal",
    review:
      "Fast service and honest advice. My tourist visa was approved without any issues. Highly recommended!",
    image: "/images/testimonials/Simran.png",
    rating: 5,
  },
  {
    name: "Nha Gupta",
    location: "Kurukshetra",
    review:
      "Great experience! They explained everything in detail and helped me choose the right study program.",
    image: "/images/testimonials/Nha.png",
    rating: 5,
  },
];

export const homeCTAData = {
  title: "Ready to Begin Your Visa Journey?",
  description:
    "Get in touch with True Visa today for expert guidance and support.",
  button: "Contact Us Now",
  image: "/images/home/cta-plane.png",
};
