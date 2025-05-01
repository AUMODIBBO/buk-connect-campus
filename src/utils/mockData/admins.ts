
import { Admin } from "@/types";

export const mockAdmins: Admin[] = [
  {
    id: "a1",
    name: "John Adewale",
    email: "john.adewale@example.com",
    staffId: "BUK/ADMIN/001",
    department: "Information Technology",
    title: "System Administrator",
    avatar: "",
    joinDate: "2019-05-15",
    role: "admin",
    accessLevel: "Super Admin",
    permissions: ["user_management", "system_config", "reports_access"]
  },
  {
    id: "a2",
    name: "Sarah Ibrahim",
    email: "sarah.ibrahim@example.com",
    staffId: "BUK/ADMIN/023",
    department: "Academic Affairs",
    title: "Academic Administrator",
    avatar: "",
    joinDate: "2017-08-12",
    role: "admin",
    accessLevel: "Department Admin",
    permissions: ["course_management", "student_records", "faculty_management"]
  }
];
