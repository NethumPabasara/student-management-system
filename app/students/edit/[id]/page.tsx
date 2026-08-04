"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EditStudentPage() {
  const params = useParams();
  const router = useRouter();

  const studentIdParam = Array.isArray(params.id) ? params.id[0] : params.id;
  const studentId = Number(studentIdParam);

  const [studentNumber, setStudentNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [loading, setLoading] = useState(true);

  const loadStudent = async () => {
    if (!studentIdParam) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("id", studentId)
      .single();

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    if (data) {
      setStudentNumber(data.student_number || "");
      setFullName(data.full_name || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setDateOfBirth(data.date_of_birth || "");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadStudent();
  }, [studentIdParam]);

  const updateStudent = async () => {
    if (!studentIdParam || Number.isNaN(studentId)) {
      alert("Invalid student id.");
      return;
    }

    const { error } = await supabase
      .from("students")
      .update({
        student_number: studentNumber,
        full_name: fullName,
        email: email,
        phone: phone,
        date_of_birth: dateOfBirth,
        department_id: 1,
      })
      .eq("id", studentId);

    if (error) {
      alert(error.message);
    } else {
      alert("Student Updated Successfully!");
      router.push("/students");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-10">
        <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-3xl font-bold text-center text-gray-800">Edit Student</h1>
          <p className="mt-3 text-center text-sm text-gray-500">Loading student details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm md:p-10">
        <h1 className="text-3xl font-bold text-center text-gray-800">Edit Student</h1>
        <p className="mt-2 text-center text-sm text-gray-500">
          Update the details below for this student.
        </p>

        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Student Number"
            value={studentNumber}
            onChange={(e) => setStudentNumber(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />

          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <button
            type="button"
            onClick={updateStudent}
            className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Update Student
          </button>
        </form>
      </div>
    </div>
  );
}
