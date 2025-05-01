
import { Teacher } from "@/types";

export const mockTeachers: Teacher[] = [
  {
    id: "t1",
    name: "Dr. Ahmad Bello",
    email: "ahmad.bello@example.com",
    employeeId: "BUK/STAFF/CS/001",
    department: "Computer Science",
    title: "Associate Professor",
    avatar: "",
    joinDate: "2015-03-10",
    courses: ["CIT101", "CIT203", "CIT405"],
    contactInfo: {
      phone: "+234 802 123 4567",
      office: "Computer Science Building, Room 105"
    }
  },
  {
    id: "t2",
    name: "Prof. Fatima Ibrahim",
    email: "fatima.ibrahim@example.com",
    employeeId: "BUK/STAFF/MTH/023",
    department: "Mathematics",
    title: "Professor",
    avatar: "",
    joinDate: "2010-09-15",
    courses: ["MTH201", "MTH305", "MTH401"],
    contactInfo: {
      phone: "+234 803 987 6543",
      office: "Science Complex, Room 210"
    }
  },
  {
    id: "t3",
    name: "Dr. Musa Abubakar",
    email: "musa.abubakar@example.com",
    employeeId: "BUK/STAFF/BIO/045",
    department: "Biology",
    title: "Senior Lecturer",
    avatar: "",
    joinDate: "2018-01-20",
    courses: ["BIO150", "BIO202", "BIO305"],
    contactInfo: {
      phone: "+234 805 456 7890",
      office: "Life Sciences Building, Room 115"
    }
  }
];
