
import { Course } from "@/types";

export const mockCourses: Course[] = [
  {
    id: 'CIT101',
    name: 'Introduction to Computer Science',
    instructor: 'Dr. Ahmad Sani',
    credits: 3,
    schedule: 'Mon, Wed 10:00 AM - 11:30 AM',
    location: 'Room 301, ICT Building',
    progress: 65,
    materials: 12,
    assignments: [
      { id: 'a1', title: 'Assignment 1', dueDate: '2023-09-20', status: 'completed' },
      { id: 'a2', title: 'Assignment 2', dueDate: '2023-10-05', status: 'pending' }
    ]
  },
  {
    id: 'MTH201',
    name: 'Advanced Mathematics',
    instructor: 'Prof. Fatima Bello',
    credits: 4,
    schedule: 'Tue, Thu 1:00 PM - 3:00 PM',
    location: 'Room 105, Mathematics Complex',
    progress: 78,
    materials: 15,
    assignments: [
      { id: 'a3', title: 'Problem Set 1', dueDate: '2023-09-18', status: 'completed' },
      { id: 'a4', title: 'Problem Set 2', dueDate: '2023-09-30', status: 'pending' },
      { id: 'a5', title: 'Problem Set 3', dueDate: '2023-10-15', status: 'not-started' }
    ]
  },
  {
    id: 'BIO150',
    name: 'Biology for Computer Scientists',
    instructor: 'Dr. John Okafor',
    credits: 2,
    schedule: 'Fri 9:00 AM - 11:00 AM',
    location: 'Lab 2, Science Complex',
    progress: 42,
    materials: 8,
    assignments: [
      { id: 'a6', title: 'Lab Report 1', dueDate: '2023-09-25', status: 'completed' },
      { id: 'a7', title: 'Lab Report 2', dueDate: '2023-10-20', status: 'not-started' }
    ]
  }
];
