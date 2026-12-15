import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  Clock,
  UserX,
  Search,
  ArrowUpRight,
  MoreHorizontal,
  RefreshCw,
} from "lucide-react";

import { studentService } from "../services/studentService";
import type { Student, RegistrationStatus } from "../types/student";

const statusStyles: Record<RegistrationStatus, string> = {
  approved: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
};

function Dashboard() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async (initial = false) => {
    if (initial) setLoading(true);
    else setRefreshing(true);
    setError(null);
    try {
      const data = await studentService.getAllStudents();
      setStudents(data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
      setError("Failed to load registered students. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    // Ignore responses after unmount, including React Strict Mode cleanup.
    let active = true;
    studentService.getAllStudents()
      .then((data) => {
        if (active) {
          setStudents(data);
          setError(null);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch students:", err);
        if (active) setError("Failed to load registered students. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const stats = [
    { title: "Total Students", value: students.length, icon: Users, color: "bg-blue-50 text-blue-600" },
    { title: "Approved", value: students.filter((s) => s.status === "approved").length, icon: UserCheck, color: "bg-green-50 text-green-600" },
    { title: "Pending", value: students.filter((s) => s.status === "pending").length, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { title: "Rejected", value: students.filter((s) => s.status === "rejected").length, icon: UserX, color: "bg-red-50 text-red-600" },
  ];

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return students
      .filter((student) =>
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query)
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [search, students]);

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-slate-500">Here's what's happening with your student registrations.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-500">
            Academic Year <span className="font-semibold text-slate-800">2026–27</span>
          </div>
          <button
            type="button"
            onClick={() => void fetchStudents()}
            disabled={loading || refreshing}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button type="button" onClick={() => void fetchStudents()} className="font-semibold underline">Try Again</button>
        </div>
      )}

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}><Icon size={22} /></div>
                <ArrowUpRight size={19} className="text-slate-400" />
              </div>
              <p className="mt-5 text-sm font-medium text-slate-500">{stat.title}</p>
              <h2 className="mt-1 text-3xl font-bold text-slate-900">{loading ? "..." : stat.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Registration table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Registrations</h2>
            <p className="mt-1 text-sm text-slate-500">Overview of recently registered students.</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              type="text"
              aria-label="Search students"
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
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">Loading registered students...</td></tr>
              ) : (
                <>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="transition hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                            {student.fullName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{student.fullName}</p>
                            <p className="text-xs text-slate-500">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{student.course}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{student.phone}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(student.createdAt).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[student.status] ?? "bg-slate-100 text-slate-600"}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button type="button" aria-label={`More actions for ${student.fullName}`} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                          <MoreHorizontal size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!error && filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-10 text-center text-sm text-slate-500">
                        {search ? "No students match your search." : "No students registered yet."}
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
          {loading ? "Loading students..." : `Showing ${filteredStudents.length} of ${students.length} students`}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
