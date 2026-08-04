"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Department {
  id: number;
  department_name: string;
  faculty: string;
  created_at: string;
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDepartments = async () => {
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error(error);
      alert(error.message);
    } else {
      setDepartments(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const deleteDepartment = async (id: number) => {
    const confirmDelete = confirm("Delete this department?");

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("departments")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      alert("Department deleted successfully!");
      loadDepartments();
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
            <h1 className="text-3xl font-bold text-gray-800">Departments</h1>
            <p className="mt-1 text-sm text-gray-500">
              Keep your departments organized and easy to manage.
            </p>
          </div>

          <Link
            href="/departments/add"
            className="inline-flex items-center justify-center bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-700"
          >
            + Add Department
          </Link>
        </div>

        <div className="space-y-4">
          {departments.length === 0 ? (
            <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
              No departments found yet.
            </div>
          ) : (
            departments.map((department) => (
              <div
                key={department.id}
                className="flex flex-col gap-4 rounded-lg border border-gray-200 p-5 shadow-sm md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {department.department_name}
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">{department.faculty}</p>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/departments/edit/${department.id}`}
                    className="rounded-lg bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteDepartment(department.id)}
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
