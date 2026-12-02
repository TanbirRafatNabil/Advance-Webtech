import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Offered Courses</h1>
      <table className="w-full border-collapse bg-white text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Credits</th>
            <th className="border p-2">Prerequisite</th>
            <th className="border p-2">Seats</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => {
            const full = c.enrolled >= MAX_SEATS;
            return (
              <tr key={c.code}>
                <td className="border p-2">
                  <Link
                    className="text-blue-700 underline"
                    href={`/registration/courses/${c.code.replace(" ", "-")}`}
                  >
                    {c.code}
                  </Link>
                </td>
                <td className="border p-2">{c.name}</td>
                <td className="border p-2">{c.credits}</td>
                <td className="border p-2">{c.prereq.length ? c.prereq.join(", ") : "None"}</td>
                <td className="border p-2">{c.enrolled} / {MAX_SEATS}</td>
                <td className="border p-2">
                  {full ? (
                    <span className="font-bold text-red-600">FULL</span>
                  ) : (
                    <span className="text-green-700">{MAX_SEATS - c.enrolled} seats left</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
