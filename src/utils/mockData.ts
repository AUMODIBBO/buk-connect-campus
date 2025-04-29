
import { Student, Teacher, Admin, Course, CourseResult, Payment, Notification, TimeTableEntry } from "@/types";

// Mock Users
export const mockUsers = [
  // Student
  {
    id: "1",
    name: "Ahmad Ibrahim",
    email: "ahmad.ibrahim@buk.edu.ng",
    role: "student",
    avatar: "/placeholder.svg",
    studentId: "BUK/CIT/19/1001",
    department: "Computer Science",
    level: "400",
    registeredCourses: [],
    results: [],
    payments: []
  } as Student,
  
  // Teacher
  {
    id: "2",
    name: "Dr. Fatima Mohammed",
    email: "fatima.mohammed@buk.edu.ng",
    role: "teacher",
    avatar: "/placeholder.svg",
    staffId: "BUK/STAFF/2015/101",
    department: "Computer Science",
    assignedCourses: []
  } as Teacher,
  
  // Admin
  {
    id: "3",
    name: "Yusuf Abubakar",
    email: "yusuf.abubakar@buk.edu.ng",
    role: "admin",
    avatar: "/placeholder.svg",
    staffId: "BUK/CIT/2010/001",
    department: "ICT Directorate",
    accessLevel: "Super Admin"
  } as Admin
];

// Mock Courses
export const mockCourses: Course[] = [
  {
    id: "1",
    code: "CSC401",
    title: "Algorithm Design and Analysis",
    units: 3,
    department: "Computer Science",
    level: "400",
    semester: "First",
    teacher: "Dr. Fatima Mohammed"
  },
  {
    id: "2",
    code: "CSC403",
    title: "Software Engineering",
    units: 3,
    department: "Computer Science",
    level: "400",
    semester: "First",
    teacher: "Dr. Ibrahim Suleiman"
  },
  {
    id: "3",
    code: "CSC405",
    title: "Artificial Intelligence",
    units: 2,
    department: "Computer Science",
    level: "400",
    semester: "First",
    teacher: "Dr. Aisha Umar"
  },
  {
    id: "4",
    code: "CSC402",
    title: "Computer Networks",
    units: 3,
    department: "Computer Science",
    level: "400",
    semester: "Second",
    teacher: "Dr. Fatima Mohammed"
  }
];

// Mock Results
export const mockResults: CourseResult[] = [
  {
    courseId: "1",
    courseCode: "CSC301",
    courseTitle: "Data Structures",
    score: 75,
    grade: "A",
    units: 3,
    semester: "First",
    academicYear: "2022/2023"
  },
  {
    courseId: "2",
    courseCode: "CSC303",
    courseTitle: "Operating Systems",
    score: 68,
    grade: "B",
    units: 3,
    semester: "First",
    academicYear: "2022/2023"
  },
  {
    courseId: "3",
    courseCode: "CSC305",
    courseTitle: "Web Development",
    score: 82,
    grade: "A",
    units: 2,
    semester: "First",
    academicYear: "2022/2023"
  }
];

// Mock Payments
export const mockPayments: Payment[] = [
  {
    id: "1",
    type: "Tuition Fee",
    amount: 50000,
    status: "completed",
    date: "2023-09-10",
    reference: "BUK/PAY/2023/12345"
  },
  {
    id: "2",
    type: "Hostel Fee",
    amount: 20000,
    status: "completed",
    date: "2023-09-15",
    reference: "BUK/PAY/2023/12346"
  },
  {
    id: "3",
    type: "Library Fee",
    amount: 5000,
    status: "pending",
    date: "2023-09-20",
    reference: "BUK/PAY/2023/12347"
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Academic Calendar Update",
    message: "The academic calendar for 2023/2024 session has been updated.",
    date: "2023-09-01",
    read: false,
    type: "general"
  },
  {
    id: "2",
    title: "Payment Deadline",
    message: "Reminder: Tuition fee payment deadline is September 30, 2023.",
    date: "2023-09-05",
    read: true,
    type: "payment"
  },
  {
    id: "3",
    title: "Course Registration",
    message: "Course registration for first semester will start on September 15, 2023.",
    date: "2023-09-10",
    read: false,
    type: "academic"
  }
];

// Mock Timetable
export const mockTimetable: TimeTableEntry[] = [
  {
    day: "Monday",
    time: "08:00 - 10:00",
    course: "CSC401 - Algorithm Design and Analysis",
    venue: "Theater 1"
  },
  {
    day: "Monday",
    time: "14:00 - 16:00",
    course: "CSC403 - Software Engineering",
    venue: "LT2"
  },
  {
    day: "Tuesday",
    time: "10:00 - 12:00",
    course: "CSC405 - Artificial Intelligence",
    venue: "Lab 3"
  },
  {
    day: "Wednesday",
    time: "08:00 - 10:00",
    course: "CSC401 - Algorithm Design and Analysis",
    venue: "Theater 1"
  },
  {
    day: "Thursday",
    time: "14:00 - 16:00",
    course: "CSC403 - Software Engineering",
    venue: "LT2"
  },
  {
    day: "Friday",
    time: "10:00 - 12:00",
    course: "CSC405 - Artificial Intelligence",
    venue: "Lab 3"
  }
];

// Initialize student data
mockUsers.forEach(user => {
  if (user.role === 'student') {
    const student = user as Student;
    student.registeredCourses = [...mockCourses];
    student.results = [...mockResults];
    student.payments = [...mockPayments];
  } else if (user.role === 'teacher') {
    const teacher = user as Teacher;
    teacher.assignedCourses = mockCourses.filter(course => course.teacher === "Dr. Fatima Mohammed");
  }
});
