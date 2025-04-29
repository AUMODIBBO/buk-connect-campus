
import { Notification } from "@/types";

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Course Registration',
    message: 'Course registration for the new semester is now open. Please register before the deadline.',
    date: '2 hours ago',
    read: false
  },
  {
    id: '2',
    title: 'Library Notice',
    message: 'The main library will be closed this weekend for maintenance.',
    date: 'Yesterday',
    read: false
  },
  {
    id: '3',
    title: 'Exam Schedule',
    message: 'The final examination schedule has been published. Check your student portal.',
    date: '3 days ago',
    read: true
  },
  {
    id: '4',
    title: 'University Event',
    message: 'Annual cultural festival will be held next week. All students are encouraged to participate.',
    date: '1 week ago',
    read: true
  }
];
