
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student extends User {
  studentId: string;
  department: string;
  level: string;
  registeredCourses: Course[];
  results: CourseResult[];
  payments: Payment[];
  // Adding any missing fields that are used in mock data
  courses?: string[];
  addressInfo?: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  joinDate?: string;
}

export interface Teacher extends User {
  staffId: string;
  department: string;
  assignedCourses: Course[];
  // Adding missing fields used in mock data
  title?: string;
  joinDate?: string;
  expertise?: string[];
}

export interface Admin extends User {
  staffId: string;
  department: string;
  accessLevel: string;
  // Adding missing fields used in mock data
  title?: string;
  joinDate?: string;
  permissions?: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
  department: string;
  level: string;
  semester: string;
  teacher?: string;
  // Adding missing fields used in mock data
  description?: string;
  schedule?: string;
  location?: string;
  credits?: number;
  instructor?: string;
}

export interface CourseResult {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  score: number;
  grade: string;
  units: number;
  semester: string;
  academicYear: string;
}

export interface Payment {
  id: string;
  type: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  date: string;
  reference: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'general' | 'academic' | 'payment' | 'info' | 'important' | 'system';
}

export interface TimeTableEntry {
  day: string;
  time: string;
  course: string;
  venue: string;
}

export interface AuthContextType {
  user: User | null;
  login: (id: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface Exam {
  id: string;
  course: string;
  courseCode: string;
  date: string;
  time: string;
  location: string;
}

// Demo mode interfaces
export interface DemoStep {
  id: string;
  title: string;
  description: string;
  target: string; // CSS selector for target element
  position: 'top' | 'right' | 'bottom' | 'left';
  order: number;
}

export interface DemoScenario {
  id: string;
  name: string;
  description: string;
  role: UserRole;
  steps: DemoStep[];
}
