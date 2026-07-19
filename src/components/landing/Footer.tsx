import { Globe, MessageCircle, Camera, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('landing.footer');

  return (
    <footer className="bg-indigo-950 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <Link href="/" className="text-2xl font-bold">
            EduFlow<span className="text-purple-400">.</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            {t('description')}
          </p>
          <div className="flex gap-4">
            <SocialIcon icon={Globe} />
            <SocialIcon icon={MessageCircle} />
            <SocialIcon icon={Camera} />
            <SocialIcon icon={Briefcase} />
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-8">{t('company.title')}</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><FooterLink label={t('company.about')} /></li>
            <li><FooterLink label={t('company.services')} /></li>
            <li><FooterLink label={t('company.community')} /></li>
            <li><FooterLink label={t('company.testimonials')} /></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-8">{t('support.title')}</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><FooterLink label={t('support.helpCenter')} /></li>
            <li><FooterLink label={t('support.tweetUs')} /></li>
            <li><FooterLink label={t('support.webinars')} /></li>
            <li><FooterLink label={t('support.feedback')} /></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-8">{t('links.title')}</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><FooterLink label={t('links.courses')} /></li>
            <li><FooterLink label={t('links.becomeTeacher')} /></li>
            <li><FooterLink label={t('links.services')} /></li>
            <li><FooterLink label={t('links.allInOne')} /></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 text-center text-gray-500 text-xs">
        {t('copyright')}
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon }: { icon: typeof Globe }) {
  return (
    <Link href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-purple-600 hover:border-purple-600 transition-all text-gray-400 hover:text-white">
      <Icon className="w-5 h-5" />
    </Link>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <Link href="#" className="hover:text-purple-400 transition-colors">
      {label}
    </Link>
  );
}
