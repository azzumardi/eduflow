import { Metadata } from 'next';
import { courses } from '@/lib/dummyData';
import { CourseCard } from '@/components/ui/CourseCard';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { SearchBar } from '@/components/ui/SearchBar';
import { FilterSidebar } from '@/components/ui/FilterSidebar';
import { Pagination } from '@/components/ui/Pagination';

export const metadata: Metadata = {
  title: 'Katalog Kursus - EduFlow',
  description: 'Jelajahi kursus dari pemula sampai expert.',
};

export const revalidate = 60;

export default async function Catalog(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  
  const query = (typeof searchParams.q === 'string' ? searchParams.q : '').toLowerCase();
  const category = (typeof searchParams.cat === 'string' ? searchParams.cat : '').toLowerCase();
  const level = (typeof searchParams.level === 'string' ? searchParams.level : '').toLowerCase();
  const price = typeof searchParams.price === 'string' ? searchParams.price : '';

  const filtered = courses.filter((c) => {
    const matchesQuery = !query || c.title.toLowerCase().includes(query);
    const matchesCat = !category || c.category.toLowerCase() === category;
    const matchesLevel = !level || c.level.toLowerCase() === level;
    const matchesPrice =
      !price ||
      (price === 'free' && c.price === 0) ||
      (price === 'paid' && c.price > 0);
    return matchesQuery && matchesCat && matchesLevel && matchesPrice;
  });

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-6 min-h-[60vh]">
        <h1 className="text-3xl font-bold mb-6">Katalog Kursus</h1>
        <div className="flex flex-col md:flex-row gap-8">
          <FilterSidebar />
          <div className="flex-1">
            <div className="mb-6">
              <SearchBar />
            </div>
            {filtered.length === 0 ? (
              <p className="text-center text-muted-foreground mt-12">Tidak ada kursus yang cocok.</p>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((c) => (
                    <a key={c.id} href={`/courses/${c.slug}`} className="block h-full">
                      <CourseCard course={c} />
                    </a>
                  ))}
                </div>
                <Pagination />
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
