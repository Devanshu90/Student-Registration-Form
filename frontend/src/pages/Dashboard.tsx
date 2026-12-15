import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  Clock,
  UserX,
  Search,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";

import { mockStudents } from "../data/mockStudents";
import type { RegistrationStatus } from "../types/student";

const statusStyles: Record<RegistrationStatus, string> = {
  approved: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
};

function Dashboard() {
  const [search, setSearch] = useState("");

  const stats = [
    {
      title: "Total Students",
      value: mockStudents.length,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Approved",
      value: mockStudents.filter((s) => s.status === "approved").length,
      icon: UserCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending",
      value: mockStudents.filter((s) => s.status === "pending").length,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Rejected",
      value: mockStudents.filter((s) => s.status === "rejected").length,
      icon: UserX,
      color: "bg-red-50 text-red-600",
    },
  ];

  const filteredStudents = useMemo(() => {
    return mockStudents.filter((student) => {
      const query = search.toLowerCase();

      return (
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query)
      );
    });
  }, [search]);

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your student registrations.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          Academic Year <span className="font-semibold text-slate-800">2026–27</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <ArrowUpRight size={19} className="text-slate-400" />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Student Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Registrations
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of recently registered students.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={17} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm outline-none sm:w-48"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-width-[750px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4 font-semibold">Student</th>
                <th className="px-6 py-4 font-semibold">Course</th>
                <th className="px-6 py-4 font-semibold">Phone</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {student.fullName.charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {student.fullName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {student.course}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {student.phone}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(student.createdAt).toLocaleDateString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[student.status]}`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      aria-label={`More actions for ${student.fullName}`}
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
          Showing {filteredStudents.length} of {mockStudents.length} students
        </div>
      </section>
    </div>
  );
}

export default Dashboard;