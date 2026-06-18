import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { PartnerLogos } from '@/components/landing/PartnerLogos';
import { SearchCourses } from '@/components/landing/SearchCourses';
import { Benefits } from '@/components/landing/Benefits';
import { PopularCourses } from '@/components/landing/PopularCourses';
import { BecomeInstructor } from '@/components/landing/BecomeInstructor';
import { Testimonials } from '@/components/landing/Testimonials';
import { Newsletter } from '@/components/landing/Newsletter';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <PartnerLogos />
      <SearchCourses />
      <Benefits />
      <PopularCourses />
      <BecomeInstructor />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
