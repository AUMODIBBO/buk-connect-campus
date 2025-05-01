
import { Course } from "@/types";

export const mockCourses: Course[] = [
  {
    id: "c1",
    title: "Introduction to Computer Science",
    code: "CIT101",
    teacher: "Dr. Ahmad Bello",
    credits: 3,
    description: "An introductory course covering the basic principles of computer science and programming.",
    schedule: "Mon, Wed 10:00 AM - 11:30 AM",
    location: "Computer Lab 1",
    units: 3,
    department: "Computer Science",
    level: "100",
    semester: "First"
  },
  {
    id: "c2",
    title: "Advanced Mathematics",
    code: "MTH201",
    teacher: "Prof. Fatima Ibrahim",
    credits: 4,
    description: "This course covers advanced mathematical concepts including calculus, differential equations, and linear algebra.",
    schedule: "Tue, Thu 1:00 PM - 2:30 PM",
    location: "Lecture Hall B",
    units: 4,
    department: "Mathematics",
    level: "200",
    semester: "First"
  },
  {
    id: "c3",
    title: "Biology for Computer Scientists",
    code: "BIO150",
    teacher: "Dr. Musa Abubakar",
    credits: 3,
    description: "This course introduces biological concepts relevant to computer science, including bioinformatics and computational biology.",
    schedule: "Fri 9:00 AM - 12:00 PM",
    location: "Science Complex, Room 105",
    units: 3,
    department: "Biology",
    level: "100",
    semester: "Second"
  }
];
