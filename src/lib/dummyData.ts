export interface Course {
  id: string;
  slug: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  thumbnail: string;
  category: string;
  level: string;
  description?: string;
}

export const courses: Course[] = [
  {
    id: 'c1',
    slug: 'react-fundamentals',
    title: 'React Fundamentals',
    instructor: 'Jane Doe',
    price: 0,
    rating: 5,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60',
    category: 'Web Development',
    level: 'Beginner',
    description: 'Pelajari dasar-dasar pengembangan web modern menggunakan library React.js dari dasar hingga bisa mendeploy aplikasi pertama Anda.',
  },
  {
    id: 'c2',
    slug: 'nextjs-advanced',
    title: 'Next.js Advanced',
    instructor: 'John Smith',
    price: 199000,
    rating: 4,
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60',
    category: 'Web Development',
    level: 'Advanced',
    description: 'Pelajari Next.js 15+, Routing App Router, ISR, Server Components, dan integrasi backend modern untuk optimasi SEO maksimal.',
  },
];
