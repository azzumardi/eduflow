'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterInput } from '@/lib/validations/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations('auth');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard/student';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true);
    setError(null);

    // Dummy register - in production, call API to create user
    // For demo, immediately log in the user using Credentials after clicking register
    const result = await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      setError(t('errors.invalidCredentials'));
      setLoading(false);
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl });
  };

  return (
    <Card className="w-full max-w-md border-gray-100 shadow-xl rounded-3xl p-4 bg-white/80 backdrop-blur-md">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-bold text-indigo-950">{t('register.title')}</CardTitle>
        <CardDescription className="text-gray-500">{t('register.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <div className="p-3.5 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl font-medium">
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-semibold text-gray-700">
              {t('register.name')}
            </label>
            <Input
              id="name"
              placeholder={t('register.namePlaceholder')}
              className="rounded-xl border-gray-200 focus-visible:ring-purple-600"
              {...register('name')}
            />
            {errors.name && (
              <p className="text-sm text-red-500 font-medium">{t('errors.fields.nameMin')}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-gray-700">
              {t('register.email')}
            </label>
            <Input
              id="email"
              type="email"
              placeholder={t('register.emailPlaceholder')}
              className="rounded-xl border-gray-200 focus-visible:ring-purple-600"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm text-red-500 font-medium">{t('errors.fields.emailInvalid')}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold text-gray-700">
              {t('register.password')}
            </label>
            <Input
              id="password"
              type="password"
              placeholder={t('register.passwordPlaceholder')}
              className="rounded-xl border-gray-200 focus-visible:ring-purple-600"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-sm text-red-500 font-medium">{t('errors.fields.passwordMin')}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">
              {t('register.confirmPassword')}
            </label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder={t('register.confirmPasswordPlaceholder')}
              className="rounded-xl border-gray-200 focus-visible:ring-purple-600"
              {...register('confirmPassword')}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500 font-medium">{t('errors.fields.passwordsMismatch')}</p>
            )}
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-xl py-6 font-bold" disabled={loading}>
            {loading ? t('errors.loading') : t('register.submit')}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-400 font-semibold">Atau</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleGoogleSignIn}
          className="w-full border-gray-200 hover:bg-gray-50 rounded-xl py-6 font-semibold text-gray-700 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          {t('register.googleButton')}
        </Button>

        <div className="text-center text-sm">
          <span className="text-gray-500">{t('register.hasAccount')} </span>
          <Link href="/auth/login" className="text-purple-600 font-bold hover:underline">
            {t('register.login')}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
