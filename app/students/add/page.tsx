"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AddStudent() {
  const [studentNumber, setStudentNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const saveStudent = async () => {
  const { error } = await supabase
    .from("students")
    .insert([
      {
        student_number: studentNumber,
        full_name: fullName,
        email: email,
        phone: phone,
        date_of_birth: dateOfBirth,
        department_id: 1,
      },
    ]);

  if (error) {
    alert(error.message);
  } else {
    alert("Student Added Successfully!");

    setStudentNumber("");
    setFullName("");
    setEmail("");
    setPhone("");
    setDateOfBirth("");
  }
};


  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm md:p-10">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Add Student
        </h1>
        <p className="mt-2 text-center text-sm text-gray-500">
          Fill in the details below to create a new student record.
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
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
          />

          <button
            type="button"
            onClick={saveStudent}
            className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Save Student
          </button>
        </form>
      </div>
    </div>
  );
}