import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Search,
  Users,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  Pencil,
  X,
  Loader2,
  Filter,
} from "lucide-react";

import { studentService } from "../services/studentService";

import type {
  Student,
  RegistrationStatus,
} from "../types/student";

const statusStyles: Record<RegistrationStatus, string> = {
  approved: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
};

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  age: "",
  course: "",
  address: "",
};

type FormData = typeof initialFormData;

function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [error, setError] = useState("");

  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);

  // Fetch students
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await studentService.getAllStudents();

      setStudents(data);
    } catch {
      setError("Unable to fetch students. Please check your backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchStudents();
  }, [fetchStudents]);

  // Search and filter
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || student.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  // Update student status
  const handleStatusChange = async (
    id: string,
    status: RegistrationStatus,
  ) => {
    try {
      setActionLoading(id);
      setError("");

      const updatedStudent = await studentService.updateStudentStatus(
        id,
        status,
      );

      setStudents((prev) =>
        prev.map((student) =>
          student.id === id ? updatedStudent : student,
        ),
      );
    } catch {
      setError("Unable to update registration status.");
    } finally {
      setActionLoading(null);
    }
  };

  // Delete student
  const handleDelete = async (student: Student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.fullName}'s registration?`,
    );

    if (!confirmed) return;

    try {
      setActionLoading(student.id);
      setError("");

      await studentService.deleteStudent(student.id);

      setStudents((prev) =>
        prev.filter((item) => item.id !== student.id),
      );
    } catch {
      setError("Unable to delete student.");
    } finally {
      setActionLoading(null);
    }
  };

  // Open edit modal
  const handleEdit = (student: Student) => {
    setEditingStudent(student);

    setFormData({
      fullName: student.fullName,
      email: student.email,
      phone: student.phone,
      age: String(student.age),
      course: student.course,
      address: student.address,
    });
  };

  // Update form fields
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save edited student
  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingStudent) return;

    try {
      setActionLoading(editingStudent.id);
      setError("");

      const updatedStudent = await studentService.updateStudent(
        editingStudent.id,
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          age: Number(formData.age),
          course: formData.course,
          address: formData.address,
        },
      );

      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id ? updatedStudent : student,
        ),
      );

      setEditingStudent(null);
    } catch {
      setError("Unable to update student details. Please check your inputs.");
    } finally {
      setActionLoading(null);
    }
  };

  // Statistics
  const stats = [
    {
      label: "Total Students",
      value: students.length,
      icon: Users,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Approved",
      value: students.filter((s) => s.status === "approved").length,
      icon: CheckCircle,
      color: "text-green-600 bg-green-50",
    },
    {
      label: "Pending",
      value: students.filter((s) => s.status === "pending").length,
      icon: Clock,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Rejected",
      value: students.filter((s) => s.status === "rejected").length,
      icon: XCircle,
      color: "text-red-600 bg-red-50",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            All Students
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage, review and update student registrations.
          </p>
        </div>

        <button
          onClick={fetchStudents}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className={`mb-4 inline-flex rounded-xl p-3 ${stat.color}`}>
                <Icon size={21} />
              </div>

              <p className="text-sm text-slate-500">{stat.label}</p>

              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}

          <button onClick={() => setError("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Students Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Search and Filters */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Student Directory
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {students.length} registered students
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
              <Search size={18} className="text-slate-400" />

              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-sm outline-none sm:w-52"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
              <Filter size={17} className="text-slate-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-sm text-slate-600 outline-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-width-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Course</th>
                <th className="px-5 py-4 font-semibold">Phone</th>
                <th className="px-5 py-4 font-semibold">Age</th>
                <th className="px-5 py-4 font-semibold">Registration</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <Loader2
                      size={25}
                      className="mx-auto animate-spin text-blue-600"
                    />

                    <p className="mt-3 text-sm text-slate-500">
                      Loading students...
                    </p>
                  </td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-16 text-center text-sm text-slate-500"
                  >
                    No students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                          {student.fullName.charAt(0).toUpperCase()}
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

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.course}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.phone}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.age}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {new Date(student.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${statusStyles[student.status]}`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        {student.status === "pending" && (
                          <>
                            <button
                              title="Approve"
                              disabled={actionLoading === student.id}
                              onClick={() =>
                                handleStatusChange(student.id, "approved")
                              }
                              className="rounded-lg p-2 text-green-600 transition hover:bg-green-50 disabled:opacity-40"
                            >
                              <CheckCircle size={18} />
                            </button>

                            <button
                              title="Reject"
                              disabled={actionLoading === student.id}
                              onClick={() =>
                                handleStatusChange(student.id, "rejected")
                              }
                              className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}

                        <button
                          title="Edit"
                          disabled={actionLoading === student.id}
                          onClick={() => handleEdit(student)}
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 disabled:opacity-40"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          title="Delete"
                          disabled={actionLoading === student.id}
                          onClick={() => handleDelete(student)}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                        >
                          {actionLoading === student.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </section>

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Edit Student
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update the student's registration details.
                </p>
              </div>

              <button
                onClick={() => setEditingStudent(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-5 p-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                  </label>

                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    minLength={3}
                    maxLength={100}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>

                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone
                  </label>

                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Age
                  </label>

                  <input
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    min={16}
                    max={100}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Course
                  </label>

                  <input
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={100}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    minLength={5}
                    maxLength={300}
                    rows={3}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  disabled={actionLoading === editingStudent.id}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={actionLoading === editingStudent.id}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {actionLoading === editingStudent.id && (
                    <Loader2 size={17} className="animate-spin" />
                  )}

                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;