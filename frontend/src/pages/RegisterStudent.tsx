import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  MapPin,
  ArrowLeft,
  UserPlus,
  Loader2,
  CheckCircle,
} from "lucide-react";

import api from "../services/api";

interface StudentFormData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  course: string;
  address: string;
}

const initialFormData: StudentFormData = {
  fullName: "",
  email: "",
  phone: "",
  age: "",
  course: "",
  address: "",
};

const courses = [
  "Computer Science",
  "Information Technology",
  "Artificial Intelligence",
  "Data Science",
  "Electronics Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Other",
];

function RegisterStudent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<StudentFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    setLoading(true);

    try {
      await api.post("/students", {
        ...formData,
        age: Number(formData.age),
      });

      setSuccess("Student registered successfully!");

      setFormData(initialFormData);

      setTimeout(() => {
        navigate("/students");
      }, 1200);
    } catch (err: unknown) {
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err
      ) {
        const response = (
          err as {
            response?: {
              data?: {
                message?: string;
                errors?: { message?: string }[];
              };
            };
          }
        ).response;

        setError(
          response?.data?.message ||
            response?.data?.errors?.[0]?.message ||
            "Unable to register student. Please check your details.",
        );
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Heading */}
      <div>
        <button
          onClick={() => navigate("/")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <h1 className="text-2xl font-bold text-slate-900">
          Register New Student
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Enter the student's details to create a new registration.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 p-6">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <UserPlus size={23} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">
              Student Information
            </h2>
            <p className="text-xs text-slate-500">
              Fields marked with * are required.
            </p>
          </div>
        </div>

        <div className="space-y-6 p-6">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full Name *
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter student's full name"
                value={formData.fullName}
                onChange={handleChange}
                required
                minLength={3}
                maxLength={100}
                className={inputClass}
              />
            </div>
          </div>

          {/* Email and Phone */}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address *
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number *
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  maxLength={10}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Age and Course */}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="age" className={labelClass}>
                Age *
              </label>

              <div className="relative">
                <Calendar
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="Enter age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min={16}
                  max={100}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="course" className={labelClass}>
                Course *
              </label>

              <div className="relative">
                <BookOpen
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">Select a course</option>

                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className={labelClass}>
              Address *
            </label>

            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <textarea
                id="address"
                name="address"
                placeholder="Enter complete residential address"
                value={formData.address}
                onChange={handleChange}
                required
                minLength={5}
                maxLength={300}
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          {/* Feedback */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
            >
              <CheckCircle size={18} />
              {success}
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 bg-slate-50 p-6 sm:flex-row">
          <button
            type="button"
            onClick={() => setFormData(initialFormData)}
            disabled={loading}
            className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
          >
            Reset Form
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Registering...
              </>
            ) : (
              <>
                <UserPlus size={18} />
                Register Student
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterStudent;