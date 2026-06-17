import { LogoutButton } from '@/components/auth/LogoutButton';

export default function StudentDashboard() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <LogoutButton />
      </div>
      <p>Selamat datang di dashboard belajar Anda.</p>
    </div>
  );
}
