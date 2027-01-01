import daisynateur from '../assets/projects/daisynateur.webp';
import foodieDoodie from '../assets/projects/foodie-doodie.webp';
import gemporTravel from '../assets/projects/gempor-travel.webp';
import kopiMangJuned from '../assets/projects/kopi-mang-juned.webp';
import sawPuriIndah from '../assets/projects/saw-puri-indah.webp';
import simpleInventory from '../assets/projects/simple-inventory.webp';
import sotoBuKarti from '../assets/projects/soto-bu-karti.webp';
import type { Project } from '../types';

export const projects: Project[] = [
  {
    slug: 'gempor-travel',
    title: 'Gempor Travel',
    summary:
      'A travel website for browsing destinations, activities, and promos. It was my final project at the Dibimbing.id bootcamp.',
    image: gemporTravel,
    color: '#c9381c',
    stack: ['React', 'Redux', 'Tailwind CSS', 'Axios'],
    features: [
      'Loads destinations, activities, and promos from a REST API',
      'Gives admins a dashboard to add, edit, and delete content',
      'Switches between light and dark mode',
    ],
    demoUrl: 'https://gempor-travel.vercel.app/',
    repoUrl: 'https://github.com/RizkiMaula/gempor-travel',
    featured: true,
  },
  {
    slug: 'daisynateur',
    title: 'Daisynateur',
    summary:
      'A fan site for Daisy of the idol group JKT48, with her profile, a photo gallery, and links to the fan community.',
    image: daisynateur,
    color: '#e3b23c',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'daisyUI'],
    features: [
      'Introduces Daisy and her fan community',
      'Shows photos in a browsable gallery',
      "Links to the fan community's social media",
    ],
    demoUrl: 'https://daisynateur.vercel.app/',
    repoUrl: 'https://github.com/RizkiMaula/daisynateur',
    featured: true,
  },
  {
    slug: 'saw-puri-indah',
    title: 'Hiring support for Toko Puri Indah',
    summary:
      'A desktop app that helps a store compare job candidates, using the Simple Additive Weighting method. I built it for my thesis.',
    image: sawPuriIndah,
    color: '#2f5fc4',
    stack: ['Java', 'MySQL'],
    features: [
      'Ranks candidates by weighted criteria',
      'Gives admins and decision makers separate access',
      'Manages employee and recruitment data',
    ],
    repoUrl: 'https://github.com/RizkiMaula/AplikasiSAW-Toko-Puri-Indah',
    featured: true,
  },
  {
    slug: 'simple-inventory',
    title: 'Simple Inventory',
    summary: 'An inventory app with products, stock, and transactions for two user roles.',
    image: simpleInventory,
    color: '#1f6fc2',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
    features: [
      'Tracks incoming and outgoing goods',
      'Records transactions',
      'Separates admin and customer access',
    ],
    repoUrl: 'https://github.com/RizkiMaula/php-inventory',
    featured: false,
  },
  {
    slug: 'foodie-doodie',
    title: 'Foodie Doodie',
    summary: 'A food list built twice, to compare client-side and server-side rendering.',
    image: foodieDoodie,
    color: '#7a4a21',
    stack: ['Next.js', 'Tailwind CSS', 'Axios'],
    features: [
      'Renders the same list on the client and on the server',
      'Loads food data from a REST API',
      'Protects its pages with a login',
    ],
    repoUrl: 'https://github.com/RizkiMaula/foodie-doodie',
    featured: false,
  },
  {
    slug: 'soto-bu-karti',
    title: 'Soto Ayam Bu Karti',
    summary: 'A playful restaurant page, and my first project with Tailwind CSS.',
    image: sotoBuKarti,
    color: '#6f8f1b',
    stack: ['HTML', 'Tailwind CSS', 'JavaScript'],
    features: ['Presents the menu and deals', 'Shows customer testimonials', 'Embeds a theme song'],
    demoUrl: 'https://bu-karti-soto-ayam.vercel.app/',
    repoUrl: 'https://github.com/RizkiMaula/bu-karti-soto-ayam',
    featured: false,
  },
  {
    slug: 'kopi-mang-juned',
    title: 'Kopi Mang Juned',
    summary: 'A café website from 2020, the first site I ever made.',
    image: kopiMangJuned,
    color: '#8e2a2a',
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: ['Introduces the café', 'Lists its coffee and food'],
    demoUrl: 'https://rizkimaula.github.io/first-project/',
    repoUrl: 'https://github.com/RizkiMaula/first-project',
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);

export const findProject = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug);
