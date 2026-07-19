'use client';

import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Navbar() {
  const t = useTranslations('landing.navbar');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-purple-600">
          EduFlow<span className="text-gray-900">.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          <NavLink label={t('courses')} hasDropdown />
          <NavLink label={t('teachers')} hasDropdown />
          <NavLink label={t('offers')} hasDropdown />
          <NavLink label={t('contact')} />
        </div>

        <div className="flex items-center gap-4">
          <Link href="/auth/login">
            <Button variant="ghost" className="text-purple-600 font-semibold hidden sm:inline-flex">
              {t('signIn')}
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6 py-5">
              {t('freeTrial')}
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ label, hasDropdown }: { label: string; hasDropdown?: boolean }) {
  return (
    <Link href="#" className="text-[15px] font-medium text-gray-700 hover:text-purple-600 flex items-center gap-1 transition-colors group">
      {label}
      {hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-purple-600 transition-colors" />}
    </Link>
  );
}

