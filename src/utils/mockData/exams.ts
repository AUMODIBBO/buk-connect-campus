
import { Exam } from "@/types";

export const mockExams: Exam[] = [
  {
    id: 'e1',
    course: 'Introduction to Computer Science',
    courseCode: 'CIT101',
    date: '2023-12-05',
    time: '09:00 AM - 12:00 PM',
    location: 'Examination Hall A'
  },
  {
    id: 'e2',
    course: 'Advanced Mathematics',
    courseCode: 'MTH201',
    date: '2023-12-09',
    time: '01:00 PM - 04:00 PM',
    location: 'Examination Hall B'
  },
  {
    id: 'e3',
    course: 'Biology for Computer Scientists',
    courseCode: 'BIO150',
    date: '2023-12-12',
    time: '09:00 AM - 11:00 AM',
    location: 'Science Complex, Room 105'
  }
];
