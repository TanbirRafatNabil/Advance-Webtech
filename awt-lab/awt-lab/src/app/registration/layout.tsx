import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  const linkClass = "px-3 py-1 rounded hover:bg-blue-700";
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="flex gap-4 bg-blue-900 p-3 text-white">
        <Link href="/registration" className={linkClass}>Home</Link>
        <Link href="/registration/courses" className={linkClass}>Courses</Link>
        <Link href="/registration/register" className={linkClass}>Register</Link>
        <Link href="/registration/courses/CSC-2211" className={linkClass}>Course Detail</Link>
      </nav>
      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </div>
  );
}
