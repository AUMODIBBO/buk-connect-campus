
import { Student } from "@/types";

export const mockStudents: Student[] = [
  {
    id: "s1",
    name: "Ibrahim Musa",
    email: "ibrahim.musa@example.com",
    studentId: "BUK/CSC/2022/001",
    department: "Computer Science",
    level: "200 Level",
    avatar: "",
    enrollmentDate: "2022-09-15",
    courses: ["CIT101", "MTH201", "BIO150"],
    addressInfo: {
      address: "123 University Road",
      city: "Kano",
      state: "Kano State",
      zipCode: "700001",
      country: "Nigeria"
    }
  },
  {
    id: "s2",
    name: "Aisha Mohammed",
    email: "aisha.mohammed@example.com",
    studentId: "BUK/ENG/2021/045",
    department: "Engineering",
    level: "300 Level",
    avatar: "",
    enrollmentDate: "2021-09-10",
    courses: ["ENG301", "PHY202", "MTH201"],
    addressInfo: {
      address: "45 Ibrahim Taiwo Road",
      city: "Kano",
      state: "Kano State",
      zipCode: "700241",
      country: "Nigeria"
    }
  },
  {
    id: "s3",
    name: "David Okonkwo",
    email: "david.okonkwo@example.com",
    studentId: "BUK/MED/2020/112",
    department: "Medicine",
    level: "400 Level",
    avatar: "",
    enrollmentDate: "2020-08-25",
    courses: ["MED401", "BIO305", "CHM302"],
    addressInfo: {
      address: "78 Zoo Road",
      city: "Kano",
      state: "Kano State",
      zipCode: "700212",
      country: "Nigeria"
    }
  }
];
