import { notFound } from "next/navigation";
import Link from "next/link";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const full = course.enrolled >= MAX_SEATS;

  return (
    <div className="space-y-3 rounded border bg-white p-6">
      <h1 className="text-2xl font-bold">{course.code} — {course.name}</h1>
      <p><b>Credits:</b> {course.credits}</p>
      <p><b>Prerequisite:</b> {course.prereq.length ? course.prereq.join(", ") : "None"}</p>
      <p>
        <b>Seats:</b> {course.enrolled} / {MAX_SEATS}{" "}
        {full ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </p>
      <p className={missing ? "font-semibold text-red-600" : "font-semibold text-green-700"}>
        {missing ? `Not eligible: missing ${missing}` : "Eligible"}
      </p>
      <Link href="/registration/courses" className="text-blue-700 underline">
        ← Back to courses
      </Link>
    </div>
  );
}
