import { AppError } from "../middlewares/errorMiddleware.js";
import { randomUUID } from "node:crypto";

import {
    Student,
    type StudentData,
    type RegistrationStatus
} from "../domain/Student.js";

export class StudentRepository {
    private students: Student[] = [];

    async create(
        data: Omit<StudentData, "id" | "status" | "createdAt" | "updatedAt">
        ): Promise<Student> {

        // Check if phone number already exists
        const existingStudent = this.students.find(
            (student) => student.getPhone() === data.phone
        );

        if (existingStudent) {
            throw new AppError(
            "This phone number is already registered. Please use another number.",
            409
            );
        }

        const now = new Date();

        const student = new Student({
            ...data,
            id: randomUUID(),
            status: "pending",
            createdAt: now,
            updatedAt: now
        });

        this.students.push(student);

        return student;
    }

    async findAll(): Promise<Student[]> {
        return [...this.students];
    }

    async findById(id: string): Promise<Student | null> {
        return this.students.find(
            student => student.getId() === id
        ) ?? null;
    }

    async findByEmail(email: string): Promise<Student | null> {
        return this.students.find(
            student => student.getEmail() === email.toLowerCase()
        ) ?? null;
    }

    async findByPhone(phone: string): Promise<Student | null> {
        return this.students.find(
            student => student.getPhone() === phone
        ) ?? null;
    }

    async update(
        id: string,
        data: Partial<
            Omit<StudentData, "id" | "status" | "createdAt" | "updatedAt">
        >
        ): Promise<Student | null> {

        const student = await this.findById(id);

        if (!student) {
            return null;
        }

        // Check duplicate phone number during update
        if (data.phone !== undefined) {
            const existingStudent = await this.findByPhone(data.phone);

            if (
            existingStudent &&
            existingStudent.getId() !== id
            ) {
            throw new Error(
                "This phone number is already registered. Please use another number."
            );
            }
        }

        student.updateDetails(data);

        return student;
    }

    async updateStatus(
        id: string,
        status: RegistrationStatus
    ): Promise<Student | null> {
        const student = await this.findById(id);

        if (!student) {
            return null;
        }

        student.updateStatus(status);

        return student;
    }

    async delete(id: string): Promise<boolean> {
        const index = this.students.findIndex(
            student => student.getId() === id
        );

        if (index === -1) {
            return false;
        }

        this.students.splice(index, 1);

        return true;
    }
}
