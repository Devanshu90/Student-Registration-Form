
import { Router } from "express";
import { ZodError, type ZodType } from "zod";

import { StudentRepository } from "../repositories/StudentRepository.js";
import { StudentService } from "../services/StudentService.js";
import { StudentController } from "../controllers/StudentController.js";

import {
    createStudentSchema,
    updateStudentSchema,
    updateStudentStatusSchema
} from "../validators/studentValidator.js";

import type { Request, Response, NextFunction } from "express";

const router = Router();

// Dependency Injection
const studentRepository = new StudentRepository();
const studentService = new StudentService(studentRepository);
const studentController = new StudentController(studentService);

// Validation Middleware
const validate = (schema: ZodType) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            next(new ZodError(result.error.issues));
            return;
        }

        req.body = result.data;
        next();
    };
};

// REST API Routes

router.post(
    "/",
    validate(createStudentSchema),
    studentController.registerStudent
);

router.get(
    "/",
    studentController.getAllStudents
);

router.get(
    "/:id",
    studentController.getStudentById
);

router.put(
    "/:id",
    validate(updateStudentSchema),
    studentController.updateStudent
);

router.patch(
    "/:id/status",
    validate(updateStudentStatusSchema),
    studentController.updateStudentStatus
);

router.delete(
    "/:id",
    studentController.deleteStudent
);

export default router;
