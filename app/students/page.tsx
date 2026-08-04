"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Student {
  id: number;
  student_number: string;
  full_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  department_id: number;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  // Load students
  const loadStudents = async () => {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error(error);
      alert(error.message);
    } else {
      setStudents(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Delete student
  const deleteStudent = async (id: number) => {
    const confirmDelete = confirm("Delete this student?");

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      alert("Student deleted successfully!");
      loadStudents(); // Refresh the list
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 md:p-10">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800">Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow-sm md:p-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Students</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage student records from one place.
            </p>
          </div>

          <Link
            href="/students/add"
            className="inline-flex items-center justify-center bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-700"
          >
            + Add Student
          </Link>
        </div>

        <div className="space-y-4">
          {students.length === 0 ? (
            <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
              No students found yet.
            </div>
          ) : (
            students.map((student) => (
              <div
                key={student.id}
                className="flex flex-col gap-4 rounded-lg border border-gray-200 p-5 shadow-sm md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {student.full_name}
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">{student.student_number}</p>
                  <p className="text-sm text-gray-600">{student.email}</p>
                  <p className="text-sm text-gray-600">{student.phone}</p>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/students/edit/${student.id}`}
                    className="rounded-lg bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}