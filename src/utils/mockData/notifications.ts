
import { Notification } from "@/types";

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    title: "Course Registration Open",
    message: "Course registration for the next semester is now open. Please register before the deadline.",
    date: "2 hours ago",
    read: false,
    type: "academic"
  },
  {
    id: "n2",
    title: "New Exam Schedule",
    message: "The examination schedule for this semester has been released. Check your dashboard for details.",
    date: "1 day ago",
    read: false,
    type: "academic"
  },
  {
    id: "n3",
    title: "Library Notice",
    message: "All borrowed books must be returned by the end of this month to avoid late fees.",
    date: "3 days ago",
    read: true,
    type: "general"
  },
  {
    id: "n4",
    title: "System Maintenance",
    message: "The portal will be undergoing maintenance this weekend. Please complete any pending tasks.",
    date: "1 week ago",
    read: true,
    type: "general"
  }
];
