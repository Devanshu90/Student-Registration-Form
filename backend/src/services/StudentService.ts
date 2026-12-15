
import { StudentRepository } from "../repositories/StudentRepository.js";

import type {
    StudentData,
    RegistrationStatus
} from "../domain/Student.js";

export class StudentService {
    constructor(
        private readonly studentRepository: StudentRepository
    ) {}

    async registerStudent(
        data: Omit<StudentData, "id" | "status" | "createdAt" | "updatedAt">
    ) {
        const existingStudent =
            await this.studentRepository.findByEmail(data.email);

        if (existingStudent) {
            throw new Error("A student with this email already exists");
        }

        return this.studentRepository.create(data);
    }

    async getAllStudents() {
        return this.studentRepository.findAll();
    }

    async getStudentById(id: string) {
        const student = await this.studentRepository.findById(id);

        if (!student) {
            throw new Error("Student not found");
        }

        return student;
    }

    async updateStudent(
        id: string,
        data: Partial<Omit<StudentData, "id" | "status" | "createdAt" | "updatedAt">>
    ) {
        const student = await this.studentRepository.findById(id);

        if (!student) {
            throw new Error("Student not found");
        }

        if (data.email) {
            const existingStudent =
                await this.studentRepository.findByEmail(data.email);

            if (
                existingStudent &&
                existingStudent.getId() !== id
            ) {
                throw new Error("Email is already used by another student");
            }
        }

        return this.studentRepository.update(id, data);
    }

    async updateStudentStatus(
        id: string,
        status: RegistrationStatus
    ) {
        const student = await this.studentRepository.findById(id);

        if (!student) {
            throw new Error("Student not found");
        }

        return this.studentRepository.updateStatus(id, status);
    }

    async deleteStudent(id: string) {
        const deleted = await this.studentRepository.delete(id);

        if (!deleted) {
            throw new Error("Student not found");
        }

        return {
            message: "Student deleted successfully"
        };
    }
}
