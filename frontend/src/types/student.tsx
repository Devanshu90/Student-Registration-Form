export type RegistrationStatus = "pending" | "approved" | "rejected";

export interface Student {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  age: number;
  course: string;
  address: string;
  status: RegistrationStatus;
  createdAt: string;
  updatedAt: string;
}