"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EditDepartmentPage() {
  const params = useParams();
  const router = useRouter();

  const departmentIdParam = Array.isArray(params.id) ? params.id[0] : params.id;
  const departmentId = Number(departmentIdParam);

  const [departmentName, setDepartmentName] = useState("");
  const [faculty, setFaculty] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDepartment = async () => {
    if (!departmentIdParam) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("id", departmentId)
      .single();

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    if (data) {
      setDepartmentName(data.department_name || "");
      setFaculty(data.faculty || "");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadDepartment();
  }, [departmentIdParam]);

  const updateDepartment = async () => {
    if (!departmentIdParam || Number.isNaN(departmentId)) {
      alert("Invalid department id.");
      return;
    }

    const { error } = await supabase
      .from("departments")
      .update({
        department_name: departmentName,
        faculty: faculty,
      })
      .eq("id", departmentId);

    if (error) {
      alert(error.message);
    } else {
      alert("Department Updated Successfully!");
      router.push("/departments");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-10">
        <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-3xl font-bold text-center text-gray-800">Edit Department</h1>
          <p className="mt-3 text-center text-sm text-gray-500">Loading department details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm md:p-10">
        <h1 className="text-3xl font-bold text-center text-gray-800">Edit Department</h1>
        <p className="mt-2 text-center text-sm text-gray-500">
          Update the department information below.
        </p>

        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Department Name"
            value={departmentName}
            onChange={(e) => setDepartmentName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Faculty"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <button
            type="button"
            onClick={updateDepartment}
            className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Update Department
          </button>
        </form>
      </div>
    </div>
  );
}
