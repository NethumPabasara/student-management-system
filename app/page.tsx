import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-8 md:p-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 text-center">
          Student Management System
        </h1>

        <p className="mt-4 text-lg text-gray-600 text-center">
          Manage students and departments easily with Next.js and Supabase.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-800">Students</h2>
            <p className="mt-2 text-gray-600">
              View, add, edit, and delete student records.
            </p>
            <Link
              href="/students"
              className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              View Students
            </Link>
          </div>

          <div className="border rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-800">Departments</h2>
            <p className="mt-2 text-gray-600">
              Manage academic departments and faculty information.
            </p>
            <Link
              href="/departments"
              className="mt-6 inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              View Departments
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}