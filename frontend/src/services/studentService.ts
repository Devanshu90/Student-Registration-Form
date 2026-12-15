import api from "./api";
import type { Student, RegistrationStatus } from "../types/student";

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}

export const studentService = {
  async getAllStudents(): Promise<Student[]> {
    const response = await api.get<ApiResponse<Student[]>>("/students");
    return response.data.data;
  },

  async getStudentById(id: string): Promise<Student> {
    const response = await api.get<ApiResponse<Student>>(`/students/${id}`);
    return response.data.data;
  },

  async updateStudent(
    id: string,
    studentData: Partial<Student>,
  ): Promise<Student> {
    const response = await api.put<ApiResponse<Student>>(
      `/students/${id}`,
      studentData,
    );

    return response.data.data;
  },

  async updateStudentStatus(
    id: string,
    status: RegistrationStatus,
  ): Promise<Student> {
    const response = await api.patch<ApiResponse<Student>>(
      `/students/${id}/status`,
      { status },
    );

    return response.data.data;
  },

  async deleteStudent(id: string): Promise<void> {
    await api.delete(`/students/${id}`);
  },
};