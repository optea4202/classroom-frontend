import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS-101",
    name: "Introduction to Computer Science",
    department: "CS",
    description: "A foundational course introducing the principles of computation, programming concepts, and basic software design methodologies.",
    CreateAt: "2026-06-01T09:00:00Z",
  },
  {
    id: 2,
    code: "MATH-201",
    name: "Linear Algebra & Calculus",
    department: "Math",
    description: "An in-depth study of vector spaces, linear transformations, matrices, eigenvalues, and their applications in multi-variable calculus.",
    CreateAt: "2026-06-01T10:00:00Z",
  },
  {
    id: 3,
    code: "ENG-102",
    name: "Academic Writing & Literature",
    department: "English",
    description: "Enhances critical reading and analytical writing skills through the exploration of classic and contemporary literature.",
    CreateAt: "2026-06-01T11:00:00Z",
  },
];
