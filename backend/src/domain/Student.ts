
export type RegistrationStatus = "pending" | "approved" | "rejected";

export interface StudentData {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    age: number;
    course: string;
    address: string;
    status: RegistrationStatus;
    createdAt: Date;
    updatedAt: Date;
}

export class Student {
    private id: string;
    private fullName: string;
    private email: string;
    private phone: string;
    private age: number;
    private course: string;
    private address: string;
    private status: RegistrationStatus;
    private createdAt: Date;
    private updatedAt: Date;

    constructor(data: StudentData) {
        if (!data.fullName.trim()) {
            throw new Error("Student name is required");
        }

        if (!data.email.trim()) {
            throw new Error("Email is required");
        }
        if (!data.phone.trim()) {
            throw new Error("Phone number is required");
        }

        if (data.age < 1 || data.age > 100) {
            throw new Error("Invalid student age");
        }

        this.id = data.id;
        this.fullName = data.fullName.trim();
        this.email = data.email.trim().toLowerCase();
        this.phone = data.phone;
        this.age = data.age;
        this.course = data.course;
        this.address = data.address;
        this.status = data.status;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }

    getId(): string {
        return this.id;
    }

    getEmail(): string {
        return this.email;
    }

    getPhone(): string {
        return this.phone;
    }

    getStatus(): RegistrationStatus {
        return this.status;
    }

    updateStatus(status: RegistrationStatus): void {
        this.status = status;
        this.updatedAt = new Date();
    }

    updateDetails(data: Partial<Omit<StudentData, "id" | "status" | "createdAt" | "updatedAt">>): void {
        if (data.fullName !== undefined) {
            if (!data.fullName.trim()) {
                throw new Error("Student name cannot be empty");
            }
            this.fullName = data.fullName.trim();
        }

        if (data.email !== undefined) {
            if (!data.email.trim()) {
                throw new Error("Email cannot be empty");
            }
            this.email = data.email.trim().toLowerCase();
        }

        if (data.phone !== undefined) {
        if (!/^[6-9]\d{9}$/.test(data.phone)) {
            throw new Error("Enter a valid 10-digit Indian mobile number");
        }

        this.phone = data.phone;
        }
        if (data.age !== undefined) {
            if (data.age < 1 || data.age > 100) {
                throw new Error("Invalid student age");
            }
            this.age = data.age;
        }
        if (data.course !== undefined) this.course = data.course;
        if (data.address !== undefined) this.address = data.address;

        this.updatedAt = new Date();
    }

    toObject(): StudentData {
        return {
            id: this.id,
            fullName: this.fullName,
            email: this.email,
            phone: this.phone,
            age: this.age,
            course: this.course,
            address: this.address,
            status: this.status,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}
