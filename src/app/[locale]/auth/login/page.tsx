import { LoginForm } from '@/components/auth/LoginForm';
import { Suspense } from 'react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Decorative Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-indigo-950 via-purple-950 to-indigo-900 p-14 relative overflow-hidden">
        {/* Background decorative orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="text-3xl font-extrabold text-white relative z-10">
          EduFlow<span className="text-purple-400">.</span>
        </div>

        {/* Center Content */}
        <div className="space-y-8 relative z-10">
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold text-white leading-tight">
              Selamat datang<br />kembali!
            </h1>
            <p className="text-purple-200 text-lg leading-relaxed max-w-xs">
              Masuk ke akun Anda dan lanjutkan perjalanan belajar Anda bersama ribuan siswa di EduFlow.
            </p>
          </div>

          {/* Feature bullets */}
          <ul className="space-y-3">
            {[
              '✅ Akses ribuan kursus berkualitas',
              '📈 Lacak progress belajar Anda',
              '🎓 Dapatkan sertifikat penyelesaian',
            ].map((item) => (
              <li key={item} className="text-purple-200 flex items-center gap-2 text-sm font-medium">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p className="text-purple-400/60 text-xs relative z-10">
          © 2024 EduFlow. Hak cipta dilindungi.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center bg-gray-50/50 p-6">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile Logo */}
          <div className="lg:hidden text-2xl font-extrabold text-purple-600 text-center">
            EduFlow<span className="text-gray-900">.</span>
          </div>
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

