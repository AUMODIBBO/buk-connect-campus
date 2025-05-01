
import { useState, useEffect } from 'react';
import { DemoScenario } from '@/types';

export const useDemoScenarios = () => {
  const [scenarios, setScenarios] = useState<DemoScenario[]>([]);
  
  useEffect(() => {
    // These scenarios would ideally come from an API
    // For now, we hardcode sample scenarios
    const demoScenarios: DemoScenario[] = [
      {
        id: 'student-onboarding',
        name: 'Student Onboarding Flow',
        description: 'Walk through the student experience from login to course registration',
        role: 'student',
        steps: [
          {
            id: 'step-1',
            title: 'Student Login',
            description: 'Students can easily log in with their university ID and password.',
            target: '.login-form',
            position: 'right',
            order: 1
          },
          {
            id: 'step-2',
            title: 'Dashboard Overview',
            description: 'Upon login, students are presented with a comprehensive dashboard showing all important information.',
            target: '.dashboard-overview',
            position: 'bottom',
            order: 2
          },
          {
            id: 'step-3',
            title: 'Course Registration',
            description: 'Students can browse available courses and register with a simple click.',
            target: '.course-registration',
            position: 'left',
            order: 3
          },
          {
            id: 'step-4',
            title: 'Fee Payment',
            description: 'Multiple payment options are available for tuition and other fees.',
            target: '.payment-section',
            position: 'top',
            order: 4
          }
        ]
      },
      {
        id: 'teacher-workflow',
        name: 'Teacher Features Tour',
        description: 'Explore the teaching tools and grade management system',
        role: 'teacher',
        steps: [
          {
            id: 'step-1',
            title: 'Teacher Dashboard',
            description: 'Teachers get a specialized dashboard showing their courses, schedules and tasks.',
            target: '.teacher-dashboard',
            position: 'bottom',
            order: 1
          },
          {
            id: 'step-2',
            title: 'Grade Management',
            description: 'The grading system allows for easy input and management of student scores.',
            target: '.grade-management',
            position: 'right',
            order: 2
          },
          {
            id: 'step-3',
            title: 'Course Materials',
            description: 'Upload and organize course materials for students to access.',
            target: '.course-materials',
            position: 'top',
            order: 3
          }
        ]
      },
      {
        id: 'admin-controls',
        name: 'Administrative Features',
        description: 'See the powerful administrative tools and reporting features',
        role: 'admin',
        steps: [
          {
            id: 'step-1',
            title: 'Admin Dashboard',
            description: 'The administration dashboard provides a bird\'s eye view of the entire system.',
            target: '.admin-dashboard',
            position: 'bottom',
            order: 1
          },
          {
            id: 'step-2',
            title: 'User Management',
            description: 'Easily manage users, roles and permissions throughout the system.',
            target: '.user-management',
            position: 'right',
            order: 2
          },
          {
            id: 'step-3',
            title: 'Analytics & Reports',
            description: 'Generate comprehensive reports and analyze key metrics.',
            target: '.analytics-section',
            position: 'left',
            order: 3
          },
          {
            id: 'step-4',
            title: 'System Configuration',
            description: 'Configure system settings and parameters for optimal performance.',
            target: '.system-config',
            position: 'top',
            order: 4
          }
        ]
      }
    ];
    
    setScenarios(demoScenarios);
  }, []);
  
  return { scenarios };
};
