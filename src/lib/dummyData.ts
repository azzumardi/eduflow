export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz';
  duration: number;        // dalam detik
  videoUrl?: string;       // URL Bunny Stream atau fallback HTML5
  isFree: boolean;         // bisa ditonton tanpa enrollment?
  content?: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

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
  modules?: Module[];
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
    modules: [
      {
        id: 'm1',
        title: 'Pengenalan React',
        lessons: [
          {
            id: 'l1',
            title: 'Apa itu React?',
            type: 'video',
            duration: 10, // keep short for easier testing
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            isFree: true,
          },
          {
            id: 'l2',
            title: 'Persiapan Environment',
            type: 'text',
            duration: 300,
            isFree: true,
            content: 'Untuk mulai belajar React, Anda memerlukan Node.js terinstal di komputer Anda. Setelah itu, Anda bisa membuat proyek React baru dengan menggunakan perintah npx create-next-app atau tool vite.',
          }
        ]
      },
      {
        id: 'm2',
        title: 'Komponen & State',
        lessons: [
          {
            id: 'l3',
            title: 'Membuat Komponen Pertama',
            type: 'video',
            duration: 15,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            isFree: false,
          },
          {
            id: 'l4',
            title: 'Menggunakan useState Hook',
            type: 'video',
            duration: 12,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
            isFree: false,
          }
        ]
      }
    ]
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
    modules: [
      {
        id: 'm3',
        title: 'Routing & App Router',
        lessons: [
          {
            id: 'l5',
            title: 'Konsep App Router',
            type: 'video',
            duration: 15,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            isFree: true,
          }
        ]
      },
      {
        id: 'm4',
        title: 'Server Components',
        lessons: [
          {
            id: 'l6',
            title: 'Server vs Client Components',
            type: 'video',
            duration: 20,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
            isFree: false,
          }
        ]
      }
    ]
  },
];

