
import type { Request, Response, NextFunction } from "express";

import { StudentService } from "../services/StudentService.js";

import type {
    CreateStudentInput,
    UpdateStudentInput,
    UpdateStudentStatusInput
} from "../validators/studentValidator.js";

export class StudentController {
    constructor(
        private readonly studentService: StudentService
    ) {}

    private getStudentId(req: Request): string {
        const id = req.params.id;

        if (typeof id !== "string" || !id.trim()) {
            throw new Error("Invalid student ID");
        }

        return id;
    }

    registerStudent = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const data = req.body as CreateStudentInput;
            const student = await this.studentService.registerStudent(data);

            res.status(201).json({
                success: true,
                message: "Student registered successfully",
                data: student.toObject()
            });
        } catch (error) {
            next(error);
        }
    };

    getAllStudents = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const students = await this.studentService.getAllStudents();

            res.status(200).json({
                success: true,
                count: students.length,
                data: students.map(student => student.toObject())
            });
        } catch (error) {
            next(error);
        }
    };

    getStudentById = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const student = await this.studentService.getStudentById(
                this.getStudentId(req)
            );

            res.status(200).json({
                success: true,
                data: student.toObject()
            });
        } catch (error) {
            next(error);
        }
    };

    updateStudent = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const data = req.body as UpdateStudentInput;

            const student = await this.studentService.updateStudent(
                this.getStudentId(req),
                data
            );

            res.status(200).json({
                success: true,
                message: "Student updated successfully",
                data: student?.toObject()
            });
        } catch (error) {
            next(error);
        }
    };

    updateStudentStatus = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const data = req.body as UpdateStudentStatusInput;

            const student = await this.studentService.updateStudentStatus(
                this.getStudentId(req),
                data.status
            );

            res.status(200).json({
                success: true,
                message: "Student status updated successfully",
                data: student?.toObject()
            });
        } catch (error) {
            next(error);
        }
    };

    deleteStudent = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const result = await this.studentService.deleteStudent(
                this.getStudentId(req)
            );

            res.status(200).json({
                success: true,
                ...result
            });
        } catch (error) {
            next(error);
        }
    };
}
