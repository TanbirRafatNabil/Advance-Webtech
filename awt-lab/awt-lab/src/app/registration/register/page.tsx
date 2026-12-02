"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";

type Message = { text: string; type: "success" | "error" };

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td className="border p-2">{course.code}</td>
      <td className="border p-2">{course.name}</td>
      <td className="border p-2">{course.credits}</td>
      <td className="border p-2">{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
      <td className="border p-2">{course.enrolled} / {MAX_SEATS}</td>
      <td className="border p-2">
        {full ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td className="border p-2">
        <button
          onClick={() => onTake(course.code)}
          className="rounded bg-blue-700 px-3 py-1 text-white hover:bg-blue-800"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="rounded border bg-white p-4">
      <h2 className="mb-2 text-xl font-semibold">Registered Courses</h2>
      {registered.length === 0 ? (
        <p className="text-gray-500">No courses registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li key={c.code} className="flex items-center justify-between border-b pb-1">
              <span>{c.code} — {c.name} ({c.credits} cr)</span>
              <button
                onClick={() => onDrop(c.code)}
                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 font-bold">Total credits: {totalCredits} / {MAX_CREDITS}</p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // Success (immutable updates)
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Course Registration</h1>

      {message && (
        <div
          className={`rounded border p-3 font-semibold ${
            message.type === "success"
              ? "border-green-400 bg-green-100 text-green-800"
              : "border-red-400 bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />

      <table className="w-full border-collapse bg-white text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Credits</th>
            <th className="border p-2">Prerequisite</th>
            <th className="border p-2">Seats</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
