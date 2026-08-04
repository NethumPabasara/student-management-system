"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AddDepartment() {
  const [departmentName, setDepartmentName] = useState("");
  const [faculty, setFaculty] = useState("");

  const saveDepartment = async () => {
    const { error } = await supabase.from("departments").insert([
      {
        department_name: departmentName,
        faculty: faculty,
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Department Added Successfully!");
      setDepartmentName("");
      setFaculty("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm md:p-10">
        <h1 className="text-3xl font-bold text-center text-gray-800">Add Department</h1>
        <p className="mt-2 text-center text-sm text-gray-500">
          Create a new department with the details below.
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
            onClick={saveDepartment}
            className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Save Department
          </button>
        </form>
      </div>
    </div>
  );
}
