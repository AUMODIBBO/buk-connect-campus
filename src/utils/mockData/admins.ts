
import { Admin } from "@/types";

export const mockAdmins: Admin[] = [
  {
    id: 'BUK/CIT/2010/001',
    name: 'Mohammed Ibrahim',
    email: 'mohammed.i@buk.edu.ng',
    avatar: '',
    role: 'admin',
    department: 'IT Administration',
    position: 'System Administrator',
    accessLevel: 'Full Access',
    responsibleFor: ['User Management', 'System Configuration', 'Security']
  },
  {
    id: 'BUK/CIT/2010/002',
    name: 'Amina Yusuf',
    email: 'amina.y@buk.edu.ng',
    avatar: '',
    role: 'admin',
    department: 'Student Affairs',
    position: 'Student Records Manager',
    accessLevel: 'Limited Access',
    responsibleFor: ['Student Records', 'Course Registration', 'Examination']
  }
];
