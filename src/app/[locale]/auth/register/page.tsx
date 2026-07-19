import { RegisterForm } from '@/components/auth/RegisterForm';
import { Suspense } from 'react';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Decorative Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-purple-950 via-indigo-950 to-purple-900 p-14 relative overflow-hidden">
        {/* Background decorative orbs */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 left-0 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="text-3xl font-extrabold text-white relative z-10">
          EduFlow<span className="text-purple-400">.</span>
        </div>

        {/* Center Content */}
        <div className="space-y-8 relative z-10">
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold text-white leading-tight">
              Mulai perjalanan<br />belajar Anda!
            </h1>
            <p className="text-purple-200 text-lg leading-relaxed max-w-xs">
              Bergabunglah dengan ribuan pelajar di EduFlow dan tingkatkan keahlian Anda bersama instruktur terbaik.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '10rb+', label: 'Siswa Aktif' },
              { value: '50+', label: 'Kursus Tersedia' },
              { value: '98%', label: 'Tingkat Kepuasan' },
              { value: '24/7', label: 'Akses Belajar' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-2xl font-extrabold text-white">{stat.value}</p>
                <p className="text-purple-300 text-xs font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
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
            <RegisterForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

