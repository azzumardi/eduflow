import { LogoutButton } from '@/components/auth/LogoutButton';

export default function InstructorStudio() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Instructor Studio</h1>
        <LogoutButton />
      </div>
      <p>Kelola kursus dan materi Anda di sini.</p>
    </div>
  );
}
